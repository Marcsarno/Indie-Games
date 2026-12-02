import json, math
D='/home/user/indie-games/city-clone/viewer/worlds/arcade/'
g=json.load(open(D+'graph.json')); col=json.load(open(D+'colliders.json')); w=json.load(open(D+'world.json'))
def segd(p,a,b):
    ax,ay=a;bx,by=b;dx,dy=bx-ax,by-ay;l=dx*dx+dy*dy
    t=0 if l==0 else max(0,min(1,((p[0]-ax)*dx+(p[1]-ay)*dy)/l)); return math.hypot(p[0]-ax-t*dx,p[1]-ay-t*dy)
def road(p):
    best=(1e9,None)
    for e in g['edges']:
        for i in range(len(e['pts'])-1):
            d=segd(p,e['pts'][i],e['pts'][i+1])
            if d<best[0]: best=(d,e)
    return best
def poly_of(c):
    if c['t']=='poly': return c['pts']
    if c['t']=='box':
        a=math.radians(c.get('rz',0)); hw,hd=c['w']/2,c['d']/2; ca,sa=math.cos(a),math.sin(a)
        return [[c['x']+x*ca-y*sa,c['y']+x*sa+y*ca] for x,y in [(-hw,-hd),(hw,-hd),(hw,hd),(-hw,hd)]]
def inside(p,poly):
    n=len(poly);r=False
    for i in range(n):
        a=poly[i];b=poly[(i+1)%n]
        if (a[1]>p[1])!=(b[1]>p[1]) and p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0]: r=not r
    return r
def clear(p):
    best=(1e9,None)
    for c in col:
        if c['t']=='circle': d=math.hypot(p[0]-c['x'],p[1]-c['y'])-c['r']
        else:
            P=poly_of(c); d=min(segd(p,P[i],P[(i+1)%len(P)]) for i in range(len(P)))
            if inside(p,P): d=-d
        if d<best[0]: best=(d,c)
    return best
LM={l[0]:[l[1],l[2]] for l in w['landmarks']}
S={s['id']:s for s in w['shops']}
pts=[('J2 ring 7-Eleven',S['711']['out'],4.5),('J5/J9 ring CVS',S['cvs']['out'],4.5),('J8 ring McD (on foot)',S['mcd']['out'],4.5),('J8 pickup ring McD (car, r7)',S['mcd']['out'],7),
 ('Home ring (r6)',w['home']['at'],6),('Maaco ring (deliver r5)',w['garage']['at'],5),('J3 muscle car spawn',[226,400],2.6),('J4 mail truck spawn',[228,588],3),
 ('J6 ice cream start',[430,620],0),('J10 truck start',[250,430],0),('J9 Trash Mountain (r38)',LM['Trash Mountain'],38),
 ('Aaron hangout',w['crew'][1]['at'][:2],1),('Aaron ride',w['crew'][1]['ride'][:2],2.6),('Chris hangout',w['crew'][2]['at'][:2],1),('Chris ride',w['crew'][2]['ride'][:2],1.5),('Marc hangout',w['crew'][0]['at'][:2],1),
 ('Police landmark',LM['Police'],0),('City Hall landmark',LM['City Hall'],0)]
for p in [[250, 520], [330, 330], [430, 250], [620, 330], [620, 520], [520, 710], [330, 710], [250, 620]]:
    n=min(g['nodes'],key=lambda n:(n['x']-p[0])**2+(n['y']-p[1])**2); pts.append((f'J4 stop {p}->node',[n['x'],n['y']],0))
for name,p,r in pts:
    d,e=road(p); cd,c=clear(p)
    what = c.get('car') or c['t']
    print(f"{name:34s} ({p[0]:.0f},{p[1]:.0f})  road '{e['road']}' {d:5.1f} m away (road half-width {e['hw']:.1f})  nearest obstacle {cd:5.1f} m ({what}{' low' if c.get('low') else ''}{' soft' if c.get('soft') else ''})  ring r={r}")
# old-map respawn points
for k,p in dict(wasted=[930,600],busted=[1030,600]).items():
    x,z=(p[0]-690)*.43,(p[1]-545)*.43; print(k,'respawn target plan',round(x,1),round(-z,1),'nearest road',road([x,-z])[1]['road'],round(road([x,-z])[0],1))
# mail course: real route length vs straight-line*1.25
import heapq
N=g['nodes']; adj={}
for e in g['edges']: adj.setdefault(e['a'],[]).append((e['b'],e['L'])); adj.setdefault(e['b'],[]).append((e['a'],e['L']))
def sp(a,b):
    dist={a:0};pq=[(0,a)]
    while pq:
        d,u=heapq.heappop(pq)
        if u==b: return d
        if d>dist.get(u,1e9): continue
        for v,l in adj.get(u,[]):
            if d+l<dist.get(v,1e9): dist[v]=d+l; heapq.heappush(pq,(d+l,v))
ni=lambda p:min(range(len(N)),key=lambda i:(N[i]['x']-p[0])**2+(N[i]['y']-p[1])**2)
seq=[[228,588]]+[[250, 520], [330, 330], [430, 250], [620, 330], [620, 520], [520, 710], [330, 710], [250, 620]]
real=0;straight=0
for a,b in zip(seq,seq[1:]):
    r=sp(ni(a),ni(b)); s=math.hypot(N[ni(b)]['x']-(a[0] if a is seq[0] else N[ni(a)]['x']),N[ni(b)]['y']-(a[1] if a is seq[0] else N[ni(a)]['y'])); real+=r; straight+=s; print('  leg',a,'->',b,'route',round(r),'straight',round(s))
T=round(straight*1.25/10.5+15); print('mail course: real route',round(real),'m, straight',round(straight),'m, timer',T,'s -> needs average',round(real/(T),1),'m/s =',round(real/T*3.6),'km/h incl. corners + 8 stops')
for nm,a,b in [('J8 Aaron ride -> McD',w['crew'][1]['ride'][:2],S['mcd']['out']),('J8 McD -> home',S['mcd']['out'],w['home']['at']),('J5/J9 CVS -> home',S['cvs']['out'],w['home']['at']),('J9 Chris -> Trash Mtn',w['crew'][2]['ride'][:2],LM['Trash Mountain']),('J3 casino -> Maaco',[226,400],w['garage']['at']),('J2 7-Eleven -> Maaco',S['711']['out'],w['garage']['at']),('Marc hangout -> CVS',w['crew'][0]['at'][:2],S['cvs']['out']),('Marc hangout -> 7-Eleven',w['crew'][0]['at'][:2],S['711']['out'])]:
    print(nm,'route',round(sp(ni(a),ni(b))),'m')
