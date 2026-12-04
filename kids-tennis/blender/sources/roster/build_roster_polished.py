"""Mina and Barnaby, Mini Sports Club. Blender 4.x, no external assets.
Run: blender -b -t 8 --python build_penny.py -- [output directory]
"""
import bpy, math, sys, os
from mathutils import Vector, Matrix
from math import sin, cos, sqrt, pi
out = sys.argv[sys.argv.index('--')+1] if '--' in sys.argv else os.path.dirname(__file__)
os.makedirs(out, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
A=bpy.data.collections.new("Character • editable parts"); S.collection.children.link(A)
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

kind=os.environ.get('PLAYER','Mina')
assert kind in ('Mina','Barnaby')
bear=kind=='Barnaby'
skin=material("Cinnamon coat" if bear else "Warm tan","A95F32" if bear else "E99C5F")
muzzle=material("Honey muzzle","EABD79")
nose=material("Brown nose","38271E")
ink=material("Face details","382319")
hair=material("Dark brown molded hair","392825")
jacket=material("Cobalt club jersey" if bear else "Coral club jersey","2F53B0" if bear else "F6654E")
short=material("Navy shorts","202D54")
ivory=material("Warm white trim","FFF2DF")
sole=material("Warm gray rubber","DED6CE")
orange=material("Tangerine racket","FA8414")
def cap(n,p,s,m,seg=16,rings=8):
    return egg(n,p,s,m,seg=seg,rings=rings)
def loft(n,rings,N,m):
    # rings: z, center x, center y, half width, half depth.
    v=[]; f=[]
    for z,x,y,rx,ry in rings:
        for j in range(N):
            a=2*pi*j/N;v.append((x+rx*cos(a),y+ry*sin(a),z))
    for k in range(len(rings)-1):
        for j in range(N):f.append((k*N+j,k*N+(j+1)%N,(k+1)*N+(j+1)%N,(k+1)*N+j))
    f.extend([tuple(range(N-1,-1,-1)),tuple(range((len(rings)-1)*N,len(rings)*N))])
    return mesh(n,v,f,m)
def limb(n,a,b,r1,r2,m,N=12):
    a,b=Vector(a),Vector(b); d=b-a;frame=d.to_track_quat('Z','Y').to_matrix()
    v=[];f=[]
    for w,rr in [(0,r1*.62),(.13,r1*.95),(.33,r1),(.68,r2),(.9,r2*.85),(1,r2*.50)]:
        for j in range(N):v.append(a+d*w+frame@Vector((rr*cos(2*pi*j/N),rr*sin(2*pi*j/N),0)))
    for i in range(5):
        for j in range(N): f.append((i*N+j,i*N+(j+1)%N,(i+1)*N+(j+1)%N,(i+1)*N+j))
    f.extend([tuple(range(N-1,-1,-1)),tuple(range(5*N,6*N))])
    return mesh(n,v,f,m)
def line(n,pts,rad,m,N=7):
    points=list(map(Vector,pts));pts=[]
    for i in range(len(points)-1):
        a,b,c,d=[points[max(0,min(len(points)-1,j))] for j in (i-1,i,i+1,i+2)]
        for j in range(3):
            t=j/3
            pts.append(.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t))
    pts.append(points[-1]);v=[];f=[]
    for i,p in enumerate(pts):
        u=(pts[min(i+1,len(pts)-1)]-pts[max(i-1,0)]).normalized()
        v1=u.cross(Vector((0,1,0))).normalized()
        w=u.cross(v1)
        k=.55 if i in (0,len(pts)-1) else 1
        for j in range(N):v.append(p+rad*k*(v1*cos(2*pi*j/N)+w*sin(2*pi*j/N)))
    for i in range(len(pts)-1):
        for j in range(N):f.append((i*N+j,i*N+(j+1)%N,(i+1)*N+(j+1)%N,(i+1)*N+j))
    f.extend([tuple(range(N-1,-1,-1)),tuple(range((len(pts)-1)*N,len(pts)*N))])
    return mesh(n,v,f,m)
cx=(.35 if bear else .292)
bodyr=[(.70,0,0,cx*.97,.188 if bear else .146),(.714,0,0,cx,.194 if bear else .150),(.87,0,0,cx*.98,.199 if bear else .158),(1.008,0,0,cx*.90,.163 if bear else .137),(1.065,0,0,cx*.73,.129 if bear else .111),(1.089,0,0,cx*.51,.103 if bear else .098)]
loft('Jersey • tailored shell',bodyr,28,jacket)
cap("Neck",(0,0,1.077),(.138 if bear else .114,.124 if bear else .10,.117),skin)
# Curved real surface trim on Barnaby's jersey, close to shoulder seams.
if bear:
    for q in (-1,1):
        for direction in (-1,1):
            v=[];f=[]
            for k,(z,rx,ry,xf) in enumerate([(.80,.348,.198,.88),(.87,.349,.200,.84),(.945,.333,.183,.73),(1.008,.320,.167,.65),(1.065,.263,.133,.67),(1.086,.192,.107,.84)]):
                for j,u in enumerate((0,.5,1)):
                    x=q*(rx*xf+(u-.5)*.063)
                    v.append((x,direction*(ry*sqrt(max(.03,1-(x/(rx+.008))**2))+.009),z))
            for i in range(5):
                for j in range(2):f.append((3*i+j,3*i+j+1,3*i+j+4,3*i+j+3))
            mesh("Cream shoulder trim "+str(q)+str(direction),v,f,ivory)
hips=.288 if bear else .247
waist=loft('Shorts • waistband',[(.573,0,0,hips*.94,.153),(.644,0,0,hips,.176 if bear else .147),(.721,0,0,hips*1.10,.178 if bear else .146)],20,short)
short_parts=[waist]
for q in (-1,1):
    x=.159 if bear else .139
    wid=.160 if bear else .135
    short_parts.append(loft(f'Shorts leg {q:+}',[(.465,q*(x+.021),0,wid,.140 if bear else .129),(.483,q*(x+.020),0,wid*1.03,.145 if bear else .133),(.607,q*x,0,wid,.157 if bear else .135),(.681,q*x,0,wid*.97,.149 if bear else .13)],20,short))
    fx=q*(.232 if bear else .203)
    limb(f'Leg {q:+}',(q*(.171 if bear else .152),.005,.493),(fx,-.016,.105),.126 if bear else .100,.105 if bear else .082,skin)
    ry=.217 if bear else .174; rx=.157 if bear else .136; shoe=skin if bear else ivory
    loft(f'Rounded planted foot {q:+}',[(.004,fx,-.062,rx*.77,ry*.80),(.025,fx,-.069,rx*.98,ry*.99),(.069,fx,-.070,rx,ry),(.111,fx,-.056,rx*.93,ry*.94),(.159,fx,-.022,rx*.76,ry*.77),(.180,fx,.007,rx*.50,ry*.49)],18,shoe)
    if not bear:
        loft(f'Sneaker sole {q:+}',[(.006,fx,-.062,rx*.79,ry*.83),(.021,fx,-.069,rx*.99,ry),( .037,fx,-.069,rx*.997,ry*1.008)],18,sole)
        loft(f'Sock cuff {q:+}',[(.142,fx,.008,.090,.091),(.178,fx,.012,.092,.092),(.192,fx,.015,.087,.087)],14,ivory)
# Fuse the waist and both legs into a single clean pair of shorts.
bpy.ops.object.select_all(action='DESELECT')
for o in short_parts:o.select_set(True)
bpy.context.view_layer.objects.active=waist
bpy.ops.object.join()
rem=waist.modifiers.new("Continuous shorts shell","REMESH")
rem.mode='VOXEL';rem.voxel_size=.012;rem.use_smooth_shade=True
bpy.ops.object.modifier_apply(modifier=rem.name)
sm=waist.modifiers.new("Remove overlap seams","SMOOTH");sm.factor=.9;sm.iterations=9
bpy.ops.object.modifier_apply(modifier=sm.name)
dd=waist.modifiers.new("Keep shorts lightweight","DECIMATE");dd.ratio=.18
bpy.ops.object.modifier_apply(modifier=dd.name)
bpy.context.view_layer.update()
if not bear:
    for q in (-1,1):
        vs=[];fs=[]
        for k in range(15):
            z=.503+.157*k/14
            for j in range(6):
                y=-.059+.118*j/5
                hit,pt,no,idx=waist.ray_cast((q*1.0,y,z),(-q,0,0))
                vs.append((pt.x+.009*q,y,z) if hit else (q*.267,y,z))
        for k in range(14):
            for j in range(5):
                f=(6*k+j,6*k+j+1,6*(k+1)+j+1,6*(k+1)+j)
                fs.append(f if q>0 else tuple(reversed(f)))
        mesh("Cream side stripe "+str(q),vs,fs,ivory)
# Same grip side and oval face as the approved turnarounds.
for q in (-1,1):
    shoulder=(q*(.274 if bear else .235),0,1.000)
    end=(q*(.496 if bear else .458),-.106 if q<0 else -.016,.694 if q<0 else .672)
    limb(f'Arm {q:+}',shoulder,end,.135 if bear else .103,.102 if bear else .080,skin)
    hand=(end[0],end[1]-.018,end[2]-.019)
    cap(f'Mitten hand {q:+}',hand,(.116,.103,.111) if bear else (.094,.087,.095),skin)
    e=Vector(end);t=Vector(shoulder)
    if not bear:
        limb(f'Coral sleeve {q:+}',t.lerp(e,-.07),t.lerp(e,.37),.119,.108,jacket)
        if q<0:
            p=t.lerp(e,.78);v=t.lerp(e,1.01)
            limb('Cream wristband',p,v,.087,.086,ivory)
    if q<0: grip_center=Vector(hand)
if bear:
    head=cap('Bear head',(0,-.010,1.402),(.455,.318,.361),skin,32,16)
    for q in (-1,1):
        ear=cap('Ear outer '+str(q),(q*.331,.016,1.670),(.157,.09,.155),skin,22,12)
        cap('Honey inner ear '+str(q),(q*.333,-.063,1.678),(.105,.034,.105),muzzle,20,10)
    cap('Round honey muzzle',(0,-.287,1.290),(.214,.115,.155),muzzle,24,14)
    cap('Soft bear nose',(0,-.399,1.343),(.078,.041,.047),nose,14,8)
    for q in (-1,1):
        cap('Small oval eye '+str(q),(q*.180,-.302,1.434),(.039,.024,.062),black,12,7)
    line('Bear half smile',[(.004,-.400,1.247),(.044,-.400,1.242),(.083,-.393,1.249),(.112,-.383,1.269),(.124,-.375,1.291)],.012,ink)
else:
    cap('Round child face',(0,-.013,1.411),(.371,.307,.356),skin,32,16)
    for q in (-1,1):
        cap('Ears '+str(q),(q*.35,-.002,1.350),(.081,.077,.093),skin,13,8)
        p=cap('Oval eye '+str(q),(q*.127,-.299,1.407),(.031,.020,.055),ink,12,8)
        line('Lifted brow '+str(q),[(q*.096,-.291,1.501),(q*.13,-.293,1.516),(q*.162,-.278,1.513)],.010,hair)
    cap('Rounded nose',(0,-.315,1.355),(.040,.038,.033),skin,18,10)
    line('Mina half-smile',[(-.063,-.295,1.296),(-.037,-.310,1.282),(0,-.317,1.276),(.04,-.308,1.285),(.066,-.296,1.305)],.012,ink)
    # The hair silhouette is one shell. Sample the side sweep as a trimmed latitude.
    H=48;R=14; v=[];f=[]
    for k in range(R):
        for j in range(H):
            a=2*pi*j/H
            front=max(0,-sin(a))
            
            # angle of the lowest hairline from crown; back extends to the nape.
            t=(.025+(k/(R-1))*((2.35 if sin(a)>=0 else 2.35-1.19*front+.30*cos(a)*front)-.025))
            v.append((.392*sin(t)*cos(a),.003+.327*sin(t)*sin(a),1.432+.385*cos(t)))
    for k in range(R-1):
        for j in range(H):f.append((k*H+j,k*H+(j+1)%H,(k+1)*H+(j+1)%H,(k+1)*H+j))
    f.append(tuple(range(H)))
    mesh('Hair • molded side-swept cap',v,f,hair)
    cap('Ponytail tie',(.082,.331,1.285),(.115,.073,.109),orange,16,8)
    pony=cap('One solid low ponytail',(.095,.434,1.169),(.146,.132,.219),hair,24,14);pony.rotation_euler[0]=-.39
# Racket asset with independent grip pivot, lightweight string grid.
pre=set(A.objects)
ang=-.54
rot=Matrix.Rotation(ang,3,'Y'); center=grip_center+rot@Vector((0,0,.473))
def rp(x,z,y=0):return center+rot@Vector((x,y,z))
ellipse_tube('Racket • orange oval rim',center,.166,.229,.027,orange,ang,26,7)
for q in (-1,1):
    rod('Racket V throat '+str(q),rp(q*.068,-.19),rp(q*.014,-.327),.018,orange,k=8)
rod('Racket handle',rp(0,-.30),rp(0,-.547),.036,orange,k=12)
rod('End cap',rp(0,-.533),rp(0,-.554),.044,orange,k=12)
for j in range(-2,3):
    x=j*.047;h=.221*sqrt(1-(x/.157)**2)
    rod('Vertical string '+str(j),rp(x,-h),rp(x,h),.0055,ivory,k=4)
for j in range(-3,4):
    z=j*.05;h=.157*sqrt(1-(z/.228)**2)
    rod('Horizontal string '+str(j),rp(-h,z,-.004),rp(h,z,-.004),.0055,ivory,k=4)
def group(n,objs,p):
    g=bpy.data.objects.new(n,None); A.objects.link(g);g.location=p
    bpy.context.view_layer.update()
    for o in objs:
        w=o.matrix_world.copy();o.parent=g;o.matrix_world=w
    return g
if bear:
    # Bring the shoulders and center of mass down to the concept's stockier proportions.
    bpy.context.view_layer.update()
    for o in pre:
        w=o.matrix_world.copy();inv=w.inverted()
        for v in o.data.vertices:
            p=w@v.co
            p.z-=.078*max(0,min(1,(p.z-.182)/.30))
            v.co=inv@p
        o.data.update()
    for o in set(A.objects)-pre:o.location.z-=.078
    grip_center.z-=.078
def weld(parts,name,voxel,target):
    # Never modify the other regions or the racket. Original renders/files are separate.
    bpy.ops.object.select_all(action='DESELECT')
    for o in parts:o.select_set(True)
    bpy.context.view_layer.objects.active=parts[0]
    bpy.ops.object.join()
    o=bpy.context.object; o.name=name
    bpy.ops.object.transform_apply(location=False,rotation=True,scale=True)
    m=o.modifiers.new('Continuous sculpt shell','REMESH');m.mode='VOXEL';m.voxel_size=voxel;m.use_smooth_shade=True
    bpy.ops.object.modifier_apply(modifier=m.name)
    m=o.modifiers.new('Smooth junctions only','SMOOTH');m.iterations=7;m.factor=.82
    bpy.ops.object.modifier_apply(modifier=m.name)
    m=o.modifiers.new('Triangulate','TRIANGULATE');bpy.ops.object.modifier_apply(modifier=m.name)
    o.data.calc_loop_triangles()
    m=o.modifiers.new('Retain silhouette, reduce density','DECIMATE')
    m.ratio=min(.95,target/len(o.data.loop_triangles))
    bpy.ops.object.modifier_apply(modifier=m.name)
    for f in o.data.polygons:f.use_smooth=True
    return o
gear_now=list(set(A.objects)-pre)
for q in (-1,1):
    arm=bpy.data.objects[f'Arm {q:+}']; glove=bpy.data.objects[f'Mitten hand {q:+}']
    weld([arm,glove],f'Smooth arm and hand {q:+}',.013,380)
    if bear:
        leg=bpy.data.objects[f'Leg {q:+}']; foot=bpy.data.objects[f'Rounded planted foot {q:+}']
        weld([leg,foot],f'Smooth leg and paw {q:+}',.012,432)
if not bear:
    weld([bpy.data.objects['Jersey • tailored shell']]+[bpy.data.objects[f'Coral sleeve {q:+}'] for q in (-1,1)],'Smooth one-piece coral jersey',.012,530)
pre=set(A.objects)-set(gear_now)
parts=list(set(A.objects)-pre)
racket=group('Racket_Grip_Pivot',parts,grip_center)
root=group(kind+'_Root',list(pre)+[racket],(0,0,0))
bpy.ops.object.select_all(action='DESELECT')
for o in A.objects:o.select_set(True)
bpy.context.view_layer.objects.active=root
bpy.ops.export_scene.gltf(filepath=os.path.join(out,kind+'.glb'),export_format='GLB',use_selection=True)
# Independent studio. No presentation objects are included in the model export.
cube("Backdrop",(0,0,-.14),(200,200,.26),floor)
bpy.ops.mesh.primitive_cylinder_add(vertices=56,radius=1.12,depth=.10,location=(-.10,.02,-.050))
pl=mark(bpy.context.object,'Club presentation plinth',base,P,False)
bv=pl.modifiers.new('Soft rim','BEVEL');bv.width=.035;bv.segments=4
pl.modifiers.new('Stable plinth normals','WEIGHTED_NORMAL')
def aim(o,p):o.rotation_euler=(Vector(p)-o.location).to_track_quat('-Z','Y').to_euler()
for name,p,w,size in [('Soft key',(-3,-4,6),460,4),('Front fill',(3,-4,3),175,3),('Rim',(1,3,5),375,3)]:
    L=bpy.data.lights.new(name,'AREA');L.energy=w;L.shape='DISK';L.size=size
    o=bpy.data.objects.new(name,L);S.collection.objects.link(o);o.location=p;aim(o,(0,0,.9))
S.world=bpy.data.worlds.new("Cool studio"); S.world.use_nodes=True
W=S.world.node_tree.nodes['Background'];W.inputs[0].default_value=(.20,.26,.35,1);W.inputs[1].default_value=.39
C=type('Namespace',(),{})
C.camdata=bpy.data.cameras.new('Club asset camera');C.cam=bpy.data.objects.new('Club asset camera',C.camdata)
S.collection.objects.link(C.cam);S.camera=C.cam;C.camdata.type='ORTHO'
S.render.engine='CYCLES';S.cycles.samples=int(os.environ.get('SAMPLES','30'));S.cycles.use_denoising=False
S.render.image_settings.file_format='PNG';S.render.resolution_x=880;S.render.resolution_y=880
S.render.resolution_percentage=int(os.environ.get('SCALE','100'))
S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast'
def view(loc,target,scale):
    C.cam.location=loc;aim(C.cam,target);C.camdata.ortho_scale=scale
def shot(n,loc,target,scale):
    view(loc,target,scale);S.render.filepath=os.path.join(out,n+'.png');bpy.ops.render.render(write_still=True)
view(((2.42 if not bear else -2.65),-5.4,2.55),(-.10,0,.93),2.42)
bpy.context.preferences.filepaths.save_version=0
bpy.ops.object.select_all(action='DESELECT');root.select_set(True);bpy.context.view_layer.objects.active=root
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out,kind+'.blend'))
shot(kind+'_Studio',((2.42 if not bear else -2.65),-5.4,2.55),(-.10,0,.93),2.42)
if not os.environ.get('QA_ONLY'):
    shot(kind+'_Back',(2.3,5.3,2.59),(-.08,0,.92),2.40)
