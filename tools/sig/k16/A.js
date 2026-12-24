const BSIG_PATCH={
 paldalmun:{dims:"수원 화성의 남문 · 1794(정조 18) 화성 쌓기 시작 → 1796(정조 20) 완성 · 홍예석·무사석 석축 위 중층 문루, 정면 5칸 × 측면 2칸 · 우진각 지붕(마루에 양성·잡상) · 다포(아래층 내삼출목·외이출목, 위층 내외 삼출목) · 문 밖 반원 옹성(전돌, 높이 약 5 m, 위 안너비 3.28 m) — 가운데 홍예문과 오성지, 위에 1칸 누각 · 2013 해체 보수 · 1964 보물",desc:"팔달문은 정조가 쌓은 수원 화성의 남쪽 문이에요. 돌로 쌓은 석축 가운데 무지개 모양 홍예를 내고, 그 위에 정면 5칸·옆면 2칸짜리 2층 문루를 올렸어요. 지붕은 네 면이 모두 경사진 우진각 지붕이고, 마루에는 하얀 양성을 바르고 잡상을 얹었어요. 문 밖에는 벽돌로 쌓은 반달 모양 옹성이 한 번 더 감싸서, 적이 성문에 바로 다가오지 못하게 했어요. 옹성 가운데에도 문루와 줄을 맞춘 홍예문이 있고, 그 위에는 물을 쏟아 불을 끄는 구멍 다섯 개(오성지)가 있어요. 예전에는 양옆으로 성벽과 적대가 이어졌지만 길을 내며 헐려, 지금은 차들이 둘러 도는 길 한가운데 문만 섬처럼 서 있어요.",feats:["홍예 하나를 낸 석축 위 2층 문루 — 정면 5칸·옆면 2칸","네 면이 경사진 우진각 지붕과 하얀 양성 마루","문 밖을 감싸는 벽돌 반원 옹성과 가운데 홍예문","옹성 문 위 오성지(구멍 다섯 개)와 작은 1칸 누각","성벽이 끊겨 길 한가운데 섬처럼 남은 성문"],see:["옹성 밖 남쪽 길에서 올려다본 2층 문루","북쪽 시장 거리에서 본 홍예와 문루","위에서 본 반달 옹성과 둘레 길"],plan:{"w":100,"d":100,"walls":[[-13,-5.5,26,11]],"circles":[[0,5.5,17]],"notes":[[0,0,"팔달문(홍예)"],[0,26,"옹성 홍예문"],[0,-30,"성 안(북) · 시장"],[-40,-20,"팔달산 쪽"]],"grid":5},sec:{"h":19,"d":11,"hanok":2},eye:{"az":1.38,"el":0.08,"dist":0.78,"cy":7.5,"cx":0,"cz":6},thumb:{"c":[0,7],"y":7,"r":36,"az":1.12,"el":0.32},build(K){
// 출처: 한국민족문화대백과 「수원 팔달문」(정면 5칸·측면 2칸 중층, 우진각, 마루 양성·잡상, 홍예석·무사석 석축, 석축 양쪽 오르는 계단, 문 밖 반원형 전돌 옹성 높이 약 5 m·상부 안너비 3.28 m·凸자 여장·총안·현안, 옹성 남쪽 가운데 문루 홍예와 축을 맞춘 홍예·위에 오성지·안에 정면·측면 1칸 누각, 무사석 양끝 동서 적대는 도로 개설 때 성벽과 함께 헐림, 다포 — 아래층 내삼출목·외이출목, 위층 내외 삼출목, 1794 착공·1796 완성, 1920~30·1975 수리, 1964 보물) · 한국학중앙연구원 디지털인문학 위키 「수원 화성 - 팔달문」(장안문과 같은 규모·형식, 문 밖 항아리 모양 옹성 가운데 출입문, 2013 해체·수리)
// 추정: 석축 폭 26 m·깊이 11 m·높이 6 m, 홍예 폭 4.6 m·높이 5.6 m, 문루 칸 폭(정면 19.6 m·측면 7 m)·층 높이·지붕 높이, 옹성 반지름 약 17 m(바깥)·두께, 옹성 홍예 크기, 위 1칸 누각 크기, 남은 성벽 토막 길이(양쪽 약 6 m), 둘레 길 폭·섬 크기, 주변 상가 높이, 팔달산 위치·높이. 모형 정면(+z)=옹성(남쪽)
    K.life.children.slice().forEach(o=>{ o.traverse(q=>{ if(q.isMesh&&[K.M.leaf1,K.M.leaf2,K.M.leaf3,K.M.trunk].includes(q.material)) q.visible=false; }); }); // 렌더러 기본 나무(원점) 숨김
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
      if(dt>0){ for(const s of [-1,1]){ const a=s*R/2; K.surf((u,v)=>{ const b=-dt*DD/2+dt*DD*u; const yt=yf(a-s*.02,b), yb=y0-thk; return P(a-s*.05,b,yb+(yt-yb)*v); },12,1,o.gmat||um); } }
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
      const tmat=(t,hex,o)=>{ const m=new TT.MeshStandardMaterial(Object.assign({color:t?0xffffff:hex,map:t||null,roughness:.95},o||{})); m.color.convertSRGBToLinear(); if(t&&o&&o.tint) m.color.setHex(o.tint).convertSRGBToLinear(); return m; };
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
    // ===== K7 한옥·도시 키트(이 build 안에서만): 재료 · 전각(hall7) · 담(wall7) · 지형(site7) · 도시 블록(blocks7) · 마을 인스턴스(village7) =====
    const C7={WD:K.col(0x7a5f47,{roughness:.88}),WDL:K.col(0x9c7d5c,{roughness:.88}),WDD:K.col(0x55432f,{roughness:.9}),WH:K.col(0xece5d4,{roughness:.97}),PAPER:K.col(0xf1ead8,{roughness:.95}),RED:K.col(0x8a3a2a,{roughness:.82}),GRN:K.col(0x2e6a5c,{roughness:.8}),BLU:K.col(0x2d5470,{roughness:.8}),YEL:K.col(0xc9a24a,{roughness:.8}),GW:K.M.giwa,RU:K.col(0x5c4b3c),RUD:K.col(0x356a60,{roughness:.85}),DR:K.col(0x2d2b28),ST:K.col(0xaaa395,{roughness:.95}),ST2:K.col(0x8c8679,{roughness:.95}),GRAN:K.col(0xc7c2b6,{roughness:.9}),MUD:K.col(0xb99f7a,{roughness:1}),TH:K.col(0xbfa36c,{roughness:1}),BRK:K.col(0x8e4a35,{roughness:.9}),CONC:K.col(0xb9b5ad,{roughness:.9}),BAS:K.col(0x4a4642,{roughness:.95}),ASP:K.col(0x55575a,{roughness:.95}),GRS:K.col(0x6f8a4e,{roughness:1})};
    const STW=E.tmat(E.wallTex('k7_wall','#6a5d4c',['#9b8f7c','#a99c86','#8b7f6c','#b3a58e','#7f7563','#c0b39a'],56,46,110),0xa59a86,{tint:0xdcd2c0});
    const ASH=E.tmat(E.wallTex('k7_ash','#8e8a82',['#c9c4b8','#bdb8ac','#d3cec2','#b4afa3'],120,160,260),0xc7c2b6,{tint:0xe6e1d6}); // 다듬은 화강석(장대석)
    const BASW=E.tmat(E.wallTex('k7_bas','#2c2a28',['#4a4642','#555049','#3f3b37','#5d5851'],50,40,90),0x4a4642,{tint:0xbdb7ad}); // 제주 현무암 돌담
    const MAS=E.tmat(E.masTex(),0xd2c6a6,{tint:0xd9cdb2});
    const tm7=(key,draw,base)=>{ const t=E.tex(key,256,draw); const m=new T.MeshStandardMaterial({map:t,roughness:.9}); if(!t) m.color.setHex(base).convertSRGBToLinear(); return m; };
    C7.DOOR=tm7('h18_door',(g,N)=>{ g.fillStyle='#e9e1cc'; g.fillRect(0,0,N,N); g.fillStyle='#5f4b37'; const lw=N/4; for(let l=0;l<4;l++){ const x0=l*lw; g.fillRect(x0,0,7,N); g.fillRect(x0+lw-7,0,7,N); for(let x=x0+14;x<x0+lw-10;x+=9) g.fillRect(x,0,2.6,N); for(const y0 of [10,N*.47,N-34]) for(let k=0;k<3;k++) g.fillRect(x0,y0+k*8,lw,2.6); g.fillRect(x0,0,lw,7); g.fillRect(x0,N-7,lw,7); } },0xcbbfa4);
    C7.PAN=tm7('h18_pan',(g,N)=>{ g.fillStyle='#6d5640'; g.fillRect(0,0,N,N); for(let x=0;x<N;x+=N/7){ g.fillStyle='rgba(0,0,0,.25)'; g.fillRect(x,0,2,N); } g.fillStyle='#3e3126'; g.fillRect(N/2-2,0,4,N); for(const y of [N*.18,N*.8]) g.fillRect(0,y,N,9); g.fillStyle='#b8a27a'; g.beginPath(); g.arc(N/2-14,N/2,5,0,7); g.arc(N/2+14,N/2,5,0,7); g.fill(); },0x6d5640);
    C7.DANT=tm7('h18_dan',(g,N)=>{ g.fillStyle='#4f8a74'; g.fillRect(0,0,N,N); g.fillStyle='#2f5f86'; g.fillRect(0,0,N,N*.16); g.fillRect(0,N*.84,N,N*.16); for(const x0 of [0,N*.62]){ const cs=['#b8432e','#f1ead7','#2f5f86','#f1ead7','#b8432e','#e0b54c']; cs.forEach((c,i)=>{ g.fillStyle=c; g.fillRect(x0+i*N*.05,N*.16,N*.035,N*.68); }); g.fillStyle='#e9c25a'; g.beginPath(); g.arc(x0+N*.33,N/2,N*.13,0,7); g.fill(); g.fillStyle='#b8432e'; g.beginPath(); g.arc(x0+N*.33,N/2,N*.06,0,7); g.fill(); } },0x4f8a74);
    // 렌더러가 build 뒤에 K.life에 더하는 기본 소품(벤치·볼라드·일반 나무, keep=0이면 사람까지) 숨김 — build 맨 끝에서 부를 것
    const tidy7=keep=>{ const L=K.life, add0=L.add; L.add=function(...a){ a.forEach(o=>{ if(keep&&o.isMesh&&!o.isInstancedMesh&&o.material===K.M.people) return; o.visible=false; }); return add0.apply(this,a); }; };
    const lay7=i=>{ K.layer(i); };
    // 질감 바닥판(UV를 크기에 맞춤) — y는 윗면
    const flat7=(x,z,w,d,y,mat,tm,ry)=>{ const g=new T.PlaneGeometry(w,d); g.rotateX(-Math.PI/2); const uv=g.attributes.uv; for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*w/(tm||4),uv.getY(i)*d/(tm||4)); const m=new T.Mesh(g,mat); m.position.set(x,y,z); if(ry) m.rotation.y=ry; m.receiveShadow=true; (K.cur||K.layer(0)).add(m); return m; };
    // 전각 한 채 — o: x,z,ry,layer,bays[],dbays[],y0(기단 높이),bm(기단 여유),H(기둥),roof('p' 팔작·'m' 맞배·'u' 우진각),rh,ov(처마),dan(단청),dapo,fill(side,i)→'door'|'win'|'wall'|'open'|'board',lift(누마루 높이),sqLow(아래 돌기둥),inner,up{…윗층},parent,yb
    const hall7=(o)=>{ const g=new T.Group(); g.position.set(o.x||0,0,o.z||0); g.rotation.y=o.ry||0; (o.parent||K.layer(o.layer===undefined?1:o.layer)).add(g); const prev=K.cur; K.cur=g;
      const bays=o.bays||[3,3,3], db=o.dbays||[2.4,2.4]; const L=bays.reduce((a,b)=>a+b,0), D=db.reduce((a,b)=>a+b,0);
      const xs=[-L/2]; bays.forEach(b=>xs.push(xs[xs.length-1]+b)); const zs=[-D/2]; db.forEach(b=>zs.push(zs[zs.length-1]+b));
      const y0=o.y0===undefined?.6:o.y0, H=o.H||3, bm=o.bm===undefined?1.1:o.bm, dan=!!o.dan, r=o.cr||.17;
      const COL=o.colMat||(dan?C7.RED:C7.WD), BEAM=o.beamMat||(dan?C7.GRN:C7.WDD);
      let yb=o.yb!==undefined?o.yb:y0;
      if(o.yb===undefined&&!o.noBase&&y0>0){ tbox(0,-.5,0,L+2*bm,y0+.5-.08,D+2*bm,o.baseMat||STW,2.4); K.b(0,y0-.08,0,L+2*bm+.06,.08,D+2*bm+.06,o.capMat||C7.ST2); }
      const cols=[]; for(let i=0;i<xs.length;i++) for(let j=0;j<zs.length;j++){ const edge=i===0||j===0||i===xs.length-1||j===zs.length-1; if(edge||o.inner) cols.push([xs[i],zs[j],edge]); }
      if(o.yb===undefined&&o.chos!==false) inst(cylG(r*1.65,.22,8,r*1.45),C7.ST,cols.map(c=>[c[0],yb,c[1]]));
      const c0=o.yb===undefined?.22:0;
      if(o.lift){ const lc=cols.map(c=>[c[0],yb+c0,c[1]]); if(o.sqLowEdge){ const ed=[],inn=[]; cols.forEach((c,i)=>(c[2]?ed:inn).push(lc[i])); inst(boxG(r*2.8,o.lift-c0,r*2.8),o.lowMat||C7.GRAN,ed); inst(cylG(r*1.45,o.lift-c0,14,r*1.45),o.lowMat||C7.GRAN,inn); } else if(o.sqLow) inst(o.lowRound?cylG(r*1.3,o.lift-c0,12,r*1.2):boxG(r*2.8,o.lift-c0,r*2.8),o.lowMat||C7.GRAN,lc); else inst(cylG(r*1.05,o.lift-c0,10,r),COL,lc);
        K.b(0,yb+o.lift,0,L+.5,.28,D+.5,C7.WDD);
        if(o.rail!==false){ const rl=[], rp=[]; const ry0=yb+o.lift+.28; for(const [sd,arr,cst,rot] of [['f',xs,D/2+.22,0],['b',xs,-D/2-.22,0],['l',zs,-L/2-.22,1],['r',zs,L/2+.22,1]]){ const len=(rot?D:L)+.44; rl.push(rot?[cst,ry0+.62,0,0,.1,.08,len]:[0,ry0+.62,cst,0,len,.08,.1]); rl.push(rot?[cst,ry0+.08,0,0,.08,.06,len]:[0,ry0+.08,cst,0,len,.06,.08]); const n=Math.round(len/.55); for(let k=0;k<=n;k++){ const t=-len/2+len*k/n; rp.push(rot?[cst,ry0,t,0,.06,.62,.06]:[t,ry0,cst,0,.06,.62,.06]); } } inst(boxG(1,1,1),o.railMat||(dan?C7.RED:C7.WDD),rl); inst(boxG(1,1,1),o.railMat||(dan?C7.RED:C7.WDD),rp); }
        yb=yb+o.lift+.28; }
      const cu=cols.filter(c=>!o.lift||c[2]||o.innerUp).map(c=>[c[0],yb+(o.lift?0:c0),c[1]]); const Hc=H-(o.lift?0:c0);
      if(o.sqUp) inst(boxG(r*2.2,Hc,r*2.2),COL,cu); else inst(cylG(r,Hc,10,r*.9),COL,cu);
      // 벽·창호(인스턴스 상자: [x,y,z,ry,sx,sy,sz])
      const fill=o.fill||((sd)=>(sd==='f'||sd==='b')?'door':'wall'); const pP=[],pF=[],pW=[],pB=[],pM=[],pD=[],pPn=[]; const yw=yb+(o.lift?0:c0), hw=Hc-.36;
      for(const [sd,arr,cst,rot] of [['f',xs,zs[zs.length-1],0],['b',xs,zs[0],0],['l',zs,xs[0],1],['r',zs,xs[xs.length-1],1]]){ for(let i=0;i<arr.length-1;i++){ const a0=arr[i]+r*.8, a1=arr[i+1]-r*.8, w=a1-a0, am=(a0+a1)/2; const t=fill(sd,i,arr.length-1); if(t==='open'||w<=.1) continue;
          const B=(a,y,ww,h,th)=>rot?[cst,y,a,0,th,h,ww]:[a,y,cst,0,ww,h,th];
          if(t==='door'){ pM.push(B(am,yw,w,.42,.16)); pD.push(B(am,yw+.42,w,hw-.42,.09)); }
          else if(t==='win'){ pW.push(B(am,yw,w,1.0,.16)); pP.push(B(am,yw+1.0,w,Math.max(.3,hw-1.5),.09)); pW.push(B(am,yw+1.0+Math.max(.3,hw-1.5),w,Math.max(.05,hw-1.0-Math.max(.3,hw-1.5)),.16)); pF.push(B(am,yw+1.0,.07,Math.max(.3,hw-1.5),.14)); }
          else if(t==='board'){ pB.push(B(am,yw,w,hw,.12)); } else if(t==='pan'){ pPn.push(B(am,yw,w,hw,.12)); }
          else { pW.push(B(am,yw,w,hw,.16)); pF.push(B(am,yw+hw*.48,w,.12,.18)); } } }
      const bx1=boxG(1,1,1); inst(bx1,C7.PAPER,pP); inst(bx1,C7.WD,pF); inst(bx1,o.wallMat||C7.WH,pW); inst(bx1,C7.WDD,pB); inst(bx1,C7.WDD,pM); inst(bx1,C7.DOOR,pD); inst(bx1,C7.PAN,pPn);
      // 창방·평방·공포
      const yt=yb+H; const bm2=[]; for(const [len,cst,rot] of [[L+.3,D/2,0],[L+.3,-D/2,0],[D+.3,-L/2,1],[D+.3,L/2,1]]) bm2.push(rot?[cst,yt-.34,0,0,.26,.34,len]:[0,yt-.34,cst,0,len,.34,.26]); inst(bx1,dan&&!o.beamMat?C7.DANT:BEAM,bm2);
      let ytop=yt; if(o.dapo||o.ik){ const bh=o.dapo?.62:.32; const pb=[]; for(const [len,cst,rot] of [[L+.5,D/2,0],[L+.5,-D/2,0],[D+.5,-L/2,1],[D+.5,L/2,1]]) pb.push(rot?[cst,yt,0,0,.36,.16,len]:[0,yt,cst,0,len,.16,.36]); inst(bx1,dan?C7.GRN:C7.WD,pb);
        const br=[]; const step=o.dapo?1.0:0; const pts=[]; if(o.dapo){ for(const [arr,cst,rot] of [[xs,D/2,0],[xs,-D/2,0],[zs,-L/2,1],[zs,L/2,1]]){ const a0=arr[0], a1=arr[arr.length-1]; const n=Math.round((a1-a0)/step); for(let k=0;k<=n;k++){ const a=a0+(a1-a0)*k/n; pts.push(rot?[cst,a,1]:[a,cst,0]); } } } else cols.filter(c=>c[2]).forEach(c=>pts.push([c[0],c[1],0]));
        pts.forEach(p=>{ br.push([p[0],yt+.16,p[1],p[2]?Math.PI/2:0,.34,bh-.16,.7]); }); inst(bx1,dan?C7.YEL:C7.WDL,br); ytop=yt+bh; }
      // 지붕
      const ov=o.ov||1.7, dt=o.dt!==undefined?o.dt:({p:.42,m:1,u:0})[o.roof||'p']; const RE=L+2*ov, RD=D+2*ov; const rh=o.rh||Math.min(RE,RD)*.36;
      let yf=null; if(o.roof!=='none') yf=roofHF(0,ytop-.25,0,RE,RD,rh,{dt,sori:o.sori===undefined?.5:o.sori,mat:o.roofMat||C7.GW,under:o.under||(dan?C7.RUD:C7.RU),thk:.32,gmat:dan?C7.GRN:C7.WD,swap:RD>RE,rmat:C7.DR,rh:.42,rw:.7,ridge:o.up?false:o.ridge});
      if(o.roof!=='none'&&dt<.99&&o.hips!==false&&!o.up&&yf){ const EE=RD>RE?RD:RE, DD=RD>RE?RE:RD, R=Math.max(0,EE-DD*(1-dt)); for(const s1 of [-1,1]) for(const s2 of [-1,1]){ const a0=s1*R/2, b0=dt>0?s2*dt*DD/2:0, a1=s1*EE/2, b1=s2*DD/2; if(RD>RE) hipLine((p,q)=>yf(q,p),0,0,b0,a0,b1,a1,12,C7.DR,.3); else hipLine(yf,0,0,a0,b0,a1,b1,12,C7.DR,.3); } }
      const out={g,ytop,yt,L,D,xs,zs,yb,rh,ye:ytop-.25};
      if(o.up){ const ub=o.up.yb!==undefined?o.up.yb:(ytop-.25+rh+.12); const u=Object.assign({},o.up,{x:0,z:0,ry:0,parent:g,yb:ub,dan:o.up.dan===undefined?dan:o.up.dan}); out.upper=hall7(u);
        // 중층: 아래 지붕과 위층 바닥 사이 판벽(치마) + 바닥판
        K.cur=g; const UL=u.bays.reduce((a,b)=>a+b,0), UD=u.dbays.reduce((a,b)=>a+b,0), y0s=ytop-.6, hs=ub-y0s; const sk=[]; for(const [len,cst,rot] of [[UL+.3,UD/2,0],[UL+.3,-UD/2,0],[UD+.3,-UL/2,1],[UD+.3,UL/2,1]]) sk.push(rot?[cst,y0s,0,0,.24,hs,len]:[0,y0s,cst,0,len,hs,.24]); inst(boxG(1,1,1),dan?C7.RED:C7.WDD,sk); K.b(0,ub-.14,0,UL+.2,.14,UD+.2,C7.WDD); K.cur=prev; }
      K.cur=prev; return out; };
    // 담: 흙/돌 담 + 기와 지붕 — x0,z0 → x1,z1, 높이 h, 재료 mat
    const wall7=(x0,z0,x1,z1,h,o)=>{ o=o||{}; const L=Math.hypot(x1-x0,z1-z0), a=Math.atan2(x1-x0,z1-z0), xm=(x0+x1)/2, zm=(z0+z1)/2, y0=o.y===undefined?-.2:o.y, th=o.th||.6; tbox(xm,y0,zm,th,h,L,o.mat||STW,2.2,a); if(o.cap!==false){ K.b(xm,y0+h,zm,th+.35,.14,L+.3,C7.RU,a); const r=new T.Mesh(boxG(th-.1,.22,L+.2),C7.GW); r.position.set(xm,y0+h+.14,zm); r.rotation.y=a; put(r); K.b(xm,y0+h+.36,zm,.24,.1,L+.2,C7.DR,a); } };
    // 담 둘레(사각) — 앞쪽 가운데 문 폭 gw 비움
    const court7=(cx,cz,w,d,h,gw,o)=>{ o=o||{}; const x0=cx-w/2,x1=cx+w/2,z0=cz-d/2,z1=cz+d/2; wall7(x0,z0,x1,z0,h,o); wall7(x0,z0,x0,z1,h,o); wall7(x1,z0,x1,z1,h,o); if(gw){ wall7(x0,z1,cx-gw/2,z1,h,o); wall7(cx+gw/2,z1,x1,z1,h,o); } else wall7(x0,z1,x1,z1,h,o); };
    // 계단(병합) — 중심 x,z, 폭 w, 앞으로 내려감(+z), 높이 hgt, 단 n, ry
    const stairs7=(x,z,w,hgt,n,ry,mat)=>{ const gs=[]; const rise=hgt/n, run=.32; for(let k=0;k<n;k++) gs.push(bx(0,0,(k+.5)*run,w,hgt-k*rise,run)); const m=merge(gs,mat||C7.ST); m.position.set(x,0,z); if(ry) m.rotation.y=ry; return m; };
    // 지형: flat=[x0,x1,z0,z1] 평탄(대지), hills=E.peaks 목록, water(x,z)→true면 물(높이 waterY), cf 색 함수(선택)
    const site7=(o)=>{ E.own(); const fl=o.flat||[-60,60,-60,60], ramp=o.ramp||90, Rr=o.R||2600;
      const dO=(x,z)=>{ const dx=Math.max(fl[0]-x,0,x-fl[1]), dz=Math.max(fl[2]-z,0,z-fl[3]); return Math.hypot(dx,dz); };
      const hf=(x,z)=>{ if(o.water&&o.water(x,z)) return (o.waterY||-.6)-1.4; const d=dO(x,z); const b=o.base?o.base(x,z):0; if(d<=0) return b-.06; let h=b+E.peaks(x,z,o.hills||[])*E.ss((d-(o.hold||10))/ramp)+(E.fbm(x*.03,z*.03,3)-.5)*(o.rough===undefined?2.2:o.rough)*E.ss(d/40); if(o.water&&o.water(x,z)) h=Math.min(h,(o.waterY||-.6)-1.4); else if(o.water) h=Math.max(h,b-.06); return h; };
      const cf=o.cf||((x,z,h,ny)=>{ const d=dO(x,z); if(d<o.near||(d<12&&!o.near)){ const n=E.fbm(x*.1,z*.1,2); return o.groundC?o.groundC(x,z,n):[.55+.05*n,.52+.04*n,.42]; } if(o.water&&o.water(x,z)) return [.46,.47,.42]; return E.mcol(x,z,h,ny,{far:o.far||600,farW:o.farW||1100,cliff:o.cliff||0}); });
      const axx=(A,ex)=>{ if(!ex) return A; const L=A.concat(ex).sort((a,b)=>a-b); return L.filter((v,i)=>i===0||v-L[i-1]>.05); }; const TR=E.terrain(0,0,0,0,axx(E.axis(Rr,o.n||150,4.2),o.xs),axx(E.axis(Rr,o.n||150,4.2),o.zs),hf,cf);
      if(o.waterY!==undefined){ const wm=new T.Mesh(new T.PlaneGeometry(Rr*2.2,Rr*2.2),E.WATER); wm.rotation.x=-Math.PI/2; wm.position.y=o.waterY; wm.receiveShadow=true; K.life.add(wm); }
      if(o.forest!==false){ const fo=o.forest||{}; E.forest(E.scatter(-(fo.R||1300),fo.R||1300,-(fo.R||1300),fo.R||1300,fo.sp||10,TR.h,(x,z,h)=>{ if(dO(x,z)<(fo.clear||30)) return false; if(o.water&&o.water(x,z)) return false; if(fo.ok&&!fo.ok(x,z,h)) return false; return h>(fo.minH===undefined?1.5:fo.minH)&&E.r()<(fo.dens||.85); },(x,z,h)=>(fo.h||9)+E.vn(x*.05,z*.05)*(fo.hv||7),(x,z,h)=>fo.kind!==undefined?fo.kind:(E.vn(x*.03+3,z*.03)<.5?1:0)),{trunks:false}); }
      return TR; };
    // 도시 블록(멀리·낮게): [x,z,w,d,h,hex] — 꼭짓점 색 한 메시
    const blocks7=(list,y0)=>{ if(!list.length) return; y0=y0||0; const n=list.length*30, P=new Float32Array(n*3), N=new Float32Array(n*3), Cc=new Float32Array(n*3); let o=0; const c=new T.Color();
      const quad=(a,b,cc,d,nx,ny,nz,k)=>{ for(const q of [a,b,cc,a,cc,d]){ P[o*3]=q[0]; P[o*3+1]=q[1]+y0; P[o*3+2]=q[2]; N[o*3]=nx; N[o*3+1]=ny; N[o*3+2]=nz; Cc[o*3]=c.r*k; Cc[o*3+1]=c.g*k; Cc[o*3+2]=c.b*k; o++; } };
      for(const [x,z,w,d,h,hex] of list){ c.set(hex).convertSRGBToLinear(); const X0=x-w/2,X1=x+w/2,Z0=z-d/2,Z1=z+d/2; quad([X0,h,Z1],[X1,h,Z1],[X1,h,Z0],[X0,h,Z0],0,1,0,1.06); quad([X0,0,Z1],[X1,0,Z1],[X1,h,Z1],[X0,h,Z1],0,0,1,.95); quad([X1,0,Z0],[X0,0,Z0],[X0,h,Z0],[X1,h,Z0],0,0,-1,.9); quad([X1,0,Z1],[X1,0,Z0],[X1,h,Z0],[X1,h,Z1],1,0,0,.86); quad([X0,0,Z0],[X0,0,Z1],[X0,h,Z1],[X0,h,Z0],-1,0,0,.86); }
      const g=new T.BufferGeometry(); g.setAttribute('position',new T.BufferAttribute(P,3)); g.setAttribute('normal',new T.BufferAttribute(N,3)); g.setAttribute('color',new T.BufferAttribute(Cc,3)); const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.9})); m.receiveShadow=true; m.castShadow=false; K.life.add(m); return m; };
    // 육축(돌 기단 문) — 폭 W·깊이 D·높이 H, 홍예 목록 [[x중심, 폭, 높이(꼭대기)]] — 정면 +z, 질감 UV를 tm m 단위로
    const yukchuk7=(x0,z0,W,D,H,arches,o)=>{ o=o||{}; const sh=new T.Shape(); sh.moveTo(-W/2,0); sh.lineTo(W/2,0); sh.lineTo(W/2,H); sh.lineTo(-W/2,H); sh.lineTo(-W/2,0);
      for(const [ax,aw,ah] of arches){ const r=aw/2, sp=ah-r; const hp=new T.Path(); hp.moveTo(ax-r,0); hp.lineTo(ax-r,sp); hp.absarc(ax,sp,r,Math.PI,0,true); hp.lineTo(ax+r,0); hp.lineTo(ax-r,0); sh.holes.push(hp); }
      const g=new T.ExtrudeGeometry(sh,{depth:D,bevelEnabled:false,curveSegments:16}); g.translate(0,0,-D/2); const uv=g.attributes.uv, pos=g.attributes.position, nrm=g.attributes.normal; const tm=o.tm||2.4;
      for(let i=0;i<uv.count;i++){ const nx=Math.abs(nrm.getX(i)), nz=Math.abs(nrm.getZ(i)); const px=pos.getX(i), py=pos.getY(i), pz=pos.getZ(i); if(nz>.5) uv.setXY(i,px/tm,py/tm); else if(nx>.5) uv.setXY(i,pz/tm,py/tm); else uv.setXY(i,px/tm,pz/tm); }
      const m=new T.Mesh(g,o.mat||ASH); m.position.set(x0,o.y||0,z0); if(o.ry) m.rotation.y=o.ry; put(m);
      // 여장(위 가장자리 낮은 담)
      if(o.parapet!==false){ const it=[]; const yy=(o.y||0)+H; for(const [cx,cz,w,d] of [[0,D/2-.3,W,.6],[0,-D/2+.3,W,.6],[W/2-.3,0,.6,D],[-W/2+.3,0,.6,D]]) it.push([x0+cx,yy,z0+cz,0,w,.9,d]); inst(boxG(1,1,1),C7.ST2,it); }
      return m; };
    // 도시 건물(창 무늬 질감) — K.life에 놓음: [x,z,w,d,h,hex,ry]
    const WINT=E.tex('k7_win',512,(g,N,rr)=>{ g.fillStyle='#e9e6df'; g.fillRect(0,0,N,N); for(let r=0;r<4;r++){ g.fillStyle='rgba(0,0,0,.05)'; g.fillRect(0,r*N/4+N/4-10,N,10); for(let c=0;c<6;c++){ const x=c*N/6+10, y=r*N/4+18; g.fillStyle=rr()<.2?'#a9b6bd':'#56626a'; g.fillRect(x,y,N/6-20,N/4-44); g.fillStyle='rgba(255,255,255,.18)'; g.fillRect(x,y,N/6-20,5); } } });
    const WM7={}; const winMat=hex=>WM7[hex]||(WM7[hex]=E.tmat(WINT,hex,{tint:hex,roughness:.85}));
    const bldg7=(list)=>{ const prev=K.cur; K.cur=K.life; for(const [x,z,w,d,h,hex,ry] of list){ tbox(x,0,z,w,h,d,winMat(hex),12,ry); K.b(x,h,z,w+.2,.5,d+.2,K.col(0x8a8780,{roughness:.9}),ry); } K.cur=prev; };
    // 도시 격자 블록 생성: 영역 밖 링(r0~r1)에 블록 — 높이 함수 hfn(x,z)
    const city7=(r0,r1,cell,hfn,ok,pal)=>{ const L=[]; let sd=19; const rr=()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; }; pal=pal||[0xb8b2a6,0xa9a49b,0xc9c2b4,0x9a958d,0xd6cfc2,0x8f9aa3,0xbfb6a4];
      for(let x=-r1;x<=r1;x+=cell) for(let z=-r1;z<=r1;z+=cell){ const d=Math.max(Math.abs(x),Math.abs(z)); if(d<r0) continue; if(ok&&!ok(x,z)) continue; const nb=1+Math.floor(rr()*3); for(let k=0;k<nb;k++){ const w=cell*(.3+rr()*.35), dd=cell*(.3+rr()*.35); const bx0=x+(rr()-.5)*(cell-w)*.8, bz0=z+(rr()-.5)*(cell-dd)*.8; L.push([bx0,bz0,w,dd,Math.max(3,hfn(bx0,bz0)*(.55+rr()*.9)),pal[Math.floor(rr()*pal.length)]]); } }
      return blocks7(L); };
    // 마을 인스턴스: 기와집·초가 단위 지붕 형상(hahoe 방식) — list [{x,z,a,w,d,k:'tile'|'th'|'thj',y,wh,rh,wall}]
    const surfG7=(fn,nu,nv)=>{ const pos=[],idx=[]; for(let j=0;j<=nv;j++) for(let i=0;i<=nu;i++){ const p=fn(i/nu,j/nv); pos.push(p[0],p[1],p[2]); } for(let j=0;j<nv;j++) for(let i=0;i<nu;i++){ const a=j*(nu+1)+i, b=a+1, c=a+nu+1, d=c+1; idx.push(a,c,b,b,c,d); } const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(pos,3)); g.setIndex(idx); g.computeVertexNormals(); return g; };
    const tileG7=(()=>{ const EE=1.8, DD=1, dt=.42, R=EE-DD*(1-dt); const g=t=>1-Math.pow(1-Math.min(1,Math.max(0,t)),1.7); const yf=(a,b)=>{ const bb=Math.abs(b)/(DD/2); const ta=Math.abs(a)>R/2?(Math.abs(a)-R/2)/(DD/2)+dt:0; return (1-g(Math.max(bb,ta)))+.12*Math.pow(Math.abs(a)/(EE/2),3)*Math.pow(bb,3); };
      const top=surfG7((u,v)=>{ const a=-EE/2+EE*u, b=-DD/2+DD*v; return [a,yf(a,b),b]; },24,10); const gs=[top]; for(const s of [-1,1]){ const sh=new T.Shape(); sh.moveTo(-dt*DD/2,1-g(dt)); sh.lineTo(0,1); sh.lineTo(dt*DD/2,1-g(dt)); const gg=new T.ShapeGeometry(sh); gg.rotateY(Math.PI/2); gg.translate(s*R/2,0,0); gs.push(gg); } const rg=new T.BoxGeometry(R+.06,.07,.05); rg.translate(0,1.0,0); gs.push(rg); return E.mergeG(gs); })();
    const thG7=(()=>{ const g=surfG7((u,v)=>{ const a=-.9+1.8*u, b=-.5+v; const q=Math.pow(Math.pow(Math.abs(a/.9),4)+Math.pow(Math.abs(b/.5),4),.25); return [a,Math.max(0,Math.pow(Math.max(0,1-q),.45))-.04,b]; },26,14); g.computeVertexNormals(); return g; })();
    const village7=(list,o)=>{ o=o||{}; const wT=[],wM=[],rT=[],rH=[],sT=[],dm=[],pp=[]; list.forEach(h=>{ const y=h.y||0; const ww=Math.max(1,h.w-1.0), dd=Math.max(1,h.d-1.2); const wh=h.wh||(h.k==='tile'?2.6:2.1), rh=h.rh||(h.k==='tile'?2.5:1.7);
        (h.k==='tile'?wT:wM).push([h.x,y+.45,h.z,h.a,ww,wh,dd]); sT.push([h.x,y,h.z,h.a,h.w-.4,.45,h.d-.6]);
        if(h.k==='tile') rT.push([h.x,y+.45+wh-.15,h.z,h.a,(h.w+1.6)/1.8,rh,h.d+1.8]); else rH.push([h.x,y+.45+wh-.2,h.z,h.a,(h.w+1.0)/1.8,rh,h.d+1.0]);
        const nx=Math.sin(h.a), nz=Math.cos(h.a); for(const u of [-.25,.15]){ const ux=Math.cos(h.a)*u*ww, uz=-Math.sin(h.a)*u*ww; (h.k==='tile'?pp:dm).push([h.x+ux+nx*(dd/2+.03),y+.6,h.z+uz+nz*(dd/2+.03),h.a,1.2,1.8,.05]); } });
      const G=o.grp||null; const mk=(geo,mat,items,cast)=>inst(geo,mat,items,cast,G,true);
      mk(boxG(1,1,1),o.wallT||C7.WH,wT,true); mk(boxG(1,1,1),o.wallM||C7.MUD,wM,true); mk(boxG(1,1,1),o.base||C7.ST,sT,true); mk(tileG7,C7.GW,rT,true); mk(thG7,o.thMat||C7.TH,rH,true); mk(boxG(1,1,1),C7.WDD,dm,false); mk(boxG(1,1,1),C7.PAPER,pp,false); };
    // 담장 인스턴스: 집 둘레 돌담 — list of [x,z,a,w,d], 앞 가운데 비움
    const yardWalls7=(list,h,mat,capMat)=>{ const wl=[],cap=[]; list.forEach(([x,z,a,W,D,y])=>{ const cs=Math.cos(a), sn=Math.sin(a); const P=(lx,lz)=>[x+lx*cs+lz*sn,z-lx*sn+lz*cs]; for(const [lx,lz,w,d] of [[0,-D/2,W,.45],[-W/2,0,.45,D],[W/2,0,.45,D],[-W*.3,D/2,W*.4,.45],[W*.3,D/2,W*.4,.45]]){ const [px,pz]=P(lx,lz); wl.push([px,(y||0)-.2,pz,a,w,h+.2,d]); if(capMat) cap.push([px,(y||0)+h,pz,a,w+.2,.2,d+.3]); } }); inst(boxG(1,1,1),mat||C7.ST,wl); if(capMat) inst(boxG(1,1,1),capMat,cap); };
    // ===== K5 추가 키트(이 build 안에서만): 풍판·하앙·나부상·휜 기둥·홍살문·담 인스턴스·육각 정자·둥근 문·탑 =====
    const INV=new T.MeshBasicMaterial({visible:false});
    const cbx=()=>new T.BoxGeometry(1,1,1);
    // 맞배 풍판(박공 양끝 널) — hall7 결과 o, 처마 ov
    const pung7=(o,ov,mat)=>{ const prev=K.cur; K.cur=o.g; const DD=o.D+2*ov, H=o.rh, ye=o.ye, w=DD/2*.8; const gs=[];
      for(const s of [-1,1]){ const sh=new T.Shape(); sh.moveTo(-w,ye-.75); sh.lineTo(w,ye-.75); for(let k=0;k<=12;k++){ const b=w-2*w*k/12, t=Math.abs(b)/(DD/2); sh.lineTo(b,ye+H*Math.pow(1-t,1.7)-.45); } sh.closePath();
        const g=new T.ExtrudeGeometry(sh,{depth:.08,bevelEnabled:false}); g.rotateY(Math.PI/2); g.translate(s*(o.L/2+ov-.45),0,0); gs.push(g); }
      merge(gs,mat||C7.WDD); K.cur=prev; };
    // 홍살문: 중심 x,z, ry, 폭 w, 높이 h
    const hong7=(x,z,ry,w,h,grp)=>{ const gs=[]; const P=(g)=>{ g.rotateY(ry||0); g.translate(x,0,z); gs.push(g); }; for(const s of [-1,1]){ const g=new T.CylinderGeometry(.16,.18,h+.4,8); g.translate(s*w/2,(h+.4)/2,0); P(g); } P(bx(0,h-.25,0,w+.6,.22,.22)); P(bx(0,h-1.55,0,w+.2,.18,.2)); const n=Math.round(w/.32); for(let k=1;k<n;k++){ P(bx(-w/2+w*k/n,h-1.55,0,.05,1.5,.05)); } const m=merge(gs,C7.RED,true,grp); return m; };
    // 담(인스턴스): segs [x0,z0,x1,z1], 높이 h, 몸 재료 mat
    const wallsI=(segs,h,mat,o)=>{ o=o||{}; const th=o.th||.6, y0=o.y===undefined?-.2:o.y; const W=[],Cp=[],Tl=[],Rg=[]; for(const [x0,z0,x1,z1,yy] of segs){ const L=Math.hypot(x1-x0,z1-z0), a=Math.atan2(x1-x0,z1-z0), xm=(x0+x1)/2, zm=(z0+z1)/2, y=yy===undefined?y0:yy; W.push([xm,y,zm,a,th,h+.2,L]); Cp.push([xm,y+h+.2,zm,a,th+.35,.12,L+.3]); Tl.push([xm,y+h+.32,zm,a,th-.1,.2,L+.2]); Rg.push([xm,y+h+.52,zm,a,.22,.1,L+.2]); }
      inst(boxG(1,1,1),mat||C7.WH,W,true,o.grp); inst(boxG(1,1,1),C7.RU,Cp,false,o.grp); inst(boxG(1,1,1),C7.GW,Tl,true,o.grp); inst(boxG(1,1,1),C7.DR,Rg,false,o.grp); };
    // 사각 둘레 담 세그먼트(앞 +z 가운데 gw 비움)
    const rectSegs=(cx,cz,w,d,gw,y)=>{ const x0=cx-w/2,x1=cx+w/2,z0=cz-d/2,z1=cz+d/2; const L=[[x0,z0,x1,z0,y],[x0,z0,x0,z1,y],[x1,z0,x1,z1,y]]; if(gw){ L.push([x0,z1,cx-gw/2,z1,y]); L.push([cx+gw/2,z1,x1,z1,y]); } else L.push([x0,z1,x1,z1,y]); return L; };
    // 육각 정자: 중심, 바닥 높이 y, 반지름 r, 기둥 h
    const hexPav=(x,y,z,r,h,o)=>{ o=o||{}; const posts=[]; for(let k=0;k<6;k++){ const a=k*Math.PI/3; posts.push([x+r*Math.cos(a),y+.5,z+r*Math.sin(a)]); } const fl=new T.CylinderGeometry(r+.35,r+.5,.5,6); fl.translate(x,y+.25,z); merge([fl],C7.GRAN,true); inst(cylG(.14,h,8,.13),o.col||C7.WD,posts,true);
      const rf=new T.ConeGeometry(r+1.25,h*.62,6,1,true); rf.translate(x,y+.5+h+h*.31-.1,z); merge([rf],C7.GW,true); const un=new T.ConeGeometry(r+1.2,h*.55,6); un.translate(x,y+.5+h+h*.27-.2,z); merge([un],C7.RU,false); const fn=new T.CylinderGeometry(.08,.2,.7,6); fn.translate(x,y+.5+h+h*.62-.1,z); merge([fn],C7.DR); };
    // 석탑 n층: 중심 x,z, 바닥 한 변 w0, 층 높이 hs, 체감 k
    const pagoda=(x,z,n,w0,hs,k,mat,y0)=>{ const gs=[]; let y=y0||0; gs.push(bx(x,y,z,w0*1.5,.7,w0*1.5)); y+=.7; gs.push(bx(x,y,z,w0*1.25,.9,w0*1.25)); y+=.9; for(let i=0;i<n;i++){ const w=w0*Math.pow(k,i); gs.push(bx(x,y,z,w*.78,hs*.62,w*.78)); y+=hs*.62; gs.push(bx(x,y,z,w*1.12,hs*.12,w*1.12)); gs.push(bx(x,y+hs*.12,z,w*.9,hs*.1,w*.9)); y+=hs*.22; } const sp=new T.CylinderGeometry(.06,.14,hs*1.6,6); sp.translate(x,y+hs*.8,z); gs.push(sp); merge(gs,mat||C7.GRAN,true); return y; };
    // ===== K6 추가 키트(이 build 안에서만): 봉분·병풍석·난간석·석인·석수·장명등·망주석·정자각·참도·원형 석탑·성벽 =====
    const SG=K.col(0xbdb6a6,{roughness:.95}), SGD=K.col(0x9e978a,{roughness:.95});
    // 봉분(반타원 돔) + 위를 덮은 풀 다발(인스턴스) — o.grass 색 팔레트, o.n 다발 수, o.th 풀 높이
    const mound=(x,y,z,r,h,mat,o)=>{ o=o||{}; const pts=[]; const n=16; for(let i=0;i<=n;i++){ const t=i/n; pts.push(new T.Vector2(Math.max(.001,r*Math.cos(t*Math.PI/2)),h*Math.pow(Math.sin(t*Math.PI/2),o.p||1))); }
      const g=new T.LatheGeometry(pts,o.seg||40); g.translate(x,y,z); const m=new T.Mesh(g,mat); put(m,true);
      if(o.n){ const it=[]; let s=17+Math.abs(Math.round(x*7+z*3))%9000; const rr=()=>{ s=(s*16807)%2147483647; return s/2147483647; }; for(let i=0;i<o.n;i++){ const a=rr()*Math.PI*2, q=Math.sqrt(rr())*.97; const t=Math.acos(Math.min(1,q)); const yy=h*Math.pow(Math.sin(t),o.p||1); const th=(o.th||.7)*(.7+rr()*.6); it.push([x+Math.cos(a)*q*r,y+yy-.08,z+Math.sin(a)*q*r,rr()*6,1+rr()*.6,th,1+rr()*.6,(rr()-.5)*.8,(rr()-.5)*.8]); }
        const cg=new T.ConeGeometry(o.cr||.22,1,5); cg.translate(0,.5,0); const gm=K.col(o.grass||0xbba872,{roughness:1,flatShading:true}); inst(cg,gm,it,false); }
      return m; };
    // 병풍석: 반지름 r, 높이 hb, 면 n — 면석(판)·우석(기둥)·만석(갓돌) / 난간석: 반지름 R2, 석주 n
    const screenRing=(x,y,z,r,hb,n)=>{ const pn=[],ps=[]; for(let i=0;i<n;i++){ const a=i/n*Math.PI*2, a2=(i+.5)/n*Math.PI*2, w=2*r*Math.sin(Math.PI/n);
        pn.push([x+Math.cos(a2)*r*Math.cos(Math.PI/n),y,z+Math.sin(a2)*r*Math.cos(Math.PI/n),Math.PI/2-a2,w,hb,.28]); ps.push([x+Math.cos(a)*r,y,z+Math.sin(a)*r,-a,.36,hb+.04,.36]); }
      inst(boxG(1,1,1),SG,pn,true); inst(boxG(1,1,1),SGD,ps,true); const cap=new T.CylinderGeometry(r+.32,r+.2,.22,n*2); cap.translate(x,y+hb+.11,z); merge([cap],SG,true); };
    const railRing=(x,y,z,R2,n,h,gapA)=>{ const po=[],ra=[],dj=[]; for(let i=0;i<n;i++){ const a=i/n*Math.PI*2; if(gapA!==undefined&&Math.abs(((a-gapA+Math.PI*3)%(Math.PI*2))-Math.PI)<.01) continue; po.push([x+Math.cos(a)*R2,y,z+Math.sin(a)*R2,-a,.3,h,.3]);
        const a2=(i+.5)/n*Math.PI*2, L=2*R2*Math.sin(Math.PI/n), rc=R2*Math.cos(Math.PI/n); ra.push([x+Math.cos(a2)*rc,y+h*.62,z+Math.sin(a2)*rc,Math.PI/2-a2,L,.16,.16]); dj.push([x+Math.cos(a2)*rc,y,z+Math.sin(a2)*rc,Math.PI/2-a2,.22,h*.62,.22]); }
      inst(boxG(1,1,1),SG,po,true); inst(boxG(1,1,1),SG,ra,true); inst(boxG(1,1,1),SGD,dj,true); };
    // 석인(문인·무인): 받침·몸·머리·관 — h 키, ry 바라보는 방향(0이면 +z를 봄) / 석수(석양·석호·석마): 몸·머리·다리
    const FIG=[]; const fig=(x,y,z,ry,h,kind)=>{ const P=g=>{ g.rotateY(ry||0); g.translate(x,y,z); FIG.push(g); }; P(bx(0,0,0,h*.42,.25,h*.36)); const b=new T.CylinderGeometry(h*.15,h*.2,h*.62,8); b.scale(1,1,.7); b.translate(0,.25+h*.31,0); P(b);
      const sh=bx(0,.25+h*.52,0,h*.36,h*.14,h*.2); P(sh); const hd=new T.SphereGeometry(h*.1,8,6); hd.scale(1,1.15,1); hd.translate(0,.25+h*.74,0); P(hd); P(kind==='mu'?bx(0,.25+h*.8,0,h*.2,h*.12,h*.2):bx(0,.25+h*.82,0,h*.16,h*.16,h*.12)); if(kind==='mu') P(bx(0,.25,h*.14,h*.05,h*.62,h*.05)); else P(bx(0,.25+h*.3,h*.12,h*.08,h*.26,h*.04)); };
    const beast=(x,y,z,ry,L,kind)=>{ const P=g=>{ g.rotateY(ry||0); g.translate(x,y,z); FIG.push(g); }; const hh=kind==='ma'?L*.75:L*.5; P(bx(0,0,0,L*.42,.18,L*1.05)); P(bx(0,.18+hh*.42,0,L*.38,hh*.36,L*.86));
      if(kind==='ma'){ for(const sx of [-1,1]) for(const sz of [-1,1]) P(bx(sx*L*.13,.18,sz*L*.32,L*.1,hh*.42,L*.1)); P(bx(0,.18+hh*.62,L*.42,L*.18,hh*.42,L*.22)); P(bx(0,.18+hh*.9,L*.55,L*.14,L*.16,L*.3)); }
      else { P(bx(0,.18,0,L*.34,hh*.42,L*.8)); const hd=bx(0,.18+hh*.5,L*.44,L*.3,hh*.42,L*.3); P(hd); if(kind==='yang'){ for(const sx of [-1,1]){ const t=new T.TorusGeometry(L*.07,L*.03,5,8); t.rotateY(Math.PI/2); t.translate(sx*L*.16,.18+hh*.75,L*.42); P(t); } } } };
    const figFlush=()=>{ if(FIG.length) merge(FIG.splice(0),SG,true); };
    // 장명등(팔각) · 망주석 · 혼유석(고석 n)
    const lantern=(x,y,z,h)=>{ const G=[]; const c=(r1,r2,hh,yy,s)=>{ const g=new T.CylinderGeometry(r1,r2,hh,s||8); g.translate(x,y+yy+hh/2,z); G.push(g); }; c(h*.2,h*.24,h*.12,0); c(h*.07,h*.08,h*.3,h*.12); c(h*.17,h*.12,h*.08,h*.42); c(h*.13,h*.13,h*.22,h*.5); c(.01,h*.24,h*.18,h*.72); c(.02,h*.06,h*.1,h*.9); merge(G,SG,true); K.b(x,y+h*.53,z,h*.16,h*.14,h*.27,K.col(0x2a2826)); };
    const mangju=(x,y,z,h)=>{ const g=new T.CylinderGeometry(h*.07,h*.08,h*.82,8); g.translate(x,y+h*.41,z); const b=bx(x,y,z,h*.26,h*.12,h*.26); const s=new T.SphereGeometry(h*.09,8,6); s.translate(x,y+h*.88,z); merge([g,b,s],SG,true); };
    const honyu=(x,y,z,w,d)=>{ const gs=[]; for(const [sx,sz] of [[-.36,-.3],[.36,-.3],[-.36,.3],[.36,.3],[0,0]]){ const c=new T.CylinderGeometry(.2,.22,.45,8); c.scale(1,1,1); c.translate(x+sx*w,y+.22,z+sz*d); gs.push(c); } gs.push(bx(x,y+.42,z,w,.35,d)); merge(gs,SG,true); };
    // 정자각(丁자): 정전 3칸×2칸 맞배 + 앞 배전 1칸×2칸 맞배(용마루가 직교) — 중심 x,z(정전), y 기단 높이, ry
    const jeongja=(x,z,yb,o)=>{ o=o||{}; const lay=o.layer||1; const G=hall7({x,z,ry:o.ry||0,layer:lay,bays:[3.1,3.4,3.1],dbays:[2.7,2.7],y0:yb,bm:.9,baseMat:ASH,H:3.1,ik:true,dan:true,roof:'m',rh:2.9,ov:1.4,inner:true,fill:(sd)=>sd==='f'?'pan':'wall'}); pung7(G,1.4,C7.RUD);
      const B=hall7({x,z:z+G.D/2+2.9,ry:o.ry||0,layer:lay,bays:[3.4],dbays:[2.9,2.9],y0:yb,bm:.9,baseMat:ASH,H:3.1,ik:true,dan:true,roof:'m',rh:2.6,ov:1.3,fill:()=>'open'}); pung7(B,1.3,C7.RUD);
      K.cur=K.layer(lay); stairs7(x+1.9,z+G.D/2+6.6,1.4,yb,Math.max(2,Math.round(yb/.25)),0,ASH); stairs7(x-G.L/2-1.4,z+.8,1.4,yb,Math.max(2,Math.round(yb/.25)),-Math.PI/2,ASH); return G; };
    // 참도: 가운데 높은 신도 + 오른쪽(+x) 낮은 어도 — z0→z1(z0>z1)
    const chamdo=(x,z0,z1,y,ry)=>{ const L=Math.abs(z0-z1), zc=(z0+z1)/2; tbox(x-.55,y,zc,1.1,.2,L,ASH,2.4,ry); tbox(x+.65,y,zc,1.1,.1,L,ASH,2.4,ry); };
    // 원형 다층석탑: 원반 지붕돌 + 둥근 몸돌, n층
    const roundPagoda=(x,z,n,r0,hs,y0,mat)=>{ const gs=[]; let y=y0||0; const c=(r1,r2,hh)=>{ const g=new T.CylinderGeometry(r1,r2,hh,20); g.translate(x,y+hh/2,z); gs.push(g); y+=hh; }; c(r0*1.5,r0*1.6,.5); c(r0*1.3,r0*1.35,.6); for(let i=0;i<n;i++){ const k=Math.pow(.9,i); c(r0*.62*k,r0*.62*k,hs*.42*k); c(r0*1.2*k,r0*1.3*k,hs*.16*k); c(r0*.95*k,r0*1.2*k,hs*.08*k); } merge(gs,mat||SG,true); return y; };
    // 성벽(지형 따라): 점 목록 [[x,z]…], 높이장 hf, 높이 h, 두께 th, 여장 높이 ph — 인스턴스(몸·여장)
    const fortWall=(pts,hf,h,th,mat,o)=>{ o=o||{}; const W=[],Pp=[]; for(let i=0;i<pts.length-1;i++){ const [x0,z0]=pts[i],[x1,z1]=pts[i+1]; const L=Math.hypot(x1-x0,z1-z0); if(L<.2) continue; const n=Math.max(1,Math.ceil(L/(o.seg||5))); for(let k=0;k<n;k++){ const xa=x0+(x1-x0)*k/n, za=z0+(z1-z0)*k/n, xb=x0+(x1-x0)*(k+1)/n, zb=z0+(z1-z0)*(k+1)/n; const xm=(xa+xb)/2, zm=(za+zb)/2, a=Math.atan2(xb-xa,zb-za), ll=L/n; const y=Math.min(hf(xa,za),hf(xb,zb),hf(xm,zm));
          W.push([xm,y-2,zm,a,th,h+2,ll+.15]); const np=Math.max(1,Math.round(ll/2.2)); for(let q=0;q<np;q++){ const t=(q+.5)/np; Pp.push([xa+(xb-xa)*t,y+h,za+(zb-za)*t,a,th*.45,o.ph||1.1,ll/np-.5]); } } }
      inst(boxG(1,1,1),mat,W,true,o.grp); inst(boxG(1,1,1),o.pmat||mat,Pp,true,o.grp); };

    // ---------- 0: 길 · 섬 ----------
    K.layer(0);
    const TR=site7({flat:[-320,320,-320,320],R:2600,ramp:300,rough:.4,hills:[[-520,-620,420,380,120,1.3],[1300,-500,700,600,160,1.3],[-1300,900,700,600,140,1.3]],
      groundC:(x,z,n)=>[.5+.03*n,.5+.03*n,.49+.03*n],near:320,forest:{R:1900,sp:14,clear:500,minH:6,dens:.85}});
    const BRK=E.tmat(E.wallTex('k16_brk','#3b3935',['#77746d','#827f78','#6c6a64','#8e8b83','#7a766d'],20,34,52),0x7a776f,{tint:0xc9c4ba});
    { K.cur=K.life; flat7(0,0,240,240,.015,C7.ASP,8);
      K.cur=K.layer(0); const PV=K.col(0xbdb4a3,{roughness:.95}); const GR=K.col(0x6f8f4e,{roughness:1});
      // 섬: 문 둘레 포장 + 옹성 안팎 잔디(추정)
      flat7(0,2,64,60,.06,PV,4); flat7(-23,-14,14,22,.08,GR,4); flat7(23,-14,14,22,.08,GR,4); flat7(0,33,40,6,.08,GR,4);
      for(const [x,z,w,d] of [[0,32,64,.4],[0,-28,64,.4],[32,2,.4,60],[-32,2,.4,60]]) K.b(x,0,z,w,.18,d,K.col(0x9a948a));
      K.cur=K.life; const ln=K.col(0xe8e4da); for(const z of [44,-40]) for(let x=-110;x<110;x+=8) K.b(x,.02,z,4,.02,.18,ln);
      for(const x of [44,-44]) for(let z=-110;z<110;z+=8) K.b(x,.02,z,.18,.02,4,ln);
      // 횡단보도(남·북)
      for(const z of [52,-48]) for(let x=-8;x<=8;x+=1.6) K.b(x,.02,z,.8,.02,5,ln); }
    // ---------- 1: 옹성(벽돌 반원) + 옹성 홍예문 + 남은 성벽 토막 ----------
    lay7(1);
    const ZF=5.5, RO=17, THo=4.4, HO=5.0;
    { const n=30, gapA=.2; // 가운데(남) 홍예문 자리 비움
      const segs=[]; for(let k=0;k<n;k++){ const t0=Math.PI*k/n, t1=Math.PI*(k+1)/n, tm=(t0+t1)/2; if(Math.abs(tm-Math.PI/2)<gapA) continue; segs.push([t0,t1]); }
      for(const [t0,t1] of segs){ const xa=Math.cos(t0)*RO, za=ZF+Math.sin(t0)*RO, xb=Math.cos(t1)*RO, zb=ZF+Math.sin(t1)*RO; tbox((xa+xb)/2,-.2,(za+zb)/2,THo,HO+.2,Math.hypot(xb-xa,zb-za)+.5,BRK,2.0,Math.atan2(xb-xa,zb-za)); }
      // 아래 돌 기단 띠(지대석)
      for(const [t0,t1] of segs){ const rr=RO+THo/2-.15; const xa=Math.cos(t0)*rr, za=ZF+Math.sin(t0)*rr, xb=Math.cos(t1)*rr, zb=ZF+Math.sin(t1)*rr; tbox((xa+xb)/2,-.2,(za+zb)/2,.5,1.0,Math.hypot(xb-xa,zb-za)+.3,ASH,2.4,Math.atan2(xb-xa,zb-za)); }
      // 凸자 여장(바깥·안 가장자리) + 지붕돌
      const pp=[], cp=[]; const m=64; for(let k=0;k<m;k++){ const t=Math.PI*(k+.5)/m; if(Math.abs(t-Math.PI/2)<gapA+.05) continue; for(const [rx,hh] of [[RO+THo/2-.3,1.25],[RO-THo/2+.25,.7]]){ pp.push([Math.cos(t)*rx,HO,ZF+Math.sin(t)*rx,-t+Math.PI/2,1.3,hh,.5]); if(hh>1) cp.push([Math.cos(t)*rx,HO+hh,ZF+Math.sin(t)*rx,-t+Math.PI/2,1.42,.14,.72]); } }
      inst(boxG(1,1,1),BRK,pp); inst(boxG(1,1,1),C7.ST2,cp);
      // 옹성 홍예문(가운데, 남쪽) — 돌 홍예 + 오성지 + 위 1칸 누각
      yukchuk7(0,ZF+RO,7.6,THo+.6,HO+.4,[[0,3.4,3.9]],{tm:2.4,parapet:false});
      K.cur=K.layer(1); K.b(0,HO+.4,ZF+RO+THo/2+.32,7.6,.9,.3,BRK); // 오성지 벽(구멍 다섯)
      for(let i=-2;i<=2;i++) K.b(i*1.15,HO+.62,ZF+RO+THo/2+.48,.42,.42,.04,K.col(0x161412));
      const it=[]; for(const s of [-1,1]) it.push([s*.9,0,ZF+RO-.6,s*.7,1.7,3.4,.14]); inst(boxG(1,1,1),C7.RED,it);
      hall7({x:0,z:ZF+RO-.2,layer:1,bays:[3.2],dbays:[2.8],yb:HO+.4,y0:HO+.4,H:2.4,cr:.18,ik:true,dan:true,roof:'p',rh:1.3,ov:1.0,sori:.3,fill:()=>'open'});
      // 성벽 토막(석축 양끝에 붙은 몸체 — 적대 자리, 지금은 짧게 끊김)
      for(const s of [-1,1]){ tbox(s*16.5,-.2,ZF-3.6,7,HO+.6,7.2,ASH,2.4); tbox(s*20.6,-.2,ZF-3.6,1.2,HO+.2,7.2,ASH,2.4); }
      const pq=[]; for(const s of [-1,1]) for(let x=13.6;x<20.4;x+=1.55) pq.push([s*x,HO+.6,ZF-3.6+3.3,0,1.3,1.15,.5]); inst(boxG(1,1,1),BRK,pq); }
    // ---------- 2: 석축 + 홍예 + 판문 ----------
    lay7(2);
    const YH=6.0, SW=26, SD=11;
    yukchuk7(0,0,SW,SD,YH,[[0,4.6,5.6]],{tm:2.4,parapet:false});
    { K.cur=K.layer(2); const it=[]; for(const s of [-1,1]) it.push([s*1.2,0,-1.8,s*.85,2.3,5.0,.18]); inst(boxG(1,1,1),C7.RED,it);
      // 석축 윗면 둘레 벽돌 여장(凸)
      const pp=[]; for(const zz of [SD/2-.3,-SD/2+.3]) for(let x=-SW/2+.7;x<SW/2;x+=1.55) pp.push([x,YH,zz,0,1.25,1.0,.5]); for(const xx of [SW/2-.3,-SW/2+.3]) for(let z=-SD/2+1.2;z<SD/2-.8;z+=1.55) pp.push([xx,YH,z,0,.5,1.0,1.25]); inst(boxG(1,1,1),BRK,pp);
      K.b(0,YH-.3,SD/2+.02,SW+.1,.3,.1,C7.ST2); K.b(0,YH-.3,-SD/2-.02,SW+.1,.3,.1,C7.ST2);
      // 오르는 돌계단(북쪽 성 안, 석축 양옆)
      stairs7(SW/2+1.2,-SD/2-6.6,2.0,YH,18,Math.PI,C7.ST); stairs7(-SW/2-1.2,-SD/2-6.6,2.0,YH,18,Math.PI,C7.ST);
      for(const s of [-1,1]) tbox(s*(SW/2+1.2),-.2,-SD/2-3.3,2.2,.5,6.6,ASH,2.4); }
    // ---------- 3: 문루(정면 5칸 × 측면 2칸, 중층 우진각, 다포) ----------
    lay7(3);
    const ML=hall7({x:0,z:0,layer:3,bays:[3.5,3.9,4.6,3.9,3.5],dbays:[3.5,3.5],yb:YH,y0:YH,H:4.0,cr:.3,inner:true,dapo:true,dan:true,roof:'u',rh:1.7,ov:2.1,sori:.45,fill:()=> 'open',
      up:{bays:[3.5,3.9,4.6,3.9,3.5],dbays:[3.5,3.5],H:3.2,cr:.28,dapo:true,roof:'u',rh:4.6,ov:2.3,sori:.55,fill:(sd)=>(sd==='f'||sd==='b')?'pan':'pan'}});
    { K.cur=K.layer(3); const yU=ML.upper.yb; const rl=[], rp=[];
      for(const zs of [3.5+.25,-3.5-.25]){ rl.push([0,yU+.75,zs,0,19.6,.08,.08]); for(let x=-9.7;x<=9.7;x+=.5) rp.push([x,yU,zs,0,.06,.75,.06]); }
      inst(boxG(1,1,1),C7.RED,rl); inst(boxG(1,1,1),C7.RED,rp);
      // 현판(남·북)
      K.b(0,yU+2.1,3.5+.22,3.0,.9,.1,K.col(0x1d1813)); K.b(0,yU+2.25,3.5+.28,2.4,.56,.02,K.col(0xe8dcb8));
      K.b(0,yU+2.1,-3.5-.22,3.0,.9,.1,K.col(0x1d1813)); K.b(0,yU+2.25,-3.5-.28,2.4,.56,.02,K.col(0xe8dcb8));
      // 위층 지붕 하얀 양성 마루(용마루·내림마루 위 덧줄) — 위층 지붕: 처마 끝 ye, 높이 rh
      const U=ML.upper, RE=U.L+2*2.3, RD=U.D+2*2.3, ye=U.ye, rh=4.6, R=RE-RD; const WHR=K.col(0xe9e5dc,{roughness:.9});
      K.b(0,ye+rh-.05,0,R+.6,.55,.75,WHR);
      const hs=[]; for(const s1 of [-1,1]) for(const s2 of [-1,1]){ const a0=s1*R/2, a1=s1*(RE/2-.6), b1=s2*(RD/2-.6); const n=14; for(let k=0;k<n;k++){ const t=(k+.5)/n; const a=a0+(a1-a0)*t, b=b1*t; const tt=Math.max(Math.abs(b)/(RD/2),(Math.abs(a)-R/2)/(RD/2)); const y=ye+rh*(1-(1-Math.pow(1-Math.min(1,tt),1.7)))+.05; hs.push([a,y,b,Math.atan2(a1-a0,b1),.34,.32,Math.hypot(a1-a0,b1)/n+.05]); } }
      inst(boxG(1,1,1),WHR,hs); }
    // ---- 주변: 둘레 상가(2~5층) · 팔달산(북서) · 가로수 ----
    { const B=[]; let s=23; const rr=()=>{ s=(s*16807)%2147483647; return s/2147483647; };
      for(let x=-280;x<=280;x+=24) for(let z=-280;z<=280;z+=22){ if(Math.abs(x)<64&&Math.abs(z)<66) continue; if(Math.abs(z-48)<9||Math.abs(z+44)<9||Math.abs(x)<9) continue;
        const mk=(z<-60&&Math.abs(x)<150); const h=mk?(5+rr()*3):(7+rr()*10); B.push([x+(rr()-.5)*4,z+(rr()-.5)*4,17+rr()*5,15+rr()*5,h,mk?0x8e9196:[0xc9c2b4,0xb8b2a6,0xd6cfc2,0xa9a49b,0xbfb6a4][Math.floor(rr()*5)]]); }
      blocks7(B); }
    city7(300,1500,60,(x,z)=>12+E.vn(x*.004,z*.004)*26,(x,z)=>!(Math.abs(x)<300&&Math.abs(z)<300)&&!(x<-200&&z<-250&&x>-900&&z>-1000));
    E.forest([[-30,0,24,8,0,.3,1],[30,0,24,9,0,.5,1],[-30,0,-22,8,1,.6,1],[30,0,-22,9,1,.2,1],[-54,0,-56,9,0,.4,1],[54,0,-56,9,0,.6,1],[-54,0,56,8,0,.7,1],[54,0,56,9,0,.1,1]],{trunks:true,cast:true,grp:K.life});
    tidy7(1); K.cur=null;
  }},
 baegyangsa:{dims:"백양사 들머리, 운문암 계곡과 천진암 계곡이 만나는 자리의 누각 · 1350 각진국사 창건 전승 → 1370 큰비로 무너짐 → 1377 청수 스님이 다시 지음 → 1950 한국전쟁 때 불탐 → 1985~1986 복원 → 2009 해체 뒤 다시 세움 · 2층 누각, 팔작 지붕 · 누각 안 현판 180여 개 · 앞은 계곡을 막은 못, 뒤로 백학봉 바위 절벽",desc:"쌍계루는 이름 그대로 '두 계곡이 만나는 곳의 누각'이에요. 백암산의 운문암 계곡과 천진암 계곡 물이 이 누각 앞에서 만나고, 그 물을 막아 만든 못이 누각을 한 번 더 비춰 줘요. 고려 말 각진국사가 처음 세웠다고 전하고, 큰비에 무너진 것을 1377년에 다시 지었는데, 이때 이색과 정도전이 글을 쓰고 정몽주가 시를 남겼어요. 한국전쟁 때 불탄 것을 1980년대에 다시 지었고, 2009년에는 주춧돌이 묻히고 처마가 썩어 해체한 뒤 다시 세웠어요. 아래층은 기둥만 서 있는 트인 공간이고 위층은 난간을 두른 마루예요. 못 건너편에서 보면 누각과 그 뒤 하얀 백학봉 절벽, 가을 단풍이 물 위에 겹쳐 비쳐 백양사를 대표하는 풍경이 돼요.",feats:["두 계곡 물이 만나는 자리에 앉은 2층 누각","아래층은 트인 기둥, 위층은 난간 두른 마루 — 팔작 지붕","계곡을 막아 만든 못에 비친 누각과 단풍","뒤로 병풍처럼 선 하얀 백학봉 바위 절벽","누각 안 현판 180여 개 — 이색·정도전·정몽주의 글과 시"],see:["못 건너편에서 본 누각과 백학봉, 물에 비친 모습","이른 아침 물안개 낀 못가","위층 마루에서 내려다본 두 계곡의 물"],plan:{"w":140,"d":120,"walls":[[-8.1,-3,16.2,6]],"circles":[[-4,34,26]],"notes":[[0,0,"쌍계루"],[-4,34,"못"],[-58,-10,"운문암 계곡"],[52,-24,"천진암 계곡"],[0,-50,"백양사 경내 쪽"],[0,-90,"백학봉(뒤)"]],"grid":10},sec:{"h":11,"d":6,"lift":2.6},eye:{"az":1.66,"el":0.05,"dist":1.3,"cy":5,"cx":0,"cz":0},thumb:{"c":[0,-4],"y":10,"r":42,"az":1.64,"el":0.06},build(K){
// 출처: 한국학중앙연구원 디지털인문학 위키 「백양사 쌍계루」(운문암 계곡과 천진암 계곡 물이 만나는 곳, 1350 각진국사, 1370 큰비로 무너짐, 1377 청수 스님 재건, 이색·정도전 글·정몽주 시, 1950 한국전쟁 소실, 1985 복원, 2009 주춧돌이 묻히고 처마가 썩어 해체 뒤 재건, 현판 180여 개) · 한국관광공사 구석구석(두 계곡물이 쌍계루 앞에서 연못을 이룸, 연못·백학봉, 지금 건물 1986 건립) · 국가유산청 누리집 「장성 백양사 쌍계루」 소개(앞은 계곡을 막아 만든 연못, 뒤로 기암절벽)
// 추정: 칸수(정면 5칸·측면 2칸으로 둠 — 자료에서 확인 못 함, 사진 기억), 칸 폭(정면 약 16 m·측면 6 m), 아래층 높이 2.6 m·위층 높이, 지붕 높이, 단청, 기단 높이, 못 모양·크기, 두 계곡 물길 위치, 징검다리·돌다리 위치(못 왼쪽), 백학봉 거리·높이(실제보다 가깝고 낮게 — 약 330 m 뒤·180 m 위로 압축), 절벽 모양, 단풍나무 위치. 모형 정면(+z)=못 쪽
    K.life.children.slice().forEach(o=>{ o.traverse(q=>{ if(q.isMesh&&[K.M.leaf1,K.M.leaf2,K.M.leaf3,K.M.trunk].includes(q.material)) q.visible=false; }); }); // 렌더러 기본 나무(원점) 숨김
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
      if(dt>0){ for(const s of [-1,1]){ const a=s*R/2; K.surf((u,v)=>{ const b=-dt*DD/2+dt*DD*u; const yt=yf(a-s*.02,b), yb=y0-thk; return P(a-s*.05,b,yb+(yt-yb)*v); },12,1,o.gmat||um); } }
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
      const tmat=(t,hex,o)=>{ const m=new TT.MeshStandardMaterial(Object.assign({color:t?0xffffff:hex,map:t||null,roughness:.95},o||{})); m.color.convertSRGBToLinear(); if(t&&o&&o.tint) m.color.setHex(o.tint).convertSRGBToLinear(); return m; };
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
    // ===== K7 한옥·도시 키트(이 build 안에서만): 재료 · 전각(hall7) · 담(wall7) · 지형(site7) · 도시 블록(blocks7) · 마을 인스턴스(village7) =====
    const C7={WD:K.col(0x7a5f47,{roughness:.88}),WDL:K.col(0x9c7d5c,{roughness:.88}),WDD:K.col(0x55432f,{roughness:.9}),WH:K.col(0xece5d4,{roughness:.97}),PAPER:K.col(0xf1ead8,{roughness:.95}),RED:K.col(0x8a3a2a,{roughness:.82}),GRN:K.col(0x2e6a5c,{roughness:.8}),BLU:K.col(0x2d5470,{roughness:.8}),YEL:K.col(0xc9a24a,{roughness:.8}),GW:K.M.giwa,RU:K.col(0x5c4b3c),RUD:K.col(0x356a60,{roughness:.85}),DR:K.col(0x2d2b28),ST:K.col(0xaaa395,{roughness:.95}),ST2:K.col(0x8c8679,{roughness:.95}),GRAN:K.col(0xc7c2b6,{roughness:.9}),MUD:K.col(0xb99f7a,{roughness:1}),TH:K.col(0xbfa36c,{roughness:1}),BRK:K.col(0x8e4a35,{roughness:.9}),CONC:K.col(0xb9b5ad,{roughness:.9}),BAS:K.col(0x4a4642,{roughness:.95}),ASP:K.col(0x55575a,{roughness:.95}),GRS:K.col(0x6f8a4e,{roughness:1})};
    const STW=E.tmat(E.wallTex('k7_wall','#6a5d4c',['#9b8f7c','#a99c86','#8b7f6c','#b3a58e','#7f7563','#c0b39a'],56,46,110),0xa59a86,{tint:0xdcd2c0});
    const ASH=E.tmat(E.wallTex('k7_ash','#8e8a82',['#c9c4b8','#bdb8ac','#d3cec2','#b4afa3'],120,160,260),0xc7c2b6,{tint:0xe6e1d6}); // 다듬은 화강석(장대석)
    const BASW=E.tmat(E.wallTex('k7_bas','#2c2a28',['#4a4642','#555049','#3f3b37','#5d5851'],50,40,90),0x4a4642,{tint:0xbdb7ad}); // 제주 현무암 돌담
    const MAS=E.tmat(E.masTex(),0xd2c6a6,{tint:0xd9cdb2});
    const tm7=(key,draw,base)=>{ const t=E.tex(key,256,draw); const m=new T.MeshStandardMaterial({map:t,roughness:.9}); if(!t) m.color.setHex(base).convertSRGBToLinear(); return m; };
    C7.DOOR=tm7('h18_door',(g,N)=>{ g.fillStyle='#e9e1cc'; g.fillRect(0,0,N,N); g.fillStyle='#5f4b37'; const lw=N/4; for(let l=0;l<4;l++){ const x0=l*lw; g.fillRect(x0,0,7,N); g.fillRect(x0+lw-7,0,7,N); for(let x=x0+14;x<x0+lw-10;x+=9) g.fillRect(x,0,2.6,N); for(const y0 of [10,N*.47,N-34]) for(let k=0;k<3;k++) g.fillRect(x0,y0+k*8,lw,2.6); g.fillRect(x0,0,lw,7); g.fillRect(x0,N-7,lw,7); } },0xcbbfa4);
    C7.PAN=tm7('h18_pan',(g,N)=>{ g.fillStyle='#6d5640'; g.fillRect(0,0,N,N); for(let x=0;x<N;x+=N/7){ g.fillStyle='rgba(0,0,0,.25)'; g.fillRect(x,0,2,N); } g.fillStyle='#3e3126'; g.fillRect(N/2-2,0,4,N); for(const y of [N*.18,N*.8]) g.fillRect(0,y,N,9); g.fillStyle='#b8a27a'; g.beginPath(); g.arc(N/2-14,N/2,5,0,7); g.arc(N/2+14,N/2,5,0,7); g.fill(); },0x6d5640);
    C7.DANT=tm7('h18_dan',(g,N)=>{ g.fillStyle='#4f8a74'; g.fillRect(0,0,N,N); g.fillStyle='#2f5f86'; g.fillRect(0,0,N,N*.16); g.fillRect(0,N*.84,N,N*.16); for(const x0 of [0,N*.62]){ const cs=['#b8432e','#f1ead7','#2f5f86','#f1ead7','#b8432e','#e0b54c']; cs.forEach((c,i)=>{ g.fillStyle=c; g.fillRect(x0+i*N*.05,N*.16,N*.035,N*.68); }); g.fillStyle='#e9c25a'; g.beginPath(); g.arc(x0+N*.33,N/2,N*.13,0,7); g.fill(); g.fillStyle='#b8432e'; g.beginPath(); g.arc(x0+N*.33,N/2,N*.06,0,7); g.fill(); } },0x4f8a74);
    // 렌더러가 build 뒤에 K.life에 더하는 기본 소품(벤치·볼라드·일반 나무, keep=0이면 사람까지) 숨김 — build 맨 끝에서 부를 것
    const tidy7=keep=>{ const L=K.life, add0=L.add; L.add=function(...a){ a.forEach(o=>{ if(keep&&o.isMesh&&!o.isInstancedMesh&&o.material===K.M.people) return; o.visible=false; }); return add0.apply(this,a); }; };
    const lay7=i=>{ K.layer(i); };
    // 질감 바닥판(UV를 크기에 맞춤) — y는 윗면
    const flat7=(x,z,w,d,y,mat,tm,ry)=>{ const g=new T.PlaneGeometry(w,d); g.rotateX(-Math.PI/2); const uv=g.attributes.uv; for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*w/(tm||4),uv.getY(i)*d/(tm||4)); const m=new T.Mesh(g,mat); m.position.set(x,y,z); if(ry) m.rotation.y=ry; m.receiveShadow=true; (K.cur||K.layer(0)).add(m); return m; };
    // 전각 한 채 — o: x,z,ry,layer,bays[],dbays[],y0(기단 높이),bm(기단 여유),H(기둥),roof('p' 팔작·'m' 맞배·'u' 우진각),rh,ov(처마),dan(단청),dapo,fill(side,i)→'door'|'win'|'wall'|'open'|'board',lift(누마루 높이),sqLow(아래 돌기둥),inner,up{…윗층},parent,yb
    const hall7=(o)=>{ const g=new T.Group(); g.position.set(o.x||0,0,o.z||0); g.rotation.y=o.ry||0; (o.parent||K.layer(o.layer===undefined?1:o.layer)).add(g); const prev=K.cur; K.cur=g;
      const bays=o.bays||[3,3,3], db=o.dbays||[2.4,2.4]; const L=bays.reduce((a,b)=>a+b,0), D=db.reduce((a,b)=>a+b,0);
      const xs=[-L/2]; bays.forEach(b=>xs.push(xs[xs.length-1]+b)); const zs=[-D/2]; db.forEach(b=>zs.push(zs[zs.length-1]+b));
      const y0=o.y0===undefined?.6:o.y0, H=o.H||3, bm=o.bm===undefined?1.1:o.bm, dan=!!o.dan, r=o.cr||.17;
      const COL=o.colMat||(dan?C7.RED:C7.WD), BEAM=o.beamMat||(dan?C7.GRN:C7.WDD);
      let yb=o.yb!==undefined?o.yb:y0;
      if(o.yb===undefined&&!o.noBase&&y0>0){ tbox(0,-.5,0,L+2*bm,y0+.5-.08,D+2*bm,o.baseMat||STW,2.4); K.b(0,y0-.08,0,L+2*bm+.06,.08,D+2*bm+.06,o.capMat||C7.ST2); }
      const cols=[]; for(let i=0;i<xs.length;i++) for(let j=0;j<zs.length;j++){ const edge=i===0||j===0||i===xs.length-1||j===zs.length-1; if(edge||o.inner) cols.push([xs[i],zs[j],edge]); }
      if(o.yb===undefined&&o.chos!==false) inst(cylG(r*1.65,.22,8,r*1.45),C7.ST,cols.map(c=>[c[0],yb,c[1]]));
      const c0=o.yb===undefined?.22:0;
      if(o.lift){ const lc=cols.map(c=>[c[0],yb+c0,c[1]]); if(o.sqLowEdge){ const ed=[],inn=[]; cols.forEach((c,i)=>(c[2]?ed:inn).push(lc[i])); inst(boxG(r*2.8,o.lift-c0,r*2.8),o.lowMat||C7.GRAN,ed); inst(cylG(r*1.45,o.lift-c0,14,r*1.45),o.lowMat||C7.GRAN,inn); } else if(o.sqLow) inst(o.lowRound?cylG(r*1.3,o.lift-c0,12,r*1.2):boxG(r*2.8,o.lift-c0,r*2.8),o.lowMat||C7.GRAN,lc); else inst(cylG(r*1.05,o.lift-c0,10,r),COL,lc);
        K.b(0,yb+o.lift,0,L+.5,.28,D+.5,C7.WDD);
        if(o.rail!==false){ const rl=[], rp=[]; const ry0=yb+o.lift+.28; for(const [sd,arr,cst,rot] of [['f',xs,D/2+.22,0],['b',xs,-D/2-.22,0],['l',zs,-L/2-.22,1],['r',zs,L/2+.22,1]]){ const len=(rot?D:L)+.44; rl.push(rot?[cst,ry0+.62,0,0,.1,.08,len]:[0,ry0+.62,cst,0,len,.08,.1]); rl.push(rot?[cst,ry0+.08,0,0,.08,.06,len]:[0,ry0+.08,cst,0,len,.06,.08]); const n=Math.round(len/.55); for(let k=0;k<=n;k++){ const t=-len/2+len*k/n; rp.push(rot?[cst,ry0,t,0,.06,.62,.06]:[t,ry0,cst,0,.06,.62,.06]); } } inst(boxG(1,1,1),o.railMat||(dan?C7.RED:C7.WDD),rl); inst(boxG(1,1,1),o.railMat||(dan?C7.RED:C7.WDD),rp); }
        yb=yb+o.lift+.28; }
      const cu=cols.filter(c=>!o.lift||c[2]||o.innerUp).map(c=>[c[0],yb+(o.lift?0:c0),c[1]]); const Hc=H-(o.lift?0:c0);
      if(o.sqUp) inst(boxG(r*2.2,Hc,r*2.2),COL,cu); else inst(cylG(r,Hc,10,r*.9),COL,cu);
      // 벽·창호(인스턴스 상자: [x,y,z,ry,sx,sy,sz])
      const fill=o.fill||((sd)=>(sd==='f'||sd==='b')?'door':'wall'); const pP=[],pF=[],pW=[],pB=[],pM=[],pD=[],pPn=[]; const yw=yb+(o.lift?0:c0), hw=Hc-.36;
      for(const [sd,arr,cst,rot] of [['f',xs,zs[zs.length-1],0],['b',xs,zs[0],0],['l',zs,xs[0],1],['r',zs,xs[xs.length-1],1]]){ for(let i=0;i<arr.length-1;i++){ const a0=arr[i]+r*.8, a1=arr[i+1]-r*.8, w=a1-a0, am=(a0+a1)/2; const t=fill(sd,i,arr.length-1); if(t==='open'||w<=.1) continue;
          const B=(a,y,ww,h,th)=>rot?[cst,y,a,0,th,h,ww]:[a,y,cst,0,ww,h,th];
          if(t==='door'){ pM.push(B(am,yw,w,.42,.16)); pD.push(B(am,yw+.42,w,hw-.42,.09)); }
          else if(t==='win'){ pW.push(B(am,yw,w,1.0,.16)); pP.push(B(am,yw+1.0,w,Math.max(.3,hw-1.5),.09)); pW.push(B(am,yw+1.0+Math.max(.3,hw-1.5),w,Math.max(.05,hw-1.0-Math.max(.3,hw-1.5)),.16)); pF.push(B(am,yw+1.0,.07,Math.max(.3,hw-1.5),.14)); }
          else if(t==='board'){ pB.push(B(am,yw,w,hw,.12)); } else if(t==='pan'){ pPn.push(B(am,yw,w,hw,.12)); }
          else { pW.push(B(am,yw,w,hw,.16)); pF.push(B(am,yw+hw*.48,w,.12,.18)); } } }
      const bx1=boxG(1,1,1); inst(bx1,C7.PAPER,pP); inst(bx1,C7.WD,pF); inst(bx1,o.wallMat||C7.WH,pW); inst(bx1,C7.WDD,pB); inst(bx1,C7.WDD,pM); inst(bx1,C7.DOOR,pD); inst(bx1,C7.PAN,pPn);
      // 창방·평방·공포
      const yt=yb+H; const bm2=[]; for(const [len,cst,rot] of [[L+.3,D/2,0],[L+.3,-D/2,0],[D+.3,-L/2,1],[D+.3,L/2,1]]) bm2.push(rot?[cst,yt-.34,0,0,.26,.34,len]:[0,yt-.34,cst,0,len,.34,.26]); inst(bx1,dan&&!o.beamMat?C7.DANT:BEAM,bm2);
      let ytop=yt; if(o.dapo||o.ik){ const bh=o.dapo?.62:.32; const pb=[]; for(const [len,cst,rot] of [[L+.5,D/2,0],[L+.5,-D/2,0],[D+.5,-L/2,1],[D+.5,L/2,1]]) pb.push(rot?[cst,yt,0,0,.36,.16,len]:[0,yt,cst,0,len,.16,.36]); inst(bx1,dan?C7.GRN:C7.WD,pb);
        const br=[]; const step=o.dapo?1.0:0; const pts=[]; if(o.dapo){ for(const [arr,cst,rot] of [[xs,D/2,0],[xs,-D/2,0],[zs,-L/2,1],[zs,L/2,1]]){ const a0=arr[0], a1=arr[arr.length-1]; const n=Math.round((a1-a0)/step); for(let k=0;k<=n;k++){ const a=a0+(a1-a0)*k/n; pts.push(rot?[cst,a,1]:[a,cst,0]); } } } else cols.filter(c=>c[2]).forEach(c=>pts.push([c[0],c[1],0]));
        pts.forEach(p=>{ br.push([p[0],yt+.16,p[1],p[2]?Math.PI/2:0,.34,bh-.16,.7]); }); inst(bx1,dan?C7.YEL:C7.WDL,br); ytop=yt+bh; }
      // 지붕
      const ov=o.ov||1.7, dt=o.dt!==undefined?o.dt:({p:.42,m:1,u:0})[o.roof||'p']; const RE=L+2*ov, RD=D+2*ov; const rh=o.rh||Math.min(RE,RD)*.36;
      let yf=null; if(o.roof!=='none') yf=roofHF(0,ytop-.25,0,RE,RD,rh,{dt,sori:o.sori===undefined?.5:o.sori,mat:o.roofMat||C7.GW,under:o.under||(dan?C7.RUD:C7.RU),thk:.32,gmat:dan?C7.GRN:C7.WD,swap:RD>RE,rmat:C7.DR,rh:.42,rw:.7,ridge:o.up?false:o.ridge});
      if(o.roof!=='none'&&dt<.99&&o.hips!==false&&!o.up&&yf){ const EE=RD>RE?RD:RE, DD=RD>RE?RE:RD, R=Math.max(0,EE-DD*(1-dt)); for(const s1 of [-1,1]) for(const s2 of [-1,1]){ const a0=s1*R/2, b0=dt>0?s2*dt*DD/2:0, a1=s1*EE/2, b1=s2*DD/2; if(RD>RE) hipLine((p,q)=>yf(q,p),0,0,b0,a0,b1,a1,12,C7.DR,.3); else hipLine(yf,0,0,a0,b0,a1,b1,12,C7.DR,.3); } }
      const out={g,ytop,yt,L,D,xs,zs,yb,rh,ye:ytop-.25};
      if(o.up){ const ub=o.up.yb!==undefined?o.up.yb:(ytop-.25+rh+.12); const u=Object.assign({},o.up,{x:0,z:0,ry:0,parent:g,yb:ub,dan:o.up.dan===undefined?dan:o.up.dan}); out.upper=hall7(u);
        // 중층: 아래 지붕과 위층 바닥 사이 판벽(치마) + 바닥판
        K.cur=g; const UL=u.bays.reduce((a,b)=>a+b,0), UD=u.dbays.reduce((a,b)=>a+b,0), y0s=ytop-.6, hs=ub-y0s; const sk=[]; for(const [len,cst,rot] of [[UL+.3,UD/2,0],[UL+.3,-UD/2,0],[UD+.3,-UL/2,1],[UD+.3,UL/2,1]]) sk.push(rot?[cst,y0s,0,0,.24,hs,len]:[0,y0s,cst,0,len,hs,.24]); inst(boxG(1,1,1),dan?C7.RED:C7.WDD,sk); K.b(0,ub-.14,0,UL+.2,.14,UD+.2,C7.WDD); K.cur=prev; }
      K.cur=prev; return out; };
    // 담: 흙/돌 담 + 기와 지붕 — x0,z0 → x1,z1, 높이 h, 재료 mat
    const wall7=(x0,z0,x1,z1,h,o)=>{ o=o||{}; const L=Math.hypot(x1-x0,z1-z0), a=Math.atan2(x1-x0,z1-z0), xm=(x0+x1)/2, zm=(z0+z1)/2, y0=o.y===undefined?-.2:o.y, th=o.th||.6; tbox(xm,y0,zm,th,h,L,o.mat||STW,2.2,a); if(o.cap!==false){ K.b(xm,y0+h,zm,th+.35,.14,L+.3,C7.RU,a); const r=new T.Mesh(boxG(th-.1,.22,L+.2),C7.GW); r.position.set(xm,y0+h+.14,zm); r.rotation.y=a; put(r); K.b(xm,y0+h+.36,zm,.24,.1,L+.2,C7.DR,a); } };
    // 담 둘레(사각) — 앞쪽 가운데 문 폭 gw 비움
    const court7=(cx,cz,w,d,h,gw,o)=>{ o=o||{}; const x0=cx-w/2,x1=cx+w/2,z0=cz-d/2,z1=cz+d/2; wall7(x0,z0,x1,z0,h,o); wall7(x0,z0,x0,z1,h,o); wall7(x1,z0,x1,z1,h,o); if(gw){ wall7(x0,z1,cx-gw/2,z1,h,o); wall7(cx+gw/2,z1,x1,z1,h,o); } else wall7(x0,z1,x1,z1,h,o); };
    // 계단(병합) — 중심 x,z, 폭 w, 앞으로 내려감(+z), 높이 hgt, 단 n, ry
    const stairs7=(x,z,w,hgt,n,ry,mat)=>{ const gs=[]; const rise=hgt/n, run=.32; for(let k=0;k<n;k++) gs.push(bx(0,0,(k+.5)*run,w,hgt-k*rise,run)); const m=merge(gs,mat||C7.ST); m.position.set(x,0,z); if(ry) m.rotation.y=ry; return m; };
    // 지형: flat=[x0,x1,z0,z1] 평탄(대지), hills=E.peaks 목록, water(x,z)→true면 물(높이 waterY), cf 색 함수(선택)
    const site7=(o)=>{ E.own(); const fl=o.flat||[-60,60,-60,60], ramp=o.ramp||90, Rr=o.R||2600;
      const dO=(x,z)=>{ const dx=Math.max(fl[0]-x,0,x-fl[1]), dz=Math.max(fl[2]-z,0,z-fl[3]); return Math.hypot(dx,dz); };
      const hf=(x,z)=>{ if(o.water&&o.water(x,z)) return (o.waterY||-.6)-1.4; const d=dO(x,z); const b=o.base?o.base(x,z):0; if(d<=0) return b-.06; let h=b+E.peaks(x,z,o.hills||[])*E.ss((d-(o.hold||10))/ramp)+(E.fbm(x*.03,z*.03,3)-.5)*(o.rough===undefined?2.2:o.rough)*E.ss(d/40); if(o.water&&o.water(x,z)) h=Math.min(h,(o.waterY||-.6)-1.4); else if(o.water) h=Math.max(h,b-.06); return h; };
      const cf=o.cf||((x,z,h,ny)=>{ const d=dO(x,z); if(d<o.near||(d<12&&!o.near)){ const n=E.fbm(x*.1,z*.1,2); return o.groundC?o.groundC(x,z,n):[.55+.05*n,.52+.04*n,.42]; } if(o.water&&o.water(x,z)) return [.46,.47,.42]; return E.mcol(x,z,h,ny,{far:o.far||600,farW:o.farW||1100,cliff:o.cliff||0}); });
      const axx=(A,ex)=>{ if(!ex) return A; const L=A.concat(ex).sort((a,b)=>a-b); return L.filter((v,i)=>i===0||v-L[i-1]>.05); }; const TR=E.terrain(0,0,0,0,axx(E.axis(Rr,o.n||150,4.2),o.xs),axx(E.axis(Rr,o.n||150,4.2),o.zs),hf,cf);
      if(o.waterY!==undefined){ const wm=new T.Mesh(new T.PlaneGeometry(Rr*2.2,Rr*2.2),E.WATER); wm.rotation.x=-Math.PI/2; wm.position.y=o.waterY; wm.receiveShadow=true; K.life.add(wm); }
      if(o.forest!==false){ const fo=o.forest||{}; E.forest(E.scatter(-(fo.R||1300),fo.R||1300,-(fo.R||1300),fo.R||1300,fo.sp||10,TR.h,(x,z,h)=>{ if(dO(x,z)<(fo.clear||30)) return false; if(o.water&&o.water(x,z)) return false; if(fo.ok&&!fo.ok(x,z,h)) return false; return h>(fo.minH===undefined?1.5:fo.minH)&&E.r()<(fo.dens||.85); },(x,z,h)=>(fo.h||9)+E.vn(x*.05,z*.05)*(fo.hv||7),(x,z,h)=>fo.kind!==undefined?fo.kind:(E.vn(x*.03+3,z*.03)<.5?1:0)),{trunks:false}); }
      return TR; };
    // 도시 블록(멀리·낮게): [x,z,w,d,h,hex] — 꼭짓점 색 한 메시
    const blocks7=(list,y0)=>{ if(!list.length) return; y0=y0||0; const n=list.length*30, P=new Float32Array(n*3), N=new Float32Array(n*3), Cc=new Float32Array(n*3); let o=0; const c=new T.Color();
      const quad=(a,b,cc,d,nx,ny,nz,k)=>{ for(const q of [a,b,cc,a,cc,d]){ P[o*3]=q[0]; P[o*3+1]=q[1]+y0; P[o*3+2]=q[2]; N[o*3]=nx; N[o*3+1]=ny; N[o*3+2]=nz; Cc[o*3]=c.r*k; Cc[o*3+1]=c.g*k; Cc[o*3+2]=c.b*k; o++; } };
      for(const [x,z,w,d,h,hex] of list){ c.set(hex).convertSRGBToLinear(); const X0=x-w/2,X1=x+w/2,Z0=z-d/2,Z1=z+d/2; quad([X0,h,Z1],[X1,h,Z1],[X1,h,Z0],[X0,h,Z0],0,1,0,1.06); quad([X0,0,Z1],[X1,0,Z1],[X1,h,Z1],[X0,h,Z1],0,0,1,.95); quad([X1,0,Z0],[X0,0,Z0],[X0,h,Z0],[X1,h,Z0],0,0,-1,.9); quad([X1,0,Z1],[X1,0,Z0],[X1,h,Z0],[X1,h,Z1],1,0,0,.86); quad([X0,0,Z0],[X0,0,Z1],[X0,h,Z1],[X0,h,Z0],-1,0,0,.86); }
      const g=new T.BufferGeometry(); g.setAttribute('position',new T.BufferAttribute(P,3)); g.setAttribute('normal',new T.BufferAttribute(N,3)); g.setAttribute('color',new T.BufferAttribute(Cc,3)); const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.9})); m.receiveShadow=true; m.castShadow=false; K.life.add(m); return m; };
    // 육축(돌 기단 문) — 폭 W·깊이 D·높이 H, 홍예 목록 [[x중심, 폭, 높이(꼭대기)]] — 정면 +z, 질감 UV를 tm m 단위로
    const yukchuk7=(x0,z0,W,D,H,arches,o)=>{ o=o||{}; const sh=new T.Shape(); sh.moveTo(-W/2,0); sh.lineTo(W/2,0); sh.lineTo(W/2,H); sh.lineTo(-W/2,H); sh.lineTo(-W/2,0);
      for(const [ax,aw,ah] of arches){ const r=aw/2, sp=ah-r; const hp=new T.Path(); hp.moveTo(ax-r,0); hp.lineTo(ax-r,sp); hp.absarc(ax,sp,r,Math.PI,0,true); hp.lineTo(ax+r,0); hp.lineTo(ax-r,0); sh.holes.push(hp); }
      const g=new T.ExtrudeGeometry(sh,{depth:D,bevelEnabled:false,curveSegments:16}); g.translate(0,0,-D/2); const uv=g.attributes.uv, pos=g.attributes.position, nrm=g.attributes.normal; const tm=o.tm||2.4;
      for(let i=0;i<uv.count;i++){ const nx=Math.abs(nrm.getX(i)), nz=Math.abs(nrm.getZ(i)); const px=pos.getX(i), py=pos.getY(i), pz=pos.getZ(i); if(nz>.5) uv.setXY(i,px/tm,py/tm); else if(nx>.5) uv.setXY(i,pz/tm,py/tm); else uv.setXY(i,px/tm,pz/tm); }
      const m=new T.Mesh(g,o.mat||ASH); m.position.set(x0,o.y||0,z0); if(o.ry) m.rotation.y=o.ry; put(m);
      // 여장(위 가장자리 낮은 담)
      if(o.parapet!==false){ const it=[]; const yy=(o.y||0)+H; for(const [cx,cz,w,d] of [[0,D/2-.3,W,.6],[0,-D/2+.3,W,.6],[W/2-.3,0,.6,D],[-W/2+.3,0,.6,D]]) it.push([x0+cx,yy,z0+cz,0,w,.9,d]); inst(boxG(1,1,1),C7.ST2,it); }
      return m; };
    // 도시 건물(창 무늬 질감) — K.life에 놓음: [x,z,w,d,h,hex,ry]
    const WINT=E.tex('k7_win',512,(g,N,rr)=>{ g.fillStyle='#e9e6df'; g.fillRect(0,0,N,N); for(let r=0;r<4;r++){ g.fillStyle='rgba(0,0,0,.05)'; g.fillRect(0,r*N/4+N/4-10,N,10); for(let c=0;c<6;c++){ const x=c*N/6+10, y=r*N/4+18; g.fillStyle=rr()<.2?'#a9b6bd':'#56626a'; g.fillRect(x,y,N/6-20,N/4-44); g.fillStyle='rgba(255,255,255,.18)'; g.fillRect(x,y,N/6-20,5); } } });
    const WM7={}; const winMat=hex=>WM7[hex]||(WM7[hex]=E.tmat(WINT,hex,{tint:hex,roughness:.85}));
    const bldg7=(list)=>{ const prev=K.cur; K.cur=K.life; for(const [x,z,w,d,h,hex,ry] of list){ tbox(x,0,z,w,h,d,winMat(hex),12,ry); K.b(x,h,z,w+.2,.5,d+.2,K.col(0x8a8780,{roughness:.9}),ry); } K.cur=prev; };
    // 도시 격자 블록 생성: 영역 밖 링(r0~r1)에 블록 — 높이 함수 hfn(x,z)
    const city7=(r0,r1,cell,hfn,ok,pal)=>{ const L=[]; let sd=19; const rr=()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; }; pal=pal||[0xb8b2a6,0xa9a49b,0xc9c2b4,0x9a958d,0xd6cfc2,0x8f9aa3,0xbfb6a4];
      for(let x=-r1;x<=r1;x+=cell) for(let z=-r1;z<=r1;z+=cell){ const d=Math.max(Math.abs(x),Math.abs(z)); if(d<r0) continue; if(ok&&!ok(x,z)) continue; const nb=1+Math.floor(rr()*3); for(let k=0;k<nb;k++){ const w=cell*(.3+rr()*.35), dd=cell*(.3+rr()*.35); const bx0=x+(rr()-.5)*(cell-w)*.8, bz0=z+(rr()-.5)*(cell-dd)*.8; L.push([bx0,bz0,w,dd,Math.max(3,hfn(bx0,bz0)*(.55+rr()*.9)),pal[Math.floor(rr()*pal.length)]]); } }
      return blocks7(L); };
    // 마을 인스턴스: 기와집·초가 단위 지붕 형상(hahoe 방식) — list [{x,z,a,w,d,k:'tile'|'th'|'thj',y,wh,rh,wall}]
    const surfG7=(fn,nu,nv)=>{ const pos=[],idx=[]; for(let j=0;j<=nv;j++) for(let i=0;i<=nu;i++){ const p=fn(i/nu,j/nv); pos.push(p[0],p[1],p[2]); } for(let j=0;j<nv;j++) for(let i=0;i<nu;i++){ const a=j*(nu+1)+i, b=a+1, c=a+nu+1, d=c+1; idx.push(a,c,b,b,c,d); } const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(pos,3)); g.setIndex(idx); g.computeVertexNormals(); return g; };
    const tileG7=(()=>{ const EE=1.8, DD=1, dt=.42, R=EE-DD*(1-dt); const g=t=>1-Math.pow(1-Math.min(1,Math.max(0,t)),1.7); const yf=(a,b)=>{ const bb=Math.abs(b)/(DD/2); const ta=Math.abs(a)>R/2?(Math.abs(a)-R/2)/(DD/2)+dt:0; return (1-g(Math.max(bb,ta)))+.12*Math.pow(Math.abs(a)/(EE/2),3)*Math.pow(bb,3); };
      const top=surfG7((u,v)=>{ const a=-EE/2+EE*u, b=-DD/2+DD*v; return [a,yf(a,b),b]; },24,10); const gs=[top]; for(const s of [-1,1]){ const sh=new T.Shape(); sh.moveTo(-dt*DD/2,1-g(dt)); sh.lineTo(0,1); sh.lineTo(dt*DD/2,1-g(dt)); const gg=new T.ShapeGeometry(sh); gg.rotateY(Math.PI/2); gg.translate(s*R/2,0,0); gs.push(gg); } const rg=new T.BoxGeometry(R+.06,.07,.05); rg.translate(0,1.0,0); gs.push(rg); return E.mergeG(gs); })();
    const thG7=(()=>{ const g=surfG7((u,v)=>{ const a=-.9+1.8*u, b=-.5+v; const q=Math.pow(Math.pow(Math.abs(a/.9),4)+Math.pow(Math.abs(b/.5),4),.25); return [a,Math.max(0,Math.pow(Math.max(0,1-q),.45))-.04,b]; },26,14); g.computeVertexNormals(); return g; })();
    const village7=(list,o)=>{ o=o||{}; const wT=[],wM=[],rT=[],rH=[],sT=[],dm=[],pp=[]; list.forEach(h=>{ const y=h.y||0; const ww=Math.max(1,h.w-1.0), dd=Math.max(1,h.d-1.2); const wh=h.wh||(h.k==='tile'?2.6:2.1), rh=h.rh||(h.k==='tile'?2.5:1.7);
        (h.k==='tile'?wT:wM).push([h.x,y+.45,h.z,h.a,ww,wh,dd]); sT.push([h.x,y,h.z,h.a,h.w-.4,.45,h.d-.6]);
        if(h.k==='tile') rT.push([h.x,y+.45+wh-.15,h.z,h.a,(h.w+1.6)/1.8,rh,h.d+1.8]); else rH.push([h.x,y+.45+wh-.2,h.z,h.a,(h.w+1.0)/1.8,rh,h.d+1.0]);
        const nx=Math.sin(h.a), nz=Math.cos(h.a); for(const u of [-.25,.15]){ const ux=Math.cos(h.a)*u*ww, uz=-Math.sin(h.a)*u*ww; (h.k==='tile'?pp:dm).push([h.x+ux+nx*(dd/2+.03),y+.6,h.z+uz+nz*(dd/2+.03),h.a,1.2,1.8,.05]); } });
      const G=o.grp||null; const mk=(geo,mat,items,cast)=>inst(geo,mat,items,cast,G,true);
      mk(boxG(1,1,1),o.wallT||C7.WH,wT,true); mk(boxG(1,1,1),o.wallM||C7.MUD,wM,true); mk(boxG(1,1,1),o.base||C7.ST,sT,true); mk(tileG7,C7.GW,rT,true); mk(thG7,o.thMat||C7.TH,rH,true); mk(boxG(1,1,1),C7.WDD,dm,false); mk(boxG(1,1,1),C7.PAPER,pp,false); };
    // 담장 인스턴스: 집 둘레 돌담 — list of [x,z,a,w,d], 앞 가운데 비움
    const yardWalls7=(list,h,mat,capMat)=>{ const wl=[],cap=[]; list.forEach(([x,z,a,W,D,y])=>{ const cs=Math.cos(a), sn=Math.sin(a); const P=(lx,lz)=>[x+lx*cs+lz*sn,z-lx*sn+lz*cs]; for(const [lx,lz,w,d] of [[0,-D/2,W,.45],[-W/2,0,.45,D],[W/2,0,.45,D],[-W*.3,D/2,W*.4,.45],[W*.3,D/2,W*.4,.45]]){ const [px,pz]=P(lx,lz); wl.push([px,(y||0)-.2,pz,a,w,h+.2,d]); if(capMat) cap.push([px,(y||0)+h,pz,a,w+.2,.2,d+.3]); } }); inst(boxG(1,1,1),mat||C7.ST,wl); if(capMat) inst(boxG(1,1,1),capMat,cap); };
    // ===== K5 추가 키트(이 build 안에서만): 풍판·하앙·나부상·휜 기둥·홍살문·담 인스턴스·육각 정자·둥근 문·탑 =====
    const INV=new T.MeshBasicMaterial({visible:false});
    const cbx=()=>new T.BoxGeometry(1,1,1);
    // 맞배 풍판(박공 양끝 널) — hall7 결과 o, 처마 ov
    const pung7=(o,ov,mat)=>{ const prev=K.cur; K.cur=o.g; const DD=o.D+2*ov, H=o.rh, ye=o.ye, w=DD/2*.8; const gs=[];
      for(const s of [-1,1]){ const sh=new T.Shape(); sh.moveTo(-w,ye-.75); sh.lineTo(w,ye-.75); for(let k=0;k<=12;k++){ const b=w-2*w*k/12, t=Math.abs(b)/(DD/2); sh.lineTo(b,ye+H*Math.pow(1-t,1.7)-.45); } sh.closePath();
        const g=new T.ExtrudeGeometry(sh,{depth:.08,bevelEnabled:false}); g.rotateY(Math.PI/2); g.translate(s*(o.L/2+ov-.45),0,0); gs.push(g); }
      merge(gs,mat||C7.WDD); K.cur=prev; };
    // 홍살문: 중심 x,z, ry, 폭 w, 높이 h
    const hong7=(x,z,ry,w,h,grp)=>{ const gs=[]; const P=(g)=>{ g.rotateY(ry||0); g.translate(x,0,z); gs.push(g); }; for(const s of [-1,1]){ const g=new T.CylinderGeometry(.16,.18,h+.4,8); g.translate(s*w/2,(h+.4)/2,0); P(g); } P(bx(0,h-.25,0,w+.6,.22,.22)); P(bx(0,h-1.55,0,w+.2,.18,.2)); const n=Math.round(w/.32); for(let k=1;k<n;k++){ P(bx(-w/2+w*k/n,h-1.55,0,.05,1.5,.05)); } const m=merge(gs,C7.RED,true,grp); return m; };
    // 담(인스턴스): segs [x0,z0,x1,z1], 높이 h, 몸 재료 mat
    const wallsI=(segs,h,mat,o)=>{ o=o||{}; const th=o.th||.6, y0=o.y===undefined?-.2:o.y; const W=[],Cp=[],Tl=[],Rg=[]; for(const [x0,z0,x1,z1,yy] of segs){ const L=Math.hypot(x1-x0,z1-z0), a=Math.atan2(x1-x0,z1-z0), xm=(x0+x1)/2, zm=(z0+z1)/2, y=yy===undefined?y0:yy; W.push([xm,y,zm,a,th,h+.2,L]); Cp.push([xm,y+h+.2,zm,a,th+.35,.12,L+.3]); Tl.push([xm,y+h+.32,zm,a,th-.1,.2,L+.2]); Rg.push([xm,y+h+.52,zm,a,.22,.1,L+.2]); }
      inst(boxG(1,1,1),mat||C7.WH,W,true,o.grp); inst(boxG(1,1,1),C7.RU,Cp,false,o.grp); inst(boxG(1,1,1),C7.GW,Tl,true,o.grp); inst(boxG(1,1,1),C7.DR,Rg,false,o.grp); };
    // 사각 둘레 담 세그먼트(앞 +z 가운데 gw 비움)
    const rectSegs=(cx,cz,w,d,gw,y)=>{ const x0=cx-w/2,x1=cx+w/2,z0=cz-d/2,z1=cz+d/2; const L=[[x0,z0,x1,z0,y],[x0,z0,x0,z1,y],[x1,z0,x1,z1,y]]; if(gw){ L.push([x0,z1,cx-gw/2,z1,y]); L.push([cx+gw/2,z1,x1,z1,y]); } else L.push([x0,z1,x1,z1,y]); return L; };
    // 육각 정자: 중심, 바닥 높이 y, 반지름 r, 기둥 h
    const hexPav=(x,y,z,r,h,o)=>{ o=o||{}; const posts=[]; for(let k=0;k<6;k++){ const a=k*Math.PI/3; posts.push([x+r*Math.cos(a),y+.5,z+r*Math.sin(a)]); } const fl=new T.CylinderGeometry(r+.35,r+.5,.5,6); fl.translate(x,y+.25,z); merge([fl],C7.GRAN,true); inst(cylG(.14,h,8,.13),o.col||C7.WD,posts,true);
      const rf=new T.ConeGeometry(r+1.25,h*.62,6,1,true); rf.translate(x,y+.5+h+h*.31-.1,z); merge([rf],C7.GW,true); const un=new T.ConeGeometry(r+1.2,h*.55,6); un.translate(x,y+.5+h+h*.27-.2,z); merge([un],C7.RU,false); const fn=new T.CylinderGeometry(.08,.2,.7,6); fn.translate(x,y+.5+h+h*.62-.1,z); merge([fn],C7.DR); };
    // 석탑 n층: 중심 x,z, 바닥 한 변 w0, 층 높이 hs, 체감 k
    const pagoda=(x,z,n,w0,hs,k,mat,y0)=>{ const gs=[]; let y=y0||0; gs.push(bx(x,y,z,w0*1.5,.7,w0*1.5)); y+=.7; gs.push(bx(x,y,z,w0*1.25,.9,w0*1.25)); y+=.9; for(let i=0;i<n;i++){ const w=w0*Math.pow(k,i); gs.push(bx(x,y,z,w*.78,hs*.62,w*.78)); y+=hs*.62; gs.push(bx(x,y,z,w*1.12,hs*.12,w*1.12)); gs.push(bx(x,y+hs*.12,z,w*.9,hs*.1,w*.9)); y+=hs*.22; } const sp=new T.CylinderGeometry(.06,.14,hs*1.6,6); sp.translate(x,y+hs*.8,z); gs.push(sp); merge(gs,mat||C7.GRAN,true); return y; };
    // ===== K6 추가 키트(이 build 안에서만): 봉분·병풍석·난간석·석인·석수·장명등·망주석·정자각·참도·원형 석탑·성벽 =====
    const SG=K.col(0xbdb6a6,{roughness:.95}), SGD=K.col(0x9e978a,{roughness:.95});
    // 봉분(반타원 돔) + 위를 덮은 풀 다발(인스턴스) — o.grass 색 팔레트, o.n 다발 수, o.th 풀 높이
    const mound=(x,y,z,r,h,mat,o)=>{ o=o||{}; const pts=[]; const n=16; for(let i=0;i<=n;i++){ const t=i/n; pts.push(new T.Vector2(Math.max(.001,r*Math.cos(t*Math.PI/2)),h*Math.pow(Math.sin(t*Math.PI/2),o.p||1))); }
      const g=new T.LatheGeometry(pts,o.seg||40); g.translate(x,y,z); const m=new T.Mesh(g,mat); put(m,true);
      if(o.n){ const it=[]; let s=17+Math.abs(Math.round(x*7+z*3))%9000; const rr=()=>{ s=(s*16807)%2147483647; return s/2147483647; }; for(let i=0;i<o.n;i++){ const a=rr()*Math.PI*2, q=Math.sqrt(rr())*.97; const t=Math.acos(Math.min(1,q)); const yy=h*Math.pow(Math.sin(t),o.p||1); const th=(o.th||.7)*(.7+rr()*.6); it.push([x+Math.cos(a)*q*r,y+yy-.08,z+Math.sin(a)*q*r,rr()*6,1+rr()*.6,th,1+rr()*.6,(rr()-.5)*.8,(rr()-.5)*.8]); }
        const cg=new T.ConeGeometry(o.cr||.22,1,5); cg.translate(0,.5,0); const gm=K.col(o.grass||0xbba872,{roughness:1,flatShading:true}); inst(cg,gm,it,false); }
      return m; };
    // 병풍석: 반지름 r, 높이 hb, 면 n — 면석(판)·우석(기둥)·만석(갓돌) / 난간석: 반지름 R2, 석주 n
    const screenRing=(x,y,z,r,hb,n)=>{ const pn=[],ps=[]; for(let i=0;i<n;i++){ const a=i/n*Math.PI*2, a2=(i+.5)/n*Math.PI*2, w=2*r*Math.sin(Math.PI/n);
        pn.push([x+Math.cos(a2)*r*Math.cos(Math.PI/n),y,z+Math.sin(a2)*r*Math.cos(Math.PI/n),Math.PI/2-a2,w,hb,.28]); ps.push([x+Math.cos(a)*r,y,z+Math.sin(a)*r,-a,.36,hb+.04,.36]); }
      inst(boxG(1,1,1),SG,pn,true); inst(boxG(1,1,1),SGD,ps,true); const cap=new T.CylinderGeometry(r+.32,r+.2,.22,n*2); cap.translate(x,y+hb+.11,z); merge([cap],SG,true); };
    const railRing=(x,y,z,R2,n,h,gapA)=>{ const po=[],ra=[],dj=[]; for(let i=0;i<n;i++){ const a=i/n*Math.PI*2; if(gapA!==undefined&&Math.abs(((a-gapA+Math.PI*3)%(Math.PI*2))-Math.PI)<.01) continue; po.push([x+Math.cos(a)*R2,y,z+Math.sin(a)*R2,-a,.3,h,.3]);
        const a2=(i+.5)/n*Math.PI*2, L=2*R2*Math.sin(Math.PI/n), rc=R2*Math.cos(Math.PI/n); ra.push([x+Math.cos(a2)*rc,y+h*.62,z+Math.sin(a2)*rc,Math.PI/2-a2,L,.16,.16]); dj.push([x+Math.cos(a2)*rc,y,z+Math.sin(a2)*rc,Math.PI/2-a2,.22,h*.62,.22]); }
      inst(boxG(1,1,1),SG,po,true); inst(boxG(1,1,1),SG,ra,true); inst(boxG(1,1,1),SGD,dj,true); };
    // 석인(문인·무인): 받침·몸·머리·관 — h 키, ry 바라보는 방향(0이면 +z를 봄) / 석수(석양·석호·석마): 몸·머리·다리
    const FIG=[]; const fig=(x,y,z,ry,h,kind)=>{ const P=g=>{ g.rotateY(ry||0); g.translate(x,y,z); FIG.push(g); }; P(bx(0,0,0,h*.42,.25,h*.36)); const b=new T.CylinderGeometry(h*.15,h*.2,h*.62,8); b.scale(1,1,.7); b.translate(0,.25+h*.31,0); P(b);
      const sh=bx(0,.25+h*.52,0,h*.36,h*.14,h*.2); P(sh); const hd=new T.SphereGeometry(h*.1,8,6); hd.scale(1,1.15,1); hd.translate(0,.25+h*.74,0); P(hd); P(kind==='mu'?bx(0,.25+h*.8,0,h*.2,h*.12,h*.2):bx(0,.25+h*.82,0,h*.16,h*.16,h*.12)); if(kind==='mu') P(bx(0,.25,h*.14,h*.05,h*.62,h*.05)); else P(bx(0,.25+h*.3,h*.12,h*.08,h*.26,h*.04)); };
    const beast=(x,y,z,ry,L,kind)=>{ const P=g=>{ g.rotateY(ry||0); g.translate(x,y,z); FIG.push(g); }; const hh=kind==='ma'?L*.75:L*.5; P(bx(0,0,0,L*.42,.18,L*1.05)); P(bx(0,.18+hh*.42,0,L*.38,hh*.36,L*.86));
      if(kind==='ma'){ for(const sx of [-1,1]) for(const sz of [-1,1]) P(bx(sx*L*.13,.18,sz*L*.32,L*.1,hh*.42,L*.1)); P(bx(0,.18+hh*.62,L*.42,L*.18,hh*.42,L*.22)); P(bx(0,.18+hh*.9,L*.55,L*.14,L*.16,L*.3)); }
      else { P(bx(0,.18,0,L*.34,hh*.42,L*.8)); const hd=bx(0,.18+hh*.5,L*.44,L*.3,hh*.42,L*.3); P(hd); if(kind==='yang'){ for(const sx of [-1,1]){ const t=new T.TorusGeometry(L*.07,L*.03,5,8); t.rotateY(Math.PI/2); t.translate(sx*L*.16,.18+hh*.75,L*.42); P(t); } } } };
    const figFlush=()=>{ if(FIG.length) merge(FIG.splice(0),SG,true); };
    // 장명등(팔각) · 망주석 · 혼유석(고석 n)
    const lantern=(x,y,z,h)=>{ const G=[]; const c=(r1,r2,hh,yy,s)=>{ const g=new T.CylinderGeometry(r1,r2,hh,s||8); g.translate(x,y+yy+hh/2,z); G.push(g); }; c(h*.2,h*.24,h*.12,0); c(h*.07,h*.08,h*.3,h*.12); c(h*.17,h*.12,h*.08,h*.42); c(h*.13,h*.13,h*.22,h*.5); c(.01,h*.24,h*.18,h*.72); c(.02,h*.06,h*.1,h*.9); merge(G,SG,true); K.b(x,y+h*.53,z,h*.16,h*.14,h*.27,K.col(0x2a2826)); };
    const mangju=(x,y,z,h)=>{ const g=new T.CylinderGeometry(h*.07,h*.08,h*.82,8); g.translate(x,y+h*.41,z); const b=bx(x,y,z,h*.26,h*.12,h*.26); const s=new T.SphereGeometry(h*.09,8,6); s.translate(x,y+h*.88,z); merge([g,b,s],SG,true); };
    const honyu=(x,y,z,w,d)=>{ const gs=[]; for(const [sx,sz] of [[-.36,-.3],[.36,-.3],[-.36,.3],[.36,.3],[0,0]]){ const c=new T.CylinderGeometry(.2,.22,.45,8); c.scale(1,1,1); c.translate(x+sx*w,y+.22,z+sz*d); gs.push(c); } gs.push(bx(x,y+.42,z,w,.35,d)); merge(gs,SG,true); };
    // 정자각(丁자): 정전 3칸×2칸 맞배 + 앞 배전 1칸×2칸 맞배(용마루가 직교) — 중심 x,z(정전), y 기단 높이, ry
    const jeongja=(x,z,yb,o)=>{ o=o||{}; const lay=o.layer||1; const G=hall7({x,z,ry:o.ry||0,layer:lay,bays:[3.1,3.4,3.1],dbays:[2.7,2.7],y0:yb,bm:.9,baseMat:ASH,H:3.1,ik:true,dan:true,roof:'m',rh:2.9,ov:1.4,inner:true,fill:(sd)=>sd==='f'?'pan':'wall'}); pung7(G,1.4,C7.RUD);
      const B=hall7({x,z:z+G.D/2+2.9,ry:o.ry||0,layer:lay,bays:[3.4],dbays:[2.9,2.9],y0:yb,bm:.9,baseMat:ASH,H:3.1,ik:true,dan:true,roof:'m',rh:2.6,ov:1.3,fill:()=>'open'}); pung7(B,1.3,C7.RUD);
      K.cur=K.layer(lay); stairs7(x+1.9,z+G.D/2+6.6,1.4,yb,Math.max(2,Math.round(yb/.25)),0,ASH); stairs7(x-G.L/2-1.4,z+.8,1.4,yb,Math.max(2,Math.round(yb/.25)),-Math.PI/2,ASH); return G; };
    // 참도: 가운데 높은 신도 + 오른쪽(+x) 낮은 어도 — z0→z1(z0>z1)
    const chamdo=(x,z0,z1,y,ry)=>{ const L=Math.abs(z0-z1), zc=(z0+z1)/2; tbox(x-.55,y,zc,1.1,.2,L,ASH,2.4,ry); tbox(x+.65,y,zc,1.1,.1,L,ASH,2.4,ry); };
    // 원형 다층석탑: 원반 지붕돌 + 둥근 몸돌, n층
    const roundPagoda=(x,z,n,r0,hs,y0,mat)=>{ const gs=[]; let y=y0||0; const c=(r1,r2,hh)=>{ const g=new T.CylinderGeometry(r1,r2,hh,20); g.translate(x,y+hh/2,z); gs.push(g); y+=hh; }; c(r0*1.5,r0*1.6,.5); c(r0*1.3,r0*1.35,.6); for(let i=0;i<n;i++){ const k=Math.pow(.9,i); c(r0*.62*k,r0*.62*k,hs*.42*k); c(r0*1.2*k,r0*1.3*k,hs*.16*k); c(r0*.95*k,r0*1.2*k,hs*.08*k); } merge(gs,mat||SG,true); return y; };
    // 성벽(지형 따라): 점 목록 [[x,z]…], 높이장 hf, 높이 h, 두께 th, 여장 높이 ph — 인스턴스(몸·여장)
    const fortWall=(pts,hf,h,th,mat,o)=>{ o=o||{}; const W=[],Pp=[]; for(let i=0;i<pts.length-1;i++){ const [x0,z0]=pts[i],[x1,z1]=pts[i+1]; const L=Math.hypot(x1-x0,z1-z0); if(L<.2) continue; const n=Math.max(1,Math.ceil(L/(o.seg||5))); for(let k=0;k<n;k++){ const xa=x0+(x1-x0)*k/n, za=z0+(z1-z0)*k/n, xb=x0+(x1-x0)*(k+1)/n, zb=z0+(z1-z0)*(k+1)/n; const xm=(xa+xb)/2, zm=(za+zb)/2, a=Math.atan2(xb-xa,zb-za), ll=L/n; const y=Math.min(hf(xa,za),hf(xb,zb),hf(xm,zm));
          W.push([xm,y-2,zm,a,th,h+2,ll+.15]); const np=Math.max(1,Math.round(ll/2.2)); for(let q=0;q<np;q++){ const t=(q+.5)/np; Pp.push([xa+(xb-xa)*t,y+h,za+(zb-za)*t,a,th*.45,o.ph||1.1,ll/np-.5]); } } }
      inst(boxG(1,1,1),mat,W,true,o.grp); inst(boxG(1,1,1),o.pmat||mat,Pp,true,o.grp); };

    // ---------- 0: 지형 · 못 · 두 계곡 · 백학봉 ----------
    K.layer(0);
    const WY=-1.0;
    const pond=(x,z)=>{ const ax=(x+4)/46, az=(z-36)/25; return ax*ax+az*az<1; };
    const lstream=(x,z)=>x<-30&&x>-260&&Math.abs(z-(16-(x+30)*.32+5*Math.sin(x/23)))<5.5;
    const rstream=(x,z)=>x>14&&x<260&&Math.abs(z-(12-(x-14)*.42+4*Math.sin(x/19)))<5.0;
    const outlet=(x,z)=>z>56&&z<300&&Math.abs(x-(2+8*Math.sin(z/40)))<7;
    const wat=(x,z)=>pond(x,z)||lstream(x,z)||rstream(x,z)||outlet(x,z)||(z>6&&z<20&&x>-34&&x<18&&((x+4)*(x+4)/(30*30)+(z-14)*(z-14)/(8*8))<1);
    // 백학봉: 경내 뒤(북, -z) 바위 절벽 — 높이장(실제보다 가깝게)
    const faceZ=x=>-330+22*Math.sin(x/37)+26*(E.fbm(x*.045,3,3)-.5)+6*Math.sin(x/7.3);
    const cliff=(x,z)=>{ const w=E.ss((200-Math.abs(x+20))/120); const face=faceZ(x); const t=E.ss((face-z)/26); const top=95+45*E.fbm(x*.012+2,1,3)+18*Math.exp(-Math.pow((x+30)/60,2)); return w*t*top*(1-.12*E.ridged(x*.08,z*.08))+E.ss((face-z-50)/170)*w*70; };
    const base=(x,z)=>{ let h=cliff(x,z); const d=Math.hypot(x,z); h+=E.ss((d-70)/180)*14*E.fbm(x*.02,z*.02,3); if(z<-30) h+=E.ss((-30-z)/120)*8; return h; };
    const isRock=(x,z,ny)=>{ const face=faceZ(x); return z<face+14&&z>face-60&&Math.abs(x+20)<230&&ny<.72; };
    const TR=site7({flat:[-26,26,-18,8],R:2600,ramp:200,hold:30,rough:.8,base,water:wat,waterY:WY,
      xs:(()=>{ const L=[]; for(let x=-80;x<=80;x+=4) L.push(x); return L; })(),
      zs:(()=>{ const L=[]; for(let z=-430;z<=-260;z+=6) L.push(z); for(let z=-60;z<=80;z+=4) L.push(z); return L; })(),
      hills:[[-520,-300,360,420,260,1.3],[460,-380,380,420,240,1.3],[-700,520,520,420,180,1.3],[700,560,520,420,170,1.3],[-40,-760,620,320,330,1.3]],
      cf:(x,z,h,ny)=>{ if(wat(x,z)) return [.38,.37,.32]; const n=E.fbm(x*.1,z*.1,2); if(isRock(x,z,ny)){ const st=E.vn(x*.35,h*.04), bd=E.vn(x*.05,h*.22); return [.6+.08*n+.08*st-.06*bd,.6+.08*n+.07*st-.06*bd,.57+.07*n+.06*st-.06*bd]; } if(Math.hypot(x,z)<40) return [.42+.04*n,.45+.05*n,.33+.03*n]; return E.mcol(x,z,h,ny,{far:600,farW:1100}); },
      forest:{R:1500,sp:10,clear:46,minH:-2,dens:.82,h:9,hv:6,ok:(x,z,h)=>!isRock(x,z,.5)&&!(z>-8&&z<130&&Math.abs(x)<75)}});
    // 못가 돌 둑·물가 돌, 못 아래 보(둑)
    { K.cur=K.life; const rk=[]; for(let k=0;k<70;k++){ const t=k/70*Math.PI*2; const x=-4+Math.cos(t)*(46+1.5*E.r()), z=36+Math.sin(t)*(25+1.5*E.r()); if(z<12&&Math.abs(x)<14) continue; rk.push([x,WY-.6,z,E.r()*3,1.0+E.r()*.9,.7+E.r()*.6,1+E.r()*.6]); }
      for(let k=0;k<40;k++){ const x=-200+E.r()*190, z=16-(x+30)*.32+5*Math.sin(x/23)+(E.r()-.5)*9; rk.push([x,WY-.4,z,E.r()*3,.8+E.r(),.6+E.r()*.5,.8+E.r()]); }
      inst(new T.DodecahedronGeometry(1,0),K.col(0x8e897f,{roughness:.95}),rk,true,K.life);
      tbox(2,WY-1.2,61.5,26,1.5,2.2,STW,2.4); // 보(추정)
      // 징검다리(못 왼쪽 좁은 곳 — 위치 추정)
      const sp=[]; for(let k=0;k<11;k++){ const t=k/10; sp.push([-34+t*6,WY-.3,14+t*22,t*.8,1.2,.55,.9]); } inst(boxG(1,1,1),C7.GRAN,sp,true,K.life); }
    // ---------- 1: 쌍계루(2층 누각, 정면 5칸 × 측면 2칸, 팔작) ----------
    lay7(1);
    { K.cur=K.layer(1); tbox(0,-.4,0,19.4,1.0,9.2,STW,2.4); K.b(0,.52,0,19.5,.08,9.3,C7.ST2);
      // 앞(못 쪽) 축대 — 물가로 내려가는 막돌
      tbox(0,WY-1.4,6.4,24,2.0,3.6,STW,2.4); }
    const G=hall7({x:0,z:0,layer:1,bays:[3.0,3.3,3.6,3.3,3.0],dbays:[3.0,3.0],yb:.6,y0:.6,lift:2.6,H:2.8,cr:.22,inner:true,ik:true,dan:true,roof:'p',rh:3.4,ov:2.0,sori:.6,fill:()=> 'open'});
    { K.cur=K.layer(1); // 위층 마루로 오르는 나무 계단(뒤쪽, 추정) · 현판
      stairs7(6.8,-G.D/2-.3,1.3,3.4,12,Math.PI,C7.WD);
      for(const s of [-1,1]){ K.b(0,G.ytop-1.05,s*(G.D/2+.2),2.8,.75,.1,K.col(0x221a12)); K.b(0,G.ytop-.93,s*(G.D/2+.26),2.2,.5,.02,K.col(0xe2d6b0)); }
      // 위층 안 작은 현판들(안쪽 보에 줄줄이 — 180여 개 중 일부)
      const hp=[]; for(let i=0;i<12;i++) hp.push([-7+i*1.27,G.ytop-.9,(i%2?1:-1)*.6,0,.9,.36,.05]); inst(boxG(1,1,1),K.col(0x3b2c1f),hp,false); }
    // ---------- 배경: 경내 쪽 전각(덩어리) · 단풍 · 숲 ----------
    { lay7(2); hall7({x:-16,z:-48,layer:2,bays:[3,3.4,3],dbays:[2.6,2.6],y0:.8,H:3.0,ik:true,dan:true,roof:'p',rh:2.6,ov:1.6});
      hall7({x:18,z:-58,layer:2,bays:[3.2,3.6,3.2],dbays:[2.8,2.8],y0:1.0,H:3.2,dapo:true,dan:true,roof:'p',rh:3.0,ov:1.8});
      K.cur=K.life; flat7(0,-36,60,40,base(0,-36)+.03,MAS,3); }
    { const F=[], A=[]; const AUT=[['#b8452e','#c9602c','#d68a2e','#a23a28','#c47a32','#8f6a30','#6f7c3a']];
      // 못가·계곡가 단풍(추정 위치)
      for(let k=0;k<90;k++){ const t=E.r()*Math.PI*2, rr=1.12+E.r()*.5; const x=-4+Math.cos(t)*46*rr, z=36+Math.sin(t)*25*rr; if(z<16&&Math.abs(x)<26) continue; if(wat(x,z)) continue; if(z>30&&Math.abs(x)<40) continue; A.push([x,TR.h(x,z),z,6+E.r()*4,0,E.r(),.72]); }
      for(let k=0;k<70;k++){ const x=-260+E.r()*230, z=16-(x+30)*.32+(E.r()<.5?-1:1)*(8+E.r()*14); if(wat(x,z)) continue; A.push([x,TR.h(x,z),z,7+E.r()*4,0,E.r(),.7]); }
      for(let k=0;k<70;k++){ const x=20+E.r()*230, z=12-(x-14)*.42+(E.r()<.5?-1:1)*(8+E.r()*14); if(wat(x,z)) continue; A.push([x,TR.h(x,z),z,7+E.r()*4,0,E.r(),.7]); }
      for(const [x,z] of [[-14,-10],[15,-12],[-22,4],[24,2],[-30,-16],[30,-20]]) A.push([x,TR.h(x,z),z,8,0,E.r(),.8]);
      E.forest(A,{trunks:true,cast:true,grp:K.life,pal:AUT});
      // 비자나무·침엽(경내 뒤)
      for(let k=0;k<60;k++){ const x=-60+E.r()*120, z=-70-E.r()*120; F.push([x,TR.h(x,z),z,10+E.r()*6,2,E.r(),1]); }
      E.forest(F,{trunks:true,cast:false,grp:K.life}); }
    tidy7(0); K.cur=null;
  }},
 woljeonggyo:{dims:"경주 남천 위, 신라 왕궁(월성) 서남쪽 · 760(경덕왕 19) 처음 놓음(『삼국사기』) → 1280(충렬왕 6) 중수 → 조선 때 유실 · 1984~1986 발굴 — 배 모양 돌 교각 4개·남북 교대, 불탄 목재·기와 조각(지붕 덮은 누교로 추정), 옛 다리 길이 약 60.57 m · 2008~2013 다리 복원 → 2016~2018.4 양 끝 문루 2동 준공 · 복원 다리 길이 66.15 m(문루 빼고) · 국내 최대 목조 다리",desc:"월정교는 신라 경덕왕 때 왕궁인 월성 옆 남천에 놓은 다리예요. 조선 시대에 무너져 돌 교각만 물속에 남아 있었는데, 발굴해 보니 배 모양 돌 교각 네 개 위에 나무 다리를 놓았고, 불탄 나무와 기와 조각이 나와 지붕을 덮은 누교였을 것으로 봤어요. 그래서 돌 교각 위에 나무 회랑을 얹고 기와지붕을 덮은 모습으로 다시 지었어요. 다리 길이는 66.15 m로 우리나라에서 가장 큰 나무 다리이고, 양 끝에는 2018년에 2층 문루를 세워 위층을 전시관으로 써요. 다만 원래 누각의 정확한 모양은 남아 있지 않아, 지금 모습은 고증과 추정을 더한 복원이에요. 밤에는 불을 밝혀 남천 물에 다리가 길게 비쳐요.",feats:["물살을 가르는 배 모양 돌 교각 네 개","돌 교각 위에 얹은 붉은 기둥의 나무 회랑과 긴 기와지붕","다리 양 끝 2층 문루 — 2018년 준공, 위층은 전시관","길이 66.15 m, 우리나라에서 가장 큰 나무 다리","발굴 유구와 기록을 바탕으로 추정해 되살린 신라 누교"],see:["남천 징검다리에서 옆으로 본 긴 다리와 물그림자","해 진 뒤 불 밝힌 다리가 물에 비친 모습","회랑 안을 걸으며 보는 기둥과 서까래의 리듬"],plan:{"w":110,"d":70,"walls":[[-33,-4.5,66,9]],"notes":[[0,0,"월정교 회랑"],[-39,0,"북 문루"],[39,0,"남 문루"],[0,20,"남천"],[-60,-20,"교촌마을 쪽"],[60,-20,"남산 쪽"]],"grid":5},sec:{"h":14,"d":9,"lift":4},eye:{"az":1.82,"el":0.03,"dist":1.0,"cy":3,"cx":0,"cz":0},thumb:{"c":[0,0],"y":5,"r":70,"az":1.8,"el":0.16},build(K){
// 출처: 한국민족문화대백과 「경주 일정교지·월정교지」(남·북 교대와 4개소의 주형(배 모양) 교각, 길이 약 60.57 m, 교각 사이 불탄 목재·기와편 → 누교 추정, 1984.11~1986.9 발굴, 2008~2013 교량 복원, 2016.4~2018.4 양 끝 문루 2동, 문루 2층 디지털 전시관) · 한국학중앙연구원 디지털인문학 위키 「월정교(경주 춘양교지와 월정교지)」(배 모양 교각 4개, 760 경덕왕 19, 1280 충렬왕 6 중수, 복원 길이 약 66 m·폭 약 9 m·높이 약 9 m, 기와지붕 누각 추정) · 위키백과(영문) 「Woljeonggyo」(문루 제외 66.15 m, 1·2단계 복원) · 텔트립(길이 66.15 m·폭 13 m·높이 6 m, 국내 최대 목조 교량)
// 추정: 폭은 자료가 9 m/13 m로 갈림 → 회랑 9 m(지붕 처마까지 약 13 m)로 둠, 교각 크기(길이 12 m·폭 2.8 m)·간격(13.2 m), 수면 높이, 회랑 기둥 간격(3.3 m)·높이, 지붕 형식(맞배로 둠 — 사진 기억), 문루 칸수(3칸 × 2칸)·높이·지붕(팔작 2층으로 둠), 교대 모양, 남천 폭, 징검다리 위치, 교촌마을·남산 쪽 배치. 모형 정면(+z)=남천 하류(동쪽) 쪽에서 본 옆모습, x축이 다리 방향(-x 북쪽)
    K.life.children.slice().forEach(o=>{ o.traverse(q=>{ if(q.isMesh&&[K.M.leaf1,K.M.leaf2,K.M.leaf3,K.M.trunk].includes(q.material)) q.visible=false; }); }); // 렌더러 기본 나무(원점) 숨김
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
      if(dt>0){ for(const s of [-1,1]){ const a=s*R/2; K.surf((u,v)=>{ const b=-dt*DD/2+dt*DD*u; const yt=yf(a-s*.02,b), yb=y0-thk; return P(a-s*.05,b,yb+(yt-yb)*v); },12,1,o.gmat||um); } }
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
      const tmat=(t,hex,o)=>{ const m=new TT.MeshStandardMaterial(Object.assign({color:t?0xffffff:hex,map:t||null,roughness:.95},o||{})); m.color.convertSRGBToLinear(); if(t&&o&&o.tint) m.color.setHex(o.tint).convertSRGBToLinear(); return m; };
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
    // ===== K7 한옥·도시 키트(이 build 안에서만): 재료 · 전각(hall7) · 담(wall7) · 지형(site7) · 도시 블록(blocks7) · 마을 인스턴스(village7) =====
    const C7={WD:K.col(0x7a5f47,{roughness:.88}),WDL:K.col(0x9c7d5c,{roughness:.88}),WDD:K.col(0x55432f,{roughness:.9}),WH:K.col(0xece5d4,{roughness:.97}),PAPER:K.col(0xf1ead8,{roughness:.95}),RED:K.col(0x8a3a2a,{roughness:.82}),GRN:K.col(0x2e6a5c,{roughness:.8}),BLU:K.col(0x2d5470,{roughness:.8}),YEL:K.col(0xc9a24a,{roughness:.8}),GW:K.M.giwa,RU:K.col(0x5c4b3c),RUD:K.col(0x356a60,{roughness:.85}),DR:K.col(0x2d2b28),ST:K.col(0xaaa395,{roughness:.95}),ST2:K.col(0x8c8679,{roughness:.95}),GRAN:K.col(0xc7c2b6,{roughness:.9}),MUD:K.col(0xb99f7a,{roughness:1}),TH:K.col(0xbfa36c,{roughness:1}),BRK:K.col(0x8e4a35,{roughness:.9}),CONC:K.col(0xb9b5ad,{roughness:.9}),BAS:K.col(0x4a4642,{roughness:.95}),ASP:K.col(0x55575a,{roughness:.95}),GRS:K.col(0x6f8a4e,{roughness:1})};
    const STW=E.tmat(E.wallTex('k7_wall','#6a5d4c',['#9b8f7c','#a99c86','#8b7f6c','#b3a58e','#7f7563','#c0b39a'],56,46,110),0xa59a86,{tint:0xdcd2c0});
    const ASH=E.tmat(E.wallTex('k7_ash','#8e8a82',['#c9c4b8','#bdb8ac','#d3cec2','#b4afa3'],120,160,260),0xc7c2b6,{tint:0xe6e1d6}); // 다듬은 화강석(장대석)
    const BASW=E.tmat(E.wallTex('k7_bas','#2c2a28',['#4a4642','#555049','#3f3b37','#5d5851'],50,40,90),0x4a4642,{tint:0xbdb7ad}); // 제주 현무암 돌담
    const MAS=E.tmat(E.masTex(),0xd2c6a6,{tint:0xd9cdb2});
    const tm7=(key,draw,base)=>{ const t=E.tex(key,256,draw); const m=new T.MeshStandardMaterial({map:t,roughness:.9}); if(!t) m.color.setHex(base).convertSRGBToLinear(); return m; };
    C7.DOOR=tm7('h18_door',(g,N)=>{ g.fillStyle='#e9e1cc'; g.fillRect(0,0,N,N); g.fillStyle='#5f4b37'; const lw=N/4; for(let l=0;l<4;l++){ const x0=l*lw; g.fillRect(x0,0,7,N); g.fillRect(x0+lw-7,0,7,N); for(let x=x0+14;x<x0+lw-10;x+=9) g.fillRect(x,0,2.6,N); for(const y0 of [10,N*.47,N-34]) for(let k=0;k<3;k++) g.fillRect(x0,y0+k*8,lw,2.6); g.fillRect(x0,0,lw,7); g.fillRect(x0,N-7,lw,7); } },0xcbbfa4);
    C7.PAN=tm7('h18_pan',(g,N)=>{ g.fillStyle='#6d5640'; g.fillRect(0,0,N,N); for(let x=0;x<N;x+=N/7){ g.fillStyle='rgba(0,0,0,.25)'; g.fillRect(x,0,2,N); } g.fillStyle='#3e3126'; g.fillRect(N/2-2,0,4,N); for(const y of [N*.18,N*.8]) g.fillRect(0,y,N,9); g.fillStyle='#b8a27a'; g.beginPath(); g.arc(N/2-14,N/2,5,0,7); g.arc(N/2+14,N/2,5,0,7); g.fill(); },0x6d5640);
    C7.DANT=tm7('h18_dan',(g,N)=>{ g.fillStyle='#4f8a74'; g.fillRect(0,0,N,N); g.fillStyle='#2f5f86'; g.fillRect(0,0,N,N*.16); g.fillRect(0,N*.84,N,N*.16); for(const x0 of [0,N*.62]){ const cs=['#b8432e','#f1ead7','#2f5f86','#f1ead7','#b8432e','#e0b54c']; cs.forEach((c,i)=>{ g.fillStyle=c; g.fillRect(x0+i*N*.05,N*.16,N*.035,N*.68); }); g.fillStyle='#e9c25a'; g.beginPath(); g.arc(x0+N*.33,N/2,N*.13,0,7); g.fill(); g.fillStyle='#b8432e'; g.beginPath(); g.arc(x0+N*.33,N/2,N*.06,0,7); g.fill(); } },0x4f8a74);
    // 렌더러가 build 뒤에 K.life에 더하는 기본 소품(벤치·볼라드·일반 나무, keep=0이면 사람까지) 숨김 — build 맨 끝에서 부를 것
    const tidy7=keep=>{ const L=K.life, add0=L.add; L.add=function(...a){ a.forEach(o=>{ if(keep&&o.isMesh&&!o.isInstancedMesh&&o.material===K.M.people) return; o.visible=false; }); return add0.apply(this,a); }; };
    const lay7=i=>{ K.layer(i); };
    // 질감 바닥판(UV를 크기에 맞춤) — y는 윗면
    const flat7=(x,z,w,d,y,mat,tm,ry)=>{ const g=new T.PlaneGeometry(w,d); g.rotateX(-Math.PI/2); const uv=g.attributes.uv; for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*w/(tm||4),uv.getY(i)*d/(tm||4)); const m=new T.Mesh(g,mat); m.position.set(x,y,z); if(ry) m.rotation.y=ry; m.receiveShadow=true; (K.cur||K.layer(0)).add(m); return m; };
    // 전각 한 채 — o: x,z,ry,layer,bays[],dbays[],y0(기단 높이),bm(기단 여유),H(기둥),roof('p' 팔작·'m' 맞배·'u' 우진각),rh,ov(처마),dan(단청),dapo,fill(side,i)→'door'|'win'|'wall'|'open'|'board',lift(누마루 높이),sqLow(아래 돌기둥),inner,up{…윗층},parent,yb
    const hall7=(o)=>{ const g=new T.Group(); g.position.set(o.x||0,0,o.z||0); g.rotation.y=o.ry||0; (o.parent||K.layer(o.layer===undefined?1:o.layer)).add(g); const prev=K.cur; K.cur=g;
      const bays=o.bays||[3,3,3], db=o.dbays||[2.4,2.4]; const L=bays.reduce((a,b)=>a+b,0), D=db.reduce((a,b)=>a+b,0);
      const xs=[-L/2]; bays.forEach(b=>xs.push(xs[xs.length-1]+b)); const zs=[-D/2]; db.forEach(b=>zs.push(zs[zs.length-1]+b));
      const y0=o.y0===undefined?.6:o.y0, H=o.H||3, bm=o.bm===undefined?1.1:o.bm, dan=!!o.dan, r=o.cr||.17;
      const COL=o.colMat||(dan?C7.RED:C7.WD), BEAM=o.beamMat||(dan?C7.GRN:C7.WDD);
      let yb=o.yb!==undefined?o.yb:y0;
      if(o.yb===undefined&&!o.noBase&&y0>0){ tbox(0,-.5,0,L+2*bm,y0+.5-.08,D+2*bm,o.baseMat||STW,2.4); K.b(0,y0-.08,0,L+2*bm+.06,.08,D+2*bm+.06,o.capMat||C7.ST2); }
      const cols=[]; for(let i=0;i<xs.length;i++) for(let j=0;j<zs.length;j++){ const edge=i===0||j===0||i===xs.length-1||j===zs.length-1; if(edge||o.inner) cols.push([xs[i],zs[j],edge]); }
      if(o.yb===undefined&&o.chos!==false) inst(cylG(r*1.65,.22,8,r*1.45),C7.ST,cols.map(c=>[c[0],yb,c[1]]));
      const c0=o.yb===undefined?.22:0;
      if(o.lift){ const lc=cols.map(c=>[c[0],yb+c0,c[1]]); if(o.sqLowEdge){ const ed=[],inn=[]; cols.forEach((c,i)=>(c[2]?ed:inn).push(lc[i])); inst(boxG(r*2.8,o.lift-c0,r*2.8),o.lowMat||C7.GRAN,ed); inst(cylG(r*1.45,o.lift-c0,14,r*1.45),o.lowMat||C7.GRAN,inn); } else if(o.sqLow) inst(o.lowRound?cylG(r*1.3,o.lift-c0,12,r*1.2):boxG(r*2.8,o.lift-c0,r*2.8),o.lowMat||C7.GRAN,lc); else inst(cylG(r*1.05,o.lift-c0,10,r),COL,lc);
        K.b(0,yb+o.lift,0,L+.5,.28,D+.5,C7.WDD);
        if(o.rail!==false){ const rl=[], rp=[]; const ry0=yb+o.lift+.28; for(const [sd,arr,cst,rot] of [['f',xs,D/2+.22,0],['b',xs,-D/2-.22,0],['l',zs,-L/2-.22,1],['r',zs,L/2+.22,1]]){ const len=(rot?D:L)+.44; rl.push(rot?[cst,ry0+.62,0,0,.1,.08,len]:[0,ry0+.62,cst,0,len,.08,.1]); rl.push(rot?[cst,ry0+.08,0,0,.08,.06,len]:[0,ry0+.08,cst,0,len,.06,.08]); const n=Math.round(len/.55); for(let k=0;k<=n;k++){ const t=-len/2+len*k/n; rp.push(rot?[cst,ry0,t,0,.06,.62,.06]:[t,ry0,cst,0,.06,.62,.06]); } } inst(boxG(1,1,1),o.railMat||(dan?C7.RED:C7.WDD),rl); inst(boxG(1,1,1),o.railMat||(dan?C7.RED:C7.WDD),rp); }
        yb=yb+o.lift+.28; }
      const cu=cols.filter(c=>!o.lift||c[2]||o.innerUp).map(c=>[c[0],yb+(o.lift?0:c0),c[1]]); const Hc=H-(o.lift?0:c0);
      if(o.sqUp) inst(boxG(r*2.2,Hc,r*2.2),COL,cu); else inst(cylG(r,Hc,10,r*.9),COL,cu);
      // 벽·창호(인스턴스 상자: [x,y,z,ry,sx,sy,sz])
      const fill=o.fill||((sd)=>(sd==='f'||sd==='b')?'door':'wall'); const pP=[],pF=[],pW=[],pB=[],pM=[],pD=[],pPn=[]; const yw=yb+(o.lift?0:c0), hw=Hc-.36;
      for(const [sd,arr,cst,rot] of [['f',xs,zs[zs.length-1],0],['b',xs,zs[0],0],['l',zs,xs[0],1],['r',zs,xs[xs.length-1],1]]){ for(let i=0;i<arr.length-1;i++){ const a0=arr[i]+r*.8, a1=arr[i+1]-r*.8, w=a1-a0, am=(a0+a1)/2; const t=fill(sd,i,arr.length-1); if(t==='open'||w<=.1) continue;
          const B=(a,y,ww,h,th)=>rot?[cst,y,a,0,th,h,ww]:[a,y,cst,0,ww,h,th];
          if(t==='door'){ pM.push(B(am,yw,w,.42,.16)); pD.push(B(am,yw+.42,w,hw-.42,.09)); }
          else if(t==='win'){ pW.push(B(am,yw,w,1.0,.16)); pP.push(B(am,yw+1.0,w,Math.max(.3,hw-1.5),.09)); pW.push(B(am,yw+1.0+Math.max(.3,hw-1.5),w,Math.max(.05,hw-1.0-Math.max(.3,hw-1.5)),.16)); pF.push(B(am,yw+1.0,.07,Math.max(.3,hw-1.5),.14)); }
          else if(t==='board'){ pB.push(B(am,yw,w,hw,.12)); } else if(t==='pan'){ pPn.push(B(am,yw,w,hw,.12)); }
          else { pW.push(B(am,yw,w,hw,.16)); pF.push(B(am,yw+hw*.48,w,.12,.18)); } } }
      const bx1=boxG(1,1,1); inst(bx1,C7.PAPER,pP); inst(bx1,C7.WD,pF); inst(bx1,o.wallMat||C7.WH,pW); inst(bx1,C7.WDD,pB); inst(bx1,C7.WDD,pM); inst(bx1,C7.DOOR,pD); inst(bx1,C7.PAN,pPn);
      // 창방·평방·공포
      const yt=yb+H; const bm2=[]; for(const [len,cst,rot] of [[L+.3,D/2,0],[L+.3,-D/2,0],[D+.3,-L/2,1],[D+.3,L/2,1]]) bm2.push(rot?[cst,yt-.34,0,0,.26,.34,len]:[0,yt-.34,cst,0,len,.34,.26]); inst(bx1,dan&&!o.beamMat?C7.DANT:BEAM,bm2);
      let ytop=yt; if(o.dapo||o.ik){ const bh=o.dapo?.62:.32; const pb=[]; for(const [len,cst,rot] of [[L+.5,D/2,0],[L+.5,-D/2,0],[D+.5,-L/2,1],[D+.5,L/2,1]]) pb.push(rot?[cst,yt,0,0,.36,.16,len]:[0,yt,cst,0,len,.16,.36]); inst(bx1,dan?C7.GRN:C7.WD,pb);
        const br=[]; const step=o.dapo?1.0:0; const pts=[]; if(o.dapo){ for(const [arr,cst,rot] of [[xs,D/2,0],[xs,-D/2,0],[zs,-L/2,1],[zs,L/2,1]]){ const a0=arr[0], a1=arr[arr.length-1]; const n=Math.round((a1-a0)/step); for(let k=0;k<=n;k++){ const a=a0+(a1-a0)*k/n; pts.push(rot?[cst,a,1]:[a,cst,0]); } } } else cols.filter(c=>c[2]).forEach(c=>pts.push([c[0],c[1],0]));
        pts.forEach(p=>{ br.push([p[0],yt+.16,p[1],p[2]?Math.PI/2:0,.34,bh-.16,.7]); }); inst(bx1,dan?C7.YEL:C7.WDL,br); ytop=yt+bh; }
      // 지붕
      const ov=o.ov||1.7, dt=o.dt!==undefined?o.dt:({p:.42,m:1,u:0})[o.roof||'p']; const RE=L+2*ov, RD=D+2*ov; const rh=o.rh||Math.min(RE,RD)*.36;
      let yf=null; if(o.roof!=='none') yf=roofHF(0,ytop-.25,0,RE,RD,rh,{dt,sori:o.sori===undefined?.5:o.sori,mat:o.roofMat||C7.GW,under:o.under||(dan?C7.RUD:C7.RU),thk:.32,gmat:dan?C7.GRN:C7.WD,swap:RD>RE,rmat:C7.DR,rh:.42,rw:.7,ridge:o.up?false:o.ridge});
      if(o.roof!=='none'&&dt<.99&&o.hips!==false&&!o.up&&yf){ const EE=RD>RE?RD:RE, DD=RD>RE?RE:RD, R=Math.max(0,EE-DD*(1-dt)); for(const s1 of [-1,1]) for(const s2 of [-1,1]){ const a0=s1*R/2, b0=dt>0?s2*dt*DD/2:0, a1=s1*EE/2, b1=s2*DD/2; if(RD>RE) hipLine((p,q)=>yf(q,p),0,0,b0,a0,b1,a1,12,C7.DR,.3); else hipLine(yf,0,0,a0,b0,a1,b1,12,C7.DR,.3); } }
      const out={g,ytop,yt,L,D,xs,zs,yb,rh,ye:ytop-.25};
      if(o.up){ const ub=o.up.yb!==undefined?o.up.yb:(ytop-.25+rh+.12); const u=Object.assign({},o.up,{x:0,z:0,ry:0,parent:g,yb:ub,dan:o.up.dan===undefined?dan:o.up.dan}); out.upper=hall7(u);
        // 중층: 아래 지붕과 위층 바닥 사이 판벽(치마) + 바닥판
        K.cur=g; const UL=u.bays.reduce((a,b)=>a+b,0), UD=u.dbays.reduce((a,b)=>a+b,0), y0s=ytop-.6, hs=ub-y0s; const sk=[]; for(const [len,cst,rot] of [[UL+.3,UD/2,0],[UL+.3,-UD/2,0],[UD+.3,-UL/2,1],[UD+.3,UL/2,1]]) sk.push(rot?[cst,y0s,0,0,.24,hs,len]:[0,y0s,cst,0,len,hs,.24]); inst(boxG(1,1,1),dan?C7.RED:C7.WDD,sk); K.b(0,ub-.14,0,UL+.2,.14,UD+.2,C7.WDD); K.cur=prev; }
      K.cur=prev; return out; };
    // 담: 흙/돌 담 + 기와 지붕 — x0,z0 → x1,z1, 높이 h, 재료 mat
    const wall7=(x0,z0,x1,z1,h,o)=>{ o=o||{}; const L=Math.hypot(x1-x0,z1-z0), a=Math.atan2(x1-x0,z1-z0), xm=(x0+x1)/2, zm=(z0+z1)/2, y0=o.y===undefined?-.2:o.y, th=o.th||.6; tbox(xm,y0,zm,th,h,L,o.mat||STW,2.2,a); if(o.cap!==false){ K.b(xm,y0+h,zm,th+.35,.14,L+.3,C7.RU,a); const r=new T.Mesh(boxG(th-.1,.22,L+.2),C7.GW); r.position.set(xm,y0+h+.14,zm); r.rotation.y=a; put(r); K.b(xm,y0+h+.36,zm,.24,.1,L+.2,C7.DR,a); } };
    // 담 둘레(사각) — 앞쪽 가운데 문 폭 gw 비움
    const court7=(cx,cz,w,d,h,gw,o)=>{ o=o||{}; const x0=cx-w/2,x1=cx+w/2,z0=cz-d/2,z1=cz+d/2; wall7(x0,z0,x1,z0,h,o); wall7(x0,z0,x0,z1,h,o); wall7(x1,z0,x1,z1,h,o); if(gw){ wall7(x0,z1,cx-gw/2,z1,h,o); wall7(cx+gw/2,z1,x1,z1,h,o); } else wall7(x0,z1,x1,z1,h,o); };
    // 계단(병합) — 중심 x,z, 폭 w, 앞으로 내려감(+z), 높이 hgt, 단 n, ry
    const stairs7=(x,z,w,hgt,n,ry,mat)=>{ const gs=[]; const rise=hgt/n, run=.32; for(let k=0;k<n;k++) gs.push(bx(0,0,(k+.5)*run,w,hgt-k*rise,run)); const m=merge(gs,mat||C7.ST); m.position.set(x,0,z); if(ry) m.rotation.y=ry; return m; };
    // 지형: flat=[x0,x1,z0,z1] 평탄(대지), hills=E.peaks 목록, water(x,z)→true면 물(높이 waterY), cf 색 함수(선택)
    const site7=(o)=>{ E.own(); const fl=o.flat||[-60,60,-60,60], ramp=o.ramp||90, Rr=o.R||2600;
      const dO=(x,z)=>{ const dx=Math.max(fl[0]-x,0,x-fl[1]), dz=Math.max(fl[2]-z,0,z-fl[3]); return Math.hypot(dx,dz); };
      const hf=(x,z)=>{ if(o.water&&o.water(x,z)) return (o.waterY||-.6)-1.4; const d=dO(x,z); const b=o.base?o.base(x,z):0; if(d<=0) return b-.06; let h=b+E.peaks(x,z,o.hills||[])*E.ss((d-(o.hold||10))/ramp)+(E.fbm(x*.03,z*.03,3)-.5)*(o.rough===undefined?2.2:o.rough)*E.ss(d/40); if(o.water&&o.water(x,z)) h=Math.min(h,(o.waterY||-.6)-1.4); else if(o.water) h=Math.max(h,b-.06); return h; };
      const cf=o.cf||((x,z,h,ny)=>{ const d=dO(x,z); if(d<o.near||(d<12&&!o.near)){ const n=E.fbm(x*.1,z*.1,2); return o.groundC?o.groundC(x,z,n):[.55+.05*n,.52+.04*n,.42]; } if(o.water&&o.water(x,z)) return [.46,.47,.42]; return E.mcol(x,z,h,ny,{far:o.far||600,farW:o.farW||1100,cliff:o.cliff||0}); });
      const axx=(A,ex)=>{ if(!ex) return A; const L=A.concat(ex).sort((a,b)=>a-b); return L.filter((v,i)=>i===0||v-L[i-1]>.05); }; const TR=E.terrain(0,0,0,0,axx(E.axis(Rr,o.n||150,4.2),o.xs),axx(E.axis(Rr,o.n||150,4.2),o.zs),hf,cf);
      if(o.waterY!==undefined){ const wm=new T.Mesh(new T.PlaneGeometry(Rr*2.2,Rr*2.2),E.WATER); wm.rotation.x=-Math.PI/2; wm.position.y=o.waterY; wm.receiveShadow=true; K.life.add(wm); }
      if(o.forest!==false){ const fo=o.forest||{}; E.forest(E.scatter(-(fo.R||1300),fo.R||1300,-(fo.R||1300),fo.R||1300,fo.sp||10,TR.h,(x,z,h)=>{ if(dO(x,z)<(fo.clear||30)) return false; if(o.water&&o.water(x,z)) return false; if(fo.ok&&!fo.ok(x,z,h)) return false; return h>(fo.minH===undefined?1.5:fo.minH)&&E.r()<(fo.dens||.85); },(x,z,h)=>(fo.h||9)+E.vn(x*.05,z*.05)*(fo.hv||7),(x,z,h)=>fo.kind!==undefined?fo.kind:(E.vn(x*.03+3,z*.03)<.5?1:0)),{trunks:false}); }
      return TR; };
    // 도시 블록(멀리·낮게): [x,z,w,d,h,hex] — 꼭짓점 색 한 메시
    const blocks7=(list,y0)=>{ if(!list.length) return; y0=y0||0; const n=list.length*30, P=new Float32Array(n*3), N=new Float32Array(n*3), Cc=new Float32Array(n*3); let o=0; const c=new T.Color();
      const quad=(a,b,cc,d,nx,ny,nz,k)=>{ for(const q of [a,b,cc,a,cc,d]){ P[o*3]=q[0]; P[o*3+1]=q[1]+y0; P[o*3+2]=q[2]; N[o*3]=nx; N[o*3+1]=ny; N[o*3+2]=nz; Cc[o*3]=c.r*k; Cc[o*3+1]=c.g*k; Cc[o*3+2]=c.b*k; o++; } };
      for(const [x,z,w,d,h,hex] of list){ c.set(hex).convertSRGBToLinear(); const X0=x-w/2,X1=x+w/2,Z0=z-d/2,Z1=z+d/2; quad([X0,h,Z1],[X1,h,Z1],[X1,h,Z0],[X0,h,Z0],0,1,0,1.06); quad([X0,0,Z1],[X1,0,Z1],[X1,h,Z1],[X0,h,Z1],0,0,1,.95); quad([X1,0,Z0],[X0,0,Z0],[X0,h,Z0],[X1,h,Z0],0,0,-1,.9); quad([X1,0,Z1],[X1,0,Z0],[X1,h,Z0],[X1,h,Z1],1,0,0,.86); quad([X0,0,Z0],[X0,0,Z1],[X0,h,Z1],[X0,h,Z0],-1,0,0,.86); }
      const g=new T.BufferGeometry(); g.setAttribute('position',new T.BufferAttribute(P,3)); g.setAttribute('normal',new T.BufferAttribute(N,3)); g.setAttribute('color',new T.BufferAttribute(Cc,3)); const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.9})); m.receiveShadow=true; m.castShadow=false; K.life.add(m); return m; };
    // 육축(돌 기단 문) — 폭 W·깊이 D·높이 H, 홍예 목록 [[x중심, 폭, 높이(꼭대기)]] — 정면 +z, 질감 UV를 tm m 단위로
    const yukchuk7=(x0,z0,W,D,H,arches,o)=>{ o=o||{}; const sh=new T.Shape(); sh.moveTo(-W/2,0); sh.lineTo(W/2,0); sh.lineTo(W/2,H); sh.lineTo(-W/2,H); sh.lineTo(-W/2,0);
      for(const [ax,aw,ah] of arches){ const r=aw/2, sp=ah-r; const hp=new T.Path(); hp.moveTo(ax-r,0); hp.lineTo(ax-r,sp); hp.absarc(ax,sp,r,Math.PI,0,true); hp.lineTo(ax+r,0); hp.lineTo(ax-r,0); sh.holes.push(hp); }
      const g=new T.ExtrudeGeometry(sh,{depth:D,bevelEnabled:false,curveSegments:16}); g.translate(0,0,-D/2); const uv=g.attributes.uv, pos=g.attributes.position, nrm=g.attributes.normal; const tm=o.tm||2.4;
      for(let i=0;i<uv.count;i++){ const nx=Math.abs(nrm.getX(i)), nz=Math.abs(nrm.getZ(i)); const px=pos.getX(i), py=pos.getY(i), pz=pos.getZ(i); if(nz>.5) uv.setXY(i,px/tm,py/tm); else if(nx>.5) uv.setXY(i,pz/tm,py/tm); else uv.setXY(i,px/tm,pz/tm); }
      const m=new T.Mesh(g,o.mat||ASH); m.position.set(x0,o.y||0,z0); if(o.ry) m.rotation.y=o.ry; put(m);
      // 여장(위 가장자리 낮은 담)
      if(o.parapet!==false){ const it=[]; const yy=(o.y||0)+H; for(const [cx,cz,w,d] of [[0,D/2-.3,W,.6],[0,-D/2+.3,W,.6],[W/2-.3,0,.6,D],[-W/2+.3,0,.6,D]]) it.push([x0+cx,yy,z0+cz,0,w,.9,d]); inst(boxG(1,1,1),C7.ST2,it); }
      return m; };
    // 도시 건물(창 무늬 질감) — K.life에 놓음: [x,z,w,d,h,hex,ry]
    const WINT=E.tex('k7_win',512,(g,N,rr)=>{ g.fillStyle='#e9e6df'; g.fillRect(0,0,N,N); for(let r=0;r<4;r++){ g.fillStyle='rgba(0,0,0,.05)'; g.fillRect(0,r*N/4+N/4-10,N,10); for(let c=0;c<6;c++){ const x=c*N/6+10, y=r*N/4+18; g.fillStyle=rr()<.2?'#a9b6bd':'#56626a'; g.fillRect(x,y,N/6-20,N/4-44); g.fillStyle='rgba(255,255,255,.18)'; g.fillRect(x,y,N/6-20,5); } } });
    const WM7={}; const winMat=hex=>WM7[hex]||(WM7[hex]=E.tmat(WINT,hex,{tint:hex,roughness:.85}));
    const bldg7=(list)=>{ const prev=K.cur; K.cur=K.life; for(const [x,z,w,d,h,hex,ry] of list){ tbox(x,0,z,w,h,d,winMat(hex),12,ry); K.b(x,h,z,w+.2,.5,d+.2,K.col(0x8a8780,{roughness:.9}),ry); } K.cur=prev; };
    // 도시 격자 블록 생성: 영역 밖 링(r0~r1)에 블록 — 높이 함수 hfn(x,z)
    const city7=(r0,r1,cell,hfn,ok,pal)=>{ const L=[]; let sd=19; const rr=()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; }; pal=pal||[0xb8b2a6,0xa9a49b,0xc9c2b4,0x9a958d,0xd6cfc2,0x8f9aa3,0xbfb6a4];
      for(let x=-r1;x<=r1;x+=cell) for(let z=-r1;z<=r1;z+=cell){ const d=Math.max(Math.abs(x),Math.abs(z)); if(d<r0) continue; if(ok&&!ok(x,z)) continue; const nb=1+Math.floor(rr()*3); for(let k=0;k<nb;k++){ const w=cell*(.3+rr()*.35), dd=cell*(.3+rr()*.35); const bx0=x+(rr()-.5)*(cell-w)*.8, bz0=z+(rr()-.5)*(cell-dd)*.8; L.push([bx0,bz0,w,dd,Math.max(3,hfn(bx0,bz0)*(.55+rr()*.9)),pal[Math.floor(rr()*pal.length)]]); } }
      return blocks7(L); };
    // 마을 인스턴스: 기와집·초가 단위 지붕 형상(hahoe 방식) — list [{x,z,a,w,d,k:'tile'|'th'|'thj',y,wh,rh,wall}]
    const surfG7=(fn,nu,nv)=>{ const pos=[],idx=[]; for(let j=0;j<=nv;j++) for(let i=0;i<=nu;i++){ const p=fn(i/nu,j/nv); pos.push(p[0],p[1],p[2]); } for(let j=0;j<nv;j++) for(let i=0;i<nu;i++){ const a=j*(nu+1)+i, b=a+1, c=a+nu+1, d=c+1; idx.push(a,c,b,b,c,d); } const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(pos,3)); g.setIndex(idx); g.computeVertexNormals(); return g; };
    const tileG7=(()=>{ const EE=1.8, DD=1, dt=.42, R=EE-DD*(1-dt); const g=t=>1-Math.pow(1-Math.min(1,Math.max(0,t)),1.7); const yf=(a,b)=>{ const bb=Math.abs(b)/(DD/2); const ta=Math.abs(a)>R/2?(Math.abs(a)-R/2)/(DD/2)+dt:0; return (1-g(Math.max(bb,ta)))+.12*Math.pow(Math.abs(a)/(EE/2),3)*Math.pow(bb,3); };
      const top=surfG7((u,v)=>{ const a=-EE/2+EE*u, b=-DD/2+DD*v; return [a,yf(a,b),b]; },24,10); const gs=[top]; for(const s of [-1,1]){ const sh=new T.Shape(); sh.moveTo(-dt*DD/2,1-g(dt)); sh.lineTo(0,1); sh.lineTo(dt*DD/2,1-g(dt)); const gg=new T.ShapeGeometry(sh); gg.rotateY(Math.PI/2); gg.translate(s*R/2,0,0); gs.push(gg); } const rg=new T.BoxGeometry(R+.06,.07,.05); rg.translate(0,1.0,0); gs.push(rg); return E.mergeG(gs); })();
    const thG7=(()=>{ const g=surfG7((u,v)=>{ const a=-.9+1.8*u, b=-.5+v; const q=Math.pow(Math.pow(Math.abs(a/.9),4)+Math.pow(Math.abs(b/.5),4),.25); return [a,Math.max(0,Math.pow(Math.max(0,1-q),.45))-.04,b]; },26,14); g.computeVertexNormals(); return g; })();
    const village7=(list,o)=>{ o=o||{}; const wT=[],wM=[],rT=[],rH=[],sT=[],dm=[],pp=[]; list.forEach(h=>{ const y=h.y||0; const ww=Math.max(1,h.w-1.0), dd=Math.max(1,h.d-1.2); const wh=h.wh||(h.k==='tile'?2.6:2.1), rh=h.rh||(h.k==='tile'?2.5:1.7);
        (h.k==='tile'?wT:wM).push([h.x,y+.45,h.z,h.a,ww,wh,dd]); sT.push([h.x,y,h.z,h.a,h.w-.4,.45,h.d-.6]);
        if(h.k==='tile') rT.push([h.x,y+.45+wh-.15,h.z,h.a,(h.w+1.6)/1.8,rh,h.d+1.8]); else rH.push([h.x,y+.45+wh-.2,h.z,h.a,(h.w+1.0)/1.8,rh,h.d+1.0]);
        const nx=Math.sin(h.a), nz=Math.cos(h.a); for(const u of [-.25,.15]){ const ux=Math.cos(h.a)*u*ww, uz=-Math.sin(h.a)*u*ww; (h.k==='tile'?pp:dm).push([h.x+ux+nx*(dd/2+.03),y+.6,h.z+uz+nz*(dd/2+.03),h.a,1.2,1.8,.05]); } });
      const G=o.grp||null; const mk=(geo,mat,items,cast)=>inst(geo,mat,items,cast,G,true);
      mk(boxG(1,1,1),o.wallT||C7.WH,wT,true); mk(boxG(1,1,1),o.wallM||C7.MUD,wM,true); mk(boxG(1,1,1),o.base||C7.ST,sT,true); mk(tileG7,C7.GW,rT,true); mk(thG7,o.thMat||C7.TH,rH,true); mk(boxG(1,1,1),C7.WDD,dm,false); mk(boxG(1,1,1),C7.PAPER,pp,false); };
    // 담장 인스턴스: 집 둘레 돌담 — list of [x,z,a,w,d], 앞 가운데 비움
    const yardWalls7=(list,h,mat,capMat)=>{ const wl=[],cap=[]; list.forEach(([x,z,a,W,D,y])=>{ const cs=Math.cos(a), sn=Math.sin(a); const P=(lx,lz)=>[x+lx*cs+lz*sn,z-lx*sn+lz*cs]; for(const [lx,lz,w,d] of [[0,-D/2,W,.45],[-W/2,0,.45,D],[W/2,0,.45,D],[-W*.3,D/2,W*.4,.45],[W*.3,D/2,W*.4,.45]]){ const [px,pz]=P(lx,lz); wl.push([px,(y||0)-.2,pz,a,w,h+.2,d]); if(capMat) cap.push([px,(y||0)+h,pz,a,w+.2,.2,d+.3]); } }); inst(boxG(1,1,1),mat||C7.ST,wl); if(capMat) inst(boxG(1,1,1),capMat,cap); };
    // ===== K5 추가 키트(이 build 안에서만): 풍판·하앙·나부상·휜 기둥·홍살문·담 인스턴스·육각 정자·둥근 문·탑 =====
    const INV=new T.MeshBasicMaterial({visible:false});
    const cbx=()=>new T.BoxGeometry(1,1,1);
    // 맞배 풍판(박공 양끝 널) — hall7 결과 o, 처마 ov
    const pung7=(o,ov,mat)=>{ const prev=K.cur; K.cur=o.g; const DD=o.D+2*ov, H=o.rh, ye=o.ye, w=DD/2*.8; const gs=[];
      for(const s of [-1,1]){ const sh=new T.Shape(); sh.moveTo(-w,ye-.75); sh.lineTo(w,ye-.75); for(let k=0;k<=12;k++){ const b=w-2*w*k/12, t=Math.abs(b)/(DD/2); sh.lineTo(b,ye+H*Math.pow(1-t,1.7)-.45); } sh.closePath();
        const g=new T.ExtrudeGeometry(sh,{depth:.08,bevelEnabled:false}); g.rotateY(Math.PI/2); g.translate(s*(o.L/2+ov-.45),0,0); gs.push(g); }
      merge(gs,mat||C7.WDD); K.cur=prev; };
    // 홍살문: 중심 x,z, ry, 폭 w, 높이 h
    const hong7=(x,z,ry,w,h,grp)=>{ const gs=[]; const P=(g)=>{ g.rotateY(ry||0); g.translate(x,0,z); gs.push(g); }; for(const s of [-1,1]){ const g=new T.CylinderGeometry(.16,.18,h+.4,8); g.translate(s*w/2,(h+.4)/2,0); P(g); } P(bx(0,h-.25,0,w+.6,.22,.22)); P(bx(0,h-1.55,0,w+.2,.18,.2)); const n=Math.round(w/.32); for(let k=1;k<n;k++){ P(bx(-w/2+w*k/n,h-1.55,0,.05,1.5,.05)); } const m=merge(gs,C7.RED,true,grp); return m; };
    // 담(인스턴스): segs [x0,z0,x1,z1], 높이 h, 몸 재료 mat
    const wallsI=(segs,h,mat,o)=>{ o=o||{}; const th=o.th||.6, y0=o.y===undefined?-.2:o.y; const W=[],Cp=[],Tl=[],Rg=[]; for(const [x0,z0,x1,z1,yy] of segs){ const L=Math.hypot(x1-x0,z1-z0), a=Math.atan2(x1-x0,z1-z0), xm=(x0+x1)/2, zm=(z0+z1)/2, y=yy===undefined?y0:yy; W.push([xm,y,zm,a,th,h+.2,L]); Cp.push([xm,y+h+.2,zm,a,th+.35,.12,L+.3]); Tl.push([xm,y+h+.32,zm,a,th-.1,.2,L+.2]); Rg.push([xm,y+h+.52,zm,a,.22,.1,L+.2]); }
      inst(boxG(1,1,1),mat||C7.WH,W,true,o.grp); inst(boxG(1,1,1),C7.RU,Cp,false,o.grp); inst(boxG(1,1,1),C7.GW,Tl,true,o.grp); inst(boxG(1,1,1),C7.DR,Rg,false,o.grp); };
    // 사각 둘레 담 세그먼트(앞 +z 가운데 gw 비움)
    const rectSegs=(cx,cz,w,d,gw,y)=>{ const x0=cx-w/2,x1=cx+w/2,z0=cz-d/2,z1=cz+d/2; const L=[[x0,z0,x1,z0,y],[x0,z0,x0,z1,y],[x1,z0,x1,z1,y]]; if(gw){ L.push([x0,z1,cx-gw/2,z1,y]); L.push([cx+gw/2,z1,x1,z1,y]); } else L.push([x0,z1,x1,z1,y]); return L; };
    // 육각 정자: 중심, 바닥 높이 y, 반지름 r, 기둥 h
    const hexPav=(x,y,z,r,h,o)=>{ o=o||{}; const posts=[]; for(let k=0;k<6;k++){ const a=k*Math.PI/3; posts.push([x+r*Math.cos(a),y+.5,z+r*Math.sin(a)]); } const fl=new T.CylinderGeometry(r+.35,r+.5,.5,6); fl.translate(x,y+.25,z); merge([fl],C7.GRAN,true); inst(cylG(.14,h,8,.13),o.col||C7.WD,posts,true);
      const rf=new T.ConeGeometry(r+1.25,h*.62,6,1,true); rf.translate(x,y+.5+h+h*.31-.1,z); merge([rf],C7.GW,true); const un=new T.ConeGeometry(r+1.2,h*.55,6); un.translate(x,y+.5+h+h*.27-.2,z); merge([un],C7.RU,false); const fn=new T.CylinderGeometry(.08,.2,.7,6); fn.translate(x,y+.5+h+h*.62-.1,z); merge([fn],C7.DR); };
    // 석탑 n층: 중심 x,z, 바닥 한 변 w0, 층 높이 hs, 체감 k
    const pagoda=(x,z,n,w0,hs,k,mat,y0)=>{ const gs=[]; let y=y0||0; gs.push(bx(x,y,z,w0*1.5,.7,w0*1.5)); y+=.7; gs.push(bx(x,y,z,w0*1.25,.9,w0*1.25)); y+=.9; for(let i=0;i<n;i++){ const w=w0*Math.pow(k,i); gs.push(bx(x,y,z,w*.78,hs*.62,w*.78)); y+=hs*.62; gs.push(bx(x,y,z,w*1.12,hs*.12,w*1.12)); gs.push(bx(x,y+hs*.12,z,w*.9,hs*.1,w*.9)); y+=hs*.22; } const sp=new T.CylinderGeometry(.06,.14,hs*1.6,6); sp.translate(x,y+hs*.8,z); gs.push(sp); merge(gs,mat||C7.GRAN,true); return y; };
    // ===== K6 추가 키트(이 build 안에서만): 봉분·병풍석·난간석·석인·석수·장명등·망주석·정자각·참도·원형 석탑·성벽 =====
    const SG=K.col(0xbdb6a6,{roughness:.95}), SGD=K.col(0x9e978a,{roughness:.95});
    // 봉분(반타원 돔) + 위를 덮은 풀 다발(인스턴스) — o.grass 색 팔레트, o.n 다발 수, o.th 풀 높이
    const mound=(x,y,z,r,h,mat,o)=>{ o=o||{}; const pts=[]; const n=16; for(let i=0;i<=n;i++){ const t=i/n; pts.push(new T.Vector2(Math.max(.001,r*Math.cos(t*Math.PI/2)),h*Math.pow(Math.sin(t*Math.PI/2),o.p||1))); }
      const g=new T.LatheGeometry(pts,o.seg||40); g.translate(x,y,z); const m=new T.Mesh(g,mat); put(m,true);
      if(o.n){ const it=[]; let s=17+Math.abs(Math.round(x*7+z*3))%9000; const rr=()=>{ s=(s*16807)%2147483647; return s/2147483647; }; for(let i=0;i<o.n;i++){ const a=rr()*Math.PI*2, q=Math.sqrt(rr())*.97; const t=Math.acos(Math.min(1,q)); const yy=h*Math.pow(Math.sin(t),o.p||1); const th=(o.th||.7)*(.7+rr()*.6); it.push([x+Math.cos(a)*q*r,y+yy-.08,z+Math.sin(a)*q*r,rr()*6,1+rr()*.6,th,1+rr()*.6,(rr()-.5)*.8,(rr()-.5)*.8]); }
        const cg=new T.ConeGeometry(o.cr||.22,1,5); cg.translate(0,.5,0); const gm=K.col(o.grass||0xbba872,{roughness:1,flatShading:true}); inst(cg,gm,it,false); }
      return m; };
    // 병풍석: 반지름 r, 높이 hb, 면 n — 면석(판)·우석(기둥)·만석(갓돌) / 난간석: 반지름 R2, 석주 n
    const screenRing=(x,y,z,r,hb,n)=>{ const pn=[],ps=[]; for(let i=0;i<n;i++){ const a=i/n*Math.PI*2, a2=(i+.5)/n*Math.PI*2, w=2*r*Math.sin(Math.PI/n);
        pn.push([x+Math.cos(a2)*r*Math.cos(Math.PI/n),y,z+Math.sin(a2)*r*Math.cos(Math.PI/n),Math.PI/2-a2,w,hb,.28]); ps.push([x+Math.cos(a)*r,y,z+Math.sin(a)*r,-a,.36,hb+.04,.36]); }
      inst(boxG(1,1,1),SG,pn,true); inst(boxG(1,1,1),SGD,ps,true); const cap=new T.CylinderGeometry(r+.32,r+.2,.22,n*2); cap.translate(x,y+hb+.11,z); merge([cap],SG,true); };
    const railRing=(x,y,z,R2,n,h,gapA)=>{ const po=[],ra=[],dj=[]; for(let i=0;i<n;i++){ const a=i/n*Math.PI*2; if(gapA!==undefined&&Math.abs(((a-gapA+Math.PI*3)%(Math.PI*2))-Math.PI)<.01) continue; po.push([x+Math.cos(a)*R2,y,z+Math.sin(a)*R2,-a,.3,h,.3]);
        const a2=(i+.5)/n*Math.PI*2, L=2*R2*Math.sin(Math.PI/n), rc=R2*Math.cos(Math.PI/n); ra.push([x+Math.cos(a2)*rc,y+h*.62,z+Math.sin(a2)*rc,Math.PI/2-a2,L,.16,.16]); dj.push([x+Math.cos(a2)*rc,y,z+Math.sin(a2)*rc,Math.PI/2-a2,.22,h*.62,.22]); }
      inst(boxG(1,1,1),SG,po,true); inst(boxG(1,1,1),SG,ra,true); inst(boxG(1,1,1),SGD,dj,true); };
    // 석인(문인·무인): 받침·몸·머리·관 — h 키, ry 바라보는 방향(0이면 +z를 봄) / 석수(석양·석호·석마): 몸·머리·다리
    const FIG=[]; const fig=(x,y,z,ry,h,kind)=>{ const P=g=>{ g.rotateY(ry||0); g.translate(x,y,z); FIG.push(g); }; P(bx(0,0,0,h*.42,.25,h*.36)); const b=new T.CylinderGeometry(h*.15,h*.2,h*.62,8); b.scale(1,1,.7); b.translate(0,.25+h*.31,0); P(b);
      const sh=bx(0,.25+h*.52,0,h*.36,h*.14,h*.2); P(sh); const hd=new T.SphereGeometry(h*.1,8,6); hd.scale(1,1.15,1); hd.translate(0,.25+h*.74,0); P(hd); P(kind==='mu'?bx(0,.25+h*.8,0,h*.2,h*.12,h*.2):bx(0,.25+h*.82,0,h*.16,h*.16,h*.12)); if(kind==='mu') P(bx(0,.25,h*.14,h*.05,h*.62,h*.05)); else P(bx(0,.25+h*.3,h*.12,h*.08,h*.26,h*.04)); };
    const beast=(x,y,z,ry,L,kind)=>{ const P=g=>{ g.rotateY(ry||0); g.translate(x,y,z); FIG.push(g); }; const hh=kind==='ma'?L*.75:L*.5; P(bx(0,0,0,L*.42,.18,L*1.05)); P(bx(0,.18+hh*.42,0,L*.38,hh*.36,L*.86));
      if(kind==='ma'){ for(const sx of [-1,1]) for(const sz of [-1,1]) P(bx(sx*L*.13,.18,sz*L*.32,L*.1,hh*.42,L*.1)); P(bx(0,.18+hh*.62,L*.42,L*.18,hh*.42,L*.22)); P(bx(0,.18+hh*.9,L*.55,L*.14,L*.16,L*.3)); }
      else { P(bx(0,.18,0,L*.34,hh*.42,L*.8)); const hd=bx(0,.18+hh*.5,L*.44,L*.3,hh*.42,L*.3); P(hd); if(kind==='yang'){ for(const sx of [-1,1]){ const t=new T.TorusGeometry(L*.07,L*.03,5,8); t.rotateY(Math.PI/2); t.translate(sx*L*.16,.18+hh*.75,L*.42); P(t); } } } };
    const figFlush=()=>{ if(FIG.length) merge(FIG.splice(0),SG,true); };
    // 장명등(팔각) · 망주석 · 혼유석(고석 n)
    const lantern=(x,y,z,h)=>{ const G=[]; const c=(r1,r2,hh,yy,s)=>{ const g=new T.CylinderGeometry(r1,r2,hh,s||8); g.translate(x,y+yy+hh/2,z); G.push(g); }; c(h*.2,h*.24,h*.12,0); c(h*.07,h*.08,h*.3,h*.12); c(h*.17,h*.12,h*.08,h*.42); c(h*.13,h*.13,h*.22,h*.5); c(.01,h*.24,h*.18,h*.72); c(.02,h*.06,h*.1,h*.9); merge(G,SG,true); K.b(x,y+h*.53,z,h*.16,h*.14,h*.27,K.col(0x2a2826)); };
    const mangju=(x,y,z,h)=>{ const g=new T.CylinderGeometry(h*.07,h*.08,h*.82,8); g.translate(x,y+h*.41,z); const b=bx(x,y,z,h*.26,h*.12,h*.26); const s=new T.SphereGeometry(h*.09,8,6); s.translate(x,y+h*.88,z); merge([g,b,s],SG,true); };
    const honyu=(x,y,z,w,d)=>{ const gs=[]; for(const [sx,sz] of [[-.36,-.3],[.36,-.3],[-.36,.3],[.36,.3],[0,0]]){ const c=new T.CylinderGeometry(.2,.22,.45,8); c.scale(1,1,1); c.translate(x+sx*w,y+.22,z+sz*d); gs.push(c); } gs.push(bx(x,y+.42,z,w,.35,d)); merge(gs,SG,true); };
    // 정자각(丁자): 정전 3칸×2칸 맞배 + 앞 배전 1칸×2칸 맞배(용마루가 직교) — 중심 x,z(정전), y 기단 높이, ry
    const jeongja=(x,z,yb,o)=>{ o=o||{}; const lay=o.layer||1; const G=hall7({x,z,ry:o.ry||0,layer:lay,bays:[3.1,3.4,3.1],dbays:[2.7,2.7],y0:yb,bm:.9,baseMat:ASH,H:3.1,ik:true,dan:true,roof:'m',rh:2.9,ov:1.4,inner:true,fill:(sd)=>sd==='f'?'pan':'wall'}); pung7(G,1.4,C7.RUD);
      const B=hall7({x,z:z+G.D/2+2.9,ry:o.ry||0,layer:lay,bays:[3.4],dbays:[2.9,2.9],y0:yb,bm:.9,baseMat:ASH,H:3.1,ik:true,dan:true,roof:'m',rh:2.6,ov:1.3,fill:()=>'open'}); pung7(B,1.3,C7.RUD);
      K.cur=K.layer(lay); stairs7(x+1.9,z+G.D/2+6.6,1.4,yb,Math.max(2,Math.round(yb/.25)),0,ASH); stairs7(x-G.L/2-1.4,z+.8,1.4,yb,Math.max(2,Math.round(yb/.25)),-Math.PI/2,ASH); return G; };
    // 참도: 가운데 높은 신도 + 오른쪽(+x) 낮은 어도 — z0→z1(z0>z1)
    const chamdo=(x,z0,z1,y,ry)=>{ const L=Math.abs(z0-z1), zc=(z0+z1)/2; tbox(x-.55,y,zc,1.1,.2,L,ASH,2.4,ry); tbox(x+.65,y,zc,1.1,.1,L,ASH,2.4,ry); };
    // 원형 다층석탑: 원반 지붕돌 + 둥근 몸돌, n층
    const roundPagoda=(x,z,n,r0,hs,y0,mat)=>{ const gs=[]; let y=y0||0; const c=(r1,r2,hh)=>{ const g=new T.CylinderGeometry(r1,r2,hh,20); g.translate(x,y+hh/2,z); gs.push(g); y+=hh; }; c(r0*1.5,r0*1.6,.5); c(r0*1.3,r0*1.35,.6); for(let i=0;i<n;i++){ const k=Math.pow(.9,i); c(r0*.62*k,r0*.62*k,hs*.42*k); c(r0*1.2*k,r0*1.3*k,hs*.16*k); c(r0*.95*k,r0*1.2*k,hs*.08*k); } merge(gs,mat||SG,true); return y; };
    // 성벽(지형 따라): 점 목록 [[x,z]…], 높이장 hf, 높이 h, 두께 th, 여장 높이 ph — 인스턴스(몸·여장)
    const fortWall=(pts,hf,h,th,mat,o)=>{ o=o||{}; const W=[],Pp=[]; for(let i=0;i<pts.length-1;i++){ const [x0,z0]=pts[i],[x1,z1]=pts[i+1]; const L=Math.hypot(x1-x0,z1-z0); if(L<.2) continue; const n=Math.max(1,Math.ceil(L/(o.seg||5))); for(let k=0;k<n;k++){ const xa=x0+(x1-x0)*k/n, za=z0+(z1-z0)*k/n, xb=x0+(x1-x0)*(k+1)/n, zb=z0+(z1-z0)*(k+1)/n; const xm=(xa+xb)/2, zm=(za+zb)/2, a=Math.atan2(xb-xa,zb-za), ll=L/n; const y=Math.min(hf(xa,za),hf(xb,zb),hf(xm,zm));
          W.push([xm,y-2,zm,a,th,h+2,ll+.15]); const np=Math.max(1,Math.round(ll/2.2)); for(let q=0;q<np;q++){ const t=(q+.5)/np; Pp.push([xa+(xb-xa)*t,y+h,za+(zb-za)*t,a,th*.45,o.ph||1.1,ll/np-.5]); } } }
      inst(boxG(1,1,1),mat,W,true,o.grp); inst(boxG(1,1,1),o.pmat||mat,Pp,true,o.grp); };

    // ---------- 0: 남천 · 둑 · 교대 ----------
    K.layer(0);
    const WY=-3.4, DK=2.0; // 수면, 회랑 바닥 윗면
    const riv=(x,z)=>Math.abs(x-6*Math.sin(z/70))<31;
    const base=(x,z)=>{ const d=Math.abs(x-6*Math.sin(z/70)); if(d<31) return -4.6; return -4.6+Math.min(4.6,(d-31)*1.1); };
    const TR=site7({flat:[-60,60,-60,60],R:2600,ramp:260,hold:60,rough:.4,base,water:riv,waterY:WY,
      xs:(()=>{ const L=[]; for(let x=-50;x<=50;x+=1.5) L.push(x); return L; })(),
      hills:[[900,200,700,800,120,1.3],[-1200,-900,700,600,90,1.3],[1400,-1200,600,600,160,1.3]],
      groundC:(x,z,n)=>{ const d=Math.abs(x-6*Math.sin(z/70)); if(d<36) return [.55+.05*n,.53+.04*n,.47+.03*n]; return [.42+.04*n,.5+.05*n,.32+.03*n]; },
      near:200,forest:{R:1600,sp:12,clear:140,minH:-1,dens:.7,h:9,hv:5,ok:(x,z)=>x>40}});
    // 강바닥 돌·물가 돌, 징검다리(하류 — 위치 추정)
    { K.cur=K.life; const rk=[]; for(let k=0;k<70;k++){ const z=-120+E.r()*240, s=E.r()<.5?-1:1, x=6*Math.sin(z/70)+s*(29+E.r()*4); rk.push([x,WY-.5,z,E.r()*3,.8+E.r()*.8,.5+E.r()*.5,.8+E.r()*.6]); }
      inst(new T.DodecahedronGeometry(1,0),K.col(0x8e897f,{roughness:.95}),rk,true,K.life);
      const sp=[]; for(let k=0;k<26;k++){ const x=-30+k*2.4; sp.push([x+6*Math.sin(70/70),WY-.6,70+(k%2)*.4,E.r()*.4,1.3,.95,1.1]); } inst(boxG(1,1,1),C7.GRAN,sp,true,K.life); }
    // 교대(남·북 돌 축대) + 둑 포장
    { K.cur=K.layer(0); for(const s of [-1,1]){ tbox(s*35.5,-4.8,0,6,4.8+DK-.3,13.5,ASH,2.4); K.b(s*35.5,DK-.3,0,6.1,.08,13.6,C7.ST2); }
      K.cur=K.life; flat7(-52,0,28,40,.03,MAS,3); flat7(52,0,28,40,.03,MAS,3); }
    // ---------- 1: 배 모양 돌 교각 4개 ----------
    lay7(1);
    const PX=[-19.8,-6.6,6.6,19.8];
    { const sh=new T.Shape(); const Lp=12.4, Wp=2.9; sh.moveTo(0,-Lp/2); sh.lineTo(Wp/2,-Lp/2+2.6); sh.lineTo(Wp/2,Lp/2-2.6); sh.lineTo(0,Lp/2); sh.lineTo(-Wp/2,Lp/2-2.6); sh.lineTo(-Wp/2,-Lp/2+2.6); sh.lineTo(0,-Lp/2);
      const gs=[]; for(const x of PX){ const g=new T.ExtrudeGeometry(sh,{depth:DK-1.1+4.8,bevelEnabled:false}); g.rotateX(-Math.PI/2); g.translate(x,-4.8,0);
        const uv=g.attributes.uv, pos=g.attributes.position; for(let i=0;i<uv.count;i++) uv.setXY(i,(pos.getX(i)+pos.getZ(i))/2.4,pos.getY(i)/2.4); gs.push(g); }
      merge(gs,ASH,true);
      // 교각 머리 갓돌
      const cap=[]; for(const x of PX) cap.push([x,DK-1.1,0,0,3.3,.22,12.8]); inst(boxG(1,1,1),C7.ST2,cap,true); }
    // ---------- 2: 나무 상판 · 회랑 · 긴 맞배 지붕 ----------
    lay7(2);
    const BL=66.15, BW=9.0, HC=4.0;
    { K.cur=K.layer(2);
      // 큰 보(교각 사이) — 다리 방향 3줄 + 가로 멍에
      const gr=[]; for(const z of [-3.6,-1.2,1.2,3.6]) gr.push([0,DK-1.1,z,0,BL+4,.85,.55]); inst(boxG(1,1,1),C7.WDD,gr,true);
      const my=[]; for(let x=-BL/2;x<=BL/2+.01;x+=3.3) my.push([x,DK-.32,0,0,.3,.24,BW+.6]); inst(boxG(1,1,1),C7.WD,my,true);
      K.b(0,DK-.1,0,BL+1,.12,BW+.4,C7.WDL);
      // 가장자리 판(난간 밑 머름) + 단청 띠
      for(const s of [-1,1]){ K.b(0,DK-.5,s*(BW/2+.25),BL+1,.45,.14,C7.RED); }
      // 기둥(양쪽 줄)·난간
      const cols=[], rl=[], rp=[]; const nb=20; const bw=BL/nb; for(let i=0;i<=nb;i++){ const x=-BL/2+i*bw; for(const s of [-1,1]) cols.push([x,DK,s*BW/2]); }
      inst(cylG(.2,HC,10,.18),C7.RED,cols,true);
      for(const s of [-1,1]){ rl.push([0,DK+.85,s*BW/2,0,BL,.09,.1]); rl.push([0,DK+.18,s*BW/2,0,BL,.07,.1]); for(let x=-BL/2;x<=BL/2;x+=.45) rp.push([x,DK,s*BW/2,0,.06,.86,.06]); }
      inst(boxG(1,1,1),C7.RED,rl); inst(boxG(1,1,1),C7.RED,rp);
      // 창방·평방·익공 + 단청 띠
      const bm=[]; for(const s of [-1,1]){ bm.push([0,DK+HC-.36,s*BW/2,0,BL+.4,.36,.26]); } inst(boxG(1,1,1),C7.GRN,bm);
      for(const s of [-1,1]){ const g=new T.Mesh(new T.BoxGeometry(BL+.4,.3,.02),C7.DANT); g.position.set(0,DK+HC-.2,s*(BW/2+.14)); put(g,false); }
      const ik=[]; for(const c of cols) ik.push([c[0],DK+HC-.5,c[2]*1.04,0,.26,.5,.7]); inst(boxG(1,1,1),C7.YEL,ik);
      // 대들보(가로)·천장
      const db=[]; for(let i=0;i<=nb;i++) db.push([-BL/2+i*bw,DK+HC-.1,0,0,.32,.42,BW+.3]); inst(boxG(1,1,1),C7.GRN,db);
      // 지붕: 긴 맞배(용마루가 다리 방향)
      roofHF(0,DK+HC+.15,0,BL+1.2,BW+2*2.0,3.4,{dt:1,sori:.15,mat:C7.GW,under:C7.RUD,thk:.32,gmat:C7.GRN,rmat:C7.DR,rh:.5,rw:.75});
      // 박공 끝 풍판 대신 박공널(양 끝은 문루가 가림) }
    }
    // ---------- 3: 양 끝 문루(2층, 3칸 × 2칸, 팔작) ----------
    lay7(3);
    for(const s of [-1,1]){
      const M=hall7({x:s*40.0,z:0,ry:Math.PI/2,layer:3,bays:[4.0,4.8,4.0],dbays:[3.8,3.8],yb:DK-.3,y0:DK-.3,noBase:true,H:4.6,cr:.27,inner:true,ik:true,dan:true,roof:'p',rh:1.8,ov:1.8,sori:.45,fill:(sd)=>(sd==='l'||sd==='r')?'wall':'open',
        up:{bays:[4.0,4.8,4.0],dbays:[3.8,3.8],H:3.3,cr:.25,dapo:true,roof:'p',rh:4.2,ov:2.2,sori:.6,fill:(sd)=>(sd==='f'||sd==='b')?'door':'pan'}});
      K.cur=K.layer(3); tbox(s*40.0,-.4,0,10.4,DK+.1,15.6,ASH,2.4); K.b(s*40.0,DK-.38,0,10.5,.08,15.7,C7.ST2);
      const yU=M.upper.yb; const rl=[],rp=[]; for(const xx of [s*40.0-3.8-.25,s*40.0+3.8+.25]){ rl.push([xx,yU+.75,0,0,.08,.08,12.8]); for(let z=-6.3;z<=6.3;z+=.5) rp.push([xx,yU,z,0,.06,.75,.06]); }
      inst(boxG(1,1,1),C7.RED,rl); inst(boxG(1,1,1),C7.RED,rp);
      // 바깥 쪽 현판
      K.b(s*(40.0+3.8+.3),yU+2.0,0,.1,.85,2.6,K.col(0x1d1813)); K.b(s*(40.0+3.8+.36),yU+2.13,0,.02,.55,2.0,K.col(0xe8dcb8));
      // 문루 밖 돌계단(둑으로 내려감)
      stairs7(s*46.4,0,4.2,DK,8,s>0?Math.PI/2:-Math.PI/2,C7.ST);
    }
    // ---------- 배경: 교촌마을(북) 한옥 · 남산 쪽 숲 · 버드나무 ----------
    { const H=[]; for(let i=0;i<22;i++){ const x=-62-(i%5)*17-E.r()*4, z=-70+Math.floor(i/5)*30+E.r()*6; H.push({x,z,a:(E.r()-.5)*.2,w:11+E.r()*4,d:6+E.r()*1.5,k:E.r()<.85?'tile':'th',y:0}); }
      village7(H,{grp:K.life}); yardWalls7(H.map(h=>[h.x,h.z,h.a,h.w+5,h.d+7,0]),1.4,C7.MUD,C7.GW);
      const F=[]; for(let k=0;k<60;k++){ const z=-140+E.r()*280; const s=E.r()<.5?-1:1; const x=6*Math.sin(z/70)+s*(37+E.r()*8); if(Math.abs(z)<12) continue; F.push([x,0,z,7+E.r()*4,0,E.r(),.75]); }
      for(let k=0;k<70;k++){ const x=60+E.r()*120, z=-120+E.r()*240; F.push([x,TR.h(x,z),z,9+E.r()*5,E.r()<.6?1:0,E.r(),.75]); }
      E.forest(F,{trunks:true,cast:true,grp:K.life}); }
    tidy7(0); K.cur=null;
  }},
 saseongam:{dims:"구례 오산(해발 약 531 m) 꼭대기 가까운 바위 절벽 · 544(성왕 22) 연기조사가 '오산사'로 지었다고 전함 · 의상(또는 연기)·원효·도선·진각 네 고승이 수도해 '사성암'이라 함 · 1939 중창 · 약사전(유리광전) — 높이 약 20 m 바위 벽 사이에 끼워 넣듯 지은 법당, 긴 기둥으로 벼랑에 걸침, 안 바위 벽에 마애여래입상 · 오산 일대 명승 · 화엄사 말사",desc:"사성암은 구례 읍내 남쪽 오산 꼭대기 바위 절벽에 붙어 있는 작은 절이에요. 백제 성왕 때 연기조사가 처음 세웠다고 전하고, 원효·의상(또는 연기)·도선·진각 네 고승이 이곳에서 수도했다고 해서 '네 성인의 암자'라는 이름이 붙었어요. 가장 유명한 건물은 약사전, 곧 유리광전이에요. 높이 20 m쯤 되는 바위 벽 사이에 끼워 넣듯 지었는데, 벼랑 아래에서 길게 세운 기둥이 법당을 받치고 있어 제비집처럼 보여요. 법당 안에는 따로 불상을 두지 않고, 바위 벽에 새긴 마애여래입상을 모셔요. 법당 앞 난간에 서면 오산을 휘감아 도는 섬진강과 구례 들판, 멀리 지리산 능선이 한눈에 들어와요.",feats:["바위 벽 사이에 끼워 넣듯 지은 약사전(유리광전)","벼랑 아래에서 길게 세운 기둥이 받치는 법당","법당 안 바위 벽의 마애여래입상 — 불상 대신 모심","바위를 따라 이어지는 계단과 작은 전각들","발아래 휘도는 섬진강과 구례 들판, 지리산 조망"],see:["아래 계단에서 올려다본 긴 기둥 위 유리광전","법당 앞 난간에서 내려다본 섬진강 굽이","해 질 녘 바위 절벽과 지리산 능선"],plan:{"w":60,"d":50,"walls":[[-4.1,-1.6,8.2,3.2]],"notes":[[0,0,"유리광전"],[0,-10,"바위 절벽"],[-14,6,"오르는 계단"],[12,-14,"산왕전 쪽"],[0,22,"벼랑 — 섬진강 쪽(남)"]],"grid":5},sec:{"h":34,"d":20,"lift":12},eye:{"az":1.22,"el":0.0,"dist":0.95,"cy":-3,"cx":0,"cz":0},thumb:{"c":[0,0],"y":-1,"r":27,"az":1.2,"el":0.1},build(K){
// 출처: 헤럴드경제 「하늘과 맞닿은 아름다운 사찰…구례 오산 사성암」(2025.9 — 수직 절벽에 20 m 높이 기둥을 세워 벼랑에 걸친 제비집 같은 법당, 법당 가운데 마애여래입상·원효 손톱 전설, 약사유리광여래 → 유리광전, 544 연기조사 '오산사' 창건, 1939 중창, 의상·원효·도선·진각(또는 연기), 오산 531 m, 유리광전 앞 난간에서 섬진강 조망) · 한국관광공사 구석구석 「사성암」(높이 20 m 바위 사이에 박혀 있는 듯한 약사전, 바위·계단으로 이어지는 건물들, 공양각·지장전·유리광전·산왕전·나한전) · 위키트리(20 m는 암벽 높이, 명승 지정, 해발 531 m)
// 추정: 유리광전 칸수(정면 3칸 × 측면 1칸으로 둠)·칸 폭·높이, 지붕(팔작), 기둥 길이(앞 기둥 약 12 m — 자료의 '20 m'는 기둥인지 바위 벽인지 갈려 바위 벽 높이로 봄), 가새·귀틀 수, 바위 벽 모양, 계단·다른 전각 위치·크기, 섬진강까지 거리·높이(실제보다 가깝게 압축 — 약 500 m 앞·230 m 아래), 지리산 능선 위치. 모형 정면(+z)=남쪽 섬진강 쪽
    K.life.children.slice().forEach(o=>{ o.traverse(q=>{ if(q.isMesh&&[K.M.leaf1,K.M.leaf2,K.M.leaf3,K.M.trunk].includes(q.material)) q.visible=false; }); }); // 렌더러 기본 나무(원점) 숨김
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
      if(dt>0){ for(const s of [-1,1]){ const a=s*R/2; K.surf((u,v)=>{ const b=-dt*DD/2+dt*DD*u; const yt=yf(a-s*.02,b), yb=y0-thk; return P(a-s*.05,b,yb+(yt-yb)*v); },12,1,o.gmat||um); } }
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
      const tmat=(t,hex,o)=>{ const m=new TT.MeshStandardMaterial(Object.assign({color:t?0xffffff:hex,map:t||null,roughness:.95},o||{})); m.color.convertSRGBToLinear(); if(t&&o&&o.tint) m.color.setHex(o.tint).convertSRGBToLinear(); return m; };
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
    // ===== K7 한옥·도시 키트(이 build 안에서만): 재료 · 전각(hall7) · 담(wall7) · 지형(site7) · 도시 블록(blocks7) · 마을 인스턴스(village7) =====
    const C7={WD:K.col(0x7a5f47,{roughness:.88}),WDL:K.col(0x9c7d5c,{roughness:.88}),WDD:K.col(0x55432f,{roughness:.9}),WH:K.col(0xece5d4,{roughness:.97}),PAPER:K.col(0xf1ead8,{roughness:.95}),RED:K.col(0x8a3a2a,{roughness:.82}),GRN:K.col(0x2e6a5c,{roughness:.8}),BLU:K.col(0x2d5470,{roughness:.8}),YEL:K.col(0xc9a24a,{roughness:.8}),GW:K.M.giwa,RU:K.col(0x5c4b3c),RUD:K.col(0x356a60,{roughness:.85}),DR:K.col(0x2d2b28),ST:K.col(0xaaa395,{roughness:.95}),ST2:K.col(0x8c8679,{roughness:.95}),GRAN:K.col(0xc7c2b6,{roughness:.9}),MUD:K.col(0xb99f7a,{roughness:1}),TH:K.col(0xbfa36c,{roughness:1}),BRK:K.col(0x8e4a35,{roughness:.9}),CONC:K.col(0xb9b5ad,{roughness:.9}),BAS:K.col(0x4a4642,{roughness:.95}),ASP:K.col(0x55575a,{roughness:.95}),GRS:K.col(0x6f8a4e,{roughness:1})};
    const STW=E.tmat(E.wallTex('k7_wall','#6a5d4c',['#9b8f7c','#a99c86','#8b7f6c','#b3a58e','#7f7563','#c0b39a'],56,46,110),0xa59a86,{tint:0xdcd2c0});
    const ASH=E.tmat(E.wallTex('k7_ash','#8e8a82',['#c9c4b8','#bdb8ac','#d3cec2','#b4afa3'],120,160,260),0xc7c2b6,{tint:0xe6e1d6}); // 다듬은 화강석(장대석)
    const BASW=E.tmat(E.wallTex('k7_bas','#2c2a28',['#4a4642','#555049','#3f3b37','#5d5851'],50,40,90),0x4a4642,{tint:0xbdb7ad}); // 제주 현무암 돌담
    const MAS=E.tmat(E.masTex(),0xd2c6a6,{tint:0xd9cdb2});
    const tm7=(key,draw,base)=>{ const t=E.tex(key,256,draw); const m=new T.MeshStandardMaterial({map:t,roughness:.9}); if(!t) m.color.setHex(base).convertSRGBToLinear(); return m; };
    C7.DOOR=tm7('h18_door',(g,N)=>{ g.fillStyle='#e9e1cc'; g.fillRect(0,0,N,N); g.fillStyle='#5f4b37'; const lw=N/4; for(let l=0;l<4;l++){ const x0=l*lw; g.fillRect(x0,0,7,N); g.fillRect(x0+lw-7,0,7,N); for(let x=x0+14;x<x0+lw-10;x+=9) g.fillRect(x,0,2.6,N); for(const y0 of [10,N*.47,N-34]) for(let k=0;k<3;k++) g.fillRect(x0,y0+k*8,lw,2.6); g.fillRect(x0,0,lw,7); g.fillRect(x0,N-7,lw,7); } },0xcbbfa4);
    C7.PAN=tm7('h18_pan',(g,N)=>{ g.fillStyle='#6d5640'; g.fillRect(0,0,N,N); for(let x=0;x<N;x+=N/7){ g.fillStyle='rgba(0,0,0,.25)'; g.fillRect(x,0,2,N); } g.fillStyle='#3e3126'; g.fillRect(N/2-2,0,4,N); for(const y of [N*.18,N*.8]) g.fillRect(0,y,N,9); g.fillStyle='#b8a27a'; g.beginPath(); g.arc(N/2-14,N/2,5,0,7); g.arc(N/2+14,N/2,5,0,7); g.fill(); },0x6d5640);
    C7.DANT=tm7('h18_dan',(g,N)=>{ g.fillStyle='#4f8a74'; g.fillRect(0,0,N,N); g.fillStyle='#2f5f86'; g.fillRect(0,0,N,N*.16); g.fillRect(0,N*.84,N,N*.16); for(const x0 of [0,N*.62]){ const cs=['#b8432e','#f1ead7','#2f5f86','#f1ead7','#b8432e','#e0b54c']; cs.forEach((c,i)=>{ g.fillStyle=c; g.fillRect(x0+i*N*.05,N*.16,N*.035,N*.68); }); g.fillStyle='#e9c25a'; g.beginPath(); g.arc(x0+N*.33,N/2,N*.13,0,7); g.fill(); g.fillStyle='#b8432e'; g.beginPath(); g.arc(x0+N*.33,N/2,N*.06,0,7); g.fill(); } },0x4f8a74);
    // 렌더러가 build 뒤에 K.life에 더하는 기본 소품(벤치·볼라드·일반 나무, keep=0이면 사람까지) 숨김 — build 맨 끝에서 부를 것
    const tidy7=keep=>{ const L=K.life, add0=L.add; L.add=function(...a){ a.forEach(o=>{ if(keep&&o.isMesh&&!o.isInstancedMesh&&o.material===K.M.people) return; o.visible=false; }); return add0.apply(this,a); }; };
    const lay7=i=>{ K.layer(i); };
    // 질감 바닥판(UV를 크기에 맞춤) — y는 윗면
    const flat7=(x,z,w,d,y,mat,tm,ry)=>{ const g=new T.PlaneGeometry(w,d); g.rotateX(-Math.PI/2); const uv=g.attributes.uv; for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*w/(tm||4),uv.getY(i)*d/(tm||4)); const m=new T.Mesh(g,mat); m.position.set(x,y,z); if(ry) m.rotation.y=ry; m.receiveShadow=true; (K.cur||K.layer(0)).add(m); return m; };
    // 전각 한 채 — o: x,z,ry,layer,bays[],dbays[],y0(기단 높이),bm(기단 여유),H(기둥),roof('p' 팔작·'m' 맞배·'u' 우진각),rh,ov(처마),dan(단청),dapo,fill(side,i)→'door'|'win'|'wall'|'open'|'board',lift(누마루 높이),sqLow(아래 돌기둥),inner,up{…윗층},parent,yb
    const hall7=(o)=>{ const g=new T.Group(); g.position.set(o.x||0,0,o.z||0); g.rotation.y=o.ry||0; (o.parent||K.layer(o.layer===undefined?1:o.layer)).add(g); const prev=K.cur; K.cur=g;
      const bays=o.bays||[3,3,3], db=o.dbays||[2.4,2.4]; const L=bays.reduce((a,b)=>a+b,0), D=db.reduce((a,b)=>a+b,0);
      const xs=[-L/2]; bays.forEach(b=>xs.push(xs[xs.length-1]+b)); const zs=[-D/2]; db.forEach(b=>zs.push(zs[zs.length-1]+b));
      const y0=o.y0===undefined?.6:o.y0, H=o.H||3, bm=o.bm===undefined?1.1:o.bm, dan=!!o.dan, r=o.cr||.17;
      const COL=o.colMat||(dan?C7.RED:C7.WD), BEAM=o.beamMat||(dan?C7.GRN:C7.WDD);
      let yb=o.yb!==undefined?o.yb:y0;
      if(o.yb===undefined&&!o.noBase&&y0>0){ tbox(0,-.5,0,L+2*bm,y0+.5-.08,D+2*bm,o.baseMat||STW,2.4); K.b(0,y0-.08,0,L+2*bm+.06,.08,D+2*bm+.06,o.capMat||C7.ST2); }
      const cols=[]; for(let i=0;i<xs.length;i++) for(let j=0;j<zs.length;j++){ const edge=i===0||j===0||i===xs.length-1||j===zs.length-1; if(edge||o.inner) cols.push([xs[i],zs[j],edge]); }
      if(o.yb===undefined&&o.chos!==false) inst(cylG(r*1.65,.22,8,r*1.45),C7.ST,cols.map(c=>[c[0],yb,c[1]]));
      const c0=o.yb===undefined?.22:0;
      if(o.lift){ const lc=cols.map(c=>[c[0],yb+c0,c[1]]); if(o.sqLowEdge){ const ed=[],inn=[]; cols.forEach((c,i)=>(c[2]?ed:inn).push(lc[i])); inst(boxG(r*2.8,o.lift-c0,r*2.8),o.lowMat||C7.GRAN,ed); inst(cylG(r*1.45,o.lift-c0,14,r*1.45),o.lowMat||C7.GRAN,inn); } else if(o.sqLow) inst(o.lowRound?cylG(r*1.3,o.lift-c0,12,r*1.2):boxG(r*2.8,o.lift-c0,r*2.8),o.lowMat||C7.GRAN,lc); else inst(cylG(r*1.05,o.lift-c0,10,r),COL,lc);
        K.b(0,yb+o.lift,0,L+.5,.28,D+.5,C7.WDD);
        if(o.rail!==false){ const rl=[], rp=[]; const ry0=yb+o.lift+.28; for(const [sd,arr,cst,rot] of [['f',xs,D/2+.22,0],['b',xs,-D/2-.22,0],['l',zs,-L/2-.22,1],['r',zs,L/2+.22,1]]){ const len=(rot?D:L)+.44; rl.push(rot?[cst,ry0+.62,0,0,.1,.08,len]:[0,ry0+.62,cst,0,len,.08,.1]); rl.push(rot?[cst,ry0+.08,0,0,.08,.06,len]:[0,ry0+.08,cst,0,len,.06,.08]); const n=Math.round(len/.55); for(let k=0;k<=n;k++){ const t=-len/2+len*k/n; rp.push(rot?[cst,ry0,t,0,.06,.62,.06]:[t,ry0,cst,0,.06,.62,.06]); } } inst(boxG(1,1,1),o.railMat||(dan?C7.RED:C7.WDD),rl); inst(boxG(1,1,1),o.railMat||(dan?C7.RED:C7.WDD),rp); }
        yb=yb+o.lift+.28; }
      const cu=cols.filter(c=>!o.lift||c[2]||o.innerUp).map(c=>[c[0],yb+(o.lift?0:c0),c[1]]); const Hc=H-(o.lift?0:c0);
      if(o.sqUp) inst(boxG(r*2.2,Hc,r*2.2),COL,cu); else inst(cylG(r,Hc,10,r*.9),COL,cu);
      // 벽·창호(인스턴스 상자: [x,y,z,ry,sx,sy,sz])
      const fill=o.fill||((sd)=>(sd==='f'||sd==='b')?'door':'wall'); const pP=[],pF=[],pW=[],pB=[],pM=[],pD=[],pPn=[]; const yw=yb+(o.lift?0:c0), hw=Hc-.36;
      for(const [sd,arr,cst,rot] of [['f',xs,zs[zs.length-1],0],['b',xs,zs[0],0],['l',zs,xs[0],1],['r',zs,xs[xs.length-1],1]]){ for(let i=0;i<arr.length-1;i++){ const a0=arr[i]+r*.8, a1=arr[i+1]-r*.8, w=a1-a0, am=(a0+a1)/2; const t=fill(sd,i,arr.length-1); if(t==='open'||w<=.1) continue;
          const B=(a,y,ww,h,th)=>rot?[cst,y,a,0,th,h,ww]:[a,y,cst,0,ww,h,th];
          if(t==='door'){ pM.push(B(am,yw,w,.42,.16)); pD.push(B(am,yw+.42,w,hw-.42,.09)); }
          else if(t==='win'){ pW.push(B(am,yw,w,1.0,.16)); pP.push(B(am,yw+1.0,w,Math.max(.3,hw-1.5),.09)); pW.push(B(am,yw+1.0+Math.max(.3,hw-1.5),w,Math.max(.05,hw-1.0-Math.max(.3,hw-1.5)),.16)); pF.push(B(am,yw+1.0,.07,Math.max(.3,hw-1.5),.14)); }
          else if(t==='board'){ pB.push(B(am,yw,w,hw,.12)); } else if(t==='pan'){ pPn.push(B(am,yw,w,hw,.12)); }
          else { pW.push(B(am,yw,w,hw,.16)); pF.push(B(am,yw+hw*.48,w,.12,.18)); } } }
      const bx1=boxG(1,1,1); inst(bx1,C7.PAPER,pP); inst(bx1,C7.WD,pF); inst(bx1,o.wallMat||C7.WH,pW); inst(bx1,C7.WDD,pB); inst(bx1,C7.WDD,pM); inst(bx1,C7.DOOR,pD); inst(bx1,C7.PAN,pPn);
      // 창방·평방·공포
      const yt=yb+H; const bm2=[]; for(const [len,cst,rot] of [[L+.3,D/2,0],[L+.3,-D/2,0],[D+.3,-L/2,1],[D+.3,L/2,1]]) bm2.push(rot?[cst,yt-.34,0,0,.26,.34,len]:[0,yt-.34,cst,0,len,.34,.26]); inst(bx1,dan&&!o.beamMat?C7.DANT:BEAM,bm2);
      let ytop=yt; if(o.dapo||o.ik){ const bh=o.dapo?.62:.32; const pb=[]; for(const [len,cst,rot] of [[L+.5,D/2,0],[L+.5,-D/2,0],[D+.5,-L/2,1],[D+.5,L/2,1]]) pb.push(rot?[cst,yt,0,0,.36,.16,len]:[0,yt,cst,0,len,.16,.36]); inst(bx1,dan?C7.GRN:C7.WD,pb);
        const br=[]; const step=o.dapo?1.0:0; const pts=[]; if(o.dapo){ for(const [arr,cst,rot] of [[xs,D/2,0],[xs,-D/2,0],[zs,-L/2,1],[zs,L/2,1]]){ const a0=arr[0], a1=arr[arr.length-1]; const n=Math.round((a1-a0)/step); for(let k=0;k<=n;k++){ const a=a0+(a1-a0)*k/n; pts.push(rot?[cst,a,1]:[a,cst,0]); } } } else cols.filter(c=>c[2]).forEach(c=>pts.push([c[0],c[1],0]));
        pts.forEach(p=>{ br.push([p[0],yt+.16,p[1],p[2]?Math.PI/2:0,.34,bh-.16,.7]); }); inst(bx1,dan?C7.YEL:C7.WDL,br); ytop=yt+bh; }
      // 지붕
      const ov=o.ov||1.7, dt=o.dt!==undefined?o.dt:({p:.42,m:1,u:0})[o.roof||'p']; const RE=L+2*ov, RD=D+2*ov; const rh=o.rh||Math.min(RE,RD)*.36;
      let yf=null; if(o.roof!=='none') yf=roofHF(0,ytop-.25,0,RE,RD,rh,{dt,sori:o.sori===undefined?.5:o.sori,mat:o.roofMat||C7.GW,under:o.under||(dan?C7.RUD:C7.RU),thk:.32,gmat:dan?C7.GRN:C7.WD,swap:RD>RE,rmat:C7.DR,rh:.42,rw:.7,ridge:o.up?false:o.ridge});
      if(o.roof!=='none'&&dt<.99&&o.hips!==false&&!o.up&&yf){ const EE=RD>RE?RD:RE, DD=RD>RE?RE:RD, R=Math.max(0,EE-DD*(1-dt)); for(const s1 of [-1,1]) for(const s2 of [-1,1]){ const a0=s1*R/2, b0=dt>0?s2*dt*DD/2:0, a1=s1*EE/2, b1=s2*DD/2; if(RD>RE) hipLine((p,q)=>yf(q,p),0,0,b0,a0,b1,a1,12,C7.DR,.3); else hipLine(yf,0,0,a0,b0,a1,b1,12,C7.DR,.3); } }
      const out={g,ytop,yt,L,D,xs,zs,yb,rh,ye:ytop-.25};
      if(o.up){ const ub=o.up.yb!==undefined?o.up.yb:(ytop-.25+rh+.12); const u=Object.assign({},o.up,{x:0,z:0,ry:0,parent:g,yb:ub,dan:o.up.dan===undefined?dan:o.up.dan}); out.upper=hall7(u);
        // 중층: 아래 지붕과 위층 바닥 사이 판벽(치마) + 바닥판
        K.cur=g; const UL=u.bays.reduce((a,b)=>a+b,0), UD=u.dbays.reduce((a,b)=>a+b,0), y0s=ytop-.6, hs=ub-y0s; const sk=[]; for(const [len,cst,rot] of [[UL+.3,UD/2,0],[UL+.3,-UD/2,0],[UD+.3,-UL/2,1],[UD+.3,UL/2,1]]) sk.push(rot?[cst,y0s,0,0,.24,hs,len]:[0,y0s,cst,0,len,hs,.24]); inst(boxG(1,1,1),dan?C7.RED:C7.WDD,sk); K.b(0,ub-.14,0,UL+.2,.14,UD+.2,C7.WDD); K.cur=prev; }
      K.cur=prev; return out; };
    // 담: 흙/돌 담 + 기와 지붕 — x0,z0 → x1,z1, 높이 h, 재료 mat
    const wall7=(x0,z0,x1,z1,h,o)=>{ o=o||{}; const L=Math.hypot(x1-x0,z1-z0), a=Math.atan2(x1-x0,z1-z0), xm=(x0+x1)/2, zm=(z0+z1)/2, y0=o.y===undefined?-.2:o.y, th=o.th||.6; tbox(xm,y0,zm,th,h,L,o.mat||STW,2.2,a); if(o.cap!==false){ K.b(xm,y0+h,zm,th+.35,.14,L+.3,C7.RU,a); const r=new T.Mesh(boxG(th-.1,.22,L+.2),C7.GW); r.position.set(xm,y0+h+.14,zm); r.rotation.y=a; put(r); K.b(xm,y0+h+.36,zm,.24,.1,L+.2,C7.DR,a); } };
    // 담 둘레(사각) — 앞쪽 가운데 문 폭 gw 비움
    const court7=(cx,cz,w,d,h,gw,o)=>{ o=o||{}; const x0=cx-w/2,x1=cx+w/2,z0=cz-d/2,z1=cz+d/2; wall7(x0,z0,x1,z0,h,o); wall7(x0,z0,x0,z1,h,o); wall7(x1,z0,x1,z1,h,o); if(gw){ wall7(x0,z1,cx-gw/2,z1,h,o); wall7(cx+gw/2,z1,x1,z1,h,o); } else wall7(x0,z1,x1,z1,h,o); };
    // 계단(병합) — 중심 x,z, 폭 w, 앞으로 내려감(+z), 높이 hgt, 단 n, ry
    const stairs7=(x,z,w,hgt,n,ry,mat)=>{ const gs=[]; const rise=hgt/n, run=.32; for(let k=0;k<n;k++) gs.push(bx(0,0,(k+.5)*run,w,hgt-k*rise,run)); const m=merge(gs,mat||C7.ST); m.position.set(x,0,z); if(ry) m.rotation.y=ry; return m; };
    // 지형: flat=[x0,x1,z0,z1] 평탄(대지), hills=E.peaks 목록, water(x,z)→true면 물(높이 waterY), cf 색 함수(선택)
    const site7=(o)=>{ E.own(); const fl=o.flat||[-60,60,-60,60], ramp=o.ramp||90, Rr=o.R||2600;
      const dO=(x,z)=>{ const dx=Math.max(fl[0]-x,0,x-fl[1]), dz=Math.max(fl[2]-z,0,z-fl[3]); return Math.hypot(dx,dz); };
      const hf=(x,z)=>{ if(o.water&&o.water(x,z)) return (o.waterY||-.6)-1.4; const d=dO(x,z); const b=o.base?o.base(x,z):0; if(d<=0) return b-.06; let h=b+E.peaks(x,z,o.hills||[])*E.ss((d-(o.hold||10))/ramp)+(E.fbm(x*.03,z*.03,3)-.5)*(o.rough===undefined?2.2:o.rough)*E.ss(d/40); if(o.water&&o.water(x,z)) h=Math.min(h,(o.waterY||-.6)-1.4); else if(o.water) h=Math.max(h,b-.06); return h; };
      const cf=o.cf||((x,z,h,ny)=>{ const d=dO(x,z); if(d<o.near||(d<12&&!o.near)){ const n=E.fbm(x*.1,z*.1,2); return o.groundC?o.groundC(x,z,n):[.55+.05*n,.52+.04*n,.42]; } if(o.water&&o.water(x,z)) return [.46,.47,.42]; return E.mcol(x,z,h,ny,{far:o.far||600,farW:o.farW||1100,cliff:o.cliff||0}); });
      const axx=(A,ex)=>{ if(!ex) return A; const L=A.concat(ex).sort((a,b)=>a-b); return L.filter((v,i)=>i===0||v-L[i-1]>.05); }; const TR=E.terrain(0,0,0,0,axx(E.axis(Rr,o.n||150,4.2),o.xs),axx(E.axis(Rr,o.n||150,4.2),o.zs),hf,cf);
      if(o.waterY!==undefined){ const wm=new T.Mesh(new T.PlaneGeometry(Rr*2.2,Rr*2.2),E.WATER); wm.rotation.x=-Math.PI/2; wm.position.y=o.waterY; wm.receiveShadow=true; K.life.add(wm); }
      if(o.forest!==false){ const fo=o.forest||{}; E.forest(E.scatter(-(fo.R||1300),fo.R||1300,-(fo.R||1300),fo.R||1300,fo.sp||10,TR.h,(x,z,h)=>{ if(dO(x,z)<(fo.clear||30)) return false; if(o.water&&o.water(x,z)) return false; if(fo.ok&&!fo.ok(x,z,h)) return false; return h>(fo.minH===undefined?1.5:fo.minH)&&E.r()<(fo.dens||.85); },(x,z,h)=>(fo.h||9)+E.vn(x*.05,z*.05)*(fo.hv||7),(x,z,h)=>fo.kind!==undefined?fo.kind:(E.vn(x*.03+3,z*.03)<.5?1:0)),{trunks:false}); }
      return TR; };
    // 도시 블록(멀리·낮게): [x,z,w,d,h,hex] — 꼭짓점 색 한 메시
    const blocks7=(list,y0)=>{ if(!list.length) return; y0=y0||0; const n=list.length*30, P=new Float32Array(n*3), N=new Float32Array(n*3), Cc=new Float32Array(n*3); let o=0; const c=new T.Color();
      const quad=(a,b,cc,d,nx,ny,nz,k)=>{ for(const q of [a,b,cc,a,cc,d]){ P[o*3]=q[0]; P[o*3+1]=q[1]+y0; P[o*3+2]=q[2]; N[o*3]=nx; N[o*3+1]=ny; N[o*3+2]=nz; Cc[o*3]=c.r*k; Cc[o*3+1]=c.g*k; Cc[o*3+2]=c.b*k; o++; } };
      for(const [x,z,w,d,h,hex] of list){ c.set(hex).convertSRGBToLinear(); const X0=x-w/2,X1=x+w/2,Z0=z-d/2,Z1=z+d/2; quad([X0,h,Z1],[X1,h,Z1],[X1,h,Z0],[X0,h,Z0],0,1,0,1.06); quad([X0,0,Z1],[X1,0,Z1],[X1,h,Z1],[X0,h,Z1],0,0,1,.95); quad([X1,0,Z0],[X0,0,Z0],[X0,h,Z0],[X1,h,Z0],0,0,-1,.9); quad([X1,0,Z1],[X1,0,Z0],[X1,h,Z0],[X1,h,Z1],1,0,0,.86); quad([X0,0,Z0],[X0,0,Z1],[X0,h,Z1],[X0,h,Z0],-1,0,0,.86); }
      const g=new T.BufferGeometry(); g.setAttribute('position',new T.BufferAttribute(P,3)); g.setAttribute('normal',new T.BufferAttribute(N,3)); g.setAttribute('color',new T.BufferAttribute(Cc,3)); const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.9})); m.receiveShadow=true; m.castShadow=false; K.life.add(m); return m; };
    // 육축(돌 기단 문) — 폭 W·깊이 D·높이 H, 홍예 목록 [[x중심, 폭, 높이(꼭대기)]] — 정면 +z, 질감 UV를 tm m 단위로
    const yukchuk7=(x0,z0,W,D,H,arches,o)=>{ o=o||{}; const sh=new T.Shape(); sh.moveTo(-W/2,0); sh.lineTo(W/2,0); sh.lineTo(W/2,H); sh.lineTo(-W/2,H); sh.lineTo(-W/2,0);
      for(const [ax,aw,ah] of arches){ const r=aw/2, sp=ah-r; const hp=new T.Path(); hp.moveTo(ax-r,0); hp.lineTo(ax-r,sp); hp.absarc(ax,sp,r,Math.PI,0,true); hp.lineTo(ax+r,0); hp.lineTo(ax-r,0); sh.holes.push(hp); }
      const g=new T.ExtrudeGeometry(sh,{depth:D,bevelEnabled:false,curveSegments:16}); g.translate(0,0,-D/2); const uv=g.attributes.uv, pos=g.attributes.position, nrm=g.attributes.normal; const tm=o.tm||2.4;
      for(let i=0;i<uv.count;i++){ const nx=Math.abs(nrm.getX(i)), nz=Math.abs(nrm.getZ(i)); const px=pos.getX(i), py=pos.getY(i), pz=pos.getZ(i); if(nz>.5) uv.setXY(i,px/tm,py/tm); else if(nx>.5) uv.setXY(i,pz/tm,py/tm); else uv.setXY(i,px/tm,pz/tm); }
      const m=new T.Mesh(g,o.mat||ASH); m.position.set(x0,o.y||0,z0); if(o.ry) m.rotation.y=o.ry; put(m);
      // 여장(위 가장자리 낮은 담)
      if(o.parapet!==false){ const it=[]; const yy=(o.y||0)+H; for(const [cx,cz,w,d] of [[0,D/2-.3,W,.6],[0,-D/2+.3,W,.6],[W/2-.3,0,.6,D],[-W/2+.3,0,.6,D]]) it.push([x0+cx,yy,z0+cz,0,w,.9,d]); inst(boxG(1,1,1),C7.ST2,it); }
      return m; };
    // 도시 건물(창 무늬 질감) — K.life에 놓음: [x,z,w,d,h,hex,ry]
    const WINT=E.tex('k7_win',512,(g,N,rr)=>{ g.fillStyle='#e9e6df'; g.fillRect(0,0,N,N); for(let r=0;r<4;r++){ g.fillStyle='rgba(0,0,0,.05)'; g.fillRect(0,r*N/4+N/4-10,N,10); for(let c=0;c<6;c++){ const x=c*N/6+10, y=r*N/4+18; g.fillStyle=rr()<.2?'#a9b6bd':'#56626a'; g.fillRect(x,y,N/6-20,N/4-44); g.fillStyle='rgba(255,255,255,.18)'; g.fillRect(x,y,N/6-20,5); } } });
    const WM7={}; const winMat=hex=>WM7[hex]||(WM7[hex]=E.tmat(WINT,hex,{tint:hex,roughness:.85}));
    const bldg7=(list)=>{ const prev=K.cur; K.cur=K.life; for(const [x,z,w,d,h,hex,ry] of list){ tbox(x,0,z,w,h,d,winMat(hex),12,ry); K.b(x,h,z,w+.2,.5,d+.2,K.col(0x8a8780,{roughness:.9}),ry); } K.cur=prev; };
    // 도시 격자 블록 생성: 영역 밖 링(r0~r1)에 블록 — 높이 함수 hfn(x,z)
    const city7=(r0,r1,cell,hfn,ok,pal)=>{ const L=[]; let sd=19; const rr=()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; }; pal=pal||[0xb8b2a6,0xa9a49b,0xc9c2b4,0x9a958d,0xd6cfc2,0x8f9aa3,0xbfb6a4];
      for(let x=-r1;x<=r1;x+=cell) for(let z=-r1;z<=r1;z+=cell){ const d=Math.max(Math.abs(x),Math.abs(z)); if(d<r0) continue; if(ok&&!ok(x,z)) continue; const nb=1+Math.floor(rr()*3); for(let k=0;k<nb;k++){ const w=cell*(.3+rr()*.35), dd=cell*(.3+rr()*.35); const bx0=x+(rr()-.5)*(cell-w)*.8, bz0=z+(rr()-.5)*(cell-dd)*.8; L.push([bx0,bz0,w,dd,Math.max(3,hfn(bx0,bz0)*(.55+rr()*.9)),pal[Math.floor(rr()*pal.length)]]); } }
      return blocks7(L); };
    // 마을 인스턴스: 기와집·초가 단위 지붕 형상(hahoe 방식) — list [{x,z,a,w,d,k:'tile'|'th'|'thj',y,wh,rh,wall}]
    const surfG7=(fn,nu,nv)=>{ const pos=[],idx=[]; for(let j=0;j<=nv;j++) for(let i=0;i<=nu;i++){ const p=fn(i/nu,j/nv); pos.push(p[0],p[1],p[2]); } for(let j=0;j<nv;j++) for(let i=0;i<nu;i++){ const a=j*(nu+1)+i, b=a+1, c=a+nu+1, d=c+1; idx.push(a,c,b,b,c,d); } const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(pos,3)); g.setIndex(idx); g.computeVertexNormals(); return g; };
    const tileG7=(()=>{ const EE=1.8, DD=1, dt=.42, R=EE-DD*(1-dt); const g=t=>1-Math.pow(1-Math.min(1,Math.max(0,t)),1.7); const yf=(a,b)=>{ const bb=Math.abs(b)/(DD/2); const ta=Math.abs(a)>R/2?(Math.abs(a)-R/2)/(DD/2)+dt:0; return (1-g(Math.max(bb,ta)))+.12*Math.pow(Math.abs(a)/(EE/2),3)*Math.pow(bb,3); };
      const top=surfG7((u,v)=>{ const a=-EE/2+EE*u, b=-DD/2+DD*v; return [a,yf(a,b),b]; },24,10); const gs=[top]; for(const s of [-1,1]){ const sh=new T.Shape(); sh.moveTo(-dt*DD/2,1-g(dt)); sh.lineTo(0,1); sh.lineTo(dt*DD/2,1-g(dt)); const gg=new T.ShapeGeometry(sh); gg.rotateY(Math.PI/2); gg.translate(s*R/2,0,0); gs.push(gg); } const rg=new T.BoxGeometry(R+.06,.07,.05); rg.translate(0,1.0,0); gs.push(rg); return E.mergeG(gs); })();
    const thG7=(()=>{ const g=surfG7((u,v)=>{ const a=-.9+1.8*u, b=-.5+v; const q=Math.pow(Math.pow(Math.abs(a/.9),4)+Math.pow(Math.abs(b/.5),4),.25); return [a,Math.max(0,Math.pow(Math.max(0,1-q),.45))-.04,b]; },26,14); g.computeVertexNormals(); return g; })();
    const village7=(list,o)=>{ o=o||{}; const wT=[],wM=[],rT=[],rH=[],sT=[],dm=[],pp=[]; list.forEach(h=>{ const y=h.y||0; const ww=Math.max(1,h.w-1.0), dd=Math.max(1,h.d-1.2); const wh=h.wh||(h.k==='tile'?2.6:2.1), rh=h.rh||(h.k==='tile'?2.5:1.7);
        (h.k==='tile'?wT:wM).push([h.x,y+.45,h.z,h.a,ww,wh,dd]); sT.push([h.x,y,h.z,h.a,h.w-.4,.45,h.d-.6]);
        if(h.k==='tile') rT.push([h.x,y+.45+wh-.15,h.z,h.a,(h.w+1.6)/1.8,rh,h.d+1.8]); else rH.push([h.x,y+.45+wh-.2,h.z,h.a,(h.w+1.0)/1.8,rh,h.d+1.0]);
        const nx=Math.sin(h.a), nz=Math.cos(h.a); for(const u of [-.25,.15]){ const ux=Math.cos(h.a)*u*ww, uz=-Math.sin(h.a)*u*ww; (h.k==='tile'?pp:dm).push([h.x+ux+nx*(dd/2+.03),y+.6,h.z+uz+nz*(dd/2+.03),h.a,1.2,1.8,.05]); } });
      const G=o.grp||null; const mk=(geo,mat,items,cast)=>inst(geo,mat,items,cast,G,true);
      mk(boxG(1,1,1),o.wallT||C7.WH,wT,true); mk(boxG(1,1,1),o.wallM||C7.MUD,wM,true); mk(boxG(1,1,1),o.base||C7.ST,sT,true); mk(tileG7,C7.GW,rT,true); mk(thG7,o.thMat||C7.TH,rH,true); mk(boxG(1,1,1),C7.WDD,dm,false); mk(boxG(1,1,1),C7.PAPER,pp,false); };
    // 담장 인스턴스: 집 둘레 돌담 — list of [x,z,a,w,d], 앞 가운데 비움
    const yardWalls7=(list,h,mat,capMat)=>{ const wl=[],cap=[]; list.forEach(([x,z,a,W,D,y])=>{ const cs=Math.cos(a), sn=Math.sin(a); const P=(lx,lz)=>[x+lx*cs+lz*sn,z-lx*sn+lz*cs]; for(const [lx,lz,w,d] of [[0,-D/2,W,.45],[-W/2,0,.45,D],[W/2,0,.45,D],[-W*.3,D/2,W*.4,.45],[W*.3,D/2,W*.4,.45]]){ const [px,pz]=P(lx,lz); wl.push([px,(y||0)-.2,pz,a,w,h+.2,d]); if(capMat) cap.push([px,(y||0)+h,pz,a,w+.2,.2,d+.3]); } }); inst(boxG(1,1,1),mat||C7.ST,wl); if(capMat) inst(boxG(1,1,1),capMat,cap); };
    // ===== K5 추가 키트(이 build 안에서만): 풍판·하앙·나부상·휜 기둥·홍살문·담 인스턴스·육각 정자·둥근 문·탑 =====
    const INV=new T.MeshBasicMaterial({visible:false});
    const cbx=()=>new T.BoxGeometry(1,1,1);
    // 맞배 풍판(박공 양끝 널) — hall7 결과 o, 처마 ov
    const pung7=(o,ov,mat)=>{ const prev=K.cur; K.cur=o.g; const DD=o.D+2*ov, H=o.rh, ye=o.ye, w=DD/2*.8; const gs=[];
      for(const s of [-1,1]){ const sh=new T.Shape(); sh.moveTo(-w,ye-.75); sh.lineTo(w,ye-.75); for(let k=0;k<=12;k++){ const b=w-2*w*k/12, t=Math.abs(b)/(DD/2); sh.lineTo(b,ye+H*Math.pow(1-t,1.7)-.45); } sh.closePath();
        const g=new T.ExtrudeGeometry(sh,{depth:.08,bevelEnabled:false}); g.rotateY(Math.PI/2); g.translate(s*(o.L/2+ov-.45),0,0); gs.push(g); }
      merge(gs,mat||C7.WDD); K.cur=prev; };
    // 홍살문: 중심 x,z, ry, 폭 w, 높이 h
    const hong7=(x,z,ry,w,h,grp)=>{ const gs=[]; const P=(g)=>{ g.rotateY(ry||0); g.translate(x,0,z); gs.push(g); }; for(const s of [-1,1]){ const g=new T.CylinderGeometry(.16,.18,h+.4,8); g.translate(s*w/2,(h+.4)/2,0); P(g); } P(bx(0,h-.25,0,w+.6,.22,.22)); P(bx(0,h-1.55,0,w+.2,.18,.2)); const n=Math.round(w/.32); for(let k=1;k<n;k++){ P(bx(-w/2+w*k/n,h-1.55,0,.05,1.5,.05)); } const m=merge(gs,C7.RED,true,grp); return m; };
    // 담(인스턴스): segs [x0,z0,x1,z1], 높이 h, 몸 재료 mat
    const wallsI=(segs,h,mat,o)=>{ o=o||{}; const th=o.th||.6, y0=o.y===undefined?-.2:o.y; const W=[],Cp=[],Tl=[],Rg=[]; for(const [x0,z0,x1,z1,yy] of segs){ const L=Math.hypot(x1-x0,z1-z0), a=Math.atan2(x1-x0,z1-z0), xm=(x0+x1)/2, zm=(z0+z1)/2, y=yy===undefined?y0:yy; W.push([xm,y,zm,a,th,h+.2,L]); Cp.push([xm,y+h+.2,zm,a,th+.35,.12,L+.3]); Tl.push([xm,y+h+.32,zm,a,th-.1,.2,L+.2]); Rg.push([xm,y+h+.52,zm,a,.22,.1,L+.2]); }
      inst(boxG(1,1,1),mat||C7.WH,W,true,o.grp); inst(boxG(1,1,1),C7.RU,Cp,false,o.grp); inst(boxG(1,1,1),C7.GW,Tl,true,o.grp); inst(boxG(1,1,1),C7.DR,Rg,false,o.grp); };
    // 사각 둘레 담 세그먼트(앞 +z 가운데 gw 비움)
    const rectSegs=(cx,cz,w,d,gw,y)=>{ const x0=cx-w/2,x1=cx+w/2,z0=cz-d/2,z1=cz+d/2; const L=[[x0,z0,x1,z0,y],[x0,z0,x0,z1,y],[x1,z0,x1,z1,y]]; if(gw){ L.push([x0,z1,cx-gw/2,z1,y]); L.push([cx+gw/2,z1,x1,z1,y]); } else L.push([x0,z1,x1,z1,y]); return L; };
    // 육각 정자: 중심, 바닥 높이 y, 반지름 r, 기둥 h
    const hexPav=(x,y,z,r,h,o)=>{ o=o||{}; const posts=[]; for(let k=0;k<6;k++){ const a=k*Math.PI/3; posts.push([x+r*Math.cos(a),y+.5,z+r*Math.sin(a)]); } const fl=new T.CylinderGeometry(r+.35,r+.5,.5,6); fl.translate(x,y+.25,z); merge([fl],C7.GRAN,true); inst(cylG(.14,h,8,.13),o.col||C7.WD,posts,true);
      const rf=new T.ConeGeometry(r+1.25,h*.62,6,1,true); rf.translate(x,y+.5+h+h*.31-.1,z); merge([rf],C7.GW,true); const un=new T.ConeGeometry(r+1.2,h*.55,6); un.translate(x,y+.5+h+h*.27-.2,z); merge([un],C7.RU,false); const fn=new T.CylinderGeometry(.08,.2,.7,6); fn.translate(x,y+.5+h+h*.62-.1,z); merge([fn],C7.DR); };
    // 석탑 n층: 중심 x,z, 바닥 한 변 w0, 층 높이 hs, 체감 k
    const pagoda=(x,z,n,w0,hs,k,mat,y0)=>{ const gs=[]; let y=y0||0; gs.push(bx(x,y,z,w0*1.5,.7,w0*1.5)); y+=.7; gs.push(bx(x,y,z,w0*1.25,.9,w0*1.25)); y+=.9; for(let i=0;i<n;i++){ const w=w0*Math.pow(k,i); gs.push(bx(x,y,z,w*.78,hs*.62,w*.78)); y+=hs*.62; gs.push(bx(x,y,z,w*1.12,hs*.12,w*1.12)); gs.push(bx(x,y+hs*.12,z,w*.9,hs*.1,w*.9)); y+=hs*.22; } const sp=new T.CylinderGeometry(.06,.14,hs*1.6,6); sp.translate(x,y+hs*.8,z); gs.push(sp); merge(gs,mat||C7.GRAN,true); return y; };
    // ===== K6 추가 키트(이 build 안에서만): 봉분·병풍석·난간석·석인·석수·장명등·망주석·정자각·참도·원형 석탑·성벽 =====
    const SG=K.col(0xbdb6a6,{roughness:.95}), SGD=K.col(0x9e978a,{roughness:.95});
    // 봉분(반타원 돔) + 위를 덮은 풀 다발(인스턴스) — o.grass 색 팔레트, o.n 다발 수, o.th 풀 높이
    const mound=(x,y,z,r,h,mat,o)=>{ o=o||{}; const pts=[]; const n=16; for(let i=0;i<=n;i++){ const t=i/n; pts.push(new T.Vector2(Math.max(.001,r*Math.cos(t*Math.PI/2)),h*Math.pow(Math.sin(t*Math.PI/2),o.p||1))); }
      const g=new T.LatheGeometry(pts,o.seg||40); g.translate(x,y,z); const m=new T.Mesh(g,mat); put(m,true);
      if(o.n){ const it=[]; let s=17+Math.abs(Math.round(x*7+z*3))%9000; const rr=()=>{ s=(s*16807)%2147483647; return s/2147483647; }; for(let i=0;i<o.n;i++){ const a=rr()*Math.PI*2, q=Math.sqrt(rr())*.97; const t=Math.acos(Math.min(1,q)); const yy=h*Math.pow(Math.sin(t),o.p||1); const th=(o.th||.7)*(.7+rr()*.6); it.push([x+Math.cos(a)*q*r,y+yy-.08,z+Math.sin(a)*q*r,rr()*6,1+rr()*.6,th,1+rr()*.6,(rr()-.5)*.8,(rr()-.5)*.8]); }
        const cg=new T.ConeGeometry(o.cr||.22,1,5); cg.translate(0,.5,0); const gm=K.col(o.grass||0xbba872,{roughness:1,flatShading:true}); inst(cg,gm,it,false); }
      return m; };
    // 병풍석: 반지름 r, 높이 hb, 면 n — 면석(판)·우석(기둥)·만석(갓돌) / 난간석: 반지름 R2, 석주 n
    const screenRing=(x,y,z,r,hb,n)=>{ const pn=[],ps=[]; for(let i=0;i<n;i++){ const a=i/n*Math.PI*2, a2=(i+.5)/n*Math.PI*2, w=2*r*Math.sin(Math.PI/n);
        pn.push([x+Math.cos(a2)*r*Math.cos(Math.PI/n),y,z+Math.sin(a2)*r*Math.cos(Math.PI/n),Math.PI/2-a2,w,hb,.28]); ps.push([x+Math.cos(a)*r,y,z+Math.sin(a)*r,-a,.36,hb+.04,.36]); }
      inst(boxG(1,1,1),SG,pn,true); inst(boxG(1,1,1),SGD,ps,true); const cap=new T.CylinderGeometry(r+.32,r+.2,.22,n*2); cap.translate(x,y+hb+.11,z); merge([cap],SG,true); };
    const railRing=(x,y,z,R2,n,h,gapA)=>{ const po=[],ra=[],dj=[]; for(let i=0;i<n;i++){ const a=i/n*Math.PI*2; if(gapA!==undefined&&Math.abs(((a-gapA+Math.PI*3)%(Math.PI*2))-Math.PI)<.01) continue; po.push([x+Math.cos(a)*R2,y,z+Math.sin(a)*R2,-a,.3,h,.3]);
        const a2=(i+.5)/n*Math.PI*2, L=2*R2*Math.sin(Math.PI/n), rc=R2*Math.cos(Math.PI/n); ra.push([x+Math.cos(a2)*rc,y+h*.62,z+Math.sin(a2)*rc,Math.PI/2-a2,L,.16,.16]); dj.push([x+Math.cos(a2)*rc,y,z+Math.sin(a2)*rc,Math.PI/2-a2,.22,h*.62,.22]); }
      inst(boxG(1,1,1),SG,po,true); inst(boxG(1,1,1),SG,ra,true); inst(boxG(1,1,1),SGD,dj,true); };
    // 석인(문인·무인): 받침·몸·머리·관 — h 키, ry 바라보는 방향(0이면 +z를 봄) / 석수(석양·석호·석마): 몸·머리·다리
    const FIG=[]; const fig=(x,y,z,ry,h,kind)=>{ const P=g=>{ g.rotateY(ry||0); g.translate(x,y,z); FIG.push(g); }; P(bx(0,0,0,h*.42,.25,h*.36)); const b=new T.CylinderGeometry(h*.15,h*.2,h*.62,8); b.scale(1,1,.7); b.translate(0,.25+h*.31,0); P(b);
      const sh=bx(0,.25+h*.52,0,h*.36,h*.14,h*.2); P(sh); const hd=new T.SphereGeometry(h*.1,8,6); hd.scale(1,1.15,1); hd.translate(0,.25+h*.74,0); P(hd); P(kind==='mu'?bx(0,.25+h*.8,0,h*.2,h*.12,h*.2):bx(0,.25+h*.82,0,h*.16,h*.16,h*.12)); if(kind==='mu') P(bx(0,.25,h*.14,h*.05,h*.62,h*.05)); else P(bx(0,.25+h*.3,h*.12,h*.08,h*.26,h*.04)); };
    const beast=(x,y,z,ry,L,kind)=>{ const P=g=>{ g.rotateY(ry||0); g.translate(x,y,z); FIG.push(g); }; const hh=kind==='ma'?L*.75:L*.5; P(bx(0,0,0,L*.42,.18,L*1.05)); P(bx(0,.18+hh*.42,0,L*.38,hh*.36,L*.86));
      if(kind==='ma'){ for(const sx of [-1,1]) for(const sz of [-1,1]) P(bx(sx*L*.13,.18,sz*L*.32,L*.1,hh*.42,L*.1)); P(bx(0,.18+hh*.62,L*.42,L*.18,hh*.42,L*.22)); P(bx(0,.18+hh*.9,L*.55,L*.14,L*.16,L*.3)); }
      else { P(bx(0,.18,0,L*.34,hh*.42,L*.8)); const hd=bx(0,.18+hh*.5,L*.44,L*.3,hh*.42,L*.3); P(hd); if(kind==='yang'){ for(const sx of [-1,1]){ const t=new T.TorusGeometry(L*.07,L*.03,5,8); t.rotateY(Math.PI/2); t.translate(sx*L*.16,.18+hh*.75,L*.42); P(t); } } } };
    const figFlush=()=>{ if(FIG.length) merge(FIG.splice(0),SG,true); };
    // 장명등(팔각) · 망주석 · 혼유석(고석 n)
    const lantern=(x,y,z,h)=>{ const G=[]; const c=(r1,r2,hh,yy,s)=>{ const g=new T.CylinderGeometry(r1,r2,hh,s||8); g.translate(x,y+yy+hh/2,z); G.push(g); }; c(h*.2,h*.24,h*.12,0); c(h*.07,h*.08,h*.3,h*.12); c(h*.17,h*.12,h*.08,h*.42); c(h*.13,h*.13,h*.22,h*.5); c(.01,h*.24,h*.18,h*.72); c(.02,h*.06,h*.1,h*.9); merge(G,SG,true); K.b(x,y+h*.53,z,h*.16,h*.14,h*.27,K.col(0x2a2826)); };
    const mangju=(x,y,z,h)=>{ const g=new T.CylinderGeometry(h*.07,h*.08,h*.82,8); g.translate(x,y+h*.41,z); const b=bx(x,y,z,h*.26,h*.12,h*.26); const s=new T.SphereGeometry(h*.09,8,6); s.translate(x,y+h*.88,z); merge([g,b,s],SG,true); };
    const honyu=(x,y,z,w,d)=>{ const gs=[]; for(const [sx,sz] of [[-.36,-.3],[.36,-.3],[-.36,.3],[.36,.3],[0,0]]){ const c=new T.CylinderGeometry(.2,.22,.45,8); c.scale(1,1,1); c.translate(x+sx*w,y+.22,z+sz*d); gs.push(c); } gs.push(bx(x,y+.42,z,w,.35,d)); merge(gs,SG,true); };
    // 정자각(丁자): 정전 3칸×2칸 맞배 + 앞 배전 1칸×2칸 맞배(용마루가 직교) — 중심 x,z(정전), y 기단 높이, ry
    const jeongja=(x,z,yb,o)=>{ o=o||{}; const lay=o.layer||1; const G=hall7({x,z,ry:o.ry||0,layer:lay,bays:[3.1,3.4,3.1],dbays:[2.7,2.7],y0:yb,bm:.9,baseMat:ASH,H:3.1,ik:true,dan:true,roof:'m',rh:2.9,ov:1.4,inner:true,fill:(sd)=>sd==='f'?'pan':'wall'}); pung7(G,1.4,C7.RUD);
      const B=hall7({x,z:z+G.D/2+2.9,ry:o.ry||0,layer:lay,bays:[3.4],dbays:[2.9,2.9],y0:yb,bm:.9,baseMat:ASH,H:3.1,ik:true,dan:true,roof:'m',rh:2.6,ov:1.3,fill:()=>'open'}); pung7(B,1.3,C7.RUD);
      K.cur=K.layer(lay); stairs7(x+1.9,z+G.D/2+6.6,1.4,yb,Math.max(2,Math.round(yb/.25)),0,ASH); stairs7(x-G.L/2-1.4,z+.8,1.4,yb,Math.max(2,Math.round(yb/.25)),-Math.PI/2,ASH); return G; };
    // 참도: 가운데 높은 신도 + 오른쪽(+x) 낮은 어도 — z0→z1(z0>z1)
    const chamdo=(x,z0,z1,y,ry)=>{ const L=Math.abs(z0-z1), zc=(z0+z1)/2; tbox(x-.55,y,zc,1.1,.2,L,ASH,2.4,ry); tbox(x+.65,y,zc,1.1,.1,L,ASH,2.4,ry); };
    // 원형 다층석탑: 원반 지붕돌 + 둥근 몸돌, n층
    const roundPagoda=(x,z,n,r0,hs,y0,mat)=>{ const gs=[]; let y=y0||0; const c=(r1,r2,hh)=>{ const g=new T.CylinderGeometry(r1,r2,hh,20); g.translate(x,y+hh/2,z); gs.push(g); y+=hh; }; c(r0*1.5,r0*1.6,.5); c(r0*1.3,r0*1.35,.6); for(let i=0;i<n;i++){ const k=Math.pow(.9,i); c(r0*.62*k,r0*.62*k,hs*.42*k); c(r0*1.2*k,r0*1.3*k,hs*.16*k); c(r0*.95*k,r0*1.2*k,hs*.08*k); } merge(gs,mat||SG,true); return y; };
    // 성벽(지형 따라): 점 목록 [[x,z]…], 높이장 hf, 높이 h, 두께 th, 여장 높이 ph — 인스턴스(몸·여장)
    const fortWall=(pts,hf,h,th,mat,o)=>{ o=o||{}; const W=[],Pp=[]; for(let i=0;i<pts.length-1;i++){ const [x0,z0]=pts[i],[x1,z1]=pts[i+1]; const L=Math.hypot(x1-x0,z1-z0); if(L<.2) continue; const n=Math.max(1,Math.ceil(L/(o.seg||5))); for(let k=0;k<n;k++){ const xa=x0+(x1-x0)*k/n, za=z0+(z1-z0)*k/n, xb=x0+(x1-x0)*(k+1)/n, zb=z0+(z1-z0)*(k+1)/n; const xm=(xa+xb)/2, zm=(za+zb)/2, a=Math.atan2(xb-xa,zb-za), ll=L/n; const y=Math.min(hf(xa,za),hf(xb,zb),hf(xm,zm));
          W.push([xm,y-2,zm,a,th,h+2,ll+.15]); const np=Math.max(1,Math.round(ll/2.2)); for(let q=0;q<np;q++){ const t=(q+.5)/np; Pp.push([xa+(xb-xa)*t,y+h,za+(zb-za)*t,a,th*.45,o.ph||1.1,ll/np-.5]); } } }
      inst(boxG(1,1,1),mat,W,true,o.grp); inst(boxG(1,1,1),o.pmat||mat,Pp,true,o.grp); };

    // ---------- 0: 바위 절벽 · 오산 비탈 · 섬진강 · 구례 들판 · 지리산 ----------
    K.layer(0);
    const RY=-232, RZ=560; // 강 수면 높이, 강 중심 z
    const rockMass=(x,z)=>{ // 법당 뒤·양옆 바위(높이)
      const fz=-1.7+.5*Math.sin(x*1.3); let h=-999;
      if(z<fz) h=Math.max(h,Math.min(20+6*E.fbm(x*.15,z*.15,3),(fz-z)*6)-Math.max(0,Math.abs(x)-22)*.7+Math.min(0,(z+30)*.0)+ (z<-14?Math.max(-8,(z+14)*.3):0));
      const sx=Math.abs(x)-(5.0+.4*Math.sin(z*2.1)); if(sx>0&&z<3.2+1.4*E.fbm(x*.3,1,2)) h=Math.max(h,Math.min(26,(14+8*E.fbm(x*.2,z*.2,2))*E.ss(sx/1.5))-Math.max(0,z)*1.2);
      return h; };
    const slope=(x,z)=>{ const zz=Math.max(0,z+1.6); const near=E.ss((20-Math.abs(x))/11); let h=-2.6-near*(9.5*E.ss(zz/5.5))-(1-near)*Math.min(zz,6)*.9-.5*Math.max(0,zz-5)-Math.max(0,zz-90)*.12; return Math.max(h,RY-6); };
    const base=(x,z)=>{ if(Math.abs(z-RZ-40*Math.sin(x/260))<70) return RY-3; let h=slope(x,z); if(z>RZ+70) h=RY+1.5+Math.max(0,(z-RZ-200)*.02); h=Math.max(h,rockMass(x,z)); return h+.8*E.fbm(x*.4,z*.4,2)*E.ss((Math.abs(x)-6)/4); };
    const wat=(x,z)=>Math.abs(z-RZ-40*Math.sin(x/260))<70;
    const isRock=(x,z,h,ny)=>(z<5&&z>-16&&Math.abs(x)<24&&h>-14)||(ny<.5&&Math.abs(x)<40&&z<30);
    const TR=site7({flat:[0,0,0,0],R:3200,ramp:1,hold:0,rough:0,base,water:wat,waterY:RY,
      xs:(()=>{ const L=[]; for(let x=-40;x<=40;x+=.7) L.push(x); return L; })(),
      zs:(()=>{ const L=[]; for(let z=-30;z<=30;z+=.6) L.push(z); return L; })(),
      hills:[[-1400,2300,1600,600,700,1.3],[900,2500,1500,700,640,1.3],[2200,1200,700,900,300,1.3],[-1800,-600,800,900,180,1.3],[0,-700,900,500,60,1.3]],
      cf:(x,z,h,ny)=>{ const n=E.fbm(x*.2,z*.2,2); if(wat(x,z)) return [.38,.37,.32]; if(isRock(x,z,h,ny)) return [.5+.08*n,.49+.07*n,.45+.06*n]; if(z>RZ+70) return E.mcol(x,z,h,ny,{far:900,farW:1400}).map((v,i)=>v*.5+[.5,.55,.34][i]*.5); return E.mcol(x,z,h,ny,{far:900,farW:1400}); },
      forest:{R:1600,sp:9,clear:14,minH:-400,dens:.85,h:9,hv:5,ok:(x,z,h)=>!(z<10&&z>-16&&Math.abs(x)<26)&&!(z>-16&&z<90&&Math.abs(x)<16+z*.35)&&!wat(x,z)&&!(z>RZ+70&&z<RZ+700)}});
    // 바위 결(층층이 갈라진 판·덩이) — 법당 둘레 바위 면
    { K.cur=K.life; const RK=K.col(0x8f8a80,{roughness:.95}); const rk=[]; for(let k=0;k<0;k++){ const x=(E.r()-.5)*40, z=-1+E.r()*5; if(Math.abs(x)<6.5) continue; const h=TR.h(x,z); rk.push([x,h-1.2,z,E.r()*3,1.4+E.r()*1.6,1.2+E.r()*1.6,1.2+E.r()*1.2]); }
      for(let k=0;k<26;k++){ const x=(E.r()-.5)*30, z=4+E.r()*10; if(Math.abs(x)<5) continue; rk.push([x,TR.h(x,z)-.9,z,E.r()*3,1.4+E.r()*1.6,1+E.r(),1.2+E.r()]); }
      inst(new T.DodecahedronGeometry(1,0),RK,rk,true,K.life); }
    // ---------- 1: 유리광전(정면 3칸 × 측면 1칸, 팔작) + 긴 기둥 ----------
    lay7(1);
    const FL=0; // 법당 마루 윗면
    const G=hall7({x:0,z:0,layer:1,bays:[2.5,3.0,2.5],dbays:[3.0],yb:FL,y0:FL,noBase:true,H:2.9,cr:.17,ik:true,dan:true,roof:'p',rh:2.7,ov:1.5,sori:.6,fill:(sd)=>sd==='f'?'door':(sd==='b'?'open':'wall')});
    { K.cur=K.layer(1); const BW=K.col(0x6e5a44,{roughness:.9});
      // 마루판·앞 툇마루(난간) — 섬진강 쪽으로 내민 자리
      K.b(0,FL-.3,0,G.L+.3,.3,G.D+.3,C7.WDD); K.b(0,FL-.3,G.D/2+.75,G.L+1.6,.26,1.5,C7.WDD);
      const rl=[],rp=[]; const zr=G.D/2+1.45; rl.push([0,FL+.85,zr,0,G.L+1.6,.08,.08]); for(let x=-G.L/2-.8;x<=G.L/2+.8;x+=.42) rp.push([x,FL,zr,0,.06,.85,.06]); for(const s of [-1,1]){ rl.push([s*(G.L/2+.8),FL+.85,G.D/2+.75,0,.08,.08,1.5]); }
      inst(boxG(1,1,1),C7.RED,rl); inst(boxG(1,1,1),C7.RED,rp);
      // 긴 기둥: 앞줄 5(툇마루 끝 포함) · 가운데 4 — 바위 비탈에서 마루까지(길이가 제각각)
      const P=[]; G.xs.forEach(x=>P.push([x,G.D/2+1.4])); P.push([0,G.D/2+1.4]); G.xs.forEach(x=>P.push([x,G.D/2]));
      const cg=[], cho=[], br=[]; P.forEach(([x,z])=>{ const y0=TR.h(x,z)-.1; const h=FL-.3-y0; if(h<.3) return; const g=new T.CylinderGeometry(.17,.2,h,10); g.translate(x,y0+h/2,z); cg.push(g); cho.push(bx(x,y0-.25,z,.62,.45,.62)); });
      merge(cg,BW,true); merge(cho,C7.ST,true);
      // 귀틀·띠장(기둥을 묶는 가로재) — 3단
      const ylow=TR.h(0,G.D/2+1.4); for(const t of [.3,.58,.82]){ const y=ylow+(FL-.3-ylow)*t; br.push(bx(0,y,G.D/2+1.4,G.L+1.6,.24,.24)); br.push(bx(0,y,G.D/2,G.L,.24,.24)); for(const x of [G.xs[0],G.xs[3]]) br.push(bx(x,y,G.D/2+.7,.22,.22,1.4)); }
      // X 가새(앞줄)
      for(let i=0;i<G.xs.length-1;i++){ const x0=G.xs[i], x1=G.xs[i+1]; const ya=ylow+(FL-.3-ylow)*.3, yb2=ylow+(FL-.3-ylow)*.82; const L=Math.hypot(x1-x0,yb2-ya); for(const s of [-1,1]){ const g=new T.BoxGeometry(.14,L,.14); g.rotateZ(s*Math.atan2(x1-x0,yb2-ya)); g.translate((x0+x1)/2,(ya+yb2)/2,G.D/2+1.42); br.push(g); } }
      merge(br,C7.WD,true);
      // 현판
      K.b(0,FL+2.25,G.D/2+.2,1.9,.6,.08,K.col(0x221a12)); K.b(0,FL+2.33,G.D/2+.25,1.5,.4,.02,K.col(0xe2d6b0));
      // 안쪽 바위 벽(마애불 자리) — 법당 뒤를 막는 바위 면
      const rw=new T.Mesh(new T.BoxGeometry(G.L+.6,4.2,.6),K.col(0x8b867c,{roughness:.95})); rw.position.set(0,FL+1.9,-G.D/2-.15); put(rw,true);
      lay7(1); }
    // ---------- 2: 바위 위 작은 전각 · 돌계단 ----------
    lay7(2);
    { // 왼쪽 비탈 돌계단(법당으로 오름 — 위치 추정)
      K.cur=K.layer(2); const st=[]; for(let k=0;k<34;k++){ const t=k/34; const x=-7.2-t*2.4, z=1.6+t*9; const y=Math.max(TR.h(x,z),FL-.3-t*14); st.push(bx(x,y-.3,z,1.6,.32,.5)); } merge(st,C7.ST,true);
      // 위 바위 턱의 산왕전(1칸)·지장전(3칸) — 덩어리로(위치·크기 추정)
      const yS=TR.h(11,-9); hall7({x:11,z:-9,layer:2,bays:[2.6],dbays:[2.2],y0:yS+.5,yb:yS+.3,noBase:true,H:2.3,cr:.14,ik:true,dan:true,roof:'p',rh:1.8,ov:1.0});
      K.cur=K.layer(2); tbox(11,yS-2,-9,5.2,2.4,4.6,STW,2.4);
      const yJ=TR.h(-15,-8); hall7({x:-15,z:-8,layer:2,bays:[2.6,3,2.6],dbays:[2.5,2.5],y0:yJ+.6,yb:yJ+.3,noBase:true,H:2.6,cr:.16,ik:true,dan:true,roof:'p',rh:2.2,ov:1.3});
      K.cur=K.layer(2); tbox(-15,yJ-2.4,-8,10.4,2.8,7.4,STW,2.4); }
    // ---------- 배경: 구례 들판 마을 · 강 건너 숲 ----------
    { const B=[]; let s=37; const rr=()=>{ s=(s*16807)%2147483647; return s/2147483647; };
      for(let x=-900;x<=600;x+=26) for(let z=RZ+120;z<=RZ+640;z+=24){ if(rr()<.55) continue; B.push([x+(rr()-.5)*8,z+(rr()-.5)*8,12+rr()*8,10+rr()*6,4+rr()*rr()*14,[0xd8d2c6,0xc9c2b4,0xb9b4aa,0x9fa7ad][Math.floor(rr()*4)]]); }
      K.cur=K.life; blocks7(B.map(b=>{ b[4]+=0; return b; }),RY+1.5); }
    tidy7(0); K.cur=null;
  }},
};
