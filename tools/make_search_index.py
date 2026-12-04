"""Regenerate js/search-index.json and keep the g-page Prev/Next chain in sync.

After a new gN.html is added by hand, run this script: the Prev/Next pills on
the neighbouring page, index.html, 404.html and the new page itself are
rewritten from the highest page number, the 404 guide link is pointed at the
new top page, and the search index picks the page up.
"""

import html
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'js', 'search-index.json')

SKIP = {'search.html', '404.html'}
SNIPPET = 320
MAX_TEXT = 8000  # keep in sync with MAX_TEXT_LEN in js/search-worker.js

TAG_RE = re.compile(r'(?s)<[^>]+>')
FLAT_RE = re.compile(r'(?s)<(script|style)\b.*?</\1>')
CHROME_RE = re.compile(r'(?s)<!-- chrome:start -->.*?<!-- chrome:end -->')
COPY_BTN_RE = re.compile(r'(?s)<button[^>]*class="coin-copy"[^>]*>.*?</button>')
G_RE = re.compile(r'^g(\d+)\.html$')
PILL_RE = re.compile(r'(<a class="nav-pill" href=")([^"]*)(">(Prev|Next)</a>)')
GUIDE_RE = re.compile(r'(The guides begin with <a href=")[^"]*(">)[^<]*(</a>)')


def text_of(raw):
    plain = TAG_RE.sub(' ', raw)
    return re.sub(r'\s+', ' ', html.unescape(plain)).strip()


def first(raw, pattern):
    m = re.search(pattern, raw, re.S | re.I)
    return m.group(1) if m else ''


def read(name):
    path = os.path.join(ROOT, name)
    with open(path, encoding='utf-8') as handle:
        return handle.read()


def cut(value, size):
    if len(value) <= size:
        return value
    head = value[:size]
    stop = head.rfind(' ')
    return head[:stop] if stop > size - 40 else head


def entry(name):
    raw = read(name)
    m = re.search(r'(?s)<body[^>]*>(.*?)</body>', raw)
    if not m:
        raise SystemExit('no body in ' + name)
    body_html = m.group(1)
    body_html = CHROME_RE.sub(' ', body_html)
    body_html = COPY_BTN_RE.sub(' ', body_html)
    head = raw[:m.start()]

    title = (
        text_of(first(body_html, r'<h1[^>]*>(.*?)</h1>'))
        or text_of(first(body_html, r'<h2[^>]*>(.*?)</h2>'))
        or text_of(first(head, r'<title>(.*?)</title>'))
    )
    lead = text_of(first(body_html, r'</h[12]\s*>\s*<p(?: [^>]*)?>(.*?)</p>'))
    desc = text_of(first(head, r'<meta name="description"\s+content="([^"]*)"'))
    keywords = text_of(first(head, r'<meta name="keywords"\s+content="([^"]*)"'))

    # Coin pages carry a "Name - pu369.com" description and no lead; show real prose.
    if not lead or desc.endswith(' - pu369.com'):
        for para in re.findall(r'<p(?: [^>]*)?>(.*?)</p>', body_html, re.S | re.I):
            if len(text_of(para)) > 60:
                lead = text_of(para)
                break

    snippet = ' '.join(p for p in (lead or desc, keywords) if p)
    body = cut(snippet, SNIPPET)
    text = cut(text_of(FLAT_RE.sub(' ', body_html)), MAX_TEXT)

    if not title:
        raise SystemExit('no title for ' + name)
    for char in title + body + text:
        if ord(char) > 127:
            raise SystemExit('non-ascii in %s: %r' % (name, char))
    return {'url': '/' + name, 'title': title, 'body': body, 'text': text}


def read_raw(name):
    with open(os.path.join(ROOT, name), encoding='utf-8', newline='') as handle:
        return handle.read()


def write_raw(name, text):
    with open(os.path.join(ROOT, name), 'w', encoding='utf-8', newline='') as handle:
        handle.write(text)


def page_title(name):
    raw = read(name)
    m = re.search(r'(?s)<body[^>]*>(.*?)</body>', raw)
    body_html = m.group(1) if m else raw
    title = (
        text_of(first(body_html, r'<h1[^>]*>(.*?)</h1>'))
        or text_of(first(body_html, r'<h2[^>]*>(.*?)</h2>'))
        or text_of(first(raw, r'<title>(.*?)</title>'))
    )
    if not title:
        raise SystemExit('no title in ' + name)
    return title


def changed_lines(old, new):
    return [i + 1 for i, (a, b) in enumerate(zip(old.splitlines(), new.splitlines())) if a != b]


def line_ranges(numbers):
    ranges = []
    for n in numbers:
        if ranges and n == ranges[-1][1] + 1:
            ranges[-1] = (ranges[-1][0], n)
        else:
            ranges.append((n, n))
    return ranges


def set_pills(name, prev_href, next_href, edited):
    raw = read_raw(name)
    wanted = {'Prev': prev_href, 'Next': next_href}

    def repl(match):
        href = wanted[match.group(4)]
        if match.group(2) == href:
            return match.group(0)
        return match.group(1) + href + match.group(3)

    updated = PILL_RE.sub(repl, raw)
    if len(PILL_RE.findall(raw)) < 2:
        print('warning: %s has no Prev/Next pills, chain links not updated' % name)
    if updated != raw:
        write_raw(name, updated)
        edited.setdefault(name, set()).update(changed_lines(raw, updated))


def fix_chain():
    pages = []
    for name in os.listdir(ROOT):
        m = G_RE.match(name)
        if m:
            pages.append((int(m.group(1)), name))
    if not pages:
        raise SystemExit('no gN.html pages found')
    pages.sort()
    top = pages[-1][0]
    top_name = 'g%d.html' % top

    edited = {}
    set_pills('index.html', '#', top_name, edited)
    set_pills('404.html', '#', top_name, edited)
    for num, name in pages:
        prev_href = 'g%d.html' % (num + 1) if num < top else 'index.html'
        next_href = 'g%d.html' % (num - 1) if num > 1 else '#'
        set_pills(name, prev_href, next_href, edited)

    title = page_title(top_name)
    raw = read_raw('404.html')
    updated, count = GUIDE_RE.subn(
        lambda m: m.group(1) + top_name + m.group(2) + title + m.group(3), raw, count=1)
    if not count:
        print('warning: 404.html has no "guides begin with" sentence')
    elif updated != raw:
        write_raw('404.html', updated)
        edited.setdefault('404.html', set()).update(changed_lines(raw, updated))

    return edited


def report_edits(edited):
    if not edited:
        print('无修改')
        return
    print('修改页面：')
    for name in sorted(edited):
        parts = []
        for start, end in line_ranges(sorted(edited[name])):
            parts.append('第%d行' % start if start == end else '第%d-%d行' % (start, end))
        print('  %s: %s' % (name, ', '.join(parts)))


def main():
    edited = fix_chain()
    report_edits(edited)
    names = sorted(
        n for n in os.listdir(ROOT)
        if n.endswith('.html') and n not in SKIP
    )
    items = [entry(n) for n in names]

    # One object per line: compact, diff-friendly, still valid JSON.
    with open(OUT, 'w', encoding='ascii', newline='\n') as handle:
        handle.write('[\n')
        handle.write(',\n'.join(json.dumps(it, ensure_ascii=True) for it in items))
        handle.write('\n]\n')

    print('documents: %d' % len(items))
    print('Not indexed: %s' % ', '.join(sorted(SKIP)))
    for it in items:
        print('  %-22s %-32s text %5d' % (it['url'], it['title'], len(it['text'])))

    try:
        input('按回车键退出...')
    except EOFError:
        pass


if __name__ == '__main__':
    main()