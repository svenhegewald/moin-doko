#!/bin/sh
# Baut Doppelkopf.html: die ganze App samt Schriften in einer Datei zum Doppelklicken (braucht Node)
${ESBUILD:-npx --yes esbuild} app/app.js --bundle --format=iife --charset=utf8 --log-level=warning --outfile=.bundle.js
python3 - <<'PY'
import base64, re
h = open('app/index.html', encoding='utf8').read(); j = open('.bundle.js', encoding='utf8').read(); t = '<script type="module" src="app.js"></script>'
assert h.count(t) == 1 and '</script' not in j
h = re.sub(r'url\(([\w-]+\.woff2)\)', lambda m: 'url(data:font/woff2;base64,' + base64.b64encode(open('app/' + m[1], 'rb').read()).decode() + ')', h)
# Sperre: Der Browser lehnt jede Verbindung ins Internet ab, die App besteht nur aus dieser Datei
csp = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; font-src data:; form-action 'none'; base-uri 'none'"
h = h.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta http-equiv="Content-Security-Policy" content="' + csp + '">', 1)
h = h.replace(t, '<script>\n' + j + '</script>')
assert not re.search(r'https?://|claude|anthropic|google', h, re.I), 'Die Datei darf nichts von außen laden'
open('Doppelkopf.html', 'w', encoding='utf8').write(h)
PY
rm .bundle.js
