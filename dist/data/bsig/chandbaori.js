__bsigFill({"chandbaori":function(K){
// 출처: 위키백과 영문 「Chand Baori」(깊이 약 30 m, 13층·계단 3,500개, 세 면 계단·층마다 두 갈래 계단, 북쪽 여러 층 기둥 회랑과 감실 둘(가네샤·마히샤수라마르디니), 뒤에 더한 위쪽 왕궁 건물·사방 기둥 베란다, 하르샤트 마타 사원 7~8세기, 바닥 5~6 °C 서늘) · 기네스 세계기록 「Deepest stepwell」(30.5 m, 3,500계단, 13층) · 인도 관광부 Incredible India 「Chand Baori」(네모 평면, 9세기, 층마다 약 12 ft, 계단 약 3,500개)
// 추정: 위 테두리 한 변 약 35 m(자료에서 너비를 찾지 못함 — 사진 비례로 추정), 바닥 물 웅덩이 약 7 m 사방, 단 높이 2.3 m·단마다 들어가는 폭, 계단 무리 폭 2.4 m, 북쪽 회랑 층수(7층)·층 높이·감실 위치, 둘레 기둥 회랑 크기(약 62 m 사방)·입구 위치, 왕실 누각 크기, 하르샤트 마타 사원 위치·크기, 마을 집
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

    const SA=tmat('cb_stone',512,(g,N,rr)=>{ g.fillStyle='#6f6556'; g.fillRect(0,0,N,N); let y=0; while(y<N){ const h=14+rr()*10; let x=-rr()*30; while(x<N){ const w=24+rr()*40; const t=138+Math.floor(rr()*34); g.fillStyle=`rgb(${t},${t-10},${t-26})`; for(const ox of [0,-N]) g.fillRect(ox+x+1.5,y+1.5,w-3,h-3); x+=w; } y+=h; } for(let i=0;i<4000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.07)':'rgba(20,15,10,.1)'; g.fillRect(rr()*N,rr()*N,2,2); } },0x8e826e,{roughness:.95});
    const SB=K.col(0x9c8f78,{roughness:.95}), SD=K.col(0x4f463b,{roughness:.95}), SC=K.col(0xa89a82,{roughness:.9}), PL=K.col(0xd8cdb6,{roughness:.9}), OCH=K.col(0xc7a675,{roughness:.9});
    // 큰 상자(지오메트리 UV를 월드 크기로 — 돌 줄눈 결이 크기에 맞게)
    const wbx=(x,y,z,w,h,d)=>{ const g=new T.BoxGeometry(w,h,d); const p=g.attributes.position, uv=g.attributes.uv, nm=g.attributes.normal; for(let i=0;i<p.count;i++){ const X=p.getX(i)+x, Y=p.getY(i)+y+h/2, Z=p.getZ(i)+z; const ax=Math.abs(nm.getX(i)), ay=Math.abs(nm.getY(i)); uv.setXY(i,(ax>.5?Z:X)/8,(ay>.5?Z:Y)/8); } g.translate(x,y+h/2,z); return g; };
    const A=17.5, a=3.6, NT=13, D0=30, h=D0/NT, d=(A-a)/NT; // 위 반너비, 물 반너비, 단 수, 깊이
    const sk=k=>A-k*d, yk=k=>-k*h;
    // ================= 배경(K.life): 마른 들판 · 마을 · 하르샤트 마타 사원 · 님나무 =================
    LIFE(()=>{
      const hole=[-A,A,-A-6,A];
      const TR=E.terrain(-1200,1200,-1200,1200,120,120,(x,z)=>{ const r=Math.hypot(x,z); return r<120?0:E.fbm(x*.004,z*.004,3)*30*E.ss((r-200)/700)+(r>700?E.peaks(x,z,[[-300,-1100,900,300,140,1.2]]):0); },(x,z,y,ny)=>{ const n=E.fbm(x*.03,z*.03,2); const g=E.vn(x*.01,z*.01); return g>.62?[.52+.05*n,.55+.05*n,.38]:[.74+.04*n,.64+.04*n,.48+.03*n]; },hole);
      // 마을 집(평지붕, 황토·흰 벽) — 우물 둘레 80 m 밖
      const BL=[]; for(let x=-600;x<600;x+=16) for(let z=-600;z<600;z+=16){ const xx=x+(E.r()-.5)*5, zz=z+(E.r()-.5)*5; const r=Math.hypot(xx,zz); if(r<75||r>520||E.r()<.45) continue; if(xx>50&&xx<140&&Math.abs(zz)<45) continue; BL.push([xx,zz,8+E.r()*6,8+E.r()*6,3+E.r()*4.5,E.r()<.5?'#d8c29a':(E.r()<.5?'#e7dfd0':'#c9a982')]); } E.blocks(BL);
      E.forest(E.scatter(-700,700,-700,700,26,()=>0,(x,z)=>Math.hypot(x,z)>50&&!(z>0&&Math.hypot(x,z)<160)&&!(x>50&&x<140&&Math.abs(z)<45)&&E.r()<.5,()=>7+E.r()*4,0),{trunks:true});
      // 하르샤트 마타 사원(동쪽): 2단 기단 + 성소 + 낮은 탑 몸(시카라 대부분 무너짐)
      const tx=92; K.b(tx,0,0,34,1.6,30,SB); K.b(tx,1.6,0,26,2.0,22,SB); K.b(tx,3.6,0,10,5.5,10,SC); K.b(tx,3.6,0,16,.5,8,SC); K.b(tx,9.1,0,8.2,1.2,8.2,SB); K.b(tx,10.3,0,6.4,1.2,6.4,SB); K.b(tx,11.5,0,4.4,1.4,4.4,SB);
      { const P=[]; for(let i=-3;i<=3;i++) P.push([tx-8,3.6,i*2.6],[tx-12.5,1.6,i*3]); inst(cylG(.28,4,8,.26),SC,P); } K.b(tx-10,7.6,0,6,.5,18,SB);
    });
    // ================= 우물: 13단, 세 면(동·서·남) 계단 =================
    K.layer(0); const G=[], ST=[];
    for(let k=0;k<NT;k++){ const s0=sk(k), s1=sk(k+1), yt=yk(k), yb=yk(k+1)-.15; const H=yt-yb;
      // 남쪽 띠(동서 전체), 동·서 띠(북쪽 회랑까지)
      G.push(wbx(0,yb,(s0+s1)/2,2*s0,H,d)); for(const sx of [-1,1]) G.push(wbx(sx*(s0+s1)/2,yb,(s1-s0)/2,d,H,s0+s1));
    }
    merge(G,SA);
    // 계단 무리: 단 k 의 벽 앞(안쪽)에 계단 피라미드(삼각형 모양으로 쌓인 단) — 아래 단 위에 올라앉음
    { const U=2.9, n=8, dep=d*.7;
      const unit=(cx,cz,yb,ax,face)=>{ for(let j=0;j<n;j++){ const w=U*(1-j/n)+.12, y0=yb+j*h/n, hh=h/n+.02; if(ax==='x') ST.push(bx(cx,y0,cz+face*(dep/2),w,hh,dep)); else ST.push(bx(cx+face*(dep/2),y0,cz,dep,hh,w)); } };
      for(let k=0;k<NT;k++){ const s1=sk(k+1), yb=yk(k+1); const L=2*s1-1.2, m=Math.max(1,Math.floor(L/U));
        for(let i=0;i<m;i++){ const t=-L/2+L*(i+.5)/m; unit(t,s1,yb,'x',-1); }
        const Lz=2*s1-1.6, mz=Math.max(1,Math.floor(Lz/U)); for(let i=0;i<mz;i++){ const t=-s1+.4+Lz*(i+.5)/mz; if(t<-s1+1.6) continue; for(const sx of [-1,1]) unit(sx*s1,t,yb,'z',-sx); } } }
    merge(ST,SB);
    // 물
    K.water(0,yk(NT)+.4,0,2*a+.2,2*a+.2); K.b(0,yk(NT)-1.2,0,2*a+.4,1.4,2*a+.4,SD);
    // ================= 북쪽 회랑 건물: 7층, 물가로 내려가며 층마다 안으로 =================
    K.layer(1); const NS=7, HS=D0/NS; const COL=[], SL=[], BK=[];
    for(let m=0;m<NS;m++){ const yt=-m*HS, yb=yt-HS, zf=-(A-(m+.5)*(A-a)/NS)+.6, W=2*(A-(m+.5)*(A-a)/NS)-.2; // 층 앞면 z, 너비
      BK.push(wbx(0,yb,zf-2.6,W,HS,3.2)); SL.push(bx(0,yb,zf-.8,W+.4,.55,1.9)); SL.push(bx(0,yt-.75,zf-.8,W+.2,.75,1.7));
      const nc=Math.floor(W/2.2); for(let i=0;i<=nc;i++) COL.push([-W/2+W*i/nc,yb+.55,zf]);
      // 감실(튀어나온 작은 누각) — 위에서 3·5층에 둘, 위층마다 가운데 발코니
      if(m===2||m===4){ for(const sx of [-1,1]){ SL.push(bx(sx*4.2,yb+.55,zf+1.1,3.4,.4,2.4)); SL.push(bx(sx*4.2,yt-1.1,zf+1.1,3.8,.5,2.8)); SL.push(bx(sx*4.2,yt-.6,zf+1.1,2.6,.6,2.0)); for(const cx of [-1.4,1.4]) for(const cz of [.3,2.0]) COL.push([sx*4.2+cx,yb+.95,zf+cz,0,.8,.72,.8]); } }
      else if(m<2){ SL.push(bx(0,yb+.55,zf+1.0,5,.4,2.2)); SL.push(bx(0,yt-1.1,zf+1.0,5.4,.5,2.6)); for(const cx of [-2,0,2]) COL.push([cx,yb+.95,zf+1.9,0,.8,.72,.8]); } }
    merge(BK,SD); merge(SL,SA); inst(cylG(.22,HS-1.3,8,.2),SC,COL);
    // 북쪽 위 왕실 누각(2층, 아치 — 뒤에 더한 건물)
    K.layer(2); { const zc=-A-5.5; K.b(0,0,zc,32,5,9,SA); K.b(0,5,zc,26,4.2,7.5,SA); K.b(0,9.2,zc,27,.5,8.4,SB); K.b(0,5,zc,33,.5,10,SB);
      const AR=[]; for(let i=-6;i<=6;i++) AR.push(bx(i*2.4,1.0,zc+4.52,1.5,3.0,.08)); for(let i=-4;i<=4;i++) AR.push(bx(i*2.6,5.8,zc+3.77,1.4,2.7,.08)); merge(AR,SD,false);
      for(const sx of [-1,1]){ K.b(sx*10,9.7,zc,3.6,2.6,3.6,SC); { const g=new T.SphereGeometry(1.9,14,8,0,Math.PI*2,0,Math.PI/2); const m=new T.Mesh(g,PL); m.position.set(sx*10,12.3,zc); put(m); } } }
    // ================= 우물 둘레 기둥 회랑(동·서·남) + 둘레 담 =================
    K.layer(3); { const R0=A+2.5, R1=A+7.5, COLS=[], RF=[]; { const FG=[], Rr=R1+4, FC=K.col(0xb7a88c,{roughness:1}); FG.push(bx(0,-.3,(A+Rr)/2,2*Rr,.3,Rr-A)); FG.push(bx(0,-.3,-(A+Rr)/2,2*Rr,.3,Rr-A)); for(const sx of [-1,1]) FG.push(bx(sx*(A+Rr)/2,-.3,0,Rr-A,.3,2*A)); merge(FG,FC,false); }
      const side=(x0,z0,x1,z1)=>{ const L=Math.hypot(x1-x0,z1-z0), n=Math.round(L/3); for(let i=0;i<=n;i++){ const t=i/n; COLS.push([x0+(x1-x0)*t,0,z0+(z1-z0)*t]); } };
      side(R0,R0-3,R0,-A-1); side(-R0,R0-3,-R0,-A-1); side(R1,R1-3,R1,-A-10); side(-R1,R1-3,-R1,-A-10);
      inst(cylG(.25,3.6,8,.23),SC,COLS); for(const sx of [-1,1]) RF.push(bx(sx*(R0+R1)/2,3.6,(R1-A-10)/2,R1-R0+1.2,.6,R1+A+10));
      RF.push(bx(0,0,R1+.5,2*R1+1.6,1.1,.6)); for(const sx of [-1,1]) RF.push(bx(sx*(R1+.5),0,(R1-A-10)/2,.6,2.6,R1+A+11)); RF.push(bx(0,0,-A-10.5,2*R1+1.6,2.6,.6));
      merge(RF,SB); // 앞(남)은 낮은 담(시야) — 가운데 출입구 기둥
      for(const sx of [-1,1]) K.b(sx*2.6,0,R1+.5,.9,2.4,.9,SB);
      // 우물 가장자리 낮은 난간
      const PR=[]; PR.push(bx(0,0,A+.3,2*A+.6,.6,.5)); for(const sx of [-1,1]) PR.push(bx(sx*(A+.3),0,0,.5,.6,2*A)); merge(PR,SB); }
        // 정리: 기본 대지(평지 바닥·도로·잔디·가로수)는 빼고 사람만
    { const rt=K.bldg.parent, st=rt&&rt.children[0]; if(st&&st!==K.bldg&&st!==K.life) st.add=()=>st;
      const la=K.life.add.bind(K.life); K.life.add=(...o)=>{ o.forEach(m=>{ if(m&&m.material===K.M.people) la(m); }); return K.life; }; }

  }});
