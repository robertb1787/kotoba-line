import json, time, re, urllib.request, urllib.parse, os, sys
from groups import GROUPS
HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(HERE, 'cache.json')
cache = json.load(open(CACHE, encoding='utf-8')) if os.path.exists(CACHE) else {}

def get(url):
    if url in cache: return cache[url]
    for attempt in range(3):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'kotoba-flashcards/1.0'})
            data = json.loads(urllib.request.urlopen(req, timeout=30).read().decode('utf-8'))
            cache[url] = data; json.dump(cache, open(CACHE, 'w', encoding='utf-8'), ensure_ascii=False)
            time.sleep(0.4); return data
        except Exception as e:
            print('retry', url, e, file=sys.stderr); time.sleep(2)
    raise SystemExit('failed ' + url)

def jisho(q, page=1):
    return get('https://jisho.org/api/v1/search/words?' + urllib.parse.urlencode({'keyword': q, 'page': page}))['data']

def tatoeba(phrase):
    return get('https://tatoeba.org/en/api_v0/search?' + urllib.parse.urlencode({'from': 'jpn', 'to': 'eng', 'query': '"%s"' % phrase, 'sort': 'words'}))

def level(tags):
    ns = [int(t[-1]) for t in tags if t.startswith('jlpt-n')]
    return max(ns) if ns else None

def find(kanji, kana, lk=None):
    word = lk or kanji
    for e in jisho(word or kana):
        for f in e['japanese']:
            if f.get('reading') == kana and (not word or f.get('word') == word or (not f.get('word') and not kanji)):
                return e
    if word and word.endswith('する'):
        return find(word[:-2], kana[:-2])
    return None

fails = []
out = []
for g in GROUPS:
    gw = []
    for w in g['words']:
        kanji, kana, use, phrase = w[:4]; lk = w[4] if len(w) > 4 else None
        e = find(kanji, kana, lk)
        if not e: fails.append(('jisho', kana, kanji)); continue
        t = tatoeba(phrase)
        sents = []
        for r in t['results'][:12]:
            tr = [x['text'] for grp in r['translations'] for x in grp if x.get('lang') == 'eng']
            fur = next((x['text'] for x in r.get('transcriptions', []) if x.get('script') == 'Hrkt'), None)
            if tr and fur: sents.append(dict(id=r['id'], ja=r['text'], fur=fur, en=tr[0]))
        gw.append(dict(kanji=kanji, kana=kana, use=use, phrase=phrase, level=level(e['jlpt']), jlpt=e['jlpt'],
                       defs=e['senses'][0]['english_definitions'][:4], pos=e['senses'][0]['parts_of_speech'],
                       hits=t.get('paging', {}).get('Sentences', {}).get('count', 0), sents=sents[:4]))
    out.append(dict(g, words=gw))

decks = {}
for lv in (5, 4):
    for tag in ('verb', 'adj-i', 'adj-na'):
        items, page = [], 1
        while True:
            d = jisho('#jlpt-n%d #%s' % (lv, tag), page)
            if not d: break
            items += d; page += 1
        decks['n%d-%s' % (lv, tag)] = [dict(word=e['japanese'][0].get('word'), kana=e['japanese'][0].get('reading'), jlpt=e['jlpt'],
            common=e.get('is_common'), defs=e['senses'][0]['english_definitions'][:4], pos=e['senses'][0]['parts_of_speech'],
            allpos=sorted({p for s in e['senses'] for p in s['parts_of_speech']})) for e in items]
        print(lv, tag, len(items), file=sys.stderr)

json.dump(dict(groups=out, decks=decks, fails=fails), open(os.path.join(HERE, 'report.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('fails', fails)
