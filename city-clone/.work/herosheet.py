from PIL import Image
import sys
D='/home/user/indie-games/city-clone/.work/r69/'; pre=sys.argv[1]
ims=[Image.open(D+f'{pre}_{k}_{v}.png').convert('RGB') for k in ['jeep','tesla','moto'] for v in ['rear','front']]
w,h=ims[0].size; s=Image.new('RGB',(w*2,h*3))
for i,im in enumerate(ims): s.paste(im,((i%2)*w,(i//2)*h))
s.save(D+f'hero_{pre}.jpg',quality=82)
