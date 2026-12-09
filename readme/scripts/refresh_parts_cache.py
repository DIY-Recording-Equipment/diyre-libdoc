"""Rebuild _data/partsCache.json from an Airtable BOMs dump.

Claude fetches the dump through the Airtable connector (list_records_for_table on
BOMs tbln1MHGO2B9894Jj, filter isNotEmpty on Manual Step fldPsTsLrhlCaAkyb and on
KIT fld0cC95TXqKnNr8N, fields KIT, Manual Step, SKU, RefDes, Item Name, Qty,
Markings, Type, Image, pageSize 1000). The result is too big to show, so the
connector saves it to a tool-results file; pass that file's path here.

Usage (from the repo root):
  python3 readme/scripts/refresh_parts_cache.py <dump.json> _data/partsCache.json assets/parts [--add KIT-107.01 ...]

Every kit already in the cache is rebuilt. --add puts new kits in the cache.
Prints a diff of what changed, then downloads any part image that isn't in
assets/parts yet (Airtable attachment URLs expire after a few hours, so run it
soon after fetching the dump).
"""
import json, sys, os, re, urllib.request, datetime

args = sys.argv[1:]
add = []
if '--add' in args:
    i = args.index('--add'); add = args[i+1:]; args = args[:i]
src, cache, partsdir = args
d = json.load(open(src)); cj = json.load(open(cache))
for k in add: cj['data'].setdefault(k, {})
kits = list(cj['data'])

def lk(c, f):
    v = c.get(f)
    if not v: return None
    return [x for l in v['valuesByLinkedRecordId'].values() for x in l]

now = datetime.datetime.now(datetime.UTC).strftime('%Y-%m-%dT%H:%M:%S.000Z')
new = {k: {} for k in kits}; dl = {}
for r in d['records']:
    c = r['cellValuesByFieldId']
    names = [x['name'] if isinstance(x, dict) else x for x in (c.get('fld0cC95TXqKnNr8N') or [])]
    for kit in [n for n in names if n in new]:
        sku = c['fldyp0ln93dSSs2tE'][0]['name']; step = str(c['fldPsTsLrhlCaAkyb']).strip()
        mk = lk(c, 'fldm1ZBNRClvHBbCp'); tp = lk(c, 'fldTbpFtE9qfQMiLN'); img = lk(c, 'fldrJijCkeUOQ5xGQ'); path = ''
        if img:
            a = img[0]; fn = sku + (os.path.splitext(a['filename'])[1].lower() or '.png'); path = '/assets/parts/' + fn
            if not os.path.exists(os.path.join(partsdir, fn)): dl[os.path.join(partsdir, fn)] = a['url']
        new[kit].setdefault(step, []).append(dict(
            sku=sku, refdes=c.get('fldQsbiNippmZuWUb', ''), itemName=(lk(c, 'fldJPTjZI97Eumnl6') or [''])[0],
            qty='%.2f' % c.get('fldNZgmEohfqhmUfI', 1), markings=mk[0] if mk else '',
            type=tp[0]['name'] if tp else '', image=path, imageModified=now if path else '', airtableUrl=''))

nat = lambda s: [int(t) if t.isdigit() else t for t in re.split(r'(\d+)', s)]
for kit in kits:
    for s in new[kit]: new[kit][s].sort(key=lambda p: nat(p['refdes']))
    new[kit] = dict(sorted(new[kit].items(), key=lambda kv: [int(x) for x in kv[0].split('.')]))

for kit in kits:
    old = {(s, p['sku'], p['refdes']): p for s, ps in cj['data'][kit].items() for p in ps}
    nw = {(s, p['sku'], p['refdes']): p for s, ps in new[kit].items() for p in ps}
    for k in sorted(set(old) | set(nw)):
        o, n = old.get(k), nw.get(k)
        if not o: print(kit, 'ADDED', k, n['itemName'])
        elif not n: print(kit, 'REMOVED', k, o['itemName'])
        else:
            for f in ('itemName', 'markings', 'qty', 'type', 'image'):
                if o[f] != n[f]: print(kit, k[0], k[2], f, repr(o[f]), '->', repr(n[f]))
    if not new[kit]: print(kit, 'WARNING: no BOM rows with a Manual Step')

for p, u in dl.items(): urllib.request.urlretrieve(u, p)
print('downloaded', [os.path.basename(p) for p in dl])
cj['data'] = new; cj['recordCount'] = sum(len(v) for k in new.values() for v in k.values()); cj['lastUpdated'] = now
json.dump(cj, open(cache, 'w'), indent=2); open(cache, 'a').write('\n'); print('recordCount', cj['recordCount'])
