"""Write the pictures gen.js drew (data URLs in the dumped page) into the plugin, plus the previews of the
three original looks (from their own screenshots), and src/looks/spec.json."""
import base64, html, json, os, re, sys
from PIL import Image
dom, root = sys.argv[1], sys.argv[2]
m = re.search(r'<pre id="out">(.*?)</pre>', open(dom, encoding='utf-8').read(), re.S)
out = json.loads(html.unescape(m.group(1)))
n = 0
for path, data in out.items():
    if path == 'spec.json':
        os.makedirs(f'{root}/src/looks', exist_ok=True)
        json.dump(json.loads(data), open(f'{root}/src/looks/spec.json', 'w'), indent=1)
        continue
    dst = f'{root}/assets/{path}'
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    open(dst, 'wb').write(base64.b64decode(data.split(',', 1)[1]))
    n += 1
# the original looks on the Manta: their published screenshots
plugins = os.path.dirname(root)
for look, shot in [('pencil', 'SuperHub/docs/img/superhub/1-home.png'), ('minimal', 'SuperHub-v2/docs/img/superhub-v2/1-home.png'), ('gamer', 'SuperHub-v3/docs/img/superhub-v3/1-home.png')]:
    im = Image.open(f'{plugins}/{shot}').convert('L').resize((720, 960), Image.LANCZOS)
    im.save(f'{root}/assets/previews/{look}-manta.png', optimize=True)
    if look == 'gamer':  # the console scales to fit, so it looks the same on the Nomad
        im.save(f'{root}/assets/previews/gamer-nomad.png', optimize=True)
    n += 1
# greyscale + optimise everything we drew (the screen is greyscale anyway)
for dirpath, _, files in os.walk(f'{root}/assets'):
    for f in files:
        if f.endswith('.png') and ('/looks/' in dirpath + '/' or '/previews' in dirpath) and dirpath.split('/assets/')[1].split('/')[0] in ('looks', 'previews'):
            p = os.path.join(dirpath, f)
            if '/looks/pencil' in p or '/looks/minimal' in p or '/looks/gamer' in p:
                continue
            im = Image.open(p)
            im = im.convert('LA') if im.mode in ('RGBA', 'LA', 'P') else im.convert('L')
            if im.mode == 'LA' and im.getextrema()[1][0] == 255:
                im = im.convert('L')
            im.save(p, optimize=True)
print(f'{n} pictures written')
