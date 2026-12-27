# Shrinks the generated pictures in art/raw into img/ for the game.
from PIL import Image, ImageFilter
import os; os.makedirs('img', exist_ok=True)
Image.open('art/raw/bg_phone.png').convert('RGB').resize((880, 1904), Image.LANCZOS).save('img/bg_tall.jpg', quality=87, optimize=True)
Image.open('art/raw/l_back.png').convert('RGB').resize((820, 1230), Image.LANCZOS).save('img/t_back.jpg', quality=82, optimize=True)
def cut(name, out, width, box=None, q=86):
    im = Image.open(f'art/raw/{name}.png').convert('RGBA'); im = im.crop(box) if box else im
    a = im.getchannel('A').point(lambda v: 0 if v < 24 else v); im.putalpha(a); im = im.crop(a.getbbox()); im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS); im.save(f'img/{out}.webp', quality=q); print(out, im.size)
cut('logo_a', 't_logo', 960); cut('l_deer', 't_deer', 900); cut('smug', 'smug', 420)
g = Image.open('art/raw/l_gifts.png').convert('RGBA'); col = [max(c) > 60 for c in [g.getchannel('A').crop((x, 0, x + 1, g.height)).getdata() for x in range(g.width)]]
runs, start = [], None
for x, on in enumerate(col + [False]):
    if on and start is None: start = x
    if not on and start is not None:
        if x - start > 60: runs.append((start, x))
        start = None
assert len(runs) == 5, runs
for k, (a, b) in enumerate(runs): cut('l_gifts', f't_gift{k}', 230, (a, 0, b, g.height))
d = Image.open('img/t_deer.webp'); w = d.width; h = d.crop((round(w * .04), 0, round(w * .93), round(w * .66))); h.resize((150, round(h.height * 150 / h.width)), Image.LANCZOS).save('img/head.webp', quality=88)
for n in ('ic_cake', 'ic_hook', 'ic_cookie'):
    im = Image.open(f'art/raw/{n}.png').convert('RGBA'); a = im.getchannel('A').point(lambda v: 0 if v < 215 else 255).filter(ImageFilter.GaussianBlur(1.2)); im.putalpha(a)
    im = im.crop(a.getbbox()); w = max(im.size); sq = Image.new('RGBA', (w, w)); sq.paste(im, ((w - im.width) // 2, (w - im.height) // 2)); sq.resize((208, 208), Image.LANCZOS).save(f'img/{n}.webp', quality=88)
