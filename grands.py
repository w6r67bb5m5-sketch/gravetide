# Pictures for the 7 Grand Fusions and the Heart of the Pit, 32 x 32, in the order of GF in data.js. Same drawing helpers as fusions.py.
import math
import fusions as F
OLD=F.N;F.N=32
from fusions import new,px,disc,line,poly,out,flame,bolt
C=15.5
def sym(g):
    for y in range(32):
        for x in range(16): g[y][31-x]=g[y][x]
    return g
def sword(g,x,y,a,L,w,c='i',e='w'):
    dx,dy=math.cos(a),math.sin(a);nx,ny=-dy,dx
    poly(g,[(x+nx*w,y+ny*w),(x+dx*L*.8+nx*w,y+dy*L*.8+ny*w),(x+dx*L,y+dy*L),(x+dx*L*.8-nx*w,y+dy*L*.8-ny*w),(x-nx*w,y-ny*w)],c)
    line(g,x,y,x+dx*L*.8,y+dy*L*.8,e)
    line(g,x+nx*w*2.4,y+ny*w*2.4,x-nx*w*2.4,y-ny*w*2.4,'y',2);line(g,x-dx,y-dy,x-dx*5,y-dy*5,'u',2)
def thousand():
    g=new()
    for a in(-2.75,-2.3,-1.98): sword(g,C-3+math.cos(a)*4,20+math.sin(a)*3,a,14,1.1,'I','i')
    sym(g);sword(g,C,21,-1.5708,20,2.6);disc(g,C,21.5,1.9,'r');px(g,15,21,'F');return g
def heaven():
    g=new()
    for i in range(12): flame(g,i*.5236,9,15.6,.16,'F' if i%2 else 'c',C,C)
    poly(g,[(1,C),(8,8.5),(C,6),(23,8.5),(30,C),(23,22.5),(C,25),(8,22.5)],'k');poly(g,[(3,C),(9,10),(C,7.6),(22,10),(28,C),(22,21),(C,23.4),(9,21)],'w')
    disc(g,C,C,7,'b');disc(g,C,C,5.4,'c');disc(g,C,C,3.6,'F');disc(g,C,C,1.5,'k',4.6);disc(g,12,12,1.3,'w');return g
def plague():
    g=new();line(g,26,5,22,30,'u',2)
    poly(g,[(28,6),(22,1),(12,0),(3,5),(0,12),(7,7),(14,5),(22,7)],'i');poly(g,[(24,4),(13,2.5),(5,6),(14,3.6)],'w')
    poly(g,[(12,8),(5,14),(3,31),(23,31),(20,14)],'V');poly(g,[(12,10),(7,15),(6,31),(20,31),(18,15)],'B')
    disc(g,12.5,16,4.4,'n',5);disc(g,10.5,16,1.4,'k',1.8);disc(g,14.7,16,1.4,'k',1.8);px(g,10,16,'r');px(g,15,16,'r');px(g,12,19,'k');px(g,13,19,'k')
    for x in(10,12,14): line(g,x,21,x,22,'k')
    return g
def beast():
    g=new()
    for x,y,X,Y in((10,9,4,1),(7,5,1,4),(8,6,8,0)): line(g,x,y,X,Y,'u',2)
    for x,y in((4,1),(1,4),(8,0),(5,5)): disc(g,x,y,1.6,'g')
    for i in range(7): flame(g,2.2+i*.42,8,14.5,.24,'G' if i%2 else 'g',C,17)
    disc(g,C,17,9.6,'o',9);poly(g,[(7,12),(6,6),(12,9)],'o');poly(g,[(8,11),(7.4,8),(11,9.6)],'R')
    for y in(13,17,20): line(g,6.4,y,9,y+.6,'h')
    poly(g,[(9,14),(14,16),(13,18),(9.6,17)],'k');poly(g,[(10,15),(13,16.4),(12.4,17.2)],'F')
    disc(g,C,22,5,'n',3.6);poly(g,[(11.4,22),(12.6,27),(13.8,22)],'w');line(g,11,22,15,22,'k');line(g,15,9,15,12,'h',2);sym(g);disc(g,C,19.5,1.6,'k',1.1);return g
def sky():
    g=new()
    for i in range(14): flame(g,i*.4488,8,15.8 if i%2 else 13.4,.2,'r' if i%2 else 'f',C,C)
    disc(g,C,C,10.6,'f');disc(g,C,C,9,'F');disc(g,C,C,6,'w')
    poly(g,[(8,12),(14,15),(12,17.5),(8.6,16)],'R');poly(g,[(9.5,20),(C,23.5),(C,20.6)],'R');sym(g);line(g,12,22,12,21,'w');line(g,19,22,19,21,'w');return g
def zero():
    g=new()
    for i in range(6):
        a=i*1.0472-1.5708;c,s=math.cos(a),math.sin(a);line(g,C,C,C+c*14.4,C+s*14.4,'b',3);line(g,C,C,C+c*14,C+s*14,'c')
        for r in(7,10.8):
            for q in(.8,-.8): line(g,C+c*r,C+s*r,C+c*r+math.cos(a+q)*4.4,C+s*r+math.sin(a+q)*4.4,'c')
    poly(g,[(C+7*math.cos(i*1.0472),C+7*math.sin(i*1.0472)) for i in range(6)],'b');poly(g,[(C+5.4*math.cos(i*1.0472),C+5.4*math.sin(i*1.0472)) for i in range(6)],'c');disc(g,C,C,2.6,'w');return g
def storm():
    g=new()
    for y in range(2,30):
        t=(y-2)/28;r=14.6*(1-t)**.8+1.4;o=math.sin(y*.7)*1.6*t*2
        for x in range(32):
            u=(x-C-o)/r
            if abs(u)<=1: g[y][x]='wqQqTQ'[int((y*1.1+u*3.2)%6)]
    disc(g,C,4,14.4,'Q',3.4);disc(g,C,4,11.6,'q',2.4);disc(g,C,4,7.6,'T',1.5)
    for x,y in((1,13),(23,15)): bolt(g,x,y,1.3)
    return g
def heart():
    g=new()
    for i in range(9): flame(g,3.3+i*.33,7,15,.2,'r' if i%2 else 'f',C,17)
    disc(g,10.6,13,6.6,'R');disc(g,20.4,13,6.6,'R');poly(g,[(4.4,15),(26.6,15),(C,30)],'R')
    disc(g,10.8,13,5,'r');disc(g,20.2,13,5,'r');poly(g,[(6.6,15.4),(24.4,15.4),(C,27.6)],'r')
    for p in(((9,10),(13,15),(11,19),(C,24)),((22,10),(18,14),(20,18),(16,22)),((13,15),(18,14))):
        for a,b in zip(p,p[1:]): line(g,*a,*b,'F')
    disc(g,8.6,10.6,1.4,'w');poly(g,[(12,8),(13,2),(16,2),(16,8)],'R');poly(g,[(17,8),(19,3),(22,4),(20,9)],'R');return g
GRS=[out(f()) for f in(thousand,heaven,plague,beast,sky,zero,storm)];HEART=out(heart())
F.N=OLD
