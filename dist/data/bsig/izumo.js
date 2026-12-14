__bsigFill({"izumo":function(K){
// 출처: 일본 국토교통성 관광청 다언어 해설 「Honden (Main Sanctuary)」(높이 24 m·옛 48 m설, 1744 재건, 1952 국보, 기둥 9개 3×3·가운데 심어주, 노송나무 껍질 지붕 2013 교체, 치기 7 m 넘음·가쓰오기 3개 구리판, 남쪽 입구·남동쪽 계단, 안쪽 신좌는 서향) · Web Japan 「Japan Atlas: Izumo Taisha」(평면 약 11 m 사방, 높이 약 24 m, 심어주 지름 110 cm, 치기 7.8 m, 경내 약 27,000 ㎡)
// 추정: 마루 높이 약 4.5 m·벽 높이·처마 높이·지붕 물매, 툇마루 폭 1.6 m, 계단 단 수(15단)·계단 덮개 크기, 담 두 겹·팔족문·누문·배전의 크기와 거리(배치도 미확인 — 사진 기억 기반 개념 배치), 야쿠모산 높이·위치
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

    const WD=K.col(0x9a8162,{roughness:.9}), WD2=K.col(0x7f6849,{roughness:.9}), WDD=K.col(0x5c4a35,{roughness:.9}), BLK=K.col(0x2e2924,{roughness:.6,metalness:.2});
    const BARK=tmat('iz_bark',256,(g,N,rr)=>{ g.fillStyle='#4d3a2b'; g.fillRect(0,0,N,N); for(let y=0;y<N;y+=4){ g.fillStyle=rr()<.5?'#5a4533':'#433224'; g.fillRect(0,y,N,2); } for(let i=0;i<2500;i++){ g.fillStyle=rr()<.5?'rgba(255,230,200,.05)':'rgba(0,0,0,.12)'; g.fillRect(rr()*N,rr()*N,3,1); } },0x4d3a2b,{roughness:.98});
    // 맞배 지붕(용마루 z 방향): 단면 y = ye + H·(1-|x|/(W/2))^p — 대사조처럼 완만히 휜 면, 위·아래 두 장 + 테두리 + 박공면
    const gab=(cx,ye,cz,Lz,Wx,H,o)=>{ o=o||{}; const p=o.p||1.25, th=o.thk||.6, mt=o.mat, um=o.under||mt, gi=o.gin||0; const yf=x=>ye+H*Math.pow(Math.max(0,1-Math.abs(x)/(Wx/2)),p);
      for(const [m,dy] of [[mt,0],[um,-th]]) K.surf((u,v)=>{ const x=-Wx/2+Wx*u, z=-Lz/2+Lz*v; return [cx+x,yf(x)+dy,cz+z,x/2,z/2]; },40,4,m);
      for(const zs of [-1,1]) K.surf((u,v)=>{ const x=-Wx/2+Wx*u; return [cx+x,yf(x)-th+th*v,cz+zs*Lz/2]; },40,1,um);
      for(const xs of [-1,1]) K.surf((u,v)=>[cx+xs*Wx/2,ye-th+th*v,cz-Lz/2+Lz*u],4,1,um);
      if(o.gm) for(const zs of [-1,1]) K.surf((u,v)=>{ const x=(-Wx/2+Wx*u)*(o.gw||1); const yt=yf(x)-th; const yb=o.gy!==undefined?o.gy:ye-th; return [cx+x,yb+(Math.max(yb,yt)-yb)*v,cz+zs*(Lz/2-gi)]; },30,1,o.gm);
      if(o.rmat) K.b(cx,ye+H-.2,cz,o.rw||1,o.rh||.8,Lz+.2,o.rmat); return yf; };
    const BARKU=K.col(0x3b2d22,{roughness:.95});
    const PLK=tmat('iz_plank',256,(g,N,rr)=>{ g.fillStyle='#9d8566'; g.fillRect(0,0,N,N); for(let x=0;x<N;x+=32){ g.fillStyle='#86704f'; g.fillRect(x,0,2,N); } for(let i=0;i<3000;i++){ g.fillStyle=rr()<.5?'rgba(255,240,220,.06)':'rgba(40,30,20,.08)'; g.fillRect(rr()*N,rr()*N,1,6); } },0x9a8162,{roughness:.9});
    // ================= 배경(K.life): 야쿠모산 · 담 두 겹 · 팔족문 · 배전 · 소나무 참뱃길 =================
    LIFE(()=>{
      const ss=E.ss; const hf=(x,z)=>{ let h=E.peaks(x,z,[[-40,-330,420,260,150,1.25],[330,-180,230,260,95,1.3],[-380,-120,220,260,80,1.3]]); h+=E.fbm(x*.01,z*.01,3)*10*ss((Math.hypot(x,z+40)-90)/60); return h*ss((Math.hypot(x*1.1,z+10)-70)/80); };
      const TR=E.terrain(-1300,1300,-1300,1300,150,150,hf,(x,z,h,ny)=>{ if(h<.6) return [.72,.68,.6]; return E.mcol(x,z,h,ny,{low:2,lowc:[.5,.56,.4]}); });
      E.forest(E.scatter(-1000,1000,-1000,300,10,TR.h,(x,z,h)=>h>1.5&&Math.hypot(x,z)>60,(x,z,h)=>11+E.vn(x*.03,z*.03)*7,(x,z,h)=>E.r()<.55?1:(E.r()<.5?2:0)),{trunks:false});
      // 참뱃길 소나무 두 줄(남쪽)
      const PN=[]; for(let z=70;z<330;z+=13) for(const s of [-1,1]) PN.push([s*(11+E.r()*2),0,z+E.r()*3,10+E.r()*3,1]); E.forest(PN,{trunks:true});
      // 경내 바닥(자갈) · 참뱃길
      E.plane(E.MAS,0,.01,40,140,200); E.plane(E.BAK,0,.02,200,10,170);
      // 담(瑞垣·玉垣): 판벽 + 작은 지붕 — 안쪽 36 × 40, 바깥(회랑) 62 × 70
      const W=[], R=[]; const wall=(x0,z0,x1,z1,h,t,rw)=>{ const L=Math.hypot(x1-x0,z1-z0), ry=Math.atan2(x1-x0,z1-z0)+Math.PI/2; W.push(bx((x0+x1)/2,0,(z0+z1)/2,L,h,t,ry)); R.push(bx((x0+x1)/2,h,(z0+z1)/2,L+.4,.35,rw,ry)); };
      const ring=(w,d,zc,h,t,rw,gap)=>{ const x0=-w/2,x1=w/2,z0=zc-d/2,z1=zc+d/2; wall(x0,z0,x1,z0,h,t,rw); wall(x1,z0,x1,z1,h,t,rw); wall(x0,z0,x0,z1,h,t,rw); wall(x0,z1,-gap/2,z1,h,t,rw); wall(gap/2,z1,x1,z1,h,t,rw); };
      ring(44,50,3,2.6,.3,.9,6); ring(74,90,9,3.2,.5,1.6,9);
      merge(W,WD,false); merge(R,BARK,false);
      // 누문(안쪽 담 남쪽, 작은 2층 문) · 팔족문(바깥 담 남쪽)
      const gate=(z,w,d,h,rh)=>{ const P=[]; for(const sx of [-1,-.33,.33,1]) for(const sz of [-1,1]) P.push([sx*w/2,0,z+sz*d/2]); inst(cylG(.22,h,10,.2),WD2,P); K.b(0,h,z,w+.6,.5,d+.6,WD2); roofHF(0,h+.4,z,w+3,d+3,rh,{dt:1,mat:BARK,under:BARKU,gmat:WD,thk:.4,sori:.2,rmat:BARKU,rw:.7,rh:.5}); };
      gate(28,4.8,2.6,4.2,2.4); gate(54,7.4,3.2,4.6,3.2);
      // 배전(1959) — 남쪽, 맞배 큰 지붕(박공 남향)
      { const z=82; const P=[]; for(let i=-2;i<=2;i++) for(let j=-1;j<=1;j++) P.push([i*4,0,z+j*5.5]); inst(cylG(.3,6,10,.28),WD2,P); K.b(0,0,z,18,.7,13,K.col(0x8d8577)); K.b(0,.7,z-5.6,16,5.3,.3,WD); for(const s of [-1,1]) K.b(s*8,.7,z,.3,5.3,11,WD); K.b(0,6,z,17,.7,12,WD2); roofHF(0,6.5,z,21,17,7,{dt:1,mat:BARK,under:BARKU,gmat:WD,thk:.5,sori:.4,swap:true,rmat:BARKU,rw:1.1,rh:.8}); }
      // 담 밖 동서 긴 신사(十九社)
      for(const s of [-1,1]){ K.b(s*52,0,9,6,3,40,WD); roofHF(s*52,3,9,9,43,2.6,{dt:1,mat:BARK,under:BARKU,gmat:WD,thk:.35,sori:.15,swap:true,rmat:BARKU}); }
      // 돌등롱 몇 개
      const LT=[]; for(const z of [90,110,130]) for(const s of [-1,1]) LT.push(bx(s*7,0,z,.8,2.2,.8)); merge(LT,K.col(0x8c877c),false);
    });
    // ================= 본전 =================
    const FL=4.5, Wd=11, s3=Wd/2; // 마루 높이(추정), 평면 11 m
    K.layer(0); K.b(0,0,0,Wd+5.4,.45,Wd+5.4,K.col(0x8c877c,{roughness:.95})); // 낮은 돌 기단
    // 기둥 3 × 3 — 땅에서 처마까지, 가운데 심어주가 가장 굵음(우즈바시라 = 박공 가운데 기둥도 굵게)
    { const P=[], Pb=[]; for(const i of [-1,0,1]) for(const j of [-1,0,1]){ const big=(i===0&&j===0)?1.1:(i===0?1.0:.86); (big>=1?Pb:P).push([i*s3,.45,j*s3,0,big/.86,1,big/.86]); } inst(cylG(.43,FL+7.1,14,.43),WD2,P.concat(Pb)); }
    // 마루(툇마루 포함) · 난간
    K.layer(1); K.b(0,FL-.35,0,Wd+3.4,.35,Wd+3.4,WD2); K.b(0,FL-.75,0,Wd+3.6,.4,Wd+3.6,WDD);
    { const P=[]; const e=(Wd+3.2)/2; for(let t=-e;t<=e+.01;t+=1.2){ P.push([t,FL,e],[t,FL,-e],[e,FL,t],[-e,FL,t]); } inst(boxG(.12,.9,.12),WDD,P.filter(p=>!(p[2]>e-.1&&p[0]>1.4&&p[0]<4.2)),false); const G=[]; for(const [x,z,w,d] of [[0,-e,2*e,.14],[e,0,.14,2*e],[-e,0,.14,2*e],[-(e+1.4)/2+.7,e,e+1.4,.14],[(e+4.2)/2,e,e-4.2,.14]]) G.push(bx(x,FL+.85,z,w,.12,d)); merge(G,WDD); }
    // 벽(판벽) — 남쪽 동칸에 문, 서칸은 벽
    K.layer(2); const WH=6.6; K.b(0,FL,0,Wd-.3,WH,Wd-.3,PLK);
    K.b(s3/2,FL,s3+.02,2.6,3.4,.12,K.col(0x4a3a2a,{roughness:.8})); K.b(s3/2,FL+3.4,s3+.04,3.2,.3,.14,WDD);
    { const B=[]; for(const y of [FL+.15,FL+WH-.5]) for(const [x,z,w,d] of [[0,s3,Wd+.4,.35],[0,-s3,Wd+.4,.35],[s3,0,.35,Wd+.4],[-s3,0,.35,Wd+.4]]) B.push(bx(x,y,z,w,.45,d)); merge(B,WD2); }
    // 박공 가운데 굵은 기둥(우즈바시라)이 벽 밖으로 드러남
    for(const s of [-1,1]) K.c(0,FL,s*(s3+.15),.5,WH+3.2,WD2,14);
    // ================= 지붕: 박공이 남북(입구가 박공 쪽) — 노송나무 껍질, 두껍고 휜 지붕 =================
    K.layer(3); const yE=FL+WH-.1, Ew=Wd+5.6, Dw=Wd+5.2, RH=9.6; // 처마 약 11 m → 용마루 약 20.6 m
    gab(0,yE,0,Ew,Dw,RH,{p:1.3,thk:1.0,mat:BARK,under:BARKU,gm:PLK,gin:1.6,gw:.78,gy:yE-.2,rmat:BARKU,rw:1.5,rh:1.0});
    const yR=yE+RH; // 용마루 높이
    // 가쓰오기 3개(용마루 위 원통, 남북 방향 용마루를 가로질러 동서로 눕힘)
    for(const z of [-3.2,0,3.2]){ const c=new T.Mesh(new T.CylinderGeometry(.42,.42,2.6,14),BLK); c.rotation.z=Math.PI/2; c.position.set(0,yR+1.35,z); put(c); }
    // 치기(X자): 남·북 박공 끝에서 지붕 경사를 따라 올라가 용마루 위로 교차해 솟음(약 7.8 m)
    { const a=58*Math.PI/180; for(const zs of [-1,1]) for(const sx of [-1,1]){ const m=new T.Mesh(new T.BoxGeometry(7.8,.6,.32),BLK); m.position.set(sx*.7*Math.cos(a),yR+.5-.7*Math.sin(a),zs*(Ew/2-.1)); m.rotation.z=-sx*a; put(m); } }
    // ================= 계단(남쪽 동칸) + 계단 덮개 지붕 =================
    K.layer(1); { const xs=s3/2, n=15, run=.48, z0=(Wd+3.4)/2; const G=[]; for(let k=0;k<n;k++){ const h=FL-k*(FL/n); G.push(bx(xs,0,z0+(k+.5)*run,2.4,Math.max(.15,h-.05),run)); } for(const sx of [-1,1]) G.push(bx(xs+sx*1.35,0,z0+n*run/2,.25,1.1,n*run)); merge(G,WD2);
      const zt=z0+n*run, P=[[xs-1.5,0,zt-.2],[xs+1.5,0,zt-.2],[xs-1.5,FL-.4,z0+.3],[xs+1.5,FL-.4,z0+.3]]; inst(cylG(.16,1,8,.15),WD2,P.map((p,i)=>[p[0],p[1],p[2],0,1,i<2?6.2:3.4,1]));
      gab(xs,5.9,z0+3.0,7.4,4.6,1.6,{p:1.2,thk:.35,mat:BARK,under:BARKU,rmat:BARKU,rw:.4,rh:.3}); }
        // 정리: 기본 대지(평지 바닥·도로·잔디·가로수)는 빼고 사람만
    { const rt=K.bldg.parent, st=rt&&rt.children[0]; if(st&&st!==K.bldg&&st!==K.life) st.add=()=>st;
      const la=K.life.add.bind(K.life); K.life.add=(...o)=>{ o.forEach(m=>{ if(m&&m.material===K.M.people) la(m); }); return K.life; }; }

  }});
