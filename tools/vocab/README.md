# Rebuilding js/vocab-data.js

Needs Python 3. Run from this folder:

1. Download the Tanos N5/N4 lists (mirror: jamsinclair/open-anki-jlpt-decks):
   `mkdir tanos` then save
   https://raw.githubusercontent.com/jamsinclair/open-anki-jlpt-decks/main/src/n5.csv as `tanos/jam_n5.csv` and `.../n4.csv` as `tanos/jam_n4.csv`.
2. `python fetch.py` — looks every similar-set word up on jisho.org and Tatoeba (cached in `cache.json`).
3. `python lists.py` — builds the full verb and adjective lists from Tanos + JMdict.
4. `python gen.py ../../js/vocab-data.js`

- Similar-meaning sets, their hints and the Tatoeba search phrase for each word: `groups.py`.
- Which Tatoeba sentence each card uses (index into the search results): `pick.json`.
- Words that jisho and Tanos disagree on were checked by hand; see `KANA_ROW_OK` in `gen.py` and `NOT_ADJ` in `lists.py`.
