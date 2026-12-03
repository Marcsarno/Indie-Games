import sys, json, os
from PIL import Image
tag = sys.argv[1]; T = json.load(open(f'r73/_tiles_{tag}.json')); ims = [Image.open(p).convert('RGB') for p in T]; w, h = ims[0].size
S = Image.new('RGB', (w * 8, h * 3), (255, 255, 255))
for i, im in enumerate(ims): S.paste(im, ((i % 8) * w, (i // 8) * h))
S.save(f'r73/walk_{tag}.png'); [os.remove(p) for p in T]; os.remove(f'r73/_tiles_{tag}.json'); print(S.size)
