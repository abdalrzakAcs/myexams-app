((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
d2C(d){return d==null?"":B.b.u(A.f(d))},
c3a(d){var x
if(typeof d=="number")x=B.k.bq(d)
else{x=A.cd(d==null?"":B.b.u(A.f(d)),null)
if(x==null)x=0}return x},
cDc(d){var x
if(y.j.b(d)){x=J.bV(d,C.d7y(),y.N).jK(0,new C.c4M())
x=A.X(x,x.$ti.i("T.E"))}else x=B.T
return x},
d1f(d){var x
if(y.j.b(d)){x=J.bV(d,C.d7x(),y.S).jK(0,new C.c3s())
x=A.X(x,x.$ti.i("T.E"))}else x=B.CV
return x},
cSx(d){var x,w,v=J.t(d),u=C.c3a(v.h(d,"no")),t=v.h(d,"title")
t=t==null?"":B.b.u(A.f(t))
x=v.h(d,"range")
x=x==null?"":B.b.u(A.f(x))
w=v.h(d,"growth_label")
w=w==null?"":B.b.u(A.f(w))
v=v.h(d,"notes_label")
return new C.Mj(u,t,x,w,v==null?"":B.b.u(A.f(v)))},
cSy(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=J.t(a0),f=C.c3a(g.h(a0,"no")),e=C.c3a(g.h(a0,"group")),d=g.h(a0,"ar")
d=d==null?"":B.b.u(A.f(d))
x=g.h(a0,"lat")
x=x==null?"":B.b.u(A.f(x))
w=g.h(a0,"lat_img")
w=w==null?"":B.b.u(A.f(w))
v=g.h(a0,"ar_img")
v=v==null?"":B.b.u(A.f(v))
u=g.h(a0,"lat_file")
u=u==null?"":B.b.u(A.f(u))
t=g.h(a0,"growth")
t=t==null?"":B.b.u(A.f(t))
s=g.h(a0,"qass")
s=s==null?"":B.b.u(A.f(s))
r=g.h(a0,"qatf")
r=r==null?"":B.b.u(A.f(r))
q=g.h(a0,"jaffa")
q=q==null?"":B.b.u(A.f(q))
p=g.h(a0,"notes")
p=p==null?"":B.b.u(A.f(p))
o=g.h(a0,"prop")
o=o==null?"":B.b.u(A.f(o))
n=g.h(a0,"prop_key")
n=n==null?"":B.b.u(A.f(n))
m=g.h(a0,"climb")
m=m==null?"":B.b.u(A.f(m))
l=g.h(a0,"climb_key")
l=l==null?"":B.b.u(A.f(l))
k=g.h(a0,"page_note")
k=k==null?"":B.b.u(A.f(k))
j=C.d1f(g.h(a0,"pages"))
i=g.h(a0,"use")
i=i==null?"":B.b.u(A.f(i))
h=g.h(a0,"use_why")
h=h==null?"":B.b.u(A.f(h))
return new C.kE(f,e,d,x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,C.cDc(g.h(a0,"imgs")),C.cDc(g.h(a0,"page_imgs")))},
cSw(d){var x,w,v,u=y.f,t=u.b(d)?d:B.DF,s=J.t(t),r=y.j,q=J.JA(r.b(s.h(t,"groups"))?r.a(s.h(t,"groups")):B.ao,u)
q=A.je(q,C.d7v(),q.$ti.i("T.E"),y.n)
x=A.X(q,A.M(q).i("T.E"))
u=J.JA(r.b(s.h(t,"plants"))?r.a(s.h(t,"plants")):B.ao,u)
u=A.je(u,C.d7w(),u.$ti.i("T.E"),y.q)
r=A.M(u).i("ar<T.E>")
w=A.X(new A.ar(u,new C.aZT(),r),r.i("T.E"))
B.c.cY(w,new C.aZU())
u=s.h(t,"title")
v=u==null?"":B.b.u(A.f(u))
u=v.length===0?"\u062f\u0644\u064a\u0644 \u0639\u064a\u0646\u0627\u062a \u0646\u0628\u0627\u062a\u0627\u062a \u0627\u0644\u0632\u064a\u0646\u0629":v
r=s.h(t,"subtitle")
if(r!=null)B.b.u(A.f(r))
J.l(s.h(t,"fixture"),!0)
return new C.ro(u,x,w)},
cxi(){var x=$.coD
return x==null?$.coD=$.oZ().IZ("assets/study/ornamental/ornamental.json").bf(0,new C.b__(),y.J).f9(new C.b_0()):x},
ckA(d,e,f){var x,w,v=y.s,u=A.a([d,e,f],v)
if(B.c.d6(u,new C.ckB()))return""
x=A.a([],v)
for(w=0;w<3;++w)if(u[w]==="\u0646\u0639\u0645")x.push(D.Rn[w])
v=A.a([],v)
for(w=0;w<3;++w)if(u[w]==="\u0644\u0627")v.push(D.Rn[w])
if(v.length===0)return B.c.aD(x," \u0648")
if(x.length===0)return"\u0645\u0648 "+B.c.aD(v," \u0648\u0644\u0627 ")
return B.c.aD(x," \u0648")+"\u060c \u0645\u0648 "+B.c.aD(v," \u0648\u0644\u0627 ")},
ckC(d){var x=B.m.aI(d,3),w=E.RB[B.m.aj(d,3)]
if(x===0&&w.length!==0)return w
return""+x+w},
Dl(d){var x,w=A.aF("[\u064b-\u0652\u0640]",!0,!1,!1)
w=A.b1(d.toLowerCase(),w,"")
w=A.b1(w,"\u0645\u0633\u062a\u062f\u064a\u0645","\u062f\u0627\u0626\u0645")
x=A.aF("[\u0623\u0625\u0622]",!0,!1,!1)
w=A.b1(w,x,"\u0627")
w=A.b1(w,"\u0629","\u0647")
w=A.b1(w,"\u0649","\u064a")
x=A.aF("[()\u060c,.:\u061b;/\\\\\\-\u2013\u2014]",!0,!1,!1)
w=A.b1(w,x," ")
x=A.aF("\\s+",!0,!1,!1)
return B.b.u(A.b1(w,x," "))},
c4M:function c4M(){},
c3s:function c3s(){},
Mj:function Mj(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
kE:function kE(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=p
_.at=q
_.ax=r
_.ay=s
_.ch=t
_.CW=u
_.cx=v
_.cy=w
_.db=x
_.dx=a0},
aZW:function aZW(){},
pL:function pL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ro:function ro(d,e,f){this.a=d
this.c=e
this.d=f},
aZV:function aZV(){},
aZT:function aZT(){},
aZU:function aZU(){},
b__:function b__(){},
b_0:function b_0(){},
ckB:function ckB(){},
agR:function agR(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aZX:function aZX(d,e){this.a=d
this.b=e},
aZZ:function aZZ(){},
aZY:function aZY(d){this.a=d},
wX:function wX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b_1:function b_1(){},
cC5(d){var x
if(d===0)x="\u0628\u0644\u0627 \u0635\u0648\u0631\u0629"
else if(d===1)x="\u0635\u0648\u0631\u0629"
else x=d===2?"\u0635\u0648\u0631\u062a\u064a\u0646":""+d+" \u0635\u0648\u0631"
return x},
cD4(d){var x=A.bg(d,null,y.w).w
return B.m.b8(B.k.S(x.a.a*x.b),300,1600)},
a9o(d,e,f,g){return A.ky("assets/study/ornamental/"+d,e,new C.c3b(),B.b2,f,!1,null,null,g,null)},
cCw(d,e){var x=null,w=A.u(14)
return A.w(x,A.H(A.a([C.cCu("\ud83d\udc41  \u062a\u0639\u0644\u0651\u0645",!d,new C.c46(e)),C.cCu("\ud83c\udfaf  \u0627\u062e\u062a\u0628\u0631 \u062d\u0627\u0644\u0643",d,new C.c47(e))],y.p),B.i,B.e,B.h,0,x,x),B.f,x,x,new A.z(F.dU,x,x,w,x,x,B.j),x,x,x,x,B.dY,x,x,x)},
cCu(d,e,f){var x=null,w=e?B.d:B.E,v=A.u(11),u=e?F.D0:x
return A.a_(A.c6(x,A.f8(B.r,A.d(d,x,x,x,x,A.ap(x,x,e?B.dB:F.aV,x,x,x,x,x,x,x,x,13,x,x,B.n,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.f,x,B.a1,new A.z(w,x,x,v,u,x,B.j),B.el,x,x,x,x,I.lY,x,x),B.I,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,!1,B.ad),1,x)},
cBp(d,e,f,g){var x=null,w=g!=null?1:0.45,v=A.u(14),u=f?E.kv:x,t=f?x:B.d,s=A.u(14),r=f?x:A.ag(B.ec,1.5),q=A.an(d,f?B.d:B.dB,x,18)
return A.fB(A.aN(!1,v,!0,A.w(x,A.H(A.a([q,B.ar,new A.d5(1,B.b3,A.d(e,1,B.M,x,x,A.ap(x,x,f?B.d:B.dB,x,x,x,x,x,x,x,x,13.5,x,x,B.n,x,x,!0,x,x,x,x,x,x,x,x),x,x),x)],y.p),B.i,B.aR,B.h,0,x,x),B.f,x,x,new A.z(t,x,r,s,x,u,B.j),x,x,x,x,B.hy,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,g,x,x,x,x,x,x,x),w)},
c4l(d,e,f){var x=null,w=A.u(999)
return A.w(x,A.d(d,x,x,x,x,A.ap(x,x,f,x,x,x,x,x,x,x,x,12,x,x,B.a4,x,x,!0,x,x,x,x,x,x,x,x),x,B.av),B.f,x,x,new A.z(e,x,x,w,x,x,B.j),x,x,x,x,I.m0,x,x,x)},
cr_(d,e){return A.cH(B.bE,!0,new C.c56(e),d,y.H)},
cSz(d){return new C.wY(d,null)},
c3b:function c3b(){},
Ik:function Ik(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
c46:function c46(d){this.a=d},
c47:function c47(d){this.a=d},
c56:function c56(d){this.a=d},
c53:function c53(d){this.a=d},
c52:function c52(d){this.a=d},
wY:function wY(d,e){this.c=d
this.a=e},
a4h:function a4h(){var _=this
_.d=!1
_.c=_.a=_.f=_.e=null},
bDe:function bDe(d){this.a=d},
bDf:function bDf(d){this.a=d},
bDd:function bDd(d,e){this.a=d
this.b=e},
bDg:function bDg(d){this.a=d},
bDc:function bDc(d,e){this.a=d
this.b=e},
bDi:function bDi(d,e){this.a=d
this.b=e},
bDh:function bDh(d,e){this.a=d
this.b=e},
bDj:function bDj(d){this.a=d},
bDb:function bDb(d){this.a=d},
arW:function arW(d,e,f){this.c=d
this.d=e
this.a=f},
buI:function buI(d,e,f){this.a=d
this.b=e
this.c=f},
buG:function buG(d,e){this.a=d
this.b=e},
X7:function X7(d,e,f){this.c=d
this.d=e
this.a=f},
aus:function aus(d,e,f){var _=this
_.d=$
_.e=d
_.f=e
_.r=f
_.w=0
_.c=_.a=null},
bDm:function bDm(d,e){this.a=d
this.b=e},
bDA:function bDA(d,e){this.a=d
this.b=e},
bDr:function bDr(d){this.a=d},
bDo:function bDo(d,e){this.a=d
this.b=e},
bDq:function bDq(d,e){this.a=d
this.b=e},
bDp:function bDp(d,e,f){this.a=d
this.b=e
this.c=f},
bDt:function bDt(){},
bDs:function bDs(d,e){this.a=d
this.b=e},
bDn:function bDn(d,e){this.a=d
this.b=e},
bDl:function bDl(d,e){this.a=d
this.b=e},
bDk:function bDk(){},
bDw:function bDw(){},
bDx:function bDx(d,e){this.a=d
this.b=e},
bDv:function bDv(d,e){this.a=d
this.b=e},
bDy:function bDy(d){this.a=d},
bDz:function bDz(d){this.a=d},
bDu:function bDu(d){this.a=d},
bDB:function bDB(d){this.a=d},
bDC:function bDC(d){this.a=d},
bDD:function bDD(d){this.a=d},
a4X:function a4X(d,e,f){this.c=d
this.d=e
this.a=f},
a6E:function a6E(d,e){this.a=d
this.b=e},
a4Z:function a4Z(d,e,f){var _=this
_.d=$
_.e=d
_.f=e
_.r=f
_.x=_.w=0
_.c=_.a=null},
bPq:function bPq(){},
bPa:function bPa(){},
bPo:function bPo(d){this.a=d},
bP6:function bP6(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bPc:function bPc(d){this.a=d},
bPd:function bPd(d){this.a=d},
bPk:function bPk(){},
bPl:function bPl(d,e){this.a=d
this.b=e},
bPg:function bPg(d,e,f){this.a=d
this.b=e
this.c=f},
bP8:function bP8(){},
bPi:function bPi(d,e){this.a=d
this.b=e}},D,M,N,L,H,G,E,I,K,F,O,P,Q,R
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[13],C)
D=c[138]
M=c[74]
N=c[126]
L=c[93]
H=c[77]
G=c[45]
E=c[116]
I=c[76]
K=c[46]
F=c[75]
O=c[137]
P=c[62]
Q=c[80]
R=c[78]
C.Mj.prototype={}
C.kE.prototype={
gqq(){var x,w,v,u,t=this.db,s=A.X(t,y.N)
for(x=this.dx,w=x.length,v=0;v<x.length;x.length===w||(0,A.S)(x),++v){u=x[v]
if(!B.c.n(t,u))s.push(u)}return s},
Rv(d){return!B.c.n(this.db,d)&&B.c.n(this.dx,d)},
a1x(d){var x,w=this,v="\u0639\u0644\u0649 \u0635\u0648\u0631\u0629 \u0627\u0644\u0645\u0644\u0641: ",u=d.cr(w.b),t=w.x,s=w.y,r=w.z,q=y.s,p=B.c.d6(A.a([t,s,r],q),new C.aZW()),o=w.f
o=o.length!==0?v+o:""
q=A.a([],q)
x=w.r
if(x.length!==0)q.push("\u0628\u0627\u0644\u062c\u062f\u0648\u0644: "+x)
x=w.e
if(x.length!==0)q.push(v+x)
q=A.a([new C.pL("\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0639\u0631\u0628\u064a",w.c,o,!1,H.de),new C.pL("\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0639\u0644\u0645\u064a",w.d,B.c.aD(q,"\n"),!0,H.de)],y.A)
o=w.cx
if(o.length!==0)q.push(new C.pL("\u0627\u0644\u0627\u0633\u062a\u0639\u0645\u0627\u0644",o,w.cy,!1,H.de))
o=w.w
if(o.length!==0){x=u==null?null:u.d
q.push(new C.pL((x==null?"":x).length!==0?u.d:"\u0637\u0628\u064a\u0639\u0629 \u0627\u0644\u0646\u0645\u0648",o,"",!1,H.de))}if(p){if(t.length===0)t="\u2014"
if(s.length===0)s="\u2014"
if(r.length===0)r="\u2014"
q.push(new C.pL("\u0642\u0635 \xb7 \u0642\u0637\u0641 \xb7 \u062c\u0627\u0641\u0629","","",!1,A.a([new A.Z("\u0642\u0635",t),new A.Z("\u0642\u0637\u0641",s),new A.Z("\u062c\u0627\u0641\u0629",r)],y.L)))}t=w.ax
if(t.length!==0)q.push(new C.pL("\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062a\u0633\u0644\u0642",t,"",!1,H.de))
t=w.Q
s=t.length===0
if(!s||w.as.length!==0){r=u==null?null:u.e
r=(r==null?"":r).length!==0?u.e:"\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062a\u0643\u0627\u062b\u0631 \u0648\u0627\u0644\u0645\u0644\u0627\u062d\u0638\u0627\u062a"
q.push(new C.pL(r,!s?t:w.as,"",!1,H.de))}if(u!=null){t=u.a
s=u.b
r=u.c
r=r.length!==0?"\u0627\u0644\u0639\u064a\u0646\u0627\u062a "+r:""
q.push(new C.pL("\u0627\u0644\u0645\u062c\u0645\u0648\u0639\u0629",""+t+". "+s,r,!1,H.de))}t=w.ch
if(t.length!==0)q.push(new C.pL("\u0645\u0643\u062a\u0648\u0628 \u0639\u0644\u0649 \u0635\u0648\u0631\u0629 \u0627\u0644\u0645\u0644\u0641",t,"",!1,H.de))
return q}}
C.pL.prototype={}
C.ro.prototype={
cr(d){var x,w,v,u
for(x=this.c,w=x.length,v=0;v<w;++v){u=x[v]
if(u.a===d)return u}return null},
ganu(){return B.c.dk(this.d,0,new C.aZV())}}
C.agR.prototype={}
C.aZX.prototype={
gJv(){var x=this.a.d,w=A.aa(x).i("ar<1>")
x=A.X(new A.ar(x,new C.aZZ(),w),w.i("T.E"))
return x},
tm(d,e){var x,w,v,u,t=A.X(d,e)
for(x=t.length-1,w=this.b;x>0;--x){v=w.kr(x+1)
u=t[x]
t[x]=t[v]
t[v]=u}return t},
Th(d,e,f){var x
$label0$0:{if("ar"===f){x=e.c
break $label0$0}if("lat"===f){x=e.d
break $label0$0}if("use"===f){x=e.cx
break $label0$0}if("cut"===f){x=C.ckA(e.x,e.y,e.z)
break $label0$0}if("prop"===f){x=e.as
break $label0$0}if("climb"===f){x=e.ax
break $label0$0}if("group"===f){x=this.a.cr(e.b)
x=x==null?null:x.b
if(x==null)x=""
break $label0$0}x=""
break $label0$0}return x},
aoo(d,e,f){var x
$label0$0:{if("prop"===f){x=e.at
break $label0$0}if("climb"===f){x=e.ay
break $label0$0}x=""
break $label0$0}return x.length!==0?C.Dl(x):C.Dl(this.Th(0,e,f))},
aDT(d,e){var x,w,v,u,t,s,r,q=this,p=y.L
switch(e){case"use":p=A.a([],p)
for(x=0;x<4;++x){w=D.b6w[x]
p.push(new A.Z(w,C.Dl(w)))}for(v=q.a.d,u=v.length,x=0;x<v.length;v.length===u||(0,A.S)(v),++x){t=v[x].cx
if(t.length!==0)p.push(new A.Z(t,C.Dl(t)))}return p
case"cut":p=A.a([],p)
for(v=$.cLw(),u=v.length,x=0;x<v.length;v.length===u||(0,A.S)(v),++x){s=v[x]
p.push(new A.Z(s,C.Dl(s)))}return p
case"group":p=A.a([],p)
for(v=q.a.c,u=v.length,x=0;x<v.length;v.length===u||(0,A.S)(v),++x){t=v[x].b
if(t.length!==0)p.push(new A.Z(t,C.Dl(t)))}return p
default:p=A.a([],p)
for(v=q.a.d,u=v.length,x=0;x<v.length;v.length===u||(0,A.S)(v),++x){r=v[x]
if(r!==d)p.push(new A.Z(q.Th(0,r,e),q.aoo(0,r,e)))}return p}},
aUR(d,e){var x,w,v,u,t,s,r,q,p=this,o=p.Th(0,d,e),n=A.a([new A.Z(o,p.aoo(0,d,e))],y.L),m=y.N,l=A.eo([B.c.gT(n).b],m),k=A.eo([C.Dl(o)],m)
for(m=y.W,x=p.tm(p.aDT(d,e),m),w=x.length,v=0;v<x.length;x.length===w||(0,A.S)(x),++v){u=x[v]
t=u.a
s=u.b
if(n.length>=4)break
r=C.Dl(t)
if(r.length===0||s.length===0||l.n(0,s)||k.n(0,r))continue
l.F(0,s)
k.F(0,r)
n.push(new A.Z(t,s))}q=p.tm(n,m)
m=y.s
x=A.a([],m)
for(w=q.length,v=0;v<q.length;q.length===w||(0,A.S)(q),++v)x.push(q[v].a)
m=A.a([],m)
for(w=q.length,v=0;v<q.length;q.length===w||(0,A.S)(q),++v)m.push(q[v].b)
return new A.Z(x,m)},
Sw(d,e){var x,w,v,u=this.Th(0,d,e)
if(C.Dl(u).length===0)return null
x=this.aUR(d,e)
w=x.a
if(w.length<2)return null
v=D.bg1.h(0,e)
v.toString
return new C.agR(e,v,u,w,x.b,e==="lat")},
aaX(d,e,f){var x,w,v,u,t
for(x=this.tm(e,y.N),w=x.length,v=0;v<x.length;x.length===w||(0,A.S)(x),++v){u=x[v]
if(f.n(0,u))continue
t=this.Sw(d,u)
if(t!=null){f.F(0,u)
return t}}return null},
a3_(){var x,w=this.tm(this.gJv(),y.q)
w=A.dO(w,0,A.fw(8,"count",y.S),A.aa(w).c)
x=w.$ti.i("ac<as.E,wX>")
w=A.X(new A.ac(w,new C.aZY(this),x),x.i("as.E"))
return w}}
C.wX.prototype={
gxL(){return B.c.da(this.d,new C.b_1())},
gBP(){var x,w,v,u,t
for(x=this.c,w=x.length,v=this.d,u=0,t=0;t<w;++t)if(v[t]===x[t].c)++u
return u}}
C.Ik.prototype={
B(d){var x=null
return A.bK(A.d(this.c,x,x,x,x,A.ap(x,x,this.e,x,x,x,x,x,x,x,x,this.d,O.jt,x,B.v,x,x,!0,x,x,x,x,x,x,x,x),x,x),B.av)}}
C.wY.prototype={
P(){return new C.a4h()}}
C.a4h.prototype={
a2(){var x,w=this
w.ag()
x=w.a.c
w.e=x
if(x==null)w.aev()},
aev(){var x=this
x.p(new C.bDe(x))
C.cxi().dW(0,new C.bDf(x),new C.bDg(x),y.P)},
Yo(d){if(d===this.d)return
this.p(new C.bDi(this,d))},
Nv(d,e){return this.aU6(0,e)},
aU6(d,e){var x=0,w=A.r(y.H),v,u=this,t,s
var $async$Nv=A.n(function(f,g){if(f===1)return A.o(g,w)
while(true)switch(x){case 0:s=u.e
if(s==null){x=1
break}t=u.c
t.toString
x=3
return A.c(A.a3(t,!1).bj(A.ch(new C.bDh(s,e),null,y.N)),$async$Nv)
case 3:if(g==="quiz"&&u.c!=null)u.Yo(!0)
case 1:return A.p(v,w)}})
return A.q($async$Nv,w)},
B(d){var x,w,v,u=this,t=null,s=u.e,r=A.iD(t,t,t,!0,t,t,1,t,t,t,!1,t,!1,t,t,t,t,!0,t,t,t,t,t,D.bJy,t,t,t,1,t,!0)
if(s==null)x=u.f!=null?u.aUU():D.arG
else if(s.d.length===0)x=D.arP
else{x=A.w(t,A.b6(new A.cX(B.hV,C.cCw(u.d,u.gaV0()),t),t,t),B.f,B.d,t,t,t,t,t,t,E.Oo,t,t,t)
w=u.d?1:0
v=y.p
v=A.G(A.a([x,A.a_(A.co9(B.a3,A.a([new C.arW(s,u.gaUY(u),t),new C.a4X(s,new C.bDj(u),t)],v),w),1,t)],v),B.i,t,B.e,B.h)
x=v}x=A.ci(r,F.lP,x,t,t,t)
return A.bK(new A.jp(G.c6H(),x,t),B.N)},
aUU(){var x=null
return A.b6(new A.L(B.jr,A.G(A.a([D.bKM,B.Q,A.c7(!1,D.bJm,x,x,x,x,x,x,this.gaUV(),x,x),A.c7(!1,D.bKO,x,x,x,x,x,x,new C.bDb(this),x,x)],y.p),B.i,x,B.e,B.B),x),x,x)}}
C.arW.prototype={
B(d){var x=this,w=null,v=x.c,u=v.d,t=A.bg(d,w,y.w).w,s=t.a.a-32,r=B.m.b8(B.k.hr((s+10)/260),1,20),q=B.m.b8(B.k.S((s-(r-1)*10)/r*t.b),120,900),p=A.u(20),o=y.p
return A.kT(w,A.a([new A.fu(E.Oi,A.pY(A.xF(A.a([A.w(w,A.G(A.a([D.bMd,B.al,A.d(""+u.length+" \u0639\u064a\u0646\u0629 \xb7 "+v.ganu()+" \u0635\u0648\u0631\u0629 \u0645\u0646 \xab"+v.a+"\xbb",w,w,w,w,A.ap(w,w,B.d.N(0.9),w,w,w,w,w,w,w,w,12,w,w,B.t,w,w,!0,w,w,w,w,w,w,w,w),w,w)],o),B.q,w,B.e,B.h),B.f,w,w,new A.z(w,w,w,p,w,E.kv,B.j),w,w,w,w,B.f6,w,w,w),B.S,A.H(A.a([A.a_(x.aeu("\ud83d\udc46","\u0627\u0641\u062a\u062d \u0639\u064a\u0646\u0629 \u0648\u0627\u0636\u063a\u0637 \u0627\u0644\u0631\u0642\u0645 \u0644\u064a\u0643\u0634\u0641 \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0629"),1,w),B.L,A.a_(x.aeu("\ud83c\udfaf","\u0627\u062e\u062a\u0628\u0631 \u062d\u0627\u0644\u0643: 8 \u0639\u064a\u0646\u0627\u062a\u060c \u0648\u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0645\u0646 8"),1,w)],o),B.i,B.e,B.h,0,w,w),B.aq],o),!0,!0,!0)),w),new A.fu(B.h_,A.a_m(new A.lN(new C.buI(x,u,q),u.length,!0,!0,!0,A.qz(),w),F.F1),w),new A.fu(B.O9,D.bwJ,w)],o))},
aeu(d,e){var x=null,w=G.nQ(14)
return A.w(x,A.H(A.a([A.d(d,x,x,x,x,F.Gj,x,x),B.cB,A.a_(A.d(e,x,x,x,x,F.Gh,x,x),1,x)],y.p),B.i,B.e,B.h,0,x,x),B.f,x,x,w,x,x,x,x,B.v7,x,x,x)},
aUT(d,e,f){var x=null,w=d.gqq(),v=A.u(16),u=G.nQ(16),t=A.eq(0,w.length===0?D.aMO:C.a9o(B.c.gT(w),f,B.bJ,"\u0639\u064a\u0646\u0629 "+(e+1)),0),s=A.u(999),r=A.ag(B.d,1.5),q=y.p
return A.aN(!1,v,!0,A.w(x,A.G(A.a([A.a_(A.bv(B.a3,A.a([t,A.cp(x,A.w(x,A.d(C.cC5(w.length),x,x,x,x,E.akb,x,x),B.f,x,x,new A.z(B.bT,x,r,s,x,x,B.j),x,x,x,x,R.ig,x,x,x),x,x,x,8,8,x)],q),B.o,B.a8,x),1,x),A.w(x,A.G(A.a([A.d("\u0639\u064a\u0646\u0629 "+(e+1),x,x,x,x,F.xT,x,x),B.bn,A.d(""+d.a1x(this.c).length+" \u0645\u0639\u0644\u0648\u0645\u0627\u062a \u0645\u062e\u0641\u064a\u0629",x,x,x,x,F.G9,x,x)],q),B.q,x,B.e,B.h),B.f,x,x,F.yY,x,x,x,x,F.AY,x,x,x)],q),B.F,x,B.e,B.h),B.W,x,x,u,x,x,x,x,x,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,new C.buG(this,e),x,x,x,x,x,x,x)}}
C.X7.prototype={
P(){return new C.aus(A.aU(y.S),A.Mr(0,1),A.nq(0,null,null))}}
C.aus.prototype={
gc0(){var x,w=this.d
if(w===$){x=this.a
w=this.d=B.m.b8(x.d,0,x.c.d.length-1)}return w},
l(){this.f.l()
this.r.l()
this.ad()},
Yn(d){var x=this,w=x.f
if(w.f.length!==0)w.a2E(0)
w=x.r
if(w.f.length!==0)w.eN(0)
x.p(new C.bDm(x,d))},
b1M(d){A.tZ()
this.p(new C.bDA(this,d))},
acN(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.a.c.d[m.gc0()].gqq(),j=k.length
if(j===0)return A.w(B.r,D.bKJ,B.f,l,l,G.nQ(20),l,120,l,l,l,l,l,l)
x=m.w<j&&m.a.c.d[m.gc0()].Rv(k[m.w])
j=A.u(14)
w=m.c
w.toString
v=y.p
w=A.a([A.eq(0,A.b7I(A.ox(w).a0v(A.eo([B.cw,B.eP,B.e2,B.dK],y.B)),A.b_u(B.o,m.f,new C.bDq(m,k),k.length,l,new C.bDr(m),!0,!0,l,!1,l,B.b8)),0)],v)
if(k.length>1){u=A.a([],v)
for(t=0;t<k.length;++t){s=t===m.w
r=s?18:7
s=s?B.bi:B.d
q=new A.aP(4,4)
u.push(A.f8(l,l,B.f,l,B.a1,new A.z(s,l,l,new A.bx(q,q,q,q),E.Rz,l,B.j),B.K,l,7,l,B.ko,l,l,r))}w.push(A.cp(l,A.fL(A.H(u,B.i,B.aR,B.h,0,l,l),!0,l),l,l,0,0,10,l))}if(x){u=A.u(999)
s=A.ag(B.d,1.5)
w.push(A.cp(l,A.fL(A.w(l,A.d("\u0635\u0641\u062d\u0629 \u0627\u0644\u0645\u0644\u0641",l,l,l,l,A.ap(l,l,B.dV,l,l,l,l,l,l,l,l,10.5,l,l,B.n,l,l,!0,l,l,l,l,l,l,l,l),l,l),B.f,l,l,new A.z(B.dC,l,s,u,l,l,B.j),l,l,l,l,B.m_,l,l,l),!0,l),l,l,l,10,26,l))}u=B.p.N(0.45)
s=A.u(999)
r=k.length
if(r>1){q=m.w
p=x?" \xb7 \u0635\u0641\u062d\u0629 \u0627\u0644\u0645\u0644\u0641":""
p="\u0635\u0648\u0631\u0629 "+(q+1)+" \u0645\u0646 "+r+p+" \xb7 \u0627\u0636\u063a\u0637\u0647\u0627 \u0644\u062a\u0643\u0628\u0631"
r=p}else r="\u0627\u0636\u063a\u0637 \u0627\u0644\u0635\u0648\u0631\u0629 \u0644\u062a\u0643\u0628\u0631"
w.push(A.cp(10,A.fL(A.b6(A.w(l,A.d(r,l,l,l,l,E.Gl,l,l),B.f,l,l,new A.z(u,l,l,s,l,l,B.j),l,l,l,l,L.jp,l,l,l),l,l),!0,l),l,l,0,0,l,l))
o=A.cK(j,A.bv(B.a3,w,B.o,B.a8,l),B.W)
j=k.length
n=j<2?l:A.aE(A.og(B.o,new C.bDs(m,k),j,l,H.lX,l,B.b8,new C.bDt(),!1),62,l)
j=G.nQ(20)
v=A.a([],v)
if(d)v.push(A.a_(o,1,l))
else v.push(new A.m8(1.3333333333333333,o,l))
if(n!=null)v.push(n)
return A.w(l,A.G(v,B.i,l,B.e,B.B),B.f,l,l,j,l,l,l,l,B.ds,l,l,l)},
aet(){var x,w=this,v=null,u=w.a.c.d[w.gc0()].a1x(w.a.c),t=G.nQ(20),s=A.a([E.a2z],y.p)
for(x=0;x<u.length;++x)s.push(w.aIv(x,u[x]))
return A.w(v,A.G(s,B.F,v,B.e,B.h),B.f,v,v,t,v,v,v,v,F.qv,v,v,v)},
aIv(d,e){var x,w,v,u=null,t=A.d(e.a,u,u,u,u,F.t1,u,u)
if(this.e.n(0,d))x=this.aZa(d,e)
else{x=A.u(8)
w=A.ag(B.bi,1.3)
v=A.a([new A.aI(0,B.H,B.bi.N(0.14),F.DW,4)],y.V)
v=A.w(B.r,A.d(""+(d+1),u,u,u,u,E.ajO,u,u),B.f,u,u,new A.z(B.bT,u,w,x,v,u,B.j),u,44,new A.cn("c"+d,y.O),u,u,u,u,u)
x=v}return new A.L(B.eJ,A.G(A.a([t,B.iy,A.c6(B.bl,A.yO(B.bA,A.tt(x,F.AO,A.vy(),B.a1,B.a1,new C.bDk()),B.a1,B.el,u),B.I,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.bDl(this,d),u,u,u,u,u,u,!1,B.ad)],y.p),B.F,u,B.e,B.h),u)},
aZa(d,e){var x,w,v,u,t,s,r=null,q=F.d8.N(0.5),p=A.u(8),o=A.ag(B.bq.N(0.28),1.1),n=y.p,m=A.a([],n),l=e.e
if(l.length!==0){n=A.a([],n)
for(x=l.length,w=y.R,v=0;v<l.length;l.length===x||(0,A.S)(l),++v){u=l[v]
t=u.b
u=A.cG(r,r,D.xS,u.a+": ")
if(t==="\u0646\u0639\u0645")s=B.q1
else s=t==="\u0644\u0627"?B.bi:I.b6
n.push(A.nx(A.cG(A.a([u,A.cG(r,r,new A.P(!0,s,r,r,r,r,r,B.a4,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),t)],w),r,r,r),r,r,N.ajT,r,r))}m.push(A.dP(B.aW,n,B.bp,4,14,r))}else{if(e.d){n=A.aF("^[A-Za-z]",!0,!1,!1)
n=n.b.test(e.b)}else n=!1
l=e.b
if(n)m.push(new A.cr(B.ba,r,r,new C.Ik(l,15.5,I.b6,r),r))
else m.push(A.d(l,r,r,r,r,E.ajr,r,r))}n=e.c
if(n.length!==0)m.push(new A.L(B.en,A.d(n,r,r,r,r,E.ake,r,r),r))
return A.w(r,A.G(m,B.q,r,B.e,B.h),B.f,r,P.yU,new A.z(q,r,o,p,r,r,B.j),r,r,new A.cn("s"+d,y.O),r,I.qu,r,r,1/0)},
aV2(){var x,w=this,v=null,u=w.a.c.d[w.gc0()].a1x(w.a.c).length,t=w.e,s=t.a,r=w.gc0(),q=w.a.c.d.length,p=t.a,o=A.d("\u0643\u0634\u0641\u062a "+p+" \u0645\u0646 "+u,v,v,v,v,F.Gm,v,v),n=A.u(99)
p=u===0?0:p/u
x=y.p
p=A.H(A.a([o,B.R,A.a_(A.cK(n,A.rP(new C.bDw(),v,B.a1,B.ce,v,new A.b2(v,p,y.t),y.i),B.W),1,v)],x),B.i,B.e,B.h,0,v,v)
o=A.a_(C.cBp(Q.h3,"\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0643\u0644",!0,s===u?v:new C.bDx(w,u)),1,v)
s=A.a_(C.cBp(B.io,"\u0625\u062e\u0641\u0627\u0621 \u0627\u0644\u0643\u0644",!1,t.a===0?v:new C.bDy(w)),1,v)
t=r<q-1?new C.bDz(w):v
r=t==null?0.45:1
q=A.u(14)
n=A.u(14)
return A.G(A.a([p,B.Q,A.H(A.a([o,B.L,s,B.L,A.Cg(A.fB(A.aN(!1,q,!0,A.w(v,A.an(B.du,B.dB,v,21),B.f,v,v,new A.z(B.bT,v,v,n,v,v,B.j),v,46,v,v,v,v,v,48),v,!0,v,v,v,v,v,v,v,v,v,v,t,v,v,v,v,v,v,v),r),v,"\u0627\u0644\u0639\u064a\u0646\u0629 \u0627\u0644\u062a\u0627\u0644\u064a\u0629",v,v)],x),B.i,B.e,B.h,0,v,v)],x),B.F,v,B.e,B.B)},
aew(){var x=null
return A.w(x,A.dn(!0,A.G(A.a([C.cCw(!1,new C.bDu(this)),B.S,this.aV2()],y.p),B.F,x,B.e,B.B),!1,B.ab,!1),B.f,x,x,F.yV,x,x,x,x,F.qv,x,x,x)},
B(d){var x=this,w=null,v=x.a.c.d.length,u=x.gc0(),t=x.gc0(),s=x.a.c.d[x.gc0()].gqq().length,r=x.a.c.d[x.gc0()].CW.length===0?"":" \xb7 \u0635 "+B.c.aD(x.a.c.d[x.gc0()].CW,"\u060c ")+" \u0628\u0627\u0644\u0645\u0644\u0641",q=y.p,p=A.G(A.a([A.d("\u0639\u064a\u0646\u0629 "+(x.gc0()+1),1,B.M,w,w,w,w,w),A.d(C.cC5(s)+r,1,B.M,w,w,F.Gc,w,w)],q),B.q,w,B.e,B.h),o=A.ei(w,w,w,w,F.Cw,w,w,u>0?new C.bDB(x):w,w,w,w,"\u0627\u0644\u0639\u064a\u0646\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629",w),n=A.d(""+(x.gc0()+1)+"/"+v,w,w,w,w,F.t1,w,w)
return A.ci(A.iD(A.a([o,n,A.ei(w,w,w,w,F.Cy,w,w,t<v-1?new C.bDC(x):w,w,w,w,"\u0627\u0644\u0639\u064a\u0646\u0629 \u0627\u0644\u062a\u0627\u0644\u064a\u0629",w),B.bR],q),w,w,!0,w,w,1,w,w,w,!1,w,!1,w,w,w,w,!0,w,w,w,w,w,p,w,w,w,1,w,!0),F.lP,new A.e0(new C.bDD(x),w),w,w,w)}}
C.a4X.prototype={
P(){return new C.a4Z(A.nq(0,null,null),D.bRC,D.b8w)}}
C.a6E.prototype={
M(){return"_Stage."+this.b}}
C.a4Z.prototype={
gYP(){var x,w=this.d
if(w===$){x=this.a.c
w=this.d=new C.aZX(x,B.lv)}return w},
gT1(d){return B.c.dk(this.r,0,new C.bPq())},
l(){this.e.l()
this.ad()},
gaOY(){var x,w,v
try{w=$.c4()
w=w.b.V(0,"cacheBox".toLowerCase())?y.C.a(w.bl("cacheBox",!1,y.z)):null
x=w==null?null:w.cb(0,"ornamentalQuizHist")
if(!y.j.b(x))return E.w_
w=J.JA(x,y.f)
w=A.je(w,new C.bPa(),w.$ti.i("T.E"),y.k)
w=A.X(w,A.M(w).i("T.E"))
return w}catch(v){return E.w_}},
aOX(d){var x=d.b,w=d.a
return x===24?"\u2066"+C.ckC(w)+"/8\u2069":"\u2066"+w+"/"+x+"\u2069"},
aZv(){var x,w,v,u,t,s,r,q="cacheBox",p="ornamentalQuizHist"
try{v=y.S
x=[A.F(["d",Date.now(),"s",this.x,"t",this.gT1(0)],y.N,v)]
u=$.c4()
t=u.b
s=t.V(0,"cacheBox".toLowerCase())?y.C.a(u.bl(q,!1,y.z)):null
s=s==null?null:s.cb(0,p)
y.g.a(s)
if(s==null)s=B.ao
J.Sd(x,s)
w=x
x=t.V(0,"cacheBox".toLowerCase())?y.C.a(u.bl(q,!1,y.z)):null
if(x!=null){u=w
x.c6(A.F([p,A.dO(u,0,A.fw(20,"count",v),A.aa(u).c).dP(0)],y.z,x.$ti.c))}}catch(r){}},
aey(d){var x=this.e
if(x.f.length!==0)x.jl(0,B.bg,B.ce)},
aV1(d){this.p(new C.bPo(this))
this.aey(0)},
aUS(d,e){var x,w=this,v=w.r[w.w]
if(v.d[d]!=null)return
x=e===v.c[d].c
if(x)K.r5()
else A.Lf()
w.p(new C.bP6(w,v,d,e,x))},
aUX(){var x=this
if(x.w<x.r.length-1)x.p(new C.bPc(x))
else{x.aZv()
x.p(new C.bPd(x))}x.aey(0)},
B(d){var x,w,v,u,t,s,r=this,q=null
switch(r.f.a){case 0:x=r.gaOY()
w=G.nQ(20)
v=r.gYP()
u=y.R
t=A.nx(A.cG(A.a([E.ajk,A.cG(q,q,E.pe,A.f(Math.min(8,v.gJv().length))+" \u0639\u064a\u0646\u0627\u062a \u0639\u0634\u0648\u0627\u0626\u064a\u0629"),E.ajo,E.ajn,D.bCj],u),q,E.xW,q),q,q,q,q,q)
u=A.nx(A.cG(A.a([E.ajm,E.ajj,E.ajl,A.cG(q,q,E.pe,"\u0645\u0646 "+A.f(Math.min(8,v.gJv().length))),E.ajp],u),q,E.xW,q),q,q,q,q,q)
s=y.p
u=A.a([E.a2A,B.S,t,B.al,u,B.a6,D.bM3,B.bf,r.YB("\u0627\u0628\u062f\u0623 \u062c\u0648\u0644\u0629",Math.min(8,v.gJv().length)===0?q:r.gaex(r))],s)
if(x.length!==0){v=A.dO(x,0,A.fw(5,"count",y.S),A.aa(x).c)
B.c.t(u,A.a([B.S,A.d("\u0622\u062e\u0631 \u062c\u0648\u0644\u0627\u062a\u0643: "+new A.ac(v,r.gaOW(),v.$ti.i("ac<as.E,e>")).aD(0,"  \xb7  "),q,q,q,q,E.ajB,q,B.N)],s))}w=A.w(q,A.G(u,B.q,q,B.e,B.h),B.f,q,q,w,q,q,q,q,B.ah,q,q,q)
break
case 1:w=r.aZj()
break
case 2:w=r.aI7()
break
default:w=q}return A.ej(A.b6(new A.cX(B.ln,w,q),q,q),r.e,F.B6,q,!1,B.U)},
YB(d,e){var x=null,w=e==null?0.45:1,v=A.u(14),u=A.u(14)
return A.fB(A.aN(!1,v,!0,A.w(B.r,A.d(d,x,x,x,x,E.ajA,x,x),B.f,x,x,new A.z(x,x,x,u,x,E.kv,B.j),x,x,x,x,F.qq,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,e,x,x,x,x,x,x,x),w)},
aZj(){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.r[p.w],m=n.a,l=p.a.c.cr(m.b),k=p.w,j=A.d("\u0639\u064a\u0646\u0629 "+(k+1)+" \u0645\u0646 "+p.r.length,o,o,o,o,E.ajH,o,o),i=A.u(99),h=n.gxL()?1:0,g=y.p
h=A.H(A.a([j,B.R,A.a_(A.cK(i,A.rP(new C.bPk(),o,B.a1,B.ce,o,new A.b2(o,(k+h)/p.r.length,y.t),y.i),B.W),1,o),B.R,C.c4l(C.ckC(p.x)+" / "+p.r.length,B.bT,B.dB)],g),B.i,B.e,B.h,0,o,o)
k=G.nQ(20)
i=n.b
j=p.c
j.toString
i=A.c6(o,A.w(o,A.bv(B.a3,A.a([new A.lC(C.a9o(i,C.cD4(j),B.cY,"\u0639\u064a\u0646\u0629"),new A.cn(i,y.O)),A.cp(8,A.fL(A.b6(A.w(o,E.akh,B.f,o,o,new A.z(B.p.N(0.45),o,o,A.u(999),o,o,B.j),o,o,o,o,L.jp,o,o,o),o,o),!0,o),o,o,0,0,o,o)],g),B.o,B.e4,o),B.f,F.dU,o,o,o,240,o,o,o,o,o,o),B.I,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new C.bPl(p,n),o,o,o,o,o,o,!1,B.ad)
j=A.a([],g)
for(x=n.c,w=0;w<x.length;++w)j.push(p.aV_(n,w))
if(n.gxL()){x=A.u(14)
v=A.ag(B.ec,1)
u=A.H(A.a([A.a_(A.dP(B.aW,A.a([A.d(m.c,o,o,o,o,E.t2,o,o),E.akl,new C.Ik(m.d,13,F.aV,o)],g),B.hO,0,6,o),1,o),B.L,p.agh(n)],g),B.i,B.e,B.h,0,o,o)
t=A.a([],y.s)
s=m.cx
if(s.length!==0)t.push(s)
s=m.w
if(s.length!==0)t.push(s)
s=m.x
r=m.y
q=m.z
if(C.ckA(s,r,q).length!==0)t.push(C.ckA(s,r,q))
if(l!=null)t.push(l.b)
j.push(A.w(o,A.G(A.a([u,B.al,A.d(B.c.aD(t," \xb7 "),o,o,o,o,E.ak6,o,o)],g),B.q,o,B.e,B.h),B.f,o,o,new A.z(B.bT,o,v,x,o,o,B.j),o,o,o,B.f5,B.cr,o,o,o))}x=p.w===p.r.length-1?"\u0634\u0648\u0641 \u0627\u0644\u0646\u062a\u064a\u062c\u0629":"\u0627\u0644\u0639\u064a\u0646\u0629 \u0627\u0644\u062a\u0627\u0644\u064a\u0629 \u2190"
j.push(p.YB(x,n.gxL()?p.gaUW():o))
return A.G(A.a([h,B.S,A.w(o,A.G(A.a([i,new A.L(B.bo,A.G(j,B.F,o,B.e,B.h),o)],g),B.F,o,B.e,B.h),B.W,o,o,k,o,o,o,o,o,o,o,o)],g),B.F,o,B.e,B.h)},
agh(d){var x=C.ckC(d.gBP())+" / 1"
if(d.gBP()===d.c.length)return C.c4l(x,F.d8,B.bq)
if(d.gBP()===0)return C.c4l(x,B.bT,B.bi)
return C.c4l(x,B.dC,B.dV)},
aV_(d,e){var x,w,v,u=null,t=d.c[e],s=d.d[e],r=A.a([A.d(""+(e+1)+". "+t.b,u,u,u,u,E.ajN,u,u),B.a2],y.p)
for(x=t.d,w=x.length,v=0;v<x.length;x.length===w||(0,A.S)(x),++v)r.push(new A.L(B.eI,this.aUZ(e,t,x[v],s),u))
return new A.L(B.id,A.G(r,B.F,u,B.e,B.h),u)},
aUZ(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=g!=null,k=f===e.c,j=f===g
if(l&&k){x=B.bq
w=F.d8
v=B.q1
u=B.cv}else if(l&&j){x=B.bi
w=B.bT
v=B.dB
u=B.C9}else{if(l){x=F.cR
v=F.d9}else{x=B.ec
v=I.b6}u=m
w=B.d}if(e.f){t=A.aF("^[A-Za-z]",!0,!1,!1)
s=t.b.test(f)}else s=!1
t=A.u(12)
r=A.u(12)
q=l?m:new C.bPg(this,d,f)
p=A.u(12)
o=A.ag(x,1.5)
n=A.a([A.a_(s?new A.cr(B.ba,m,m,new C.Ik(f,14,v,m),m):A.d(f,m,m,m,m,A.ap(m,m,v,m,m,m,m,m,m,m,m,14,m,m,B.v,m,1.4,!0,m,m,m,m,m,m,m,m),m,m),1,m)],y.p)
if(u!=null)n.push(A.an(u,x,m,20))
return A.bN(!1,B.K,!0,t,A.aN(!1,r,!0,A.w(m,A.H(n,B.i,B.e,B.h,0,m,m),B.f,m,E.I7,new A.z(m,m,o,p,m,m,B.j),m,m,m,m,B.hB,m,m,m),m,!0,m,m,m,m,m,m,m,m,m,m,q,m,m,m,m,m,m,m),B.f,w,0,m,m,m,m,m,B.aj)},
aI7(){var x,w,v,u,t,s,r=this,q=null,p=r.gT1(0)===0?0:B.k.S(r.x/r.gT1(0)*100),o=p>=85
if(o)x="\u0645\u0645\u062a\u0627\u0632\u060c \u062c\u0627\u0647\u0632 \u0644\u0644\u0639\u0645\u0644\u064a"
else x=p>=60?"\u0645\u0646\u064a\u062d\u060c \u0631\u0627\u062c\u0639 \u0627\u0644\u0644\u064a \u063a\u0644\u0637\u062a \u0641\u064a\u0647\u0645 \u0648\u0639\u064a\u062f":"\u0628\u062f\u0647\u0627 \u0645\u0631\u0627\u062c\u0639\u0629\u060c \u0627\u0631\u062c\u0639 \u0644\u0648\u0636\u0639 \u0627\u0644\u062a\u0639\u0644\u0651\u0645 \u0648\u062c\u0631\u0651\u0628 \u0643\u0645\u0627\u0646 \u0645\u0631\u0629"
w=G.nQ(20)
if(o)o="\ud83c\udfc6"
else o=p>=60?"\ud83c\udf1f":"\ud83d\udcaa"
o=A.a([A.b6(A.rP(new C.bP8(),A.d(o,q,q,q,q,E.ajX,q,q),B.lq,B.hx,q,new A.b2(0.3,1,y.t),y.i),q,q),A.b6(A.nx(A.cG(A.a([A.cG(q,q,E.ak8,C.ckC(r.x)),A.cG(q,q,E.akc," / "+r.r.length)],y.R),q,q,q),q,q,q,q,B.av),q,q),A.b6(A.d(""+r.x+" \u0645\u0646 "+r.gT1(0)+" \u0633\u0624\u0627\u0644 \u0635\u062d",q,q,q,q,E.aka,q,q),q,q),B.a6,A.b6(A.d(x,q,q,q,q,E.ak4,B.X,q),q,q),B.bf,E.akk,B.a2],y.p)
for(v=0;u=r.r,v<u.length;++v)o.push(r.aZb(v,u[v]))
o.push(B.a2)
o.push(r.YB("\ud83d\udd01 \u062c\u0648\u0644\u0629 \u062c\u062f\u064a\u062f\u0629 ("+A.f(Math.min(8,r.gYP().gJv().length))+" \u0639\u064a\u0646\u0627\u062a \u062a\u0627\u0646\u064a\u0629)",r.gaex(r)))
o.push(B.Q)
u=r.a.d
t=A.u(14)
s=A.u(14)
o.push(A.aN(!1,t,!0,A.w(B.r,A.d("\ud83d\udc41 \u0627\u0631\u062c\u0639 \u0644\u0644\u062a\u0639\u0644\u0651\u0645",q,q,q,q,E.ajF,q,q),B.f,q,q,new A.z(B.bT,q,q,s,q,q,B.j),q,q,q,q,F.qq,q,q,q),q,!0,q,q,q,q,q,q,q,q,q,q,u,q,q,q,q,q,q,q))
return A.w(q,A.G(o,B.F,q,B.e,B.h),B.f,q,q,w,q,q,q,q,B.ah,q,q,q)},
aZb(d,e){var x,w,v,u,t,s=null,r=e.a,q=A.u(14),p=A.ag(F.cR,1),o=A.c6(s,A.cK(A.u(10),A.aE(C.a9o(e.b,200,B.bJ,s),64,64),B.W),B.I,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.bPi(this,e),s,s,s,s,s,s,!1,B.ad),n=y.p,m=A.a([A.H(A.a([A.a_(A.d(""+(d+1)+". "+r.c,s,s,s,s,E.t2,s,s),1,s),B.ar,this.agh(e)],n),B.i,B.e,B.h,0,s,s),new C.Ik(r.d,12,F.aV,s)],n)
for(x=e.c,w=e.d,v=0;v<x.length;++v){u=w[v]
t=x[v].c
if(u!==t)m.push(new A.L(I.lW,A.G(A.a([A.d("\u2717 "+(u==null?"":u),s,s,s,s,E.ajz,s,s),A.d("\u2713 "+t,s,s,s,s,F.Gd,s,s)],n),B.q,s,B.e,B.h),s))}return A.w(s,A.H(A.a([o,B.R,A.a_(A.G(m,B.q,s,B.e,B.h),1,s)],n),B.q,B.e,B.h,0,s,s),B.f,s,s,new A.z(B.d,s,p,q,s,s,B.j),s,s,s,B.cb,B.ds,s,s,s)}}
var z=a.updateTypes(["~()","V(kE)","x(x,kE)","x(kE,kE)","ro(e)","wX(kE)","~(V)","aq<~>(x)","bH(ro)","e(+(x,x))","x(x,wX)","e(ad?)","x(ad?)","Mj(ai<@,@>)","kE(ai<@,@>)"])
C.c4M.prototype={
$1(d){return d.length!==0},
$S:6}
C.c3s.prototype={
$1(d){return d>0},
$S:39}
C.aZW.prototype={
$1(d){return d.length!==0},
$S:6}
C.aZV.prototype={
$2(d,e){return d+e.gqq().length},
$S:z+2}
C.aZT.prototype={
$1(d){return d.c.length!==0||d.d.length!==0},
$S:z+1}
C.aZU.prototype={
$2(d,e){return B.m.aR(d.a,e.a)},
$S:z+3}
C.b__.prototype={
$1(d){return C.cSw(B.b1.kh(0,d,null))},
$S:z+4}
C.b_0.prototype={
$1(d){$.coD=null
throw A.m(d)},
$S:394}
C.ckB.prototype={
$1(d){return d!=="\u0646\u0639\u0645"&&d!=="\u0644\u0627"},
$S:6}
C.aZZ.prototype={
$1(d){return d.db.length!==0},
$S:z+1}
C.aZY.prototype={
$1(d){var x,w,v,u,t,s,r,q=this.a,p=d.db,o=q.b
p=p[o.kr(p.length)]
x=A.a([],y.M)
w=A.aU(y.N)
v=o.vm()<0.5?"lat":"ar"
u=v==="lat"?"ar":"lat"
t=q.Sw(d,v)
if(t==null)t=q.Sw(d,u)
if(t!=null){x.push(t)
w.F(0,t.a)}o=A.a([],y.s)
if(!w.n(0,u))o.push(u)
B.c.t(o,D.b7L)
s=q.Sw(d,"use")
if(s==null)s=q.aaX(d,o,w)
if(s!=null){x.push(s)
w.F(0,s.a)}r=q.aaX(d,o,w)
if(r!=null)x.push(r)
return new C.wX(d,p,x,A.br(x.length,null,!1,y.T))},
$S:z+5}
C.b_1.prototype={
$1(d){return d!=null},
$S:403}
C.c3b.prototype={
$3(d,e,f){return D.aMN},
$S:406}
C.c46.prototype={
$0(){return this.a.$1(!1)},
$S:0}
C.c47.prototype={
$0(){return this.a.$1(!0)},
$S:0}
C.c56.prototype={
$1(d){var x=null
return A.c6(x,A.bv(B.a3,A.a([A.b6(A.wE(B.ab,C.a9o(this.a,x,B.cY,x),x,5,0.8,x),x,x),A.l4(x,G.cw9(E.Qc,new C.c52(d),A.At(x,B.ft,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x),"\u0633\u0643\u0651\u0631"),x,16,24,x)],y.p),B.o,B.a8,x),B.I,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.c53(d),x,x,x,x,x,x,!1,B.ad)},
$S:404}
C.c53.prototype={
$0(){return A.a3(this.a,!1).cF()},
$S:0}
C.c52.prototype={
$0(){return A.a3(this.a,!1).cF()},
$S:0}
C.bDe.prototype={
$0(){return this.a.f=null},
$S:0}
C.bDf.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new C.bDd(x,d))},
$S:z+8}
C.bDd.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.bDg.prototype={
$1(d){var x=this.a
if(x.c!=null)x.p(new C.bDc(x,d))},
$S:60}
C.bDc.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.bDi.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bDh.prototype={
$1(d){return A.bK(new A.jp(G.c6H(),new C.X7(this.a,this.b,null),null),B.N)},
$S:12}
C.bDj.prototype={
$0(){return this.a.Yo(!1)},
$S:0}
C.bDb.prototype={
$0(){var x=this.a.c
x.toString
return A.a3(x,!1).f2()},
$S:0}
C.buI.prototype={
$2(d,e){return this.a.aUT(this.b[e],e,this.c)},
$S:42}
C.buG.prototype={
$0(){return this.a.d.$1(this.b)},
$S:0}
C.bDm.prototype={
$0(){var x=this.a
x.d=this.b
x.w=0
x.e.Y(0)},
$S:0}
C.bDA.prototype={
$0(){var x=this.a.e,w=this.b
return x.n(0,w)?x.L(0,w):x.F(0,w)},
$S:0}
C.bDr.prototype={
$1(d){var x=this.a
return x.p(new C.bDo(x,d))},
$S:11}
C.bDo.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.bDq.prototype={
$2(d,e){var x=null,w=this.b,v=w[e],u=C.cD4(d),t=this.a
return A.c6(x,A.w(x,C.a9o(v,u,B.cY,t.a.c.d[t.gc0()].Rv(w[e])?"\u0639\u064a\u0646\u0629 "+(t.gc0()+1)+" \u2014 \u0635\u0641\u062d\u0629 \u0627\u0644\u0645\u0644\u0641":"\u0639\u064a\u0646\u0629 "+(t.gc0()+1)+" \u2014 \u0635\u0648\u0631\u0629 "+(e+1)),B.f,F.dU,x,x,x,x,x,x,x,x,x,x),B.I,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.bDp(d,w,e),x,x,x,x,x,x,!1,B.ad)},
$S:127}
C.bDp.prototype={
$0(){return C.cr_(this.a,this.b[this.c])},
$S:0}
C.bDt.prototype={
$2(d,e){return B.L},
$S:50}
C.bDs.prototype={
$2(d,e){var x=null,w=this.a,v=A.u(10),u=A.ag(e===w.w?B.bi:F.cR,2),t=this.b,s=t[e],r=""+(e+1)
s=A.a([C.a9o(s,160,B.bJ,w.a.c.d[w.gc0()].Rv(t[e])?"\u0645\u0635\u063a\u0651\u0631\u0629 "+r+" \u2014 \u0635\u0641\u062d\u0629 \u0627\u0644\u0645\u0644\u0641":"\u0645\u0635\u063a\u0651\u0631\u0629 "+r)],y.p)
if(w.a.c.d[w.gc0()].Rv(t[e]))s.push(A.cp(0,A.w(x,D.bK1,B.f,B.dV.N(0.85),x,x,x,x,x,x,D.aPu,x,x,x),x,x,0,0,x,x))
return A.c6(x,A.f8(x,A.bv(B.a3,s,B.o,B.e4,x),B.W,x,B.a1,new A.z(x,x,u,v,x,x,B.j),B.K,x,x,x,x,x,x,64),B.I,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.bDn(w,e),x,x,x,x,x,x,!1,B.ad)},
$S:127}
C.bDn.prototype={
$0(){return this.a.f.a_G(this.b,B.bg,B.kk)},
$S:0}
C.bDl.prototype={
$0(){return this.a.b1M(this.b)},
$S:0}
C.bDk.prototype={
$2(d,e){return new A.d0(e,!1,A.jk(B.r,d,null,A.bJ(B.hv,e,null)),null)},
$S:160}
C.bDw.prototype={
$3(d,e,f){return A.of(B.ec,null,null,6,e,E.tj)},
$S:120}
C.bDx.prototype={
$0(){K.r5()
var x=this.a
x.p(new C.bDv(x,this.b))},
$S:0}
C.bDv.prototype={
$0(){var x,w=this.b,v=J.h7(w,y.S)
for(x=0;x<w;++x)v[x]=x
return this.a.e.t(0,v)},
$S:0}
C.bDy.prototype={
$0(){var x,w
K.r5()
x=this.a
w=x.e
x.p(w.gHq(w))},
$S:0}
C.bDz.prototype={
$0(){var x=this.a
return x.Yn(x.gc0()+1)},
$S:0}
C.bDu.prototype={
$1(d){var x
if(d){x=this.a.c
x.toString
A.a3(x,!1).ab("quiz")}},
$S:16}
C.bDB.prototype={
$0(){var x=this.a
return x.Yn(x.gc0()-1)},
$S:0}
C.bDC.prototype={
$0(){var x=this.a
return x.Yn(x.gc0()+1)},
$S:0}
C.bDD.prototype={
$2(d,e){var x,w,v=null
if(e.b>=820){x=this.a
w=y.p
return A.H(A.a([A.a_(new A.L(B.v8,x.acN(!0),v),1,v),A.aE(new A.L(F.AZ,A.G(A.a([A.a_(A.ej(x.aet(),x.r,B.cb,v,!1,B.U),1,v),A.cK(A.u(22),x.aew(),B.W)],w),B.i,v,B.e,B.h),v),v,380)],w),B.F,B.e,B.h,0,v,v)}x=this.a
w=y.p
return A.G(A.a([A.a_(A.dT(A.a([x.acN(!1),B.S,x.aet()],w),B.o,x.r,v,E.NY,v,v,B.U,!1),1,v),x.aew()],w),B.i,v,B.e,B.h)},
$S:171}
C.bPq.prototype={
$2(d,e){return d+e.c.length},
$S:z+10}
C.bPa.prototype={
$1(d){var x=J.t(d)
return new A.Z(B.k.bq(A.dk(x.h(d,"s"))),B.k.bq(A.dk(x.h(d,"t"))))},
$S:405}
C.bPo.prototype={
$0(){var x=this.a
x.r=x.gYP().a3_()
x.x=x.w=0
x.f=D.bRE},
$S:0}
C.bP6.prototype={
$0(){var x=this
x.b.d[x.c]=x.d
if(x.e)++x.a.x},
$S:0}
C.bPc.prototype={
$0(){return this.a.w++},
$S:0}
C.bPd.prototype={
$0(){return this.a.f=D.bRG},
$S:0}
C.bPk.prototype={
$3(d,e,f){return A.of(B.ec,null,null,6,e,E.tj)},
$S:120}
C.bPl.prototype={
$0(){var x=this.a.c
x.toString
return C.cr_(x,this.b.b)},
$S:0}
C.bPg.prototype={
$0(){return this.a.aUS(this.b,this.c)},
$S:0}
C.bP8.prototype={
$3(d,e,f){return A.v2(B.r,f,e,null,null,!0)},
$S:169}
C.bPi.prototype={
$0(){var x=this.a.c
x.toString
return C.cr_(x,this.b.b)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u,u=a._instance_1i,t=a._instance_0i
x(C,"d7y","d2C",11)
x(C,"d7x","c3a",12)
x(C,"d7v","cSx",13)
x(C,"d7w","cSy",14)
var s
w(s=C.a4h.prototype,"gaUV","aev",0)
v(s,"gaV0","Yo",6)
u(s,"gaUY","Nv",7)
v(s=C.a4Z.prototype,"gaOW","aOX",9)
t(s,"gaex","aV1",0)
w(s,"gaUW","aUX",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.fh,[C.c4M,C.c3s,C.aZW,C.aZT,C.b__,C.b_0,C.ckB,C.aZZ,C.aZY,C.b_1,C.c3b,C.c56,C.bDf,C.bDg,C.bDh,C.bDr,C.bDw,C.bDu,C.bPa,C.bPk,C.bP8])
x(A.ad,[C.Mj,C.kE,C.pL,C.ro,C.agR,C.aZX,C.wX])
x(A.hk,[C.aZV,C.aZU,C.buI,C.bDq,C.bDt,C.bDs,C.bDk,C.bDD,C.bPq])
x(A.a4,[C.Ik,C.arW])
x(A.h2,[C.c46,C.c47,C.c53,C.c52,C.bDe,C.bDd,C.bDc,C.bDi,C.bDj,C.bDb,C.buG,C.bDm,C.bDA,C.bDo,C.bDp,C.bDn,C.bDl,C.bDx,C.bDv,C.bDy,C.bDz,C.bDB,C.bDC,C.bPo,C.bP6,C.bPc,C.bPd,C.bPl,C.bPg,C.bPi])
x(A.a1,[C.wY,C.X7,C.a4X])
x(A.a9,[C.a4h,C.aus,C.a4Z])
w(C.a6E,A.jr)})()
A.hg(b.typeUniverse,JSON.parse('{"X7":{"a1":[],"i":[]},"a4X":{"a1":[],"i":[]},"Ik":{"a4":[],"i":[]},"wY":{"a1":[],"i":[]},"a4h":{"a9":["wY"]},"arW":{"a4":[],"i":[]},"aus":{"a9":["X7"]},"a4Z":{"a9":["a4X"]}}'))
var y=(function rtii(){var x=A.af
return{C:x("ip<@>"),V:x("J<aI>"),R:x("J<k3>"),A:x("J<pL>"),M:x("J<agR>"),L:x("J<+(e,e)>"),s:x("J<e>"),p:x("J<i>"),j:x("I<@>"),f:x("ai<@,@>"),w:x("hS"),P:x("bH"),J:x("ro"),n:x("Mj"),q:x("kE"),B:x("os"),W:x("+(e,e)"),k:x("+(x,x)"),N:x("e"),t:x("b2<Y>"),O:x("cn<e>"),i:x("Y"),z:x("@"),S:x("x"),g:x("I<@>?"),T:x("e?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aFt=new A.fT(null,null,null,null,null,B.bi,null,null,null,null)
D.arG=new A.en(B.r,null,null,D.aFt,null)
D.xS=new A.P(!0,F.aV,null,null,null,null,null,B.v,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bKs=new A.aD("\u0644\u0633\u0627 \u0645\u0627 \u0641\u064a \u0639\u064a\u0646\u0627\u062a \u0628\u0627\u0644\u0645\u0644\u0641.",null,D.xS,null,null,null,null,null,null,null)
D.arP=new A.en(B.r,null,null,D.bKs,null)
D.aMN=new A.j9(F.dU,M.IK,null)
D.aUU=new A.aw(61819,"MaterialIcons",null,!1)
D.aZx=new A.ak(D.aUU,40,F.d9,null,null)
D.arM=new A.en(B.r,null,null,D.aZx,null)
D.aMO=new A.j9(F.dU,D.arM,null)
D.aPu=new A.O(0,1,0,1)
D.Rn=x(["\u0642\u0635","\u0642\u0637\u0641","\u062c\u0627\u0641\u0629"],y.s)
D.b6w=x(["\u0633\u064a\u0627\u062c \u0634\u0627\u0626\u0643","\u0633\u064a\u0627\u062c","\u062a\u0632\u064a\u064a\u0646 \u0648\u0642\u0637\u0641 \u062a\u062c\u0627\u0631\u064a","\u062a\u0632\u064a\u064a\u0646 \u0641\u0642\u0637"],y.s)
D.CT=x(["\u0646\u0639\u0645","\u0644\u0627"],y.s)
D.b7L=x(["cut","prop","group","climb"],y.s)
D.b8w=x([],A.af("J<wX>"))
D.bif={ar:0,lat:1,use:2,cut:3,prop:4,climb:5,group:6}
D.bg1=new A.b_(D.bif,["\u0634\u0648 \u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0639\u0631\u0628\u064a \u0644\u0647\u0627\u0644\u0639\u064a\u0646\u0629\u061f","\u0634\u0648 \u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0639\u0644\u0645\u064a \u0644\u0647\u0627\u0644\u0639\u064a\u0646\u0629\u061f","\u0634\u0648 \u0627\u0633\u062a\u0639\u0645\u0627\u0644\u0647\u0627\u061f","\u062d\u0633\u0628 \u0627\u0644\u062c\u062f\u0648\u0644\u060c \u0647\u0627\u0644\u0646\u0628\u0627\u062a \u0628\u064a\u0646\u0641\u0639 \u0644\u0640\u2026","\u0634\u0648 \u0637\u0631\u064a\u0642\u0629 \u0625\u0643\u062b\u0627\u0631\u0647\u0627 \u062d\u0633\u0628 \u0627\u0644\u062c\u062f\u0648\u0644\u061f","\u0643\u064a\u0641 \u0628\u062a\u062a\u0633\u0644\u0651\u0642\u061f","\u0644\u0623\u064a \u0645\u062c\u0645\u0648\u0639\u0629 \u0628\u062a\u0646\u062a\u0645\u064a\u061f"],A.af("b_<e,e>"))
D.bKu=new A.aD("\u0643\u0644 \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062a \u0645\u0646 \u062c\u062f\u0648\u0644 \xab\u062f\u0644\u064a\u0644 \u0639\u064a\u0646\u0627\u062a \u0646\u0628\u0627\u062a\u0627\u062a \u0627\u0644\u0632\u064a\u0646\u0629\xbb \u0648\u0635\u0641\u062d\u0627\u062a \u0627\u0644\u0635\u0648\u0631 \u0628\u0627\u0644\u0645\u0644\u0641. \u0644\u0645\u0627 \u0627\u0644\u0627\u0633\u0645 \u0645\u0643\u062a\u0648\u0628 \u0639\u0635\u0641\u062d\u0629 \u0627\u0644\u0635\u0648\u0631\u0629 \u063a\u064a\u0631 \u0627\u0644\u062c\u062f\u0648\u0644\u060c \u0645\u0630\u0643\u0648\u0631 \u062a\u062d\u062a\u0648.",null,E.ajG,B.X,null,null,null,null,null,null)
D.bkp=new A.L(E.OJ,D.bKu,null)
D.bwJ=new A.eO(D.bkp,null)
D.bCj=new A.ik(": \u0627\u0644\u0627\u0633\u0645\u060c \u0648\u0627\u0644\u0627\u0633\u062a\u0639\u0645\u0627\u0644\u060c \u0648\u0633\u0624\u0627\u0644 \u0645\u0646 \u0627\u0644\u062c\u062f\u0648\u0644 (\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u062a\u0627\u0646\u064a\u060c \u0642\u0635/\u0642\u0637\u0641/\u062c\u0627\u0641\u0629\u060c \u0627\u0644\u0625\u0643\u062b\u0627\u0631\u060c \u0627\u0644\u0645\u062c\u0645\u0648\u0639\u0629\u060c \u0623\u0648 \u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062a\u0633\u0644\u0642).",null,B.cp,null,null)
D.bEf=new A.P(!0,B.dB,null,null,null,null,null,B.n,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bJm=new A.aD("\u062c\u0631\u0651\u0628 \u0645\u0631\u0629 \u062a\u0627\u0646\u064a\u0629",null,D.bEf,null,null,null,null,null,null,null)
D.bJy=new A.aD("\ud83c\udf38 \u0646\u0628\u0627\u062a\u0627\u062a \u0627\u0644\u0632\u064a\u0646\u0629",null,null,null,null,null,null,null,null,null)
D.bDW=new A.P(!0,B.d,null,null,null,null,9,B.n,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bK1=new A.aD("\u0635\u0641\u062d\u0629",null,D.bDW,B.X,null,null,null,null,null,null)
D.bKJ=new A.aD("\u0645\u0627 \u0641\u064a \u0635\u0648\u0631\u0629 \u0644\u0647\u0627\u0644\u0639\u064a\u0646\u0629 \u0628\u0627\u0644\u0645\u0644\u0641",null,D.xS,null,null,null,null,null,null,null)
D.bCP=new A.P(!0,null,null,null,null,null,15,B.v,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bKM=new A.aD("\u0645\u0627 \u0642\u062f\u0631\u0646\u0627 \u0646\u062d\u0645\u0651\u0644 \u0627\u0644\u0639\u064a\u0646\u0627\u062a.",null,D.bCP,null,null,null,null,null,null,null)
D.bKO=new A.aD("\u0631\u062c\u0648\u0639",null,D.xS,null,null,null,null,null,null,null)
D.bM3=new A.aD("\u0635\u0648\u0631 \u0627\u0644\u0627\u062e\u062a\u0628\u0627\u0631 \u0628\u0644\u0627 \u0623\u0633\u0645\u0627\u0621 \u0645\u0643\u062a\u0648\u0628\u0629 (\u0645\u0648 \u0635\u0641\u062d\u0627\u062a \u0627\u0644\u0645\u0644\u0641).",null,E.ajJ,null,null,null,null,null,null,null)
D.bMd=new A.aD("\u0643\u0644 \u0639\u064a\u0646\u0627\u062a \u0627\u0644\u0645\u0644\u0641 \u0628\u0645\u0639\u0644\u0648\u0645\u0627\u062a\u0647\u0627 \u0645\u062e\u0641\u064a\u0629",null,F.Gn,null,null,null,null,null,null,null)
D.bRC=new C.a6E(0,"start")
D.bRE=new C.a6E(1,"run")
D.bRG=new C.a6E(2,"end")})();(function staticFields(){$.coD=null})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dk0","cLw",()=>{var w,v,u,t,s,r=A.a([],y.s)
for(w=0;w<2;++w){v=D.CT[w]
for(u=0;u<2;++u){t=D.CT[u]
for(s=0;s<2;++s)r.push(C.ckA(v,t,D.CT[s]))}}return r})})()};
(a=>{a["TXFjX+runms/FccSMx0yThNHv4Y="]=a.current})($__dart_deferred_initializers__);