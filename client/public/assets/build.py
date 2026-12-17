import numpy as np,json,struct,math
from PIL import Image,ImageDraw
from pathlib import Path
from scipy.spatial.transform import Rotation
I='F3DFC0';D='222630';G='575B60';O='FF591F';S='BCC4C6';L='C4FF55';B='263D55';T='093D40'
parts={}
def group(name,x,y,z,a=0,b=0):
 global current
 current=[];parts[name]=(current,[x,y,z],Rotation.from_euler('yz',[a,b],degrees=True))
def add(p,n,f,c,name):
 current.append((np.array(p),np.array(n),np.array(f).reshape(-1,3),c,name))
def box(x,y,z,w,h,d,c,r=.03,name=''):
 e=np.array([w,h,d])/2;r=min(r,min(e)*.98);p=[];n=[];f=[]
 for i in range(3):
  j,k=(i+1)%3,(i+2)%3
  for sign in [-1,1]:
   def grid(a):
    q=e[a];return [-q,-q+r*.45,-q+r,q-r,q-r*.45,q] if r else [-q,q]
   m=len(grid(j))
   for u,a in enumerate(grid(j)):
    for v,b in enumerate(grid(k)):
     t=np.zeros(3);t[i]=sign*e[i];t[j]=a;t[k]=b
     l=np.clip(t,-e+r,e-r);normal=(t-l)/r if r else np.eye(3)[i]*sign
     normal/=np.linalg.norm(normal);idx=len(p);p.append(l+r*normal+[x,y,z]);n.append(normal)
     if u*v:
      for tri in [[idx-m-1,idx-1,idx],[idx-m-1,idx,idx-m]]:
       f.append(tri[::sign])
 add(p,n,f,c,name)
def disk(x,y,z,r,d,c,name=""):
 p=[];n=[];f=[]
 for i in range(33):
  a=i*np.pi/16;u,v=np.cos(a),np.sin(a);j=len(p)
  for s in [-1,1]:
   for rad,norm in [(0,[0,0,s]),(r,[0,0,s]),(r,[u,v,0])]:
    p.append([x+rad*u,y+rad*v,z+s*d/2]);n.append(norm)
  if i:f.extend([[j-6,j+1,j-5],[j-3,j-2,j+4],[j-4,j+2,j+5],[j-4,j+5,j-1]])
 add(p,n,f,c,name)
group('Monitor',0,.5,0,-7)
box(0,0,-.34,3.68,2.99,2.5,'BE936B',.29)
box(0,0,.76,4,3.2,.74,I,.22)
box(0,.14,1.12,3.63,2.56,.19,'947452',.09)
box(0,.14,1.205,3.49,2.44,.16,D,.078)
box(0,.14,1.285,3.28,2.24,.08,T,.039,'Screen')
for i in range(15):box(-1.61+i*.062,-1.31,1.14,.029,.18,.025,G,.009)
for i in range(2):disk(1.53-i*.34,-1.31,1.15,.126,.09,[O,G][i])
disk(.89,-1.31,1.15,.045,.05,L)
for s in [-1,1]:
 for i in range(13):box(s*1.84,.48,-1.22+i*.116,.023,.7,.056,D,.01)
box(0,-1.65,0,2.8,.22,1.9,D)
# pixel smile
for x in [-.42,.42]:box(x,.36,1.341,.13,.36,.025,L,0,'Pixel')
for i in range(-4,5):box(i*.145,-.33+.14*max(0,abs(i)-2),1.341,.145,.14,.025,L,0,'Pixel')
group('Console',0,-1.86,0,-7)
box(0,0,0,4.3,1.26,2.45,'C49D72',.13)
box(0,0,1.2,4.17,1.17,.15,I,.065)
for x in [-1.65,1.65]:box(x,-.68,0,.47,.12,1.8,D)
box(-1.14,0,1.28,1.55,.9,.08,D)
for i in range(4):
 y=.39-i*.26
 box(1,y,1.31,1.91,.235,.15,'D5B993',.03,'Drawer'+str(i+1))
 box(1,y,1.41,.63,.075,.095,G,.02,'Drawer'+str(i+1))
 disk(.22,y,1.395,.043,.03,[O,L,S,B][i],"Lamp"+str(i+1))
for i in range(9):box(-1.72+i*.14,0,1.33,.05,.63,.027,G,.01)
group('Watch',-3.72,.2,.1,17,-19)
for s in [-1,1]:
 for i in range(6):
  y=s*(.69+.18*i);box(0,y,0,.85,.17,.19,G);box(0,y,.1,.47,.158,.07,S)
box(0,0,0,1.51,1.42,.45,S,.16)
box(0,0,.23,1.38,1.29,.14,D,.067)
box(0,.03,.303,1.17,.76,.05,'ADB58E')
for i,num in enumerate(['bc','abged','abgcd','fgbc']):
 for a,(x,y) in zip('abcdefg',[(0,.19),(.09,.095),(.09,-.095),(0,-.19),(-.09,-.095),(-.09,.095),(0,0)]):
  if a in num:box((i-1.5)*.26+x,y+.03,.334,.16 if x==0 else .032,.032 if x==0 else .16,.012,D,0)
for i in [-1,1]:box(i*.76,.29,0,.1,.22,.21,O)
box(0,.51,.31,.61,.046,.02,O)
def tape(z):
 box(0,0,z,1.68,1.05,.16,D,.066)
 box(0,.085,z+.085,1.53,.68,.025,I)
 for i,c in enumerate([O,'EE9D25',B]):box(0,.34-i*.065,z+.104,1.49,.062,.01,c,0)
 box(0,-.05,z+.11,1.21,.33,.035,G)
 for s in [-1,1]:
  for r,c in [(.15,D),(.106,S),(.065,D)]:disk(s*.42,-.05,z+.14-r*.1,r,.035,c)
  disk(s*.71,-.416,z+.087,.035,.02,S)
group('Tape',3.23,-1.98,1,-15,13);tape(0)
group('Player',3.81,.44,0,-21,-13)
box(0,0,0,2.03,2.83,.75,B,.12)
box(0,.22,.375,1.94,2.26,.09,S)
box(0,.13,.43,1.81,1.71,.09,D);tape(.478)
for i in range(5):box(-.69+i*.33,1.44,0,.275,.19,.47,O if i==0 else S)
for i in range(12):box(-.8+i*.1,-1.13,.382,.04,.25,.022,D,.01)
disk(.68,-1.13,.4,.175,.12,O)
box(-.36,1.143,.433,.89,.084,.035,B)
def rgb(c):return np.array(list(bytes.fromhex(c)))
def export(file,keys,scene=False):
 data=bytearray();g=dict(asset=dict(version='2.0'),scene=0,scenes=[dict(nodes=[])],nodes=[],meshes=[],materials=[],accessors=[],bufferViews=[])
 def acc(a,t):
  a=np.asarray(a,dtype='<u2' if t=='SCALAR' else '<f4');i=len(g['accessors']);g['bufferViews'].append(dict(buffer=0,byteOffset=len(data),byteLength=a.nbytes));data.extend(a.tobytes());data.extend(bytes(-len(data)%4))
  g['accessors'].append(dict(bufferView=i,componentType=5123 if t=='SCALAR' else 5126,count=len(a),type=t,min=np.atleast_1d(a.min(0)).tolist(),max=np.atleast_1d(a.max(0)).tolist()));return i
 for key in keys:
  objs,pos,rot=parts[key];children=[];g['scenes'][0]['nodes'].append(len(g['nodes']));g['nodes'].append(dict(name=key,children=children,translation=pos if scene else [0,0,0],rotation=rot.as_quat().tolist() if scene else [0,0,0,1]))
  for label,c in sorted(set((o[4],o[3]) for o in objs)):
   ps=[];ns=[];fs=[];offset=0
   for p,n,f,col,name in objs:
    if (name,col)!=(label,c):continue
    if offset+len(p)>65535:raise ValueError()
    ps.append(p);ns.append(n);fs.append(f+offset);offset+=len(p)
   p=np.vstack(ps);attr=dict(POSITION=acc(p,'VEC3'),NORMAL=acc(np.vstack(ns),'VEC3'))
   if label=='Screen':attr['TEXCOORD_0']=acc((p[:,:2]-p[:,:2].min(0))/np.ptp(p[:,:2],axis=0),'VEC2')
   i=len(g['meshes']);children.append(len(g['nodes']));g['nodes'].append(dict(name=label or key+c,mesh=i))
   g['materials'].append(dict(pbrMetallicRoughness=dict(baseColorFactor=[*((rgb(c)/255)**2.2),1],metallicFactor=.55 if c in [S,G] else .04,roughnessFactor=.33)))
   g['meshes'].append(dict(primitives=[dict(attributes=attr,indices=acc(np.vstack(fs).flatten(),'SCALAR'),material=i)]))
 g['buffers']=[dict(byteLength=len(data))];j=json.dumps(g).encode();j+=b' '*(-len(j)%4)
 Path(file+'.glb').write_bytes(struct.pack('<4sIIII',b'glTF',2,28+len(j)+len(data),len(j),0x4e4f534a)+j+struct.pack('<II',len(data),0x004e4942)+data)
export('Hero',parts,True)
for k in parts:export(k,[k])
W,H=1800,1040
im=np.zeros((H,W,3),dtype=np.uint8);im[:]=np.linspace([54,143,194],[182,227,242],H)[:,None,:]
depth=np.full((H,W),-10000.)
for objs,pos,rot in parts.values():
 for p,n,f,c,name in objs:
  p=rot.apply(p)+pos;n=rot.apply(n)
  p[:,0]=W/2+p[:,0]*162;p[:,1]=H/2-p[:,1]*162
  for tri in f:
   a,b,h=p[tri];u=b-a;v=h-a;d=u[0]*v[1]-u[1]*v[0]
   if d>=-.001:continue
   x,y=p[tri,:2].min(0).astype(int);X,Y=p[tri,:2].max(0).astype(int)+1
   yy,xx=np.ogrid[y:Y,x:X];xx=xx-a[0];yy=yy-a[1]
   l=(xx*v[1]-yy*v[0])/d;m=(yy*u[0]-xx*u[1])/d;z=a[2]+l*u[2]+m*v[2]
   dep=depth[y:Y,x:X];ok=(l>=-1e-6)&(m>=-1e-6)&(l+m<=1.000001)&(z>dep)
   if not ok.any():continue
   dep[ok]=z[ok];k=n[tri]@[-.42,.63,.66];light=k[0]+l[ok]*(k[1]-k[0])+m[ok]*(k[2]-k[0])
   im[y:Y,x:X][ok]=np.clip(rgb(c)*(.59+.62*light.clip(0))[:,None],0,255)
pic=Image.fromarray(im);pic.save('Preview.png');pic.resize((720,416)).save('../check.png')

