import json, os, sys
from PIL import Image, ImageDraw
H = os.path.dirname(os.path.abspath(__file__)); G = json.load(open(f'{H}/../viewer/worlds/arcade/graph.json')); N = G['nodes']
def has(n, *k): return any(any(q in r for q in k) for r in n['roads'])
groups = {'diag': [i for i, n in enumerate(N) if has(n, 'Diagonal')],
 'ave': [i for i, n in enumerate(N) if has(n, 'Lyons', 'Sample', 'rbt') and not has(n, 'Diagonal')],
 'pkwy': [i for i, n in enumerate(N) if has(n, 'Canal Pkwy') and not has(n, 'Diagonal', 'Sample')],
 'east': [i for i, n in enumerate(N) if n['x'] > 775 and not has(n, 'Canal Pkwy')],
 'dead': [i for i, n in enumerate(N) if n['dead'] and n['x'] <= 775]}
used = set(sum(groups.values(), [])); groups['grid'] = [i for i in range(len(N)) if i not in used]
only = sys.argv[1:] 
for g, ids in groups.items():
    print(g, len(ids), ids)
    if only and g not in only: continue
    for k in range(0, len(ids), 6):
        sh = Image.new('RGB', (1140, 760), 'black'); d = ImageDraw.Draw(sh)
        for j, i in enumerate(ids[k:k + 6]):
            x, y = (j % 3) * 380, (j // 3) * 380; sh.paste(Image.open(f'{H}/junc/{i}.png').convert('RGB'), (x, y)); d.rectangle([x, y, x + 170, y + 26], fill='black'); d.text((x + 4, y + 2), f"{i} ({round(N[i]['x'])},{round(N[i]['y'])})", fill='yellow'); d.text((x + 4, y + 13), ' / '.join(N[i]['roads'])[:30], fill='white')
        sh.save(f'{H}/junc/{g}{k // 6}.jpg', quality=90)
