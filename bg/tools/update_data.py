"""Rebuilds bg/data.js from live sources. Run by .github/workflows/bg-data.yml every day.

    python bg/tools/update_data.py            # rewrites bg/data.js if anything changed

Sources (all public, no keys):
  - hsbg.cards          current Battlegrounds card pool (minions, spells, Timewarped, heroes)
  - Firestone           Duos hero stats (all ranks, current patch) and comp guides
  - HearthstoneJSON     card names, used to name generated cards (tokens) and match heroes

Your own hero notes (Carry? / Insta pick?) are kept from the existing data.js, so edit them there
(the "carry" and "insta" fields of each hero) and they survive every update.
Standard library only, so the GitHub Action needs no installs.
"""
import collections
import gzip
import json
import re
import sys
import time
import unicodedata
import urllib.request
from pathlib import Path

DATA = Path(__file__).resolve().parent.parent / 'data.js'
GUIDES = Path(__file__).resolve().parent / 'comp_guides.json'   # hand-written how-to-play notes per comp
HSBG = 'https://hsbg.cards/api/v1/cards?pool=current&limit=200&offset={}'
STATS = 'https://static.zerotoheroes.com/api/bgs/duo/hero-stats/mmr-100/last-patch/overview-from-hourly.gz.json'
COMPS = 'https://static.zerotoheroes.com/hearthstone/data/battlegrounds-strategies/bgs-comps-strategies.gz.json'
HSJSON = 'https://api.hearthstonejson.com/v1/latest/enUS/cards.json'

T = {11: 'Undead', 14: 'Murloc', 15: 'Demon', 17: 'Mech', 18: 'Elemental', 20: 'Beast', 23: 'Pirate',
     24: 'Dragon', 43: 'Quilboar', 92: 'Naga', 126: 'Aberration'}
TORDER = [20, 15, 24, 18, 17, 14, 23, 43, 11, 126]          # order of each hero's per-tribe numbers
TAB = {'Mech': 'Mechs'}
LIST_ORDER = ['Neutral', 'Elemental', 'Quilboar', 'Beast', 'Murloc', 'Pirate', 'Demon', 'Undead', 'Mechs',
              'Naga', 'Dragon', 'Aberration']


def get(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'bg-prep-updater', 'Accept-Encoding': 'gzip'})
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=90) as r:
                body = r.read()
            if body[:2] == b'\x1f\x8b':
                body = gzip.decompress(body)
            return json.loads(body)
        except Exception as e:  # network hiccup: retry a few times, then give up
            if attempt == 3:
                raise
            print(f'retrying {url}: {e}', file=sys.stderr)
            time.sleep(5 * (attempt + 1))


def norm(s):
    s = unicodedata.normalize('NFKD', s).replace('’', "'").lower().strip()
    return re.sub(r'[^a-z0-9]', '', s)


def clean(t):
    t = re.sub(r'</?[a-z]+[^>]*>', '', t or '')
    t = t.replace('[x]', '').replace('\n', ' ')
    return re.sub(r'\s+', ' ', t).strip()


def load_existing():
    s = DATA.read_text(encoding='utf8')
    return json.loads(s[s.index('=') + 1:].rstrip().rstrip(';'))


def main():
    old = load_existing()
    pool = []
    off = 0
    while True:
        page = get(HSBG.format(off))
        pool += page['data']
        nxt = page['pagination'].get('nextOffset')
        if nxt is None or nxt >= page['pagination']['total'] or not page['data']:
            break
        off = nxt
        time.sleep(0.7)
    fs = get(STATS)
    strat = get(COMPS)
    hsj = get(HSJSON)
    if len(pool) < 500 or not fs.get('heroStats'):
        sys.exit(f'Refusing to update: suspiciously small data (pool {len(pool)}, heroes {len(fs.get("heroStats", []))})')

    name_by_id = {c['id']: c.get('name', '') for c in hsj}
    by_dbf = {c['dbfId']: (c['id'], c.get('name', '')) for c in hsj if c.get('dbfId')}
    by_dbf.update({c['id']: (c['externalId'], c['name']) for c in pool})

    # ---------- heroes ----------
    stats = {s['heroCardId']: s for s in fs['heroStats']}
    stats_by_name = {norm(name_by_id.get(k, k)): k for k in stats}
    heroes_now = [x for x in pool if x.get('cardType') == 'hero' and x.get('pool') and not x.get('isHeroSkin')
                  and not re.search(r'\d+t\d*$', x['externalId'])]
    pool_by_name = {norm(x['name']): x for x in heroes_now}

    def hero_entry(name, carry, insta):
        px = pool_by_name.get(norm(name))
        h = {'n': name, 'id': None, 'carry': carry, 'insta': insta, 'status': ''}
        if px:
            h['id'] = px['externalId']
            hid = px['externalId'] if px['externalId'] in stats else stats_by_name.get(norm(name), px['externalId'])
        else:
            hid = stats_by_name.get(norm(name))
            h['status'] = 'Not in current pool'
            h['id'] = hid
        s = stats.get(hid)
        if s and px:
            by = {t['tribe']: t for t in s['tribeStats']}
            ts = sorted(s['tribeStats'], key=lambda t: t['impactAveragePosition'])
            pct = [round(p['percentage'], 1) for p in sorted(s['placementDistribution'], key=lambda p: p['rank'])][:4]
            h.update(avg=s['averagePosition'], p=pct, top4=round(sum(pct), 1),
                     best=', '.join(T.get(t['tribe'], '?') for t in ts[:3]), games=s['dataPoints'],
                     tr=[round(by[t]['averagePosition'], 2) if t in by and by[t]['dataPoints'] >= 30 else s['averagePosition']
                         for t in TORDER])
        elif px:
            h['status'] = 'No stats yet'
        return h, (px['externalId'] if px else None)

    heroes, used = [], set()
    for oh in old['heroes']:                      # keep your list, order and notes
        h, pid = hero_entry(oh['n'], oh.get('carry', ''), oh.get('insta', ''))
        heroes.append(h)
        used.add(pid)
    for px in heroes_now:                         # new heroes go at the end
        if px['externalId'] not in used:
            h, _ = hero_entry(px['name'], '', '')
            if 'avg' not in h:
                h['status'] = 'New this season - no stats yet'
            heroes.append(h)

    # ---------- card lists ----------
    def card_row(x, cells):
        return {'id': x['externalId'], 'c': cells}

    minions = [x for x in pool if x.get('cardType') == 'minion' and 'tavern' in (x.get('categories') or [])]
    lists = collections.defaultdict(list)
    for x in minions:
        types = [t for t in (x.get('minionTypes') or []) if t]
        duo = 'DUOS ONLY' if x.get('isDuosOnly') else ''
        text = clean(x.get('text'))
        if not types or 'All' in types:
            other = 'All tribes' if types else ''
            lists['Neutral'].append(card_row(x, [x['name'].strip(), x['tier'], ', '.join(v for v in [other, duo] if v), text]))
        else:
            for t in types:
                other = ', '.join(o for o in types if o != t)
                lists[TAB.get(t, t)].append(card_row(x, [x['name'].strip(), x['tier'], ', '.join(v for v in [other, duo] if v), text]))
    groups = []
    for k in LIST_ORDER:
        rows = sorted(lists[k], key=lambda r: (r['c'][1] or 0, r['c'][0]))
        groups.append({'name': k, 'header': ['Name', 'Tier', 'Other Tribe', 'Card Text'], 'cards': rows})

    tw = []
    for x in pool:
        if 'timewarped' not in (x.get('categories') or []):
            continue
        kind = 'Minion' if x['cardType'] == 'minion' else 'Spell'
        types = [t for t in (x.get('minionTypes') or []) if t]
        typ = kind + (' - ' + ', '.join(types) if types else '') + (' (Duos only)' if x.get('isDuosOnly') else '')
        tw.append(card_row(x, [x['name'].strip(), 'Minor' if x['tier'] <= 3 else 'Major', x.get('manaCost'), typ, clean(x.get('text'))]))
    tw.sort(key=lambda r: (r['c'][1] != 'Minor', r['c'][0]))
    groups.append({'name': 'Timewarped', 'header': ['Name', 'Timewarp', 'Chronum', 'Type', 'Card Text'], 'cards': tw})

    sp = [card_row(x, [x['name'].strip() + (' (Duos only)' if x.get('isDuosOnly') else ''), x['tier'], clean(x.get('text'))])
          for x in pool if x.get('cardType') == 'spell' and 'tavern' in (x.get('categories') or [])]
    sp.sort(key=lambda r: (r['c'][1] or 0, r['c'][0]))
    groups.append({'name': 'Spells', 'header': ['Name', 'Tier', 'Card Text'], 'cards': sp})

    # ---------- comps ----------
    ext = {x['externalId']: x for x in pool}
    guides = json.loads(GUIDES.read_text(encoding='utf8'))
    comps = []
    for c in strat:
        if not (c.get('name') or '').strip():
            continue
        core = [ext[k['cardId']]['name'] for k in c['cards'] if k['status'] == 'CORE' and k['cardId'] in ext]
        ncore = sum(1 for k in c['cards'] if k['status'] == 'CORE')
        add = [ext[k['cardId']]['name'] for k in c['cards'] if k['status'] != 'CORE' and k['cardId'] in ext]
        if not core:
            continue
        last = c['tips'][-1] if c.get('tips') else {}
        tip = clean(last.get('tip'))
        g = guides.get(c.get('compId'), {})
        name = re.sub(r'\s+', ' ', c['name'].replace('_', ' ')).strip()
        comps.append({'name': name, 'tribe': name.split()[0], 'power': (c.get('powerLevel') or '?')[:1],
                      'difficulty': c.get('difficulty'), 'core': ', '.join(core), 'addons': ', '.join(add),
                      'missing': ncore - len(core), 'tip': tip, 'plan': g.get('plan', ''),
                      'commit': clean(last.get('whenToCommit')) or g.get('commit', ''), 'jeef': g.get('jeef', '')})

    # ---------- related cards ----------
    in_lists = {r['id'] for g in groups for r in g['cards']}
    makes = {}
    for i in in_lists:
        x = ext.get(i)
        if not x:
            continue
        out = []
        for r in (x.get('textMentionIds') or []) + (x.get('childIds') or []):
            if r == x.get('dbfIdGold') or r not in by_dbf:
                continue
            eid = by_dbf[r][0]
            if eid != i and eid not in out:
                out.append(eid)
        if out:
            makes[i] = out
    made_by = collections.defaultdict(list)
    for i, ms in makes.items():
        for m in ms:
            made_by[m].append(i)
    rel = {}
    for i in in_lists:
        a, b = makes.get(i, [])[:8], sorted(made_by.get(i, []))[:8]
        if a or b:
            rel[i] = [a, b]
    names = {eid: n for eid, n in by_dbf.values()}
    tok = {m: names.get(m, m) for ms in makes.values() for m in ms if m not in in_lists}

    new = {'stats': fs['lastUpdateDate'][:10], 'tribes': [T[t] for t in TORDER], 'heroes': heroes,
           'groups': groups, 'comps': comps, 'rel': rel, 'tok': tok}
    same = {k: v for k, v in old.items() if k != 'stats'} == {k: v for k, v in new.items() if k != 'stats'}
    if same:
        print('No changes.')
        return
    DATA.write_text('// Generated by bg/tools/update_data.py. Hero notes (carry/insta) are kept between updates.\n'
                    'window.BG_DATA = ' + json.dumps(new, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf8')
    print(f'Updated: {len(heroes)} heroes, {sum(len(g["cards"]) for g in groups)} card rows, {len(comps)} comps, stats {new["stats"]}')


if __name__ == '__main__':
    main()
