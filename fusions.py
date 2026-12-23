# One picture for each fusion, 22 x 22, drawn with simple shapes and outlined. Used by mkart.py. Order matches FU in data.js.
import math
N=22
def new(): return [['.']*N for _ in range(N)]
def px(g,x,y,c):
    x=int(math.floor(x+.5));y=int(math.floor(y+.5))
    if 0<=x<N and 0<=y<N: g[y][x]=c
def disc(g,cx,cy,r,c,ry=None):
    ry=ry or r
    for y in range(N):
        for x in range(N):
            if ((x-cx)/r)**2+((y-cy)/ry)**2<=1: g[y][x]=c
def line(g,x0,y0,x1,y1,c,w=1):
    n=int(max(abs(x1-x0),abs(y1-y0))*2)+1
    for i in range(n+1):
        x=x0+(x1-x0)*i/n;y=y0+(y1-y0)*i/n
        for a in range(w):
            for b in range(w): px(g,x+a-(w-1)/2,y+b-(w-1)/2,c)
def poly(g,p,c):
    for y in range(N):
        for x in range(N):
            s=False;j=len(p)-1
            for i in range(len(p)):
                (xi,yi),(xj,yj)=p[i],p[j]
                if (yi>y)!=(yj>y) and x<(xj-xi)*(y-yi)/(yj-yi)+xi: s=not s
                j=i
            if s: g[y][x]=c
def mir(g):
    for y in range(N):
        for x in range(N//2): g[y][N-1-x]=g[y][x]
def rows(g,x,y,t):
    for j,r in enumerate(t.split('|')):
        for i,c in enumerate(r):
            if c!='.': px(g,x+i,y+j,c)
def out(g):
    o=[r[:] for r in g]
    for y in range(N):
        for x in range(N):
            if g[y][x]=='.' and any(0<=x+a<N and 0<=y+b<N and g[y+b][x+a] not in '.k' for a,b in((1,0),(-1,0),(0,1),(0,-1))): o[y][x]='k'
    return '|'.join(''.join(r) for r in o)
def bolt(g,x,y,s=1): # small lightning bolt
    poly(g,[(x+3*s,y),(x-1*s,y+5*s),(x+1.2*s,y+5*s),(x-1*s,y+10*s),(x+4.5*s,y+3.6*s),(x+2*s,y+3.6*s),(x+5*s,y)],'F')
def flame(g,a,r0,r1,w,c,cx=10.5,cy=10.5):
    p=lambda q,r:(cx+math.cos(q)*r,cy+math.sin(q)*r);poly(g,[p(a-w,r0),p(a,r1),p(a+w,r0)],c)
def tiger():
    g=new()
    for i in range(12): flame(g,i*.5236+.26,6,11.4,.36,'r')
    for i in range(12): flame(g,i*.5236+.26,5,9.6,.3,'f')
    disc(g,10.5,11,6.6,'o');rows(g,4,4,'oo|opo|ooo');disc(g,10.5,14.2,3.4,'n',2.6)
    for x,y in((9,5),(10,5),(9,6),(6,8),(5,9),(4,11),(5,11),(5,13),(6,13)): px(g,x,y,'k')
    mir(g);rows(g,10,5,'kk|kk|kk');rows(g,6,9,'FF|.F');rows(g,14,9,'FF|F.');px(g,8,9,'k');px(g,13,9,'k');rows(g,9,12,'krrk|.kk.');rows(g,8,15,'kwkkwk');return g
def eye():
    g=new()
    for a in range(4): bolt(g,*[(1,0),(14.5,0),(1,12),(14.5,12)][a],.9)
    poly(g,[(0,11),(5,6),(10.5,4.4),(16,6),(21.5,11),(16,16),(10.5,17.6),(5,16)],'k');poly(g,[(1.4,11),(6,7),(10.5,5.6),(15,7),(20.4,11),(15,15),(10.5,16.4),(6,15)],'w')
    disc(g,10.5,10.8,4.6,'b');disc(g,10.5,10.8,3.5,'c');disc(g,10.5,10.8,1.5,'k',3);px(g,9,9,'w');px(g,8,9,'w');return g
def bat(g,x,y,s,c='r',d='R'):
    poly(g,[(x,y),(x-2*s,y-2*s),(x-6*s,y-3*s),(x-7*s,y+2*s),(x-5*s,y+.6*s),(x-3.6*s,y+3*s),(x-2*s,y+1.4*s),(x,y+4*s),(x+2*s,y+1.4*s),(x+3.6*s,y+3*s),(x+5*s,y+.6*s),(x+7*s,y+2*s),(x+6*s,y-3*s),(x+2*s,y-2*s)],c)
    disc(g,x,y,1.7*s,d,2.3*s)
def flock():
    g=new();bat(g,10.5,10,1.35);rows(g,8,5,'R....R|RR..RR');rows(g,9,8,'F..F|....|w..w');[rows(g,x,16,'r.......r|rr.R.R.rr|rrrRRRrrr|r.rrRrr.r|....r....') for x in(1,12)];return g
def blades():
    g=new()
    for i in range(4):
        a=i*math.pi/2+.5;c,s=math.cos(a),math.sin(a);p=lambda u,v:(10.5+c*u-s*v,10.5+s*u+c*v)
        poly(g,[p(2,-1.7),p(8,-1.7),p(11.4,0),p(8,1.7),p(2,1.7)],'i');line(g,*p(3,.5),*p(9.6,.5),'w')
        for q in range(9): b=a+.55+q*.06;px(g,10.5+math.cos(b)*9.4,10.5+math.sin(b)*9.4,'F')
        line(g,*p(3.4,-2.8),*p(3.4,2.8),'y')
    disc(g,10.5,10.5,2.6,'R');disc(g,10.5,10.5,1.2,'F');return g
def sun():
    g=new()
    for i in range(8): flame(g,i*.7854,6,11.5,.3,'y' if i%2 else 'f')
    disc(g,10.5,10.5,7,'f');disc(g,10.5,10.5,5.8,'F')
    line(g,10.5,5,10.5,17,'U',2);poly(g,[(9.6,6),(5,4.6),(3.8,8.5),(5,12),(9.6,10.4)],'I');poly(g,[(11.4,6),(16,4.6),(17.2,8.5),(16,12),(11.4,10.4)],'I')
    line(g,5,5.6,4.8,11,'w');line(g,16,5.6,16.2,11,'w');return g
def bloom():
    g=new();line(g,10.5,12,10.5,21,'G',2);poly(g,[(10,20),(3,18),(1.6,14.6),(7,16)],'g');poly(g,[(11,20),(18,18),(19.4,14.6),(14,16)],'g')
    for i in range(6):
        a=-1.57+i*1.0472;disc(g,10.5+math.cos(a)*5.6,8.6+math.sin(a)*5.4,2.9,'r')
    for i in range(6):
        a=-1.57+i*1.0472;disc(g,10.5+math.cos(a)*4.6,8.6+math.sin(a)*4.4,2,'f');px(g,10.5+math.cos(a)*8.3,8.6+math.sin(a)*8,'f')
    disc(g,10.5,8.6,3,'F');disc(g,10.5,8.6,1.5,'R');return g
def mire():
    g=new();disc(g,10.5,16.4,10,'G',4.6);disc(g,10.5,16,8.6,'g',3.5)
    for x,h,w in((5,8,2),(10.5,14,2.8),(16,9,2)):
        poly(g,[(x-w,17),(x-w*.4,17-h),(x+.6,16-h),(x+w,17)],'b');poly(g,[(x-w,17),(x-w*.3,17-h),(x+.4,16-h),(x+.2,17)],'c');line(g,x-w*.4,16,x-.1,18-h,'w')
    rows(g,2,16,'FF');rows(g,18,17,'F');rows(g,8,18,'F..F');return g
def taxe():
    g=new()
    for m in(0,1):
        q=lambda x:21-x if m else x
        line(g,q(3),20,q(15),5,'u',2);poly(g,[(q(12),1),(q(19),2),(q(20.6),8.4),(q(16.4),9.4),(q(13),6)],'i');line(g,q(19),2.6,q(20),8,'w')
    poly(g,[(12.5,3),(6.5,12),(10,12),(7.5,21),(15.6,9.6),(11.6,9.6),(15.4,3)],'k');poly(g,[(12.6,4),(8,11),(11.2,11),(9.4,18),(14.2,10.4),(10.6,10.4),(14.4,4)],'F');return g
def orb():
    g=new()
    for i in range(5): flame(g,-1.2+i*.6,7,11.4,.3,'r')
    for i in range(5):
        a=1.95+i*.6;line(g,10.5+math.cos(a)*7,10.5+math.sin(a)*7,10.5+math.cos(a)*10.5,10.5+math.sin(a)*10.5,'c')
    disc(g,10.5,10.5,8,'k')
    for y in range(N):
        for x in range(N):
            d=math.hypot(x-10.5,y-10.5);s=10.5+3*math.sin((y-10.5)*.42)
            if d<=7.2: g[y][x]=('F' if d<3.4 else 'f' if d<5.8 else 'r') if x>s else ('w' if d<3.4 else 'c' if d<5.8 else 'b')
    return g
def doom():
    g=new()
    for x,h in((2,5),(6,8),(10.5,6),(15,8),(19,5)): poly(g,[(x-3,22),(x,21-h),(x+3,22)],'r');poly(g,[(x-1.6,22),(x,22.6-h*.7),(x+1.6,22)],'F')
    poly(g,[(12,8),(21,-1),(17,10)],'r');poly(g,[(12,7),(19,1),(16,9)],'F');disc(g,10.5,10,6,'M');disc(g,10,9.6,4.8,'m')
    rows(g,7,8,'kk..kk|kr..rk');rows(g,8,11,'.kk.|....|wkwk');bolt(g,1,0,1);return g
def winter():
    g=new()
    for i in range(6):
        a=i*math.pi/3+math.pi/2;c,s=math.cos(a),math.sin(a);p=lambda u,v:(10.5+c*u-s*v,10.5+s*u+c*v)
        line(g,*p(0,0),*p(8,0),'c',2);poly(g,[p(7,-2),p(11,0),p(7,2)],'w')
        for u in(4.6,):
            line(g,*p(u,0),*p(u+2,2.4),'b');line(g,*p(u,0),*p(u+2,-2.4),'b')
    disc(g,10.5,10.5,2.8,'w');disc(g,10.5,10.5,1.2,'b');return g
def worldb():
    g=new();disc(g,10.5,19,10.4,'U',4.4);disc(g,10.5,18.4,9,'u',3)
    for a in((10,15,3,20),(11,15,18,20),(10,16,9,21),(12,16,14,21)): line(g,*a,'r',2)
    for a in((10,15,3,20),(11,15,18,20),(10,16,9,21)): line(g,*a,'F')
    rows(g,2,1,'IIIIIIIIIIIIIIIII|iiwwwwwwwwwwwwwii|iiiiiiiiiiiiiiiii|iiiiiiiiiiiiiiiii|IIIIIIIIIIIIIIIII|IIIIIIIIIIIIIIIII') if 0 else None
    line(g,10.5,0,10.5,8,'u',2);poly(g,[(2.6,6),(18.4,6),(18.4,13.4),(2.6,13.4)],'i');line(g,3,7,18,7,'w');line(g,3,13,18,13,'I');rows(g,9,8,'FyyF|yFFy|yFFy|FyyF')
    rows(g,0,14,'f.');rows(g,20,14,'f|.f');px(g,1,16,'F');px(g,19,16,'f');return g
def plague():
    g=new();poly(g,[(8,8),(1,1),(0,9),(2,8.6),(1,14),(4,12),(5,17),(9,14)],'B');line(g,2,3,7,9,'V');line(g,2,9,7,11,'V');line(g,4,12.6,8,13,'V')
    disc(g,10.5,10,5.4,'v');disc(g,10.5,9.6,4.5,'n');mir(g)
    rows(g,7,8,'kkk..kkk|kvk..kvk|kkk..kkk');rows(g,10,12,'kk');rows(g,8,14,'nnnnnn|nknknn|nknknn');rows(g,8,2,'V.VV.V|VVVVVV');return g
def tornado(P,extra):
    g=new()
    for y in range(1,21):
        t=y/20;w=9.6*(1-t)**.8+1;cx=10.5+math.sin(y*.55)*1.5*(t+.2)
        for x in range(N):
            if abs(x-cx)<=w: g[y][x]=P[int((x-cx)*.35+y*1.0)%3] if (y%4) else P[2]
    extra(g);return g
def hellw():
    def e(g):
        for x,y in((1,12),(20,10),(3,17),(18,16)): poly(g,[(x-1.6,y+2),(x,y-3),(x+1.6,y+2)],'f');px(g,x,y+1,'F')
    return tornado('Ffr',e)
def cres(g,cx,cy,r,c,d,o=3.4):
    for y in range(N):
        for x in range(N):
            a=math.hypot(x-cx,y-cy);b=math.hypot(x-cx-o,y-cy)
            if a<=r and b>r*.86: g[y][x]=d if b<r*1.02 else c
def tempest():
    g=new();cres(g,9,10.5,9.4,'q','w');cres(g,17,10.5,5.4,'Q','q',2);bolt(g,8.5,1,1.9);return g
def white():
    g=new();disc(g,6,6.4,4.6,'m');disc(g,14.6,6.8,4.8,'m');disc(g,10.5,5,4.8,'w');disc(g,6,6,3.6,'w');disc(g,14.6,6,3.7,'w');line(g,3,10,18,10,'M',2)
    for x,y in((2,12),(9,13),(16,12)): rows(g,x,y,'cwccb|cwccb|.cwb.|.cwb.|..c..|..b..')
    for x,y in((7,17),(14,17),(4,20),(17,20)): px(g,x,y,'w')
    return g
def forest():
    g=new();disc(g,10.5,6.6,9.4,'G',6.4);disc(g,6,6,4,'g',3.4);disc(g,15,6,4,'g',3.4);disc(g,10.5,4,4.4,'g',3)
    poly(g,[(6.5,10),(14.5,10),(15,18),(20,21.6),(1,21.6),(6,18)],'u');line(g,6.8,11,6.6,18,'U');line(g,14.2,11,14.4,18,'U')
    rows(g,7,12,'FF..FF|.F..F.');rows(g,8,16,'k.kk.k|kkkkkk');
    for x,y in((3,4),(17,3),(9,2),(13,7),(5,9)): px(g,x,y,'r');px(g,x+1,y,'r')
    return g
def moons():
    g=new();cres(g,9.4,10.5,9.8,'r','p',4.2) if 0 else cres(g,9.4,10.5,9.8,'r','w',4.2);cres(g,16,11,5.2,'R','r',2.4)
    for x,y in((4,19),(13,2),(19,18)): px(g,x,y,'r');px(g,x,y+1,'r')
    return g
def hurr():
    g=new()
    for k,(c,w) in enumerate((('Q',3),('q',2),('w',1))):
        for m in range(3):
            for i in range(60):
                t=i/60;a=m*2.094+t*3.4+(.0 if k<2 else .12);r=2.4+t*8
                for u in range(w): px(g,10.5+math.cos(a)*(r-u*.8+1),10.5+math.sin(a)*(r-u*.8+1),c)
    disc(g,10.5,10.5,2.9,'Q');disc(g,10.5,10.5,1.8,'w');return g
FUS=[out(f()) for f in(tiger,eye,flock,blades,sun,bloom,mire,taxe,orb,doom,winter,worldb,plague,hellw,tempest,white,forest,moons,hurr)]
assert len(FUS)==19
