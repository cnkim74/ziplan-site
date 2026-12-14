__bsigFill({"taktsang":function(K){
// 출처: 위키백과 영문 「Paro Taktsang」(해발 3,120 m, 파로 계곡 위 약 900 m, 파로 북쪽 10 km 거의 수직 화강암 절벽, 1692 제4대 드룩 데시 텐진 랍계 건립, 주요 사원 4곳 + 승방, 돌계단·나무다리, 건물마다 계곡 쪽 발코니, 1998.4.19 화재·2005 복원, 길에 약 60 m 폭포와 다리) · 루빈 미술관 Project Himalayan Art 「Taktsang Monastery」(절벽 한 면에 이어 붙은 여러 성소, 본당 구루 쳉계 라캉, 불규칙한 지붕선과 금빛 탑)
// 추정: 건물 하나하나의 크기·층수·위치·바닥 높이(배치도 미확인 — 맞은편 전망대 사진 기억에 따른 개념 배치), 지붕 형식(낮은 박공·떠 있는 부탄식 지붕)과 색, 금빛 지붕 위치, 절벽 위아래 높이(모형에선 위 약 260 m·아래 약 240 m만), 폭포 위치·높이, 맞은편 능선 거리
        const T=K.T;
    const roofHF=(cx,ye,cz,E,D,H,o)=>{ o=o||{}; const dt=o.dt||0, so=o.sori||0, thk=o.thk||.3, sw=!!o.swap, mt=o.mat, um=o.under||mt; const EE=sw?D:E, DD=sw?E:D; const R=Math.max(0,EE-DD*(1-dt));
      const g=t=>1-Math.pow(1-Math.min(1,Math.max(0,t)),1.7); const y0=ye+H*(1-g(dt));
      const yf=(a,b)=>{ const aa=Math.abs(a)/(EE/2), bb=Math.abs(b)/(DD/2); const ta=Math.abs(a)>R/2?(Math.abs(a)-R/2)/(DD/2)+dt:0; return ye+H*(1-g(Math.max(bb,ta)))+so*Math.pow(aa,3)*Math.pow(bb,3); };
      const P=(a,b,y)=>sw?[cx+b,y,cz+a,b/2,a/2]:[cx+a,y,cz+b,a/2,b/2];
      const sheet=(a0,a1,m,dy,n)=>K.surf((u,v)=>{ const a=a0+(a1-a0)*u, b=-DD/2+DD*v; return P(a,b,yf(a,b)+dy); },n,o.nv||12,m);
      const segs=(dt>0&&dt<1)?[[-EE/2,-R/2,8],[-R/2,R/2,20],[R/2,EE/2,8]]:[[-EE/2,EE/2,o.nu||32]];
      for(const [a0,a1,n] of segs){ sheet(a0,a1,mt,0,n); sheet(a0,a1,um,-thk,n); }
      K.surf((u,v)=>{ const s=u*4, k=Math.floor(s), f=s-k; let a,b; if(k===0){a=-EE/2+EE*f;b=-DD/2;} else if(k===1){a=EE/2;b=-DD/2+DD*f;} else if(k===2){a=EE/2-EE*f;b=DD/2;} else {a=-EE/2;b=DD/2-DD*f;} const y=yf(a,b); return P(a,b,y-thk+thk*v); },64,1,um);
      if(dt>0){ for(const s of [-1,1]){ const a=s*R/2; K.surf((u,v)=>{ const b=-dt*DD/2+dt*DD*u; const yt=yf(a-s*.02,b), yb=y0-thk; return P(a-s*.05,b,yb+(yt-yb)*v); },12,1,o.gmat||um); } }
      if(R>.6&&o.ridge!==false) K.b(cx,ye+H-.15,cz,sw?(o.rw||.8):R+.5,o.rh||.5,sw?R+.5:(o.rw||.8),o.rmat||K.col(0x2b2a28)); return yf; };
    const put=(m,cast)=>{ m.castShadow=cast!==false; m.receiveShadow=true; (K.cur||K.layer(0)).add(m); return m; };
    // 인스턴스: geo(밑면 y=0 기준) 를 items=[[x,y,z,ry,sx,sy,sz]] 자리에 복제 — 기둥·판문·공포처럼 같은 부재 반복
    const inst=(geo,mat,items,cast)=>{ const m=new T.InstancedMesh(geo,mat,items.length); const M4=new T.Matrix4(),Q=new T.Quaternion(),S=new T.Vector3(),V=new T.Vector3(),E=new T.Euler(); items.forEach((it,i)=>{ V.set(it[0],it[1],it[2]); E.set(0,it[3]||0,0); Q.setFromEuler(E); S.set(it[4]||1,it[5]||1,it[6]||1); M4.compose(V,Q,S); m.setMatrixAt(i,M4); }); m.instanceMatrix.needsUpdate=true; return put(m,cast); };
    // 병합: 박스 지오메트리 여러 개를 메시 하나로 (박석 줄눈·난간살처럼 작은 조각 수백 개)
    const bx=(x,y,z,w,h,d,ry)=>{ const g=new T.BoxGeometry(w,h,d); if(ry) g.rotateY(ry); g.translate(x,y+h/2,z); return g; };
    const merge=(geos,mat,cast)=>{ if(!geos.length) return null; let n=0; const G=geos.map(g=>g.index?g.toNonIndexed():g); for(const g of G) n+=g.attributes.position.count; const Pa=new Float32Array(n*3),Na=new Float32Array(n*3),Ua=new Float32Array(n*2); let o=0; for(const g of G){ Pa.set(g.attributes.position.array,o*3); Na.set(g.attributes.normal.array,o*3); if(g.attributes.uv) Ua.set(g.attributes.uv.array,o*2); o+=g.attributes.position.count; } const g=new T.BufferGeometry(); g.setAttribute('position',new T.BufferAttribute(Pa,3)); g.setAttribute('normal',new T.BufferAttribute(Na,3)); g.setAttribute('uv',new T.BufferAttribute(Ua,2)); return put(new T.Mesh(g,mat),cast); };
    const cylG=(r,h,seg,r2)=>{ const g=new T.CylinderGeometry(r2===undefined?r*.9:r2,r,h,seg||10); g.translate(0,h/2,0); return g; };
    const boxG=(w,h,d)=>{ const g=new T.BoxGeometry(w,h,d); g.translate(0,h/2,0); return g; };
    // ---- 배경·바닥 공용(v13): 캔버스 질감(박석·마사토) · 높이장 지형(K.life — bbox 밖이라 썸네일 거리에 영향 없음) · 인스턴스 숲 ----
    const E=(()=>{ const TT=K.T; let sd=97; const r=()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; };
      const C=(typeof window!=='undefined')?(window.__kTex13||(window.__kTex13={})):{};
      const tex=(key,px,draw)=>{ if(C[key]) return C[key]; if(typeof document==='undefined') return null; const cv=document.createElement('canvas'); cv.width=cv.height=px; const g=cv.getContext('2d'); let s=31; const rr=()=>{ s=(s*16807)%2147483647; return s/2147483647; }; draw(g,px,rr); const t=new TT.CanvasTexture(cv); t.wrapS=t.wrapT=TT.RepeatWrapping; t.encoding=TT.sRGBEncoding; t.anisotropy=8; return C[key]=t; };
      // 박석: 회색 화강석을 가로줄로 불규칙하게(줄 높이·돌 너비가 제각각), 줄눈은 어둡게 — 512 px = 9 m
      const bakTex=()=>tex('bak',512,(g,N,rr)=>{ g.fillStyle='#6f6a61'; g.fillRect(0,0,N,N); const tones=['#a8a296','#b3ad9f','#9a9488','#a39d90','#aea89a','#958f83','#b8b2a4']; let y=0; while(y<N){ let h=Math.round(26+rr()*26); if(N-y<40) h=N-y; let x=-rr()*60; while(x<N){ const w=38+rr()*70; const j=()=>(rr()-.5)*5; g.fillStyle=tones[Math.floor(rr()*tones.length)]; for(const ox of [0,-N]){ g.beginPath(); g.moveTo(ox+x+2+j(),y+2+j()); g.lineTo(ox+x+w-2+j(),y+2+j()); g.lineTo(ox+x+w-2+j(),y+h-2+j()); g.lineTo(ox+x+2+j(),y+h-2+j()); g.closePath(); g.fill(); } x+=w; } y+=h; }
        for(let i=0;i<4000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.10)':'rgba(40,36,30,.10)'; g.fillRect(rr()*N,rr()*N,1.5,1.5); } });
      // 마사토: 옅은 황토 바탕(#d9cdb0) + 모래 알갱이 점 — 512 px = 7 m
      const masTex=()=>tex('mas',512,(g,N,rr)=>{ g.fillStyle='#cfc1a0'; g.fillRect(0,0,N,N); for(let i=0;i<0;i++){ g.fillStyle=`rgba(${rr()<.5?'190,172,135':'232,224,204'},.07)`; const x=rr()*N,y=rr()*N,w=30+rr()*90; g.beginPath(); g.ellipse(x,y,w,w*.6,rr()*3,0,7); g.fill(); } const cs=['#bfae88','#dacfb4','#ae9d77','#9c8d6f','#c8b997']; for(let i=0;i<7000;i++){ g.fillStyle=cs[Math.floor(rr()*cs.length)]; const z=rr()<.85?1.2:2.4; g.fillRect(rr()*N,rr()*N,z,z); } });
      const lin=(h)=>new TT.Color(h).convertSRGBToLinear();
      const mat=(t,hex,tm,o)=>{ const m=new TT.MeshStandardMaterial(Object.assign({color:t?0xffffff:hex,map:t||null,roughness:.96},o||{})); if(!t) m.color.convertSRGBToLinear(); m.userData.tm=tm; m.userData.nocast=1; return m; };
      const BAK=mat(bakTex(),0xb9b3a6,9), MAS=mat(masTex(),0xd9cdb0,7); if(BAK.map) BAK.color.setHex(0xd2cec6).convertSRGBToLinear(); if(MAS.map) MAS.color.setHex(0xd8d0c0).convertSRGBToLinear();
      // 평면 바닥 한 장(월드 좌표 UV) → 병합 큐 Q가 있으면 그쪽으로
      const plane=(m,x,y,z,w,d,q)=>{ const g=new TT.PlaneGeometry(w,d,1,1); g.rotateX(-Math.PI/2); g.translate(x,y,z); const p=g.attributes.position, uv=g.attributes.uv, tm=m.userData.tm||5; for(let i=0;i<p.count;i++) uv.setXY(i,p.getX(i)/tm,-p.getZ(i)/tm); if(q){ q(m,g); return null; } const me=new TT.Mesh(g,m); me.receiveShadow=true; (K.cur||K.layer(0)).add(me); return me; };
      // 지형: hf(x,z) 높이, cf(x,z,h,ny) → [r,g,b](sRGB 0~1). life 그룹(그림자 안 던짐)
      const terrain=(x0,x1,z0,z1,nx,nz,hf,cf,hole)=>{ // hole [hx0,hx1,hz0,hz1]: 그 사각형만 비움(격자선을 구멍 모서리에 맞춤) — 모형 바닥을 그대로 보이게
        const ax=(a0,a1,n,e)=>{ const L=[]; for(let i=0;i<=n;i++) L.push(a0+(a1-a0)*i/n); if(e) e.forEach(v=>{ if(v>a0&&v<a1) L.push(v); }); L.sort((a,b)=>a-b); return L.filter((v,i)=>i===0||v-L[i-1]>.01); };
        const XS=ax(x0,x1,nx,hole&&[hole[0],hole[1]]), ZS=ax(z0,z1,nz,hole&&[hole[2],hole[3]]); const W=XS.length, H=ZS.length, n=W*H; const Y=new Float32Array(n), P=new Float32Array(n*3), N=new Float32Array(n*3), Cc=new Float32Array(n*3);
        for(let j=0;j<H;j++) for(let i=0;i<W;i++){ const k=j*W+i, x=XS[i], z=ZS[j]; Y[k]=hf(x,z); P[k*3]=x; P[k*3+1]=Y[k]; P[k*3+2]=z; }
        const lc=v=>v<.04045?v*.0773993808:Math.pow(v*.9478672986+.0521327014,2.4);
        for(let j=0;j<H;j++) for(let i=0;i<W;i++){ const k=j*W+i, i0=Math.max(0,i-1), i1=Math.min(W-1,i+1), j0=Math.max(0,j-1), j1=Math.min(H-1,j+1); const hx=(Y[j*W+i1]-Y[j*W+i0])/(XS[i1]-XS[i0]), hz=(Y[j1*W+i]-Y[j0*W+i])/(ZS[j1]-ZS[j0]); const L=Math.sqrt(hx*hx+1+hz*hz); N[k*3]=-hx/L; N[k*3+1]=1/L; N[k*3+2]=-hz/L; const v=cf(P[k*3],P[k*3+2],Y[k],1/L); Cc[k*3]=lc(v[0]); Cc[k*3+1]=lc(v[1]); Cc[k*3+2]=lc(v[2]); }
        const I=[]; for(let j=0;j<H-1;j++) for(let i=0;i<W-1;i++){ if(hole){ const cx=(XS[i]+XS[i+1])/2, cz=(ZS[j]+ZS[j+1])/2; if(cx>hole[0]&&cx<hole[1]&&cz>hole[2]&&cz<hole[3]) continue; } const a=j*W+i, b=a+1, c=a+W, d=c+1; I.push(a,c,b,b,c,d); }
        const g=new TT.BufferGeometry(); g.setAttribute('position',new TT.BufferAttribute(P,3)); g.setAttribute('normal',new TT.BufferAttribute(N,3)); g.setAttribute('color',new TT.BufferAttribute(Cc,3)); g.setIndex(new TT.BufferAttribute(new Uint32Array(I),1)); g.computeBoundingSphere();
        const m=new TT.Mesh(g,new TT.MeshStandardMaterial({vertexColors:true,roughness:1})); m.receiveShadow=true; m.castShadow=false; K.life.add(m);
        const bs=(A,v)=>{ let lo=0, hi=A.length-2; if(v<=A[0]) return 0; if(v>=A[hi+1]) return hi; while(lo<hi){ const md=(lo+hi+1)>>1; if(A[md]<=v) lo=md; else hi=md-1; } return lo; };
        m.h=(x,z)=>{ const i=bs(XS,x), j=bs(ZS,z); const u=Math.min(1,Math.max(0,(x-XS[i])/(XS[i+1]-XS[i]))), v=Math.min(1,Math.max(0,(z-ZS[j])/(ZS[j+1]-ZS[j]))); const a=Y[j*W+i], b=Y[j*W+i+1], c=Y[(j+1)*W+i], d=Y[(j+1)*W+i+1]; return (a*(1-u)+b*u)*(1-v)+(c*(1-u)+d*u)*v; }; return m; };
      // 숲: 나무 무리 — items [x,y,z,h,kind(0 활엽 둥근 수관,1 소나무 납작 수관,2 침엽 원뿔), tone 0~1]. 수관 + 줄기 InstancedMesh, 색은 인스턴스마다 다르게
      const mergeG=gs=>{ const G=gs.map(g=>g.index?g.toNonIndexed():g); let n=0; for(const g of G) n+=g.attributes.position.count; const P=new Float32Array(n*3), N=new Float32Array(n*3); let o=0; for(const g of G){ P.set(g.attributes.position.array,o*3); N.set(g.attributes.normal.array,o*3); o+=g.attributes.position.count; } const g=new TT.BufferGeometry(); g.setAttribute('position',new TT.BufferAttribute(P,3)); g.setAttribute('normal',new TT.BufferAttribute(N,3)); return g; };
      const crownG=[ (()=>{ const a=new TT.IcosahedronGeometry(.5,1); a.scale(1,.78,1); a.translate(0,.62,0); const b=new TT.IcosahedronGeometry(.3,0); b.translate(.22,.78,.1); return mergeG([a,b]); })(),
        (()=>{ const a=new TT.IcosahedronGeometry(.5,0); a.scale(1.15,.42,1.0); a.translate(0,.82,0); const b=new TT.IcosahedronGeometry(.32,0); b.scale(1.1,.45,1); b.translate(-.25,.66,.12); return mergeG([a,b]); })(),
        (()=>{ const a=new TT.ConeGeometry(.36,.62,7); a.translate(0,.55,0); const b=new TT.ConeGeometry(.26,.45,7); b.translate(0,.85,0); return mergeG([a,b]); })() ];
      const trunkG=(()=>{ const g=new TT.CylinderGeometry(.03,.05,.6,5); g.translate(0,.3,0); return g; })();
      const LEAF=[['#46663a','#567a43','#3a5833','#62824a','#4d6e3e'],['#34502f','#3f5d36','#2e482b','#4a6739'],['#2a432b','#344f33','#243a25']];
      const forest=(items,o)=>{ o=o||{}; const byK=[[],[],[]]; items.forEach(it=>byK[it[4]||0].push(it)); const M4=new TT.Matrix4(), Qt=new TT.Quaternion(), V=new TT.Vector3(), Sc=new TT.Vector3(), Eu=new TT.Euler(), c=new TT.Color(); const out=[];
        byK.forEach((L,k)=>{ if(!L.length) return; const cm=new TT.MeshStandardMaterial({color:0xffffff,roughness:.92,flatShading:true}); const im=new TT.InstancedMesh(crownG[k],cm,L.length); const tm=o.trunks!==false?new TT.InstancedMesh(trunkG,K.M.trunk,L.length):null;
          L.forEach((it,i)=>{ const h=it[3], w=h*(it[6]||1); Eu.set(0,(it[0]*13.1+it[2]*7.7)%6.28,0); Qt.setFromEuler(Eu); V.set(it[0],it[1],it[2]); Sc.set(w,h,w); M4.compose(V,Qt,Sc); im.setMatrixAt(i,M4); if(tm) tm.setMatrixAt(i,M4); const P=LEAF[k]; const t=it[5]===undefined?((it[0]*.37+it[2]*.61)%1+1)%1:it[5]; c.set(P[Math.floor(t*P.length)%P.length]).convertSRGBToLinear(); im.setColorAt(i,c); });
          im.instanceMatrix.needsUpdate=true; if(im.instanceColor) im.instanceColor.needsUpdate=true; im.castShadow=!!o.cast; im.receiveShadow=true; (o.grp||K.life).add(im); out.push(im); if(tm){ tm.instanceMatrix.needsUpdate=true; tm.castShadow=!!o.cast; (o.grp||K.life).add(tm); } }); return out; };
      // 숲 흩뿌리기: 영역 [x0,x1,z0,z1], 간격 sp, 높이 함수 hf, 조건 ok(x,z,h)→false면 생략, 나무 크기 hs(x,z,h)
      const scatter=(x0,x1,z0,z1,sp,hf,ok,hs,kind)=>{ const L=[]; for(let z=z0;z<z1;z+=sp) for(let x=x0;x<x1;x+=sp){ const xx=x+(r()-.5)*sp*.9, zz=z+(r()-.5)*sp*.9; const h=hf(xx,zz); if(ok&&!ok(xx,zz,h)) continue; const s=hs?hs(xx,zz,h):sp*1.2; const kd=typeof kind==='function'?kind(xx,zz,h):(kind===undefined?(r()<.45?1:0):kind); L.push([xx,h-s*.08,zz,s*(.8+r()*.45),kd,r(),.85+r()*.4]); } return L; };
      // 도시 블록(멀리, 낮게): 한 메시 · 꼭짓점 색
      const blocks=(list)=>{ if(!list.length) return; const n=list.length*30, P=new Float32Array(n*3), N=new Float32Array(n*3), Cc=new Float32Array(n*3); let o=0; const c=new TT.Color();
        const quad=(a,b,cc,d,nx,ny,nz,k)=>{ for(const q of [a,b,cc,a,cc,d]){ P[o*3]=q[0]; P[o*3+1]=q[1]; P[o*3+2]=q[2]; N[o*3]=nx; N[o*3+1]=ny; N[o*3+2]=nz; Cc[o*3]=c.r*k; Cc[o*3+1]=c.g*k; Cc[o*3+2]=c.b*k; o++; } };
        for(const [x,z,w,d,h,hex] of list){ c.set(hex).convertSRGBToLinear(); const X0=x-w/2,X1=x+w/2,Z0=z-d/2,Z1=z+d/2; quad([X0,h,Z1],[X1,h,Z1],[X1,h,Z0],[X0,h,Z0],0,1,0,1.06); quad([X0,0,Z1],[X1,0,Z1],[X1,h,Z1],[X0,h,Z1],0,0,1,.95); quad([X1,0,Z0],[X0,0,Z0],[X0,h,Z0],[X1,h,Z0],0,0,-1,.9); quad([X1,0,Z1],[X1,0,Z0],[X1,h,Z0],[X1,h,Z1],1,0,0,.86); quad([X0,0,Z0],[X0,0,Z1],[X0,h,Z1],[X0,h,Z0],-1,0,0,.86); }
        const g=new TT.BufferGeometry(); g.setAttribute('position',new TT.BufferAttribute(P,3)); g.setAttribute('normal',new TT.BufferAttribute(N,3)); g.setAttribute('color',new TT.BufferAttribute(Cc,3)); const m=new TT.Mesh(g,new TT.MeshStandardMaterial({vertexColors:true,roughness:.9})); m.receiveShadow=true; K.life.add(m); return m; };
      // 값 잡음(능선 질감)
      const hsh=(x,z)=>{ let n=Math.imul(x|0,374761393)+Math.imul(z|0,668265263)|0; n=Math.imul(n^(n>>>13),1274126177); return ((n^(n>>>16))>>>0)/4294967296; };
      const vn=(x,z)=>{ const xi=Math.floor(x), zi=Math.floor(z), xf=x-xi, zf=z-zi; const u=xf*xf*(3-2*xf), v=zf*zf*(3-2*zf); const a=hsh(xi,zi), b=hsh(xi+1,zi), c=hsh(xi,zi+1), d=hsh(xi+1,zi+1); return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v; };
      const fbm=(x,z,o)=>{ let s=0, a=.5, f=1; for(let i=0;i<(o||4);i++){ s+=a*vn(x*f,z*f); a*=.5; f*=2.03; } return s; };
      const ridged=(x,z)=>{ let s=0,a=.5,f=1; for(let i=0;i<3;i++){ s+=a*(1-Math.abs(vn(x*f,z*f)*2-1)); a*=.5; f*=2.1; } return s; };
      const ss=t=>{ t=Math.min(1,Math.max(0,t)); return t*t*(3-2*t); };
      // 산 봉우리 합: pk [x,z,rx,rz,h,pow]
      const peaks=(x,z,pk)=>{ let h=0; for(let i=0;i<pk.length;i++){ const q=pk[i]; const ax=(x-q[0])/q[2], az=(z-q[1])/q[3]; const d2=ax*ax+az*az; if(d2<1){ const d=Math.sqrt(d2); const e=1-ss(d); h=Math.max(h,q[4]*Math.pow(e,q[5]||1.3))+q[4]*.04*(1-d)*(1-d); } } return h; };
      // 기본 산색: 숲(짙은 녹색 변주) · 바위(높은 곳·급경사) · 아래 풀
      const mcol=(x,z,h,ny,o)=>{ o=o||{}; const n=fbm(x*.02,z*.02,2), m=vn(x*.006+5,z*.006); let c=[.2+.07*n,.29+.08*n,.16+.05*n]; if(m>.6) c=[c[0]*.85+.05,c[1]*.9+.04,c[2]*.85]; const rock=Math.min(1,(h>(o.rockH||150)-50?(o.rock||0)*ss((h-(o.rockH||150))/50)*ss((.9-ny)/.12)*ss((vn(x*.012,z*.012)-.35)/.2):0)+(o.cliff||0)*ss((.62-ny)/.12)); if(rock>0){ const rc=[.58+.08*n,.56+.07*n,.52+.06*n]; c=c.map((v,i)=>v+(rc[i]-v)*Math.min(1,rock)); } const low=ss((o.low||6)-h); if(low>0){ const gc=o.lowc||[.62,.66,.5]; c=c.map((v,i)=>v+(gc[i]-v)*low); } return c; };
      return {BAK,MAS,mat,plane,terrain,forest,scatter,blocks,fbm,ridged,vn,ss,peaks,mcol,r,lin,tex}; })();

    const LIFE=f=>{ const pc=K.cur; K.cur=K.life; f(); K.cur=pc; };
    const tmat=(key,px,draw,fb,o)=>{ const t=E.tex(key,px,draw); const m=new T.MeshStandardMaterial(Object.assign({color:0xffffff,map:t||null,roughness:.6},o||{})); if(!t){ m.color.set(fb); m.color.convertSRGBToLinear(); } return m; };
    const hip=(cx,ye,cz,E,D,H,o)=>{ o=o||{}; const R=o.R!==undefined?o.R:Math.max(0,E-D), p=o.p||1.5, lift=o.lift||0, thk=o.thk||.45, us=o.us||.5, mt=o.mat, um=o.under||mt;
      const tt=(a,b)=>{ const bb=Math.abs(b)/(D/2), ta=E>R?Math.max(0,(Math.abs(a)-R/2)/((E-R)/2)):0; return [Math.min(1,Math.max(ta,bb)),bb>=ta]; };
      const yf=(a,b)=>{ const aa=Math.abs(a)/(E/2), bb=Math.abs(b)/(D/2); return ye+H*Math.pow(1-tt(a,b)[0],p)+lift*Math.pow(aa,3)*Math.pow(bb,3); };
      const sheet=(m,dy,uv)=>K.surf((u,v)=>{ const a=-E/2+E*u, b=-D/2+D*v; const f=tt(a,b)[1]; return [cx+a,yf(a,b)+dy,cz+b,uv?(f?a*us:b*us):a/2,uv?(f?b*us:a*us):b/2]; },o.nu||40,o.nv||24,m);
      sheet(mt,0,true); sheet(um,-thk,false);
      K.surf((u,v)=>{ const s=u*4, k=Math.floor(Math.min(3.999,s)), f=s-k; let a,b; if(k===0){a=-E/2+E*f;b=-D/2;} else if(k===1){a=E/2;b=-D/2+D*f;} else if(k===2){a=E/2-E*f;b=D/2;} else {a=-E/2;b=D/2-D*f;} const y=yf(a,b); return [cx+a,y-thk-(o.fas||.2)+(thk+(o.fas||.2))*v,cz+b]; },96,1,o.rim||um);
      const rw=o.rw||.55, rh=o.rh||.45;
      for(const sx of [-1,1]) for(const sz of [-1,1]){ const a0=sx*R/2, a1=sx*E/2, b1=sz*D/2; const L=Math.hypot(a1-a0,b1), nx=-b1/L, nz=(a1-a0)/L; const t0=o.hip0||0;
        K.surf((u,v)=>{ const uu=t0+(1-t0)*u, a=a0+(a1-a0)*uu, b=b1*uu, th=Math.PI*v; const ox=Math.cos(th)*rw/2; return [cx+a+nx*ox,yf(a,b)+Math.sin(th)*rh,cz+b+nz*ox]; },16,5,o.rmat||mt); }
      return yf; };

    const WH=K.col(0xf1ede3,{roughness:.9}), WH2=K.col(0xdcd6c8,{roughness:.92}), KEM=K.col(0x7c2c20,{roughness:.85}), TIM=K.col(0x6b3f24,{roughness:.8}), TIM2=K.col(0x4a2a17,{roughness:.8}), RF=K.col(0x6e6c66,{roughness:.7,metalness:.15}), RFU=K.col(0x3a3129,{roughness:.9}), GLD=K.col(0xd4a83e,{metalness:.6,roughness:.35,emissive:0x2a1c04,emissiveIntensity:.35}), ROCK=K.col(0x8a857b,{roughness:1});
    // 랍셀(나무 창 띠): 붉은 갈색 틀 + 어두운 창 + 작은 장식
    const RAB=tmat('tk_rab',256,(g,N)=>{ g.fillStyle='#6b3a20'; g.fillRect(0,0,N,N); const n=4, cw=N/n; for(let i=0;i<n;i++){ g.fillStyle='#2a1d16'; g.fillRect(i*cw+8,26,cw-16,N-56); g.fillStyle='#8a4b2a'; g.fillRect(i*cw+cw/2-2,26,4,N-56); g.fillRect(i*cw+8,N/2-2,cw-16,4); g.fillStyle='#c39b52'; g.fillRect(i*cw+4,10,cw-8,6); } g.fillStyle='#4a2414'; g.fillRect(0,N-22,N,22); },0x5a3420,{roughness:.8});
    const WIN=tmat('tk_win',128,(g,N)=>{ g.fillStyle='#f1ede3'; g.fillRect(0,0,N,N); g.fillStyle='#6b3a20'; g.fillRect(28,30,N-56,N-50); g.fillStyle='#22180f'; g.fillRect(36,38,N-72,N-66); g.fillStyle='#7c2c20'; g.fillRect(24,22,N-48,8); },0xd8d2c4,{roughness:.9});
    // ================= 지형(K.life): 절벽 · 바위 턱 · 골짜기 · 맞은편 능선 =================
    // 건물 [x, 바닥 y, z(앞면 중심), 너비, 깊이, 층수, 금빛 지붕]
    const BD=[[-30,16,-5,10,8,2,0],[-17,12,-3,12,9,2,1],[-6,9,-8,9,7,2,0],[-2,0,1,16,11,4,0],[8,8,-8,9,7,2,0],[14,-2,0,13,10,3,0],[26,-5,2,11,9,2,0],[36,-8,2,9,8,2,0],[45,-9,-1,7,6,1,0]];
    LIFE(()=>{
      const ss=E.ss;
      // 바위 턱 높이: 건물 바닥 높이를 이어 붙인 띠(오른쪽 아래로 내려감)
      const ledge=x=>{ const P=[[-80,30],[-30,16],[-17,12],[-2,0],[14,-2],[26,-5],[36,-8],[45,-9],[90,-25]]; if(x<=P[0][0]) return P[0][1]; for(let i=0;i<P.length-1;i++){ const [x0,y0]=P[i],[x1,y1]=P[i+1]; if(x<=x1){ const t=ss((x-x0)/(x1-x0)); return y0+(y1-y0)*t; } } return P[P.length-1][1]; };
      const hf=(x,z)=>{ const zw=-11+Math.sin(x*.05)*2.5+E.fbm(x*.08,7,2)*3; // 절벽 뒷벽 위치
        const top=260+E.fbm(x*.01,z*.01,3)*60, up=top*ss((zw-z)/4); // 뒷벽: 4 m 안에 260 m — 거의 수직
        const L=ledge(x), zf=4.5+E.fbm(x*.06,3,2)*3+(Math.abs(x)>60?8:0); const drop=-240*ss((z-zf)/9)*(1-ss((z-120)/50)); // 앞쪽 낭떠러지
        const opp=ss((z-120)/60)*(18+E.fbm(x*.008,z*.008,3)*70+ss((z-260)/300)*260); // 맞은편 능선
        let h=L+up+drop+opp; if(z>zf) h+=E.fbm(x*.05,z*.05,3)*10*ss((z-zf)/10)*(1-ss((z-130)/40)); return h; };
      const TR=E.terrain(-700,700,-300,900,210,180,hf,(x,z,h,ny)=>{ const n=E.fbm(x*.05,z*.05+h*.02,3); if(ny<.55){ const st=E.vn(x*.35,h*.015)*.7+E.vn(x*1.3,h*.05)*.3; const s=.36+.2*st+.06*n; return [s+.02,s,s-.025]; } if(h>200) return [.42+.05*n,.44+.05*n,.36]; if(z<16&&Math.abs(x)<90){ const m=E.vn(x*.15,z*.3); return m>.55?[.3+.05*n,.36+.05*n,.24]:[.5+.06*n,.46+.05*n,.4]; } return [.24+.06*n,.33+.07*n,.2+.04*n]; });
      // 숲(완만한 곳만: 바위 턱 둘레·맞은편 비탈·절벽 위)
      E.forest(E.scatter(-650,650,-280,860,11,TR.h,(x,z,h)=>{ const e=1.2, nyy=1/Math.sqrt(1+Math.pow((TR.h(x+e,z)-TR.h(x-e,z))/(2*e),2)+Math.pow((TR.h(x,z+e)-TR.h(x,z-e))/(2*e),2)); if(nyy<.72) return false; if(Math.abs(x)<64&&z>-14&&z<10) return false; return E.r()<.8; },(x,z,h)=>9+E.vn(x*.03,z*.03)*7,2),{trunks:false});
      // 폭포(오른쪽 골짜기) — 흰 물줄기 + 아래 다리
      const FW=K.col(0xeef3f6,{roughness:.3,transparent:true,opacity:.85}); const fx=82; K.b(fx,-75,11,1.6,62,.3,FW);
      K.b(fx-2,-72,16,3,.5,16,TIM); for(const s of [-1,1]) K.b(fx-2+s*1.4,-72,16,.12,1,16,TIM2);
      // 기도 깃발 줄(룽다) 몇 줄
      const FL=[]; const cs=[0xd8483b,0xf2c94c,0x3b7dd8,0x4caf6a,0xf5f5f5]; for(let i=0;i<5;i++){ const x0=60+i*4, z0=18+i; for(let k=0;k<16;k++){ const t=k/15; FL.push([x0+t*10,-20-i*3+Math.sin(t*Math.PI)*-2,z0+t*6,k%5]); } }
      for(let c=0;c<5;c++){ const L=FL.filter(f=>f[3]===c).map(f=>bx(f[0],f[1],f[2],.5,.7,.03)); merge(L,K.col(cs[c],{roughness:.9,side:T.DoubleSide}),false); }
    });
    // ================= 건물 무리 =================
    const SH=3.6; let li=0; const RABL=[], WINL=[], POST=[];
    for(const [x,y,z,w,dp,ns,gold] of BD){ K.layer(li++%6);
      const zc=z-dp/2; // 앞면이 z
      // 바위 받침(건물 아래가 절벽 턱에 붙어 있게)
      K.b(x,y-9,zc-1,w+3,9.2,dp+2,ROCK);
      for(let s=0;s<ns;s++){ const yb=y+s*SH, top=s===ns-1; const ww=w-(s?.4:0);
        K.b(x,yb,zc,ww,SH,dp,top?WH2:WH);
        if(top){ // 맨 위층: 앞면 랍셀 창 띠 + 붉은 띠
          RABL.push([x,yb+SH*.48,z+.06,ww*(.6+.25*((x*7+13)%3)/2),SH*.62]); if(ns>=3) RABL.push([x-ww*.2,yb-SH*.5,z+.07,ww*.4,SH*.6]); K.b(x,yb+SH-.75,zc,ww+.1,.75,dp+.1,KEM); }
        else { const n=Math.max(1,Math.floor(ww/3.2)); for(let i=0;i<n;i++) WINL.push([x-ww/2+ww*(i+.5)/n,yb+SH*.5,z+.05,1.6,1.9]); }
      }
      const yt=y+ns*SH; // 떠 있는 지붕: 짧은 기둥 위 낮은 박공(용마루 x 방향)
      for(const sx of [-1,0,1]) for(const sz of [-1,1]) POST.push([x+sx*(w/2-.6),yt,zc+sz*(dp/2-.6)]);
      K.b(x,yt+1.05,zc,w+.6,.25,dp+.6,TIM2);
      roofHF(x,yt+1.3,zc,w+3.4,dp+3.4,1.9,{dt:1,mat:gold?GLD:RF,under:RFU,gmat:TIM,thk:.28,sori:.15,rmat:gold?GLD:RF,rw:.4,rh:.3});
      if(gold){ K.c(x,yt+3.1,zc,.55,1.0,GLD,10,{r2:.3}); const sp=new T.Mesh(new T.ConeGeometry(.45,1.8,10),GLD); sp.position.set(x,yt+5,zc); put(sp); }
      // 발코니(계곡 쪽): 아래층 앞 나무 판 + 난간
      if(ns>=2){ K.b(x+w*.18,y+SH-.15,z+.9,w*.4,.25,1.8,TIM2); K.b(x+w*.18,y+SH+.1,z+1.75,w*.4,.9,.12,TIM); }
    }
    { const g=new T.PlaneGeometry(1,1); const m=new T.InstancedMesh(g,RAB,RABL.length); const M4=new T.Matrix4(); RABL.forEach((r,i)=>{ M4.makeScale(r[3],r[4],1); M4.setPosition(r[0],r[1],r[2]); m.setMatrixAt(i,M4); }); m.instanceMatrix.needsUpdate=true; put(m,false); }
    { const g=new T.PlaneGeometry(1,1); const m=new T.InstancedMesh(g,WIN,WINL.length); const M4=new T.Matrix4(); WINL.forEach((r,i)=>{ M4.makeScale(r[3],r[4],1); M4.setPosition(r[0],r[1],r[2]); m.setMatrixAt(i,M4); }); m.instanceMatrix.needsUpdate=true; put(m,false); }
    inst(boxG(.3,1.05,.3),TIM2,POST);
    // 돌계단(건물 사이를 잇는 계단 — 바위 턱을 따라)
    K.layer(6); { const G=[]; const seg=(x0,y0,x1,y1,z)=>{ const n=Math.max(2,Math.round(Math.abs(y1-y0)/.3)); for(let k=0;k<n;k++){ const t=k/n; G.push(bx(x0+(x1-x0)*t,Math.min(y0,y1)-1+Math.abs(y1-y0)*(y1>y0?t:1-t),z,Math.abs(x1-x0)/n+.15,1,1.6)); } };
      seg(7,0,9,-2,3); seg(21,-2,23,-5,3.5); seg(31,-5,33,-8,4); seg(-10,0,-12,9,1.5); seg(-23,12,-25,16,1); seg(49,-9,66,-25,5); merge(G,WH2); }
        // 정리: 기본 대지(평지 바닥·도로·잔디·가로수)는 빼고 사람만
    { const rt=K.bldg.parent, st=rt&&rt.children[0]; if(st&&st!==K.bldg&&st!==K.life) st.add=()=>st;
      const la=K.life.add.bind(K.life); K.life.add=(...o)=>{ o.forEach(m=>{ if(m&&m.material===K.M.people) la(m); }); return K.life; }; }

  }});
