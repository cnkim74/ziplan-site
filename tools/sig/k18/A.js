const BSIG_PATCH={
 sukjeongmun:{dims:"한양도성의 북대문 · 1396(태조 5) '숙청문'으로 세움 · 1413(태종 13) 풍수 상소로 창의문과 함께 닫고 길에 소나무를 심음 · 1504(연산군 10) 조금 동쪽으로 옮겨 다시 쌓음 — 이때는 문루 없이 돌문만 있었던 것으로 봄 · 1523년 기록부터 '숙정문' 이름이 보임 · 가뭄 때는 열고 숭례문을 닫는 풍습 · 1976 서울시가 북악산 성곽을 고치며 문루를 다시 세우고 '肅靖門' 현판을 검 · 1968 1·21 사태 뒤 막혔다가 2006년 4월 시민에게 열림 · 홍예 천장에 벽화가 없음",desc:"숙정문은 한양도성 네 대문 가운데 북쪽 문으로, 북악산 동쪽 능선 위 숲속에 서 있어요. 처음에는 '숙청문'이라 불렸지만 1413년 풍수가의 상소로 문을 닫고 길에 소나무를 심어 사람이 거의 다니지 않는 문이 되었어요. 그래서 가뭄이 들면 비를 바라며 이 문을 열고 숭례문을 닫았다는 이야기가 전해요. 1504년에 조금 동쪽으로 옮겨 쌓았는데, 그 뒤로는 오랫동안 문루 없이 돌로 쌓은 문만 있었던 것으로 보여요. 지금 석축 위의 작은 문루는 1976년에 다시 지은 것이고, 1968년 이후 막혀 있던 길은 2006년에야 시민에게 열렸어요. 양옆으로 한양도성 성벽이 능선을 따라 오르내리며 숲 사이로 이어져요.",feats:["다듬은 돌 석축 가운데 홍예 하나 — 천장에 벽화가 없는 문","1976년에 다시 세운 작은 단층 우진각 문루","석축 위를 두른 여장과 능선을 따라 오르내리는 성벽","사람이 다니지 않던 북대문 — 가뭄 때만 열던 문","북악산 숲속 성곽 탐방로 위의 자리"],see:["성 밖(성북동 쪽) 숲길에서 올려다본 홍예와 문루","성벽을 따라 말바위 쪽으로 내려가는 길에서 본 문의 옆모습","홍예 안에서 본 성 안 숲과 계단"],plan:{"w":90,"d":60,"walls":[[-6,-3.8,12,7.6]],"notes":[[0,0,"숙정문"],[-30,-2,"성벽(북악산 쪽)"],[30,-2,"성벽(말바위 쪽)"],[0,24,"성 밖·성북동"],[0,-24,"성 안·삼청동"]],"grid":5},sec:{"h":11,"d":7.6},eye:{"az":1.25,"el":0.12,"dist":1.5,"cy":3.6,"cx":0,"cz":0},thumb:{"c":[0,0],"y":3.2,"r":15,"az":1.18,"el":0.17},build(K){
// 출처: 한국민족문화대백과 「숙정문」(1396 숙청문, 1413 최양선 상소로 창의문과 함께 폐쇄·소나무, 1504 조금 동쪽으로 옮김 — 문루 없는 석문으로 봄, 1976 서울시가 태조 때 모습으로 문루를 세우고 '肅靖門' 현판, 1523 이후 숙정문 이름, 가뭄 때 열고 숭례문 닫음) · 서울신문 1994.8.31(사적 10호 서울성곽의 일부, 1976 백악산 성곽 복원 때 창건 당시 문루를 세우고 현판) · 서울시 내 손안에 서울 「4대문 중 유일하게 천장 벽화가 남아 있는 곳은?」(숙정문 홍예엔 벽화 없음, 2006년 4월 시민 공개)
// 추정: 석축 치수(폭 12 m·깊이 7.6 m·높이 4.4 m), 홍예 폭 3.4 m·높이 4.2 m, 문루 칸수·칸 폭(정면 3칸 2.7·3.0·2.7 m, 측면 2칸 2.0 m×2 — 확인 못 함), 기둥 높이·지붕 높이, 문루 사방 개방, 단청 정도, 성벽 높이·여장·선형, 능선 지형 높이·경사, 탐방로 계단 위치, 숲 밀도. 현판은 글자 없이 판만. 모형 정면(+z)=성 밖(북쪽, 성북동 쪽)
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


    // ---------- 0: 지형 — 북악산 동쪽 능선(성벽이 지나는 등마루, 문 자리는 살짝 낮은 안부) ----------
    K.layer(0);
    const ridge=(x,z)=>{ const ax=Math.abs(x), az=Math.abs(z); const up=ax>7?Math.pow(ax-7,1.18)*(x<0?.30:.22):0; const dn=az>8?Math.pow(az-8,1.1)*(z>0?.11:.2):0; return up-dn+Math.sin(x*.05)*.5*Math.min(1,ax/30); };
    const TR=site7({flat:[-7,7,-6,6],R:2600,ramp:400,hold:200,rough:.6,base:ridge,xs:[-7,-6,6,7,10,14],zs:[-6,-3.8,3.8,6],
      hills:[[-900,-200,900,700,240,1.3],[900,600,700,600,160,1.3],[0,1300,900,500,120,1.3],[200,-1300,900,600,140,1.3]],
      groundC:(x,z,n)=>(Math.abs(z)<4.5&&Math.abs(x)<9)?[.56+.04*n,.53+.04*n,.45+.03*n]:[.38+.04*n,.4+.05*n,.28+.03*n],near:14,
      forest:{R:1500,sp:7.5,clear:9,minH:-200,dens:.9,h:12,hv:5,ok:(x,z)=>(Math.abs(z)>5.5||Math.abs(x)>140)&&!(z>-22&&z<80&&Math.abs(x)<30+Math.max(0,z)*.3)}});
    { K.cur=K.layer(0); flat7(0,0,4.2,11.6,.05,ASH,2.4); flat7(0,0,14,13,.025,MAS,3); }
    // ---------- 1: 석축(홍예 1) ----------
    lay7(1);
    const YH=4.4; yukchuk7(0,0,12,7.6,YH,[[0,3.4,4.2]],{tm:2.4});
    { const it=[]; for(const s of [-1,1]) it.push([s*.85,0,-.5,s*.55,1.7,2.9,.15]); inst(boxG(1,1,1),C7.RED,it); } // 홍예 안 판문(열어 둠)
    // ---------- 2: 문루(단층 우진각, 사방 트임) ----------
    lay7(2);
    hall7({x:0,z:0,layer:2,bays:[2.7,3.0,2.7],dbays:[2.0,2.0],yb:YH,y0:YH,H:2.9,cr:.19,ik:true,dan:true,roof:'u',rh:2.8,ov:1.7,sori:.55,fill:()=>'open'});
    { K.cur=K.layer(2); K.b(0,YH+2.05,2.18,1.7,.55,.1,K.col(0x15140f)); K.b(0,YH+2.15,2.24,1.35,.36,.02,K.col(0xe8e2d0)); // 현판(판만)
      K.b(0,YH+.9,0,8.2,.06,4.1,C7.WDL); } // 마루 바닥
    // ---------- 3: 한양도성 성벽 — 서쪽(북악산 오르막)·동쪽(말바위 쪽) ----------
    { K.cur=K.life; const hf=(x,z)=>ridge(x,z);
      const W=[[6,0],[12,.4],[22,1.2],[34,1.4],[48,.6],[64,-.8],[82,-1.6],[104,-1],[130,.4],[160,1.6]];
      fortWall(W,hf,4.0,3.0,ASH,{seg:3,ph:1.1});
      fortWall(W.map(([x,z])=>[-x,z*1.2]),hf,4.0,3.0,ASH,{seg:3,ph:1.1});
      // 성 안쪽 탐방로 — 돌계단(덩어리)·나무 데크(위치 추정)
      const st=[]; for(let k=0;k<26;k++){ const x=-8-k*1.5; st.push(bx(x,ridge(x,-3.6)-.35,-3.6,1.5,.55,1.8)); } for(let k=0;k<16;k++){ const z=-6-k*1.3; st.push(bx(0,ridge(0,z)-.3,z,2.6,.5,1.3)); } for(let k=0;k<14;k++){ const z=6+k*1.5; st.push(bx(0,ridge(0,z)-.3,z,2.4,.5,1.5)); } merge(st,C7.ST2,true,K.life);
      const dk=[]; for(let k=0;k<20;k++){ const x=8+k*1.6; dk.push(bx(x,ridge(x,-3.7)+.05,-3.7,1.6,.12,1.6)); } merge(dk,C7.WDL,true,K.life); }
    { const F=[]; let s=7; const rr=()=>{ s=(s*16807)%2147483647; return s/2147483647; }; for(let i=0;i<46;i++){ const sd=rr()<.5?-1:1, z=sd*(7+rr()*24), x=(rr()<.5?-1:1)*(24+rr()*40); F.push([x,ridge(x,z),z,7+rr()*5,rr()<.55?1:0,rr(),.9+rr()*.3]); } for(let i=0;i<14;i++){ const z=10+rr()*40, x=(rr()<.5?-1:1)*(9+rr()*10+z*.15); F.push([x,ridge(x,z),z,5+rr()*3,rr()<.6?1:0,rr(),.8]); } E.forest(F,{trunks:true,cast:true,grp:K.life}); }
    tidy7(1); K.cur=null; }},
 beopheungtap:{dims:"경북 안동시 법흥동, 영남산 동쪽 기슭·낙동강 가 · 통일신라 때 쌓은 법흥사의 전탑 — 절은 18세기 이후 없어지고 탑만 남음 · 높이 17 m, 지금 남은 우리나라 전탑 가운데 가장 크고 오래된 탑 · 단층 기단(너비 7.8 m): 화강석 판석에 팔부중·사천왕을 돋을새김(한 면 6매), 남쪽 가운데 계단 — 1914 보수 때 윗면에 시멘트를 바름 · 탑신은 길이 약 28 cm·너비 14 cm·두께 6 cm의 회흑색 무늬 없는 벽돌 · 1층 몸돌이 매우 높고 남쪽에 화강석 테를 두른 작은 감실 · 2층 몸돌은 1층의 약 4분의 1로 급히 줄고 그 위는 천천히 줄어듦 · 지붕은 처마 아래 받침(9·8·7·6·5·3단)과 위 층단(12·10·9·8·7·6·5단), 처마는 수평 · 지붕 일부에 기와 흔적 · 상륜은 노반만 남음 · 1487(성종 18) 고쳐 쌓음 · 1962 국보 · 1940년대 옆에 놓인 중앙선 철길은 2021년에 걷어 냄",desc:"안동 법흥사지 칠층전탑은 흙을 구운 벽돌을 쌓아 만든 통일신라의 탑으로, 높이가 17 m나 되어 지금 남은 전탑 가운데 가장 크고 오래되었어요. 아래 기단에는 화강석 판석에 팔부중과 사천왕을 새겨 한 면에 여섯 장씩 둘렀고, 남쪽 가운데에 계단이 있어요. 1층 몸돌은 아주 높고 남쪽 면에 작은 감실이 나 있는데, 2층부터는 몸돌이 갑자기 낮아져 일곱 층이 차곡차곡 포개진 모습이에요. 지붕은 벽돌을 한 단씩 내밀고 다시 들여 쌓아 처마 위아래가 계단처럼 보이고, 일부에 기와를 얹었던 흔적이 있어 나무 탑을 벽돌로 옮긴 것으로 봐요. 절은 사라지고 탑만 고성 이씨 탑동 종택 곁에 남았으며, 1940년대에 바로 옆으로 놓인 중앙선 철길은 2021년에 걷어 냈어요.",feats:["높이 17 m — 지금 남은 가장 크고 오래된 전탑","팔부중·사천왕을 새긴 화강석 판석 기단과 남쪽 계단","아주 높은 1층 몸돌과 남쪽 면의 작은 감실","받침과 층단이 계단처럼 포개진 수평 처마 지붕 일곱 겹","회흑색 무늬 없는 벽돌을 어긋나게 쌓은 몸"],see:["남쪽 계단 앞에서 올려다본 감실과 일곱 층","기단 판석에 새긴 팔부중·사천왕 돋을새김","종택 담 너머로 보이는 탑의 옆모습과 지붕 층단"],plan:{"w":80,"d":70,"walls":[[-3.9,-3.9,7.8,7.8]],"notes":[[0,0,"칠층전탑"],[0,10,"당간지주"],[28,-8,"고성 이씨 탑동 종택"],[-20,6,"옛 중앙선 둑(철길 걷음)"],[0,-40,"영남산"],[10,60,"낙동강"]],"grid":5},sec:{"h":17,"d":7.8},eye:{"az":1.08,"el":0.08,"dist":1.0,"cy":7,"cx":0,"cz":0},thumb:{"c":[0,0],"y":7,"r":15,"az":1.2,"el":0.1},build(K){
// 출처: 한국민족문화대백과 「안동 법흥사지 칠층전탑」(높이 17 m, 단층 방형 기단 — 화강석 판석에 팔부중상·사천왕상 돋을새김 한 면 6매, 남면 중앙 계단, 윗면 시멘트, 회흑색 무문전 약 28×14×6 cm, 초층 옥신 매우 높고 남면 하반부에 화강석 테 감실, 2층 옥신은 1층의 약 1/4, 받침 9·8·7·6·5·3단, 옥개 상면 층단 12·10·9·8·7·6·5단, 처마 수평, 낙수면 일부 기와 흔적, 노반만 남음, 1487 개축, 1962 국보) · 디지털인문학 위키 「안동 법흥사지 칠층전탑」(기단 너비 7.8 m, 1914 보수 때 시멘트, 18세기 이후 폐사) · 경북매일 2025.4.8(1940년대 중앙선 부설, 2021년 철로 철거, 철거 뒤 북서쪽으로 약 35 mm 기욺, E등급) · 매일신문 2021.1.28 기고(전탑 남쪽 당간지주 2.6 m, 그 남쪽 시멘트 옹벽, 서쪽 둑, 전탑이 주변보다 약 40 cm 낮음) · 한국민족문화대백과 「안동 고성이씨 탑동파 종택」(법흥동 영남산 동쪽 기슭, 높은 기단 위 안채, 사랑채, 영모당 앞 네모 못, 개울가 북정 1775)
// 추정: 층별 몸돌 너비·높이(1층 너비 4.4 m·높이 약 3.4 m — 전체 17 m에 맞춰 나눔), 받침·층단 한 단 높이와 내밂(약 6~8 cm), 7층 받침 단수(3단 뒤에 이어 2단으로 둠), 감실 크기, 기단 높이(약 1 m), 판석 조각 무늬(실루엣 그림), 노반 크기, 당간지주 간격·위치, 옛 철길 둑 선형·높이(서쪽·남쪽으로 감쌈 — 실제 선형 미확인), 종택 건물 배치·크기(개념 배치), 강·산 거리. 모형 정면(+z)=남쪽(감실·계단 쪽)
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


    // ---------- 0: 지형 — 영남산 동쪽 기슭, 남쪽 낙동강, 서·남쪽 옛 철길 둑 ----------
    K.layer(0);
    const RL=[[-17,-260],[-17,-30],[-15,0],[-8,26],[10,40],[60,48],[300,56]];
    const dSeg=(x,z)=>{ let m=1e9; for(let i=0;i<RL.length-1;i++){ const [ax,az]=RL[i],[bx2,bz]=RL[i+1]; const vx=bx2-ax, vz=bz-az; const t=Math.max(0,Math.min(1,((x-ax)*vx+(z-az)*vz)/(vx*vx+vz*vz))); m=Math.min(m,Math.hypot(x-ax-vx*t,z-az-vz*t)); } return m; };
    const emb=(x,z)=>{ const d=dSeg(x,z); return d<3.5?3.4:(d<10?3.4*(1-(d-3.5)/6.5):0); };
    const riv=(x,z)=>z>72+x*.05;
    const base=(x,z)=>{ if(Math.abs(x)<6.5&&Math.abs(z)<6.5) return -.4; let h=emb(x,z); if(z<-20) h=Math.max(h,Math.pow(-z-20,1.15)*.16); return h; };
    const TR=site7({flat:[-90,90,-30,66],R:2600,ramp:260,hold:30,rough:.3,base,water:riv,waterY:-1.6,xs:[-6.5,-6,6,6.5],zs:[-6.5,-6,6,6.5],n:170,
      hills:[[-500,-700,700,600,230,1.3],[700,-900,800,600,200,1.3],[200,1500,900,500,160,1.3],[-1400,600,600,700,140,1.3]],
      groundC:(x,z,n)=>{ if(Math.abs(x)<6.5&&Math.abs(z)<6.5) return [.6+.03*n,.57+.03*n,.5+.02*n]; const d=dSeg(x,z); if(d<4) return [.5+.04*n,.47+.04*n,.42+.03*n]; return [.43+.04*n,.5+.05*n,.32+.03*n]; },near:95,
      forest:{R:1700,sp:12,clear:110,minH:5,dens:.8,h:12,hv:6}});
    { K.cur=K.layer(0); // 탑 둘레 낮은 마당(주변보다 약 40 cm 낮음) · 테두리 돌
      flat7(0,0,13,13,-.37,MAS,3); const ed=[]; for(const [x,z,w,d] of [[0,-6.5,13.4,.4],[0,6.5,13.4,.4],[-6.5,0,.4,13.4],[6.5,0,.4,13.4]]) ed.push(bx(x,-.42,z,w,.46,d)); merge(ed,C7.CONC,true);
      // 남쪽 시멘트 옹벽 · 길
      K.cur=K.life; const ow=[]; ow.push(bx(2,-1.6,14.5,30,2.0,.5)); merge(ow,C7.CONC,true,K.life); }
    // ---------- 1: 칠층전탑 ----------
    lay7(1);
    { K.cur=K.layer(1); const Y0=-.4;
      const BRK=E.tmat(E.tex('k18_brk',512,(g,N,rr)=>{ g.fillStyle='#2f2c29'; g.fillRect(0,0,N,N); const rh=N/16; for(let r=0;r<16;r++){ let x=-(r%2)*N/16; while(x<N){ const w=N/8; const c=88+Math.floor(rr()*34), t=Math.floor(rr()*10); g.fillStyle='rgb('+(c+t)+','+(c+t-4)+','+(c-6)+')'; g.fillRect(x+2,r*rh+2,w-4,rh-4); if(rr()<.06){ g.fillStyle='rgba(90,110,60,.55)'; g.fillRect(x+2,r*rh+2,w-4,rh-4); } x+=w; } } }),0x5c5853,{tint:0xd2cdc6});
      const SL=E.tmat(E.tex('k18_palbu',512,(g,N,rr)=>{ g.fillStyle='#bdb5a4'; g.fillRect(0,0,N,N); const pw=N/6; for(let i=0;i<6;i++){ const x0=i*pw; g.fillStyle='#8c8577'; g.fillRect(x0,0,4,N); g.fillStyle='#a69e8e'; g.fillRect(x0+10,12,pw-20,N-24);
          g.fillStyle='#857d6e'; const cx=x0+pw/2; g.beginPath(); g.ellipse(cx,N*.3,pw*.12,pw*.14,0,0,7); g.fill(); g.beginPath(); g.moveTo(cx-pw*.26,N*.86); g.lineTo(cx-pw*.18,N*.42); g.lineTo(cx+pw*.18,N*.42); g.lineTo(cx+pw*.26,N*.86); g.fill(); g.fillRect(cx+pw*.16,N*.2,6,N*.5);
          g.fillStyle='#9a927f'; g.beginPath(); g.ellipse(cx,N*.28,pw*.2,pw*.2,0,0,7); g.fill(); g.fillStyle='#857d6e'; g.beginPath(); g.ellipse(cx,N*.3,pw*.12,pw*.14,0,0,7); g.fill();
          for(let k=0;k<300;k++){ g.fillStyle=rr()<.5?'rgba(60,55,45,.18)':'rgba(230,225,210,.18)'; g.fillRect(x0+rr()*pw,rr()*N,2,2); } } }),0xa69e8e,{tint:0xe6e0d4});
      // UV를 면 크기에 맞춘 상자 지오메트리(병합용)
      const ub=(x,y,z,w,h,d,tm,th)=>{ const g=new T.BoxGeometry(w,h,d); const uv=g.attributes.uv; const dims=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]]; for(let f=0;f<6;f++) for(let i=0;i<4;i++){ const k=f*4+i; uv.setXY(k,uv.getX(k)*dims[f][0]/tm,uv.getY(k)*dims[f][1]/tm); } g.translate(x,y+h/2,z); return g; };
      // 기단(너비 7.8 m, 높이 약 1 m): 판석 6매 조각 면 + 우주·갑석, 윗면 시멘트
      const BH=1.0; tbox(0,Y0,0,7.8,BH,7.8,SL,7.8/1); { const it=[]; for(const sx of [-1,1]) for(const sz of [-1,1]) it.push([sx*3.85,Y0,sz*3.85,0,.32,BH+.02,.32]); inst(boxG(1,1,1),K.col(0xa29b8c,{roughness:.95}),it); }
      K.b(0,Y0+BH,0,8.0,.14,8.0,K.col(0x9c9a95,{roughness:.9})); stairs7(0,4.05,2.2,BH+.14,4,0,ASH).position.y=Y0;
      // 탑신: 몸돌 + 받침(내밂) + 층단(들임), 전체 17 m에 맞춤
      const W=[4.4,4.05,3.75,3.45,3.15,2.85,2.55], BHt=[3.4,.85,.8,.76,.72,.68,.64], NB=[9,8,7,6,5,3,2], NU=[12,10,9,8,7,6,5];
      const st=.072, su=.068, pj=.062; let y=Y0+BH+.14; const gs=[]; const tops=[];
      for(let i=0;i<7;i++){ const w=W[i]; gs.push(ub(0,y,0,w,BHt[i],w,1.7)); if(i===0) tops.push(y); y+=BHt[i];
        for(let k=0;k<NB[i];k++){ const ww=w+2*pj*(k+1); gs.push(ub(0,y,0,ww,st,ww,1.7,1)); y+=st; }
        const ow=w+2*pj*NB[i]+.1; gs.push(ub(0,y,0,ow,.09,ow,1.7,1)); y+=.09; // 수평 처마
        const nw=i<6?W[i+1]:w*.7; for(let k=0;k<NU[i];k++){ const t=(k+1)/NU[i]; const ww=ow-(ow-nw-.06)*t; gs.push(ub(0,y,0,ww,su,ww,1.7,1)); y+=su; } }
      merge(gs,BRK,true);
      // 노반(남은 것만)
      K.b(0,y,0,1.15,.42,1.15,K.col(0x76716a,{roughness:.95})); y+=.42; const topY=y;
      // 1층 남쪽 감실 — 화강석 테 + 어두운 안
      const ky=tops[0]+.35; K.b(0,ky,2.2,1.1,1.35,.14,K.col(0xb7b0a2,{roughness:.95})); K.b(0,ky+.12,2.24,.78,1.08,.12,K.col(0x141210));
      // 지붕 일부 기와 흔적(2·3층 낙수면 조각)
      K.b(.9,Y0+BH+.14+3.4+.65+.09+.2,1.6,.9,.08,.5,C7.GW); K.b(-.6,topY-7.6,1.2,.7,.07,.4,C7.GW);
      // 당간지주(남쪽, 높이 2.6 m)
      for(const s of [-1,1]) K.b(s*.42,-.05,10,.34,2.6,.62,K.col(0xb4ad9e,{roughness:.95}));
      lay7(1); }
    // ---------- 2: 고성 이씨 탑동 종택(동쪽, 개념 배치) ----------
    lay7(2);
    { const ZT=[]; const y0=.9;
      ZT.push(hall7({x:27,z:-14,layer:2,bays:[2.6,2.8,2.8,2.6],dbays:[2.2,2.4],y0,bm:.7,H:2.6,cr:.15,roof:'p',rh:2.5,ov:1.3,fill:(sd,i)=>sd==='f'?(i===1||i===2?'door':'win'):'wall'}));
      ZT.push(hall7({x:19,z:-6,ry:Math.PI/2,layer:2,bays:[2.5,2.5,2.5,2.5],dbays:[2.2],y0:.5,bm:.5,H:2.4,cr:.14,roof:'m',rh:2.0,ov:1.0,fill:(sd,i)=>sd==='f'?(i===1?'door':'wall'):'wall'}));
      ZT.push(hall7({x:35,z:-6,ry:-Math.PI/2,layer:2,bays:[2.5,2.5,2.5],dbays:[2.2],y0:.5,bm:.5,H:2.4,cr:.14,roof:'m',rh:2.0,ov:1.0,fill:()=>'wall'}));
      ZT.push(hall7({x:24,z:8,layer:2,bays:[2.6,2.6,2.6,2.6],dbays:[2.3,2.3],y0:.7,bm:.6,H:2.6,cr:.15,roof:'p',rh:2.4,ov:1.3,fill:(sd,i)=>sd==='f'?(i%2?'door':'win'):'wall'}));
      ZT.push(hall7({x:44,z:16,layer:2,bays:[2.4,2.4,2.4],dbays:[2.2,2.2],y0:1.2,bm:.5,H:2.5,cr:.14,roof:'p',rh:2.3,ov:1.2,lift:0,fill:(sd,i)=>sd==='f'?'open':'wall'})); // 북정(개울가) — 개념
      wallsI([[12,-24,54,-24],[12,-24,12,1],[12,1,12,20],[12,20,40,20],[54,-24,54,6]],1.8,C7.MUD,{grp:K.layer(2)}); }
    // ---------- 배경: 마당 나무·강가 ----------
    { const F=[]; for(const [x,z,h,k] of [[-9,-12,10,0],[9,-11,9,1],[14,-30,12,0],[40,-28,11,1],[58,0,12,0],[-30,-22,10,1],[-34,18,9,0],[48,34,9,0]]) F.push([x,TR.h(x,z),z,h,k,E.r(),1]); E.forest(F,{trunks:true,cast:true,grp:K.life}); }
    tidy7(1); K.cur=null; }},
 maengssi:{dims:"충남 아산시 배방읍 중리, 설화산을 서쪽으로 등지고 동쪽을 바라봄 · 고려 말 최영 장군의 집을 손녀사위 맹사성이 물려받았다고 전함 · 지금 남은 살림집 가운데 가장 오래된 옛 모습을 지닌 집으로 꼽힘 · 고택: 정면 4칸·측면 3칸, 가운데 2칸 큰 대청(우물마루·연등천장)과 좌우 온돌방, 工(H)자형 평면에 맞배지붕·홑처마 — 가운데 용마루를 양쪽 방 위 용마루가 받아 앞뒤로 박공을 냄 · 막돌 허튼층 낮은 기단, 네모 기둥, 단익공 · 맹사성이 심었다고 전하는 은행나무 두 그루(쌍행수, 600년 넘음) · 사당 세덕사(정면 3칸·측면 2칸 맞배) — 맹유·맹희도·맹사성 위패 · 맹사성·황희·권진 세 정승이 나무를 세 그루씩 심어 이름 붙은 정자 구괴정 · 1963 사적",desc:"맹씨행단은 조선 초 이름난 재상 맹사성의 집안이 대대로 지켜 온 옛집이에요. 고려 말 최영 장군이 살던 집을 손녀사위인 맹사성이 물려받았다고 전하며, 지금 남은 살림집 가운데 가장 오래된 모습을 지닌 집으로 꼽혀요. 집은 정면 네 칸·옆면 세 칸의 작은 맞배집인데, 가운데 두 칸 대청을 양쪽 방이 감싸 하늘에서 보면 '工' 자처럼 생겼고 양쪽 방 지붕의 박공이 앞뒤로 나 있어요. 앞마당에는 맹사성이 심었다는 은행나무 두 그루가 600년 넘게 서 있어 '행단'이라는 이름이 붙었어요. 집 뒤 높은 곳에는 맹씨 세 분을 모신 사당 세덕사가 있고, 세 정승이 나무를 심었다는 정자 구괴정도 함께 남아 있어요.",feats:["정면 4칸·측면 3칸 工자형 맞배집 — 가운데 대청, 양쪽 박공","600년 넘은 은행나무 두 그루(쌍행수)","막돌 낮은 기단과 그을린 네모 기둥의 소박한 집","집 뒤 높은 단 위의 사당 세덕사","세 정승의 나무에서 이름을 딴 정자 구괴정"],see:["은행나무 아래에서 올려다본 집의 앞모습과 두 박공","대문에서 오른쪽으로 돌아 계단을 올라 마주하는 집","세덕사 앞 단에서 내려다본 지붕과 은행나무"],plan:{"w":70,"d":60,"walls":[[-5.9,-3.9,11.8,7.8]],"circles":[[-9.5,12,5],[8.5,16,5]],"notes":[[0,0,"고택(工자)"],[-9.5,12,"은행나무"],[8.5,16,"은행나무"],[0,-20,"세덕사"],[24,12,"구괴정"],[10,30,"대문"],[0,-60,"설화산"]],"grid":5},sec:{"h":7,"d":7.8,"hanok":1},eye:{"az":1.4,"el":0.06,"dist":.36,"cy":3.0,"cx":0,"cz":1},thumb:{"c":[0,0],"y":3,"r":20,"az":1.45,"el":0.34},build(K){
// 출처: 한국민족문화대백과 「아산 맹씨 행단」(정면 4칸·측면 3칸, 가운데 2칸 대청·좌우 온돌방, 맞배·홑처마, 가운데 용마루를 양쪽 방 위 용마루가 받아 전후면 박공, 막돌 허튼층 낮은 기단, 네모뿔대 초석·네모기둥, 우물마루·연등천장, 앞마당 은행나무 수령 600년, 1963.1.21 사적, 배방읍 중리 300) · 대한건축학회 논문(koreascience JAKO201170764945279: 정면 4칸·측면 3칸 H자형 맞배, 건축면적 약 93 ㎡, 단익공·주심첨차, 1920년대 이전엔 앞에 행랑채·사랑채, 세덕사 정면 3칸·측면 2칸 맞배, 구괴정 — 나무 9주) · 한국관광공사 「아산 맹씨 행단」(설화산을 서쪽으로 등지고 배방산을 동북쪽으로 바라봄, 최영 장군 집을 손녀사위 맹사성에게 물려줌, 쌍행수, 봉설 장식) · 경남신문 knnews(솟을대문 → 오른쪽으로 돌아 계단을 올라 집, 은행나무 두 그루, 구괴정 — 세 정승이 나무 세 그루씩, 세덕사 — 맹유·맹희도·맹사성 위패, 사방 돌담, 앞 금곡천)
// 갈림: 구괴정 나무 — 논문은 회화나무, 기사는 느티나무.
// 추정: 칸 폭(대청 2.9 m×2, 방 3.0 m, 측면 2.6 m×3), 가운데 대청 앞뒤로 물린 깊이(측면 2칸), 기둥·지붕 높이, 창호 구성, 은행나무 높이(약 24 m)·위치, 세덕사·구괴정·대문·담의 위치와 크기(개념 배치), 구괴정 칸수(2×1칸 팔작), 단 높이(집 단 1.6 m·세덕사 단 +2.4 m), 설화산 거리·높이. 모형 정면(+z)=동쪽(집이 바라보는 쪽)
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


    // ---------- 0: 지형 — 설화산 동쪽 기슭, 세 단(앞마당·집·세덕사) ----------
    K.layer(0);
    const lv=(x,z)=>{ let h=0; if(z<-13) h=2.4; else if(z<-12.2) h=2.4*(-12.2-z)/.8; if(z>7) h=z<7.6?-1.6*(z-7)/.6:-1.6; if(z<-30) h=2.4+Math.pow(-z-30,1.2)*.22; if(Math.abs(x)>22) h+=Math.pow(Math.abs(x)-22,1.1)*.05*(z<0?1:.4); return h; };
    const TR=site7({flat:[-60,60,-50,50],R:2600,ramp:320,hold:40,rough:.4,base:lv,xs:[-22,-16,16,22],zs:[-30,-13,-12.2,7,7.6,30],n:170,
      hills:[[-30,-650,520,420,300,1.6],[600,-900,800,600,220,1.3],[900,700,600,500,140,1.3],[-1200,400,700,700,160,1.3]],
      groundC:(x,z,n)=>(Math.abs(x)<22&&z>-34&&z<32)?[.6+.03*n,.56+.03*n,.46+.03*n]:[.44+.04*n,.5+.05*n,.32+.03*n],near:70,forest:{R:1800,sp:11,clear:70,minH:4,dens:.8,h:11,hv:6}});
    { K.cur=K.layer(0); // 단 석축(막돌)
      tbox(0,-1.7,7.3,44,1.72,.6,STW,2.2); tbox(0,-.1,-12.6,44,2.52,.6,STW,2.2); stairs7(10,7.6,2.2,1.6,8,0,C7.ST).position.y=-1.6; stairs7(0,-12.3,2.2,2.4,10,Math.PI,C7.ST);
      flat7(0,-3,40,18,.02,MAS,3); flat7(0,18,40,20,-1.58,C7.GRS,4); flat7(10,20,2.6,22,-1.55,MAS,2); }
    // ---------- 1: 고택(工자형 맞배) ----------
    lay7(1);
    const COLD=C7.WDD; const y0=.45;
    const MH=hall7({x:0,z:0,layer:1,bays:[2.9,2.9],dbays:[2.4,2.4],y0,bm:.55,H:2.75,cr:.15,colMat:COLD,beamMat:COLD,ik:true,roof:'m',rh:2.0,ridge:false,ov:1.05,sori:.15,fill:(sd)=>sd==='f'||sd==='b'?'door':'open'});
    const WG=[]; for(const s of [-1,1]){ const g=hall7({x:s*(2.9+1.5),z:0,ry:Math.PI/2,layer:1,bays:[2.6,2.6,2.6],dbays:[3.0],y0,bm:.55,H:2.75,cr:.15,colMat:COLD,beamMat:COLD,ik:true,roof:'m',rh:2.5,ov:1.05,sori:.15,fill:(sd,i)=>(sd==='l'||sd==='r')?'win':(i===1&&((s<0&&sd==='b')||(s>0&&sd==='f'))?'open':'wall')}); pung7(g,1.05,C7.WDD); WG.push(g); }
    { K.cur=K.layer(1); K.b(0,MH.ye+2.0-.15,0,6.0,.42,.7,C7.DR); K.b(0,y0+.02,0,5.6,.14,4.6,C7.WDL); stairs7(0,3.0,1.6,y0,2,0,C7.ST); }
    // ---------- 2: 세덕사(뒤 높은 단) · 담 · 삼문 ----------
    lay7(2);
    { const g=hall7({x:0,z:-21,layer:2,bays:[2.6,2.8,2.6],dbays:[2.2,2.2],y0:2.4+.6,bm:.6,baseMat:STW,H:2.6,cr:.15,ik:true,roof:'m',rh:2.2,ov:1.1,fill:(sd)=>sd==='f'?'pan':'wall'}); pung7(g,1.1,C7.WDD);
      hall7({x:0,z:-14.6,layer:2,bays:[2.2],dbays:[1.6],y0:2.4+.2,bm:.3,H:2.2,cr:.12,roof:'m',rh:1.4,ov:.8,fill:(sd)=>sd==='f'||sd==='b'?'pan':'wall'});
      wallsI(rectSegs(0,-20.5,16,12,2.6,2.4).concat([]),1.5,STW,{grp:K.layer(2),th:.5}); }
    // ---------- 3: 구괴정·대문·둘레 돌담 ----------
    lay7(3);
    { hall7({x:24,z:12,ry:-Math.PI/2,layer:3,bays:[2.4,2.4],dbays:[2.2],y0:.55,bm:.4,H:2.4,cr:.13,roof:'p',rh:1.9,ov:1.0,fill:()=>'open'}).g.position.y=-1.6;
      { const dm=hall7({x:10,z:30,layer:3,bays:[2.6,2.8,2.6],dbays:[2.2],y0:.3,bm:.3,H:2.4,cr:.13,roof:'m',rh:1.6,ov:.9,fill:(sd,i)=>i===1?'pan':'wall'}); dm.g.position.y=-1.6; pung7(dm,.9,C7.WDD); }
      wallsI([[-20,-12,-20,32,-1.6],[20,-12,20,32,-1.6],[-20,32,6,32,-1.6],[14,32,20,32,-1.6],[-20,-12,-8,-12],[8,-12,20,-12]],1.4,STW,{grp:K.layer(3),th:.55}); }
    // ---------- 4: 은행나무 두 그루(쌍행수) · 구괴정 둘레 큰 나무 ----------
    lay7(4);
    { K.cur=K.layer(4); const LV=K.col(0x8fae3e,{roughness:.9,flatShading:true}), LV2=K.col(0xa9b84a,{roughness:.9,flatShading:true}), TK=K.col(0x5d5147,{roughness:1});
      const gk=(x,z,h,sd)=>{ const yb=TR.h(x,z); const tg=[]; const tr=new T.CylinderGeometry(.5,1.05,h*.62,10); tr.translate(x,yb+h*.31,z); tg.push(tr); for(let k=0;k<6;k++){ const a=k*1.05+sd, L=3+k%3; const br=new T.CylinderGeometry(.12,.3,L,6); br.translate(0,L/2,0); br.rotateZ(.9); br.rotateY(a); br.translate(x,yb+h*(.35+k*.07),z); tg.push(br); } merge(tg,TK,true);
        const cg=[], cg2=[]; let s=Math.round(sd*100); const rr=()=>{ s=(s*16807)%2147483647; return s/2147483647; }; for(let k=0;k<11;k++){ const t=k===10?1:rr(), yy=yb+h*(.44+.48*t), rm=(1-t*.62)*h*.2; const a=rr()*6.3, q=(k===10?0:rr())*rm*.65; const ic=new T.IcosahedronGeometry(rm*(.5+rr()*.22)+1,1); ic.scale(1,.82,1); ic.translate(x+Math.cos(a)*q,yy,z+Math.sin(a)*q); (k%3?cg:cg2).push(ic); } merge(cg,LV,true); merge(cg2,LV2,true); };
      gk(-9.5,12,24,.3); gk(8.5,16,22,1.7);
      const F=[]; for(const [x,z,h] of [[30,5,11],[31,18,10],[24,22,9]]) F.push([x,TR.h(x,z),z,h,0,E.r(),.9]); E.forest(F,{trunks:true,cast:true,grp:K.life}); }
    // ---------- 배경: 마을 집(멀리) ----------
    { const B=[]; let s=23; const rr=()=>{ s=(s*16807)%2147483647; return s/2147483647; }; for(let x=-300;x<=300;x+=20) for(let z=40;z<=360;z+=18){ const xx=x+(rr()-.5)*8, zz=z+(rr()-.5)*6; if(rr()<.45) continue; if(Math.abs(xx)<40&&zz<70) continue; B.push([xx,zz,9+rr()*4,8+rr()*3,TR.h(xx,zz)+3+rr()*3,[0xc9c2b4,0xb8b2a6,0xd6d0c4,0x9aa3a8,0xb06a52][Math.floor(rr()*5)]]); } blocks7(B,0); }
    tidy7(1); K.cur=null; }},
 seonbyeongguk:{dims:"충북 보은군 장안면 개안리, 속리산에서 흘러온 개울이 둘로 갈라졌다 만나는 모래섬 · 1919~1921 보성 선씨 선영홍(호 우당)·선정훈 부자가 이름난 대목을 불러 지었다고 전함(1924까지로 적은 자료도 있음) · 지금 이름은 '보은 우당고택' · 사랑채: 工(H)자형, 정면 8칸·측면 6칸, 팔작지붕, 남향 · 안채: 工(H)자형, 정면 8칸·측면 6칸, 팔작지붕, 사랑채 서쪽에서 서(남서)쪽을 바라봄 — 가운데 대청 앞뒤 툇마루가 모든 방과 이어짐 · 사당: 정면 3칸·측면 2칸 팔작, 옆에 3칸 재실 · 행랑채: 안채 앞을 ㄷ자로 감쌈(정면 18칸) · 사랑채 앞 솟을대문 · 홑처마에 서까래가 길어 처마가 깊음, 높은 돌 기단 · 넓은 소나무 숲 · 1984 국가민속문화유산",desc:"보은 선병국 가옥(지금 이름 우당고택)은 속리산에서 내려온 맑은 개울이 갈라졌다 다시 만나는 모래섬 위, 아름드리 소나무 숲 한가운데 자리한 큰 한옥이에요. 1919년부터 1921년까지 보성 선씨 집안이 당대 최고의 목수들을 불러 지었다고 전해요. 남쪽을 바라보는 사랑채와 그 서쪽의 안채는 모두 가운데 대청 양쪽으로 방이 튀어나온 '工' 자 모양의 큰 팔작집이고, 안채 앞은 'ㄷ' 자로 이어진 긴 행랑채가 감싸 안마당을 만들어요. 가장 안쪽 북쪽에는 사당과 재실이 있어요. 높은 돌 기단과 넓은 기둥 간격, 깊은 처마, 섬세한 창살이 20세기 초 큰 부잣집 한옥의 솜씨를 잘 보여 줘요.",feats:["가운데 대청 양쪽으로 방이 튀어나온 工자형 팔작집 두 채(사랑채·안채)","안채 앞을 ㄷ자로 감싸는 긴 행랑채와 안마당","높은 돌 기단, 넓은 기둥 간격, 깊은 처마","가장 안쪽의 사당(정면 3칸 팔작)과 재실","개울이 감싸는 모래섬 위 아름드리 소나무 숲"],see:["솟을대문 안에서 본 사랑채의 工자 정면과 두 팔작 합각","행랑채 안대문을 지나 들어선 안채 마당","소나무 숲 사이로 보이는 긴 행랑채 지붕 선"],plan:{"w":120,"d":100,"walls":[[-3,-5.3,18.4,12.6],[-30.3,-9.2,12.6,18.4],[-46,-20,3,40],[-27,-42,8,5]],"notes":[[6,1,"사랑채"],[-24,0,"안채"],[-45,0,"행랑채(ㄷ자)"],[6,24,"솟을대문"],[-24,-40,"사당"],[0,70,"개울"]],"grid":10},sec:{"h":8,"d":12.6,"hanok":1},eye:{"az":1.45,"el":0.07,"dist":.21,"cy":3.8,"cx":5,"cz":3},thumb:{"c":[-12,-6],"y":3,"r":40,"az":1.15,"el":0.34},build(K){
// 출처: 한국민족문화대백과 「보은 우당고택」(1919~1921, 당대 제일의 목수, 사랑채 H자형 정면 8칸·측면 6칸 팔작, 안채 H자형 정면 8칸·측면 6칸 팔작 — 사랑채 서쪽에 서향, 사당 一자형 정면 3칸·측면 2칸 팔작·옆 재실 3칸, 문간채 ㄷ자형 정면 18칸·측면 11/10칸 맞배, 솟을대문, 홑처마·긴 서까래, 속리산 개울 중간 삼각주 — 배 모양 섬, 아름드리 소나무 숲 중앙, 1984.1.14 국가민속문화유산) · 디지털인문학 위키 「보은 우당고택」(사당은 북쪽, 안채는 남서향·사랑채는 남향, 행랑채가 안채 앞을 ㄷ자로 감싸고 남쪽 끝에 안대문, 안채·사랑채 각각 담으로 둘러 따로 공간, 工자 평면 — 대청 앞뒤 툇마루가 모든 방과 이어짐, 사당 3칸×2칸 팔작 소로수장집, 재실 ㄴ자 3칸 왼쪽, 넓은 기둥 간격·높은 기단·섬세한 창살, 개울 하류 모래섬의 솔숲, 15,894 ㎡, 선영홍·선정훈) · 오마이뉴스(약 134칸, 경복궁 공사에 참여한 대목, 안채와 사랑채는 안담으로 완전히 나뉨, 사랑채는 솟을대문을 향해 남향, 사랑채 마당의 기운 소나무)
// 갈림: 건립 1919~1921(백과·DH 2026) / 1919~1924(DH 2019 영문). 선영홍 집안 본관 — 보성 선씨(DH 2026) / 보은 선씨(DH 2019 한글판).
// 추정: 칸 폭(정면 2.3 m·측면 2.1 m), 工자 날개·가운데 몸 크기(날개 2칸×6칸, 가운데 4칸×4칸), 기둥·지붕 높이, 기단 높이(1.0 m), 창호 구성, 각 채의 정확한 위치·거리(개념 배치), 행랑채 칸 폭(2.2 m)·깊이, 사당·재실 위치, 솟을대문·사랑 행랑 크기, 안담·바깥담 선, 개울 폭·섬 크기, 소나무 숲 밀도, 둘레 산 거리·높이. 안채 방향은 서쪽으로 둠. 모형 정면(+z)=남쪽(사랑채가 바라보는 쪽)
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


    // ---------- 0: 지형 — 개울이 감싼 모래섬, 둘레 속리산 자락 ----------
    K.layer(0);
    const isl=(x,z)=>Math.pow((x+8)/118,2)+Math.pow((z+4)/88,2);
    const wat=(x,z)=>{ const q=isl(x,z); return q>1.08&&q<1.55; };
    const base=(x,z)=>{ const q=isl(x,z); if(q>1.55) return Math.min(6,(q-1.55)*8); return 0; };
    const TR=site7({flat:[-90,70,-60,60],R:2600,ramp:420,hold:120,rough:.25,base,water:wat,waterY:-.9,n:170,
      hills:[[-300,-900,900,600,380,1.4],[900,-300,600,700,300,1.4],[-1100,300,600,800,260,1.3],[300,1200,900,500,220,1.3]],
      groundC:(x,z,n)=>{ const q=isl(x,z); if(q>1.0&&q<1.62) return [.72+.03*n,.67+.03*n,.55+.02*n]; return (Math.abs(x+12)<52&&z>-48&&z<34)?[.66+.03*n,.6+.03*n,.48+.02*n]:[.47+.04*n,.5+.05*n,.34+.03*n]; },near:200,
      forest:{R:1900,sp:9,clear:.01,minH:-1,dens:.82,h:16,hv:5,kind:1,ok:(x,z)=>{ const q=isl(x,z); if(q>1.0&&q<1.62) return false; return !(x>-58&&x<36&&z>-50&&z<36)&&!(Math.abs(x-6)<9&&z>30&&z<80); }}});
    // H자 집: 가운데 몸(팔작, 가로 용마루) + 양 날개(팔작, 세로 용마루) — 정면 8칸×측면 6칸
    const BX=2.3, BZ=2.1;
    const hHouse=(x,z,ry,lay,o)=>{ const G=new T.Group(); G.position.set(x,0,z); G.rotation.y=ry; K.layer(lay).add(G); const y0=1.0;
      const fillW=(sd,i)=>sd==='l'||sd==='r'?(i%2?'win':'door'):'wall';
      for(const s of [-1,1]){ hall7({parent:G,x:s*3*BX,z:0,ry:Math.PI/2,bays:[BZ,BZ,BZ,BZ,BZ,BZ],dbays:[BX,BX],y0,bm:.7,baseMat:ASH,H:2.9,cr:.16,ik:true,roof:'p',rh:2.6,ov:1.45,sori:.45,fill:(sd,i)=>{ const out=(s<0&&sd==='b')||(s>0&&sd==='f'); if(sd==='l'||sd==='r') return i%2?'win':'door'; return out?'win':'wall'; }}); }
      hall7({parent:G,x:0,z:0,bays:[BX,BX,BX,BX],dbays:[BZ,BZ,BZ,BZ],y0,bm:.7,baseMat:ASH,H:2.9,cr:.16,ik:true,roof:'p',rh:2.2,ov:1.2,sori:.35,fill:(sd,i)=>sd==='f'||sd==='b'?(i===1||i===2?'door':'win'):'wall'});
      const prev=K.cur; K.cur=G; for(const sd of [-1,1]){ K.b(0,y0,sd*(2*BZ+.55),4*BX,.16,1.0,C7.WDL); const st=stairs7(0,sd*(2*BZ+1.05),2.4,y0,4,sd<0?Math.PI:0,ASH); } K.cur=prev; return G; };
    // ---------- 1: 사랑채(남향) ----------
    lay7(1); hHouse(6,4,0,1);
    // ---------- 2: 안채(서향) ----------
    lay7(2); hHouse(-24,0,-Math.PI/2,2);
    // ---------- 3: 행랑채(ㄷ자, 안채 앞) · 사랑 행랑·솟을대문 ----------
    lay7(3);
    { const row=(x,z,ry,n,dz,fillF)=>{ const g=hall7({x,z,ry,layer:3,bays:Array(n).fill(2.2),dbays:dz||[2.4],y0:.45,bm:.4,H:2.4,cr:.13,roof:'m',rh:1.7,ov:1.0,fill:fillF||((sd,i)=>sd==='f'?(i%3===1?'door':'win'):'wall')}); pung7(g,1.0,C7.WDD); return g; };
      row(-47,0,-Math.PI/2,18,[2.4],(sd,i)=>sd==='b'?(i===8?'open':(i%3===1?'door':'win')):'wall');
      row(-35,-21.2,0,9); row(-35,21.2,Math.PI,9,[2.4],(sd,i)=>sd==='f'?(i===0?'open':(i%3===1?'door':'win')):'wall');
      // 사랑 앞 행랑 + 솟을대문(가운데 높게)
      row(-6,27,Math.PI,5); row(18,27,Math.PI,5);
      const sd=hall7({x:6,z:27,layer:3,bays:[3.0],dbays:[2.6],y0:.4,bm:.4,H:3.6,cr:.15,roof:'m',rh:1.9,ov:1.1,fill:(sd)=>sd==='f'||sd==='b'?'pan':'wall'}); pung7(sd,1.1,C7.WDD); }
    // ---------- 4: 사당·재실(북쪽) ----------
    lay7(4);
    { const g=hall7({x:-24,z:-40,layer:4,bays:[2.6,2.8,2.6],dbays:[2.3,2.3],y0:1.2,bm:.7,baseMat:ASH,H:2.7,cr:.15,ik:true,roof:'p',rh:2.4,ov:1.25,fill:(sd)=>sd==='f'?'pan':'wall'});
      const j=hall7({x:-36,z:-38,layer:4,bays:[2.4,2.4,2.4],dbays:[2.2],y0:.6,bm:.5,H:2.4,cr:.13,roof:'m',rh:1.7,ov:1.0,fill:(sd,i)=>sd==='f'?(i===1?'door':'win'):'wall'}); pung7(j,1.0,C7.WDD);
      wallsI(rectSegs(-24,-39,16,12,2.4),1.5,C7.WH,{grp:K.layer(4),th:.45}); hall7({x:-24,z:-33,layer:4,bays:[2.2],dbays:[1.4],y0:.3,bm:.3,H:2.2,cr:.12,roof:'m',rh:1.3,ov:.7,fill:(sd)=>sd==='f'||sd==='b'?'pan':'wall'}); }
    // ---------- 5: 안담·바깥담 ----------
    lay7(5);
    { wallsI([[-8,-14,22,-14],[22,-14,22,27],[-8,-14,-8,27],[-50,-24,-8,-24],[-50,24,-8,24],[-50,-24,-50,24],[-8,-34,-8,-24]],1.7,C7.WH,{grp:K.layer(5),th:.45}); }
    // ---------- 배경: 사랑 마당의 기운 소나무 · 마당 소나무 · 섬 솔숲 ----------
    { K.cur=K.layer(5); const LP=K.col(0x3f5d36,{roughness:.95,flatShading:true}), TK=K.col(0x7a4f37,{roughness:1}); // 기운 소나무
      const tg=[]; const tr=new T.CylinderGeometry(.22,.38,8,8); tr.translate(0,4,0); tr.rotateZ(.42); tr.translate(16,0,17); tg.push(tr); merge(tg,TK,true);
      const cg=[]; for(const [dx,dy,dz,r] of [[-3.6,7.6,0,2.2],[-2.2,6.8,.8,1.6],[-4.8,7.0,-.6,1.5]]){ const ic=new T.IcosahedronGeometry(r,1); ic.scale(1.4,.45,1.2); ic.translate(16+dx,dy,17+dz); cg.push(ic); } merge(cg,LP,true);
      const F=[]; for(const [x,z,h] of [[30,10,16],[32,-8,17],[-56,28,15],[-60,-30,17],[14,-24,16],[-4,-30,15],[34,24,15],[-16,34,16]]) F.push([x,TR.h(x,z),z,h,1,E.r(),.75]); { let sd=91; const rr=()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; }; for(let i=0;i<260&&F.length<70;i++){ const x=-120+rr()*225, z=-88+rr()*170; if(isl(x,z)>.92) continue; if(x>-60&&x<38&&z>-52&&z<38) continue; if(Math.abs(x-6)<10&&z>30) continue; F.push([x,TR.h(x,z),z,13+rr()*5,1,rr(),.7]); } } E.forest(F,{trunks:true,cast:true,grp:K.life}); }
    tidy7(1); K.cur=null; }},
};
