import json, re, os, sys, math, urllib.parse
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1]
rep = json.load(open(os.path.join(HERE, 'report.json'), encoding='utf-8'))
cache = json.load(open(os.path.join(HERE, 'cache.json'), encoding='utf-8'))
PICK = json.load(open(os.path.join(HERE, 'pick.json'), encoding='utf-8')) if os.path.exists(os.path.join(HERE, 'pick.json')) else {}

GODAN = {'u': ('う', 'い'), 'ku': ('く', 'き'), 'gu': ('ぐ', 'ぎ'), 'su': ('す', 'し'), 'tsu': ('つ', 'ち'), 'nu': ('ぬ', 'に'),
         'bu': ('ぶ', 'び'), 'mu': ('む', 'み'), 'ru': ('る', 'り')}
SPECIAL_MASU = {'する': 'します', 'くる': 'きます', 'いらっしゃる': 'いらっしゃいます', 'くださる': 'くださいます', 'なさる': 'なさいます', 'ござる': 'ございます', 'おっしゃる': 'おっしゃいます'}

def masu(text, pos):
    """ます form of text (kana or kanji spelling) from JMdict part of speech; None if unknown."""
    p = ' '.join(pos)
    for k, v in SPECIAL_MASU.items():
        if text.endswith(k): return text[:-len(k)] + v
    if text.endswith('来る'): return text[:-1] + 'ます'
    if 'Ichidan verb' in p: return text[:-1] + 'ます'
    if 'Suru verb' in p: return None
    if 'Iku/Yuku' in p and text.endswith('く'): return text[:-1] + 'きます'
    m = re.search(r"Godan verb with '(\w+)' ending", p)
    if m:
        a, b = GODAN.get(m.group(1), (None, None))
        if a and text.endswith(a): return text[:-1] + b + 'ます'
    return None

def form_of(kana, kanji, pos):
    p = ' '.join(pos)
    if 'adjective (keiyoushi)' in p: return 'い-adjective'
    if 'Na-adjective' in p: return 'な-adjective'
    m = masu(kana, pos)
    if m is None and kana.endswith('する'): m = kana[:-2] + 'します'
    if m is None: return None
    mk = masu(kanji, pos) if kanji else None
    if kanji and mk is None and kanji.endswith('する'): mk = kanji[:-2] + 'します'
    return 'ます: ' + (mk or m)

def fur2kana(f):
    return re.sub(r'\[([^\]|]+)\|([^\]]+)\]', lambda m: m.group(2).replace('|', ''), f)

def defs(ds): return '; '.join(ds[:3])

from tanos import tanos_level
from groups import PATTERNS

def with_note(form, note): return ' · '.join(x for x in (form, note) if x) or None
# Kana-only Tanos rows checked by hand against the Tanos gloss (e.g. はく "to put on items below your waist").
KANA_ROW_OK = {'履く', '被る', 'する', '付ける', 'あげる', 'くれる', 'もらう', '点ける'}
# Tanos lists these under kanji spellings (有る/在る, 居る) that the matcher skips for kana-only cards.
MANUAL = {'ある': 5, 'いる': 5}

problems = []
sets = []
for g in rep['groups']:
    words = []
    for w in g['words']:
        key = w['kanji'] or w['kana']
        lv, how, _ = tanos_level(w['kanji'], w['kana'])
        if how == 'kana-only' and key not in KANA_ROW_OK: lv = None
        lv = MANUAL.get(key, lv)
        if lv not in (5, 4):
            problems.append('DROP %s %s tanos=%s jisho=%s' % (w['kanji'], w['kana'], lv, w['jlpt'])); continue
        pick = PICK.get(g['key'] + ':' + key, 0)
        ex = w['sents'][pick] if len(w['sents']) > pick else None
        if not ex: problems.append('NO EXAMPLE %s %s hits=%s' % (g['key'], key, w['hits']))
        d = dict(id='s-%s-%s' % (g['key'], key), kana=w['kana'], kanji=w['kanji'], en=w['use'], level='N%d' % lv,
                 defs=defs(w['defs']), form=with_note(form_of(w['kana'], w['kanji'], w['pos']), PATTERNS.get(key)))
        if ex: d.update(ex=ex['ja'], exKana=fur2kana(ex['fur']), exEn=ex['en'], exSrc=ex['id'])
        words.append({k: v for k, v in d.items() if v})
    sets.append(dict(key=g['key'], kana=g['kana'], en=g['en'], tip=g.get('tip') or '', words=words))

L = json.load(open(os.path.join(HERE, 'lists.json'), encoding='utf-8'))
lists = []
for lv in (5, 4):
    for kind, shelf, name in (('verb', 'verbs', 'verbs'), ('adj', 'adj', 'adjectives')):
        ws = []
        for w in L.get('%d-%s' % (lv, kind), []):
            ws.append({k: v for k, v in dict(id='j-%s-%s' % (w['kanji'] or w['kana'], w['kana']), kana=w['kana'], kanji=w['kanji'], en=w['en'],
                       level='N%d' % lv, defs=defs(w['defs']), form=with_note(form_of(w['kana'], w['kanji'], w['pos']), w.get('note'))).items() if v})
        uniq = {}
        for w in ws: uniq.setdefault(w['id'], w)
        ws = sorted(uniq.values(), key=lambda w: w['kana'])
        n = max(1, math.ceil(len(ws) / 22)); size = math.ceil(len(ws) / n)
        for i in range(n):
            part = ws[i * size:(i + 1) * size]
            if not part: continue
            lists.append(dict(key='n%d-%s-%d' % (lv, kind, i + 1), shelf=shelf, level='N%d' % lv,
                              kana='%s 〜 %s' % (part[0]['kana'], part[-1]['kana']), en='N%d %s · set %d of %d' % (lv, name, i + 1, n), words=part))
        print('N%d %s: %d words in %d sets' % (lv, name, len(ws), n), file=sys.stderr)
        missing = [w['kana'] for w in ws if kind == 'verb' and not w.get('form')]
        if missing: problems.append('NO ます FORM: ' + ' '.join(missing))

js = ('// Generated: JLPT levels from the Tanos N5/N4 lists, meanings and parts of speech from JMdict (jisho.org), examples from Tatoeba.\n'
      '// Do not hand-edit; regenerate instead.\n'
      'const JLPT_SETS = ' + json.dumps(sets, ensure_ascii=False, indent=0) + ';\n'
      'const JLPT_LISTS = ' + json.dumps(lists, ensure_ascii=False, indent=0) + ';\n')
open(OUT, 'w', encoding='utf-8', newline='\n').write(js)
print('\n'.join(problems), file=sys.stderr)
