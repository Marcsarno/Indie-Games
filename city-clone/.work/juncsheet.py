import json, sys, os
from PIL import Image, ImageDraw
H = os.path.dirname(os.path.abspath(__file__)); W = sys.argv[1]; G = json.load(open(f'{H}/../viewer/worlds/{W}/graph.json')); N = G['nodes']
ids = [int(v) for v in sys.argv[2].split(',')] if len(sys.argv) > 2 else list(range(len(N))); per = 20; S = 380
for k in range(0, len(ids), per):
    sh = Image.new('RGB', (S * 5, S * 4), 'black'); d = ImageDraw.Draw(sh)
    for j, i in enumerate(ids[k:k + per]):
        im = Image.open(f'{H}/junc/{i}.png').convert('RGB').resize((S, S)); x, y = (j % 5) * S, (j // 5) * S; sh.paste(im, (x, y))
        d.rectangle([x, y, x + 150, y + 26], fill='black'); d.text((x + 4, y + 2), f"{i} ({round(N[i]['x'])},{round(N[i]['y'])})", fill='yellow'); d.text((x + 4, y + 13), ' / '.join(N[i]['roads'])[:28], fill='white')
    sh.save(f'{H}/junc/sheet{k // per}.jpg', quality=88); print('sheet', k // per)
