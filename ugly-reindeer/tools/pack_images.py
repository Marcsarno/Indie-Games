# Shrinks the generated pictures in art/raw into img/ for the game.
from PIL import Image, ImageFilter
import os; os.makedirs('img', exist_ok=True)
for n, s in (('bg_tall', (1024, 1536)), ('bg_wide', (1536, 1024))):
    Image.open(f'art/raw/{n}.png').convert('RGB').resize(s, Image.LANCZOS).save(f'img/{n}.jpg', quality=86, optimize=True)
for n in ('ic_cake', 'ic_hook', 'ic_cookie'):
    im = Image.open(f'art/raw/{n}.png').convert('RGBA'); a = im.getchannel('A').point(lambda v: 0 if v < 215 else 255).filter(ImageFilter.GaussianBlur(1.2)); im.putalpha(a)
    im = im.crop(a.getbbox()); w = max(im.size); sq = Image.new('RGBA', (w, w)); sq.paste(im, ((w - im.width) // 2, (w - im.height) // 2)); sq.resize((208, 208), Image.LANCZOS).save(f'img/{n}.webp', quality=88)
