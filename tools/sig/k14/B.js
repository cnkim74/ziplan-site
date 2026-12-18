const BSIG_PATCH={
 jeonggwanheon:{dims:"1900년경 함녕전 뒤뜰(북서쪽 언덕)에 지음 · 바깥 기둥 기준 정면 7칸 · 측면 5칸 · 가운데 홀은 인조석 기둥(로마네스크풍)으로 두르고 그 위에만 팔작지붕 · 동·서·남 세 면에 지붕을 덧달아 낸 퇴(베란다) · 가는 나무 기둥과 금속 난간 · 북쪽은 벽돌로 막은 계단·내실",desc:"덕수궁 함녕전 뒤 언덕에 선 작은 정자 같은 양관이 정관헌이에요. 1900년 무렵 고종이 쉬면서 손님을 맞고 차를 마시던 곳으로 알려져 있어요. 가운데에는 굵은 인조석 기둥을 둘러 만든 홀이 있고, 그 위에만 전통 팔작지붕을 얹었어요. 동·서·남 세 면에는 지붕을 덧달아 낸 베란다를 두르고, 가는 나무 기둥과 금속 난간을 세웠어요. 기둥머리와 난간에는 오얏꽃·박쥐·소나무·사슴 같은 한국 전통 무늬가 새겨져 있어 서양 건축과 한국 장식이 한 몸에 섞여 있어요.",feats:["가운데 홀 위에만 얹은 팔작지붕 + 세 면을 두른 베란다 지붕","가늘고 높은 나무 기둥과 화려한 기둥머리(오얏꽃 무늬)","기단 동·서·남 세 면의 금속 난간 — 소나무·사슴·박쥐 무늬","홀 안쪽의 굵은 인조석 기둥(로마네스크풍 기둥머리)","북쪽을 벽돌로 막은 내실·계단"],see:["남쪽 계단 앞에서 본 베란다 기둥 줄과 난간","기둥 사이로 보이는 안쪽 굵은 돌기둥","언덕 아래에서 올려다본 두 겹 지붕선"],plan:{"w":40,"d":34,"walls":[[-8.75,-6.25,17.5,12.5]],"notes":[[0,-2,"홀(인조석 기둥)"],[0,5,"베란다(남)"],[0,-6,"벽돌 내실·계단"]],"grid":2.5},sec:{"h":9,"d":12.5,"steps":1},eye:{"az":1.42,"el":0.07,"dist":1.15,"cy":3.2},thumb:{"c":[0,0],"y":3.6,"r":15,"az":1.25,"el":0.2},build(K){
// 출처: 한국민족문화대백과 「덕수궁」(1897~1900 중건 때 정관헌 건립, 함녕전 북서쪽 언덕의 연유 장소, 바깥두리·안두리 기둥, 난간동자기둥 위 나무 코린트식 기둥머리, 안쪽 독립기둥은 한 돌로 된 로마네스크식 기둥머리, 기단 동·서·남면의 구리 난간, 안두리기둥 부분에만 팔작지붕·바깥은 지붕을 덧달아 퇴, 북쪽 계단을 벽돌로 둘러 막아 내실로); 디지털 인문학 교육 위키 「정관헌」(외진 기준 정면 7칸·측면 5칸, 로마네스크 인조석 기둥 홀, 팔작지붕, 코린트식 주두·오얏꽃, 낙양 투각 단청, 설계 사바틴 설은 불확실); 한국학중앙연구원 문화유산 위키 「덕수궁 정관헌」(1900년경 함녕전 후원, 동·서·남 세 방향 포치, 나무 기둥·금속 난간, 모란·박쥐·소나무·사슴 무늬)
// 추정: 칸 폭 2.5 m(정면 17.5 × 측면 12.5 m), 기단 높이 1.0 m, 바깥 기둥 높이 3.6 m·안 기둥 4.5 m, 지붕 재료·색(짙은 회색 판), 기둥·난간 색, 홀 깊이(측면 3칸), 북쪽 벽돌 벽 창, 함녕전·석조전 위치와 크기(개략), 언덕 경사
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
    // ===== B 근대 키트(이 build 안에서만): 벽돌·화강석 질감 · 서양식 모임지붕(hipG) · 아치 벽(archWall) · 창 줄(winsB) =====
    const BRKT=E.tex('kB_brick',512,(g,N,rr)=>{ g.fillStyle='#d9d2c4'; g.fillRect(0,0,N,N); const rh=N/16, bw=N/8; for(let r=0;r<16;r++){ const off=(r%2)*bw/2; for(let c=-1;c<9;c++){ const x=c*bw+off; const t=rr(); g.fillStyle=t<.3?'#9a4632':t<.6?'#a9533b':t<.85?'#8d3f2d':'#b5634a'; g.fillRect(x+2,r*rh+2,bw-4,rh-4); g.fillStyle='rgba(0,0,0,.08)'; g.fillRect(x+2,r*rh+rh-5,bw-4,3); } } for(let i=0;i<3000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.06)':'rgba(0,0,0,.08)'; g.fillRect(rr()*N,rr()*N,1.5,1.5); } });
    const ASHT=E.tex('kB_ashlar',512,(g,N,rr)=>{ g.fillStyle='#d4cfc4'; g.fillRect(0,0,N,N); const rh=N/6; for(let r=0;r<6;r++){ let x=-rr()*N/3; while(x<N){ const w=N/5+rr()*N/5; const t=rr(); g.fillStyle=t<.3?'#dcd7cc':t<.6?'#cfc9bd':t<.85?'#d6d1c6':'#c7c1b4'; for(const ox of [0,N]) g.fillRect(ox+x+2,r*rh+2,w-3,rh-3); x+=w; } g.fillStyle='rgba(60,55,48,.35)'; g.fillRect(0,r*rh,N,2); } for(let i=0;i<6000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.08)':'rgba(40,36,30,.08)'; g.fillRect(rr()*N,rr()*N,1.3,1.3); } });
    const RUST=E.tex('kB_rust',512,(g,N,rr)=>{ g.fillStyle='#cdc7ba'; g.fillRect(0,0,N,N); const rh=N/4; for(let r=0;r<4;r++){ g.fillStyle=r%2?'#d3cdc1':'#c9c3b6'; g.fillRect(0,r*rh+6,N,rh-12); g.fillStyle='rgba(50,45,38,.55)'; g.fillRect(0,r*rh,N,5); g.fillStyle='rgba(255,255,255,.25)'; g.fillRect(0,r*rh+6,N,3); } for(let i=0;i<6000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.08)':'rgba(40,36,30,.08)'; g.fillRect(rr()*N,rr()*N,1.3,1.3); } });
    const SLT=E.tex('kB_slate',256,(g,N,rr)=>{ g.fillStyle='#3d4247'; g.fillRect(0,0,N,N); const rh=N/10; for(let r=0;r<10;r++){ const off=(r%2)*N/16; for(let c=-1;c<9;c++){ g.fillStyle=rr()<.5?'#474d53':'#41464c'; g.fillRect(c*N/8+off+1,r*rh+1,N/8-2,rh-2); } g.fillStyle='rgba(0,0,0,.35)'; g.fillRect(0,r*rh+rh-2,N,2); } });
    const MB={BRK:E.tmat(BRKT,0x9a4a36,{tint:0xffffff}),ASH:E.tmat(ASHT,0xd2ccc0,{tint:0xffffff,roughness:.9}),RUS:E.tmat(RUST,0xcbc5b8,{tint:0xffffff,roughness:.92}),SL:E.tmat(SLT,0x41464c,{tint:0xffffff,roughness:.75}),
      STN:K.col(0xd8d2c5,{roughness:.88}),STD:K.col(0xb9b2a4,{roughness:.9}),WHT:K.col(0xefebe2,{roughness:.9}),GL:K.col(0x2c3640,{roughness:.25,metalness:.2}),GLF:K.col(0x55636c,{roughness:.3,metalness:.15}),FR:K.col(0xe9e4d8,{roughness:.8}),FRD:K.col(0x4a3d33,{roughness:.8}),CU:K.col(0x4d6a62,{roughness:.6,metalness:.25}),CUD:K.col(0x3a4440,{roughness:.6,metalness:.2}),IRON:K.col(0x2a2c2e,{roughness:.6,metalness:.3}),ASP:K.col(0x5b5d5f,{roughness:.95}),PAV:K.col(0xa9a397,{roughness:.95}),GRS:K.col(0x6e8a4c,{roughness:1}),CLK:K.col(0xf4f1e8,{roughness:.6}),GOLD:K.col(0xc9a24a,{roughness:.45,metalness:.5})};
    // 서양식 모임지붕(직선 평면) — 바닥 중심 x,z, 처마 높이 y, 폭 w(x)·깊이 d(z)·높이 h; w=d면 사모
    const hipG=(w,d,h)=>{ const sw=d>w; const L=sw?d:w, S=sw?w:d, R=Math.max(0,L-S); const a=L/2, b=S/2, r=R/2; const P=sw?(x,y,z)=>[z,y,x]:(x,y,z)=>[x,y,z]; const v=[]; const tri=(p,q,s)=>v.push(...P(...p),...P(...q),...P(...s));
      const A=[-a,0,b],B=[a,0,b],Cq=[a,0,-b],D=[-a,0,-b],R1=[-r,h,0],R2=[r,h,0];
      tri(A,B,R2); tri(A,R2,R1); tri(Cq,D,R1); tri(Cq,R1,R2); tri(B,Cq,R2); tri(D,A,R1);
      const g=new T.BufferGeometry(); const arr=new Float32Array(v); if(sw){ for(let i=0;i<arr.length;i+=9){ const t=[arr[i+3],arr[i+4],arr[i+5]]; arr[i+3]=arr[i+6]; arr[i+4]=arr[i+7]; arr[i+5]=arr[i+8]; arr[i+6]=t[0]; arr[i+7]=t[1]; arr[i+8]=t[2]; } } g.setAttribute('position',new T.BufferAttribute(arr,3)); const uv=new Float32Array(arr.length/3*2); for(let i=0;i<arr.length/3;i++){ uv[i*2]=(arr[i*3]+arr[i*3+2]*.7)/3; uv[i*2+1]=(arr[i*3+1]*1.4+Math.abs(arr[i*3+2])*.3)/3; } g.setAttribute('uv',new T.BufferAttribute(uv,2)); g.computeVertexNormals(); return g; };
    const hip=(x,y,z,w,d,h,mat,ry)=>{ const m=new T.Mesh(hipG(w,d,h),mat||MB.SL); m.position.set(x,y,z); if(ry) m.rotation.y=ry; return put(m); };
    // 아치 구멍 벽(압출) — 중심 x,z, 바닥 y, 폭 W·높이 H·두께 D, arches [[cx, 폭, 꼭대기 높이, 바닥 높이, pointed]] — 정면 +z(ry로 회전)
    const archWall=(x,y,z,W,H,D,arches,mat,ry,tm)=>{ const sh=new T.Shape(); sh.moveTo(-W/2,0); sh.lineTo(W/2,0); sh.lineTo(W/2,H); sh.lineTo(-W/2,H); sh.lineTo(-W/2,0);
      for(const [ax,aw,ah,ab,pt] of (arches||[])){ const r=aw/2, b=ab||0; const hp=new T.Path(); if(pt){ const sp=ah-aw*.75; hp.moveTo(ax-r,b); hp.lineTo(ax-r,sp); hp.quadraticCurveTo(ax-r,sp+aw*.5,ax,ah); hp.quadraticCurveTo(ax+r,sp+aw*.5,ax+r,sp); hp.lineTo(ax+r,b); hp.lineTo(ax-r,b); } else { const sp=ah-r; hp.moveTo(ax-r,b); hp.lineTo(ax-r,sp); hp.absarc(ax,sp,r,Math.PI,0,true); hp.lineTo(ax+r,b); hp.lineTo(ax-r,b); } sh.holes.push(hp); }
      const g=new T.ExtrudeGeometry(sh,{depth:D,bevelEnabled:false,curveSegments:10}); g.translate(0,0,-D/2); const uv=g.attributes.uv, pos=g.attributes.position, nrm=g.attributes.normal; tm=tm||2.4;
      for(let i=0;i<uv.count;i++){ const nx=Math.abs(nrm.getX(i)), nz=Math.abs(nrm.getZ(i)); const px=pos.getX(i), py=pos.getY(i), pz=pos.getZ(i); if(nz>.5) uv.setXY(i,px/tm,py/tm); else if(nx>.5) uv.setXY(i,pz/tm,py/tm); else uv.setXY(i,px/tm,pz/tm); }
      const m=new T.Mesh(g,mat); m.position.set(x,y,z); if(ry) m.rotation.y=ry; return put(m); };
    // 창 줄(인스턴스) — 면 위 창: list [x,y,z,ry,w,h] → 어두운 유리(살짝 들어감) + 밝은 창틀 + 창턱
    const winsB=(list,o)=>{ o=o||{}; const gl=[],fr=[],sl=[],ln=[]; const dp=o.dp||.12; list.forEach(([x,y,z,ry,w,h])=>{ const s=Math.sin(ry||0), c=Math.cos(ry||0); const off=(k)=>[x+s*k,z+c*k];
        const [gx,gz]=off(.02); gl.push([gx,y,gz,ry||0,w,h,.06]); const [fx,fz]=off(dp*.5); if(o.transom!==false) fr.push([fx,y+h*.62,fz,ry||0,w,.08,.06]); if(w>1.0) fr.push([fx,y,fz,ry||0,.07,h,.06]);
        if(o.sill!==false){ const [sx,sz]=off(dp+.06); sl.push([sx,y-.14,sz,ry||0,w+.3,.14,.22]); }
        if(o.lintel){ const [lx,lz]=off(dp+.04); ln.push([lx,y+h,lz,ry||0,w+.5,o.lintel,.16]); } });
      const b1=boxG(1,1,1); inst(b1,o.glass||MB.GL,gl,false,o.grp); inst(b1,o.frame||MB.FR,fr,false,o.grp); if(sl.length) inst(b1,o.sillMat||MB.STN,sl,false,o.grp); if(ln.length) inst(b1,o.lintelMat||MB.STN,ln,false,o.grp); };
    // 사람(작게) — 배경 생동감: [x,z,ry]
    const peopleB=(list,y)=>{ const it=list.map(([x,z,ry],i)=>[x,y||0,z,ry||0,.5,1.7,.35]); inst(boxG(1,1,1),K.M.people||K.col(0x6b6e74),it,true,K.life); };
    // ===== K7 B 추가: 면 UV · 박공지붕(벽 삼각 + 지붕 판 둘) · 쇠창살 =====
    const uvP=(g,tm)=>{ const uv=g.attributes.uv,pos=g.attributes.position,nrm=g.attributes.normal; for(let i=0;i<uv.count;i++){ const nx=Math.abs(nrm.getX(i)),ny=Math.abs(nrm.getY(i)),nz=Math.abs(nrm.getZ(i)); const px=pos.getX(i),py=pos.getY(i),pz=pos.getZ(i); if(ny>=nx&&ny>=nz) uv.setXY(i,px/tm,pz/tm); else if(nz>nx) uv.setXY(i,px/tm,py/tm); else uv.setXY(i,pz/tm,py/tm); } };
    const gableRoof=(x,y,z,L,S,h,wm,rm,ry,ov)=>{ ov=ov===undefined?.6:ov; const g=new T.Group(); const sh=new T.Shape(); sh.moveTo(-S/2,0); sh.lineTo(S/2,0); sh.lineTo(0,h); sh.lineTo(-S/2,0); const pg=new T.ExtrudeGeometry(sh,{depth:L,bevelEnabled:false}); pg.translate(0,0,-L/2); pg.rotateY(Math.PI/2); uvP(pg,2.4); g.add(new T.Mesh(pg,wm));
      const a=Math.atan2(h,S/2), sl=Math.hypot(S/2,h)+ov/Math.cos(a); for(const s of [-1,1]){ const sg=new T.BoxGeometry(L+2*ov,.18,sl); uvP(sg,3); const m=new T.Mesh(sg,rm); const ez=s*(S/2+ov), ey=-ov*Math.tan(a); m.position.set(0,(ey+h)/2+.1*Math.cos(a),ez/2+s*.1*Math.sin(a)); m.rotation.x=s*a; g.add(m); }
      g.position.set(x,y,z); g.rotation.y=ry||0; g.traverse(m=>{ if(m.isMesh){ m.castShadow=true; m.receiveShadow=true; } }); (K.cur||K.layer(0)).add(g); return g; };

    K.layer(0);
    { const L=K.life; L.children.forEach(o=>{ if(Math.hypot(o.position.x,o.position.z)<24) o.visible=false; }); }
    // 언덕: 북쪽(뒤)으로 오르는 비탈, 남쪽은 평지
    const TR=site7({flat:[-24,24,-14,22],R:2400,ramp:120,base:(x,z)=>Math.max(0,-z-12)*.16,hills:[[-500,-1700,600,420,260,1.2],[500,-2100,560,460,240,1.3]],
      groundC:(x,z,n)=>[.47+.03*n,.5+.04*n,.36+.02*n],forest:{R:2200,sp:16,minH:-5,clear:26,dens:.75,h:10,hv:6}});
    const BAS=MB.ASH, POST=K.col(0xe4dccb,{roughness:.8}), CAP=K.col(0xb9933f,{roughness:.55,metalness:.35}), RAIL=K.col(0x2f4a40,{roughness:.6,metalness:.4}), RAILG=K.col(0xa8873f,{roughness:.5,metalness:.45});
    const STONE=K.col(0xcbc4b4,{roughness:.88}), RF=K.col(0x3c4144,{roughness:.65,metalness:.2}), RFU=K.col(0x8e7a62,{roughness:.9}), FL=K.col(0x7d705f,{roughness:.9});
    const bay=2.5, NX=7, NZ=5, W=NX*bay, D=NZ*bay, B0=1.0, HO=3.6, HI=4.5;
    const x0=-W/2, z0=-D/2;
    // 기단(화강석) + 마루(바닥)
    tbox(0,-.4,0,W+.9,B0+.4,D+.9,BAS,2.4); K.b(0,B0-.02,0,W+.5,.06,D+.5,FL);
    // 계단: 남쪽 가운데·동·서
    stairs7(0,D/2+.45,4.2,B0,5,0,MB.STN); stairs7(W/2+.45,0,2.6,B0,5,Math.PI/2,MB.STN); stairs7(-W/2-.45,0,2.6,B0,5,-Math.PI/2,MB.STN);
    // 바깥 기둥(나무, 동·서·남 세 면) — 가늘고 높은 기둥 + 기둥머리 + 받침
    const outer=[]; for(let i=0;i<=NX;i++) outer.push([x0+i*bay,D/2]); for(let j=1;j<NZ;j++){ outer.push([x0,z0+j*bay]); outer.push([-x0,z0+j*bay]); }
    inst(boxG(.24,HO-.55,.24),POST,outer.map(([x,z])=>[x,B0,z]),true);
    inst(boxG(.34,.3,.34),POST,outer.map(([x,z])=>[x,B0,z]),false);
    { const cg=new T.CylinderGeometry(.27,.13,.55,8); cg.translate(0,.275,0); inst(cg,CAP,outer.map(([x,z])=>[x,B0+HO-.55,z]),false); }
    // 난간(금속 무늬판 + 위 손잡이) — 계단 칸 비움
    { const pan=[], top=[], post=[]; const skip=(x,z)=>(Math.abs(z-D/2)<.1&&Math.abs(x)<2.2)||(Math.abs(Math.abs(x)-W/2)<.1&&Math.abs(z)<1.4);
      for(let i=0;i<NX;i++){ const xm=x0+(i+.5)*bay; if(!skip(xm,D/2)) { pan.push([xm,B0+.12,D/2,0,bay-.3,.62,.05]); top.push([xm,B0+.8,D/2,0,bay-.2,.08,.12]); } }
      for(let j=0;j<NZ;j++){ const zm=z0+(j+.5)*bay; for(const s of [-1,1]) if(!skip(s*W/2,zm)){ pan.push([s*W/2,B0+.12,zm,0,.05,.62,bay-.3]); top.push([s*W/2,B0+.8,zm,0,.12,.08,bay-.2]); } }
      inst(boxG(1,1,1),RAIL,pan,false); inst(boxG(1,1,1),RAILG,top,false);
      // 무늬(둥근 메달 — 소나무·사슴 자리, 형태는 단순화)
      const md=pan.map(p=>[p[0]+(p[6]>p[4]?.04*Math.sign(p[0]):0),p[1]+.31,p[2]+(p[4]>p[6]?.04:0),p[4]>p[6]?0:Math.PI/2,1,1,1]); const mg=new T.CylinderGeometry(.22,.22,.04,14); mg.rotateX(Math.PI/2); inst(mg,RAILG,md,false); }
    // 낙양(기둥 사이 위 투각 판) — 단청 띠
    { const nk=[]; for(let i=0;i<NX;i++) nk.push([x0+(i+.5)*bay,B0+HO-.55,D/2,0,bay-.28,.32,.06]); for(let j=0;j<NZ;j++) for(const s of [-1,1]) nk.push([s*W/2,B0+HO-.55,z0+(j+.5)*bay,0,.06,.32,bay-.28]); inst(boxG(1,1,1),C7.GRN,nk,false);
      const ed=[]; for(const [len,cst,rot] of [[W+.3,D/2,0],[D+.3,-W/2,1],[D+.3,W/2,1]]) ed.push(rot?[cst,B0+HO-.2,0,0,.22,.24,len]:[0,B0+HO-.2,cst,0,len,.24,.22]); inst(boxG(1,1,1),C7.RED,ed,false); }
    // 가운데 홀: 정면 5칸 × 측면 3칸(북쪽 끝까지) — 굵은 인조석 기둥 + 로마네스크풍 기둥머리
    const hx0=x0+bay, hx1=-x0-bay, hz0=z0, hz1=z0+3*bay;
    const inn=[]; for(let i=0;i<=5;i++) for(let j=0;j<=3;j++){ const x=hx0+i*bay, z=hz0+j*bay; if(i===0||i===5||j===3) inn.push([x,z]); }
    inst(cylG(.3,HI-.6,14,.28),STONE,inn.map(([x,z])=>[x,B0,z]),true);
    inst(boxG(.78,.5,.78),STONE,inn.map(([x,z])=>[x,B0+HI-.6,z]),false); inst(boxG(.7,.25,.7),STONE,inn.map(([x,z])=>[x,B0,z]),false);
    { const bm=[]; for(const [len,cst,rot] of [[hx1-hx0+.8,hz1,0],[hz1-hz0,hx0,1],[hz1-hz0,hx1,1]]) bm.push(rot?[cst,B0+HI-.1,(hz0+hz1)/2,0,.5,.5,len]:[(hx0+hx1)/2,B0+HI-.1,cst,0,len,.5,.5]); inst(boxG(1,1,1),STONE,bm,false); }
    // 홀 안: 어두운 안벽(그림자처럼 보이게) + 북쪽 벽돌 벽(바깥까지 막음, 아치 창)
    K.b(0,B0,hz0+3*bay-.05-.2,hx1-hx0-.8,.02,.02,FL);
    archWall(0,B0,z0+.3,W+.2,HO+.2,.5,[[-5,1.2,2.6,.9],[0,1.6,3.0,0],[5,1.2,2.6,.9],[-7.6,0.9,2.2,1.0],[7.6,.9,2.2,1.0]],MB.BRK,0,2.4);
    winsB([[-5,B0+.92,z0+.56,0,1.1,1.6],[5,B0+.92,z0+.56,0,1.1,1.6],[0,B0+.05,z0+.56,0,1.5,2.4]],{sill:false,transom:false,frame:POST,grp:null});
    K.b(0,B0+HO-.1,z0+.3,W+.3,.3,.7,MB.STN);
    // 베란다 지붕(세 면을 덮는 낮은 모임지붕 — 안쪽은 홀 지붕 아래로 숨음)
    hip(0,B0+HO+.05,0,W+1.8,D+1.8,2.1,RF); K.b(0,B0+HO-.08,0,W+1.85,.16,D+1.85,POST);
    // 홀 위 팔작지붕(안두리 기둥 위)
    K.layer(1);
    const yf=roofHF(0,B0+HI+.45,(hz0+hz1)/2,hx1-hx0+3.0,hz1-hz0+3.0,3.0,{dt:.45,sori:.25,mat:RF,under:RFU,thk:.25,gmat:RFU,rmat:K.col(0x33373a),rh:.35,rw:.5});
    { const EE=hx1-hx0+3.0, DD=hz1-hz0+3.0, dt=.45, R=EE-DD*(1-dt); for(const s1 of [-1,1]) for(const s2 of [-1,1]) hipLine(yf,0,(hz0+hz1)/2,s1*R/2,s2*dt*DD/2,s1*EE/2,s2*DD/2,10,K.col(0x33373a),.22); }
    // 홀 둘레 벽(지붕 아래 박공·벽 — 퇴 지붕과 팔작 처마 사이 틈 메우기)
    { const yb=B0+HO+.05, hh=B0+HI+.45-yb; K.b(0,yb,hz1,hx1-hx0+.6,hh,.3,STONE); for(const s of [-1,1]) K.b(s*(hx1-hx0)/2,yb,(hz0+hz1)/2,.3,hh,hz1-hz0,STONE); }
    // ---- 덕수궁 함녕전 뒤뜰: 마당·길·함녕전(개략)·석조전(멀리)·나무·궁장·도심 ----
    { const prev=K.cur; K.cur=K.life;
      flat7(0,14,34,14,.035,MB.PAV,3); flat7(0,30,8,28,.04,MB.PAV,3); flat7(18,24,20,26,.03,MB.GRS,4); flat7(-18,24,20,26,.03,MB.GRS,4);
      // 함녕전(남동쪽 아래, 한옥 큰 전각 — 개략·위치 추정)
      hall7({x:34,z:52,bays:[3,3.3,3.6,3.3,3],dbays:[2.6,2.6,2.6],H:3.3,y0:.9,dan:true,dapo:false,ik:true,ov:1.6,parent:K.life,layer:0});
      wall7(14,36,70,36,2.6,{}); wall7(14,36,14,72,2.6,{});
      // 석조전(남서쪽 멀리, 개략 덩어리)
      { const sx=-120, sz=70; tbox(sx,0,sz,52,2.2,34,MB.ASH,2.4); tbox(sx,2.2,sz,48,15,30,MB.ASH,2.6); K.b(sx,17.2,sz,49.5,.9,31.5,MB.STN); hip(sx,18.1,sz,48,30,3.2,MB.SL); }
      const tr=[]; let s=71; const rr=()=>{ s=(s*16807)%2147483647; return s/2147483647; };
      for(let i=0;i<170;i++){ const x=-110+rr()*220, z=-110+rr()*200; if(Math.abs(x)<26&&Math.abs(z)<22) continue; if(z>0&&z<75&&Math.abs(x)<z*.9+12) continue; if(x>14&&x<70&&z>36&&z<72) continue; if(Math.abs(x+120)<32&&Math.abs(z-70)<26) continue; tr.push([x,TR.h(x,z),z,8+rr()*8,rr()<.35?1:0]); }
      for(const [x,z,h] of [[-22,-16,15],[21,-18,14],[-26,6,11],[27,4,12]]) tr.push([x,TR.h(x,z),z,h,0]);
      E.forest(tr,{trunks:true,cast:true,grp:K.life});
      wallsI([[-140,-130,160,-130],[160,-130,160,160]],3.6,K.col(0xd8c6a2,{roughness:1}),{grp:K.life});
      city7(240,800,55,(x,z)=>20+((x*7+z*3)%5+5)%5*10,(x,z)=>true,[0xc9c4b8,0xb7b2a8,0x9aa3aa,0xd6d0c4,0x8f9aa3]);
      K.cur=prev; }
    tidy7(1); K.cur=null; }},
 gongseri:{dims:"1920 착공 · 1922.10.8 축성 · 드비즈 신부 설계(중국인 기술자들이 지음) · 붉은 벽돌 고딕 성당, 정면 가운데 높은 종탑·첨탑 · 회중석 6칸 · 1971 북쪽 제대 쪽 증축으로 T자 평면 · 130여 평 · 1998 충청남도 기념물 · 둘레에 300년 넘은 느티나무·팽나무 보호수",desc:"아산 삽교천 가까운 언덕, 조선 시대 공세창(세곡 창고)이 있던 자리에 선 붉은 벽돌 성당이 공세리성당이에요. 프랑스 출신 드비즈 신부가 직접 설계하고 중국인 기술자들과 함께 지어 1922년 10월에 축성했어요. 정면 가운데에 높은 종탑과 뾰족한 첨탑이 솟고, 붉은 벽돌 벽에 회색 벽돌로 모서리와 띠를 둘렀어요. 옆벽에는 뾰족한 아치 창이 줄지어 있고, 1971년 신자가 늘자 북쪽 제대 쪽을 넓혀 T자 모양이 되었어요. 성당 둘레를 수백 년 된 느티나무와 팽나무가 감싸고 있어 아름다운 성당으로 자주 꼽혀요.",feats:["정면 가운데 종탑과 뾰족한 첨탑","붉은 벽돌 + 회색 벽돌 모서리·띠","옆벽의 뾰족 아치 창과 버팀벽 줄","1971 북쪽 증축으로 된 T자 평면","언덕 위를 감싼 300년 넘은 보호수"],see:["언덕 아래 나무 사이로 보이는 첨탑","정면 종탑과 뾰족 아치 문","옆벽 버팀벽과 창의 리듬"],plan:{"w":60,"d":70,"walls":[[-7,-18,14,36],[-12,-27,24,9]],"notes":[[0,0,"회중석(6칸)"],[0,-22,"제대(1971 증축)"],[0,20,"종탑"]],"grid":3},sec:{"h":28,"d":45,"steps":1},eye:{"az":1.5,"el":0.1,"dist":1.05,"cy":9},thumb:{"c":[0,-3],"y":11,"r":52,"az":1.3,"el":0.22},build(K){
// 출처: 한국민족문화대백과 「공세리성당」(1920 신축 시작, 드비즈 신부 직접 설계, 1922.10.8 축성, 중국인 기술자, 고딕식, 1998.7.28 충남 기념물, 300년 이상 느티나무 2·팽나무 보호수); 전북일보 2024-06-10 「[팔도 건축기행] 충남 아산 공세리 성당」(드비즈 신부 설계·건립, 1922.10.8 완공, 1922년 평면은 트란셉트 없는 긴 凸자형 추정 → 1971 증축으로 T자형, 회중석 6칸, 적색·회색 벽돌 정면, 목재 리브, 350년 넘은 보호수 4그루); 서울신문 2017-10-21 서동철 문화유산기행(고딕 바탕, 신발 벗고 들어가는 성당, 1971 북쪽 제대 증축, 공세창 터 언덕·성벽 흔적, 옛 사제관 박물관); 오늘의 위키 「아산 공세리성당」(130여 평, 1층 적벽돌, 정면 높은 첨탑, 연와조 고딕, 사제관 2층 벽돌)
// 추정: 회중석 36 × 14 m·벽 높이 8 m, 종탑 4.8 m 각·높이(탑 19 m + 첨탑 11.5 m ≈ 31 m), 첨탑 모양(팔각), 1971 증축부 크기(24 × 9 m), 창 모양·개수, 정면 방위(+z=남, 제대가 북쪽), 사제관 위치·크기, 언덕 높이, 나무 위치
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
    // ===== B 근대 키트(이 build 안에서만): 벽돌·화강석 질감 · 서양식 모임지붕(hipG) · 아치 벽(archWall) · 창 줄(winsB) =====
    const BRKT=E.tex('kB_brick',512,(g,N,rr)=>{ g.fillStyle='#d9d2c4'; g.fillRect(0,0,N,N); const rh=N/16, bw=N/8; for(let r=0;r<16;r++){ const off=(r%2)*bw/2; for(let c=-1;c<9;c++){ const x=c*bw+off; const t=rr(); g.fillStyle=t<.3?'#9a4632':t<.6?'#a9533b':t<.85?'#8d3f2d':'#b5634a'; g.fillRect(x+2,r*rh+2,bw-4,rh-4); g.fillStyle='rgba(0,0,0,.08)'; g.fillRect(x+2,r*rh+rh-5,bw-4,3); } } for(let i=0;i<3000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.06)':'rgba(0,0,0,.08)'; g.fillRect(rr()*N,rr()*N,1.5,1.5); } });
    const ASHT=E.tex('kB_ashlar',512,(g,N,rr)=>{ g.fillStyle='#d4cfc4'; g.fillRect(0,0,N,N); const rh=N/6; for(let r=0;r<6;r++){ let x=-rr()*N/3; while(x<N){ const w=N/5+rr()*N/5; const t=rr(); g.fillStyle=t<.3?'#dcd7cc':t<.6?'#cfc9bd':t<.85?'#d6d1c6':'#c7c1b4'; for(const ox of [0,N]) g.fillRect(ox+x+2,r*rh+2,w-3,rh-3); x+=w; } g.fillStyle='rgba(60,55,48,.35)'; g.fillRect(0,r*rh,N,2); } for(let i=0;i<6000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.08)':'rgba(40,36,30,.08)'; g.fillRect(rr()*N,rr()*N,1.3,1.3); } });
    const RUST=E.tex('kB_rust',512,(g,N,rr)=>{ g.fillStyle='#cdc7ba'; g.fillRect(0,0,N,N); const rh=N/4; for(let r=0;r<4;r++){ g.fillStyle=r%2?'#d3cdc1':'#c9c3b6'; g.fillRect(0,r*rh+6,N,rh-12); g.fillStyle='rgba(50,45,38,.55)'; g.fillRect(0,r*rh,N,5); g.fillStyle='rgba(255,255,255,.25)'; g.fillRect(0,r*rh+6,N,3); } for(let i=0;i<6000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.08)':'rgba(40,36,30,.08)'; g.fillRect(rr()*N,rr()*N,1.3,1.3); } });
    const SLT=E.tex('kB_slate',256,(g,N,rr)=>{ g.fillStyle='#3d4247'; g.fillRect(0,0,N,N); const rh=N/10; for(let r=0;r<10;r++){ const off=(r%2)*N/16; for(let c=-1;c<9;c++){ g.fillStyle=rr()<.5?'#474d53':'#41464c'; g.fillRect(c*N/8+off+1,r*rh+1,N/8-2,rh-2); } g.fillStyle='rgba(0,0,0,.35)'; g.fillRect(0,r*rh+rh-2,N,2); } });
    const MB={BRK:E.tmat(BRKT,0x9a4a36,{tint:0xffffff}),ASH:E.tmat(ASHT,0xd2ccc0,{tint:0xffffff,roughness:.9}),RUS:E.tmat(RUST,0xcbc5b8,{tint:0xffffff,roughness:.92}),SL:E.tmat(SLT,0x41464c,{tint:0xffffff,roughness:.75}),
      STN:K.col(0xd8d2c5,{roughness:.88}),STD:K.col(0xb9b2a4,{roughness:.9}),WHT:K.col(0xefebe2,{roughness:.9}),GL:K.col(0x2c3640,{roughness:.25,metalness:.2}),GLF:K.col(0x55636c,{roughness:.3,metalness:.15}),FR:K.col(0xe9e4d8,{roughness:.8}),FRD:K.col(0x4a3d33,{roughness:.8}),CU:K.col(0x4d6a62,{roughness:.6,metalness:.25}),CUD:K.col(0x3a4440,{roughness:.6,metalness:.2}),IRON:K.col(0x2a2c2e,{roughness:.6,metalness:.3}),ASP:K.col(0x5b5d5f,{roughness:.95}),PAV:K.col(0xa9a397,{roughness:.95}),GRS:K.col(0x6e8a4c,{roughness:1}),CLK:K.col(0xf4f1e8,{roughness:.6}),GOLD:K.col(0xc9a24a,{roughness:.45,metalness:.5})};
    // 서양식 모임지붕(직선 평면) — 바닥 중심 x,z, 처마 높이 y, 폭 w(x)·깊이 d(z)·높이 h; w=d면 사모
    const hipG=(w,d,h)=>{ const sw=d>w; const L=sw?d:w, S=sw?w:d, R=Math.max(0,L-S); const a=L/2, b=S/2, r=R/2; const P=sw?(x,y,z)=>[z,y,x]:(x,y,z)=>[x,y,z]; const v=[]; const tri=(p,q,s)=>v.push(...P(...p),...P(...q),...P(...s));
      const A=[-a,0,b],B=[a,0,b],Cq=[a,0,-b],D=[-a,0,-b],R1=[-r,h,0],R2=[r,h,0];
      tri(A,B,R2); tri(A,R2,R1); tri(Cq,D,R1); tri(Cq,R1,R2); tri(B,Cq,R2); tri(D,A,R1);
      const g=new T.BufferGeometry(); const arr=new Float32Array(v); if(sw){ for(let i=0;i<arr.length;i+=9){ const t=[arr[i+3],arr[i+4],arr[i+5]]; arr[i+3]=arr[i+6]; arr[i+4]=arr[i+7]; arr[i+5]=arr[i+8]; arr[i+6]=t[0]; arr[i+7]=t[1]; arr[i+8]=t[2]; } } g.setAttribute('position',new T.BufferAttribute(arr,3)); const uv=new Float32Array(arr.length/3*2); for(let i=0;i<arr.length/3;i++){ uv[i*2]=(arr[i*3]+arr[i*3+2]*.7)/3; uv[i*2+1]=(arr[i*3+1]*1.4+Math.abs(arr[i*3+2])*.3)/3; } g.setAttribute('uv',new T.BufferAttribute(uv,2)); g.computeVertexNormals(); return g; };
    const hip=(x,y,z,w,d,h,mat,ry)=>{ const m=new T.Mesh(hipG(w,d,h),mat||MB.SL); m.position.set(x,y,z); if(ry) m.rotation.y=ry; return put(m); };
    // 아치 구멍 벽(압출) — 중심 x,z, 바닥 y, 폭 W·높이 H·두께 D, arches [[cx, 폭, 꼭대기 높이, 바닥 높이, pointed]] — 정면 +z(ry로 회전)
    const archWall=(x,y,z,W,H,D,arches,mat,ry,tm)=>{ const sh=new T.Shape(); sh.moveTo(-W/2,0); sh.lineTo(W/2,0); sh.lineTo(W/2,H); sh.lineTo(-W/2,H); sh.lineTo(-W/2,0);
      for(const [ax,aw,ah,ab,pt] of (arches||[])){ const r=aw/2, b=ab||0; const hp=new T.Path(); if(pt){ const sp=ah-aw*.75; hp.moveTo(ax-r,b); hp.lineTo(ax-r,sp); hp.quadraticCurveTo(ax-r,sp+aw*.5,ax,ah); hp.quadraticCurveTo(ax+r,sp+aw*.5,ax+r,sp); hp.lineTo(ax+r,b); hp.lineTo(ax-r,b); } else { const sp=ah-r; hp.moveTo(ax-r,b); hp.lineTo(ax-r,sp); hp.absarc(ax,sp,r,Math.PI,0,true); hp.lineTo(ax+r,b); hp.lineTo(ax-r,b); } sh.holes.push(hp); }
      const g=new T.ExtrudeGeometry(sh,{depth:D,bevelEnabled:false,curveSegments:10}); g.translate(0,0,-D/2); const uv=g.attributes.uv, pos=g.attributes.position, nrm=g.attributes.normal; tm=tm||2.4;
      for(let i=0;i<uv.count;i++){ const nx=Math.abs(nrm.getX(i)), nz=Math.abs(nrm.getZ(i)); const px=pos.getX(i), py=pos.getY(i), pz=pos.getZ(i); if(nz>.5) uv.setXY(i,px/tm,py/tm); else if(nx>.5) uv.setXY(i,pz/tm,py/tm); else uv.setXY(i,px/tm,pz/tm); }
      const m=new T.Mesh(g,mat); m.position.set(x,y,z); if(ry) m.rotation.y=ry; return put(m); };
    // 창 줄(인스턴스) — 면 위 창: list [x,y,z,ry,w,h] → 어두운 유리(살짝 들어감) + 밝은 창틀 + 창턱
    const winsB=(list,o)=>{ o=o||{}; const gl=[],fr=[],sl=[],ln=[]; const dp=o.dp||.12; list.forEach(([x,y,z,ry,w,h])=>{ const s=Math.sin(ry||0), c=Math.cos(ry||0); const off=(k)=>[x+s*k,z+c*k];
        const [gx,gz]=off(.02); gl.push([gx,y,gz,ry||0,w,h,.06]); const [fx,fz]=off(dp*.5); if(o.transom!==false) fr.push([fx,y+h*.62,fz,ry||0,w,.08,.06]); if(w>1.0) fr.push([fx,y,fz,ry||0,.07,h,.06]);
        if(o.sill!==false){ const [sx,sz]=off(dp+.06); sl.push([sx,y-.14,sz,ry||0,w+.3,.14,.22]); }
        if(o.lintel){ const [lx,lz]=off(dp+.04); ln.push([lx,y+h,lz,ry||0,w+.5,o.lintel,.16]); } });
      const b1=boxG(1,1,1); inst(b1,o.glass||MB.GL,gl,false,o.grp); inst(b1,o.frame||MB.FR,fr,false,o.grp); if(sl.length) inst(b1,o.sillMat||MB.STN,sl,false,o.grp); if(ln.length) inst(b1,o.lintelMat||MB.STN,ln,false,o.grp); };
    // 사람(작게) — 배경 생동감: [x,z,ry]
    const peopleB=(list,y)=>{ const it=list.map(([x,z,ry],i)=>[x,y||0,z,ry||0,.5,1.7,.35]); inst(boxG(1,1,1),K.M.people||K.col(0x6b6e74),it,true,K.life); };
    // ===== K7 B 추가: 면 UV · 박공지붕(벽 삼각 + 지붕 판 둘) · 쇠창살 =====
    const uvP=(g,tm)=>{ const uv=g.attributes.uv,pos=g.attributes.position,nrm=g.attributes.normal; for(let i=0;i<uv.count;i++){ const nx=Math.abs(nrm.getX(i)),ny=Math.abs(nrm.getY(i)),nz=Math.abs(nrm.getZ(i)); const px=pos.getX(i),py=pos.getY(i),pz=pos.getZ(i); if(ny>=nx&&ny>=nz) uv.setXY(i,px/tm,pz/tm); else if(nz>nx) uv.setXY(i,px/tm,py/tm); else uv.setXY(i,pz/tm,py/tm); } };
    const gableRoof=(x,y,z,L,S,h,wm,rm,ry,ov)=>{ ov=ov===undefined?.6:ov; const g=new T.Group(); const sh=new T.Shape(); sh.moveTo(-S/2,0); sh.lineTo(S/2,0); sh.lineTo(0,h); sh.lineTo(-S/2,0); const pg=new T.ExtrudeGeometry(sh,{depth:L,bevelEnabled:false}); pg.translate(0,0,-L/2); pg.rotateY(Math.PI/2); uvP(pg,2.4); g.add(new T.Mesh(pg,wm));
      const a=Math.atan2(h,S/2), sl=Math.hypot(S/2,h)+ov/Math.cos(a); for(const s of [-1,1]){ const sg=new T.BoxGeometry(L+2*ov,.18,sl); uvP(sg,3); const m=new T.Mesh(sg,rm); const ez=s*(S/2+ov), ey=-ov*Math.tan(a); m.position.set(0,(ey+h)/2+.1*Math.cos(a),ez/2+s*.1*Math.sin(a)); m.rotation.x=s*a; g.add(m); }
      g.position.set(x,y,z); g.rotation.y=ry||0; g.traverse(m=>{ if(m.isMesh){ m.castShadow=true; m.receiveShadow=true; } }); (K.cur||K.layer(0)).add(g); return g; };

    K.layer(0);
    { const L=K.life; L.children.forEach(o=>{ if(Math.hypot(o.position.x,o.position.z)<40) o.visible=false; }); }
    // 언덕: 성당 마당은 평평, 둘레로 내려가는 비탈(공세창 터 언덕)
    const TR=site7({flat:[-34,34,-40,36],R:2400,ramp:200,base:(x,z)=>{ const d=Math.hypot(x*.9,z*.75)-48; return -Math.min(14,Math.max(0,d)*.16); },hills:[[-900,-1400,700,300,140,1.2],[800,-1800,600,360,160,1.3]],
      groundC:(x,z,n)=>[.45+.03*n,.5+.04*n,.34+.02*n],forest:{R:2000,sp:14,minH:-30,clear:60,dens:.45,h:10,hv:6}});
    const BRK=MB.BRK, GRB=K.col(0x8f8c86,{roughness:.9}), SL=MB.SL, DK=K.col(0x2a2d31,{roughness:.6}), TRIM=K.col(0xd8d2c5,{roughness:.88});
    const NW=14, NL=36, WH=8.2, B0=.6, zf=NL/2;
    // 기단 + 앞 계단
    tbox(0,-.6,-4,NW+1.2,B0+.6,NL+9+1.2,MB.ASH,2.4); tbox(0,-.6,-22.5,25.2,B0+.6,10.2,MB.ASH,2.4); stairs7(0,zf+.6,5,B0,4,0,MB.STN);
    // 회중석 안(어둡게 — 창 구멍이 읽히게)
    K.b(0,B0,-1,NW-1.4,WH-.3,NL-1.6,DK);
    // 옆벽: 뾰족 아치 창 6칸
    const bays=6, bw=NL/bays;
    for(const s of [-1,1]){ const holes=[]; for(let i=0;i<bays;i++){ const zc=-NL/2+(i+.5)*bw; holes.push([zc,1.5,6.3,2.0,1]); } archWall(s*(NW/2-.3),B0,0,NL,WH,.6,holes,BRK,Math.PI/2,2.4); }
    // 뒤벽(회중석 북쪽 끝은 증축부와 이어짐) · 앞벽(종탑 양옆)
    tbox(0,B0,zf-.3,NW,WH,.6,BRK,2.4);
    // 회색 벽돌 띠·버팀벽(모서리·칸마다)
    for(const y of [B0+.0,B0+2.0,B0+WH-.5]) K.b(0,y,-1,NW+.12,.3,NL+.1,GRB);
    { const bt=[], bc=[]; for(let i=0;i<=bays;i++){ const z=-NL/2+i*bw; for(const s of [-1,1]){ bt.push([s*(NW/2+.35),B0,z,0,.7,WH-1.2,.9]); bc.push([s*(NW/2+.25),B0+WH-1.2,z,0,.5,.9,.8]); } }
      inst(boxG(1,1,1),GRB,bt,true); inst(boxG(1,1,1),GRB,bc,false); }
    // 창 유리·창 테(회색 벽돌 아치 테)
    { const tg=[]; for(let i=0;i<bays;i++){ const zc=-NL/2+(i+.5)*bw; for(const s of [-1,1]){ const g=new T.TorusGeometry(.82,.14,5,12,Math.PI); g.rotateY(Math.PI/2); g.translate(s*(NW/2+.02),B0+6.3-.75,zc); tg.push(g); const ss=new T.BoxGeometry(.3,.14,1.9); ss.translate(s*(NW/2+.05),B0+1.95,zc); tg.push(ss); } } merge(tg,GRB,false); }
    // 지붕: 회중석 박공(슬레이트, 남북 방향) · 증축부 박공(동서 방향)
    gableRoof(0,B0+WH,-1,NL+.4,NW,5.6,BRK,SL,Math.PI/2,.7);
    // 1971 증축부(T자 가로) — 같은 벽돌
    { const zc=-NL/2-4.5, TW=24, TD=9; tbox(0,B0,zc,TW,WH,TD,BRK,2.4); for(const y of [B0+2.0,B0+WH-.5]) K.b(0,y,zc,TW+.12,.3,TD+.12,GRB);
      winsB([[-8.5,B0+2.2,zc+TD/2,0,1.3,3.6],[8.5,B0+2.2,zc+TD/2,0,1.3,3.6],[-12,B0+2.2,zc,-Math.PI/2,1.3,3.6],[12,B0+2.2,zc,Math.PI/2,1.3,3.6],[-5,B0+2.2,zc-TD/2,Math.PI,1.3,3.6],[5,B0+2.2,zc-TD/2,Math.PI,1.3,3.6]],{sill:true,sillMat:GRB,frame:GRB,transom:false});
      gableRoof(0,B0+WH,zc,TW+.4,TD,4.4,BRK,SL,0,.6);
      // 제대 뒤 작은 앱스(반원 — 추정)
      const ap=new T.CylinderGeometry(3.6,3.6,WH-1.2,20,1,false,Math.PI/2,Math.PI); ap.translate(0,B0+(WH-1.2)/2,zc-TD/2); uvP(ap,2.4); put(new T.Mesh(ap,BRK)); const ac=new T.ConeGeometry(4.0,3,20,1,false,Math.PI/2,Math.PI); ac.translate(0,B0+WH-1.2+1.5,zc-TD/2); put(new T.Mesh(ac,SL)); }
    // 정면 종탑: 네모 벽돌 탑 + 회색 모서리 + 뾰족 아치 문·창 + 종실 창 + 팔각 첨탑
    K.layer(1);
    { const ts=5.0, tz=zf+1.4, th=B0+19; tbox(0,B0,tz,ts,th-B0,ts,BRK,2.4);
      const qn=[]; for(const sx of [-1,1]) for(const sz of [-1,1]) qn.push([sx*(ts/2+.05),B0,tz+sz*(ts/2+.05),0,.6,th-B0-.2,.6]); inst(boxG(1,1,1),GRB,qn,true);
      for(const y of [B0+5.2,B0+11.4,th-2.0]) K.b(0,y,tz,ts+.3,.35,ts+.3,GRB); K.b(0,th-.2,tz,ts+.6,.5,ts+.6,GRB);
      // 탑 양옆 작은 버팀벽 → 정면 벽 모서리
      for(const s of [-1,1]){ K.b(s*(NW/2+.35),B0,zf+.2,.9,WH-1.0,.9,GRB); const p=new T.ConeGeometry(.5,1.6,4); p.rotateY(Math.PI/4); p.translate(s*(NW/2+.35),B0+WH-1.0+.8,zf+.2); put(new T.Mesh(p,GRB)); }
      // 정문(뾰족 아치) + 위 둥근 창(장미창 자리)
      archWall(0,B0,tz+ts/2+.05,ts-.4,6.0,.3,[[0,2.4,5.2,0,1]],GRB,0,2.4); K.b(0,B0,tz+ts/2-.15,2.3,4.4,.1,K.col(0x4a3324,{roughness:.8}));
      { const rw=new T.CylinderGeometry(1.0,1.0,.2,24); rw.rotateX(Math.PI/2); rw.translate(0,B0+8.6,tz+ts/2+.06); put(new T.Mesh(rw,MB.GL)); const rr=new T.TorusGeometry(1.05,.16,6,24); rr.translate(0,B0+8.6,tz+ts/2+.1); put(new T.Mesh(rr,GRB)); }
      // 앞벽 양옆 뾰족 창
      winsB([[-4.4,B0+2.4,zf,0,1.2,3.4],[4.4,B0+2.4,zf,0,1.2,3.4]],{sill:true,sillMat:GRB,frame:GRB,transom:false});
      // 탑 몸 창(작은 뾰족창)·종실 창(네 면 2개씩, 어두운 루버)
      const tw=[]; for(const [ry,ox,oz] of [[0,0,1],[Math.PI/2,1,0],[-Math.PI/2,-1,0],[Math.PI,0,-1]]){ for(const dx of [-.7,.7]) tw.push([ox*ts/2+(oz?dx:0),th-6.2,tz+oz*ts/2+(ox?dx:0),ry,.75,3.0]); }
      winsB(tw,{sill:true,sillMat:GRB,frame:GRB,transom:false});
      // 첨탑: 팔각 뾰족(슬레이트) + 네 귀 작은 뾰족탑 + 십자가
      const sp=new T.ConeGeometry(ts*.62,11.5,8); sp.rotateY(Math.PI/8); sp.translate(0,th+.3+5.75,tz); put(new T.Mesh(sp,SL));
      for(const sx of [-1,1]) for(const sz of [-1,1]){ const p=new T.ConeGeometry(.42,2.4,4); p.rotateY(Math.PI/4); p.translate(sx*(ts/2-.05),th+.3+1.2,tz+sz*(ts/2-.05)); put(new T.Mesh(p,GRB)); }
      const ty=th+.3+11.5; K.b(0,ty,tz,.14,1.9,.14,MB.IRON); K.b(0,ty+1.2,tz,.9,.14,.14,MB.IRON); }
    // ---- 언덕 마당·사제관·보호수·마을 ----
    { const prev=K.cur; K.cur=K.life;
      flat7(0,28,24,16,.035,MB.PAV,3); flat7(0,52,5,34,.03,MB.PAV,3); flat7(-22,0,14,60,.03,MB.GRS,4); flat7(22,0,14,60,.03,MB.GRS,4);
      // 옛 사제관(지금 박물관 — 2층 벽돌, 위치·크기 추정): 성당 동쪽
      { const px=30, pz=-14; tbox(px,0,pz,10,7.2,16,BRK,2.4); K.b(px,3.4,pz,10.2,.25,16.2,GRB); hip(px,7.2,pz,11,17,3,SL);
        const pw=[]; for(let j=0;j<4;j++){ const z=pz-6+j*4; pw.push([px-5,1.0,z,-Math.PI/2,1.1,1.9]); pw.push([px-5,4.4,z,-Math.PI/2,1.1,1.9]); } winsB(pw,{sill:true,sillMat:GRB,frame:TRIM,grp:K.life}); }
      // 보호수: 큰 느티나무·팽나무(줄기 굵고 수관 넓게)
      const big=[[-30,8,22],[31,6,21],[-26,-8,20],[-20,-34,19],[22,-36,18],[-34,40,17],[36,44,18]];
      E.forest(big.map(([x,z,h],i)=>[x,0,z,h,i%3===2?1:0,undefined,1.35]),{trunks:true,cast:true,grp:K.life});
      const tr=[]; let s=83; const rr=()=>{ s=(s*16807)%2147483647; return s/2147483647; };
      for(let i=0;i<220;i++){ const a=rr()*6.283, d=44+rr()*80, x=Math.cos(a)*d, z=Math.sin(a)*d; if(z>20&&Math.abs(x)<z*.7) continue; tr.push([x,TR.h(x,z),z,9+rr()*7,rr()<.4?1:0]); }
      E.forest(tr,{trunks:true,cast:false,grp:K.life});
      // 아래 마을(낮은 집 덩어리)
      const vl=[]; let s2=17; const r2=()=>{ s2=(s2*16807)%2147483647; return s2/2147483647; };
      for(let i=0;i<70;i++){ const a=r2()*6.283, d=150+r2()*300, x=Math.cos(a)*d, z=Math.sin(a)*d; vl.push([x,z,8+r2()*8,7+r2()*6,3+r2()*4,[0xc9c4b8,0xb7b2a8,0xd6d0c4,0x9aa3aa][i%4]]); }
      blocks7(vl.map(v=>[v[0],v[1],v[2],v[3],v[4],v[5]]),-12);
      K.cur=prev; }
    tidy7(1); K.cur=null; }},
 salvationarmy:{dims:"1926 건립 기획 · 1927.11 착공 · 1928 준공 · 1985년까지 구세군사관학교 · 1959 증·개축 · 2002.3.5 서울특별시 기념물 · 2019 뒤쪽 확장 → 정동1928 아트센터(2019.10 개관) · 붉은 벽돌 2층 · 山자형 평면 · 좌우 대칭 · 가운데 현관 투스칸식 기둥 4개와 삼각 박공 · 2층 강당 해머빔 목조 지붕틀",desc:"덕수궁 돌담길 끝 정동에 선 붉은 벽돌 2층 건물이 옛 구세군 중앙회관이에요. 1928년 구세군 사관을 기르는 학교이자 선교 본부로 지었고, 1985년까지 사관학교로 썼어요. 위에서 보면 '山' 자처럼 가운데와 양 끝이 앞으로 나온 좌우 대칭 건물이고, 가운데 현관에 굵은 투스칸식 기둥 네 개와 삼각 박공을 세워 당당한 얼굴을 만들었어요. 2층 강당에는 중세 영국식 해머빔 나무 지붕틀이 남아 있어요. 2019년 뒤쪽을 넓혀 공연·전시를 여는 정동1928 아트센터가 되었어요.",feats:["가운데 현관의 투스칸식 기둥 네 개와 삼각 박공","가운데와 양 끝이 앞으로 나온 山자형 평면","붉은 벽돌 벽과 밝은 돌 띠·창 테","2층 강당의 해머빔 나무 지붕틀(안)","2019 뒤쪽 확장 — 정동1928 아트센터"],see:["정동길 쪽 앞마당에서 본 대칭 정면","기둥 사이 계단과 유리문","양 끝 날개와 가운데 박공이 만드는 山자 실루엣"],plan:{"w":60,"d":44,"walls":[[-22,-8,44,15],[-22,7,9,4],[13,7,9,4],[-6,7,12,4]],"notes":[[0,0,"강당(2층)"],[0,10,"현관(기둥 4)"],[0,-14,"2019 확장"]],"grid":3},sec:{"h":16,"d":19,"steps":2},eye:{"az":1.5,"el":0.07,"dist":1.2,"cy":6},thumb:{"c":[0,0],"y":6,"r":27,"az":1.25,"el":0.18},build(K){
// 출처: 서울시 미디어허브 「근대건축물 구세군중앙회관 전면 개방…」(1928 완공, 좌우대칭 외관·입구의 거대한 기둥·정면 중앙 박공, 2층 다목적홀 해머빔 구조, 서울시기념물 제20호); 서울시 미디어허브 「건축도 보고 문화생활도 즐기고! 재탄생한 근대 건축물 6곳」(2층, 중앙현관 투스칸식 기둥 4개, 2층 강당 망치형 보 목조 트러스, '山'자형 평면 신고전주의, 2019 확장으로 정동1928아트센터); 서울시 미디어허브 「[사진] 고풍스러운 분위기의 '정동1928아트센터'」(빨간 벽돌·유리문, 좌우 대칭 현관, 중앙 상부 삼각 박공); 나무위키 「정동1928 아트센터」(덕수궁길 130, 1926 기획·1927.11 착공·1928 완공, 1985년까지 사관학교, 1959 증·개축, 2002.3.5 기념물, 2019.10.4 개관, 후면 확장); 한국민족문화대백과 「구세군사관학교」(1928 정동 신축, 미국 구세군 헌금)
// 추정: 전체 폭 44 m·깊이 15 m, 날개(9 m 폭·4 m 돌출)·현관(12 m 폭) 크기, 층고(반지하 기단 1.2 m + 4.4 m × 2), 기둥 높이(2층 높이를 꿰는 큰 기둥 — '거대한 기둥'으로 해석), 지붕 형식(낮은 모임지붕·회색), 창 개수·모양, 2019 확장부 모양·크기, 정면 방위(+z), 앞마당·길·덕수궁 돌담 위치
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
    // ===== B 근대 키트(이 build 안에서만): 벽돌·화강석 질감 · 서양식 모임지붕(hipG) · 아치 벽(archWall) · 창 줄(winsB) =====
    const BRKT=E.tex('kB_brick',512,(g,N,rr)=>{ g.fillStyle='#d9d2c4'; g.fillRect(0,0,N,N); const rh=N/16, bw=N/8; for(let r=0;r<16;r++){ const off=(r%2)*bw/2; for(let c=-1;c<9;c++){ const x=c*bw+off; const t=rr(); g.fillStyle=t<.3?'#9a4632':t<.6?'#a9533b':t<.85?'#8d3f2d':'#b5634a'; g.fillRect(x+2,r*rh+2,bw-4,rh-4); g.fillStyle='rgba(0,0,0,.08)'; g.fillRect(x+2,r*rh+rh-5,bw-4,3); } } for(let i=0;i<3000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.06)':'rgba(0,0,0,.08)'; g.fillRect(rr()*N,rr()*N,1.5,1.5); } });
    const ASHT=E.tex('kB_ashlar',512,(g,N,rr)=>{ g.fillStyle='#d4cfc4'; g.fillRect(0,0,N,N); const rh=N/6; for(let r=0;r<6;r++){ let x=-rr()*N/3; while(x<N){ const w=N/5+rr()*N/5; const t=rr(); g.fillStyle=t<.3?'#dcd7cc':t<.6?'#cfc9bd':t<.85?'#d6d1c6':'#c7c1b4'; for(const ox of [0,N]) g.fillRect(ox+x+2,r*rh+2,w-3,rh-3); x+=w; } g.fillStyle='rgba(60,55,48,.35)'; g.fillRect(0,r*rh,N,2); } for(let i=0;i<6000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.08)':'rgba(40,36,30,.08)'; g.fillRect(rr()*N,rr()*N,1.3,1.3); } });
    const RUST=E.tex('kB_rust',512,(g,N,rr)=>{ g.fillStyle='#cdc7ba'; g.fillRect(0,0,N,N); const rh=N/4; for(let r=0;r<4;r++){ g.fillStyle=r%2?'#d3cdc1':'#c9c3b6'; g.fillRect(0,r*rh+6,N,rh-12); g.fillStyle='rgba(50,45,38,.55)'; g.fillRect(0,r*rh,N,5); g.fillStyle='rgba(255,255,255,.25)'; g.fillRect(0,r*rh+6,N,3); } for(let i=0;i<6000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.08)':'rgba(40,36,30,.08)'; g.fillRect(rr()*N,rr()*N,1.3,1.3); } });
    const SLT=E.tex('kB_slate',256,(g,N,rr)=>{ g.fillStyle='#3d4247'; g.fillRect(0,0,N,N); const rh=N/10; for(let r=0;r<10;r++){ const off=(r%2)*N/16; for(let c=-1;c<9;c++){ g.fillStyle=rr()<.5?'#474d53':'#41464c'; g.fillRect(c*N/8+off+1,r*rh+1,N/8-2,rh-2); } g.fillStyle='rgba(0,0,0,.35)'; g.fillRect(0,r*rh+rh-2,N,2); } });
    const MB={BRK:E.tmat(BRKT,0x9a4a36,{tint:0xffffff}),ASH:E.tmat(ASHT,0xd2ccc0,{tint:0xffffff,roughness:.9}),RUS:E.tmat(RUST,0xcbc5b8,{tint:0xffffff,roughness:.92}),SL:E.tmat(SLT,0x41464c,{tint:0xffffff,roughness:.75}),
      STN:K.col(0xd8d2c5,{roughness:.88}),STD:K.col(0xb9b2a4,{roughness:.9}),WHT:K.col(0xefebe2,{roughness:.9}),GL:K.col(0x2c3640,{roughness:.25,metalness:.2}),GLF:K.col(0x55636c,{roughness:.3,metalness:.15}),FR:K.col(0xe9e4d8,{roughness:.8}),FRD:K.col(0x4a3d33,{roughness:.8}),CU:K.col(0x4d6a62,{roughness:.6,metalness:.25}),CUD:K.col(0x3a4440,{roughness:.6,metalness:.2}),IRON:K.col(0x2a2c2e,{roughness:.6,metalness:.3}),ASP:K.col(0x5b5d5f,{roughness:.95}),PAV:K.col(0xa9a397,{roughness:.95}),GRS:K.col(0x6e8a4c,{roughness:1}),CLK:K.col(0xf4f1e8,{roughness:.6}),GOLD:K.col(0xc9a24a,{roughness:.45,metalness:.5})};
    // 서양식 모임지붕(직선 평면) — 바닥 중심 x,z, 처마 높이 y, 폭 w(x)·깊이 d(z)·높이 h; w=d면 사모
    const hipG=(w,d,h)=>{ const sw=d>w; const L=sw?d:w, S=sw?w:d, R=Math.max(0,L-S); const a=L/2, b=S/2, r=R/2; const P=sw?(x,y,z)=>[z,y,x]:(x,y,z)=>[x,y,z]; const v=[]; const tri=(p,q,s)=>v.push(...P(...p),...P(...q),...P(...s));
      const A=[-a,0,b],B=[a,0,b],Cq=[a,0,-b],D=[-a,0,-b],R1=[-r,h,0],R2=[r,h,0];
      tri(A,B,R2); tri(A,R2,R1); tri(Cq,D,R1); tri(Cq,R1,R2); tri(B,Cq,R2); tri(D,A,R1);
      const g=new T.BufferGeometry(); const arr=new Float32Array(v); if(sw){ for(let i=0;i<arr.length;i+=9){ const t=[arr[i+3],arr[i+4],arr[i+5]]; arr[i+3]=arr[i+6]; arr[i+4]=arr[i+7]; arr[i+5]=arr[i+8]; arr[i+6]=t[0]; arr[i+7]=t[1]; arr[i+8]=t[2]; } } g.setAttribute('position',new T.BufferAttribute(arr,3)); const uv=new Float32Array(arr.length/3*2); for(let i=0;i<arr.length/3;i++){ uv[i*2]=(arr[i*3]+arr[i*3+2]*.7)/3; uv[i*2+1]=(arr[i*3+1]*1.4+Math.abs(arr[i*3+2])*.3)/3; } g.setAttribute('uv',new T.BufferAttribute(uv,2)); g.computeVertexNormals(); return g; };
    const hip=(x,y,z,w,d,h,mat,ry)=>{ const m=new T.Mesh(hipG(w,d,h),mat||MB.SL); m.position.set(x,y,z); if(ry) m.rotation.y=ry; return put(m); };
    // 아치 구멍 벽(압출) — 중심 x,z, 바닥 y, 폭 W·높이 H·두께 D, arches [[cx, 폭, 꼭대기 높이, 바닥 높이, pointed]] — 정면 +z(ry로 회전)
    const archWall=(x,y,z,W,H,D,arches,mat,ry,tm)=>{ const sh=new T.Shape(); sh.moveTo(-W/2,0); sh.lineTo(W/2,0); sh.lineTo(W/2,H); sh.lineTo(-W/2,H); sh.lineTo(-W/2,0);
      for(const [ax,aw,ah,ab,pt] of (arches||[])){ const r=aw/2, b=ab||0; const hp=new T.Path(); if(pt){ const sp=ah-aw*.75; hp.moveTo(ax-r,b); hp.lineTo(ax-r,sp); hp.quadraticCurveTo(ax-r,sp+aw*.5,ax,ah); hp.quadraticCurveTo(ax+r,sp+aw*.5,ax+r,sp); hp.lineTo(ax+r,b); hp.lineTo(ax-r,b); } else { const sp=ah-r; hp.moveTo(ax-r,b); hp.lineTo(ax-r,sp); hp.absarc(ax,sp,r,Math.PI,0,true); hp.lineTo(ax+r,b); hp.lineTo(ax-r,b); } sh.holes.push(hp); }
      const g=new T.ExtrudeGeometry(sh,{depth:D,bevelEnabled:false,curveSegments:10}); g.translate(0,0,-D/2); const uv=g.attributes.uv, pos=g.attributes.position, nrm=g.attributes.normal; tm=tm||2.4;
      for(let i=0;i<uv.count;i++){ const nx=Math.abs(nrm.getX(i)), nz=Math.abs(nrm.getZ(i)); const px=pos.getX(i), py=pos.getY(i), pz=pos.getZ(i); if(nz>.5) uv.setXY(i,px/tm,py/tm); else if(nx>.5) uv.setXY(i,pz/tm,py/tm); else uv.setXY(i,px/tm,pz/tm); }
      const m=new T.Mesh(g,mat); m.position.set(x,y,z); if(ry) m.rotation.y=ry; return put(m); };
    // 창 줄(인스턴스) — 면 위 창: list [x,y,z,ry,w,h] → 어두운 유리(살짝 들어감) + 밝은 창틀 + 창턱
    const winsB=(list,o)=>{ o=o||{}; const gl=[],fr=[],sl=[],ln=[]; const dp=o.dp||.12; list.forEach(([x,y,z,ry,w,h])=>{ const s=Math.sin(ry||0), c=Math.cos(ry||0); const off=(k)=>[x+s*k,z+c*k];
        const [gx,gz]=off(.02); gl.push([gx,y,gz,ry||0,w,h,.06]); const [fx,fz]=off(dp*.5); if(o.transom!==false) fr.push([fx,y+h*.62,fz,ry||0,w,.08,.06]); if(w>1.0) fr.push([fx,y,fz,ry||0,.07,h,.06]);
        if(o.sill!==false){ const [sx,sz]=off(dp+.06); sl.push([sx,y-.14,sz,ry||0,w+.3,.14,.22]); }
        if(o.lintel){ const [lx,lz]=off(dp+.04); ln.push([lx,y+h,lz,ry||0,w+.5,o.lintel,.16]); } });
      const b1=boxG(1,1,1); inst(b1,o.glass||MB.GL,gl,false,o.grp); inst(b1,o.frame||MB.FR,fr,false,o.grp); if(sl.length) inst(b1,o.sillMat||MB.STN,sl,false,o.grp); if(ln.length) inst(b1,o.lintelMat||MB.STN,ln,false,o.grp); };
    // 사람(작게) — 배경 생동감: [x,z,ry]
    const peopleB=(list,y)=>{ const it=list.map(([x,z,ry],i)=>[x,y||0,z,ry||0,.5,1.7,.35]); inst(boxG(1,1,1),K.M.people||K.col(0x6b6e74),it,true,K.life); };
    // ===== K7 B 추가: 면 UV · 박공지붕(벽 삼각 + 지붕 판 둘) · 쇠창살 =====
    const uvP=(g,tm)=>{ const uv=g.attributes.uv,pos=g.attributes.position,nrm=g.attributes.normal; for(let i=0;i<uv.count;i++){ const nx=Math.abs(nrm.getX(i)),ny=Math.abs(nrm.getY(i)),nz=Math.abs(nrm.getZ(i)); const px=pos.getX(i),py=pos.getY(i),pz=pos.getZ(i); if(ny>=nx&&ny>=nz) uv.setXY(i,px/tm,pz/tm); else if(nz>nx) uv.setXY(i,px/tm,py/tm); else uv.setXY(i,pz/tm,py/tm); } };
    const gableRoof=(x,y,z,L,S,h,wm,rm,ry,ov)=>{ ov=ov===undefined?.6:ov; const g=new T.Group(); const sh=new T.Shape(); sh.moveTo(-S/2,0); sh.lineTo(S/2,0); sh.lineTo(0,h); sh.lineTo(-S/2,0); const pg=new T.ExtrudeGeometry(sh,{depth:L,bevelEnabled:false}); pg.translate(0,0,-L/2); pg.rotateY(Math.PI/2); uvP(pg,2.4); g.add(new T.Mesh(pg,wm));
      const a=Math.atan2(h,S/2), sl=Math.hypot(S/2,h)+ov/Math.cos(a); for(const s of [-1,1]){ const sg=new T.BoxGeometry(L+2*ov,.18,sl); uvP(sg,3); const m=new T.Mesh(sg,rm); const ez=s*(S/2+ov), ey=-ov*Math.tan(a); m.position.set(0,(ey+h)/2+.1*Math.cos(a),ez/2+s*.1*Math.sin(a)); m.rotation.x=s*a; g.add(m); }
      g.position.set(x,y,z); g.rotation.y=ry||0; g.traverse(m=>{ if(m.isMesh){ m.castShadow=true; m.receiveShadow=true; } }); (K.cur||K.layer(0)).add(g); return g; };

    K.layer(0);
    { const L=K.life; L.children.forEach(o=>{ if(Math.hypot(o.position.x,o.position.z)<30) o.visible=false; }); }
    const TR=site7({flat:[-60,60,-50,60],R:2400,ramp:240,hills:[[-700,-1500,640,420,240,1.2],[600,-2000,560,480,230,1.3]],
      groundC:(x,z,n)=>[.55+.03*n,.53+.03*n,.48+.03*n],forest:{R:2200,sp:18,minH:30,dens:.8,h:11,hv:6}});
    const BRK=MB.BRK, TRIM=K.col(0xe6e0d2,{roughness:.85}), STN=MB.STN, RF=K.col(0x50575c,{roughness:.65,metalness:.2}), COLM=K.col(0xf1ede4,{roughness:.8});
    const W=44, D=15, B0=1.2, H1=4.4, H2=4.4, HT=B0+H1+H2, zb=-.5;
    // 본체(가운데 긴 동)
    tbox(0,0,zb,W,B0,D,MB.ASH,2.4); tbox(0,B0,zb,W,H1+H2,D,BRK,2.4);
    // 양 끝 날개(앞으로 4 m) · 가운데 현관 매스(앞으로 4 m)
    const wingW=9, pr=4, zF=zb+D/2;
    for(const s of [-1,1]){ const cx=s*(W/2-wingW/2); tbox(cx,0,zF+pr/2,wingW,B0,pr,MB.ASH,2.4); tbox(cx,B0,zF+pr/2,wingW,H1+H2,pr,BRK,2.4); }
    const PW=12; tbox(0,0,zF+pr/2,PW,B0,pr,MB.ASH,2.4); tbox(0,B0,zF+pr/2-.6,PW,H1+H2,pr-1.2,BRK,2.4);
    // 띠: 기단 위 물끊기·층 띠·처마 코니스(밝은 돌)
    const bandAll=(y,h,dp)=>{ K.b(0,y,zb,W+dp,h,D+dp,TRIM); for(const s of [-1,1]) K.b(s*(W/2-wingW/2),y,zF+pr/2,wingW+dp,h,pr+dp,TRIM); };
    bandAll(B0-.05,.25,.2); bandAll(B0+H1-.1,.28,.16); bandAll(HT-.3,.5,.6); bandAll(HT+.2,.3,.9);
    // 모서리 돌 띠(날개 귀)
    { const q=[]; for(const s of [-1,1]) for(const ex of [W/2-.25,W/2-wingW+.25]) q.push([s*ex,B0,zF+pr-.2,0,.55,H1+H2-.3,.5]); inst(boxG(1,1,1),TRIM,q,false); }
    // 창: 1층·2층 세로 긴 오르내리창(밝은 창 테·인방), 반지하 작은 창
    { const L=[]; const xs=[]; for(let i=0;i<5;i++) xs.push(-W/2+wingW+1.9+i*2.6); xs.forEach(x=>{ for(const s of [-1,1]){ L.push([s*Math.abs(x),B0+.9,zF,0,1.3,2.5]); L.push([s*Math.abs(x),B0+H1+.8,zF,0,1.3,2.4]); } });
      for(const s of [-1,1]){ const cx=s*(W/2-wingW/2); for(const dx of [-2.2,0,2.2]){ L.push([cx+dx,B0+.9,zF+pr,0,1.2,2.5]); L.push([cx+dx,B0+H1+.8,zF+pr,0,1.2,2.4]); } for(const dz of [-4.5,0,4.5]){ L.push([s*W/2,B0+.9,zb+dz,s*Math.PI/2,1.2,2.5]); L.push([s*W/2,B0+H1+.8,zb+dz,s*Math.PI/2,1.2,2.4]); } }
      for(let i=0;i<11;i++){ const x=-W/2+2+i*4; L.push([x,B0+.9,zb-D/2,Math.PI,1.3,2.5]); L.push([x,B0+H1+.8,zb-D/2,Math.PI,1.3,2.4]); }
      winsB(L,{lintel:.32,lintelMat:TRIM,sillMat:TRIM,frame:COLM});
      const bs=[]; xs.forEach(x=>{ for(const s of [-1,1]) bs.push([s*Math.abs(x),.3,zF,0,1.0,.55]); }); winsB(bs,{sill:false,transom:false,frame:COLM}); }
    // 지붕: 본체 낮은 모임지붕 + 날개 모임지붕
    hip(0,HT+.5,zb,W+.6,D+.6,4.0,RF); for(const s of [-1,1]) hip(s*(W/2-wingW/2),HT+.5,zF+pr/2-1,wingW+.6,pr+2.6,3.0,RF);
    // 가운데 현관: 계단 + 투스칸 기둥 4(2층을 꿰는 큰 기둥) + 엔타블러처 + 삼각 박공
    K.layer(1);
    { const zc=zF+pr-.2, colH=H1+H2-1.0, cx=[-4.2,-1.4,1.4,4.2];
      tbox(0,0,zc+1.6,PW+.6,B0,3.6,MB.ASH,2.4); stairs7(0,zc+3.4,7,B0,6,0,STN);
      inst(cylG(.42,colH,18,.36),COLM,cx.map(x=>[x,B0+.35,zc+2.6]),true);
      inst(boxG(1.05,.35,1.05),STN,cx.map(x=>[x,B0,zc+2.6]),false); inst(boxG(1.0,.3,1.0),COLM,cx.map(x=>[x,B0+.35+colH,zc+2.6]),false);
      K.b(0,B0+.65+colH,zc+1.6,PW+.4,1.0,4.0,TRIM); K.b(0,B0+1.65+colH,zc+1.6,PW+1.0,.35,4.6,TRIM);
      // 삼각 박공(밝은 회벽 tympanum + 돌 테)
      const pg=new T.Shape(); pg.moveTo(-PW/2-.5,0); pg.lineTo(PW/2+.5,0); pg.lineTo(0,3.0); pg.lineTo(-PW/2-.5,0); const g=new T.ExtrudeGeometry(pg,{depth:4.6,bevelEnabled:false}); g.translate(0,B0+2.0+colH,zc+1.6-2.3); put(new T.Mesh(g,TRIM));
      const rg=new T.Shape(); rg.moveTo(-PW/2-.9,0); rg.lineTo(PW/2+.9,0); rg.lineTo(0,3.35); rg.lineTo(-PW/2-.9,0); const g2=new T.ExtrudeGeometry(rg,{depth:4.0,bevelEnabled:false}); g2.translate(0,B0+2.15+colH,zc+1.6-2.4); put(new T.Mesh(g2,RF));
      // 현관 안: 유리문·2층 창(기둥 뒤)
      K.b(0,B0,zF+pr-1.2+.02,PW-.2,colH,.06,K.col(0xcfc6b4,{roughness:.9}));
      winsB([[0,B0+.05,zF+pr-1.12,0,2.4,3.0],[-2.8,B0+.8,zF+pr-1.12,0,1.3,2.3],[2.8,B0+.8,zF+pr-1.12,0,1.3,2.3],[0,B0+H1+.6,zF+pr-1.12,0,1.6,2.6],[-2.8,B0+H1+.6,zF+pr-1.12,0,1.3,2.4],[2.8,B0+H1+.6,zF+pr-1.12,0,1.3,2.4]],{lintel:.28,lintelMat:TRIM,frame:COLM,sillMat:TRIM}); }
    // 2019 뒤쪽 확장(별관·로비 — 낮은 현대 덩어리, 모양 추정)
    { const zr=zb-D/2-6.5; tbox(0,0,zr,26,7.2,12,K.col(0x8a5a48,{roughness:.9}),3); K.b(0,7.2,zr,26.4,.3,12.4,K.col(0x6e6a64)); K.b(-6,.0,zr+6.02,10,6.4,.05,MB.GLF); }
    // ---- 정동: 앞마당·덕수궁길·돌담·나무·도심 ----
    { const prev=K.cur; K.cur=K.life;
      flat7(0,20,40,8,.035,MB.PAV,3); flat7(0,30,180,10,.04,MB.ASP,6); flat7(0,24.6,180,1.6,.05,MB.PAV,3); flat7(0,35.6,180,1.6,.05,MB.PAV,3);
      for(const s of [-1,1]) flat7(s*16,16,8,10,.03,MB.GRS,4);
      // 덕수궁 쪽 돌담(동쪽 멀리 — 위치는 개략)
      wallsI([[95,-60,95,120]],3.4,K.col(0xd8c6a2,{roughness:1}),{grp:K.life});
      const tr=[]; let s=37; const rr=()=>{ s=(s*16807)%2147483647; return s/2147483647; };
      for(let i=0;i<70;i++){ const x=-90+rr()*180, z=42+rr()*60; if(Math.abs(x)<z*.8+6) continue; tr.push([x,0,z,9+rr()*8,rr()<.3?1:0]); }
      for(const x of [-70,-55,-40,-26,26,40,55,70]) tr.push([x,0,36.6,9,0]);
      for(const [x,z] of [[-30,4],[30,4],[-30,-10],[30,-10]]) tr.push([x,0,z,11,0]);
      E.forest(tr,{trunks:true,cast:true,grp:K.life});
      bldg7([[-56,-6,22,18,16,0xb7b2a8,0],[58,-8,24,20,22,0xc9c4b8,0],[-50,-40,30,22,30,0x9aa3aa,0],[50,-44,28,22,26,0xd6d0c4,0],[0,-50,40,16,14,0xb3aea4,0]]);
      city7(110,800,55,(x,z)=>18+((x*7+z*3)%5+5)%5*12,(x,z)=>z<30||Math.abs(x)>z*1.1+30,[0xc9c4b8,0xb7b2a8,0x9aa3aa,0xd6d0c4,0x8f9aa3]);
      K.cur=prev; }
    tidy7(1); K.cur=null; }},
 yongsanhospital:{dims:"1928 준공(옛 철도병원 시설을 넓혀 새로 지음) · 지상 2층 · 연면적 2,275 ㎡ · 철근콘크리트와 벽돌을 섞은 구조, 붉은 벽돌 마감 · 평지붕 · 비대칭 평면, 출입구·현관을 건물 오른쪽에 · 아치형 현관·연속 아치·둥근 창 · 2008 국가등록문화유산 제428호 · 2022.3.23 용산역사박물관 개관",desc:"용산역 남서쪽, 철도 관사가 모여 있던 동네에 선 붉은 벽돌 2층 건물이 옛 용산철도병원 본관이에요. 1928년 철도 일꾼과 가족을 돌보던 병원을 넓혀 새로 지었고, 광복 뒤에도 오랫동안 철도병원·중앙대 용산병원으로 쓰였어요. 좌우가 똑같지 않은 비대칭 평면에 평지붕을 얹었고, 환자가 드나들기 쉽도록 출입구를 건물 오른쪽에 두었어요. 장식을 줄인 대신 매스를 앞뒤로 내밀고 들이고, 아치와 둥근 창으로 리듬을 준 모습이 고전주의에서 모더니즘으로 넘어가던 1920년대 말 건축을 보여 줘요. 2022년 붉은 벽돌을 살려 고친 뒤 용산의 역사를 보여 주는 용산역사박물관이 되었어요.",feats:["붉은 벽돌 2층 몸체와 평지붕 — 장식을 줄인 과도기 모더니즘","건물 오른쪽에 둔 아치형 현관(스테인드글라스 복원)","앞뒤로 내밀고 들인 매스와 연속 아치","둥근 창이 주는 리듬","2022 용산역사박물관으로 재개관(국가등록문화유산 제428호)"],see:["오른쪽 현관 앞에서 본 아치와 내민 현관 매스","길게 이어지는 2층 붉은 벽돌 정면","평지붕 처마선과 둥근 창"],plan:{"w":90,"d":50,"walls":[[-33,-7,58,14],[25,-9,14,18],[-36,-7,6,16]],"notes":[[-4,0,"병실·진료실(박물관 전시실)"],[32,6,"현관"],[-33,4,"왼쪽 날개"]],"grid":3},sec:{"h":12,"d":18,"steps":1},eye:{"az":1.3,"el":0.06,"dist":1.15,"cy":5},thumb:{"c":[6,2],"y":5,"r":54,"az":1.32,"el":0.2},build(K){
// 출처: 서울시 미디어허브 「94살 된 용산철도병원, 용산역사박물관으로 다시 태어나다」(1928 건립, 붉은 벽돌 외벽, 2008 국가등록문화재, 2022.3.23 개관, 본관 출입구 스테인드글라스 복원); 서울시 미디어허브 「100년 역사의 숨결이 되살아났다! '용산역사박물관' 개관」(국가등록문화재 428호, 아치형 현관); 서울신문 2022-03-23(지상 2층, 연면적 2,275 ㎡, 붉은 외벽, 내부 아치형 기둥); 파이낸셜뉴스 2022-09-01(1928 철근콘크리트조 적벽돌 마감, 지상 2층); 한국건축역사학회 논문(KoreaScience JAKO201712835101038: 1928 신축, 비대칭 평면, 입구·포치를 건물 오른쪽에, 평지붕, 벽돌·철근콘크리트 혼합, 고전주의→모더니즘 과도기, 장식 거의 없음); 브런치 「한국과 일본의 철도병원」(매스의 돌출·후퇴, 연속 아치, 원형 창, 출입구 우측, 옥상정원 개념)
// 추정: 본체 58 × 14 m·오른쪽 현관 매스 14 × 18 m·왼쪽 날개 6 × 16 m(연면적 2,275 ㎡ ÷ 2층에 맞춘 크기), 층고 4.2 m, 현관 매스 높이(몸체보다 1.6 m 높게), 아치·둥근 창 위치와 개수, 창 모양, 파라펫, 현관 차양, 정면 방위(+z), 둘레 길·건물 배치. 스크래치 타일은 자료에서 확인 못 해 쓰지 않음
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
    // ===== B 근대 키트(이 build 안에서만): 벽돌·화강석 질감 · 서양식 모임지붕(hipG) · 아치 벽(archWall) · 창 줄(winsB) =====
    const BRKT=E.tex('kB_brick',512,(g,N,rr)=>{ g.fillStyle='#d9d2c4'; g.fillRect(0,0,N,N); const rh=N/16, bw=N/8; for(let r=0;r<16;r++){ const off=(r%2)*bw/2; for(let c=-1;c<9;c++){ const x=c*bw+off; const t=rr(); g.fillStyle=t<.3?'#9a4632':t<.6?'#a9533b':t<.85?'#8d3f2d':'#b5634a'; g.fillRect(x+2,r*rh+2,bw-4,rh-4); g.fillStyle='rgba(0,0,0,.08)'; g.fillRect(x+2,r*rh+rh-5,bw-4,3); } } for(let i=0;i<3000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.06)':'rgba(0,0,0,.08)'; g.fillRect(rr()*N,rr()*N,1.5,1.5); } });
    const ASHT=E.tex('kB_ashlar',512,(g,N,rr)=>{ g.fillStyle='#d4cfc4'; g.fillRect(0,0,N,N); const rh=N/6; for(let r=0;r<6;r++){ let x=-rr()*N/3; while(x<N){ const w=N/5+rr()*N/5; const t=rr(); g.fillStyle=t<.3?'#dcd7cc':t<.6?'#cfc9bd':t<.85?'#d6d1c6':'#c7c1b4'; for(const ox of [0,N]) g.fillRect(ox+x+2,r*rh+2,w-3,rh-3); x+=w; } g.fillStyle='rgba(60,55,48,.35)'; g.fillRect(0,r*rh,N,2); } for(let i=0;i<6000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.08)':'rgba(40,36,30,.08)'; g.fillRect(rr()*N,rr()*N,1.3,1.3); } });
    const RUST=E.tex('kB_rust',512,(g,N,rr)=>{ g.fillStyle='#cdc7ba'; g.fillRect(0,0,N,N); const rh=N/4; for(let r=0;r<4;r++){ g.fillStyle=r%2?'#d3cdc1':'#c9c3b6'; g.fillRect(0,r*rh+6,N,rh-12); g.fillStyle='rgba(50,45,38,.55)'; g.fillRect(0,r*rh,N,5); g.fillStyle='rgba(255,255,255,.25)'; g.fillRect(0,r*rh+6,N,3); } for(let i=0;i<6000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.08)':'rgba(40,36,30,.08)'; g.fillRect(rr()*N,rr()*N,1.3,1.3); } });
    const SLT=E.tex('kB_slate',256,(g,N,rr)=>{ g.fillStyle='#3d4247'; g.fillRect(0,0,N,N); const rh=N/10; for(let r=0;r<10;r++){ const off=(r%2)*N/16; for(let c=-1;c<9;c++){ g.fillStyle=rr()<.5?'#474d53':'#41464c'; g.fillRect(c*N/8+off+1,r*rh+1,N/8-2,rh-2); } g.fillStyle='rgba(0,0,0,.35)'; g.fillRect(0,r*rh+rh-2,N,2); } });
    const MB={BRK:E.tmat(BRKT,0x9a4a36,{tint:0xffffff}),ASH:E.tmat(ASHT,0xd2ccc0,{tint:0xffffff,roughness:.9}),RUS:E.tmat(RUST,0xcbc5b8,{tint:0xffffff,roughness:.92}),SL:E.tmat(SLT,0x41464c,{tint:0xffffff,roughness:.75}),
      STN:K.col(0xd8d2c5,{roughness:.88}),STD:K.col(0xb9b2a4,{roughness:.9}),WHT:K.col(0xefebe2,{roughness:.9}),GL:K.col(0x2c3640,{roughness:.25,metalness:.2}),GLF:K.col(0x55636c,{roughness:.3,metalness:.15}),FR:K.col(0xe9e4d8,{roughness:.8}),FRD:K.col(0x4a3d33,{roughness:.8}),CU:K.col(0x4d6a62,{roughness:.6,metalness:.25}),CUD:K.col(0x3a4440,{roughness:.6,metalness:.2}),IRON:K.col(0x2a2c2e,{roughness:.6,metalness:.3}),ASP:K.col(0x5b5d5f,{roughness:.95}),PAV:K.col(0xa9a397,{roughness:.95}),GRS:K.col(0x6e8a4c,{roughness:1}),CLK:K.col(0xf4f1e8,{roughness:.6}),GOLD:K.col(0xc9a24a,{roughness:.45,metalness:.5})};
    // 서양식 모임지붕(직선 평면) — 바닥 중심 x,z, 처마 높이 y, 폭 w(x)·깊이 d(z)·높이 h; w=d면 사모
    const hipG=(w,d,h)=>{ const sw=d>w; const L=sw?d:w, S=sw?w:d, R=Math.max(0,L-S); const a=L/2, b=S/2, r=R/2; const P=sw?(x,y,z)=>[z,y,x]:(x,y,z)=>[x,y,z]; const v=[]; const tri=(p,q,s)=>v.push(...P(...p),...P(...q),...P(...s));
      const A=[-a,0,b],B=[a,0,b],Cq=[a,0,-b],D=[-a,0,-b],R1=[-r,h,0],R2=[r,h,0];
      tri(A,B,R2); tri(A,R2,R1); tri(Cq,D,R1); tri(Cq,R1,R2); tri(B,Cq,R2); tri(D,A,R1);
      const g=new T.BufferGeometry(); const arr=new Float32Array(v); if(sw){ for(let i=0;i<arr.length;i+=9){ const t=[arr[i+3],arr[i+4],arr[i+5]]; arr[i+3]=arr[i+6]; arr[i+4]=arr[i+7]; arr[i+5]=arr[i+8]; arr[i+6]=t[0]; arr[i+7]=t[1]; arr[i+8]=t[2]; } } g.setAttribute('position',new T.BufferAttribute(arr,3)); const uv=new Float32Array(arr.length/3*2); for(let i=0;i<arr.length/3;i++){ uv[i*2]=(arr[i*3]+arr[i*3+2]*.7)/3; uv[i*2+1]=(arr[i*3+1]*1.4+Math.abs(arr[i*3+2])*.3)/3; } g.setAttribute('uv',new T.BufferAttribute(uv,2)); g.computeVertexNormals(); return g; };
    const hip=(x,y,z,w,d,h,mat,ry)=>{ const m=new T.Mesh(hipG(w,d,h),mat||MB.SL); m.position.set(x,y,z); if(ry) m.rotation.y=ry; return put(m); };
    // 아치 구멍 벽(압출) — 중심 x,z, 바닥 y, 폭 W·높이 H·두께 D, arches [[cx, 폭, 꼭대기 높이, 바닥 높이, pointed]] — 정면 +z(ry로 회전)
    const archWall=(x,y,z,W,H,D,arches,mat,ry,tm)=>{ const sh=new T.Shape(); sh.moveTo(-W/2,0); sh.lineTo(W/2,0); sh.lineTo(W/2,H); sh.lineTo(-W/2,H); sh.lineTo(-W/2,0);
      for(const [ax,aw,ah,ab,pt] of (arches||[])){ const r=aw/2, b=ab||0; const hp=new T.Path(); if(pt){ const sp=ah-aw*.75; hp.moveTo(ax-r,b); hp.lineTo(ax-r,sp); hp.quadraticCurveTo(ax-r,sp+aw*.5,ax,ah); hp.quadraticCurveTo(ax+r,sp+aw*.5,ax+r,sp); hp.lineTo(ax+r,b); hp.lineTo(ax-r,b); } else { const sp=ah-r; hp.moveTo(ax-r,b); hp.lineTo(ax-r,sp); hp.absarc(ax,sp,r,Math.PI,0,true); hp.lineTo(ax+r,b); hp.lineTo(ax-r,b); } sh.holes.push(hp); }
      const g=new T.ExtrudeGeometry(sh,{depth:D,bevelEnabled:false,curveSegments:10}); g.translate(0,0,-D/2); const uv=g.attributes.uv, pos=g.attributes.position, nrm=g.attributes.normal; tm=tm||2.4;
      for(let i=0;i<uv.count;i++){ const nx=Math.abs(nrm.getX(i)), nz=Math.abs(nrm.getZ(i)); const px=pos.getX(i), py=pos.getY(i), pz=pos.getZ(i); if(nz>.5) uv.setXY(i,px/tm,py/tm); else if(nx>.5) uv.setXY(i,pz/tm,py/tm); else uv.setXY(i,px/tm,pz/tm); }
      const m=new T.Mesh(g,mat); m.position.set(x,y,z); if(ry) m.rotation.y=ry; return put(m); };
    // 창 줄(인스턴스) — 면 위 창: list [x,y,z,ry,w,h] → 어두운 유리(살짝 들어감) + 밝은 창틀 + 창턱
    const winsB=(list,o)=>{ o=o||{}; const gl=[],fr=[],sl=[],ln=[]; const dp=o.dp||.12; list.forEach(([x,y,z,ry,w,h])=>{ const s=Math.sin(ry||0), c=Math.cos(ry||0); const off=(k)=>[x+s*k,z+c*k];
        const [gx,gz]=off(.02); gl.push([gx,y,gz,ry||0,w,h,.06]); const [fx,fz]=off(dp*.5); if(o.transom!==false) fr.push([fx,y+h*.62,fz,ry||0,w,.08,.06]); if(w>1.0) fr.push([fx,y,fz,ry||0,.07,h,.06]);
        if(o.sill!==false){ const [sx,sz]=off(dp+.06); sl.push([sx,y-.14,sz,ry||0,w+.3,.14,.22]); }
        if(o.lintel){ const [lx,lz]=off(dp+.04); ln.push([lx,y+h,lz,ry||0,w+.5,o.lintel,.16]); } });
      const b1=boxG(1,1,1); inst(b1,o.glass||MB.GL,gl,false,o.grp); inst(b1,o.frame||MB.FR,fr,false,o.grp); if(sl.length) inst(b1,o.sillMat||MB.STN,sl,false,o.grp); if(ln.length) inst(b1,o.lintelMat||MB.STN,ln,false,o.grp); };
    // 사람(작게) — 배경 생동감: [x,z,ry]
    const peopleB=(list,y)=>{ const it=list.map(([x,z,ry],i)=>[x,y||0,z,ry||0,.5,1.7,.35]); inst(boxG(1,1,1),K.M.people||K.col(0x6b6e74),it,true,K.life); };
    // ===== K7 B 추가: 면 UV · 박공지붕(벽 삼각 + 지붕 판 둘) · 쇠창살 =====
    const uvP=(g,tm)=>{ const uv=g.attributes.uv,pos=g.attributes.position,nrm=g.attributes.normal; for(let i=0;i<uv.count;i++){ const nx=Math.abs(nrm.getX(i)),ny=Math.abs(nrm.getY(i)),nz=Math.abs(nrm.getZ(i)); const px=pos.getX(i),py=pos.getY(i),pz=pos.getZ(i); if(ny>=nx&&ny>=nz) uv.setXY(i,px/tm,pz/tm); else if(nz>nx) uv.setXY(i,px/tm,py/tm); else uv.setXY(i,pz/tm,py/tm); } };
    const gableRoof=(x,y,z,L,S,h,wm,rm,ry,ov)=>{ ov=ov===undefined?.6:ov; const g=new T.Group(); const sh=new T.Shape(); sh.moveTo(-S/2,0); sh.lineTo(S/2,0); sh.lineTo(0,h); sh.lineTo(-S/2,0); const pg=new T.ExtrudeGeometry(sh,{depth:L,bevelEnabled:false}); pg.translate(0,0,-L/2); pg.rotateY(Math.PI/2); uvP(pg,2.4); g.add(new T.Mesh(pg,wm));
      const a=Math.atan2(h,S/2), sl=Math.hypot(S/2,h)+ov/Math.cos(a); for(const s of [-1,1]){ const sg=new T.BoxGeometry(L+2*ov,.18,sl); uvP(sg,3); const m=new T.Mesh(sg,rm); const ez=s*(S/2+ov), ey=-ov*Math.tan(a); m.position.set(0,(ey+h)/2+.1*Math.cos(a),ez/2+s*.1*Math.sin(a)); m.rotation.x=s*a; g.add(m); }
      g.position.set(x,y,z); g.rotation.y=ry||0; g.traverse(m=>{ if(m.isMesh){ m.castShadow=true; m.receiveShadow=true; } }); (K.cur||K.layer(0)).add(g); return g; };

    K.layer(0);
    { const L=K.life; L.children.forEach(o=>{ if(Math.hypot(o.position.x,o.position.z)<40) o.visible=false; }); }
    const TR=site7({flat:[-80,80,-50,60],R:2600,ramp:260,hills:[[-300,-2000,800,500,260,1.25],[900,-1600,600,420,200,1.3]],
      groundC:(x,z,n)=>[.55+.03*n,.53+.03*n,.48+.03*n],forest:{R:2400,sp:18,minH:30,dens:.8,h:11,hv:6}});
    const BRK=MB.BRK, TRIM=K.col(0xdcd5c6,{roughness:.88}), CON=K.col(0xbdb6a8,{roughness:.9}), FR=K.col(0x3f3a35,{roughness:.7});
    const H1=4.2, H2=4.0, B0=.5, HT=B0+H1+H2;
    // 본체(가운데 긴 동) — 붉은 벽돌
    const bW=58, bD=14, bx0=-33, bcx=bx0+bW/2;
    tbox(bcx,0,0,bW,B0,bD,CON,2.4); tbox(bcx,B0,0,bW,H1+H2,bD,BRK,2.4);
    // 가운데 구간을 1.2 m 내밀기(매스의 돌출)
    tbox(-4,0,bD/2+.6,20,B0,1.2,CON,2.4); tbox(-4,B0+H1,bD/2+.6,20,H2+.4,1.2,BRK,2.4); K.b(-4,B0+H1-.3,bD/2+.6,20.2,.3,1.3,TRIM);
    // 왼쪽 날개(앞뒤로 조금 내민 끝 매스)
    tbox(-36,0,.5,6,B0,16,CON,2.4); tbox(-36,B0,.5,6,H1+H2+.2,16,BRK,2.4);
    // 오른쪽 현관 매스(앞으로 크게 내밈, 조금 높게)
    const ex=32, ew=14, ed=18, ez=2;
    tbox(ex,0,ez,ew,B0,ed,CON,2.4); tbox(ex,B0,ez,ew,H1+H2+1.6,ed,BRK,2.4);
    // 띠: 기단·층 띠·파라펫 갓돌(밝은 인조석)
    const bands=[[bcx,0,bW,bD,0],[-4,bD/2+.6,20,1.2,.4],[-36,.5,6,16,.2],[ex,ez,ew,ed,1.6]];
    for(const [x,z,w,d,dh] of bands){ K.b(x,B0+H1-.12,z,w+.12,.24,d+.12,TRIM); K.b(x,HT+dh-.05,z,w+.3,.35,d+.3,TRIM); K.b(x,HT+dh+.3,z,w-.2,.6,d-.2,BRK); K.b(x,HT+dh+.9,z,w,.18,d,TRIM); }
    // 창: 본체 1층 아치 창 줄(연속 아치) + 2층 네모 창 — 앞·뒤
    const zf=bD/2;
    { const holes=[]; }
    const W1=[], W2=[], AR=[];
    for(let i=0;i<14;i++){ const x=bx0+2.2+i*3.98; const zz=(x>-14&&x<6)?zf+1.2:zf; W2.push([x,B0+H1+.9,zz,0,1.5,2.0]); if(!(x>-14&&x<6)) { W1.push([x,B0+.9,zz,0,1.5,2.2]); AR.push([x,B0+.9+2.2,zz]); } W2.push([x,B0+H1+.9,-zf,Math.PI,1.5,2.0]); W1.push([x,B0+.9,-zf,Math.PI,1.5,2.2]); }
    winsB(W1,{sillMat:TRIM,frame:TRIM,transom:true}); winsB(W2,{lintel:.25,lintelMat:TRIM,sillMat:TRIM,frame:TRIM});
    { const tg=[]; AR.forEach(([x,y,z])=>{ const g=new T.CircleGeometry(.75,12,0,Math.PI); g.translate(x,y,z+.03); tg.push(g); }); merge(tg,MB.GL,false);
      const rg=[]; AR.forEach(([x,y,z])=>{ const g=new T.TorusGeometry(.86,.13,5,12,Math.PI); g.translate(x,y,z+.08); rg.push(g); }); merge(rg,TRIM,false); }
    // 가운데 내민 구간 1층: 연속 아치 회랑(어두운 안벽 + 아치 벽)
    archWall(-4,B0,zf+1.25,20,H1,.5,[[-8,2.2,3.5,.3],[-4,2.2,3.5,.3],[0,2.2,3.5,.3],[4,2.2,3.5,.3],[8,2.2,3.5,.3]],BRK,0,2.4);
    K.b(-4,B0,zf+.75,19.6,H1-.2,.05,K.col(0x3a3430,{roughness:.9}));
    { const tg=[]; for(const x of [-8,-4,0,4,8]){ const g=new T.TorusGeometry(1.18,.14,5,14,Math.PI); g.translate(-4+x,B0+3.5-1.1,zf+1.52); tg.push(g); } merge(tg,TRIM,false); }
    // 둥근 창(가운데 내민 구간 2층 양 끝·현관 매스)
    { const rw=[]; for(const [x,y,z] of [[-12.6,B0+H1+1.9,zf+1.22],[4.6,B0+H1+1.9,zf+1.22],[ex-4.5,B0+H1+2.2,ez+ed/2],[ex+4.5,B0+H1+2.2,ez+ed/2]]){ const g=new T.CylinderGeometry(.62,.62,.12,18); g.rotateX(Math.PI/2); g.translate(x,y,z+.02); rw.push(g); } merge(rw,MB.GL,false);
      const rr=[]; for(const [x,y,z] of [[-12.6,B0+H1+1.9,zf+1.22],[4.6,B0+H1+1.9,zf+1.22],[ex-4.5,B0+H1+2.2,ez+ed/2],[ex+4.5,B0+H1+2.2,ez+ed/2]]){ const g=new T.TorusGeometry(.7,.12,6,18); g.translate(x,y,z+.08); rr.push(g); } merge(rr,TRIM,false); }
    // 왼쪽 날개 창
    winsB([[-36,B0+.9,8.5,0,1.4,2.2],[-36,B0+H1+.9,8.5,0,1.4,2.0],[-39,B0+.9,3,-Math.PI/2,1.4,2.2],[-39,B0+H1+.9,3,-Math.PI/2,1.4,2.0],[-39,B0+.9,-3,-Math.PI/2,1.4,2.2],[-39,B0+H1+.9,-3,-Math.PI/2,1.4,2.0]],{lintel:.25,lintelMat:TRIM,sillMat:TRIM,frame:TRIM});
    // 오른쪽 현관 매스: 아치형 큰 현관(스테인드글라스 자리) + 차양 + 계단 + 옆·위 창
    K.layer(1);
    { const zf2=ez+ed/2; archWall(ex,B0,zf2+.25,6.4,H1,.5,[[0,3.0,3.9,0]],TRIM,0,2.4);
      K.b(ex,B0,zf2+.02,2.9,2.4,.06,K.col(0x4b3b2c,{roughness:.8})); { const sg=new T.CircleGeometry(1.45,16,0,Math.PI); sg.translate(ex,B0+2.4,zf2+.03); put(new T.Mesh(sg,K.col(0x7d8f6a,{roughness:.3,metalness:.1,emissive:0x1b2414}))); }
      K.b(ex,B0+H1+.05,zf2+1.4,7.4,.3,2.8,TRIM); for(const s of [-1,1]) K.b(ex+s*3.4,B0,zf2+2.6,.35,H1+.05,.35,TRIM);
      stairs7(ex,zf2+.3,6,B0,3,0,MB.STN);
      winsB([[ex-4.6,B0+.9,zf2,0,1.4,2.2],[ex+4.6,B0+.9,zf2,0,1.4,2.2],[ex,B0+H1+.9,zf2,0,2.4,2.4]],{lintel:.25,lintelMat:TRIM,sillMat:TRIM,frame:TRIM});
      const sw=[]; for(const dz of [-6,-2,2,6]){ sw.push([ex+ew/2,B0+.9,ez+dz,Math.PI/2,1.4,2.2]); sw.push([ex+ew/2,B0+H1+.9,ez+dz,Math.PI/2,1.4,2.0]); sw.push([ex-ew/2,B0+H1+.9,ez+dz-1.5,-Math.PI/2,1.4,2.0]); } winsB(sw,{lintel:.25,lintelMat:TRIM,sillMat:TRIM,frame:TRIM}); }
    // 옥상(평지붕 — 밝은 방수층, 계단실 작은 덩어리)
    K.b(bcx,HT+.02,0,bW-.6,.06,bD-.6,K.col(0x9a958c,{roughness:.95})); tbox(-20,HT,-2,5,2.6,4,BRK,2.4); K.b(-20,HT+2.6,-2,5.4,.25,4.4,TRIM);
    // ---- 용산: 앞마당·길·나무·철도 관사 동네와 고층 개발(배경) ----
    { const prev=K.cur; K.cur=K.life;
      flat7(0,20,100,14,.035,MB.PAV,3); flat7(0,34,200,10,.04,MB.ASP,6); flat7(ex,15,10,12,.04,MB.PAV,3);
      for(const [x,w] of [[-22,22],[10,18]]) flat7(x,17,w,6,.05,MB.GRS,4);
      const tr=[]; let s=53; const rr=()=>{ s=(s*16807)%2147483647; return s/2147483647; };
      for(const x of [-60,-46,-32,-18,-4,10,46,60,74]) tr.push([x,0,28,9,0]);
      for(let i=0;i<40;i++){ const x=-80+rr()*160, z=-26-rr()*30; tr.push([x,0,z,8+rr()*7,rr()<.3?1:0]); }
      E.forest(tr,{trunks:true,cast:true,grp:K.life});
      bldg7([[-70,-50,24,18,14,0xb7b2a8,0],[70,-44,26,20,18,0xc9c4b8,0],[-80,10,18,30,12,0xd6d0c4,0],[90,6,20,26,16,0xb3aea4,0],
        [-40,-110,26,22,90,0x8f9aa3,0],[20,-130,30,24,120,0x9aa3aa,0],[80,-100,26,26,100,0xb9c0c6,0],[140,-120,30,30,140,0x8f9aa3,0],[-150,-110,28,28,110,0xa7aeb4,0]]);
      city7(160,900,55,(x,z)=>(z<-100?40:14)+((x*7+z*3)%5+5)%5*(z<-100?14:6),(x,z)=>!(z>0&&Math.abs(x)<z*1.2+40),[0xc9c4b8,0xb7b2a8,0x9aa3aa,0xd6d0c4,0x8f9aa3]);
      K.cur=prev; }
    tidy7(1); K.cur=null; }},
};
