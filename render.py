import numpy as n
from scipy.ndimage import map_coordinates
from PIL import Image,ImageDraw
n.random.seed(25)
def noise(x,y,f):
 return map_coordinates(n.random.randn(512,512),[x*f+200,y*f+200],mode='wrap',order=1)
def fb(x,y,f):
 return sum(noise(x,y,f*2**j)*.65**j for j in range(8))
def save(a,file):
 im=Image.fromarray(n.uint8(n.clip(a,0,255)))
 im.save('app/'+file+'.webp',quality=95)
for i,c in enumerate([[47,120,255],[164,99,255],[255,105,47],[37,220,188],[245,87,157]]):
 y,x=n.mgrid[-1.22:1.22:complex(800 if not i else 400),-1.22:1.22:complex(800 if not i else 400)]
 r=n.hypot(x,y);z=n.sqrt(n.maximum(0,1-r*r))
 u=x/(.55+z);v=n.arcsin(n.clip(.91*y+.39*x,-1,1))
 w=fb(u,v,2);q=fb(u,v,3)
 t=fb(u+.14*w,v*(4 if i in [1,3,4] else 1.7)+.21*q,4)
 a=.35*q+.27*t+.19*w+.19*fb(u+.14*t,v+.1*w,12)
 l=n.clip(-.65*x-.72*y+.23*z,0,1)
 C=n.array(c)
 col=C*(.78+.36*a)[...,None]+(255-C)*n.clip((a-.4)*.9,0,1)[...,None]
 col*= (.053+1.32*l**.73)[...,None]
 col+=C*(.4*(1-z)**3)[...,None]+n.array([210,235,255])*((1-z)**5*(.25+l*2))[...,None]
 glow=n.exp(-17*abs(r-1))*(.26+.74*l)
 save(n.dstack([n.where((r<1)[...,None],col,C*1.22),255*n.where(r<1,1,glow)]),str(i))
y,x=n.mgrid[-.55:.55:1250j,-1:1:2200j]
b=fb(x,y,4);d=abs(y+.29*x+.06*b)
h=n.exp(-4*d)*n.maximum(.1,1+.42*fb(x+.04*b,y,7))**2
a=n.array([4,6,18])+h[...,None]*[5,7,17]+n.exp(-3*(x*x+y*y))[...,None]*[5,9,23]
im=Image.fromarray(n.uint8(n.clip(a,0,255)));p=ImageDraw.Draw(im)
for j in range(6700):
 X,Y=n.random.randint(2200),n.random.randint(1250)
 k=n.random.rand()**4;R=.25+k**6*1.2
 p.ellipse((X-R,Y-R,X+R,Y+R),fill=tuple(int(v*(.2+.8*k)) for v in [201,216,255]))
im.save('app/sky.webp',quality=94)
