"""Builds the full N5/N4 verb and adjective decks: membership and level from the Tanos lists, POS and dictionary senses from JMdict (jisho)."""
import csv, json, os, re, sys, time, urllib.parse, urllib.request
HERE = os.path.dirname(os.path.abspath(__file__))
KANA = re.compile(r'[぀-ヿ]')
cache = json.load(open(os.path.join(HERE, 'cache.json'), encoding='utf-8'))
C2 = os.path.join(HERE, 'cache2.json')
cache2 = json.load(open(C2, encoding='utf-8')) if os.path.exists(C2) else {}
dirty = 0

def jisho(q):
    global dirty
    url = 'https://jisho.org/api/v1/search/words?' + urllib.parse.urlencode({'keyword': q})
    if url in cache: return cache[url]['data']
    if url not in cache2:
        for _ in range(3):
            try:
                req = urllib.request.Request(url, headers={'User-Agent': 'kotoba-flashcards/1.0'})
                cache2[url] = json.loads(urllib.request.urlopen(req, timeout=30).read().decode('utf-8')); break
            except Exception as e:
                print('retry', q, e, file=sys.stderr); time.sleep(2)
        else: raise SystemExit('failed ' + q)
        dirty += 1; time.sleep(0.4)
        if dirty % 25 == 0: json.dump(cache2, open(C2, 'w', encoding='utf-8'), ensure_ascii=False)
    return cache2[url]['data']

index = {}
for resp in list(cache.values()):
    for e in resp.get('data', []):
        for f in e['japanese']:
            index.setdefault((f.get('word') or f.get('reading'), f.get('reading')), e)

def entry_for(expr, reading):
    core = KANA.sub('', expr)
    def scan(entries):
        for e in entries:
            for f in e['japanese']:
                if f.get('reading') != reading: continue
                w = f.get('word') or ''
                if (core and KANA.sub('', w) == core) or (not core and (w == expr or not w or expr == reading)): return e
    hit = index.get((expr, reading))
    if hit: return hit
    return scan(jisho(expr))

# Tanos rows JMdict tags as na-adjective that are really nouns, or (同じ) take no な before a noun.
NOT_ADJ = {'大人', '黄色', 'そう', '本当', '寝坊', '失礼', '反対', '楽しみ', 'ソフト', '同じ', '大抵'}
# Tanos explains these in Japanese; cards need English on the question side and the Japanese on the answer side.
EN_FIX = {
 'いたす': ('do (very humble)', 'humble of する'),
 'いらっしゃる': ('go, come, be (honorific)', 'honorific of 行く・来る・いる'),
 'おっしゃる': ('say (honorific)', 'honorific of 言う'),
 'おる': ('be, exist (very humble)', 'humble of いる'),
 'さしあげる': ('give (humble)', 'humble of あげる'),
 'たずねる': ('ask, inquire', 'same as 質問する'),
 'なさる': ('do (honorific)', 'honorific of する'),
 'まいる': ('go, come (humble)', 'humble of 行く・来る'),
 'みえる': ('be visible; come (polite)', 'polite 来る'),
 'めしあがる': ('eat, drink (honorific)', 'honorific of 食べる・飲む'),
 'もうす': ('say, be called (humble)', 'humble of 言う'),
}
VERB = re.compile(r'Godan verb|Ichidan verb|Kuru verb|Suru verb - (irregular|special)')
def tanos_rows(lv):
    for row in csv.DictReader(open(os.path.join(HERE, 'tanos', 'jam_n%d.csv' % lv), encoding='utf-8')):
        parts = [x.strip() for x in row['expression'].split(';')]; reading = row['reading'].split(';')[0].strip()
        expr = parts[0] if KANA.match(parts[0][-1]) else next((x for x in parts if KANA.match(x[-1])), parts[0])
        suru = '(する)' in reading; reading = reading.replace('(する)', '').strip()
        yield expr, reading, suru, row['meaning'].strip()

def build():
    out, seen = {}, set()
    for lv in (5, 4):
        for expr, reading, suru, meaning in tanos_rows(lv):
            if (expr, reading) in seen: continue
            verbish = suru or meaning.lower().startswith('to ') or reading.endswith('る') or reading.endswith('い')
            e = entry_for(expr, reading) if verbish else index.get((expr, reading))
            if not e: continue
            seen.add((expr, reading))
            p0 = ' '.join(e['senses'][0]['parts_of_speech']); allp = ' '.join(p for s in e['senses'] for p in s['parts_of_speech'])
            kanji = expr if KANA.sub('', expr) != expr or re.search(r'[一-鿿]', expr) else ''
            if not re.search(r'[一-鿿]', expr): kanji = ''
            if VERB.search(p0): kind = 'verb'
            elif suru and 'Suru verb' in allp: kind, reading, kanji = 'verb', reading + 'する', (kanji + 'する' if kanji else '')
            elif 'adjective (keiyoushi)' in p0: kind = 'adj'
            elif 'Na-adjective' in p0: kind = 'adj'
            else: continue
            if kind == 'adj' and expr in NOT_ADJ: continue
            if 'Usually written using kana alone' in e['senses'][0].get('tags', []): kanji = ''
            elif kanji:
                jw = e['japanese'][0].get('word') or ''
                base = kanji[:-2] if kind == 'verb' and reading.endswith('する') and kanji.endswith('する') else kanji
                if jw and KANA.sub('', jw) == KANA.sub('', base) and jw != base: kanji = jw + kanji[len(base):]
            en, note = EN_FIX.get(reading, (meaning, None))
            out.setdefault((lv, kind), []).append(dict(kanji=kanji, kana=reading, en=en, note=note, defs=e['senses'][0]['english_definitions'][:3],
                                                     pos=e['senses'][0]['parts_of_speech'] if not reading.endswith('する') or kind != 'verb' or VERB.search(p0) else ['Suru verb']))
    json.dump(cache2, open(C2, 'w', encoding='utf-8'), ensure_ascii=False)
    return out

if __name__ == '__main__':
    res = build()
    json.dump({'%d-%s' % k: v for k, v in res.items()}, open(os.path.join(HERE, 'lists.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    for k, v in sorted(res.items()): print(k, len(v))
