"""Bundle the site into one self-contained HTML file (dist/skydenventures.html).

Useful for sharing a preview or hosting on a service that takes a single file.
Run from the project folder:  python3 tools/build.py
"""
import base64, os, re

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
read = lambda p: open(os.path.join(root, p), encoding='utf-8').read()

html = read('index.html')

def inline_css(m):
    return '<style>\n' + read(m.group(1)) + '\n</style>'

def inline_js(m):
    return '<script>\n' + read(m.group(1)) + '\n</script>'

html = re.sub(r'<link rel="stylesheet" href="([^"]+\.css)">', inline_css, html)
html = re.sub(r'<script src="([^"]+\.js)"></script>', inline_js, html)

logo = 'data:image/png;base64,' + base64.b64encode(open(os.path.join(root, 'assets/images/logo.png'), 'rb').read()).decode()
html = html.replace('assets/images/logo.png', logo)

os.makedirs(os.path.join(root, 'dist'), exist_ok=True)
out = os.path.join(root, 'dist', 'skydenventures.html')
open(out, 'w', encoding='utf-8').write(html)
print('Built', out, f'({len(html)//1024} KB)')
