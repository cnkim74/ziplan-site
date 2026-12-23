const BSIG_PATCH={
 kailasa:{dims:"8세기(라슈트라쿠타 왕조, 크리슈나 1세 때 시작된 것으로 봄) · 엘로라 석굴 16번 · 현무암 언덕을 위에서부터 깎아 내려 만든 한 덩어리 사원 · 길이 약 90 m의 도랑 두 개와 약 53 m의 잇는 도랑을 파서 가운데 바위를 남김 · 마당 바닥 약 82 × 46 m · 사원 약 50 × 33 m · 높이 약 30~32 m · 덜어 낸 바위 약 25만 t(추산) · 서쪽을 향함",desc:"카일라사 사원은 인도 엘로라 석굴 16번으로, 돌을 쌓아 지은 것이 아니라 현무암 언덕 하나를 위에서부터 깎아 내려 만든 사원이에요. 라슈트라쿠타 왕조의 크리슈나 1세 때 시작된 것으로 보는 8세기 작품이고, 시바 신의 산 카일라사를 본떴어요. 언덕에 깊은 도랑을 디귿 모양으로 판 뒤 가운데 남은 바위 덩어리를 깎아 높이 30 m가 넘는 본전과 기둥 홀, 난디 사당, 돌기둥 두 개, 실물 크기 코끼리까지 만들었어요. 본전은 코끼리와 사자가 떠받치는 듯한 높은 기단 위에 서 있고, 마당을 둘러싼 바위 벽에는 여러 층의 기둥 회랑이 파여 있어요. 서쪽의 2층 입구문을 지나 들어가면 깎아 낸 벽 사이로 사원이 한꺼번에 나타나, 지금도 한 덩어리 돌로 만든 가장 큰 건축물로 꼽혀요.",feats:["언덕을 위에서 아래로 깎아 남긴 한 덩어리 사원 — 쌓은 돌이 하나도 없는 구조","코끼리·사자가 떠받치는 듯 조각한 높이 약 7 m의 기단","3층으로 줄어드는 드라비다식 비마나와 꼭대기의 팔각 돔","돌다리로 본전과 이어진 2층 난디 만다파와 양옆의 큰 돌기둥(드바자스탐바)","마당을 둘러싼 바위 벽에 파 들어간 여러 층의 기둥 회랑"],see:["구덩이 위 가장자리 길에서 내려다본 사원 전체","입구문 안쪽에서 마주친 난디 만다파와 돌기둥·코끼리","기단 아래를 따라 걸으며 보는 코끼리 띠와 라바나가 산을 흔드는 조각"],plan:{"w":60,"d":100,"walls":[[-23,-41,46,1],[-23,-41,1,87],[22,-41,1,87],[-16.5,-26,33,44],[-4.75,24.25,9.5,9.5],[-8,39,16,9]],"notes":[[0,-17,"비마나"],[0,-1,"만다파"],[0,29,"난디 만다파"],[0,43,"입구문(서)"],[-14,22,"돌기둥"],[0,-36,"뒤 회랑"],[0,56,"서쪽 → 진입"]],"grid":10},sec:{"h":32,"d":82,"steps":3},eye:{az:1.38,el:.3,dist:1.0,cy:12,cx:0,cz:-4},thumb:{c:[0,-4],y:12,r:70,az:1.25,el:.5},build(K){
    // 출처: 기네스 세계 기록 「Largest monolithic building」(카일라사 약 50 m 길이 × 33 m 폭 × 30 m 높이) · World History Encyclopedia 「Ellora Caves」(두 도랑 각 90 m + 잇는 도랑 53 m로 바위를 파서 가운데 덩어리를 남김, 높이 32 m, 크리슈나 1세(756~773), 3층 비마나·팔각 돔, 16기둥 만다파, 입구 양옆 드바자스탐바 두 개, 난디 사당, 높은 기단·큰 계단 둘, 왼쪽 고푸라) · trawell.in 「Kailasa Temple (Cave 16)」(ㄷ자 마당 바닥 82 × 46 m, 3층 기둥 회랑, 2층 입구문, 비마나 약 28.5 m, 난디 만다파 2층·아래층은 막힘, 코끼리·사자 기단, 난디 만다파~현관 돌다리, 무너진 공중 다리, 따로 선 사당 5, 바위 약 25만 t 제거)
    // 추정: 구덩이 안쪽 46 × 82 m를 남북 x·동서 z로 둠(+z = 서쪽 입구), 구덩이 깊이(뒤 약 33 m → 앞 약 15 m)와 언덕 경사, 앞 바위 가림벽 높이(약 13 m), 입구문 크기(폭 약 16 · 깊이 9 · 높이 약 12 m), 기단 높이(약 7.5 m), 만다파·비마나 각 부분 크기와 단 수, 난디 만다파 크기(약 9 m 정사각·높이 약 14 m), 드바자스탐바 높이(약 15 m)·위치, 코끼리 위치·크기, 둘레 회랑 높이·층 구분, 따로 선 사당 위치, 바위 색(현무암 회갈색)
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

    const BS=K.col(0x6a5c50,{roughness:.96}), BSD=K.col(0x4a4038,{roughness:.96}), DK=K.col(0x1d1916,{roughness:.95}), BSL=K.col(0x7a6c5e,{roughness:.95});
    // 깎은 바위 질감(4 m 한 장): 가로 띠 몰딩 + 벽감 칸 + 끌 자국
    const CARV=E.tmat(E.tex('kail_cv',256,(g,N,rr)=>{ g.fillStyle='#6b5d51'; g.fillRect(0,0,N,N); for(let i=0;i<2600;i++){ g.fillStyle=rr()<.5?'rgba(40,30,22,.18)':'rgba(190,170,150,.12)'; g.fillRect(rr()*N,rr()*N,1+rr()*3,1+rr()*2); }
      for(const y of [0,N*.1,N*.86]){ g.fillStyle='#5e5247'; g.fillRect(0,y,N,N*.04); g.fillStyle='#9a8a78'; g.fillRect(0,y+N*.04,N,N*.03); }
      for(let x=N*.06;x<N;x+=N/4){ g.fillStyle='#3a312a'; g.fillRect(x,N*.22,N*.13,N*.55); g.fillStyle='#6b5d50'; g.fillRect(x+N*.03,N*.3,N*.07,N*.4); g.fillStyle='#8c7c6b'; g.fillRect(x-N*.03,N*.18,N*.19,N*.035); } }),0x6b5d51);
    const ROCK=E.tmat(E.tex('kail_rk',256,(g,N,rr)=>{ g.fillStyle='#7a6b5d'; g.fillRect(0,0,N,N); let y=0; while(y<N){ const h=8+rr()*26; g.fillStyle=['#6f6154','#857565','#66594c','#8d7d6c'][Math.floor(rr()*4)]; g.fillRect(0,y,N,h); g.fillStyle='rgba(30,22,16,.35)'; g.fillRect(0,y+h-1.5,N,1.5); y+=h; } for(let i=0;i<900;i++){ g.fillStyle='rgba(25,18,12,.22)'; g.fillRect(rr()*N,rr()*N,1,4+rr()*10); } }),0x7a6b5d);
    // ---------- 0: 언덕(데칸 고원 현무암)·구덩이 벽 ----------
    K.layer(0); E.own();
    const PX=23, PZ0=-41, PZ1=41, FZ=46;          // 구덩이 안쪽 경계
    const rim=z=>z<PZ0?31+(PZ0-z)*.03:z<PZ1+5?31-16*E.ss((z-PZ0)/(PZ1+5-PZ0)):15*(1-E.ss((z-PZ1-5)/90));
    const hf=(x,z)=>{ let h=rim(z)+(E.fbm(x*.012,z*.012,3)-.5)*4; if(z>PZ1) h*=E.ss((Math.abs(x)-PX-1)/34); h+= (E.fbm(x*.004+3,z*.004,2)-.5)*14*E.ss((Math.hypot(x,z)-160)/200); return Math.max(0,h); };
    { const ax=(R,n,c,ex)=>{ const L=E.axis(R,n,3.2,c).concat(ex); L.sort((a,b)=>a-b); return L.filter((v,i)=>i===0||v-L[i-1]>.05); };
      E.terrain(0,0,0,0,ax(1800,110,0,[-PX,PX]),ax(1800,120,0,[PZ0,FZ]),hf,(x,z,h,ny)=>{ const n=E.vn(x*.03,z*.03); const rk=E.ss((.8-ny)/.2); const c=n<.5?[.36,.34,.24]:[.42,.39,.27]; return c.map((v,i)=>v*(1-rk)+[.36,.31,.26][i]*rk); },[-PX,PX,PZ0,FZ]); }
    // 구덩이 벽(언덕 높이까지 수직으로 깎인 면) — 양옆·뒤
    const wall=(x0,z0,x1,z1)=>{ const L=Math.hypot(x1-x0,z1-z0); K.surf((u,v)=>{ const x=x0+(x1-x0)*u, z=z0+(z1-z0)*u; const y=hf(x,z)*v-.02; return [x,y,z,u*L/6,y/6]; },Math.max(8,Math.round(L/3)),6,ROCK); };
    wall(-PX,PZ0,-PX,FZ); wall(PX,FZ,PX,PZ0); wall(PX,PZ0,-PX,PZ0);
    // 마당 바닥(바위 바닥)
    K.b(0,-.06,(PZ0+FZ)/2,PX*2,.08,FZ-PZ0,K.col(0x8a7a68,{roughness:1}));
    // 앞(서쪽) 바위 가림벽 + 2층 입구문
    { const gz=43.5, H=13; const ws=[]; ws.push(bx(-PX+ (PX-8)/2-0,0,gz,PX-8,H,5)); ws.push(bx(PX-(PX-8)/2,0,gz,PX-8,H,5)); merge(ws,ROCK);
      K.cur=K.layer(1); tbox(0,0,gz,16,12,9,CARV,4); K.b(0,0,gz,4,5.2,9.2,DK); K.b(0,12,gz,17,.7,9.6,BSD); for(const s of [-1,1]) K.b(s*5.5,12.7,gz,4,2.6,8,BS); K.b(0,12.7,gz,6,3.6,7,BS); { const bv=new T.CylinderGeometry(1.8,1.8,7,10,1,false,0,Math.PI); bv.rotateZ(Math.PI/2); bv.translate(0,16.3,gz); merge([bv],BS); }
      const pil=[]; for(const s of [-1,1]) for(const x of [3,6.6]) pil.push([s*x,0,gz+4.7]); inst(boxG(1.1,11,.6),BSD,pil); }
    // ---------- 둘레 회랑(구덩이 벽을 파 들어간 2~3층 기둥 회랑) ----------
    K.layer(1);
    { const dk=[], cl=[], sl=[]; const run=(x0,z0,x1,z1,nx,nz,lv)=>{ const L=Math.hypot(x1-x0,z1-z0), n=Math.round(L/2.6); const ux=(x1-x0)/L, uz=(z1-z0)/L; for(let k=0;k<lv;k++){ const y=k*5.6; const cx=(x0+x1)/2, cz=(z0+z1)/2; dk.push(bx(cx+nx*.06,y+.5,cz+nz*.06,Math.abs(ux)*L+Math.abs(nx)*.1,4.3,Math.abs(uz)*L+Math.abs(nz)*.1)); sl.push(bx(cx+nx*.5,y+3.5,cz+nz*.5,Math.abs(ux)*L+Math.abs(nx)*1.0,1.0,Math.abs(uz)*L+Math.abs(nz)*1.0)); sl.push(bx(cx+nx*.5,y+4.8,cz+nz*.5,Math.abs(ux)*L+Math.abs(nx)*1,.8,Math.abs(uz)*L+Math.abs(nz)*1)); for(let i=0;i<=n;i++){ const t=i/n*L; cl.push([x0+ux*t+nx*.55,y+.5,z0+uz*t+nz*.55]); } } };
      run(-PX,-38,-PX,22,1,0,3); run(PX,-38,PX,22,-1,0,3); run(-19,PZ0,19,PZ0,0,1,3);
      merge(dk,DK); merge(sl,BSD); inst(boxG(1.3,3.0,1.3),BS,cl); }
    // ---------- 본전: 기단(코끼리·사자 띠) · 만다파 · 비마나 ----------
    const PL=7.5;
    K.layer(2);
    // 기단: 현관·만다파 쪽(앞) + 비마나·뒤 테라스, 가장자리 몰딩
    tbox(0,0,-4,33,PL,44,CARV,4); K.b(0,PL-.6,-4,34,.6,45,BSD); K.b(0,0,-4,33.8,1,44.8,BSD);
    tbox(0,0,20,12,PL,8,CARV,4); K.b(0,PL-.6,20,12.8,.6,8.8,BSD);
    // 코끼리 띠: 기단을 떠받치는 코끼리 앞모습(머리·코·앞다리) 인스턴스
    { const it=[]; const add=(x,z,ry)=>it.push([x,1,z,ry,1,1,1]);
      for(let x=-14.5;x<=14.6;x+=2.9){ add(x,18.3,0); add(x,-26.3,Math.PI); } for(let z=-23;z<=16;z+=2.9){ add(16.8,z,Math.PI/2); add(-16.8,z,-Math.PI/2); }
      const eg=E.mergeG([bx(0,1.2,-.3,2.1,1.9,1.4),bx(0,2.4,.25,1.5,1.4,1.0),bx(0,.6,.55,.45,2.3,.4),bx(-.65,0,.45,.5,1.3,.5),bx(.65,0,.45,.5,1.3,.5),bx(-.85,2.3,.3,.45,1.1,.25),bx(.85,2.3,.3,.45,1.1,.25)]);
      inst(eg,BSL,it); }
    // 앞 현관(서쪽) + 계단 둘(양옆)
    for(const s of [-1,1]){ const g=[]; for(let k=0;k<14;k++) g.push(bx(s*(17.6+ (14-k)*.45),0,8,.5,(k+1)*PL/14,5)); merge(g,BS); }
    // 만다파(16기둥 평지붕 홀): 몸 + 기둥 낭하 + 평지붕 두 단 + 지붕 위 작은 사자상 자리
    tbox(0,PL,-1,20,7.2,22,CARV,4); { const cl=[]; for(const x of [-10.6,10.6]) for(let z=-10;z<=8;z+=3.6) cl.push([x,PL,z-1]); for(let x=-7;x<=7;x+=3.5) cl.push([x,PL,10.6-1]); inst(boxG(1,7.2,1),BS,cl); }
    K.b(0,PL+7.2,-1,23,.9,24.4,BSD); tbox(0,PL+8.1,-1,20.5,1.4,22,CARV,4); K.b(0,PL+9.5,-1,21.4,.5,23,BSD); K.b(0,PL+10,-1,11,.9,11,BS); K.b(0,PL+10.9,-1,7,.5,7,BSD); { const ln=[]; for(const sx of [-1,1]) for(const sz of [-1,1]) ln.push(bx(sx*9.4,PL+10,-1+sz*10.2,1.2,1.6,2.0)); merge(ln,BSL); }
    // 옆 현관(남·북, 공중 다리가 이어지던 자리)
    for(const s of [-1,1]){ tbox(s*13.2,PL,-2,5,6,8,CARV,4); K.b(s*13.2,PL+6,-2,5.8,.6,8.8,BSD); }
    // 앞 현관(난디 만다파 다리와 이어짐)
    tbox(0,PL,12.5,9,6,5,CARV,4); K.b(0,PL+6,12.5,9.8,.6,5.8,BSD);
    // 돌다리: 난디 만다파(아래층 막힘) ~ 현관
    K.b(0,PL-.8,20.5,3.4,.8,12,BS); K.b(0,0,20.5,2.6,PL-.8,6,BSD);
    // 비마나(3층 드라비다 탑 + 팔각 돔) — 안 성소 위
    { const cz=-17, y0=PL; tbox(0,y0,cz,16,8,16,CARV,4); K.b(0,y0+8,cz,17.4,.8,17.4,BSD);
      let y=y0+8.8, w=14.4; const kut=[], sal=[];
      for(let t=0;t<3;t++){ const h=3.4-t*.3; tbox(0,y,cz,w,h,w,CARV,4); K.b(0,y+h,cz,w+.9,.6,w+.9,BSD);
        const kw=2.2-t*.3; for(const sx of [-1,1]) for(const sz of [-1,1]) kut.push([sx*(w/2-kw/2+.2),y+h+.6,cz+sz*(w/2-kw/2+.2),0,kw,kw,kw]); const nn=3; for(let q=1;q<nn;q++){ const o=-w/2+kw/2+(w-kw)*q/nn; if(Math.abs(o)<w*.2) continue; for(const s2 of [-1,1]){ kut.push([o,y+h+.6,cz+s2*(w/2-kw/2+.2),0,kw*.8,kw,kw*.8]); kut.push([s2*(w/2-kw/2+.2),y+h+.6,cz+o,0,kw*.8,kw,kw*.8]); } }
        for(const s of [-1,1]){ sal.push([0,y+h+.6,cz+s*(w/2-.6),0,w*.32,1.5-t*.2,1.1]); sal.push([s*(w/2-.6),y+h+.6,cz,Math.PI/2,w*.32,1.5-t*.2,1.1]); }
        y+=h+.6; w-=3.2; }
      { const kg=E.mergeG([bx(0,0,0,1,.55,1),(()=>{ const p=new T.ConeGeometry(.62,.55,4); p.rotateY(Math.PI/4); p.translate(0,.82,0); return p; })(),bx(0,1.1,0,.18,.22,.18)]); inst(kg,BS,kut.map(k=>[k[0],k[1],k[2],0,k[4],k[5],k[6]])); } { const sg=new T.CylinderGeometry(.5,.5,1,10,1,false,0,Math.PI); sg.rotateZ(Math.PI/2); sg.translate(0,0,0); const g2=E.mergeG([bx(0,0,0,1,.5,1),(()=>{ const q=sg.clone(); q.scale(1,1,1); q.translate(0,.5,0); return q; })()]); inst(g2,BS,sal); }
      // 목(그리바)·팔각 돔(시카라)·꼭대기
      const og=new T.CylinderGeometry(2.6,2.8,2.2,8); og.translate(0,y+1.1,cz); merge([og],BS);
      const dm=new T.SphereGeometry(3.6,8,6,Math.PI/8,Math.PI*2,0,Math.PI/2); dm.scale(1,1.1,1); dm.translate(0,y+2.2,cz); merge([dm],K.col(0x62554a,{roughness:.95,flatShading:true}));
      const ft=new T.CylinderGeometry(.35,.7,1.6,8); ft.translate(0,y+2.2+3.8+.8,cz); merge([ft],BSD);
      // 비마나 둘레 따로 선 작은 사당 5(뒤 테라스 모서리·옆)
      const sh=[]; for(const [x,z] of [[-13.5,-23],[13.5,-23],[-13.5,-11],[13.5,-11],[0,-24.5]]){ sh.push(bx(x,PL,z,3.4,4.4,3.4)); sh.push(bx(x,PL+4.4,z,4,.5,4)); const p=new T.ConeGeometry(2.1,3,4); p.rotateY(Math.PI/4); p.translate(x,PL+4.9+1.5,z); sh.push(p); } merge(sh,BS); }
    // ---------- 난디 만다파(2층, 아래층 막힘) · 드바자스탐바 둘 · 코끼리 둘 ----------
    K.layer(3);
    { const nz=29; tbox(0,0,nz,9.5,PL,9.5,CARV,4); K.b(0,PL,nz,10.4,.6,10.4,BSD); tbox(0,PL+.6,nz,8.4,5,8.4,CARV,4); K.b(0,PL+.6,nz+4.3,3,3.2,.3,DK); K.b(0,PL+5.6,nz,9.8,.8,9.8,BSD); K.b(0,PL+6.4,nz,8,1.0,8,BS); K.b(0,PL+7.4,nz,8.6,.4,8.6,BSD);
      // 드바자스탐바(사각 돌기둥, 몰딩 띠·꼭대기 대)
      const dc=[]; for(const s of [-1,1]){ const x=s*12; dc.push(bx(x,0,nz-1,2.6,1.6,2.6)); dc.push(bx(x,1.6,nz-1,1.7,13.2,1.7)); for(const y of [4,7.5,11]) dc.push(bx(x,y,nz-1,2.0,.5,2.0)); dc.push(bx(x,14.8,nz-1,2.4,.6,2.4)); dc.push(bx(x,15.4,nz-1,1.3,1.1,1.3)); } merge(dc,BS);
      // 실물 크기 코끼리(마당 양쪽, 앞을 봄)
      const el=[]; for(const s of [-1,1]){ const x=s*12.5, z=nz+8; el.push(bx(x,1.6,z,2.4,2.4,4.2)); for(const dx of [-.7,.7]) for(const dz of [-1.4,1.4]) el.push(bx(x+dx,0,z+dz,.8,1.8,.8)); el.push(bx(x,2.7,z+2.5,1.8,1.8,1.3)); el.push(bx(x,.8,z+3.1,.5,2.4,.5)); for(const dx of [-1.15,1.15]) el.push(bx(x+dx,2.7,z+2.3,.3,1.4,1.0)); } merge(el,BSL); }
    // 마당 사람(크기 비교)
    { const pp=[]; const sp=[[-6,33],[5,36],[8,30],[-10,24],[17,-6],[-18,4],[15,26],[-3,40],[2,41.5]]; sp.forEach(([x,z],i)=>pp.push([x,0,z,i,1,1,1])); inst(E.mergeG([bx(0,0,0,.42,1.1,.3),bx(0,1.1,0,.5,.55,.32),bx(0,1.65,0,.22,.24,.22)]),K.col(0x3d4a6a,{roughness:.9}),pp); }
    // ---------- 배경: 마른 관목·나무(언덕 위, 카메라 쪽 비움) ----------
    E.forest(E.scatter(-900,900,-900,900,14,hf,(x,z,h)=>{ if(Math.abs(x)<60&&z>-70&&z<160) return false; const a=Math.atan2(z,x); if(Math.hypot(x,z)<320&&a>.3&&a<2.1) return false; return E.r()<.32; },()=>4+E.r()*4,()=>E.r()<.8?0:2),{pal:[['#6e7a45','#7c8550','#5f6b3c','#8a8a55']]});
    tidy(1);

  }},
 siosepol:{dims:"1599~1602년 · 사파비 왕조 샤 아바스 1세 때, 총사령관 알라베르디 칸이 공사를 감독 · 길이 297.76 m · 폭 14.75 m · 33칸(가장 긴 칸 약 5.6 m) · 아치가 두 줄로 겹친 2층 볼트 다리 · 돌과 벽돌 · 자얀데강(가뭄 때 상류에서 물을 막아 강바닥이 드러나는 때가 많음)",desc:"시오세폴은 이란 이스파한의 자얀데강을 가로지르는 돌·벽돌 다리로, 이름은 '서른셋 다리'라는 뜻이에요. 사파비 왕조의 샤 아바스 1세 때인 1599년부터 1602년까지, 총사령관 알라베르디 칸이 공사를 감독해 지어 그의 이름으로도 불려요. 길이 약 298 m, 폭 약 15 m의 다리가 33칸의 아치 위로 곧게 이어지고, 아래 아치 줄 위에 또 한 줄의 뾰족 아치 회랑이 겹쳐 있어요. 사람들은 위층 아치 회랑 안을 걸으며 강을 내려다보고, 밤에는 불 밝힌 아치가 물에 비쳐 이스파한의 대표 풍경이 돼요. 다만 가뭄 때 상류에서 물을 막는 일이 잦아 강바닥이 마른 채 드러나는 날이 많아요.",feats:["33칸의 뾰족 아치가 길이 약 298 m로 곧게 이어지는 다리","아래 아치 줄 위에 한 줄 더 겹친 2층 아치 회랑","위층 아케이드 벽 안을 지나는 걷는 회랑과 가운데 넓은 길","따뜻한 노란빛 벽돌과 돌로 쌓은 사파비 시대 구조","물이 흐를 때와 마른 강바닥이 드러날 때 모습이 크게 달라지는 자얀데강"],see:["강둑 공원에서 비스듬히 본 33개 아치의 긴 줄","위층 회랑 아치 사이로 내다보는 강과 이스파한 시가","해 진 뒤 불 밝힌 아치와 강물에 비친 그림자"],plan:{"w":320,"d":40,"walls":[[-148.9,-7.4,297.8,2.6],[-148.9,4.8,297.8,2.6]],"notes":[[0,0,"가운데 길"],[0,-12,"위층 회랑(양쪽)"],[-110,16,"자얀데강 ↕"],[150,0,"동"]],"grid":20},sec:{"h":13.6,"d":14.75,"steps":2},eye:{az:1.3,el:.05,dist:.42,cy:6,cx:-30,cz:0},thumb:{c:[-30,0],y:7,r:100,az:.95,el:.07},build(K){
    // 출처: 위키백과 영문 「Si-o-se-pol」(길이 297.76 m, 폭 14.75 m, 33칸, 가장 긴 칸 약 5.60 m, 두 줄로 겹친 아치의 2층 볼트 다리, 돌·벽돌, 1599~1602, 샤 아바스 1세 때 알라베르디 칸 감독, 가뭄 때(2000~02·2013) 상류에서 물을 막아 강이 마름) · Structurae 「Allahverdi Khan Bridge」(같은 제원)
    // 추정: 다리를 동서(x)로, 자얀데강 흐름을 남북(z)으로 둠(+z = 하류 쪽 정면) · 아랫단 높이(바닥에서 통로 바닥까지 약 8 m)·위층 아케이드 벽 높이(약 5.5 m)·벽 두께(약 2.4 m)·가운데 통로 폭, 칸 너비(297.76 ÷ 33 ≈ 9 m — 아치 5.6 m + 교각 약 3.4 m), 아치 꼭대기 높이, 교각의 작은 아치 벽감, 강바닥 모래·얕은 물길, 양쪽 강둑 공원·시가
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

    const BR=K.col(0xc59a5e,{roughness:.93}), BRD=K.col(0xa88552,{roughness:.93}), DK=K.col(0x2a2018,{roughness:.95}), PAV=K.col(0xb89a6e,{roughness:.96});
    const BTX=E.tex('sio_br',256,(g,N,rr)=>{ g.fillStyle='#b8905a'; g.fillRect(0,0,N,N); const rows=16, rh=N/rows; for(let r=0;r<rows;r++){ const off=(r%2)*N/16; for(let x=-N/8+off;x<N;x+=N/8){ const t=rr(); g.fillStyle=t<.3?'#b8915c':t<.6?'#cfab74':t<.85?'#c09a63':'#d8b880'; g.fillRect(x+1.5,r*rh+1.5,N/8-3,rh-3); } } for(let i=0;i<1500;i++){ g.fillStyle='rgba(60,40,20,.12)'; g.fillRect(rr()*N,rr()*N,2,2); } });
    const BRT=(()=>{ if(!BTX) return BR; const t=BTX.clone(); t.needsUpdate=true; t.repeat.set(.5,.5); const m=new T.MeshStandardMaterial({map:t,roughness:.93}); return m; })();
    // ---------- 0: 강바닥·강둑·물·공원 ----------
    K.layer(0); E.own();
    const L=297.76, HB=8, X0=-L/2;
    const bank=x=>E.ss((Math.abs(x)-L/2+6)/26)*HB;
    const hf=(x,z)=>{ let h=bank(x)+(E.fbm(x*.01,z*.01,3)-.5)*.8*E.ss((Math.abs(x)-L/2)/30); if(Math.abs(x)<L/2-4) h=Math.min(h,(E.fbm(x*.03,z*.03,2)-.5)*.6); return h; };
    E.terrain(0,0,0,0,E.axis(2000,150,3.4,0),E.axis(2000,120,3.4,0),hf,(x,z,h,ny)=>{ if(Math.abs(x)<L/2-2){ const n=E.fbm(x*.02,z*.02,3), m=E.vn(x*.004+7,z*.004); const c=[.47+.1*n,.42+.08*n,.32+.06*n]; const wet=E.ss((.55-m)/.2); return c.map((v,i)=>v*(1-.25*wet)+[0,.02,.03][i]*wet); } const n=E.vn(x*.02,z*.02); return n<.5?[.33,.41,.24]:[.38,.45,.27]; });
    // 얕은 물길(물이 마른 때가 많아 강바닥 가운데 일부만)
    { const w=[]; const WM=E.WATER.clone(); WM.color.setHex(0x55695f).convertSRGBToLinear(); WM.opacity=.9; for(const [x0,wd,amp,ph] of [[-30,46,30,0],[60,12,14,1.7]]){ const N=60, Z=1400; const P=[]; for(let i=0;i<=N;i++){ const z=-Z/2+Z*i/N, x=x0+Math.sin(z*.006+ph)*amp+Math.sin(z*.017+ph)*amp*.3, w=wd*(.75+.5*E.vn(z*.01+ph,3)); P.push([x,z,w]); } K.life.add((()=>{ const g=new T.BufferGeometry(); const pos=[]; for(let i=0;i<N;i++){ const [a,za,wa]=P[i],[b,zb,wb]=P[i+1]; pos.push(a-wa/2,.15,za, a+wa/2,.15,za, b-wb/2,.15,zb, a+wa/2,.15,za, b+wb/2,.15,zb, b-wb/2,.15,zb); } g.setAttribute('position',new T.Float32BufferAttribute(pos,3)); g.computeVertexNormals(); const m=new T.Mesh(g,WM); m.material.side=T.DoubleSide; return m; })()); } }
    // ---------- 1: 다리 아랫단(33 아치 볼트) ----------
    K.layer(1);
    const NB=33, BAY=L/NB, SP=5.6, W=14.75;
    // 뾰족 아치(두 중심 원호, 반지름 = 반폭×rf) — ya는 쓰지 않음(rf로 꼭대기 높이가 정해짐)
    const arch=(p,x0,x1,y0,ys,ya,rf)=>{ rf=rf||1.35; const hw=(x1-x0)/2, r=hw*rf, ca=(hw-r)/r, pa=Math.acos(ca); p.moveTo(x0,y0); p.lineTo(x0,ys); const n=9; for(let i=1;i<=n;i++){ const f=Math.PI+(pa-Math.PI)*i/n; p.lineTo(x0+r+r*Math.cos(f), ys+r*Math.sin(f)); } for(let i=n-1;i>=0;i--){ const f=Math.PI+(pa-Math.PI)*i/n; p.lineTo(x1-r-r*Math.cos(f), ys+r*Math.sin(f)); } p.lineTo(x1,ys); p.lineTo(x1,y0); p.lineTo(x0,y0); };
    const ext=(sh,d,z0)=>{ const g=new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false,steps:1}); g.translate(0,0,z0); return g; };
    { const sh=new T.Shape(); sh.moveTo(X0,-1.5); sh.lineTo(-X0,-1.5); sh.lineTo(-X0,HB); sh.lineTo(X0,HB); sh.lineTo(X0,-1.5);
      for(let i=0;i<NB;i++){ const cx=X0+BAY*(i+.5); const p=new T.Path(); arch(p,cx-SP/2,cx+SP/2,0,2.6,5.6); sh.holes.push(p); }
      merge([ext(sh,W,-W/2)],BRT); }
    // 교각 몸 벽감(작은 뾰족 아치 자리, 양쪽 면) · 아치 테 띠
    { const nk=[], rim=[]; for(let i=1;i<NB;i++){ const x=X0+BAY*i; for(const s of [-1,1]){ { const p=new T.Shape(); arch(p,x-.65,x+.65,3.2,4.4,0,1.3); const g=new T.ShapeGeometry(p); if(s<0) g.rotateY(Math.PI); g.translate(0,0,s*(W/2+.03)); nk.push(g); } } }
      for(const s of [-1,1]) rim.push(bx(0,HB-.5,s*(W/2+.12),L,.5,.25)); merge(nk,DK); merge(rim,BRD); }
    // ---------- 2: 위층 — 양쪽 아케이드 벽(통로 회랑) + 가운데 길 ----------
    K.layer(2);
    { const HU=5.6, TW=2.6;
      const sh=new T.Shape(); sh.moveTo(X0,HB); sh.lineTo(-X0,HB); sh.lineTo(-X0,HB+HU); sh.lineTo(X0,HB+HU); sh.lineTo(X0,HB);
      for(let i=0;i<NB;i++){ const cx=X0+BAY*(i+.5); const p=new T.Path(); arch(p,cx-2.7,cx+2.7,HB+.4,HB+2.6,HB+4.4); sh.holes.push(p); }
      for(let i=1;i<NB;i++){ const cx=X0+BAY*i; const p=new T.Path(); arch(p,cx-.75,cx+.75,HB+.4,HB+1.9,HB+2.9); sh.holes.push(p); }
      merge([ext(sh,TW,W/2-TW),ext(sh,TW,-W/2)],BRT);
      // 회랑 바닥·지붕 판(벽 안쪽 회랑을 덮는 돌판) · 위 테두리
      const sl=[]; for(const s of [-1,1]){ sl.push(bx(0,HB+HU,s*(W/2-TW/2),L+.4,.35,TW+.3)); } merge(sl,BRD);
      // 가운데 길 포장(아케이드 벽 사이)
      K.b(0,HB,0,L,.12,W-2*TW-.02,PAV);
      // 양 끝 계단·둑 이음
      for(const s of [-1,1]){ tbox(s*(L/2+6),0,0,12,HB,W+4,BRT,2); K.b(s*(L/2+6),HB,0,12,.12,W+4,PAV); } }
    // 사람(크기 비교)
    { const pp=[]; for(let i=0;i<26;i++){ const x=-140+E.r()*280, z=(E.r()-.5)*6; pp.push([x,HB+.1,z,E.r()*6,1,1,1]); } for(let i=0;i<10;i++) pp.push([-120+E.r()*240,.1,(E.r()<.5?-1:1)*(10+E.r()*14),0,1,1,1]); inst(E.mergeG([bx(0,0,0,.42,1.1,.3),bx(0,1.1,0,.5,.55,.32),bx(0,1.65,0,.22,.24,.22)]),K.col(0x3d4a6a,{roughness:.9}),pp); }
    // ---------- 배경: 강둑 공원 나무(플라타너스)·시가 ----------
    { const ok=(x,z,h)=>{ if(Math.abs(x)<L/2+8) return false; if(Math.abs(z)<14&&Math.abs(x)<L/2+30) return false; const a=Math.atan2(z,x); if(z>0&&Math.hypot(x,z)<380&&a>.5&&a<2.6&&Math.abs(x)<L/2+60) return false; return E.r()<.7; };
      E.forest(E.scatter(-1100,1100,-900,900,13,hf,(x,z,h)=>Math.abs(x)<L/2+160&&ok(x,z,h),()=>10+E.r()*7,()=>0),{});
      const cty=[]; for(let i=0;i<1400;i++){ const x=(E.r()<.5?-1:1)*(L/2+170+E.r()*900), z=-900+E.r()*1800; const w=8+E.r()*16, d=8+E.r()*16, h=4+E.r()*12; cty.push([x,HB-.2,z,E.r()<.5?0:Math.PI/2,w,h,d]); }
      const cm=new T.MeshStandardMaterial({color:0xffffff,roughness:.9}); const im=inst(boxG(1,1,1),cm,cty,false,K.life); const c=new T.Color(); const pal=[0xd9c9a8,0xcdb994,0xe4d8bf,0xbfa98a,0xd2c2a4]; cty.forEach((_,i)=>{ c.setHex(pal[i%pal.length]).convertSRGBToLinear(); im.setColorAt(i,c); }); im.instanceColor.needsUpdate=true; }
    tidy(1);

  }},
 cadetchapel:{dims:"1959 착공 · 1962 완공 · 월터 넷시(SOM) 설계 · 높이 46 m(150 ft) · 길이 85 m(280 ft) · 폭 26 m(84 ft) · 첨탑 17개(처음 안은 21개) · 똑같은 사면체 100개(하나 길이 약 23 m, 무게 약 5 t) · 강관 뼈대 + 알루미늄 판, 사면체 사이 틈은 두께 1인치 색유리 · 위층 개신교 예배당(약 1,200석), 아래층 가톨릭(약 500석)·유대교(100석) 예배당 · 2019년 9월부터 누수 보수로 닫고 대규모 수리 중",desc:"미국 콜로라도스프링스 공군사관학교의 생도 예배당은 하늘을 찌르는 알루미늄 첨탑 17개가 한 줄로 늘어선 건물이에요. SOM의 건축가 월터 넷시가 설계해 1962년에 완공했고, 높이 46 m, 길이 85 m로 사관학교 생도 구역 한가운데에 서 있어요. 똑같이 만든 사면체 100개를 강관 뼈대로 이어 붙이고 겉을 알루미늄 판으로 덮어, 접힌 종이처럼 날카로운 면과 모서리가 생겨요. 사면체 사이 틈에는 두께 1인치의 색유리 띠를 끼워, 안에서는 빛이 색색의 줄무늬로 쏟아져 들어와요. 위층은 개신교 예배당, 아래층은 가톨릭·유대교 예배당 등으로 나뉘어 여러 종교가 한 건물을 함께 써요. 2019년부터는 물이 새는 문제를 고치려고 문을 닫고 큰 수리를 하고 있어요.",feats:["한 줄로 늘어선 알루미늄 첨탑 17개 — 높이 46 m","똑같은 사면체 100개를 이어 붙인 접힌 면 구조","사면체 사이 틈을 채운 색유리 띠(안에서는 색 빛줄기)","위·아래층에 여러 종교의 예배당을 겹쳐 둔 단면","램파트 산맥을 등지고 선 생도 구역 테라초 광장의 상징"],see:["생도 구역 광장에서 본 첨탑 17개의 옆모습과 뒤의 산","끝 쪽 계단 아래에서 올려다본 삼각 박공","위층 예배당 안에서 본 색유리 빛줄기(수리 마친 뒤)"],plan:{"w":100,"d":40,"walls":[[-42.5,-13,85,26]],"lines":[[[-37.5,-13],[-37.5,13]],[[37.5,-13],[37.5,13]]],"notes":[[0,0,"개신교 예배당(위층)"],[0,18,"테라초 광장 쪽"],[50,0,"계단"],[0,-22,"← 램파트 산맥"]],"grid":5},sec:{"h":46,"d":26,"steps":2},eye:{az:1.36,el:.06,dist:.55,cy:20,cx:0,cz:0},thumb:{c:[0,0],y:20,r:100,az:1.28,el:.14},build(K){
    // 출처: 위키백과 영문 「United States Air Force Academy Cadet Chapel」(높이 150 ft(46 m)·길이 280 ft(85 m)·폭 84 ft(26 m), 첨탑 17(처음 안 21에서 예산으로 줄임), 똑같은 사면체 100개(각 75 ft·5 t), 강관 뼈대에 알루미늄 판, 사면체 사이 틈은 1인치 두께 색유리, 1959 착공·1962 완공, 월터 넷시(SOM), 위층 개신교 예배당 약 1,200석·아래층 가톨릭 약 500석·유대교 100석, 2019.9 물 새는 문제로 닫고 약 1억 5,800만 달러 수리 중(완료 예정 늦어짐)) · SOM 「U.S. Air Force Academy – Cadet Chapel」
    // 추정: 긴 축을 x로 두고 옆면(첨탑 17개가 한 줄로 보이는 쪽)을 +z로 둠 — 뒤(-z)에 램파트 산맥, 단(포디엄) 높이(약 4 m)·첨탑 사이 골 높이(약 28 m)·면 접힘 깊이, 색유리 띠 폭·색, 출입 계단 위치, 둘레 테라초 광장·생도 구역 건물 배치, 산 높이·숲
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

    const AL=E.tmat(E.tex('cc_al',256,(g,N,rr)=>{ g.fillStyle='#b9bec3'; g.fillRect(0,0,N,N); for(let i=0;i<1400;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.08)':'rgba(60,70,80,.07)'; g.fillRect(rr()*N,rr()*N,2,2); } g.strokeStyle='rgba(70,78,88,.55)'; g.lineWidth=2; for(let k=0;k<=4;k++){ const y=k*N/4; g.beginPath(); g.moveTo(0,y); g.lineTo(N,y); g.stroke(); } for(let k=-4;k<=8;k++){ g.beginPath(); g.moveTo(k*N/4,0); g.lineTo(k*N/4+N/2,N); g.stroke(); g.beginPath(); g.moveTo(k*N/4,0); g.lineTo(k*N/4-N/2,N); g.stroke(); } }),0xb9bec3,{metalness:.55,roughness:.38});
    const GR=K.col(0x8a8a86,{roughness:.9}), GRD=K.col(0x5f605e,{roughness:.9}), DKG=K.col(0x1f2833,{roughness:.2,metalness:.4}), TER=K.col(0xd8d4cc,{roughness:.85});
    const GLS=[0x8a6a3a,0x2f4a70,0x6a2e2a,0x3e5a3c,0x5a4468,0x8a7a3a].map(h=>K.col(h,{roughness:.2,metalness:.3,emissive:h,emissiveIntensity:.08}));
    // ---------- 0: 대지(테라초 광장·램파트 산맥) ----------
    K.layer(0); E.own();
    const hf=(x,z)=>{ let h=0; const zz=-z; h+=E.ss((zz-420)/900)*620*(.55+.6*E.fbm(x*.0016+2,z*.0016,4)); h+=(E.fbm(x*.006,z*.006,3)-.5)*14*E.ss((Math.hypot(x,z)-160)/200); if(Math.abs(x)<150&&Math.abs(z)<110) h=Math.min(h,0)*0; return h; };
    E.terrain(0,0,0,0,E.axis(3200,150,3.6,0),E.axis(3200,150,3.6,-200),hf,(x,z,h,ny)=>{ const n=E.vn(x*.02,z*.02); if(h<2) return n<.5?[.55,.53,.36]:[.6,.57,.4]; const c=E.mcol(x,z,h,ny,{cliff:.6}); return c; });
    // 테라초 광장(밝은 격자 띠) + 화강암 단
    { const tx=E.tmat(E.tex('cc_tz',256,(g,N,rr)=>{ g.fillStyle='#d9d5cc'; g.fillRect(0,0,N,N); for(let i=0;i<3000;i++){ g.fillStyle=['#c9c4ba','#e6e3dc','#bdb7ac'][Math.floor(rr()*3)]; g.fillRect(rr()*N,rr()*N,1.5,1.5); } g.fillStyle='#8f8b84'; g.fillRect(0,0,N,5); g.fillRect(0,0,5,N); }),0xd9d5cc); if(tx.map){ tx.map=tx.map.clone(); tx.map.needsUpdate=true; tx.map.repeat.set(.1,.1); }
      const g=new T.PlaneGeometry(260,190); g.rotateX(-Math.PI/2); g.translate(0,.03,10); const m=new T.Mesh(g,tx); m.receiveShadow=true; K.life.add(m); }
    // ---------- 1: 포디엄(아래층 예배당) ----------
    K.layer(1);
    const LN=85, WD=26, YB=4.2, HT=46, HV=28.5, NS=17, SPC=LN/NS;
    tbox(0,0,0,LN+6,YB-.6,WD+6,GR,2); K.b(0,YB-.6,0,LN+6.6,.6,WD+6.6,GRD);
    for(const s of [-1,1]) K.b(0,1.4,s*(WD/2+3.02),LN-4,1.0,.05,DKG);
    // 출입 계단(남쪽 끝) + 양옆 화강암 낮은 벽
    { const st=[]; for(let k=0;k<12;k++) st.push(bx(LN/2+3+ (12-k)*.6,0,0,.6,(k+1)*YB/12,18)); merge(st,GR); }
    // ---------- 2: 첨탑 17개 — 사면체로 접힌 알루미늄 면 + 골의 색유리 띠 ----------
    K.layer(2);
    { const pos=[], uv=[]; const zAt=y=>WD/2*(1-(y-YB)/(HT-YB));
      const tri=(a,b,c,o)=>{ if(o){ const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]], v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]]; const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]; if(n[0]*o[0]+n[1]*o[1]+n[2]*o[2]<0){ const t=b; b=c; c=t; } } pos.push(...a,...b,...c); uv.push(a[0]/4+a[2]/4,a[1]/4,b[0]/4+b[2]/4,b[1]/4,c[0]/4+c[2]/4,c[1]/4); };
      const gl=[];
      for(let i=0;i<NS;i++){ const xc=-LN/2+SPC*(i+.5), xl=xc-SPC/2+.18, xr=xc+SPC/2-.18;
        for(const s of [-1,1]){ const zb=s*WD/2, zv=s*zAt(HV); const pk=[xc,HT,0], bl=[xl,YB,zb], br=[xr,YB,zb], vl=[xl,HV,zv], vr=[xr,HV,zv], mid=[xc,YB+ (HV-YB)*.35,s*(zAt(YB+(HV-YB)*.35)+1.7)];
          // 면을 가운데 접힘선(mid)으로 나눠 사면체 모서리가 드러나게
          const f=(a,b,c)=>tri(a,b,c,[0,.35,s]);
          f(bl,br,mid); f(bl,mid,vl); f(br,vr,mid); f(vl,mid,pk); f(mid,vr,pk);
          // 골 색유리 띠(바닥~골)
          if(i<NS-1){ const xg=xc+SPC/2; gl.push([xg,s]); } }
        // 첨탑 사이 위쪽 틈(골 위 V)을 막는 작은 유리면
      }
      // 양 끝 박공(삼각 끝벽)
      for(const s of [-1,1]){ const xe=s*LN/2; const a=[xe,YB,-WD/2], b=[xe,YB,WD/2], c=[xe,HT*.93,0]; tri(a,b,c,[s,0,0]); }
      const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(pos,3)); g.setAttribute('uv',new T.Float32BufferAttribute(uv,2)); g.computeVertexNormals(); const m=new T.Mesh(g,AL); put(m);
      // 골 띠: 바닥에서 골까지 경사면을 따라 가는 색유리(첨탑 사이마다 색이 바뀜)
      const byC=GLS.map(()=>[]); gl.forEach(([xg,s],k)=>{ const p=[]; const n=6; for(let j=0;j<n;j++){ const y0=YB+(HV-YB)*j/n, y1=YB+(HV-YB)*(j+1)/n; const z0=s*(zAt(y0)+.05), z1=s*(zAt(y1)+.05); const q=new T.BufferGeometry(); const P=[xg-.22,y0,z0, xg+.22,y0,z0, xg+.22,y1,z1, xg-.22,y0,z0, xg+.22,y1,z1, xg-.22,y1,z1]; q.setAttribute('position',new T.Float32BufferAttribute(P,3)); q.computeVertexNormals(); byC[(k+j)%GLS.length].push(q); } });
      byC.forEach((L,i)=>{ if(L.length){ const mm=GLS[i].clone(); mm.side=T.DoubleSide; merge(L,mm,false); } });
      // 위쪽 V 틈(첨탑 꼭대기 사이) 어두운 유리
      const vg=[]; for(let i=0;i<NS-1;i++){ const xg=-LN/2+SPC*(i+1); for(const s of [-1,1]){ const zv=s*zAt(HV); const P=[xg-.18,HV,zv, xg+.18,HV,zv, xg,HV+1.2,0]; const q=new T.BufferGeometry(); q.setAttribute('position',new T.Float32BufferAttribute(P,3)); q.computeVertexNormals(); vg.push(q); } } const dm=DKG.clone(); dm.side=T.DoubleSide; merge(vg,dm,false);
      // 첨탑 끝 가는 피뢰 침
      const tp=[]; for(let i=0;i<NS;i++) tp.push([-LN/2+SPC*(i+.5),HT,0]); inst(cylG(.08,2.2,6,.02),AL,tp); }
    // ---------- 생도 구역 낮은 건물(광장 둘레, 흰 판·유리) · 사람 ----------
    K.layer(3);
    { const bl=[]; for(const [x,z,w,d,h] of [[-140,-60,90,40,12],[150,-40,70,60,16],[-150,90,110,30,10],[130,105,90,26,14]]) bl.push(bx(x,0,z,w,h,d)); merge(bl,K.col(0xe4e2dc,{roughness:.8}),true);
      const bw=[]; for(const [x,z,w,d,h] of [[-140,-60,90,40,12],[150,-40,70,60,16],[-150,90,110,30,10],[130,105,90,26,14]]) for(let k=1;k<h/3.4;k++) bw.push(bx(x,k*3.4-1.6,z,w+.1,1.2,d+.1)); merge(bw,DKG,false); }
    { const pp=[]; for(let i=0;i<22;i++){ const x=-60+E.r()*120, z=20+E.r()*40; pp.push([x,0,z,E.r()*6,1,1,1]); } inst(E.mergeG([bx(0,0,0,.42,1.1,.3),bx(0,1.1,0,.5,.55,.32),bx(0,1.65,0,.22,.24,.22)]),K.col(0x2e3d5c,{roughness:.9}),pp); }
    // 산자락 숲(폰데로사 소나무) — 앞쪽 비움
    E.forest(E.scatter(-1500,1500,-1600,-160,15,hf,(x,z,h)=>h>3&&E.r()<.55,()=>12+E.r()*8,()=>E.r()<.7?2:1),{});
    E.forest(E.scatter(-600,600,180,700,22,hf,(x,z,h)=>{ const a=Math.atan2(z,x); if(Math.hypot(x,z)<500&&a>.6&&a<2.5) return false; return E.r()<.25; },()=>9+E.r()*5,()=>2),{});
    tidy(1);

  }},
 bellasartes:{dims:"1904년 10월 착공 · 1934년 개관(자료에 따라 9월 29일 또는 11월 29일) · 아다모 보아리 설계로 시작, 1930년대 페데리코 마리스칼이 마무리(실내 아르데코) · 높이 53 m · 지상 4개 층 + 지하 주차장 · 정면은 흰 대리석(이탈리아 카라라·멕시코 게레로산) · 돔 꼭대기 게저 마로티의 조각(1909, 독수리를 둘러싼 날개 달린 여인 넷) · 앞 광장 페가수스 조각 넷(아구스티 케롤) · 무른 땅 탓에 1904년 이후 약 4 m 가라앉음 · 공연장 약 1,500석(처음 1,791석)",desc:"멕시코 예술궁전은 멕시코시티 역사 지구 알라메다 공원 곁에 선 공연장 겸 미술관이에요. 독립 100주년을 앞둔 1904년 이탈리아 건축가 아다모 보아리의 설계로 공사를 시작했지만, 무른 땅에 건물이 가라앉고 멕시코 혁명까지 겹쳐 오랫동안 멈췄다가 1934년에야 페데리코 마리스칼이 마무리했어요. 그래서 바깥은 흰 대리석의 신고전·아르누보 궁전인데, 안은 1930년대 아르데코 양식이라 두 시대가 한 건물에 겹쳐 있어요. 흰 몸체 위로 주황과 노랑 타일로 덮인 돔이 솟고, 꼭대기에는 날개 달린 여인 넷이 독수리를 둘러싼 조각이 얹혀 있어요. 1904년 이후 약 4 m나 가라앉았다고 하고, 안에는 티파니 유리 막과 멕시코 벽화가들의 큰 벽화가 있어요.",feats:["흰 카라라 대리석으로 덮은 신고전·아르누보 정면과 가운데 큰 아치 입구","주황·노랑 비늘 타일로 덮인 큰 돔과 모서리의 작은 돔들","돔 꼭대기의 날개 달린 여인 넷과 독수리 조각(게저 마로티)","바깥은 아르누보, 안은 아르데코 — 30년에 걸친 공사가 남긴 두 시대의 겹침","앞 광장 페가수스 조각 넷과 알라메다 공원, 남동쪽의 라티노아메리카나 타워"],see:["알라메다 공원 쪽 광장에서 본 흰 정면과 주황 돔","라티노아메리카나 타워 전망대에서 내려다본 돔 지붕","해 질 녘 불 켜진 정면과 페가수스 조각"],plan:{"w":100,"d":130,"walls":[[-41,-62,82,112]],"circles":[[0,14,13.5]],"notes":[[0,14,"큰 돔(로비 위)"],[0,-38,"무대 뒤채"],[0,0,"공연장"],[0,70,"광장 · 페가수스"],[0,110,"알라메다 공원 →"]],"grid":10},sec:{"h":53,"d":112,"dome":1},eye:{az:1.42,el:.06,dist:.62,cy:18,cx:0,cz:10},thumb:{c:[0,12],y:20,r:122,az:1.27,el:.16},build(K){
    // 출처: 위키백과 영문 「Palacio de Bellas Artes」(1904.10.1 착공, 1934.11.29 개관 — 다른 자료는 9.29, 설계 아다모 보아리 → 1932 이후 페데리코 마리스칼(실내), 게저 마로티(유리 천장·무대 아치), 아구스티 케롤(페가수스 조각), 정면 흰 대리석(카라라·게레로 부에나비스타 데 쿠에야르), 아래 구조는 모렐로스 야우테펙의 베이지 대리석, 1904년 이후 약 4 m 가라앉음, 정면은 후아레스 대로 쪽, 알라메다 공원 곁) · chilango.com 「21 datos del Palacio de Bellas Artes」(높이 53 m, 4개 층 + 지하 주차장, 돔 위 마로티 조각(1909) — 날개 달린 여인 넷이 뱀을 문 독수리를 둘러쌈, 페가수스 넷, 1987 유네스코 예술 기념물) · 멕시코시티 관광청 「Bellas Artes」(흰 카라라 대리석 정면, 1916 바깥 마무리·돔 공사, 앞 광장도 보아리 설계, 페가수스 넷)
    // 추정: 평면 크기(정면 폭 약 82 m · 깊이 약 112 m), +z = 알라메다 쪽 정면(서쪽), 처마 높이(약 22 m), 큰 돔 지름(약 27 m)·북(드럼) 높이, 돔 타일 색(아래 주황 → 노랑 → 위 흰빛, 사진 기준 개략), 모서리 작은 돔 위치·크기, 무대 뒤채(플라이 타워) 크기·높이(약 38 m), 정면 기둥 수·창 배치, 가운데 아치 입구 크기, 광장·페가수스 받침 위치, 알라메다 나무·분수, 라티노아메리카나 타워 위치(약 SE 200 m)·높이(약 182 m 자료값, 꼭대기 안테나 포함 개략), 둘레 도시 블록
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

    const MW=E.tmat(E.tex('ba_mw',256,(g,N,rr)=>{ g.fillStyle='#ece6db'; g.fillRect(0,0,N,N); for(let i=0;i<900;i++){ g.strokeStyle=rr()<.5?'rgba(160,150,135,.12)':'rgba(255,255,255,.2)'; g.lineWidth=.6+rr(); g.beginPath(); const x=rr()*N, y=rr()*N; g.moveTo(x,y); g.lineTo(x+(rr()-.5)*60,y+(rr()-.5)*30); g.stroke(); } g.fillStyle='rgba(120,110,95,.3)'; for(let y=0;y<N;y+=N/4) g.fillRect(0,y,N,1.2); for(let y=0;y<N;y+=N/4) for(let x=((y/(N/4))%2)*N/4;x<N;x+=N/2) g.fillRect(x,y,1.2,N/4); }),0xece6db);
    const MB=K.col(0xd9cdb8,{roughness:.8}), MWS=K.col(0xf3efe8,{roughness:.7}), DK=K.col(0x2a2a30,{roughness:.4,metalness:.2}), BRZ=K.col(0x6f7d6a,{metalness:.5,roughness:.45}), GLD=K.col(0xd8b45a,{metalness:.6,roughness:.35});
    // 돔 타일: 비늘 무늬, v(아래→위)로 주황 → 노랑 → 흰빛
    const DT=(()=>{ const t=E.tex('ba_dome',256,(g,N,rr)=>{ for(let y=0;y<N;y+=4){ const v=1-y/N; const c=v<.45?[220-v*40,110+v*150,40+v*20]:v<.8?[236,190+ (v-.45)*80,70+(v-.45)*200]:[245,232,200]; g.fillStyle=`rgb(${c.map(Math.round).join(',')})`; g.fillRect(0,y,N,4); } for(let y=0;y<N;y+=8){ for(let x=((y/8)%2)*6;x<N;x+=12){ g.strokeStyle='rgba(90,50,20,.35)'; g.lineWidth=1; g.beginPath(); g.arc(x,y,6,0,Math.PI); g.stroke(); } } for(let x=0;x<N;x+=N/16){ g.fillStyle='rgba(250,248,240,.9)'; g.fillRect(x,0,3,N); } }); const m=new T.MeshStandardMaterial({map:t||null,color:t?0xffffff:0xe8a640,roughness:.45,metalness:.1}); if(!t) m.color.convertSRGBToLinear(); return m; })();
    // ---------- 0: 땅·알라메다·도시 블록 ----------
    K.layer(0); E.own();
    const hf=(x,z)=>0;
    E.terrain(0,0,0,0,E.axis(2200,90,3.4,0),E.axis(2200,90,3.4,0),hf,(x,z)=>{ const n=E.vn(x*.03,z*.03); return n<.5?[.5,.5,.49]:[.47,.47,.46]; });
    // 앞 광장(포장) + 알라메다 공원(서쪽 = +z 쪽, 잔디·길·나무)
    K.b(0,0,78,150,.06,44,K.col(0xcfc8bb,{roughness:.95})); K.b(0,0,0,128,.05,150,K.col(0xc4bcae,{roughness:.95}));
    { const A0=104, A1=330; K.b(-20,0,(A0+A1)/2,240,.08,A1-A0,K.col(0x6d8a4c,{roughness:1}));
      const pth=[]; for(const x of [-120,-60,0,60]) pth.push(bx(x,.09,(A0+A1)/2,5,.03,A1-A0)); for(const z of [150,220,290]) pth.push(bx(-20,.09,z,240,.03,5)); merge(pth,K.col(0xd6cbb5,{roughness:1}),false,K.life);
      const pool=new T.Mesh(new T.CylinderGeometry(9,9,.3,28),E.WATER); pool.position.set(0,.2,220); K.life.add(pool);
      E.forest(E.scatter(-138,98,A0+8,A1,9,hf,(x,z)=>{ if(Math.abs(x)<5||Math.abs(z-220)<12&&Math.abs(x)<14) return false; const a=Math.atan2(z-20,x); if(Math.hypot(x,z-20)<230&&a>1.15&&a<1.95) return false; return E.r()<.75; },()=>12+E.r()*7,()=>0),{});
      // 광장 앞 가로수 두 줄(쿠에야르 대로 쪽)
      E.forest([[-70,0,96,13,0,.3,1],[-55,0,96,12,0,.6,1],[55,0,96,13,0,.4,1],[70,0,96,12,0,.7,1]],{}); }
    // 둘레 도시 블록(옛 시가 4~7층) + 라티노아메리카나 타워(남동쪽)
    { const cty=[]; for(let i=0;i<700;i++){ const x=-900+E.r()*1800, z=-900+E.r()*1800; if(Math.abs(x)<75&&z>-90&&z<105) continue; if(x>-150&&x<110&&z>95&&z<340) continue; const a=Math.atan2(z,x); if(Math.hypot(x,z)<300&&a>1.0&&a<2.2) continue; const w=18+E.r()*26, d=18+E.r()*26, h=12+E.r()*18; cty.push([x,0,z,0,w,h,d]); }
      const cm=new T.MeshStandardMaterial({color:0xffffff,roughness:.9}); const im=inst(boxG(1,1,1),cm,cty,false,K.life); const c=new T.Color(); const pal=[0xc9b8a0,0xb89b80,0xd8cfc0,0xa98f78,0xcfc4b2,0xbcae9c]; cty.forEach((_,i)=>{ c.setHex(pal[i%pal.length]).convertSRGBToLinear(); im.setColorAt(i,c); }); im.instanceColor.needsUpdate=true;
      const tw=[], x0=190, z0=-230; tw.push(bx(x0,0,z0,34,24,34)); for(let k=0;k<5;k++) tw.push(bx(x0,24+k*28,z0,30-k*1.2,28,30-k*1.2)); tw.push(bx(x0,164,z0,18,8,18)); tw.push(bx(x0,172,z0,10,10,10)); const tm=merge(tw,K.col(0x6f7f8c,{roughness:.3,metalness:.4}),true,K.life);
      const an=new T.Mesh(new T.CylinderGeometry(.4,1.2,26,8),K.col(0x9aa3aa,{metalness:.6,roughness:.4})); an.position.set(x0,195,z0); K.life.add(an); }
    // ---------- 1: 기단·본체 ----------
    K.layer(1);
    const FW=82, DD=112, ZF=50, ZB=-62, HC=22;   // 정면 폭, 깊이, 정면 z, 뒤 z, 처마 높이
    tbox(0,0,(ZF+ZB)/2,FW+4,2.2,DD+4,MW,4);
    tbox(0,2.2,(ZF+ZB)/2-6,FW,HC-2.2,DD-12,MW,4);
    // 앞 정면 몸(가운데 아치 + 양옆 날개 + 모서리 파빌리온)
    { const zf=ZF; tbox(0,2.2,zf-6,FW,HC-2.2,12,MW,4);
      // 가운데 큰 아치 입구(반원) — 어두운 유리 + 아치 테
      const ap=new T.Shape(); ap.moveTo(-8,0); ap.lineTo(-8,10); for(let i=1;i<=16;i++){ const a=Math.PI-i/16*Math.PI; ap.lineTo(8*Math.cos(a),10+8*Math.sin(a)); } ap.lineTo(8,0); ap.lineTo(-8,0); const ag=new T.ShapeGeometry(ap); ag.translate(0,2.2,zf+.06); merge([ag],K.col(0x3b414d,{roughness:.25,metalness:.35}),false); { const mu=[]; for(const x of [-4,0,4]) mu.push(bx(x,2.2,zf+.1,.3,16,.06)); for(const y of [5,9,13]) mu.push(bx(0,2.2+y,zf+.1,15,.3,.06)); merge(mu,BRZ,false); }
      const rg=new T.RingGeometry(8,9.4,24,1,0,Math.PI); rg.translate(0,12.2,zf+.12); merge([rg],MWS,false); for(const s of [-1,1]) K.b(s*8.7,2.2,zf+.12,1.4,10,.4,MWS);
      // 아치 위 조각군(보아리 정면 '조화' 군상 자리) · 가운데 박공 덩어리
      K.b(0,HC,zf-1.5,24,4.5,3,MW); { const sc=[]; for(const [x,y] of [[-6,HC+4.5],[-2,HC+5.5],[2,HC+5.5],[6,HC+4.5],[0,HC+6.8]]){ const g=new T.IcosahedronGeometry(1.0,1); g.scale(.8,1.9,.6); g.translate(x,y+1.5,zf-1.2); sc.push(g); } merge(sc,MWS); }
      // 기둥(쌍 기둥, 정면 날개) + 창
      const cl=[], wn=[]; for(const s of [-1,1]){ for(const x of [12,15.5,22,25.5]){ cl.push([s*x,2.2,zf+.9]); } for(const x of [18.8,28.6]){ wn.push(bx(s*x,4.5,zf+.05,3.2,7,.1)); wn.push(bx(s*x,13.8,zf+.05,3.2,5,.1)); } }
      inst(cylG(.8,HC-4.4,14,.72),MWS,cl); { const cap=[]; cl.forEach(p=>cap.push(bx(p[0],HC-2.2,p[2],2.0,.9,2.0))); merge(cap,MWS); } merge(wn,DK,false);
      K.b(0,HC-1.3,zf+.4,FW+1.6,1.3,2.2,MWS); K.b(0,HC,zf-6,FW+1,1.2,13.5,MB);
      // 모서리 파빌리온(앞으로 내밀고 작은 타일 돔)
      for(const s of [-1,1]){ const x=s*(FW/2-6.5); tbox(x,2.2,zf-4,13,HC+1-2.2,14,MW,4); K.b(x,HC+1,zf-4,14,1,15,MWS); const dr=new T.CylinderGeometry(4.6,4.8,3,24); dr.translate(x,HC+3.5,zf-4); merge([dr],MW); const dm=new T.SphereGeometry(4.8,24,10,0,Math.PI*2,0,Math.PI/2); dm.scale(1,1.15,1); dm.translate(x,HC+5,zf-4); merge([dm],DT); K.c(x,HC+10.5,zf-4,.6,2.4,GLD,8); } }
    // 옆면 창 리듬(남·북)
    { const wn=[], cl=[]; for(const s of [-1,1]) for(let z=ZB+6;z<ZF-14;z+=7.5){ wn.push(bx(s*(FW/2+.05),5,z,.1,7,3)); wn.push(bx(s*(FW/2+.05),14,z,.1,4.5,3)); cl.push([s*(FW/2+.6),2.2,z+3.75]); } merge(wn,DK,false); inst(boxG(1.1,HC-3.4,1.1),MWS,cl); K.b(0,HC-1.2,(ZF+ZB)/2-6,FW+2.2,1.2,DD-11,MWS); }
    // ---------- 2: 큰 돔(북 + 비늘 타일 돔 + 꼭대기 조각) ----------
    K.layer(2);
    { const cz=14, R=13.5; const dr=new T.CylinderGeometry(R,R+.3,6,40); dr.translate(0,HC+1.2+3,cz); merge([dr],MW); K.b(0,HC+1.2,cz,2*R+4,1.2,2*R+4,MB);
      const rib=[]; for(let k=0;k<16;k++){ const a=k/16*Math.PI*2; rib.push([Math.cos(a)*(R+.2),HC+1.2,cz+Math.sin(a)*(R+.2),-a,1,1,1]); } inst(boxG(1.0,6.4,1.0),MWS,rib);
      const pts=[]; const H=16.5; for(let i=0;i<=20;i++){ const t=i/20; const r=R*Math.pow(Math.cos(t*Math.PI/2),.62)*(1+.05*Math.sin(t*Math.PI)); pts.push(new T.Vector2(Math.max(.4,r),t*H)); } const dm=new T.LatheGeometry(pts,40); dm.translate(0,HC+7.2,cz); merge([dm],DT);
      // 꼭대기: 랜턴 받침 + 마로티 조각(독수리를 둘러싼 날개 여인 넷 — 개략)
      const yt=HC+7.2+H; K.c(0,yt-.6,cz,2.6,1.6,MWS,16); K.c(0,yt+1,cz,1.8,2.2,BRZ,12); const fg=[]; for(let k=0;k<4;k++){ const a=k*Math.PI/2+.4; const g=new T.ConeGeometry(.7,3.6,6); g.translate(Math.cos(a)*1.5,yt+4.0,cz+Math.sin(a)*1.5); fg.push(g); const hd=new T.SphereGeometry(.35,6,5); hd.translate(Math.cos(a)*1.5,yt+6.1,cz+Math.sin(a)*1.5); fg.push(hd); const w=new T.BoxGeometry(.12,2.6,1.4); w.rotateY(-a); w.translate(Math.cos(a)*2.1,yt+5.2,cz+Math.sin(a)*2.1); fg.push(w); } const eg=new T.IcosahedronGeometry(.9,0); eg.translate(0,yt+6.6,cz); fg.push(eg); merge(fg,BRZ); }
    // ---------- 3: 무대 뒤채(플라이 타워) + 뒤 작은 돔 ----------
    K.layer(3);
    { const cz=-38; tbox(0,HC,cz,46,14,30,MW,4); K.b(0,HC+14,cz,48,1.2,32,MWS); const rf=new T.ConeGeometry(25,5,4); rf.rotateY(Math.PI/4); rf.scale(1,1,.66); rf.translate(0,HC+15.2+2.5,cz); merge([rf],K.col(0x6f8a7a,{metalness:.4,roughness:.5})); const wn=[]; for(const s of [-1,1]) for(let z=cz-10;z<=cz+10;z+=5) wn.push(bx(s*23.05,HC+4,z,.1,6,2.2)); merge(wn,DK,false);
      for(const s of [-1,1]){ const x=s*28, z=-50; const dr=new T.CylinderGeometry(3.6,3.8,2.4,20); dr.translate(x,HC+1.2,z); merge([dr],MW); const dm=new T.SphereGeometry(3.8,20,8,0,Math.PI*2,0,Math.PI/2); dm.scale(1,1.2,1); dm.translate(x,HC+3.6,z); merge([dm],DT); } }
    // ---------- 4: 앞 광장 페가수스 넷(받침 + 날개 말, 개략) · 사람 ----------
    K.layer(4);
    { const pd=[], hs=[]; for(const [x,z] of [[-30,64],[30,64],[-30,84],[30,84]]){ pd.push(bx(x,0,z,3.2,3.6,5)); hs.push(bx(x,3.6,z,1.5,1.4,3.4)); hs.push(bx(x,4.6,z+1.9,.8,1.9,.8)); hs.push(bx(x,6.2,z+2.3,.6,.7,1.3)); for(const dx of [-.5,.5]) for(const dz of [-1.2,1.2]) hs.push(bx(x+dx,3.6-0,z+dz,.3,.01,.3)); for(const s of [-1,1]){ const w=new T.BoxGeometry(.15,1.6,3.2); w.rotateZ(s*.7); w.translate(x+s*1.4,6,z-.2); hs.push(w); } }
      merge(pd,MWS); merge(hs,BRZ);
      const pp=[]; for(let i=0;i<46;i++){ const x=-60+E.r()*120, z=58+E.r()*38; pp.push([x,.06,z,E.r()*6,1,1,1]); } inst(E.mergeG([bx(0,0,0,.42,1.1,.3),bx(0,1.1,0,.5,.55,.32),bx(0,1.65,0,.22,.24,.22)]),K.col(0x48405a,{roughness:.9}),pp); }
    tidy(1);

  }},
};
