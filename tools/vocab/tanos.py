import csv, os, re
HERE = os.path.dirname(os.path.abspath(__file__))
KANA = re.compile(r'[\u3040-\u30ff]')
def rows():
    for lv in (5, 4):
        for row in csv.DictReader(open(os.path.join(HERE, 'tanos', 'jam_n%d.csv' % lv), encoding='utf-8')):
            for e in row['expression'].split(';'):
                for r in row['reading'].split(';'):
                    yield lv, e.strip(), r.replace('(する)', '').strip(), row['meaning']
ROWS = list(rows())
def tanos_level(kanji, kana):
    """(level, how, meaning): exact kanji match (okurigana-insensitive) or a kana-only row that needs a meaning check."""
    if kana.endswith('する') and kanji.endswith('する'): kanji, kana = kanji[:-2], kana[:-2]
    core = KANA.sub('', kanji)
    best = None
    for lv, e, r, m in ROWS:
        if r != kana: continue
        if core and KANA.sub('', e) == core: return lv, 'kanji', m
        if not KANA.sub('', e) and (best is None or lv > best[0]): best = (lv, 'kana-only', m)
    return best or (None, 'none', '')
