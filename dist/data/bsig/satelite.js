__bsigFill({"satelite":function(K){
    // 출처: ArchDaily 「Architecture Classics: Torres de Satélite / Luis Barragán」(탑 5개, 가장 높은 것 52 m, 지붕 없는 속 빈 삼각 몸, 살짝 기운 네모난 콘크리트 판, 약 1 m 간격 가로 홈(굴뚝 공법), 처음 흰·노랑·황토색, 1968 주황, 1989 흰 둘·파랑·노랑·빨강, 2008 칠 벗기고 복원·조명, 1958년 3월 초 준공, 마리오 파니 의뢰) · 위키백과 영문 「Torres de Satélite」(가장 높은 52 m·가장 낮은 30 m, 처음 7개·200 m 탑 구상, 빨강·파랑·노랑·흰 둘, 바라간·레예스 페레이라·괴리츠) · Domus 「Between art and architecture: Torres de Satélite, 1958」(이등변 삼각형 평면이 남쪽을 향함, 철근 콘크리트를 나무 거푸집으로 약 1 m씩, 속 빔, 진입 대로가 둘러싼 광장)
    // 추정: 탑 다섯의 개별 높이(52·45·40·35·30 m)·삼각형 크기(밑변 5~7 m, 길이 11~14 m)·위치·회전, 벽 두께 0.35 m, 판 크기(64 m 정사각)와 기울기, 탑마다의 색(지금 사진 기준 빨강·파랑·노랑·흰 둘로 둠 — 출처마다 2008 복원 색 설명이 다름), 고속도로 차로 수·폭, 주변 주택가·언덕
    // 좌표: +z = 남쪽(고속도로를 따라 차가 다가오는 쪽), 고속도로(아니요 페리페리코)는 판 양옆으로 z 방향
    const T=K.T; const put=(m,cast)=>{ m.castShadow=cast!==false; m.receiveShadow=true; (K.cur||K.layer(0)).add(m); return m; };
    // --- 공용 헬퍼(이 build 안에서만): 인스턴스·병합·한옥 지붕면(roofHF: dt 0 우진각 · 0<dt<1 팔작 · 1 맞배) ---
    const inst=(geo,mat,items,cast,grp,fit)=>{ if(!items.length) return null; if(fit) geo=geo.clone(); const m=new T.InstancedMesh(geo,mat,items.length); m.frustumCulled=false; const M4=new T.Matrix4(),Q=new T.Quaternion(),S=new T.Vector3(),V=new T.Vector3(),Eu=new T.Euler(); items.forEach((it,i)=>{ V.set(it[0],it[1],it[2]); Eu.set(it[7]||0,it[3]||0,it[8]||0); Q.setFromEuler(Eu); S.set(it[4]||1,it[5]||1,it[6]||1); M4.compose(V,Q,S); m.setMatrixAt(i,M4); }); m.instanceMatrix.needsUpdate=true; if(fit){ if(!geo.boundingBox) geo.computeBoundingBox(); const gb=geo.boundingBox.clone(), bb=new T.Box3(); for(let i=0;i<items.length;i++){ m.getMatrixAt(i,M4); bb.union(gb.clone().applyMatrix4(M4)); } geo.boundingBox=bb; geo.boundingSphere=bb.getBoundingSphere(new T.Sphere()); } if(grp){ m.castShadow=!!cast; m.receiveShadow=true; grp.add(m); return m; } return put(m,cast); };
    const bx=(x,y,z,w,h,d,ry)=>{ const g=new T.BoxGeometry(w,h,d); if(ry) g.rotateY(ry); g.translate(x,y+h/2,z); return g; };
    const merge=(geos,mat,cast,grp)=>{ if(!geos.length) return null; let n=0; const G=geos.map(g=>g.index?g.toNonIndexed():g); for(const g of G) n+=g.attributes.position.count; const Pa=new Float32Array(n*3),Na=new Float32Array(n*3),Ua=new Float32Array(n*2); let o=0; for(const g of G){ Pa.set(g.attributes.position.array,o*3); Na.set(g.attributes.normal.array,o*3); if(g.attributes.uv) Ua.set(g.attributes.uv.array,o*2); o+=g.attributes.position.count; } const g=new T.BufferGeometry(); g.setAttribute('position',new T.BufferAttribute(Pa,3)); g.setAttribute('normal',new T.BufferAttribute(Na,3)); g.setAttribute('uv',new T.BufferAttribute(Ua,2)); const m=new T.Mesh(g,mat); if(grp){ m.castShadow=!!cast; m.receiveShadow=true; grp.add(m); return m; } return put(m,cast); };
    const cylG=(r,h,seg,r2)=>{ const g=new T.CylinderGeometry(r2===undefined?r*.9:r2,r,h,seg||10); g.translate(0,h/2,0); return g; };
    const boxG=(w,h,d)=>{ const g=new T.BoxGeometry(w,h,d); g.translate(0,h/2,0); return g; };
    const roofHF=(cx,ye,cz,E0,D,H,o)=>{ o=o||{}; const dt=o.dt||0, so=o.sori||0, thk=o.thk||.3, sw=!!o.swap, mt=o.mat, um=o.under||mt; const EE=sw?D:E0, DD=sw?E0:D; const R=Math.max(0,EE-DD*(1-dt));
      const g=t=>1-Math.pow(1-Math.min(1,Math.max(0,t)),1.7); const y0=ye+H*(1-g(dt));
      const yf=(a,b)=>{ const aa=Math.abs(a)/(EE/2), bb=Math.abs(b)/(DD/2); const ta=Math.abs(a)>R/2?(Math.abs(a)-R/2)/(DD/2)+dt:0; return ye+H*(1-g(Math.max(bb,ta)))+so*Math.pow(aa,3)*Math.pow(bb,3); };
      const P=(a,b,y)=>sw?[cx+b,y,cz+a,b/2,a/2]:[cx+a,y,cz+b,a/2,b/2];
      const sheet=(a0,a1,m,dy,n)=>K.surf((u,v)=>{ const a=a0+(a1-a0)*u, b=-DD/2+DD*v; return P(a,b,yf(a,b)+dy); },n,o.nv||12,m);
      const segs=(dt>0&&dt<1)?[[-EE/2,-R/2,8],[-R/2,R/2,20],[R/2,EE/2,8]]:[[-EE/2,EE/2,o.nu||32]];
      for(const [a0,a1,n] of segs){ sheet(a0,a1,mt,0,n); sheet(a0,a1,um,-thk,n); }
      K.surf((u,v)=>{ const s=u*4, k=Math.floor(s), f=s-k; let a,b; if(k===0){a=-EE/2+EE*f;b=-DD/2;} else if(k===1){a=EE/2;b=-DD/2+DD*f;} else if(k===2){a=EE/2-EE*f;b=DD/2;} else {a=-EE/2;b=DD/2-DD*f;} const y=yf(a,b); return P(a,b,y-thk+thk*v); },64,1,um);
      if(dt>0&&!o.nog){ for(const s of [-1,1]){ const a=s*R/2; K.surf((u,v)=>{ const b=-dt*DD/2+dt*DD*u; const yt=yf(a-s*.02,b), yb=y0-thk; return P(a-s*.05,b,yb+(yt-yb)*v); },12,1,o.gmat||um); } }
      if(R>.6&&o.ridge!==false) K.b(cx,ye+H-.15,cz,sw?(o.rw||.8):R+.5,o.rh||.5,sw?R+.5:(o.rw||.8),o.rmat||K.col(0x2b2a28)); return yf; };
    // 내림·추녀마루: roofHF가 돌려준 yf로 마루 선을 따라 작은 상자를 병합
    const hipLine=(yf,cx,cz,a0,b0,a1,b1,n,mat,w)=>{ const gs=[]; n=Math.max(n,Math.ceil(Math.hypot(a1-a0,b1-b0)/.2)); for(let k=0;k<=n;k++){ const t=k/n, a=a0+(a1-a0)*t, b=b0+(b1-b0)*t; gs.push(bx(cx+a,yf(a,b)-.12,cz+b,w||.42,.34,w||.42)); } return merge(gs,mat); };
    // 질감 상자: 텍스처 한 장이 tm m를 덮도록 UV를 면 크기에 맞춤(석축·담)
    const tbox=(x,y,z,w,h,d,mat,tm,ry)=>{ const g=new T.BoxGeometry(w,h,d); const uv=g.attributes.uv; const dims=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]]; for(let f=0;f<6;f++) for(let i=0;i<4;i++){ const k=f*4+i; uv.setXY(k,uv.getX(k)*dims[f][0]/tm+(x*.13%1),uv.getY(k)*dims[f][1]/tm); } const m=new T.Mesh(g,mat); m.position.set(x,y+h/2,z); if(ry) m.rotation.y=ry; return put(m); };
    // ---- 배경·바닥(v15): 캔버스 질감 · 높이장 지형(K.life — bbox 밖) · 인스턴스 숲 · 뷰어 기본 바닥 숨김 ----
    const E=(()=>{ const TT=T; let sd=131; const r=()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; };
      const C=(typeof window!=='undefined')?(window.__kTex15||(window.__kTex15={})):{};
      const tex=(key,px,draw)=>{ if(C[key]) return C[key]; if(typeof document==='undefined') return null; const cv=document.createElement('canvas'); cv.width=cv.height=px; const g=cv.getContext('2d'); let s=31; const rr=()=>{ s=(s*16807)%2147483647; return s/2147483647; }; draw(g,px,rr); const t=new TT.CanvasTexture(cv); t.wrapS=t.wrapT=TT.RepeatWrapping; t.encoding=TT.sRGBEncoding; t.anisotropy=8; return C[key]=t; };
      // 막돌·다듬돌 석축(2 m 한 장) — 돌 크기·색이 제각각, 줄눈 어둡게
      const wallTex=(key,base,tones,rowH,wMin,wMax)=>tex(key,512,(g,N,rr)=>{ g.fillStyle=base; g.fillRect(0,0,N,N); let y=0; while(y<N){ let h=Math.round(rowH*(.7+rr()*.6)); if(N-y<rowH*.6) h=N-y; let x=-rr()*wMax; while(x<N){ const w=wMin+rr()*(wMax-wMin); const j=()=>(rr()-.5)*12; g.fillStyle=tones[Math.floor(rr()*tones.length)]; for(const ox of [0,-N,N]){ g.beginPath(); g.moveTo(ox+x+4+j(),y+3+j()); g.lineTo(ox+x+w*.5+j(),y+2+j()); g.lineTo(ox+x+w-4+j(),y+4+j()); g.lineTo(ox+x+w-3+j(),y+h*.5+j()); g.lineTo(ox+x+w-4+j(),y+h-3+j()); g.lineTo(ox+x+w*.45+j(),y+h-2+j()); g.lineTo(ox+x+3+j(),y+h-4+j()); g.lineTo(ox+x+2+j(),y+h*.5+j()); g.closePath(); g.fill(); g.fillStyle='rgba(255,255,255,.07)'; g.fillRect(ox+x+6,y+5,w-14,3); } x+=w; } y+=h; } for(let i=0;i<5000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.09)':'rgba(30,28,24,.12)'; g.fillRect(rr()*N,rr()*N,1.6,1.6); } for(let i=0;i<40;i++){ g.fillStyle='rgba(70,90,50,.10)'; g.beginPath(); g.arc(rr()*N,rr()*N,6+rr()*18,0,7); g.fill(); } });
      const masTex=()=>tex('mas15',512,(g,N,rr)=>{ g.fillStyle='#cdbf9e'; g.fillRect(0,0,N,N); const cs=['#bfae88','#dacfb4','#ae9d77','#9c8d6f','#c8b997']; for(let i=0;i<7000;i++){ g.fillStyle=cs[Math.floor(rr()*cs.length)]; const z=rr()<.85?1.2:2.4; g.fillRect(rr()*N,rr()*N,z,z); } });
      const tmat=(t,hex,o)=>{ const oo=Object.assign({},o||{}); delete oo.tint; const m=new TT.MeshStandardMaterial(Object.assign({color:t?0xffffff:hex,map:t||null,roughness:.95},oo)); m.color.convertSRGBToLinear(); if(t&&o&&o.tint) m.color.setHex(o.tint).convertSRGBToLinear(); return m; };
      const axis=(R,n,k,c)=>{ const L=[]; for(let i=0;i<=n;i++){ const t=-1+2*i/n; L.push((c||0)+R*Math.sinh(k*t)/Math.sinh(k)); } return L; };
      const terrain=(x0,x1,z0,z1,nx,nz,hf,cf,hole)=>{
        const ax=(a0,a1,n,e)=>{ const L=[]; for(let i=0;i<=n;i++) L.push(a0+(a1-a0)*i/n); if(e) e.forEach(v=>{ if(v>a0&&v<a1) L.push(v); }); L.sort((a,b)=>a-b); return L.filter((v,i)=>i===0||v-L[i-1]>.01); };
        const XS=Array.isArray(nx)?nx:ax(x0,x1,nx,hole&&[hole[0],hole[1]]), ZS=Array.isArray(nz)?nz:ax(z0,z1,nz,hole&&[hole[2],hole[3]]); const W=XS.length, H=ZS.length, n=W*H; const Y=new Float32Array(n), P=new Float32Array(n*3), N=new Float32Array(n*3), Cc=new Float32Array(n*3);
        for(let j=0;j<H;j++) for(let i=0;i<W;i++){ const k=j*W+i, x=XS[i], z=ZS[j]; Y[k]=hf(x,z); P[k*3]=x; P[k*3+1]=Y[k]; P[k*3+2]=z; }
        const lc=v=>v<.04045?v*.0773993808:Math.pow(v*.9478672986+.0521327014,2.4);
        for(let j=0;j<H;j++) for(let i=0;i<W;i++){ const k=j*W+i, i0=Math.max(0,i-1), i1=Math.min(W-1,i+1), j0=Math.max(0,j-1), j1=Math.min(H-1,j+1); const hx=(Y[j*W+i1]-Y[j*W+i0])/(XS[i1]-XS[i0]), hz=(Y[j1*W+i]-Y[j0*W+i])/(ZS[j1]-ZS[j0]); const L=Math.sqrt(hx*hx+1+hz*hz); N[k*3]=-hx/L; N[k*3+1]=1/L; N[k*3+2]=-hz/L; const v=cf(P[k*3],P[k*3+2],Y[k],1/L); Cc[k*3]=lc(v[0]); Cc[k*3+1]=lc(v[1]); Cc[k*3+2]=lc(v[2]); }
        const I=[]; for(let j=0;j<H-1;j++) for(let i=0;i<W-1;i++){ if(hole){ const cx=(XS[i]+XS[i+1])/2, cz=(ZS[j]+ZS[j+1])/2; if(cx>hole[0]&&cx<hole[1]&&cz>hole[2]&&cz<hole[3]) continue; } const a=j*W+i, b=a+1, c=a+W, d=c+1; I.push(a,c,b,b,c,d); }
        const g=new TT.BufferGeometry(); g.setAttribute('position',new TT.BufferAttribute(P,3)); g.setAttribute('normal',new TT.BufferAttribute(N,3)); g.setAttribute('color',new TT.BufferAttribute(Cc,3)); g.setIndex(new TT.BufferAttribute(new Uint32Array(I),1)); g.computeBoundingSphere();
        const m=new TT.Mesh(g,new TT.MeshStandardMaterial({vertexColors:true,roughness:1})); m.receiveShadow=true; m.castShadow=false; K.life.add(m);
        const bs=(A,v)=>{ let lo=0, hi=A.length-2; if(v<=A[0]) return 0; if(v>=A[hi+1]) return hi; while(lo<hi){ const md=(lo+hi+1)>>1; if(A[md]<=v) lo=md; else hi=md-1; } return lo; };
        m.h=(x,z)=>{ const i=bs(XS,x), j=bs(ZS,z); const u=Math.min(1,Math.max(0,(x-XS[i])/(XS[i+1]-XS[i]))), v=Math.min(1,Math.max(0,(z-ZS[j])/(ZS[j+1]-ZS[j]))); const a=Y[j*W+i], b=Y[j*W+i+1], c=Y[(j+1)*W+i], d=Y[(j+1)*W+i+1]; return (a*(1-u)+b*u)*(1-v)+(c*(1-u)+d*u)*v; }; return m; };
      const mergeG=gs=>{ const G=gs.map(g=>g.index?g.toNonIndexed():g); let n=0; for(const g of G) n+=g.attributes.position.count; const P=new Float32Array(n*3), N=new Float32Array(n*3); let o=0; for(const g of G){ P.set(g.attributes.position.array,o*3); N.set(g.attributes.normal.array,o*3); o+=g.attributes.position.count; } const g=new TT.BufferGeometry(); g.setAttribute('position',new TT.BufferAttribute(P,3)); g.setAttribute('normal',new TT.BufferAttribute(N,3)); return g; };
      const crownG=[ (()=>{ const a=new TT.IcosahedronGeometry(.5,1); a.scale(1,.78,1); a.translate(0,.62,0); const b=new TT.IcosahedronGeometry(.3,0); b.translate(.22,.78,.1); return mergeG([a,b]); })(),
        (()=>{ const a=new TT.IcosahedronGeometry(.5,0); a.scale(1.15,.42,1.0); a.translate(0,.82,0); const b=new TT.IcosahedronGeometry(.32,0); b.scale(1.1,.45,1); b.translate(-.25,.66,.12); return mergeG([a,b]); })(),
        (()=>{ const a=new TT.ConeGeometry(.36,.62,7); a.translate(0,.55,0); const b=new TT.ConeGeometry(.26,.45,7); b.translate(0,.85,0); return mergeG([a,b]); })(),
        (()=>{ const a=new TT.CylinderGeometry(.05,.05,1,5); a.translate(0,.5,0); const b=new TT.ConeGeometry(.16,.5,5); b.translate(0,.95,0); return mergeG([a,b]); })() ];
      const trunkG=(()=>{ const g=new TT.CylinderGeometry(.03,.05,.6,5); g.translate(0,.3,0); return g; })();
      const LEAF=[['#46663a','#567a43','#3a5833','#62824a','#4d6e3e'],['#34502f','#3f5d36','#2e482b','#4a6739'],['#2a432b','#344f33','#243a25'],['#6f8f45','#7c9a4c','#5f8040','#86a356']];
      // items [x,y,z,h,kind(0 활엽·1 소나무·2 침엽·3 대나무), tone, 폭배율]
      const forest=(items,o)=>{ o=o||{}; const byK=[[],[],[],[]]; items.forEach(it=>byK[it[4]||0].push(it)); const M4=new TT.Matrix4(), Qt=new TT.Quaternion(), V=new TT.Vector3(), Sc=new TT.Vector3(), Eu=new TT.Euler(), c=new TT.Color(); const out=[];
        byK.forEach((L,k)=>{ if(!L.length) return; const cm=new TT.MeshStandardMaterial({color:0xffffff,roughness:.92,flatShading:true}); const im=new TT.InstancedMesh(crownG[k],cm,L.length); const tm=(o.trunks!==false&&k!==3)?new TT.InstancedMesh(trunkG,K.M.trunk,L.length):null;
          L.forEach((it,i)=>{ const h=it[3], w=h*(it[6]||1)*(k===3?.35:1); Eu.set(k===3?(((it[0]*3.1)%1)-.5)*.12:0,(it[0]*13.1+it[2]*7.7)%6.28,0); Qt.setFromEuler(Eu); V.set(it[0],it[1],it[2]); Sc.set(w,h,w); M4.compose(V,Qt,Sc); im.setMatrixAt(i,M4); if(tm) tm.setMatrixAt(i,M4); const P=(o.pal&&o.pal[k])||LEAF[k]; const t=it[5]===undefined?((it[0]*.37+it[2]*.61)%1+1)%1:it[5]; c.set(P[Math.floor(t*P.length)%P.length]).convertSRGBToLinear(); im.setColorAt(i,c); });
          im.instanceMatrix.needsUpdate=true; if(im.instanceColor) im.instanceColor.needsUpdate=true; im.castShadow=!!o.cast; im.receiveShadow=true; (o.grp||K.life).add(im); out.push(im); if(tm){ tm.instanceMatrix.needsUpdate=true; tm.castShadow=!!o.cast; (o.grp||K.life).add(tm); } }); return out; };
      const scatter=(x0,x1,z0,z1,sp,hf,ok,hs,kind)=>{ const L=[]; for(let z=z0;z<z1;z+=sp) for(let x=x0;x<x1;x+=sp){ const xx=x+(r()-.5)*sp*.9, zz=z+(r()-.5)*sp*.9; const h=hf(xx,zz); if(ok&&!ok(xx,zz,h)) continue; const s=hs?hs(xx,zz,h):sp*1.2; const kd=typeof kind==='function'?kind(xx,zz,h):(kind===undefined?(r()<.45?1:0):kind); L.push([xx,h-s*.08,zz,s*(.8+r()*.45),kd,r(),.85+r()*.4]); } return L; };
      const hsh=(x,z)=>{ let n=Math.imul(x|0,374761393)+Math.imul(z|0,668265263)|0; n=Math.imul(n^(n>>>13),1274126177); return ((n^(n>>>16))>>>0)/4294967296; };
      const vn=(x,z)=>{ const xi=Math.floor(x), zi=Math.floor(z), xf=x-xi, zf=z-zi; const u=xf*xf*(3-2*xf), v=zf*zf*(3-2*zf); const a=hsh(xi,zi), b=hsh(xi+1,zi), c=hsh(xi,zi+1), d=hsh(xi+1,zi+1); return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v; };
      const fbm=(x,z,o)=>{ let s=0, a=.5, f=1; for(let i=0;i<(o||4);i++){ s+=a*vn(x*f,z*f); a*=.5; f*=2.03; } return s; };
      const ridged=(x,z)=>{ let s=0,a=.5,f=1; for(let i=0;i<3;i++){ s+=a*(1-Math.abs(vn(x*f,z*f)*2-1)); a*=.5; f*=2.1; } return s; };
      const ss=t=>{ t=Math.min(1,Math.max(0,t)); return t*t*(3-2*t); };
      const peaks=(x,z,pk)=>{ let h=0; for(let i=0;i<pk.length;i++){ const q=pk[i]; const ax=(x-q[0])/q[2], az=(z-q[1])/q[3]; const d2=ax*ax+az*az; if(d2<1){ const d=Math.sqrt(d2); const e=1-ss(d); h=Math.max(h,q[4]*Math.pow(e,q[5]||1.3))+q[4]*.04*(1-d)*(1-d); } } return h; };
      // 산색: 숲 녹색 변주 + 급경사 바위 + 거리에 따라 푸른 대기색(겹겹 능선)
      const mcol=(x,z,h,ny,o)=>{ o=o||{}; const n=fbm(x*.02,z*.02,2), m=vn(x*.006+5,z*.006); let c=[.2+.07*n,.29+.08*n,.16+.05*n]; if(m>.6) c=[c[0]*.85+.05,c[1]*.9+.04,c[2]*.85]; const rock=(o.cliff||0)*ss((.62-ny)/.14); if(rock>0){ const rc=[.55+.08*n,.53+.07*n,.49+.06*n]; c=c.map((v,i)=>v+(rc[i]-v)*Math.min(1,rock)); } if(o.far){ const d=Math.hypot(x-(o.cx||0),z-(o.cz||0)); const f=ss((d-o.far)/(o.farW||700))*.62; const bc=o.haze||[.62,.69,.76]; c=c.map((v,i)=>v+(bc[i]-v)*f); } return c; };
      // 뷰어 기본 대지(잔디판·길)를 이 모형이 떠 있는 동안만 숨김(다른 모형으로 바뀌면 원상)
      const own=()=>{ const root=K.bldg.parent; if(!root) return; const site=root.children[0]; if(!site||site===K.bldg||site===K.life||!site.isGroup) return; const mk=new TT.Object3D(); K.life.add(mk); const on=()=>mk.parent===K.life&&!!K.life.parent&&K.life.visible;
        const hide=o=>{ try{ Object.defineProperty(o,'visible',{configurable:true,get(){ return !on(); },set(v){}}); }catch(e){} }; site.children.forEach(hide); const add0=site.add; site.add=function(...a){ if(mk.parent===K.life&&K.life.parent) a.forEach(hide); return add0.apply(this,a); }; };
      // 물(계곡·강): 반사·투명 — 지형 위 평면 또는 폴리곤
      const WATER=new TT.MeshStandardMaterial({color:0x4f7d8c,roughness:.05,metalness:.02,transparent:true,opacity:.86}); WATER.color.convertSRGBToLinear();
      return {axis,r,tex,wallTex,masTex,tmat,terrain,forest,scatter,fbm,ridged,vn,ss,peaks,mcol,own,WATER,mergeG}; })();
    // 렌더러가 build 뒤에 K.life에 더하는 기본 소품(벤치·화분·볼라드·일반 나무, keep=0이면 사람까지)을 숨김 — 이 모형의 맥락은 직접 지음
    const tidy=keep=>{ const L=K.life, add0=L.add; L.add=function(...a){ a.forEach(o=>{ if(keep&&o.isMesh&&!o.isInstancedMesh&&o.material===K.M.people) return; o.visible=false; }); return add0.apply(this,a); }; };
    { const LM=[K.M.leaf1,K.M.leaf2,K.M.leaf3,K.M.trunk]; K.life.children.slice().forEach(o=>{ if(o.isMesh&&LM.includes(o.material)) o.visible=false; }); }
    const GR=E.tex('sat_gr',64,(g,N,rr)=>{ g.fillStyle='#fff'; g.fillRect(0,0,N,N); for(let i=0;i<500;i++){ g.fillStyle=rr()<.5?'rgba(0,0,0,.05)':'rgba(255,255,255,.4)'; g.fillRect(rr()*N,rr()*N,1+rr()*2,1); } g.fillStyle='rgba(0,0,0,.28)'; g.fillRect(0,N-4,N,3); g.fillStyle='rgba(255,255,255,.5)'; g.fillRect(0,N-1,N,1); });
    const TM=hex=>E.tmat(GR,hex,{tint:hex,roughness:.85});
    const COLS={w:0xeeeae2,r:0xc8322b,y:0xe9b72a,b:0x2c5aa8};
    // ---------- 0: 땅·고속도로·판 ----------
    K.layer(0); E.own();
    const hf=(x,z)=>{ const d=Math.hypot(x,z); return Math.max(0,(E.fbm(x*.002+4,z*.002,3)-.45)*90*E.ss((d-700)/900)); };
    E.terrain(0,0,0,0,E.axis(2600,90,3.4,0),E.axis(2600,90,3.4,0),hf,(x,z,h)=>{ const n=E.vn(x*.02,z*.02); const g=h>8?[.36,.4,.28]:(n<.5?[.52,.5,.45]:[.46,.47,.38]); return g; });
    // 고속도로: 판 양옆 본선 + 가장자리 측도, 차선 표시
    { const AS=K.col(0x3d3d40,{roughness:.95}), LN=K.col(0xe9e6dc,{roughness:.8}); const rd=[], ln=[];
      for(const s of [-1,1]){ rd.push(bx(s*58,0,0,30,.06,2400)); rd.push(bx(s*84,0,0,12,.06,2400)); for(const dx of [-7.5,0,7.5]) for(let z=-1180;z<1180;z+=12) ln.push(bx(s*58+dx,.07,z,.18,.02,5)); ln.push(bx(s*73.6,.07,0,.3,.02,2400)); ln.push(bx(s*42.4,.07,0,.3,.02,2400)); }
      merge(rd,AS,false,K.life); merge(ln,LN,false,K.life);
      // 중앙 섬 녹지 띠(판 앞뒤로 이어짐)
      const gs=[]; gs.push(bx(0,0,-640,82,.08,1200)); gs.push(bx(0,0,640,82,.08,1200)); merge(gs,K.col(0x6f7d4a,{roughness:1}),false,K.life);
      const kb=[]; for(const s of [-1,1]) kb.push(bx(s*42,0,0,.5,.6,2400)); merge(kb,K.col(0xbdb8ad,{roughness:.9}),false,K.life);
      // 차(인스턴스)
      const cars=[]; for(let i=0;i<120;i++){ const s=E.r()<.5?-1:1, lane=[-11,-3.7,3.7,11][Math.floor(E.r()*4)]; const z=-700+E.r()*1400; if(Math.abs(z)<30&&E.r()<.5) continue; cars.push([s*58+lane,0,z,0,1,1,1]); }
      const cg=E.mergeG([bx(0,.25,0,1.8,.75,4.4),bx(0,1.0,-.2,1.6,.55,2.4)]); const cm=new T.MeshStandardMaterial({color:0xffffff,roughness:.4,metalness:.3}); const im=inst(cg,cm,cars,false,K.life); const c=new T.Color(); const pal=[0xd8d8d8,0x2a2c33,0x8a1f1f,0x5a6b80,0xb9b4a6,0xf0f0ee]; cars.forEach((_,i)=>{ c.setHex(pal[i%pal.length]).convertSRGBToLinear(); im.setColorAt(i,c); }); im.instanceColor.needsUpdate=true; }
    // 살짝 기운 네모난 콘크리트 판(뒤쪽이 약 1.2 m 높음) + 판 가장자리
    K.layer(1);
    const SL=64, tilt=1.2/SL; const slabY=z=>(SL/2-z)*tilt*.5+.05;
    { const g=new T.BoxGeometry(SL,1,SL,1,1,1); const p=g.attributes.position; for(let i=0;i<p.count;i++){ const y=p.getY(i), z=p.getZ(i); p.setY(i,y>0?slabY(z):-.5); } g.computeVertexNormals(); const uv=g.attributes.uv; for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*SL/4,uv.getY(i)*SL/4);
      const CT=E.tmat(E.tex('sat_sl',128,(g2,N,rr)=>{ g2.fillStyle='#b9b3a8'; g2.fillRect(0,0,N,N); for(let i=0;i<1600;i++){ g2.fillStyle=rr()<.5?'rgba(90,80,70,.08)':'rgba(255,255,255,.12)'; g2.fillRect(rr()*N,rr()*N,2,2); } g2.fillStyle='rgba(80,75,70,.35)'; g2.fillRect(0,0,N,1.5); g2.fillRect(0,0,1.5,N); }),0xb9b3a8);
      put(new T.Mesh(g,CT),false); }
    // ---------- 2: 다섯 탑 — 속 빈 이등변 삼각기둥(지붕 없음) ----------
    K.layer(2);
    // [x, z, 밑변 b, 길이 L, 높이, 회전(라디안, 0이면 꼭짓점이 남쪽 +z), 색]
    const TW=[[-9,-10,7,14,52,.15,'w'],[6,-4,6.5,13,45,-.35,'r'],[15,-17,6,12,40,.4,'y'],[-19,6,5.5,11.5,35,-.1,'b'],[-2,14,5,11,30,.55,'w']];
    for(const [x,z,b,L,h,ry,ck] of TW){
      const y0=slabY(z)-.1; const th=.35;
      // 평면 삼각형(로컬): 꼭짓점 (0,+2L/3) 쪽이 남쪽, 밑변 양끝 (±b/2,-L/3)
      const P=[[0,2*L/3],[-b/2,-L/3],[b/2,-L/3]]; const cx=0, cy=0; const k=1-th*3/(b*.9);
      const mat=TM(COLS[ck]); const ca=Math.cos(ry), sa=Math.sin(ry); const W=q=>[x+q[0]*ca+q[1]*sa, z-q[0]*sa+q[1]*ca];
      const inn=P.map(q=>[q[0]*k,q[1]*k]);
      for(let e=0;e<3;e++){ const A=W(P[e]), B=W(P[(e+1)%3]); const len=Math.hypot(B[0]-A[0],B[1]-A[1]); const mx=(A[0]+B[0])/2, mz=(A[1]+B[1])/2; const nx=-(B[1]-A[1])/len, nz=(B[0]-A[0])/len; const cxw=W([0,0]); const sgn=((cxw[0]-mx)*nx+(cxw[1]-mz)*nz)>0?1:-1;
        const g=new T.BoxGeometry(len+th*.6,h,th); const uv=g.attributes.uv; const dm=[[th,h],[th,h],[len,th],[len,th],[len,h],[len,h]]; for(let f=0;f<6;f++) for(let i=0;i<4;i++){ const kk=f*4+i; uv.setXY(kk,uv.getX(kk)*dm[f][0]+e*.37,uv.getY(kk)*dm[f][1]); }
        const m=new T.Mesh(g,mat); m.position.set(mx+nx*sgn*th/2,y0+h/2,mz+nz*sgn*th/2); m.rotation.y=-Math.atan2(B[1]-A[1],B[0]-A[0]); put(m); }
      // 안쪽 그늘(속 빈 탑 위에서 내려다볼 때 어둡게) — 바닥 판
      const fl=new T.Shape(); fl.moveTo(inn[0][0],-inn[0][1]); fl.lineTo(inn[1][0],-inn[1][1]); fl.lineTo(inn[2][0],-inn[2][1]); const fg=new T.ShapeGeometry(fl); fg.rotateX(-Math.PI/2); fg.rotateY(ry); fg.translate(x,y0+.25,z); put(new T.Mesh(fg,K.col(0x4a4640,{roughness:1})),false);
    }
    // 사람(크기 비교, 판 위)
    { const pp=[]; for(const [x,z] of [[2,22],[4,23],[-12,25],[20,4],[-25,-12],[10,26]]) pp.push([x,slabY(z),z,E.r()*6,1,1,1]); inst(E.mergeG([bx(0,0,0,.42,1.1,.3),bx(0,1.1,0,.5,.55,.32),bx(0,1.65,0,.22,.24,.22)]),K.col(0x3d4a6a,{roughness:.9}),pp); }
    // ---------- 배경: 시우다드 사텔리테 주택가(낮은 집) · 가로수 · 언덕 숲 ----------
    { const hs=[]; for(let i=0;i<900;i++){ const x=-1100+E.r()*2200, z=-1100+E.r()*2200; if(Math.abs(x)<100) continue; const a=Math.atan2(z,x); if(Math.hypot(x,z)<380&&a>1.0&&a<2.15) continue; const w=9+E.r()*14, d=9+E.r()*14, h=5+E.r()*(E.r()<.1?20:6); hs.push([x,hf(x,z),z,E.r()*.3,w,h,d]); }
      const cm=new T.MeshStandardMaterial({color:0xffffff,roughness:.9}); const im=inst(boxG(1,1,1),cm,hs,false,K.life); const c=new T.Color(); const pal=[0xd9cdb8,0xc7b59a,0xe4ddd0,0xb8a184,0xcfc2ad,0xa99682,0xd5c3a5]; hs.forEach((_,i)=>{ c.setHex(pal[i%pal.length]).convertSRGBToLinear(); im.setColorAt(i,c); }); im.instanceColor.needsUpdate=true;
      E.forest(E.scatter(-1000,1000,-1000,1000,13,hf,(x,z)=>{ if(Math.abs(x)<92&&Math.abs(z)<60) return false; if(Math.abs(x)>40&&Math.abs(x)<92) return false; const a=Math.atan2(z,x); if(Math.hypot(x,z)<300&&a>1.0&&a<2.15) return false; return E.r()<.3; },()=>7+E.r()*6,(x,z,h)=>h>6?(E.r()<.6?2:0):(E.r()<.25?2:0)),{});
      // 섬 녹지의 가로수(판에서 떨어진 곳)
      const st=[]; for(let z=-500;z<=500;z+=22){ if(Math.abs(z)<70) continue; for(const x of [-30,30]) st.push([x+(E.r()-.5)*4,0,z,9+E.r()*3,0]); } E.forest(st,{}); }
    tidy(1);
  }});
