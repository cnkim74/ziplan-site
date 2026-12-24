const BSIG_PATCH={
 urbanhive:{dims:"2004년 6월 설계 시작 · 2006년 2월 착공 · 2008년 9월 완공 · 설계 김인철(아르키움) · 구조 SEN 구조기술사사무소(이창남) · 서울 강남구 논현동, 강남대로 신논현역 사거리 모서리 · 지하 4층·지상 17층 · 대지 1,000.9 ㎡ · 건축 면적 584.78 ㎡ · 연면적 10,166.89 ㎡ · 두께 40 cm 노출 콘크리트 외벽에 안지름 약 1 m(1,050 mm) 둥근 구멍 약 3,300개 · 기둥 없는 사무실 폭 17.35 m",desc:"어반하이브는 강남대로 신논현역 사거리 모퉁이에 선 17층 업무 빌딩으로, 2008년에 완공됐어요. 건축가 김인철은 보통 빌딩처럼 기둥과 보로 뼈대를 세우고 유리를 거는 대신, 두께 40 cm짜리 콘크리트 바깥벽 자체가 건물 무게를 받치게 했어요. 그 벽에 지름 1 m쯤 되는 둥근 구멍 약 3,300개를 벌집처럼 엇갈려 뚫어서, 이름처럼 '도시의 벌집'이 됐어요. 구멍 난 벽 안쪽에는 유리벽이 한 겹 더 있어서, 두 벽 사이 틈이 햇빛과 찬바람을 막아 줘요. 바깥벽과 가운데 코어만으로 버티니 안쪽 사무실은 기둥 없이 넓게 쓸 수 있고, 1·2층은 큰 로비 대신 카페로 길에 열려 있어요.",feats:["두께 40 cm 노출 콘크리트 외벽이 그대로 구조 — 기둥 없는 사무실","지름 약 1 m 둥근 구멍 약 3,300개를 벌집처럼 엇갈려 뚫은 벽","구멍 벽 안쪽 유리벽과 그 사이 틈(이중 외피)","모퉁이를 크게 뚫은 출입구와 세모난 입구, 한쪽 모서리를 덜어 낸 주차 입구","외벽 꼭대기가 옥상 정원을 둘러싸는 난간이 됨"],see:["강남대로 건너편에서 본 구멍 가득한 회색 상자","1층 카페 앞 모퉁이에서 올려다본 둥근 구멍","저녁 불빛이 구멍마다 새어 나오는 모습"],plan:{"w":60,"d":60,"walls":[[0,12.1,24.2,.4],[0,-12.1,24.2,.4],[12.1,0,.4,24.2],[-12.1,0,.4,24.2]],"notes":[[0,0,"사무실 · 가운데 코어"],[0,22,"강남대로"],[22,0,"옆길"]],"grid":6},sec:{"h":70,"d":24},eye:{"az":0.92,"el":0.06,"dist":1.55,"cy":34},thumb:{"c":[0,0],"y":34,"r":105,"az":0.95,"el":0.12},build(K){
// 출처: 아르키움 공식 작품 소개 「2008 Urban Hive」(논현동, 대지 1,000.9 ㎡, 건축 면적 584.78 ㎡, 연면적 10,166.89 ㎡, B4/17F, RC+TSC, 노출 콘크리트·24 mm 로이 복층유리, 설계 2004.6~2007.4, 시공 2006.2~2008.9) · 포스코 뉴스룸 「똑똑한 보가 만들어낸 신개념 건축 어반하이브」 2020-08-14(지상 17층, 대지 약 1,000 ㎡, 지름 1 m 구멍 약 3,300개, 벽 두께 40 cm 내력벽, 기둥 없는 폭 17.35 m, TSC 합성보 높이 60 cm, 1·2층 카페, 구조 SEN 이창남) · Dezeen 2014-04 「Archium's Urban Hive」(강남대로 사거리 모퉁이, 안지름 1,050 mm 구멍, 내력 외벽 400 mm, 이중 외피(안쪽 유리 커튼월), 한 모서리를 덜어 낸 지하 주차 입구, 반대 모서리의 구멍과 세모 개구부가 주 출입구, 목재로 싼 코어, 옥상 정원과 데크)
// 추정: 평면을 24.2 m 정사각형으로(건축 면적 584.78 ㎡에서 역산), 1층 5.4 m·기준층 3.9 m(높이 약 68 m + 외벽 난간 2.7 m — 출처에 높이 없음), 구멍 간격 1.4 m 엇갈림(면적 ÷ 3,300개로 맞춤), 모퉁이 큰 구멍·세모 입구·주차 모서리의 위치와 크기, 옆길 방향(+x), 둘레 빌딩 배치(압축)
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
      if(o.lift){ const lc=cols.map(c=>[c[0],yb+c0,c[1]]); if(o.sqLowEdge){ const ed=[],inn=[]; cols.forEach((c,i)=>(c[2]?ed:inn).push(lc[i])); inst(boxG(r*2.8,o.lift-c0,r*2.8),o.lowMat||C7.GRAN,ed); inst(cylG(r*1.45,o.lift-c0,14,r*1.45),o.lowMat||C7.GRAN,inn); } else if(o.sqLow) inst(boxG(r*2.8,o.lift-c0,r*2.8),o.lowMat||C7.GRAN,lc); else inst(cylG(r*1.05,o.lift-c0,10,r),COL,lc);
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
    // ---- K10 C: 로프트(층마다 둘레 고리 → 옆면) · 관(점 목록 → 상자 사슬) ----
    const loftG=(rings,o)=>{ o=o||{}; const R=rings.length, n=rings[0].length, tu=o.tu||4, tv=o.tv||3.3; const P=[],U=[],I=[];
      for(let j=0;j<R;j++){ let s=0; for(let i=0;i<=n;i++){ const p=rings[j][i%n]; if(i>0){ const q=rings[j][i-1]; s+=Math.hypot(p[0]-q[0],p[2]-q[2]); } P.push(p[0],p[1],p[2]); U.push(s/tu,p[1]/tv); } }
      const W=n+1; for(let j=0;j<R-1;j++) for(let i=0;i<n;i++){ const a=j*W+i,b=a+1,c=a+W,d=c+1; I.push(a,c,b,b,c,d); }
      if(o.cap!==false){ const L=rings[R-1]; let cx=0,cy=0,cz=0; L.forEach(p=>{cx+=p[0];cy+=p[1];cz+=p[2];}); const c0=P.length/3; P.push(cx/n,cy/n+(o.capUp||0),cz/n); U.push(0,0); const b0=P.length/3; L.forEach(p=>{ P.push(p[0],p[1],p[2]); U.push(p[0]/tu,p[2]/tu); }); for(let i=0;i<n;i++) I.push(c0,b0+i,b0+(i+1)%n); }
      const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(P,3)); g.setAttribute('uv',new T.Float32BufferAttribute(U,2)); g.setIndex(I); g.computeVertexNormals(); return g; };
    const loft=(rings,mat,o)=>{ const m=new T.Mesh(loftG(rings,o),mat); if(o&&o.ds){ m.material=mat.clone(); m.material.side=T.DoubleSide; } return put(m,!(o&&o.noCast)); };
    const tubeGs=(pts,w,h,gs)=>{ const Z=new T.Vector3(0,0,1), D=new T.Vector3(), Q=new T.Quaternion(); for(let i=0;i<pts.length-1;i++){ const a=pts[i], b=pts[i+1]; D.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]); const L=D.length(); if(L<.01) continue; D.normalize(); Q.setFromUnitVectors(Z,D); const g=new T.BoxGeometry(w,h,L+w*.6); g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(Q)); g.translate((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2); gs.push(g); } return gs; };


    // ---- 이 건물 전용 ----
    K.life.children.forEach(o=>{ if(Math.abs(o.position.x)<90&&Math.abs(o.position.z)<90) o.visible=false; });
    // 구멍 벽 질감: 한 장 = 2.8 m — 1.4 m 간격, 줄마다 0.7 m 엇갈림, 구멍 안지름 1.05 m(안쪽은 유리에 비친 어두운 빛)
    const hTex=E.tex('uhv_h',512,(g,N,rr)=>{ g.fillStyle='#c4c1ba'; g.fillRect(0,0,N,N); for(let i=0;i<9000;i++){ g.fillStyle=`rgba(${rr()<.5?70:255},${rr()<.5?70:255},${rr()<.5?70:255},${.03+rr()*.04})`; g.fillRect(rr()*N,rr()*N,2,2); }
        g.strokeStyle='rgba(90,88,84,.18)'; g.lineWidth=1.2; for(const y of [N*.5,N]){ g.beginPath(); g.moveTo(0,y-1); g.lineTo(N,y-1); g.stroke(); }
        const S=N/2.8, R0=1.05/2*S; const hole=(cx,cy)=>{ for(const ox of [-N,0,N]) for(const oy of [-N,0,N]){ const x=cx+ox, y=cy+oy; if(x<-R0*1.3||x>N+R0*1.3||y<-R0*1.3||y>N+R0*1.3) continue;
            g.fillStyle='#8d8a84'; g.beginPath(); g.arc(x,y,R0*1.12,0,7); g.fill(); g.fillStyle='#a8a59f'; g.beginPath(); g.arc(x+R0*.1,y-R0*.1,R0*1.04,0,7); g.fill();
            const gr=g.createLinearGradient(x,y-R0,x,y+R0); gr.addColorStop(0,'#47535c'); gr.addColorStop(.55,'#2c3439'); gr.addColorStop(1,'#3b464d'); g.fillStyle=gr; g.beginPath(); g.arc(x+R0*.05,y+R0*.06,R0*.93,0,7); g.fill();
            g.fillStyle='rgba(200,215,225,.16)'; g.beginPath(); g.arc(x-R0*.25,y-R0*.3,R0*.38,0,7); g.fill(); } };
        for(let r=0;r<2;r++){ const y=(r+.5)*N/2; for(let c=0;c<3;c++) hole((c+(r?.5:0))*N/2,y); } });
    const HW=E.tmat(hTex,0xc4c1ba,{roughness:.9});
    const CON=K.col(0xbdbab3,{roughness:.9}), GL=K.col(0x34434c,{roughness:.1,metalness:.5}), GLL=K.col(0x8fa7b3,{roughness:.08,metalness:.3,transparent:true,opacity:.55}), WOOD=K.col(0x9a7452,{roughness:.8}), PAVE=K.col(0xbcb7ad,{roughness:.95}), ROAD=K.col(0x4a4b4d,{roughness:.95}), LINE=K.col(0xe8e6de,{roughness:.9}), GRN=K.col(0x5f7f45,{roughness:.95}), DECK=K.col(0x8f6d4e,{roughness:.85}), DK=K.col(0x2a2e31,{roughness:.6});
    const A=12.1, TH=.4, G0=5.4, FH=3.9, NF=17, YR=G0+(NF-1)*FH, YW=YR+2.7;
    // 외벽 판: 벽 안 좌표(u 길이 방향, v 위) 다각형 + 구멍들 → 바깥면이 local z=0, 두께는 안쪽(-z)
    const wallP=(outline,holes,x,z,ry)=>{ const sh=new T.Shape(); outline.forEach(([u,v],i)=>i?sh.lineTo(u,v):sh.moveTo(u,v)); (holes||[]).forEach(h=>sh.holes.push(h)); const g=new T.ExtrudeGeometry(sh,{depth:TH,bevelEnabled:false,curveSegments:24}); g.translate(0,0,-TH);
      const uv=g.attributes.uv; for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)/2.8,uv.getY(i)/2.8); const m=new T.Mesh(g,HW); m.position.set(x,0,z); m.rotation.y=ry; return put(m); };
    const circ=(u,v,r)=>{ const p=new T.Path(); p.absarc(u,v,r,0,Math.PI*2,true); return p; };
    const poly=pts=>{ const p=new T.Path(); pts.forEach(([u,v],i)=>i?p.lineTo(u,v):p.moveTo(u,v)); p.closePath(); return p; };
    K.layer(0); K.cur=K.layer(0);
    const L=2*A, Ls=2*A-2*TH;
    // 정면(+z, 강남대로): 오른쪽 모퉁이 큰 둥근 구멍(주 출입구) + 왼쪽 세모 입구
    wallP([[0,0],[L,0],[L,YW],[0,YW]],[circ(L-4.6,3.9,3.3),poly([[2.6,0.01],[10.2,0.01],[6.4,7.2]])],-A,A,0);
    // 오른쪽(+x, 옆길): 뒤 모서리를 덜어 낸 주차 입구(바닥~5 m)
    wallP([[0,0],[Ls-7,0],[Ls-7,5],[Ls,5],[Ls,YW],[0,YW]],[circ(5.2,3.9,2.4)],A,A-TH,Math.PI/2);
    // 뒤(-z): 시작(+x 쪽) 7 m를 덜어 냄
    wallP([[7.4,0],[L,0],[L,YW],[0,YW],[0,5],[7.4,5]],[],A,-A,Math.PI);
    // 왼쪽(-x)
    wallP([[0,0],[Ls,0],[Ls,YW],[0,YW]],[],-A,-A+TH,-Math.PI/2);
    // 안쪽 유리벽(외벽에서 0.9 m 안) + 층 슬래브 띠 + 가운데 목재 코어
    K.layer(1); K.cur=K.layer(1);
    { const ii=A-TH-.9; const gs=[]; for(let k=0;k<NF;k++){ const y=k===0?0:G0+(k-1)*FH; gs.push(bx(0,y-(k?.3:0),0,2*ii+.6,k?.6:.3,2*ii+.6)); } merge(gs,CON);
      const glG=[]; for(let k=1;k<NF;k++){ const y0=k===0?.3:G0+(k-1)*FH+.3, y1=k===0?G0-.3:G0+k*FH-.3; for(const [x,z,w,d] of [[0,ii,2*ii,.06],[0,-ii,2*ii,.06],[ii,0,.06,2*ii],[-ii,0,.06,2*ii]]) glG.push(bx(x,y0,z,w,y1-y0,d)); } merge(glG,GL);
      K.b(0,0,0,9,G0,7,WOOD); K.b(0,G0,0,9,YR-G0,7,CON); K.b(0,YR,0,9,3.2,7,CON);
      // 옥상: 슬래브 + 정원(잔디·데크) — 외벽 꼭대기가 난간
      K.b(0,YR-.3,0,2*A-.8,.5,2*A-.8,CON); K.b(-4,YR+.2,-3,12,.25,12,GRN); K.b(5,YR+.2,4,9,.2,8,DECK);
      E.forest([[-7,YR+.4,-7,3.2,0],[-2,YR+.4,-8,2.6,0],[-8,YR+.4,1,2.8,0],[7,YR+.4,-6,2.4,0]],{trunks:true,cast:true,grp:K.layer(1)});
      // 1층 카페(정면 구멍 뒤) 밝은 유리
      K.b(0,.3,ii-.5,2*ii-2,G0-.6,.05,GLL);
      { const wm=K.col(0xe2c79a,{roughness:.8,emissive:0x3a2a12}); wm.side=T.BackSide; const m=new T.Mesh(new T.BoxGeometry(2*A-1,G0-.4,2*A-1),wm); m.position.set(0,.2+(G0-.4)/2,0); K.layer(1).add(m); } }
    // 주차 경사로(덜어 낸 모서리)
    K.layer(2); K.cur=K.layer(2);
    { const gs=[]; for(let k=0;k<10;k++) gs.push(bx(A-3.5,-k*.35,-A+3.5+k*.0,6.2,.3,6.2)); K.b(A-3.5,-.15,-A+3.2,6.4,.15,6.4,DK); K.b(A-3.5,0,-A+.6,6.4,1.1,.25,CON); }
    // ---------- 맥락: 강남대로(+z, 왕복 10차로), 옆길(+x), 신논현역 둘레 빌딩 ----------
    K.cur=K.life;
    site7({flat:[-1400,1400,-1400,1400],R:2800,ramp:300,hold:30,rough:.3,hills:[[-600,-2200,1000,600,240,1.25],[900,-1900,800,600,180,1.25]],forest:{R:1500,sp:12,clear:60,minH:3,dens:.7,ok:(x,z)=>z<-1450},groundC:(x,z,n)=>[.57+.03*n,.56+.03*n,.53],near:1400});
    K.cur=K.life;
    for(const [x,z,w,d] of [[-6,0,40,34],[-30,-4,20,70],[6,-24,40,14]]) K.b(x,-.04,z,w,.08,d,PAVE);
    K.b(0,-.02,46,2600,.1,48,ROAD); K.b(0,.08,46,2600,.02,.6,LINE);
    { const it=[]; for(let x=-500;x<=500;x+=6) for(const z of [30,36,56,62]) it.push([x,.08,z,0,3,.02,.22]); for(let z=-400;z<=20;z+=6) it.push([30,.08,z,0,.22,.02,3]); inst(boxG(1,1,1),LINE,it); }
    K.b(30,-.03,-200,16,.1,440,ROAD);
    // 횡단보도(사거리 앞)
    { const it=[]; for(let k=0;k<12;k++) it.push([30-7+k*1.2,.09,20,0,.6,.02,5]); inst(boxG(1,1,1),LINE,it); }
    E.forest([...Array.from({length:40},(_,i)=>[-330+i*16,0,19,7,0,.5,.8]),...Array.from({length:40},(_,i)=>[-330+i*16,0,73,7,0,.5,.8])].filter(t=>Math.abs(t[0]-6)>26),{trunks:true,cast:false,grp:K.life});
    bldg7([[-44,-6,26,30,52,0xbfc6c9,0],[70,-30,30,30,58,0xc9c4ba,0],[-82,-8,30,28,40,0xb1bcc2,0],[8,-60,36,26,60,0xcfcac0,0],[-40,-62,30,30,72,0xbfc2be,0],[66,-60,34,30,46,0xaab7bd,0],[-120,104,40,30,70,0xcfcac0,0],[-60,106,36,30,44,0xc6c2b8,0],[190,104,40,30,90,0xa9b5bb,0]]);
    city7(160,1500,70,(x,z)=>18+E.vn(x*.01,z*.01)*70,(x,z)=>!(z>20&&z<80&&Math.abs(x)<1500),[0xcfd2d0,0xbfc6c9,0xd9d6cf,0xa9b5bb,0xc6c2b8,0xb7aca0]);
    tidy7(1); K.cur=null;
  }},
 lgtwin:{dims:"1981년 무렵 설계 · 1987년 완공(옛 이름 럭키금성 트윈타워) · 설계 SOM(스키드모어, 오윙스 앤드 메릴) · 서울 영등포구 여의도동, 한강변 · 동관·서관 두 동 모두 지하 3층·지상 34층 · 높이 143 m(SOM 기준; CTBUH는 건축 높이 133.2 m로 적음) · 대지 약 14,700 ㎡ · 연면적 약 157,800 ㎡ · 두 동 사이 4층 높이 유리 아트리움 · 2022~2024 저층부 리모델링(SOM·정림건축)",desc:"LG 트윈타워는 여의도 한강변에 나란히 선 34층 쌍둥이 빌딩으로, 1987년에 '럭키금성 트윈타워'라는 이름으로 완공됐어요. 미국 설계 회사 SOM이 1980년대 초에 설계했는데, 똑같은 두 동을 동관·서관으로 나란히 세우고 그 사이를 4층 높이 유리 아트리움으로 이었어요. 한강 건너편에서 보면 금빛으로 반짝이는 유리 두 동이 한 쌍처럼 서 있어서, 오랫동안 여의도의 얼굴 같은 건물이었어요. 모서리를 계단처럼 꺾어 들인 평면 덕분에 커다란 상자가 날씬하게 보이고, 층마다 이어지는 가로 띠가 높이를 차곡차곡 쌓아 올린 느낌을 줘요. 2024년에는 저층 로비와 아트리움을 고쳐 문창살 무늬 격자와 2층 연결 다리를 더했어요.",feats:["한강변에 나란히 선 똑같은 34층 쌍둥이 두 동","햇빛에 금빛으로 빛나는 유리 외벽과 층마다 이어지는 가로 띠","모서리를 계단처럼 꺾어 들여 날씬해 보이는 평면","두 동을 잇는 4층 높이 유리 아트리움(지붕은 문창살 무늬 격자)","분수·정원이 있는 앞 광장(2024 리모델링)"],see:["한강 건너편이나 한강 공원에서 본 금빛 쌍둥이","두 동 사이 아트리움 아래에서 올려다본 하늘","해 질 녘 노을이 비친 유리면"],plan:{"w":200,"d":160,"walls":[[-38,0,46,34],[38,0,46,34]],"notes":[[-38,0,"서관"],[38,0,"동관"],[0,0,"아트리움"],[0,90,"한강 공원 · 한강"]],"grid":10},sec:{"h":143,"d":34},eye:{"az":1.32,"el":0.07,"dist":1.25,"cy":62},thumb:{"c":[0,0],"y":70,"r":225,"az":1.3,"el":0.12},build(K){
// 출처: SOM 공식 「LG Corporation Headquarters」(1985 설계·1986 완공 표기, 143 m·34층, 대지 14,700 ㎡, 연면적 157,835 ㎡, 무늬 있는 외벽, 4층 높이 유리 아트리움, 2024 리모델링 — 협업 정림건축) · 정림건축 「LG Twin Towers Remodeling」(1981 설계, 1987 '럭키금성 타워' 준공, B3·34F, 대지 14,743 ㎡, 연면적 157,709.96 ㎡) · 디자인(월간) 「LG트윈타워의 계승과 발전」(1987 준공, 34층 두 동을 가운데 아트리움이 잇는 구성, 문창살 격자 지붕, 2024 리모델링·2층 트윈 브리지) · CTBUH Skyscraper Center 「Lucky-Goldstar Tower II」(133.2 m, 1987, SOM) · VMSPACE 프로젝트(SOM, 1987)
// 추정: 한 동 평면 약 46 × 34 m(연면적에서 역산), 모서리 두 단 꺾기(한 단 2.6 m), 층고 3.9 m, 꼭대기 두 층 들임·옥탑, 금빛 유리·가로 띠 색과 비율(사진 기억), 두 동 간격과 아트리움 크기, 한강 쪽을 +z로(가장 알려진 쪽), 둘레 길·한강 공원 폭·건너편 거리(압축)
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
      if(o.lift){ const lc=cols.map(c=>[c[0],yb+c0,c[1]]); if(o.sqLowEdge){ const ed=[],inn=[]; cols.forEach((c,i)=>(c[2]?ed:inn).push(lc[i])); inst(boxG(r*2.8,o.lift-c0,r*2.8),o.lowMat||C7.GRAN,ed); inst(cylG(r*1.45,o.lift-c0,14,r*1.45),o.lowMat||C7.GRAN,inn); } else if(o.sqLow) inst(boxG(r*2.8,o.lift-c0,r*2.8),o.lowMat||C7.GRAN,lc); else inst(cylG(r*1.05,o.lift-c0,10,r),COL,lc);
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
    // ---- K10 C: 로프트(층마다 둘레 고리 → 옆면) · 관(점 목록 → 상자 사슬) ----
    const loftG=(rings,o)=>{ o=o||{}; const R=rings.length, n=rings[0].length, tu=o.tu||4, tv=o.tv||3.3; const P=[],U=[],I=[];
      for(let j=0;j<R;j++){ let s=0; for(let i=0;i<=n;i++){ const p=rings[j][i%n]; if(i>0){ const q=rings[j][i-1]; s+=Math.hypot(p[0]-q[0],p[2]-q[2]); } P.push(p[0],p[1],p[2]); U.push(s/tu,p[1]/tv); } }
      const W=n+1; for(let j=0;j<R-1;j++) for(let i=0;i<n;i++){ const a=j*W+i,b=a+1,c=a+W,d=c+1; I.push(a,c,b,b,c,d); }
      if(o.cap!==false){ const L=rings[R-1]; let cx=0,cy=0,cz=0; L.forEach(p=>{cx+=p[0];cy+=p[1];cz+=p[2];}); const c0=P.length/3; P.push(cx/n,cy/n+(o.capUp||0),cz/n); U.push(0,0); const b0=P.length/3; L.forEach(p=>{ P.push(p[0],p[1],p[2]); U.push(p[0]/tu,p[2]/tu); }); for(let i=0;i<n;i++) I.push(c0,b0+i,b0+(i+1)%n); }
      const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(P,3)); g.setAttribute('uv',new T.Float32BufferAttribute(U,2)); g.setIndex(I); g.computeVertexNormals(); return g; };
    const loft=(rings,mat,o)=>{ const m=new T.Mesh(loftG(rings,o),mat); if(o&&o.ds){ m.material=mat.clone(); m.material.side=T.DoubleSide; } return put(m,!(o&&o.noCast)); };
    const tubeGs=(pts,w,h,gs)=>{ const Z=new T.Vector3(0,0,1), D=new T.Vector3(), Q=new T.Quaternion(); for(let i=0;i<pts.length-1;i++){ const a=pts[i], b=pts[i+1]; D.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]); const L=D.length(); if(L<.01) continue; D.normalize(); Q.setFromUnitVectors(Z,D); const g=new T.BoxGeometry(w,h,L+w*.6); g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(Q)); g.translate((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2); gs.push(g); } return gs; };


    // ---- 이 건물 전용 ----
    K.life.children.forEach(o=>{ if(Math.abs(o.position.x)<120&&Math.abs(o.position.z)<120) o.visible=false; });
    // 금빛 유리 + 가로 띠: 한 장 = 가로 3 m × 한 층 3.9 m
    const gTex=E.tex('lgt_g',256,(g,N,rr)=>{ const gr=g.createLinearGradient(0,0,0,N); gr.addColorStop(0,'#dcc28f'); gr.addColorStop(1,'#bf9f66'); g.fillStyle=gr; g.fillRect(0,0,N,N);
        g.fillStyle='rgba(255,240,205,.18)'; g.fillRect(0,0,N,N*.08); g.fillStyle='#a88a58'; g.fillRect(0,N*.72,N,N*.28); g.fillStyle='rgba(70,52,26,.4)'; g.fillRect(0,N*.72,N,N*.025);
        g.fillStyle='rgba(70,52,26,.75)'; for(let c=0;c<2;c++) g.fillRect(c*N/2,0,N*.015,N*.72); for(let c=0;c<2;c++){ g.fillStyle=`rgba(255,240,200,${.04+rr()*.1})`; g.fillRect(c*N/2+3,0,N/2-4,N*.72); } });
    const GL=E.tmat(gTex,0xb8975c,{roughness:.18,metalness:.6});
    const DKG=K.col(0x3d3a33,{roughness:.2,metalness:.5}), LOB=K.col(0x6f7a7e,{roughness:.06,metalness:.3,transparent:true,opacity:.55}), WARMI=K.col(0xdcc8a4,{roughness:.8,emissive:0x2a2214}), MET=K.col(0xa79a82,{roughness:.4,metalness:.6}), STONE=K.col(0xc9c1b2,{roughness:.9}), PAVE=K.col(0xbfb8ab,{roughness:.95}), ROAD=K.col(0x4a4b4d,{roughness:.95}), LINE=K.col(0xe8e6de,{roughness:.9}), GRN=K.col(0x6a8a4c,{roughness:.95}), ATR=K.col(0xbcd0d6,{roughness:.06,metalness:.3,transparent:true,opacity:.45}), WTR=E.WATER;
    const W2=23, D2=17, S1=2.6; // 반폭·반깊이·꺾기 한 단
    // 모서리 두 단 꺾은 둘레(반시계, 바깥에서 봤을 때 loft 앞면) — ins 만큼 안으로
    const ringP=(cx,y,ins)=>{ const a=W2-ins, b=D2-ins, s=S1; const q=[[a-2*s,b],[a-2*s,b-0],[a-s,b-0],[a-s,b-s],[a,b-s],[a,b-2*s]]; const P=[]; const quad=(sx,sz,rev)=>{ const L=q.map(([x,z])=>[sx*x,sz*z]); return rev?L.reverse():L; };
      const pts=[].concat(quad(1,1,false).slice(0), quad(1,-1,true), quad(-1,-1,false), quad(-1,1,true)); // 시계 방향 정리
      for(const [x,z] of pts) P.push([cx+x,y,z]); return P; };
    const fix=r=>{ const o=[]; r.forEach((p,i)=>{ const q=o[o.length-1]; if(!q||Math.hypot(p[0]-q[0],p[2]-q[2])>.01) o.push(p); }); if(Math.hypot(o[0][0]-o[o.length-1][0],o[0][2]-o[o.length-1][2])<.01) o.pop(); return o; };
    const flatL=m=>{ const g=m.geometry.toNonIndexed(); g.computeVertexNormals(); m.geometry.dispose(); m.geometry=g; return m; };
    const FH=3.9, G0=6.5, NF=34, YS=G0+(NF-3)*FH, YT=G0+(NF-1)*FH;
    for(const cx of [-38,38]){ K.layer(0); K.cur=K.layer(0);
      // 1층 로비(들어간 어두운 유리 + 돌 기단)
      K.b(cx,0,0,2*W2+2,.25,2*D2+2,STONE);
      flatL(loft([fix(ringP(cx,.25,1.2)),fix(ringP(cx,G0,1.2))],LOB,{cap:false,tu:3,tv:G0,ds:1}));
      K.b(cx,.3,0,2*W2-4,G0-.5,2*D2-4,WARMI);
      K.layer(1); K.cur=K.layer(1);
      flatL(loft([fix(ringP(cx,G0,0)),fix(ringP(cx,YS,0))],GL,{cap:false,tu:3,tv:FH,ds:1}));
      // 꼭대기 두 층 1.6 m 들임 + 옥상
      K.b(cx,YS,0,2*W2,.5,2*D2-2*S1,MET); K.b(cx,YS,0,2*W2-4*S1,.5,2*D2,MET);
      flatL(loft([fix(ringP(cx,YS+.5,1.6)),fix(ringP(cx,YT+FH,1.6))],GL,{cap:false,tu:3,tv:FH,ds:1}));
      loft([fix(ringP(cx,YT+FH,1.6))],MET,{cap:true,ds:1});
      K.b(cx,YT+FH,0,18,5.5,12,K.col(0x8d8a84,{roughness:.8})); K.b(cx,YT+FH+5.5,0,18.6,.35,12.6,MET); }
    // 가운데 아트리움(4층, 약 18 m) — 유리 + 문창살 격자 지붕
    K.layer(2); K.cur=K.layer(2);
    { const ax=15, az=14, ah=18; K.b(0,0,0,2*ax,.25,2*az,STONE); K.b(0,.25,az,2*ax,ah,.06,ATR); K.b(0,.25,-az,2*ax,ah,.06,ATR); K.b(0,ah+.25,0,2*ax,.12,2*az,ATR);
      const gs=[]; for(let i=-ax;i<=ax;i+=2.5) gs.push(bx(i,ah+.25,0,.18,.35,2*az)); for(let j=-az;j<=az;j+=2.5) gs.push(bx(0,ah+.25,j,2*ax,.35,.18)); for(let i=-ax;i<=ax;i+=3) gs.push(bx(i,.25,az,.2,ah,.2)); merge(gs,MET);
      // 2층 연결 다리(2024)
      K.b(0,5.5,0,2*ax,.6,4,MET); }
    // 한강 쪽 앞 광장·분수
    K.layer(3); K.cur=K.layer(3);
    K.b(0,-.02,30,170,.1,26,PAVE);
    for(const x of [-38,38]){ K.b(x,.08,32,20,.35,8,STONE); K.b(x,.25,32,19,.12,7,WTR); }
    // ---------- 맥락: 한강(+z) · 한강 공원 · 건너편 마포 · 뒤쪽 여의도 빌딩 ----------
    K.cur=K.life;
    const river=(x,z)=>z>175&&z<1080;
    site7({flat:[-1400,1400,-900,175],R:2800,ramp:120,hold:10,rough:.3,water:river,waterY:-1.6,hills:[[-300,2100,1100,500,180,1.25],[900,1900,700,500,140,1.25]],forest:{R:1500,sp:12,clear:60,minH:3,dens:.6,ok:(x,z)=>z>1700},groundC:(x,z,n)=>z>95?[.42+.04*n,.52+.05*n,.33]:[.57+.03*n,.56+.03*n,.53],near:2000});
    K.cur=K.life;
    K.b(0,-.02,-40,2600,.1,22,ROAD); K.b(0,.08,-40,2600,.02,.5,LINE);
    K.b(0,-.02,60,2600,.1,20,ROAD); K.b(0,.08,60,2600,.02,.5,LINE);
    // 한강 공원: 산책길 + 나무 줄
    K.b(0,.02,140,2600,.06,6,PAVE);
    E.forest([...Array.from({length:70},(_,i)=>[-560+i*16,0,100+((i*7)%5)*4,9,0]),...Array.from({length:70},(_,i)=>[-552+i*16,0,125+((i*3)%4)*5,8,0])].filter(t=>Math.abs(t[0])>70||t[2]>118),{trunks:true,cast:false,grp:K.life});
    // 건너편(마포 강변) 둑·아파트
    K.b(0,-1.6,1095,2600,6,30,K.col(0x8e9a7a,{roughness:.95}));
    bldg7([[-170,-20,40,40,120,0xb7c3c8,0],[170,-20,40,36,110,0xc8c6be,0],[-260,-30,40,36,70,0xb0bcc2,0],[260,-30,44,40,150,0xaab7bd,0],[0,-130,60,30,90,0xcfcac0,0],[-140,-140,44,34,60,0xc0c8cc,0],[150,-150,46,34,80,0xb8c3c6,0]]);
    city7(320,1400,80,(x,z)=>z>1100?30+E.vn(x*.01,z*.01)*60:20+E.vn(x*.01,z*.01)*90,(x,z)=>!(z>-60&&z<1120)&&!(Math.abs(x)<300&&z>-300&&z<0),[0xcfd2d0,0xbfc6c9,0xd9d6cf,0xa9b5bb,0xc6c2b8,0xb7aca0]);
    tidy7(1); K.cur=null;
  }},
 lvmaison:{dims:"2019년 10월 31일 개관 · 외관 설계 프랭크 게리(게리 파트너스) · 실내 피터 마리노 · 서울 강남구 압구정로 454(청담동) · 지하 1층~지상 4층(4층은 전시 공간 '에스파스 루이 비통 서울') · 입구 천장 높이 12 m · 흰 돌로 된 아래 상자 위에 특수 제작한 곡면 유리를 금속 격자에 얹은 '유리 돛'과 루버 유리판, 지그재그 입구",desc:"루이 비통 메종 서울은 청담동 압구정로에 2019년 10월 말 문을 연 매장으로, 건축가 프랭크 게리가 바깥을, 피터 마리노가 안을 설계했어요. 아래에는 흰 돌로 감싼 단단한 상자가 있고, 그 위로 휘어진 유리판 여러 장이 돛처럼 겹쳐 올라가요. 게리는 18세기 수원 화성의 성곽, 부산 동래학춤을 추는 사람의 흰 옷자락, 그리고 종묘에서 받은 인상을 떠올리며 이 모양을 만들었다고 설명해요. 곡면 유리는 하나하나 특별히 만들어 금속 격자에 붙였고, 그 위에 루버처럼 겹친 유리판이 지그재그 지붕을 덮어요. 들어서면 천장 높이 12 m의 입구 홀이 있고, 꼭대기 4층에는 미술 작품을 무료로 보여 주는 전시 공간이 있어요.",feats:["흰 돌 상자 위로 겹겹이 펼친 곡면 '유리 돛'","수원 화성·동래학춤 흰 옷자락·종묘에서 얻은 모티프","금속 격자에 얹은 특수 제작 곡면 유리와 루버 유리판","지그재그로 꺾인 입구와 진열창, 천장 12 m 입구 홀","꼭대기 4층 전시 공간 — 유리 돛 아래 테라스"],see:["압구정로 건너편에서 본 흰 상자와 유리 돛","유리 돛 아래 4층 전시 공간에서 올려다본 금속 격자","해 질 녘 안쪽 불빛이 비치는 돛"],plan:{"w":70,"d":60,"walls":[[0,0,30,22]],"notes":[[0,0,"매장(지하 1층~지상 3층)"],[0,-4,"4층 전시 공간"],[0,22,"압구정로"]],"grid":6},sec:{"h":28,"d":22},eye:{"az":1.3,"el":0.08,"dist":1.3,"cy":14},thumb:{"c":[0,0],"y":13,"r":60,"az":1.25,"el":0.16},build(K){
// 출처: 루이 비통 보도자료(주한프랑스상공회의소 게시, 2019-10-30: 2019.10.31 개관, 압구정로 454, 지하 1층~4층, 4층 에스파스 루이 비통 서울, 수원 화성·동래학춤 흰 옷·종묘 인상, 곡면 특수 유리를 맞춤 금속 격자에 설치, 그 위 루버 유리판, 지그재그 입구·진열창, 흰 돌 벽과 기단, 입구 천장 12 m) · Dezeen 2019-11-25(5개 층, 흰 돌 큐브, 휘어진 유리 돛, 지그재그 지붕과 테라스, 입구 홀 12 m, 게리 외관·마리노 실내) · ArchDaily 「Frank Gehry and Peter Marino Design the Louis Vuitton Maison Seoul」
// 추정: 대지 정면 폭 약 30 m·깊이 22 m, 돌 상자 높이 11.5 m, 돛 꼭대기 약 29 m(전체 높이는 출처에 없음), 돛 장수(8)·곡률·기울기·겹침, 유리 격자 간격 1.2 m, 4층 유리 상자 크기, 둘레 건물 높이(압축)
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
      if(o.lift){ const lc=cols.map(c=>[c[0],yb+c0,c[1]]); if(o.sqLowEdge){ const ed=[],inn=[]; cols.forEach((c,i)=>(c[2]?ed:inn).push(lc[i])); inst(boxG(r*2.8,o.lift-c0,r*2.8),o.lowMat||C7.GRAN,ed); inst(cylG(r*1.45,o.lift-c0,14,r*1.45),o.lowMat||C7.GRAN,inn); } else if(o.sqLow) inst(boxG(r*2.8,o.lift-c0,r*2.8),o.lowMat||C7.GRAN,lc); else inst(cylG(r*1.05,o.lift-c0,10,r),COL,lc);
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
    // ---- K10 C: 로프트(층마다 둘레 고리 → 옆면) · 관(점 목록 → 상자 사슬) ----
    const loftG=(rings,o)=>{ o=o||{}; const R=rings.length, n=rings[0].length, tu=o.tu||4, tv=o.tv||3.3; const P=[],U=[],I=[];
      for(let j=0;j<R;j++){ let s=0; for(let i=0;i<=n;i++){ const p=rings[j][i%n]; if(i>0){ const q=rings[j][i-1]; s+=Math.hypot(p[0]-q[0],p[2]-q[2]); } P.push(p[0],p[1],p[2]); U.push(s/tu,p[1]/tv); } }
      const W=n+1; for(let j=0;j<R-1;j++) for(let i=0;i<n;i++){ const a=j*W+i,b=a+1,c=a+W,d=c+1; I.push(a,c,b,b,c,d); }
      if(o.cap!==false){ const L=rings[R-1]; let cx=0,cy=0,cz=0; L.forEach(p=>{cx+=p[0];cy+=p[1];cz+=p[2];}); const c0=P.length/3; P.push(cx/n,cy/n+(o.capUp||0),cz/n); U.push(0,0); const b0=P.length/3; L.forEach(p=>{ P.push(p[0],p[1],p[2]); U.push(p[0]/tu,p[2]/tu); }); for(let i=0;i<n;i++) I.push(c0,b0+i,b0+(i+1)%n); }
      const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(P,3)); g.setAttribute('uv',new T.Float32BufferAttribute(U,2)); g.setIndex(I); g.computeVertexNormals(); return g; };
    const loft=(rings,mat,o)=>{ const m=new T.Mesh(loftG(rings,o),mat); if(o&&o.ds){ m.material=mat.clone(); m.material.side=T.DoubleSide; } return put(m,!(o&&o.noCast)); };
    const tubeGs=(pts,w,h,gs)=>{ const Z=new T.Vector3(0,0,1), D=new T.Vector3(), Q=new T.Quaternion(); for(let i=0;i<pts.length-1;i++){ const a=pts[i], b=pts[i+1]; D.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]); const L=D.length(); if(L<.01) continue; D.normalize(); Q.setFromUnitVectors(Z,D); const g=new T.BoxGeometry(w,h,L+w*.6); g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(Q)); g.translate((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2); gs.push(g); } return gs; };


    // ---- 이 건물 전용 ----
    K.life.children.forEach(o=>{ if(Math.abs(o.position.x)<60&&Math.abs(o.position.z)<60) o.visible=false; });
    const sTex=E.tex('lvm_s',256,(g,N,rr)=>{ g.fillStyle='#ece9e1'; g.fillRect(0,0,N,N); for(let i=0;i<5000;i++){ g.fillStyle=`rgba(${rr()<.5?150:255},${rr()<.5?145:255},${rr()<.5?135:255},${.04+rr()*.06})`; g.fillRect(rr()*N,rr()*N,2,2); } g.strokeStyle='rgba(120,115,105,.25)'; g.lineWidth=1.5; for(let y=0;y<=N;y+=N/4){ g.beginPath(); g.moveTo(0,y); g.lineTo(N,y); g.stroke(); } for(let r=0;r<4;r++){ const o=(r%2)*N/4; for(let x=o;x<=N;x+=N/2){ g.beginPath(); g.moveTo(x,r*N/4); g.lineTo(x,(r+1)*N/4); g.stroke(); } } });
    const ST=E.tmat(sTex,0xece9e1,{roughness:.8});
    // 유리 돛: 투명한 판 + 흰 금속 격자(1.2 m)
    const fTex=E.tex('lvm_f',256,(g,N)=>{ g.clearRect(0,0,N,N); g.fillStyle='rgba(222,236,242,.46)'; g.fillRect(0,0,N,N); g.fillStyle='rgba(248,248,245,.95)'; for(let k=0;k<2;k++){ g.fillRect(k*N/2,0,4,N); g.fillRect(0,k*N/2,N,4); } });
    const SAIL=new T.MeshStandardMaterial({map:fTex,color:0xffffff,roughness:.08,metalness:.25,transparent:true,side:T.DoubleSide,depthWrite:false});
    const GL=K.col(0x51626b,{roughness:.08,metalness:.5}), GLL=K.col(0xa9bcc4,{roughness:.06,metalness:.3,transparent:true,opacity:.5}), WARM=K.col(0xe4cfa6,{roughness:.8,emissive:0x2b2010}), MET=K.col(0xdcdcd6,{roughness:.4,metalness:.5}), PAVE=K.col(0xc2bdb3,{roughness:.95}), ROAD=K.col(0x4a4b4d,{roughness:.95}), LINE=K.col(0xe8e6de,{roughness:.9}), DK=K.col(0x2b2f32,{roughness:.5});
    const W=30, D=22, HS=11.5;
    K.layer(0); K.cur=K.layer(0);
    // 돌 상자: 정면은 지그재그 유리 입구(바닥~12 m)를 남기고 양옆·뒤를 돌로
    tbox(-W/2+2.5,0,0,5,HS,D,ST,4); tbox(W/2-2.5,0,0,5,HS,D,ST,4); tbox(0,0,-D/2+2,W-10,HS,4,ST,4); tbox(0,9,D/2-1.5,W-10,HS-9,3,ST,4);
    // 지그재그 유리 진열창(평면 톱니 5개) + 안쪽 따뜻한 빛
    { const n=6, w=(W-10)/n; for(let i=0;i<n;i++){ const x0=-W/2+5+i*w, za=D/2-2.2, zb=D/2-.6; const a=(i%2)?[x0,zb]:[x0,za], b=(i%2)?[x0+w,za]:[x0+w,zb]; const L=Math.hypot(b[0]-a[0],b[1]-a[1]); K.b((a[0]+b[0])/2,0,(a[1]+b[1])/2,L,9,.12,GLL,-Math.atan2(b[1]-a[1],b[0]-a[0])); const gs=[]; for(const t of [0,.5,1]) gs.push(bx(a[0]+(b[0]-a[0])*t,0,a[1]+(b[1]-a[1])*t,.18,9,.18)); merge(gs,MET); }
      K.b(0,.02,0,W-10.4,.1,D-4.6,WARM); K.b(0,0,-D/2+4.2,W-10.4,9,.2,WARM); K.b(0,4.6,0,W-10.4,.3,D-6,WARM); }
    // 돌 벽 세로 슬릿 창
    for(const sx of [-1,1]) for(let k=0;k<3;k++) K.b(sx*(W/2+.02),1.5+k*3.2,-6+k*4,.06,2.4,1.4,GL);
    // 4층 유리 상자(전시 공간) + 테라스 바닥
    K.layer(1); K.cur=K.layer(1);
    K.b(0,HS,0,W,.5,D,ST); K.b(-1,HS+.5,-1.5,W-8,4.6,D-8,K.col(0x9aaab0,{roughness:.06,metalness:.35})); K.b(-1,HS+.55,-1.5,W-9,4.4,D-9,WARM); K.b(-1,HS+5.1,-1.5,W-7.6,.35,D-7.6,MET);
    // 유리 돛 8장: 바닥 곡선(돌 상자 가장자리 둘레)에서 바깥으로 휘며 솟음 — [중심 x,z, 방향(바깥 법선 각), 길이, 높이, 시작 y, 바깥 휨, 기울기]
    K.layer(2); K.cur=K.layer(2);
    const sails=[[-8,D/2-1,.3,16,15,8.5,4.4,.7],[6,D/2-.5,-.25,17,17,9.5,4.8,.75],[14,6,-1.15,14,15,8,4.0,.65],[13.5,-6,-1.75,13,13,9,3.6,.6],[0,-D/2+1,3.1,19,15,9,4.0,.6],[-14,-5,1.95,13,14,8.5,3.8,.6],[-14,6,1.25,14,16,9,4.2,.7],[1,4,.1,22,11,14.5,2.6,.45],[-3,-2,2.6,18,10,15.5,2.4,.4]];
    sails.forEach(([cx,cz,a,L,H,y0,bow,lean],i)=>{ const nx=Math.sin(a), nz=Math.cos(a), tx=Math.cos(a), tz=-Math.sin(a);
      const g=surfG7((u,v)=>{ const s=(u-.5)*L*(1-.18*v), w=bow*Math.sin(Math.PI*u)*(.4+.6*v)+lean*H*v*v*.35, y=y0+H*v*(1-.12*Math.abs(u-.5))+1.6*Math.sin(Math.PI*u)*v+(i%2?1:-1)*1.2*(u-.5)*v; return [cx+tx*s+nx*w, y, cz+tz*s+nz*w]; },18,10);
      const uv=[]; for(let j=0;j<=10;j++) for(let k=0;k<=18;k++) uv.push(k/18*L/2.4,j/10*H/2.4); g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      const m=new T.Mesh(g,SAIL); m.renderOrder=2; m.castShadow=false; m.receiveShadow=false; (K.cur).add(m);
      // 돛 아래 끝 흰 금속 띠
      const pts=[]; for(let k=0;k<=12;k++){ const u=k/12, s=(u-.5)*L, w=bow*Math.sin(Math.PI*u)*.4; pts.push([cx+tx*s+nx*w,y0,cz+tz*s+nz*w]); } merge(tubeGs(pts,.35,.35,[]),MET); const pt2=[]; for(let k=0;k<=14;k++){ const u=k/14, v=1, s2=(u-.5)*L*(1-.18*v), w=bow*Math.sin(Math.PI*u)*(.4+.6*v)+lean*H*v*v*.35, y=y0+H*v*(1-.12*Math.abs(u-.5))+1.6*Math.sin(Math.PI*u)*v+(i%2?1:-1)*1.2*(u-.5)*v; pt2.push([cx+tx*s2+nx*w,y,cz+tz*s2+nz*w]); } merge(tubeGs(pt2,.22,.22,[]),MET); });
    // 돛을 받치는 기울어진 흰 기둥 몇 개
    { const gs=[]; for(const [x,z,dx,dz] of [[-8,8,-1,2.2],[6,8,1.5,2.4],[11,0,2.4,0],[-11,0,-2.4,.2],[0,-7,0,-2.4]]) gs.push(...tubeGs([[x,HS,z],[x+dx,HS+12,z+dz]],.4,.4,[])); merge(gs,MET); }
    // ---------- 맥락: 압구정로(+z) · 청담동 패션거리의 낮은 빌딩 ----------
    K.cur=K.life;
    site7({flat:[-1400,1400,-1400,1400],R:2800,ramp:300,hold:30,rough:.3,hills:[[-400,-2100,1000,600,220,1.25],[1100,-1800,700,600,160,1.25]],forest:{R:1500,sp:12,clear:60,minH:3,dens:.7,ok:(x,z)=>z<-1450},groundC:(x,z,n)=>[.57+.03*n,.56+.03*n,.53],near:1400});
    K.cur=K.life;
    K.b(0,-.04,10,80,.08,26,PAVE); K.b(0,-.02,38,2600,.1,30,ROAD); K.b(0,.08,38,2600,.02,.5,LINE);
    { const it=[]; for(let x=-500;x<=500;x+=6) for(const z of [30,46]) it.push([x,.08,z,0,3,.02,.2]); inst(boxG(1,1,1),LINE,it); }
    E.forest([...Array.from({length:44},(_,i)=>[-350+i*16,0,21,7,0,.5,.7]),...Array.from({length:44},(_,i)=>[-350+i*16,0,56,7,0,.5,.7])].filter(t=>Math.abs(t[0])>18),{trunks:true,cast:false,grp:K.life});
    bldg7([[-29,-4,18,22,12,0xd8d4cc,0],[-48,-2,16,22,17,0x9fa7ab,0],[30,-4,18,22,14,0xc9c4ba,0],[49,-2,16,22,11,0x2f3335,0],[67,-2,16,22,20,0xd2cdc4,0],[-66,-4,18,24,10,0xbfb6a4,0],[-80,80,24,22,20,0xcfcac0,0],[90,82,26,22,26,0xb8c3c6,0],[-4,-50,40,24,14,0xc6c2b8,0]]);
    city7(110,1500,60,(x,z)=>12+E.vn(x*.01,z*.01)*40,(x,z)=>!(z>20&&z<60),[0xcfd2d0,0xbfc6c9,0xd9d6cf,0xa9b5bb,0xc6c2b8,0xb7aca0]);
    tidy7(1); K.cur=null;
  }},
 anyangpavilion:{dims:"2005년 2월 설계 의뢰 · 2006년 7월 완공(제1회 안양공공예술프로젝트 APAP) · 설계 알바루 시자 + 카를루스 카스타녜이라(CC&CB, 포르투갈) · 김준성(h-ANd, 국내) · 구조 TNI · 시공 삼부 · 경기 안양시 만안구 안양예술공원 입구 · 대지 약 780 ㎡ · 큰 다목적 공간 하나 + 작은 사무실·화장실 + 계단 덩어리 위 2층 회의실 · 흰빛에 가까운 회색 노출 콘크리트 · 처음 이름 '알바로 시자 홀', 2013년 10월 '안양 파빌리온'(공공예술 도서관·작업실·APAP 자료관)으로 새 단장",desc:"안양 파빌리온은 안양예술공원 들머리, 산과 계곡에 둘러싸인 광장 옆에 선 단층 건물로, 포르투갈 건축가 알바루 시자가 2006년에 설계했어요. 처음에는 '알바로 시자 홀'이라 불렸고, 누구나 들어올 수 있는 다목적 공간 하나와 공원을 찾는 사람들을 위한 화장실, 작은 사무실이 함께 있어요. 휘어진 벽들이 휘어진 지붕 하나와 만나서, 안에 들어서면 오목하고 볼록한 면이 이어진 넓은 공간이 기둥 없이 펼쳐져요. 유리벽과 작은 창 두 개 말고는 벽에 구멍이 거의 없어서, 빛이 휜 벽을 타고 부드럽게 흘러내리는 것이 이 건물의 큰 볼거리예요. 2013년에는 공공예술 책을 모은 도서관, 만들기 작업실, 공공예술 프로젝트 자료관을 갖춘 '안양 파빌리온'으로 새롭게 열었어요.",feats:["휘어진 지붕 하나와 휘어진 벽들이 만든 흰 콘크리트 덩어리","기둥 없이 이어지는 오목·볼록한 큰 다목적 공간","유리벽과 작은 창 두 개 말고는 거의 닫힌 벽 — 휜 벽을 타고 흐르는 빛","튀어나온 계단 덩어리 위 2층 회의실(큰 방을 내려다보는 네모 창)","산과 계곡에 둘러싸인 안양예술공원 들머리 — 공공예술 도서관·작업실"],see:["예술공원 광장에서 본 낮게 휘어진 흰 덩어리","안에서 휜 벽을 타고 떨어지는 빛","비 오는 여름 계곡 물소리와 함께"],plan:{"w":80,"d":60,"free":[[-24,9],[-12,4.5],[0,3.2],[12,4.5],[23,8],[21,-3],[10,-11],[-6,-13],[-19,-7]],"notes":[[0,-3,"다목적 공간"],[-22,-11,"화장실·사무실"],[8,-15,"계단 · 2층 회의실"],[0,16,"광장"]],"grid":6},sec:{"h":10,"d":24,"curve":1},eye:{"az":1.42,"el":0.07,"dist":1.1,"cy":5},thumb:{"c":[0,-2],"y":4,"r":66,"az":1.3,"el":0.2},build(K){
// 출처: archello 「Álvaro Siza Hall — Anyang Pavilion」(2005.2 초청·2006 개관, 알바루 시자·카를루스 카스타녜이라·김준성, CC&CB / h-ANd, 대지 780 ㎡, 공원 들머리·산·광장·식당 옆, 다목적 공간 + 작은 사무실(경찰 초소)·화장실, 회색이지만 거의 흰빛인 콘크리트, 구조 TNI·시공 삼부) · Arquitectura Viva 「Anyang Pavilion」(휘어진 벽과 휘어진 지붕, 오목·볼록 면의 연속 공간, 화장실·사무실은 따로 바깥 입구를 둔 곁채, 튀어나온 덩어리 안 계단 → 2층 회의실이 네모 창으로 큰 방을 내려다봄, 유리벽과 작은 창 두 개 외에는 거의 막힌 벽) · 경기일보 2013-10-21(알바로 시자 홀을 안양 파빌리온으로 — 공공예술 도서관·메이킹 랩·APAP 자료, 석수동 안양예술공원) · 마실와이드 「APAP 안양 파빌리온」(2006.7 완공, 2013 리모델링 신해원/로컬디자인)
// 추정: 평면 윤곽(앞이 오목한 유리벽, 뒤가 볼록한 흰 벽 — 사진 기억), 크기 약 47 × 23 m, 지붕 높이 4.8~8.6 m와 곡면 식, 처마 내밂, 계단 덩어리·회의실·곁채 위치와 크기, 광장·계곡(삼성천)·식당·산의 배치(압축)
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
      if(o.lift){ const lc=cols.map(c=>[c[0],yb+c0,c[1]]); if(o.sqLowEdge){ const ed=[],inn=[]; cols.forEach((c,i)=>(c[2]?ed:inn).push(lc[i])); inst(boxG(r*2.8,o.lift-c0,r*2.8),o.lowMat||C7.GRAN,ed); inst(cylG(r*1.45,o.lift-c0,14,r*1.45),o.lowMat||C7.GRAN,inn); } else if(o.sqLow) inst(boxG(r*2.8,o.lift-c0,r*2.8),o.lowMat||C7.GRAN,lc); else inst(cylG(r*1.05,o.lift-c0,10,r),COL,lc);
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
    // ---- K10 C: 로프트(층마다 둘레 고리 → 옆면) · 관(점 목록 → 상자 사슬) ----
    const loftG=(rings,o)=>{ o=o||{}; const R=rings.length, n=rings[0].length, tu=o.tu||4, tv=o.tv||3.3; const P=[],U=[],I=[];
      for(let j=0;j<R;j++){ let s=0; for(let i=0;i<=n;i++){ const p=rings[j][i%n]; if(i>0){ const q=rings[j][i-1]; s+=Math.hypot(p[0]-q[0],p[2]-q[2]); } P.push(p[0],p[1],p[2]); U.push(s/tu,p[1]/tv); } }
      const W=n+1; for(let j=0;j<R-1;j++) for(let i=0;i<n;i++){ const a=j*W+i,b=a+1,c=a+W,d=c+1; I.push(a,c,b,b,c,d); }
      if(o.cap!==false){ const L=rings[R-1]; let cx=0,cy=0,cz=0; L.forEach(p=>{cx+=p[0];cy+=p[1];cz+=p[2];}); const c0=P.length/3; P.push(cx/n,cy/n+(o.capUp||0),cz/n); U.push(0,0); const b0=P.length/3; L.forEach(p=>{ P.push(p[0],p[1],p[2]); U.push(p[0]/tu,p[2]/tu); }); for(let i=0;i<n;i++) I.push(c0,b0+i,b0+(i+1)%n); }
      const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(P,3)); g.setAttribute('uv',new T.Float32BufferAttribute(U,2)); g.setIndex(I); g.computeVertexNormals(); return g; };
    const loft=(rings,mat,o)=>{ const m=new T.Mesh(loftG(rings,o),mat); if(o&&o.ds){ m.material=mat.clone(); m.material.side=T.DoubleSide; } return put(m,!(o&&o.noCast)); };
    const tubeGs=(pts,w,h,gs)=>{ const Z=new T.Vector3(0,0,1), D=new T.Vector3(), Q=new T.Quaternion(); for(let i=0;i<pts.length-1;i++){ const a=pts[i], b=pts[i+1]; D.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]); const L=D.length(); if(L<.01) continue; D.normalize(); Q.setFromUnitVectors(Z,D); const g=new T.BoxGeometry(w,h,L+w*.6); g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(Q)); g.translate((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2); gs.push(g); } return gs; };


    // ---- 이 건물 전용 ----
    K.life.children.forEach(o=>{ if(Math.abs(o.position.x)<70&&Math.abs(o.position.z)<70) o.visible=false; });
    const cTex=E.tex('ayp_c',256,(g,N,rr)=>{ g.fillStyle='#e6e4df'; g.fillRect(0,0,N,N); for(let i=0;i<5000;i++){ g.fillStyle=`rgba(${rr()<.5?150:255},${rr()<.5?150:255},${rr()<.5?145:255},${.03+rr()*.05})`; g.fillRect(rr()*N,rr()*N,2,2); } g.strokeStyle='rgba(130,128,122,.2)'; g.lineWidth=1.2; for(let y=0;y<=N;y+=N/2){ g.beginPath(); g.moveTo(0,y); g.lineTo(N,y); g.stroke(); } for(let x=0;x<=N;x+=N/2){ g.beginPath(); g.moveTo(x,0); g.lineTo(x,N); g.stroke(); } g.fillStyle='rgba(110,108,102,.3)'; for(let x=N/8;x<N;x+=N/4) for(let y=N/8;y<N;y+=N/4){ g.beginPath(); g.arc(x,y,2,0,7); g.fill(); } });
    const CON=E.tmat(cTex,0xe6e4df,{roughness:.85}); const CONd=CON.clone(); CONd.side=T.DoubleSide;
    const GL=K.col(0x4d5f68,{roughness:.06,metalness:.45}), FR=K.col(0x3a3d3f,{roughness:.5,metalness:.4}), WARM=K.col(0xe8dcc4,{roughness:.8,emissive:0x1e1910}), PAVE=K.col(0xc8c1b4,{roughness:.95}), ROAD=K.col(0x4c4d4e,{roughness:.95}), STN=K.col(0x9b968c,{roughness:.95}), RF=K.col(0xb9b4aa,{roughness:.9}), TILE=K.col(0x5a5c5e,{roughness:.8});
    // 평면 윤곽: 매끈한 닫힌 곡선(앞 +z는 오목한 유리벽, 뒤는 볼록한 흰 벽)
    const C0=[[-24,9],[-12,4.5],[0,3.2],[12,4.5],[23,8],[21,-3],[10,-11],[-6,-13],[-19,-7]];
    const curve=new T.CatmullRomCurve3(C0.map(([x,z])=>new T.Vector3(x,0,z)),true,'centripetal',.5);
    const NP=120, OUT=curve.getSpacedPoints(NP).slice(0,NP).map(v=>[v.x,v.z]);
    const ctr=OUT.reduce((a,p)=>[a[0]+p[0]/NP,a[1]+p[1]/NP],[0,0]);
    // 지붕 높이: 서쪽 4.8 m에서 동쪽으로 부드럽게 솟아 8.6 m, 앞쪽 처마가 살짝 들림
    const hR=(x,z)=>4.6+4.6*E.ss((x+22)/46)+.7*Math.max(0,(z-0))/10-.5*Math.sin(Math.PI*E.ss((x+24)/48))*E.ss((-z)/12);
    const front=i=>{ const p=OUT[i]; return p[1]>2.2&&p[0]>-22.5&&p[0]<21.5; };
    K.layer(0); K.cur=K.layer(0);
    // 벽 띠: 이웃 점 사이 사각형(유리 구간과 콘크리트 구간을 나눠 병합)
    const wallQ=(sel,mat,ins,y0)=>{ const P=[],U=[],I=[]; let s=0; for(let i=0;i<NP;i++){ const j=(i+1)%NP; if(!sel(i)||!sel(j)) continue; const a=OUT[i], b=OUT[j]; const sh=(p)=>{ const dx=p[0]-ctr[0], dz=p[1]-ctr[1], L=Math.hypot(dx,dz); return [p[0]-dx/L*ins,p[1]-dz/L*ins]; }; const A=sh(a), B=sh(b); const ha=hR(a[0],a[1]), hb=hR(b[0],b[1]); const L=Math.hypot(B[0]-A[0],B[1]-A[1]); const k=P.length/3;
        P.push(A[0],y0,A[1], B[0],y0,B[1], B[0],hb,B[1], A[0],ha,A[1]); U.push(s/2.4,y0/2.4,(s+L)/2.4,y0/2.4,(s+L)/2.4,hb/2.4,s/2.4,ha/2.4); s+=L; I.push(k,k+1,k+2,k,k+2,k+3); }
      const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(P,3)); g.setAttribute('uv',new T.Float32BufferAttribute(U,2)); g.setIndex(I); g.computeVertexNormals(); const m=new T.Mesh(g,mat); return put(m); };
    wallQ(i=>!front(i),CONd,0,0);
    wallQ(i=>front(i),K.col(0x9fb3bb,{roughness:.05,metalness:.25,transparent:true,opacity:.42,side:T.DoubleSide}),1.6,.0);
    { const wm=CON.clone(); wm.color.setHex(0xf3ede2).convertSRGBToLinear(); wm.emissive=new T.Color(0x2a2418); wallQ(i=>!front(i),wm,.45,0); }
    // 유리벽 멀리언
    { const gs=[]; for(let i=0;i<NP;i+=2){ if(!front(i)) continue; const p=OUT[i]; const dx=p[0]-ctr[0], dz=p[1]-ctr[1], L=Math.hypot(dx,dz); const x=p[0]-dx/L*1.6, z=p[1]-dz/L*1.6; gs.push(bx(x,0,z,.12,hR(p[0],p[1])-.2,.12)); } merge(gs,FR); }
    // 지붕: 윤곽을 1.4 m 넓힌 판(위·아래 곡면 + 가장자리 띠), 두께 0.55 m
    K.layer(1); K.cur=K.layer(1);
    { const sh=new T.Shape(); const RO=OUT.map(p=>{ const dx=p[0]-ctr[0], dz=p[1]-ctr[1], L=Math.hypot(dx,dz); const e=front(OUT.indexOf(p))?1.6:.5; return [p[0]+dx/L*e,p[1]+dz/L*e]; }); RO.forEach(([x,z],i)=>i?sh.lineTo(x,-z):sh.moveTo(x,-z));
      const mk=(dy)=>{ const g=new T.ShapeGeometry(sh,1); g.rotateX(-Math.PI/2); const p=g.attributes.position; for(let i=0;i<p.count;i++) p.setY(i,hR(p.getX(i),p.getZ(i))+dy); const uv=g.attributes.uv; for(let i=0;i<uv.count;i++) uv.setXY(i,p.getX(i)/2.4,p.getZ(i)/2.4); g.computeVertexNormals(); return g; };
      // 지붕 위면을 잘게 나눠 곡면이 매끈하게: 격자 채우기(윤곽 안)
      const _top=null&&surfG7((u,v)=>{ const x=-26+52*u, z=-15+27*v; return [x,hR(x,z)+.55,z]; },52,27); const inside=(x,z)=>{ let c=false; for(let i=0,j=RO.length-1;i<RO.length;j=i++){ const [xi,zi]=RO[i],[xj,zj]=RO[j]; if(((zi>z)!==(zj>z))&&(x<(xj-xi)*(z-zi)/(zj-zi)+xi)) c=!c; } return c; };
      // 격자 사각형 중 윤곽 안 것만 남김
      if(false){ const top=null; const P=top.attributes.position; const idx=top.index.array, keep=[]; for(let t=0;t<idx.length;t+=3){ const a=idx[t],b=idx[t+1],c=idx[t+2]; const cx=(P.getX(a)+P.getX(b)+P.getX(c))/3, cz=(P.getZ(a)+P.getZ(b)+P.getZ(c))/3; if(inside(cx,cz)) keep.push(a,b,c); } top.setIndex(keep); const uv=[]; for(let i=0;i<P.count;i++) uv.push(P.getX(i)/2.4,P.getZ(i)/2.4); top.setAttribute('uv',new T.Float32BufferAttribute(uv,2)); top.computeVertexNormals(); }
      put(new T.Mesh(mk(.55),CON)); const bot=mk(0); bot.scale(1,1,1); const mb=new T.Mesh(bot,CONd); put(mb,false);
      // 가장자리 띠
      const P=[],I=[],U=[]; let s=0; for(let i=0;i<RO.length;i++){ const j=(i+1)%RO.length; const a=RO[i], b=RO[j], ha=hR(a[0],a[1]), hb=hR(b[0],b[1]); const L=Math.hypot(b[0]-a[0],b[1]-a[1]); const k=P.length/3; P.push(a[0],ha-.02,a[1], b[0],hb-.02,b[1], b[0],hb+.56,b[1], a[0],ha+.56,a[1]); U.push(s/2.4,0,(s+L)/2.4,0,(s+L)/2.4,.25,s/2.4,.25); s+=L; I.push(k,k+1,k+2,k,k+2,k+3); }
      const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(P,3)); g.setAttribute('uv',new T.Float32BufferAttribute(U,2)); g.setIndex(I); g.computeVertexNormals(); put(new T.Mesh(g,CONd)); }
    // 안쪽: 밝은 바닥·안쪽 휜 벽 빛(유리 너머)
    K.layer(0); K.cur=K.layer(0);
    { const sh=new T.Shape(); OUT.forEach(([x,z],i)=>i?sh.lineTo(x,-z):sh.moveTo(x,-z)); const g=new T.ShapeGeometry(sh,1); g.rotateX(-Math.PI/2); g.translate(0,.12,0); put(new T.Mesh(g,WARM),false); }
    // 계단 덩어리(뒤로 튀어나옴) + 2층 회의실, 곁채(화장실·사무실, 서쪽)
    K.layer(2); K.cur=K.layer(2);
    tbox(8,0,-14.5,9,9.6,6,CON,2.4); K.b(8,9.6,-14.5,9.4,.3,6.4,CON); K.b(8,6.2,-17.55,1.6,1.1,.06,GL);
    tbox(-21.5,0,-10.5,8,3.9,6.5,CON,2.4); K.b(-21.5,3.9,-10.5,8.3,.3,6.8,CON); K.b(-25.55,0,-10.5,.06,2.3,1.3,GL); K.b(-18,0,-13.8,1.3,2.3,.06,GL);
    // 앞 광장: 돌 포장 + 낮은 돌 턱 + 나무
    K.layer(3); K.cur=K.layer(3);
    K.b(-2,-.04,16,70,.1,22,PAVE); K.b(-2,0,27,70,.45,.6,STN);
    // ---------- 맥락: 안양예술공원 들머리 — 삼성천 계곡(+z 앞, 광장 너머), 관악산·삼성산 숲, 식당 ----------
    K.cur=K.life;
    const creek=(x,z)=>{ const zc=40+6*Math.sin(x*.02); return Math.abs(z-zc)<7; };
    site7({flat:[-80,80,-30,32],R:2600,ramp:160,hold:20,rough:2.2,water:creek,waterY:-1.2,base:(x,z)=>creek(x,z)?-1.2:(z>32&&z<50?-1.2+Math.max(0,Math.abs(z-40-6*Math.sin(x*.02))-7)*.6:0),hills:[[0,-420,520,300,260,1.2],[-560,120,420,520,300,1.25],[560,80,460,520,330,1.2],[60,520,520,260,220,1.25],[-150,-900,700,400,420,1.2]],forest:{R:1100,sp:9,clear:40,minH:1.5,dens:.9,ok:(x,z)=>!creek(x,z)&&!(Math.abs(x)<95&&z>-40&&z<34)},groundC:(x,z,n)=>[.6+.03*n,.58+.03*n,.53],near:0,far:500,farW:900});
    K.cur=K.life;
    K.b(-40,-.03,0,10,.1,70,ROAD);
    // 계곡 돌·식당 낮은 건물(기와·평지붕)
    { const it=[]; for(let k=0;k<70;k++){ const x=-90+k*2.6, z=40+6*Math.sin(x*.02)+(k%2?7.5:-7.5)+((k*37)%5-2)*.3; it.push([x,-.9,z,(k*1.7)%3,1.4+(k%3)*.6,.9+(k%2)*.4,1.2]); } inst(new T.DodecahedronGeometry(.8,0),STN,it,false,K.life); }
    for(const [x,z,w,d,h] of [[50,-6,16,12,4],[70,6,14,12,6],[52,18,12,10,4],[-62,-6,14,12,4],[-78,10,12,10,6]]){ K.b(x,0,z,w,h,d,RF); K.b(x,h,z,w+.4,.4,d+.4,TILE); }
    E.forest([[-34,0,20,9,0],[-38,0,10,8,0],[34,0,20,10,0],[40,0,10,8,0],[-50,0,24,11,0],[50,0,26,9,1],[-60,0,-20,10,0],[62,0,-24,9,0]],{trunks:true,cast:true,grp:K.life});
    tidy7(1); K.cur=null;
  }},
};
