"""Write the plugin page's five sample pictures (docs/img) from samples.html's output and the previews."""
import sys, re, json, html, base64, io, os
from PIL import Image, ImageDraw, ImageFont
dom, root = sys.argv[1], sys.argv[2]
out = json.loads(html.unescape(re.search(r'<pre id="out">(.*?)</pre>', open(dom).read(), re.S).group(1)))
dst = f'{root}/docs/img'
os.makedirs(dst, exist_ok=True)
names = {'orbit': '2-orbit', 'interface': '3-interface', 'lattice': '4-lattice', 'ready': '5-ready'}
for k, v in out.items():
    Image.open(io.BytesIO(base64.b64decode(v.split(',', 1)[1]))).convert('L').save(f'{dst}/{names[k]}.png', optimize=True)
bold = ImageFont.truetype('/usr/share/fonts/liberation/LiberationSans-Bold.ttf', 40)
reg = ImageFont.truetype('/usr/share/fonts/liberation/LiberationSans-Regular.ttf', 32)
P = f'{root}/assets/previews'
order = [('pencil', 'Pencil sketch'), ('minimal', 'Minimal'), ('gamer', 'Gamer'), ('orbit', 'Orbit'), ('interface', 'Interface'), ('lattice', 'Lattice'), ('ready', 'Ready')]
W, H, cols = 480, 640, 4
sheet = Image.new('L', (cols * W + (cols + 1) * 40, 2 * H + 3 * 40 + 80), 0xe6)
d = ImageDraw.Draw(sheet)
for i, (lk, name) in enumerate(order):
    im = Image.open(f'{P}/{lk}-manta.png').convert('L').resize((W, H), Image.LANCZOS)
    x = 40 + (i % cols) * (W + 40); y = 40 + (i // cols) * (H + 80)
    d.rounded_rectangle([x - 10, y - 10, x + W + 10, y + H + 10], 18, fill=0x26)
    sheet.paste(im, (x, y))
    d.text((x, y + H + 20), name, fill=0x13, font=bold)
x = 40 + 3 * (W + 40); y = 40 + (H + 80)
d.text((x, y + 200), 'SuperHubOne', fill=0x13, font=ImageFont.truetype('/usr/share/fonts/liberation/LiberationSans-Bold.ttf', 56))
d.text((x, y + 290), 'Seven looks.\nOne home screen.\nManta and Nomad.', fill=0x43, font=reg, spacing=14)
sheet.save(f'{dst}/1-looks.png', optimize=True)
print(sorted(os.listdir(dst)))
