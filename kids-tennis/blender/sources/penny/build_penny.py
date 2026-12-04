"""Penny, Mini Sports Club concept #5. Blender 4.x, no external assets.
Run: blender -b -t 8 --python build_penny.py -- [output directory]
"""
import bpy, math, sys, os
from mathutils import Vector, Matrix
from math import sin, cos, sqrt, pi
out = sys.argv[sys.argv.index('--')+1] if '--' in sys.argv else os.path.dirname(__file__)
os.makedirs(out, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
A=bpy.data.collections.new("PENNY • editable parts"); S.collection.children.link(A)
P=bpy.data.collections.new("Studio • not exported"); S.collection.children.link(P)
C=bpy.data.collections.new("Court • not exported"); S.collection.children.link(C)

def material(n, color, rough=.67):
    h=color.lstrip('#'); sr=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    lin=[x/12.92 if x<.04045 else ((x+.055)/1.055)**2.4 for x in sr]
    m=bpy.data.materials.new(n); m.diffuse_color=(*lin,1); m.use_nodes=True
    b=m.node_tree.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value=(*lin,1)
    b.inputs['Roughness'].default_value=rough
    return m
navy=material("01 • midnight navy","202A40")
ivory=material("02 • warm ivory","FFF1D8")
black=material("03 • soft black","101524",.46)
teal=material("04 • marine teal","21AEB0")
gold=material("05 • tangerine","FF8A21")
beak=material("06 • golden beak","FF8618")
grip=material("07 • navy grip","273345")
blue=material("Court cobalt","345FA7")
orange=material("Runoff burnt orange","C96D43")
floor=material("Studio blue","536F96")
base=material("Plinth ceramic","324E73")
lime=material("Ball citron","DDF032")
rstring=material("Racket cream","FFEDC6")

def tocoll(o,col):
    for c in list(o.users_collection): c.objects.unlink(o)
    col.objects.link(o)
    return o
def mark(o,n,m,col=A,smooth=True):
    o.name=n; o.data.materials.append(m); tocoll(o,col)
    if smooth and o.type=='MESH':
        for p in o.data.polygons: p.use_smooth=True
    return o
def mesh(n,v,f,m,col=A):
    b=bpy.data.meshes.new(n); b.from_pydata(v,[],f); b.update()
    # Make normals consistent regardless of the parametric path direction.
    import bmesh
    bm=bmesh.new();bm.from_mesh(b);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(b);bm.free()
    o=bpy.data.objects.new(n,b); col.objects.link(o); o.data.materials.append(m)
    for p in o.data.polygons:p.use_smooth=True
    return o
def egg(n,p,s,m,rot=0,seg=16,rings=8,col=A):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=rings,location=p)
    o=bpy.context.object; o.scale=s;o.rotation_euler[1]=rot
    return mark(o,n,m,col)
def rod(n,a,b,r,m,r2=None,k=10,col=A):
    a,b=Vector(a),Vector(b); d=b-a
    bpy.ops.mesh.primitive_cone_add(vertices=k,radius1=r,radius2=r if r2 is None else r2,depth=d.length,location=(a+b)/2)
    o=bpy.context.object;o.rotation_euler=d.to_track_quat('Z','Y').to_euler()
    return mark(o,n,m,col)
def cube(n,p,s,m,edge=0,col=P):
    bpy.ops.mesh.primitive_cube_add(size=1,location=p)
    o=bpy.context.object;o.dimensions=s
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    mark(o,n,m,col,False)
    if edge:
        b=o.modifiers.new("Soft edge","BEVEL");b.width=edge;b.segments=3
        o.modifiers.new("Even normals","WEIGHTED_NORMAL")
    return o
def ellipse_tube(n,center,rx,rz,tube,m,theta=0,N=32,M=8):
    mat=Matrix.Rotation(theta,3,'Y'); center=Vector(center)
    v=[]; f=[]
    for j in range(N):
        a=2*pi*j/N; radial=Vector((cos(a),0,sin(a)))
        for k in range(M):
            b=2*pi*k/M
            pt=Vector((rx*cos(a),0,rz*sin(a)))+radial*tube*cos(b)+Vector((0,tube*sin(b),0))
            v.append(center+mat@pt)
    for j in range(N):
        for k in range(M):
            f.append((j*M+k,((j+1)%N)*M+k,((j+1)%N)*M+(k+1)%M,j*M+(k+1)%M))
    return mesh(n,v,f,m)

egg("Body • navy bean",(0,.015,.59),(.382,.292,.443),navy,seg=20,rings=10)
egg("Belly • cream bib",(0,-.216,.555),(.269,.096,.293),ivory,seg=18,rings=9)
egg("Head • navy crown",(0,-.026,1.17),(.472,.349,.434),navy,seg=20,rings=11)
# One continuous white mask, split visually by a notch, projected to the blue head.
outline=[(0,1.265),(.078,1.305),(.175,1.317),(.261,1.294),(.326,1.243),
(.351,1.173),(.342,1.083),(.29,1.005),(.217,.953),(.118,.921),
(0,.916),(-.118,.921),(-.217,.953),(-.29,1.005),(-.342,1.083),
(-.351,1.173),(-.326,1.243),(-.261,1.294),(-.175,1.317),(-.078,1.305)]
def cat(a,b,c,d,t):
    return .5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t)
per=[]
for j in range(len(outline)):
    q=[outline[(j+k)%len(outline)] for k in (-1,0,1,2)]
    for t in (0,.5): per.append(tuple(cat(*(p[i] for p in q),t) for i in range(2)))
def surf(x,z,lift=0):
    return -.026-.349*sqrt(max(.05,1-(x/.472)**2-((z-1.17)/.434)**2))-lift
v=[(0,surf(0,1.124,.017),1.124)]; f=[];N=len(per)
for w in (.3,.60,.86,1):
    for x,z in per:
        x=x*w; z=1.124+(z-1.124)*w
        v.append((x,surf(x,z,.014 if w==1 else .024),z))
for j in range(N):f.append((0,1+(j+1)%N,1+j))
for k in range(3):
    for j in range(N):f.append((1+k*N+j,1+k*N+(j+1)%N,1+(k+1)*N+(j+1)%N,1+(k+1)*N+j))
mesh("Face • one ivory mask",v,f,ivory)
for sig in (-1,1):
    x=.182*sig; z=1.17
    eye=egg("Oval eye "+str(sig),(x,surf(x,z,.029),z),(.047,.023,.076),black,rot=.1*sig,seg=12,rings=8)
# Rounded, downward-tapering puffin beak, with the tip projecting forward.
v=[];f=[]; n=16
for z,y,rx,ry in [(1.212,-.355,.014,.012),(1.186,-.388,.064,.044),
 (1.135,-.421,.108,.092),(1.079,-.444,.097,.101),
 (1.026,-.465,.061,.069),(.997,-.481,.017,.024),(.991,-.482,.004,.004)]:
    for j in range(n):
        a=2*pi*j/n;v.append((rx*cos(a),y+ry*sin(a),z))
for k in range(6):
    for j in range(n):f.append((k*n+j,k*n+(j+1)%n,(k+1)*n+(j+1)%n,(k+1)*n+j))
f.append(tuple(range(n-1,-1,-1)));f.append(tuple(range(6*n,7*n)))
mesh("Beak • rounded tangerine wedge",v,f,beak)
# Headband shell, elliptical and tapered around the crown, not a torus donut.
N=24; v=[]; f=[]
for z,s in [(1.297,1),(1.315,1.018),(1.384,1.025),(1.408,1.001),(1.392,.965),(1.315,.950)]:
    for j in range(N):
        a=2*pi*j/N
        v.append(((.472*sqrt(1-((z-1.17)/.434)**2)+.019)*s*cos(a),
        -.026+(.349*sqrt(1-((z-1.17)/.434)**2)+.021)*s*sin(a),z+.018*sin(a)))
for k in range(6):
    for j in range(N): f.append((k*N+j,k*N+(j+1)%N,((k+1)%6)*N+(j+1)%N,((k+1)%6)*N+j))
mesh("Sweatband • curved teal",v,f,teal)
egg("Racket flipper • upper",(-.332,-.042,.697),(.128,.145,.208),navy,rot=.39,seg=14,rings=8)
egg("Racket flipper • glove",(-.384,-.221,.613),(.127,.134,.154),navy,rot=.53,seg=14,rings=8)
egg("Free flipper",(.348,-.038,.636),(.14,.153,.234),navy,rot=-.43,seg=14,rings=8)
egg("Tail • short",(0,.278,.39),(.14,.174,.115),navy,seg=14,rings=8)
for q in (-1,1):
    o=egg("Flat orange foot "+str(q),(.216*q,-.083,.114),(.19,.219,.116),gold,seg=16,rings=7)
    o.rotation_euler[2]=.22*q
    for vtx in o.data.vertices: vtx.co.z=max(-.978,vtx.co.z)
# Racket in XY-independent local frame: plane is X/Z, tilted left as in #5.
before=set(A.objects)
ang=-.51; R=Matrix.Rotation(ang,3,'Y'); center=Vector((-.646,-.187,1.083))
def rp(x,z,y=0):return center+R@Vector((x,y,z))
ellipse_tube("Racket • oval rim",center,.181,.251,.033,gold,ang,28,6)
rod("Racket • tangerine throat",rp(0,-.20),rp(0,-.415),.042,gold,r2=.036,k=12)
rod("Racket • wrapped handle",rp(0,-.40),rp(0,-.555),.048,grip,r2=.046,k=12)
rod("Racket • butt cap",rp(0,-.545),rp(0,-.57),.05,gold,k=12)
for j in range(-2,3):
    x=j*.052;h=.239*sqrt(1-(x/.174)**2)
    rod("Racket vertical string "+str(j),rp(x,-h),rp(x,h),.0053,rstring,k=4)
for j in range(-3,4):
    z=j*.052;h=.173*sqrt(1-(z/.24)**2)
    rod("Racket horizontal string "+str(j),rp(-h,z,-.004),rp(h,z,-.004),.0053,rstring,k=4)
racket=list(set(A.objects)-before)
def parent_group(n,objs,loc):
    p=bpy.data.objects.new(n,None);A.objects.link(p);p.location=loc;bpy.context.view_layer.update()
    for o in objs:
        w=o.matrix_world.copy();o.parent=p;o.matrix_world=w
    return p
r=parent_group("Racket pivot • move independently",racket,rp(0,-.475))
root=parent_group("Penny • model root",[o for o in A.objects if o not in racket],(0,0,0))
# Export only approved asset objects; no studio, lighting or court in GLB.
bpy.ops.object.select_all(action='DESELECT')
for o in A.objects:o.select_set(True)
bpy.context.view_layer.objects.active=root
bpy.ops.export_scene.gltf(filepath=os.path.join(out,'Penny_Tennis.glb'),use_selection=True,export_format='GLB')
tri=0
for o in A.objects:
    if o.type=='MESH':
        o.data.calc_loop_triangles();tri+=len(o.data.loop_triangles)
print("PENNY TRIANGLES",tri, "MESH PARTS",sum(o.type=='MESH' for o in A.objects))
# Presentation setup, deliberately separate from asset.
cube("Backdrop",(0,0,-.23),(200,200,.24),floor)
bpy.ops.mesh.primitive_cylinder_add(vertices=64,radius=1.22,depth=.14,location=(-.1,.05,-.072))
pl=mark(bpy.context.object,"Display plinth",base,P,False)
b=pl.modifiers.new("Rounded display rim","BEVEL");b.width=.032;b.segments=3
pl.modifiers.new("Stable normals","WEIGHTED_NORMAL")
def aim(o,p):o.rotation_euler=(Vector(p)-o.location).to_track_quat('-Z','Y').to_euler()
def area(n,p,w,size):
    L=bpy.data.lights.new(n,'AREA'); L.energy=w;L.shape='DISK';L.size=size
    o=bpy.data.objects.new(n,L);S.collection.objects.link(o);o.location=p;aim(o,(0,0,.8))
area("Key • broad softbox",(-3,-4,6),490,4)
area("Fill • front",(3,-4,3),175,3)
area("Rim • back",(1,3,5),420,3)
S.world=bpy.data.worlds.new("Neutral studio");S.world.use_nodes=True
S.world.node_tree.nodes['Background'].inputs[0].default_value=(.20,.25,.34,1)
S.world.node_tree.nodes['Background'].inputs[1].default_value=.30
camdata=bpy.data.cameras.new("Preview lens");cam=bpy.data.objects.new("Preview camera",camdata);S.collection.objects.link(cam);S.camera=cam
camdata.type='ORTHO'
S.render.engine='CYCLES';S.cycles.samples=64;S.cycles.use_denoising=False
S.render.image_settings.file_format='PNG';S.render.resolution_x=900;S.render.resolution_y=900
S.render.resolution_percentage=100;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast'
cube("Court runoff",(0,0,-.07),(15,18,.12),orange,col=C)
cube("Court playing surface",(0,0,-.013),(4.5,6,.02),blue,col=C)
for x in (-2.2,-1.8,1.8,2.2):
    cube("Sideline",(x,0,.006),(.035,5.9,.008),ivory,col=C)
for y in (-2.94,-1.68,1.68,2.94):
    cube("Baseline or service line",(0,y,.003),((4.42 if abs(y)>2 else 3.61),.035,.008),ivory,col=C)
cube("Center service line",(0,0,.009),(.035,3.36,.008),ivory,col=C)
for x in (-2.34,2.34):
    rod("Net post",(x,0,0),(x,0,.62),.055,base,k=12,col=C)
    rod("Orange cap",(x,0,.613),(x,0,.654),.058,gold,k=12,col=C)
for j in range(47):
    x=-2.29+j*.0995
    cube("Mesh drop",(x,0,.28),(.012,.013,.51),navy,col=C)
for j in range(6):
    cube("Mesh span",(0,0,.065+j*.09),(4.62,.015,.011),navy,col=C)
cube("Net tape",(0,0,.574),(4.69,.035,.07),ivory,col=C)
for j in range(3):
    cube("Far bleacher tread",(0,4.5+j*.26,.12+j*.11),(4.9,.37,.23+j*.21),ivory,.025,C)
egg("Example yellow ball",(.78,-1.2,.42),(.086,.086,.086),lime,seg=20,rings=12,col=C)
def show(col,flag):
    for o in col.objects:o.hide_render=not flag;o.hide_set(not flag)
def shot(name,loc,target,scale,court=False):
    show(P,not court);show(C,court)
    cam.location=loc;aim(cam,target);camdata.ortho_scale=scale
    S.render.filepath=os.path.join(out,name+'.png')
    bpy.ops.render.render(write_still=True)
shot("Penny_Front",(-.10,-5.7,2.15),(-.13,0,.74),2.42)
shot("Penny_Back_Three_Quarter",(3.6,4.5,2.8),(-.10,0,.73),2.53)
root.location.y=2.11
shot("Penny_Court_Camera",(.1,-5.4,8.05),(0,1.02,.35),5.65,True)
root.location.y=0
show(C,False);show(P,True)
cam.location=(-.10,-5.7,2.15);aim(cam,(-.13,0,.74));camdata.ortho_scale=2.42
S.render.filepath='//Penny_Front.png'
bpy.ops.object.select_all(action='DESELECT');root.select_set(True);bpy.context.view_layer.objects.active=root
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out,'Penny_Tennis.blend'))
