#!/usr/bin/env python3
"""
Keeps our timetable in step with the institute's Google Sheet.

    python3 build/sheet_watch.py            one check (the Mac does this by itself every half hour, see `install`)
    python3 build/sheet_watch.py status     what it last saw, and what waits
    python3 build/sheet_watch.py approve    publish the waiting changes that can be published
    python3 build/sheet_watch.py skip       take the sheet as it is now, publishing nothing
    python3 build/sheet_watch.py link URL   follow another sheet
    python3 build/sheet_watch.py install    check every half hour while this Mac is on (`remove` stops it)

A clear change of one class's room or time goes live by itself, as a live change like those of BR Tools (which can undo it).
Everything else waits. What counts as clear is decided in build/sheet_compare.js. Nothing is touched until the same sheet has been
seen in two checks in a row, so a cell someone is still typing in is never published.

The academic calendar (a PDF on the institute's site) is looked at in the same check. Its dates are built into our site, so a change is
only told, with the lines that differ, and waits in sheet/CALENDAR.md:

    python3 build/sheet_watch.py calendar URL    follow this file
    python3 build/sheet_watch.py calendar        our dates now match it: changes are counted from here

Everything it keeps is in sheet/ (never committed: the sheet isn't public).
"""
import datetime, fcntl, json, os, re, subprocess, sys, warnings
from pathlib import Path

BASE = Path(__file__).resolve().parent.parent
os.chdir(BASE)
sys.path.insert(0, str(BASE / 'build'))
warnings.filterwarnings('ignore')
os.environ['PATH'] = '/opt/homebrew/bin:/usr/local/bin:' + os.environ.get('PATH', '/usr/bin:/bin')
DIR = Path(os.environ.get('SHEET_DIR') or BASE / 'sheet')
LABEL = 'com.thirtyatrpr.sheet'
PLIST = Path.home() / 'Library/LaunchAgents' / (LABEL + '.plist')
DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']


def load(name, other=None):
    try: return json.loads((DIR / name).read_text())
    except (OSError, ValueError): return other


def save(name, x):
    p = DIR / (name + '.new'); p.write_text(json.dumps(x, ensure_ascii=False, indent=1)); p.replace(DIR / name)


def log(*a):
    line = datetime.datetime.now().strftime('%d %b %H:%M  ') + ' '.join(map(str, a))
    print(line)
    with open(DIR / 'log.txt', 'a') as f: f.write(line + '\n')


def tell(text):
    """A notification on this Mac, and a line in the log."""
    log(text)
    if os.environ.get('SHEET_QUIET'): return
    subprocess.run(['osascript', '-e', 'on run a', '-e', 'display notification (item 1 of a) with title "Timetable sheet"', '-e', 'end run', text[:220]], capture_output=True)


def fetch(link, remote='gdrive'):
    """The sheet as an .xlsx, through rclone's read-only sign-in."""
    if os.environ.get('SHEET_FILE'): return os.environ['SHEET_FILE']
    m = re.search(r'/d/([\w-]{20,})', link) or re.fullmatch(r'\s*([\w-]{20,})\s*', link)
    if not m: raise RuntimeError('there is no sheet link')
    out = DIR / 'latest.xlsx'; tmp = DIR / 'coming.xlsx'; tmp.unlink(missing_ok=True)
    r = subprocess.run(['rclone', 'backend', 'copyid', remote + ':', m.group(1), str(tmp)], capture_output=True, text=True, timeout=120)
    if r.returncode or not tmp.exists(): raise RuntimeError('rclone could not open the sheet: ' + (r.stderr.strip().splitlines() or ['no reason given'])[-1][-160:])
    tmp.replace(out); return str(out)


def minutes(text):
    """'10.00 - 10. 50' -> 600. Hours before 8 are afternoon."""
    m = re.search(r'(\d{1,2})\s*[.:]\s*(\d\d)', str(text or ''))
    if not m: return None
    h = int(m.group(1)); return (h + 12 if h < 8 else h) * 60 + int(m.group(2))


def read(path, term, tab=None):
    """{'tabs': [...], 'tab': name or None, 'cells': [...]}: every class in the timetable tab for `term` (1 or 2)."""
    import openpyxl
    from extract_timetable import parse_cell
    wb = openpyxl.load_workbook(path, data_only=True)
    out = {'tabs': wb.sheetnames, 'tab': None, 'cells': [], 'plan': ''}
    for ws in wb:
        if re.search(r'draft.*2nd', ws.title, re.I): out['plan'] = json.dumps([[str(c.value) for c in r if c.value is not None] for r in ws.iter_rows(max_row=60)])
    word = {1: r'\b(1st|first|odd)\b', 2: r'\b(2nd|second|even)\b'}[term]

    def hours(ws):   # the row that names the hours: titles above it come and go
        return next((r for r in range(1, 9) if sum(minutes(ws.cell(r, c).value) is not None for c in range(2, 14)) >= 5), 0)

    def is_it(ws):
        head = ' '.join(str(c.value) for r in ws.iter_rows(max_row=max(hours(ws), 1), max_col=13) for c in r if c.value is not None)
        return re.search(r'time\s*table', head, re.I) and re.search(word, head, re.I) and hours(ws)
    found = [w for w in wb if (w.title == tab if tab else w.sheet_state == 'visible' and is_it(w))]
    if len(found) > 1: out['several'] = [w.title for w in found]
    if len(found) != 1: return out
    ws = found[0]; out['tab'] = ws.title; top = hours(ws)
    if not top: out['tab'] = None; return out
    out['times'] = [str(ws.cell(top, c).value or '').strip() for c in range(2, 14)]
    span = {(g.min_row, g.min_col): g.max_col for g in ws.merged_cells.ranges if g.min_col >= 2}
    starts = [(r, str(ws.cell(r, 1).value).strip()) for r in range(top + 1, ws.max_row + 1) if str(ws.cell(r, 1).value or '').strip() in DAYS + ['Saturday']]
    out['days'] = [d for _, d in starts if d != 'Saturday']
    for i, (r0, day) in enumerate(starts):
        if day == 'Saturday': continue
        for r in range(r0 + 1, starts[i + 1][0] if i + 1 < len(starts) else ws.max_row + 1):
            for c in range(2, 14):
                v = ws.cell(r, c).value; s = minutes(ws.cell(top, c).value)
                if v is None or not str(v).strip() or s is None: continue
                text = re.sub(r'[ \t\xa0]+', ' ', str(v)).strip(); p = parse_cell(text)
                p['roll'] = [dict(type=x[0], branch=x[1], **({'lo': x[2], 'hi': x[3]} if x[0] == 'range' else {'nums': x[2]} if x[0] == 'nums' else {})) for x in p['roll']]
                last = minutes(ws.cell(top, span.get((r, c), c)).value) or s
                out['cells'].append({'day': day, 's': s, 'e': last + 50, 'subject': re.sub(r'\s+', ' ', p['subject'].split('/')[0]).strip().upper(), 'venue': p['venue'],
                    'who': {k: p[k] for k in ('division', 'group', 'branch', 'roll') if p[k]}, 'unknown': p['unknowns'], 'raw': re.sub(r'\s*\n\s*', ' / ', text)})
    return out


def compare(old, new, mode):
    """build/sheet_compare.js: decides, checks against our own timetable, and publishes."""
    save('old.json', old); save('new.json', new)
    r = subprocess.run(['node', str(BASE / 'build/sheet_compare.js'), str(DIR), mode], capture_output=True, text=True, timeout=240)
    if r.returncode: raise RuntimeError((r.stderr.strip() or r.stdout.strip() or 'the comparison failed').splitlines()[-1][-300:])
    return json.loads(r.stdout.strip().splitlines()[-1])


def held(items):
    """What waits, in plain words, for reading."""
    f = DIR / 'WAITING.md'
    if not items: f.unlink(missing_ok=True); return
    f.write_text('# Timetable changes waiting for you\n\n' + '\n'.join('- **%s**: %s' % (x['what'], x['why']) for x in items) +
                 '\n\nPublish what can be published: `python3 build/sheet_watch.py approve`\n\nPublish nothing and take the sheet as it is: `python3 build/sheet_watch.py skip`\n')


def check(mode='auto'):
    conf = load('config.json', {}); st = load('state.json', {})
    now = read(fetch(conf.get('link', ''), conf.get('remote', 'gdrive')), conf.get('term', 2), conf.get('tab')); st['checked'] = datetime.datetime.now().isoformat(timespec='minutes')
    st.pop('trouble', None); st.pop('fails', None)
    if not now['tab']:
        # Before the timetable is there: say what is new in the sheet, and when it seems to have come.
        seen = {'tabs': now['tabs'], 'plan': now['plan'], 'several': now.get('several')}
        if now.get('several') and st.get('seen', {}).get('several') != now['several']: tell('More than one timetable tab: ' + ', '.join(now['several']) + '. Say which one to follow.')
        elif st.get('base_tab'):
            if not st.get('gone'): tell('The timetable tab is no longer in the sheet. Nothing is published until it is back.')
            st['gone'] = True
        elif st.get('seen') and st['seen'] != seen:
            tell('The sheet has changed: ' + ('new tabs ' + ', '.join(t for t in now['tabs'] if t not in st['seen']['tabs']) if set(now['tabs']) - set(st['seen']['tabs']) else 'the draft plan or the tabs') + '. The timetable for this semester isn\'t in it yet.')
        else: log('no timetable for this semester in the sheet yet')
        st['seen'] = seen; save('state.json', st); return
    st.pop('gone', None); base = load('base.json')
    if not base or st.get('base_tab') != now['tab']:
        if st.get('first') != now['tab']: tell('The timetable is in the sheet: tab "%s", %d classes. It has to be put on our site once by hand before changes can follow.' % (now['tab'], len(now['cells'])))
        st['first'] = now['tab']; save('first.json', now); save('state.json', st); return
    if now['cells'] == base['cells'] and now['times'] == base['times'] and now['days'] == base['days']:
        st.pop('last', None); st.pop('told', None); held([]); save('state.json', st); log('no changes'); return
    if mode == 'auto' and st.get('last') != now['cells']:
        st['last'] = now['cells']; save('state.json', st); log('something changed; it is looked at again in the next check'); return
    r = compare(base, now, mode)
    for x in r['done']: tell('Live now: ' + x)
    base['cells'] = r['base']; save('base.json', base); held(r['held'])
    if r['held'] and st.get('told') != r['held']:
        tell('%d change%s waiting for you: %s. See sheet/WAITING.md' % (len(r['held']), 's' if len(r['held']) > 1 else '', '; '.join(x['what'] for x in r['held'][:3])))
    st['told'] = r['held']; save('state.json', st)


def calendar_text(url):
    """The calendar's lines, or None if the file is the one we have already looked at."""
    d = DIR / 'calendar'; d.mkdir(exist_ok=True); st = load('calendar/state.json', {}); new = d / 'coming.pdf'; new.unlink(missing_ok=True)
    r = subprocess.run(['curl', '-sSL', '-m', '60', '-w', '%{http_code}', '-o', str(new)] + (['-H', 'If-None-Match: ' + st['etag']] if st.get('etag') and st.get('url') == url else []) + ['-D', str(d / 'head.txt'), url], capture_output=True, text=True)
    code = r.stdout.strip()[-3:]
    if code == '304': return None
    if code != '200' or not new.exists() or new.read_bytes()[:4] != b'%PDF': raise RuntimeError('the calendar file did not open (%s)' % (r.stderr.strip()[-120:] or code))
    tag = re.findall(r'(?im)^etag:\s*(.+?)\s*$', (d / 'head.txt').read_text())
    t = subprocess.run(['pdftotext', '-layout', str(new), '-'], capture_output=True, text=True); lines = [re.sub(r'\s+', ' ', x).strip() for x in t.stdout.splitlines() if x.strip()]
    if t.returncode or len(lines) < 20: raise RuntimeError('the calendar file could not be read')
    new.replace(d / 'latest.pdf'); st.update(url=url, etag=tag[-1] if tag else ''); save('calendar/state.json', st); return lines


def check_calendar(settle=False):
    url = load('config.json', {}).get('calendar'); note = DIR / 'CALENDAR.md'
    if not url: return
    if settle: st = load('calendar/state.json', {}); st.pop('etag', None); save('calendar/state.json', st)
    now = calendar_text(url)
    if now is None: return
    was = load('calendar/base.json')
    if settle or was is None: save('calendar/base.json', now); note.unlink(missing_ok=True); return log('following the academic calendar, %d lines' % len(now))
    gone, came = [x for x in was if x not in now], [x for x in now if x not in was]
    if not gone and not came: note.unlink(missing_ok=True); return log('the calendar file is new but says the same')
    note.write_text('# The academic calendar has changed\n\nNo longer there:\n\n' + '\n'.join('- ' + x for x in gone) + '\n\nNew:\n\n' + '\n'.join('- ' + x for x in came) + '\n\nOnce our dates (build/sem2.json) match: `python3 build/sheet_watch.py calendar`\n')
    tell('The academic calendar has changed: ' + '; '.join((came or gone)[:3]) + '. See sheet/CALENDAR.md')


def base_now():
    """The sheet as it is now is what our site shows: changes are counted from here."""
    conf = load('config.json', {}); st = load('state.json', {}); now = read(fetch(conf.get('link', ''), conf.get('remote', 'gdrive')), conf.get('term', 2), conf.get('tab'))
    if not now['tab']: raise RuntimeError('there is no timetable for this semester in the sheet')
    save('base.json', now); st.update(base_tab=now['tab']); [st.pop(k, None) for k in ('last', 'told', 'first', 'gone')]; save('state.json', st); held([]); log('following tab "%s", %d classes' % (now['tab'], len(now['cells'])))


def install():
    import plistlib
    PLIST.write_bytes(plistlib.dumps({'Label': LABEL, 'ProgramArguments': [sys.executable, str(BASE / 'build/sheet_watch.py'), 'auto'], 'StartInterval': 1800, 'RunAtLoad': True,
        'ProcessType': 'Background', 'StandardOutPath': '/dev/null', 'StandardErrorPath': str(Path.home() / 'Library/Logs/thirty-sheet.log')}))
    subprocess.run(['launchctl', 'bootout', 'gui/%d/%s' % (os.getuid(), LABEL)], capture_output=True)
    print(subprocess.run(['launchctl', 'bootstrap', 'gui/%d' % os.getuid(), str(PLIST)], capture_output=True, text=True).stderr or 'installed: every half hour while this Mac is on')


def main(a):
    DIR.mkdir(exist_ok=True); do = a[0] if a else 'auto'
    if do == 'install': return install()
    if do == 'remove': subprocess.run(['launchctl', 'bootout', 'gui/%d/%s' % (os.getuid(), LABEL)]); PLIST.unlink(missing_ok=True); return print('it no longer runs by itself')
    if do == 'link':
        c = load('config.json', {}); c['link'] = a[1]; c.pop('tab', None); save('config.json', c); [(DIR / f).unlink(missing_ok=True) for f in ('state.json', 'base.json', 'WAITING.md')]; return print('following the new sheet')
    if do == 'calendar' and len(a) > 1: c = load('config.json', {}); c['calendar'] = a[1]; save('config.json', c)
    if do == 'status':
        st = load('state.json', {}); print('last checked', st.get('checked', 'never'), '|', st.get('trouble') or ('following "%s"' % st['base_tab'] if st.get('base_tab') else 'waiting for this semester\'s timetable'))
        for f in ('WAITING.md', 'CALENDAR.md'):
            if (DIR / f).exists(): print((DIR / f).read_text())
        return
    lock = open(DIR / 'lock', 'w')
    try: fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
    except OSError: return print('a check is already running')
    try: check_calendar(do == 'calendar')
    except Exception as e:
        cs = load('calendar/state.json', {}); cs['fails'] = cs.get('fails', 0) + 1; save('calendar/state.json', cs); (tell if cs['fails'] == 4 else log)('The calendar check did not work: ' + str(e))
    else:
        cs = load('calendar/state.json', {})
        if cs.pop('fails', None): save('calendar/state.json', cs)
    if do == 'calendar': return
    try: base_now() if do in ('skip', 'base') else check('approve' if do == 'approve' else 'auto')
    except Exception as e:
        # One failed check can be the connection. Four in a row are worth a word, once.
        st = load('state.json', {}); st['fails'] = st.get('fails', 0) + 1; st['trouble'] = str(e); save('state.json', st)
        (tell if st['fails'] == 4 else log)('The check did not work: ' + str(e)); sys.exit(1)


if __name__ == '__main__': main(sys.argv[1:])
