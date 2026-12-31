"""Runs wb_pages.py until every record is done: waits when the internet is away, then tries the failed records once more.
Stops for good if the site refuses. Usage: python harvest/pdf_links/wb_night.py"""
import csv, json, os, subprocess, sys, time
W = 'D:/AKSP/work/wb-946/'; F = W + 'results.jsonl'
say = lambda *a: print(time.strftime('%d %H:%M'), *a, flush=True)
rows = lambda: [json.loads(l) for l in open(F, encoding='utf8') if l.strip()]


def run():
    ok0 = 0
    for n in range(60):
        c = subprocess.run([sys.executable, '-u', 'D:/AKSP/harvest/pdf_links/wb_pages.py'], cwd='D:/AKSP').returncode
        if c == 3: say('The site refuses: stopped'); sys.exit(3)
        left = 946 - len(rows())
        if c == 0 and not left: return
        ok0 += c == 0
        if ok0 >= 3:                                                                   # the internet works, but these pages never answer
            have = {o['h'] for o in rows()}
            with open(F, 'a', encoding='utf8') as g:
                for r in csv.DictReader(open('D:/AKSP/reports/pdf-links/worldbank-no-pdf.csv', encoding='utf-8-sig')):
                    h = r['record'].split('/handle/')[-1]
                    if h not in have: g.write(json.dumps(dict(h=h, title=r['title'], link=r['current link'], pdf='', ok=False, cover=False, why='no answer after 3 tries'), ensure_ascii=False) + '\n')
            return
        say('exit', c, 'left', left, '- again in 5 minutes'); time.sleep(300)
    say('Too many tries'); sys.exit(4)


if __name__ == '__main__':
    run(); R = rows(); again = [o for o in R if not o['ok']]
    say('first pass done:', len(R), 'checked,', len(again), 'to try again')
    if again and not os.path.exists(W + 'first-pass.jsonl'):
        os.replace(F, W + 'first-pass.jsonl')
        with open(F, 'w', encoding='utf8') as g: g.writelines(json.dumps(o, ensure_ascii=False) + '\n' for o in R if o['ok'])
        run()
    R = rows(); say('ALL DONE:', len(R), 'checked,', sum(o['ok'] for o in R), 'PDFs,', sum(o['cover'] for o in R), 'covers')
