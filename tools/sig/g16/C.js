const BSIG_PATCH={
 satelite:{dims:"1957 착공 · 1958년 3월 초 준공 · 루이스 바라간(건축)·마티아스 괴리츠(조각)·헤수스 레예스 페레이라(화가) · 속이 빈 삼각기둥 탑 5개, 지붕 없음 · 가장 높은 탑 52 m, 가장 낮은 탑 30 m · 철근 콘크리트를 나무 거푸집으로 약 1 m씩 올려 부어 가로 홈이 남음 · 살짝 기운 네모난 콘크리트 판 위 · 처음 구상은 탑 7개(가장 높은 것 약 200 m)였으나 예산으로 5개가 됨 · 색은 여러 번 바뀜(1968 주황, 1989 흰색 둘·파랑·노랑·빨강, 2008 복원)",desc:"사텔리테 탑은 멕시코시티 북쪽 나우칼판의 신도시 시우다드 사텔리테 입구에 세운 거대한 조각 탑이에요. 건축가 루이스 바라간과 조각가 마티아스 괴리츠가 함께 만들어 1958년 3월에 문을 열었어요. 높이 30 m에서 52 m까지 서로 다른 삼각기둥 다섯 개가 살짝 기운 네모난 판 위에 흩어져 서 있는데, 속이 비어 있고 지붕도 없는 순수한 조각이에요. 차를 타고 고속도로를 달리며 보면 탑들이 겹쳤다 벌어지며 모양이 계속 바뀌도록 생각한 '움직이며 보는 조각'이에요. 콘크리트를 약 1 m씩 올려 부은 자국이 가로 홈으로 남아 있고, 흰색과 원색으로 칠한 색은 시대마다 여러 번 바뀌었어요.",feats:["높이가 다른 속 빈 삼각기둥 탑 다섯 — 가장 높은 것 52 m","차를 타고 지나가며 보도록 계산한 '움직이는 시점'의 조각","지붕 없이 속이 빈 철근 콘크리트 벽과 약 1 m 간격의 가로 홈","흰색과 빨강·노랑·파랑 원색이 섞인 색 — 시대마다 여러 번 다시 칠함","고속도로 사이 섬 같은 땅의 살짝 기운 네모난 판"],see:["고속도로를 따라 다가오며 탑들이 겹쳤다 벌어지는 모습","탑 발치 판 위에서 올려다본 삼각 모서리","해 질 녘 조명을 받아 색이 더 짙어진 다섯 탑"],plan:{"w":90,"d":90,"walls":[[-32,-32,64,64]],"notes":[[0,0,"기운 콘크리트 판"],[-55,0,"고속도로 ↕"],[55,0,"고속도로 ↕"],[0,40,"남쪽(차가 다가오는 쪽)"]],"grid":10},sec:{"h":52,"d":64,"steps":1},eye:{az:1.3,el:.06,dist:1.9,cy:22,cx:0,cz:0},thumb:{c:[0,0],y:24,r:72,az:1.2,el:.16},build(K){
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
  }},
 copan:{dims:"1951 설계(오스카 니마이어, 현장 감독 카를루스 레무스) · 1952 착공 · 1954 공사 중단 · 1957 재개 · 1966 완공 · 높이 115 m(CTBUH 건축 높이, 140 m로 적은 자료도 있음) · 지상 층수 자료마다 32~38층(기준층 32개 + 기단·중간층·옥상) · 주거 1,160세대, 약 5,000명 거주 · 블록 6개(A~F)가 정면 뒤로 이어짐 · 연면적 약 116,152 ㎡ · 1층 상가 72곳 · 지하 주차 221대 · 이파랑가 대로 200번지 · 2012년 문화유산 지정",desc:"코판 빌딩은 브라질 상파울루 도심에 선 거대한 아파트로, 위에서 보면 길게 휜 S자 모양이에요. 오스카 니마이어가 1951년에 설계했고, 공사가 한 번 멈췄다가 1966년에 완공됐어요. 높이 약 115 m의 얇은 판 같은 몸체가 물결처럼 휘어지고, 앞면 전체를 층마다 수평으로 길게 내민 콘크리트 차양(브리즈 솔레이유)이 덮어 가로줄 무늬가 건물을 감싸요. 1,160세대에 약 5,000명이 살아 '한 동네가 한 건물에 산다'는 말을 듣고, 블록 여섯 개가 정면 뒤에서 이어져요. 아래 기단에는 경사진 땅을 따라 상가 72곳이 들어선 갤러리가 있어 거리와 건물이 자연스럽게 이어져요.",feats:["위에서 보면 물결치는 S자 평면의 긴 판상 아파트","앞면 전체를 감싼 층마다의 수평 콘크리트 차양(브리즈 솔레이유)","1,160세대·약 5,000명이 사는 '세로로 세운 동네'","경사진 땅을 따라 이어지는 1층 상가 갤러리와 옥상 테라스 기단","블록 여섯 개(A~F)가 하나의 곡면 뒤에서 이어지는 구성"],see:["이파랑가 대로 건너편에서 본 물결 정면과 가로줄 차양","옆 이탈리아 빌딩 옥상에서 내려다본 S자 지붕","1층 상가 갤러리를 따라 걸으며 보는 경사진 바닥과 가게들"],plan:{"w":220,"d":70,"free":[[-100,0],[-50,-15],[0,0],[50,15],[100,0]],"notes":[[0,22,"이파랑가 대로 쪽"],[-60,-24,"블록 A~F 뒤쪽 복도"],[0,-30,"1층 상가 갤러리"]],"grid":20},sec:{"h":115,"d":20,"steps":2},eye:{az:1.12,el:.1,dist:1.25,cy:48,cx:0,cz:0},thumb:{c:[0,0],y:55,r:235,az:1.05,el:.16},build(K){
    // 출처: CTBUH Skyscraper Center 「Edificio Copan」(건축 높이 115 m, 지상 35층, 1953 착공~1966 완공, 오스카 니마이어, 주거 1,160세대) · 상파울루주 의회(ALESP) 기사 「Edifícios Copan e Itália, dois marcos da arquitetura moderna em São Paulo」(2008: 높이 140 m, 37층, 1,160세대, 연면적 116,152 ㎡, 1951 설계·카를루스 레무스, 1952 착공·1954 중단·1957 재개, 상가 72곳, 지하 주차 221대, 호텔·극장 미건립) · ArchDaily 브라질 「Clássicos da Arquitetura: Edifício Copan」(기준층 32개 + 기단·전이층·중간층·테라스, 블록 6개 각자 로비, 수평 브리즈, 경사를 따르는 1층 상가 갤러리, 이파랑가 대로 200) · São Paulo Secreto 「Copan: números」(38층, 블록 6, 약 5,000명, 상가 72)
    // 추정: S자 곡선의 모양·길이(약 200 m)와 판 두께(약 20 m), 층고 3.0 m, 기단 높이 약 11 m, 차양 깊이(약 1 m)·간격(층마다), 뒷면 띠, 옥상 기계실, 블록 경계, 주변 블록 높이, 이탈리아 빌딩 위치(동쪽 이웃, 약 165 m·46층으로 단순화), 레푸블리카 광장 나무
    // 좌표: +z = 이파랑가 대로 쪽 곡면 정면, x = 판 길이 방향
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
    const CL=E.tex('cp_cl',128,(g,N,rr)=>{ g.fillStyle='#e9e7e1'; g.fillRect(0,0,N,N); for(let i=0;i<1600;i++){ g.fillStyle=rr()<.5?'rgba(0,0,0,.05)':'rgba(255,255,255,.35)'; g.fillRect(rr()*N,rr()*N,2,2); } g.fillStyle='rgba(0,0,0,.08)'; for(let x=0;x<N;x+=8) g.fillRect(x,0,1,N); });
    const FIN=E.tmat(CL,0xe9e7e1,{roughness:.8});
    const WN=E.tmat(E.tex('cp_wn',128,(g,N,rr)=>{ g.fillStyle='#4a4d52'; g.fillRect(0,0,N,N); for(let x=0;x<N;x+=16){ g.fillStyle=rr()<.3?'#8c8a80':(rr()<.5?'#65696f':'#3c3f44'); g.fillRect(x+1,N*.15,14,N*.7); g.fillStyle='#c9c6bd'; g.fillRect(x,0,1.5,N); } g.fillStyle='#b8b5ac'; g.fillRect(0,0,N,N*.12); }),0x3a3d42,{roughness:.5});
    const BODY=K.col(0xdedbd3,{roughness:.85}), DKG=K.col(0x2e3135,{roughness:.6});
    // ---------- 곡선(S자) ----------
    const LEN=200, AMP=24, DEP=20;
    const cz=x=>{ const t=x/LEN; return AMP*(Math.sin(Math.PI*(t*1.7+.15))*(1-.35*t))-6; };
    const NS=72; const C=[]; for(let i=0;i<=NS;i++){ const x=-LEN/2+LEN*i/NS; const dz=(cz(x+.5)-cz(x-.5)); const L=Math.hypot(1,dz); C.push([x,cz(x),-dz/L,1/L]); } // [x,z,nx,nz] (n = 앞쪽 +z 법선)
    const band=(o0,o1)=>{ const sh=new T.Shape(); C.forEach((c,i)=>{ const px=c[0]+c[2]*o1, pz=c[1]+c[3]*o1; if(i===0) sh.moveTo(px,-pz); else sh.lineTo(px,-pz); }); for(let i=C.length-1;i>=0;i--){ const c=C[i]; sh.lineTo(c[0]+c[2]*o0,-(c[1]+c[3]*o0)); } return sh; };
    const exG=(sh,y,h)=>{ const g=new T.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false,curveSegments:1}); g.rotateX(-Math.PI/2); g.translate(0,y,0); return g; };
    // ---------- 0: 땅·길·도시 ----------
    K.layer(0); E.own();
    const hf=(x,z)=>0;
    E.terrain(0,0,0,0,E.axis(2200,90,3.4,0),E.axis(2200,90,3.4,0),hf,(x,z)=>{ const n=E.vn(x*.03,z*.03); return n<.5?[.42,.42,.42]:[.46,.45,.44]; });
    { const AS=K.col(0x38393c,{roughness:.95}), SW=K.col(0xb7b1a6,{roughness:.95}); const rd=[], sw=[];
      // 이파랑가 대로(앞, 곡면 앞쪽) · 뒤 골목 · 옆 길
      rd.push(bx(0,0,46,600,.05,26)); sw.push(bx(0,0,30,600,.07,6)); sw.push(bx(0,0,62,600,.07,6));
      rd.push(bx(0,0,-46,600,.05,12)); rd.push(bx(-128,0,0,14,.05,600)); rd.push(bx(128,0,0,14,.05,600));
      merge(rd,AS,false,K.life); merge(sw,SW,false,K.life);
      const ln=[]; for(let x=-290;x<290;x+=10) ln.push(bx(x,.06,46,4,.02,.25)); merge(ln,K.col(0xe8e4d8),false,K.life); }
    // 둘레 도심 블록(상파울루 센트루: 10~30층) · 이탈리아 빌딩 · 레푸블리카 광장 숲
    { const cty=[]; for(let i=0;i<1100;i++){ const x=-1000+E.r()*2000, z=-1000+E.r()*2000; if(Math.abs(x)<122&&z>-40&&z<70) continue; if(x<-40&&x>-260&&z>70&&z<260) continue; if(x>170&&x<260&&z>-110&&z<-30) continue; const a=Math.atan2(z,x); const cone=Math.hypot(x,z)<480&&a>.8&&a<2.15; if(cone&&Math.hypot(x,z)<200) continue; const w=16+E.r()*24, d=16+E.r()*22; const near=Math.hypot(x,z)<500; let h=near?(20+E.r()*(E.r()<.3?70:35)):(15+E.r()*45); if(cone) h=6+E.r()*10; cty.push([x,0,z,(E.r()<.7?0:.3),w,h,d]); }
      const cm=new T.MeshStandardMaterial({color:0xffffff,roughness:.85}); const im=inst(boxG(1,1,1),cm,cty,false,K.life); const c=new T.Color(); const pal=[0xc9c3b6,0xa9a59c,0xd8d2c4,0x8f8f8c,0xbcb3a3,0x9e978a,0xd0c8b8,0x7d8088]; cty.forEach((_,i)=>{ c.setHex(pal[i%pal.length]).convertSRGBToLinear(); im.setColorAt(i,c); }); im.instanceColor.needsUpdate=true;
      // 이탈리아 빌딩(이파랑가·상루이스 모퉁이, 약 165 m) — 가로 띠 콘크리트, 단순화
      const it=[]; const ix=215, iz=-70; it.push(bx(ix,0,iz,52,12,44)); it.push(bx(ix,12,iz,40,153,32)); it.push(bx(ix,165,iz,30,5,24)); merge(it,K.col(0xcfc6b2,{roughness:.8}),true,K.life);
      const ib=[]; for(let y=16;y<164;y+=3.4){ ib.push(bx(ix,y,iz,40.6,.9,32.6)); } merge(ib,K.col(0x5f6266,{roughness:.6}),false,K.life);
      // 레푸블리카 광장(북서쪽, 대로 건너) 숲
      K.b(-150,0,165,200,.06,180,K.col(0x58703f,{roughness:1}));
      E.forest(E.scatter(-245,-55,80,250,10,hf,()=>E.r()<.6,()=>11+E.r()*6,()=>0),{});
      // 대로 가로수
      const st=[]; for(let x=-280;x<=280;x+=16){ if(Math.abs(x)<6) continue; st.push([x,0,31,8+E.r()*3,0]); } E.forest(st,{}); }
    // ---------- 1: 기단(1층 상가 갤러리 · 중간층 · 옥상 테라스) ----------
    K.layer(1);
    const HB=11, FH=3.0, NF=32;
    { merge([exG(band(-DEP/2-6,DEP/2+2),0,4.2)],K.col(0x6b4a36,{roughness:.8})); // 갈색 상가 덩어리
      merge([exG(band(-DEP/2-6,DEP/2+2.4),4.2,.5)],BODY);
      merge([exG(band(-DEP/2-4,DEP/2+1),4.7,3.4)],DKG); merge([exG(band(-DEP/2-4.6,DEP/2+1.6),8.1,.6)],BODY);
      merge([exG(band(-DEP/2-3,DEP/2),8.7,2.3)],K.col(0x9a9a96,{roughness:.7})); merge([exG(band(-DEP/2-3.4,DEP/2+.4),11,.5)],BODY);
      // 상가 입구(정면 쪽 어두운 유리 띠 위 기둥)
      const cl=[]; for(let i=2;i<C.length-2;i+=3){ const c=C[i]; cl.push([c[0]+c[2]*(DEP/2+1.4),0,c[1]+c[3]*(DEP/2+1.4)]); } inst(cylG(.35,4.2,8,.35),BODY,cl); }
    // ---------- 2: 판상 몸체 + 층마다 수평 차양 ----------
    K.layer(2);
    { const top=HB+.5+NF*FH;
      // 몸(앞면은 창 질감, 옆·뒤는 밝은 면): 앞 얇은 창 층 + 뒤 몸
      const body=exG(band(-DEP/2,DEP/2-.4),HB+.5,NF*FH); merge([body],BODY);
      { const w=exG(band(DEP/2-.42,DEP/2-.1),HB+.5,NF*FH); const pa=w.attributes.position, uv=w.attributes.uv; for(let i=0;i<pa.count;i++) uv.setXY(i,(pa.getX(i)+100)/4,(pa.getY(i)-HB)/FH); merge([w],WN); }
      // 앞 차양: 층마다 깊이 약 1 m 판(위에서 보면 곡선 띠) — 한 메시로 병합
      const fins=[]; for(let f=0;f<=NF;f++){ fins.push(exG(band(DEP/2-.2,DEP/2+1.1),HB+.5+f*FH-.55,1.05)); } merge(fins,FIN);
      // 뒤: 층마다 얕은 띠(복도·서비스 발코니 자리)
      const bk=[]; for(let f=1;f<NF;f+=1){ bk.push(exG(band(-DEP/2-.6,-DEP/2+.1),HB+.5+f*FH-.2,.25)); } merge(bk,K.col(0xcfccc4,{roughness:.85}));
      { const bw=exG(band(-DEP/2-.05,-DEP/2+.3),HB+.5,NF*FH); const pa=bw.attributes.position, uv=bw.attributes.uv; for(let i=0;i<pa.count;i++) uv.setXY(i,(pa.getX(i)+100)/6,(pa.getY(i)-HB)/FH); merge([bw],E.tmat(E.tex('cp_bk',64,(g,N,rr)=>{ g.fillStyle='#d7d4cc'; g.fillRect(0,0,N,N); for(let x=4;x<N;x+=16){ g.fillStyle=rr()<.4?'#6f7277':'#4c4f54'; g.fillRect(x,N*.3,8,N*.45); } }),0xd7d4cc)); }
      // 양 끝 막힌 벽(약간 두껍게)
      for(const i of [0,C.length-1]){ const c=C[i]; const s=i===0?-1:1; K.b(c[0]+s*.4,HB+.5,c[1],1.2,NF*FH+.4,DEP+.6,BODY,-Math.atan2(c[2],c[3])); }
      // 옥상: 판 테두리 + 기계실·물탱크(블록마다)
      merge([exG(band(-DEP/2-.2,DEP/2+1),top,.9)],BODY);
      const mr=[]; for(const t of [.1,.27,.44,.6,.77,.92]){ const c=C[Math.round(t*NS)]; mr.push(bx(c[0],top+.9,c[1]-1,9,5.5,9,-Math.atan2(c[2],c[3]))); mr.push(bx(c[0],top+6.4,c[1]-1,6,2.2,6,-Math.atan2(c[2],c[3]))); } merge(mr,K.col(0xc9c6be,{roughness:.85}));
      const an=[]; for(const t of [.3,.7]){ const c=C[Math.round(t*NS)]; an.push(bx(c[0]+4,top+6.4,c[1],.4,10,.4)); } merge(an,K.col(0x8a8d92,{metalness:.5,roughness:.4})); }
    // 사람(기단 앞 보도)
    { const pp=[]; for(let i=0;i<40;i++){ const x=-110+E.r()*220; pp.push([x,.07,28+E.r()*5,E.r()*6,1,1,1]); } inst(E.mergeG([bx(0,0,0,.42,1.1,.3),bx(0,1.1,0,.5,.55,.32),bx(0,1.65,0,.22,.24,.22)]),K.col(0x3d4a6a,{roughness:.9}),pp);
      const cars=[]; for(let i=0;i<46;i++){ const x=-280+E.r()*560; cars.push([x,0,40+(E.r()<.5?0:9)+E.r()*2,Math.PI/2,1,1,1]); } const cg=E.mergeG([bx(0,.25,0,1.8,.75,4.4),bx(0,1.0,-.2,1.6,.55,2.4)]); const cm=new T.MeshStandardMaterial({color:0xffffff,roughness:.4,metalness:.3}); const im=inst(cg,cm,cars,false,K.life); const c=new T.Color(); const pal=[0xd8d8d8,0x2a2c33,0x8a1f1f,0xe6c430,0xb9b4a6,0xf0f0ee]; cars.forEach((_,i)=>{ c.setHex(pal[i%pal.length]).convertSRGBToLinear(); im.setColorAt(i,c); }); im.instanceColor.needsUpdate=true; }
    tidy(1);
  }},
 thebroad:{dims:"2015년 9월 개관 · 딜러 스코피디오 + 렌프로 설계(광장 조경 후드 디자인 스튜디오) · 연면적 약 120,000 sq ft(약 11,150 ㎡) · 3개 층 + 지하 주차 3개 층 · 대지 약 200 × 300 ft · 겉 '베일' = 강관 그물에 끼운 유리섬유 보강 콘크리트(GFRC) 판 2,500장(모양 400가지 넘음) · 가운데 '볼트'(수장고)가 건물 허리에 떠 있음 · 맨 위 전시실 약 35,000 sq ft, 기둥 없이 천창 빛 · 길이 약 32 m(105 ft) 에스컬레이터 · 공사비 약 1억 4천만 달러 · 그랜드 애비뉴 221번지",desc:"더 브로드는 로스앤젤레스 그랜드 애비뉴에 선 현대 미술관으로, 월트 디즈니 콘서트홀 바로 옆에 있어요. 딜러 스코피디오 + 렌프로가 설계해 2015년에 문을 열었고, 미술 수집가 엘리 브로드 부부의 소장품을 보여 줘요. 건물 전체를 벌집처럼 구멍 뚫린 흰 '베일'이 감싸는데, 유리섬유 보강 콘크리트 판 2,500장을 강철 그물에 끼워 만들었어요. 그랜드 애비뉴 쪽 두 모서리는 베일이 커튼처럼 들어 올려져 그 아래로 로비에 들어가고, 정면 가운데에는 베일이 안으로 눌린 듯한 오목한 창이 있어요. 건물 허리에는 소장품을 보관하는 무거운 '볼트'가 떠 있고, 그 맨 위 넓은 전시실은 기둥 없이 천창으로 들어오는 부드러운 빛으로 채워져요.",feats:["벌집처럼 구멍 뚫린 흰 베일 — GFRC 판 2,500장","그랜드 애비뉴 쪽 두 모서리를 커튼처럼 들어 올린 입구","정면 가운데 안으로 눌린 오목한 창(강의실 자리)","건물 허리에 떠 있는 수장고 '볼트'와 그 사이를 꿰는 긴 에스컬레이터","기둥 없는 맨 위 전시실을 채우는 45° 비튼 천창 빛"],see:["그랜드 애비뉴 건너편에서 본 흰 베일과 들린 모서리","옆 디즈니 콘서트홀 앞에서 나란히 보는 흰 베일과 스테인리스 돛","남쪽 올리브 나무 광장에 앉아 올려다본 베일의 구멍 무늬"],plan:{"w":120,"d":80,"walls":[[-35,-23,70,46]],"notes":[[0,0,"볼트(가운데 위층)"],[-30,30,"들린 모서리 입구"],[30,30,"들린 모서리 입구"],[0,36,"그랜드 애비뉴"],[-55,0,"광장(올리브 나무)"],[55,0,"디즈니 홀 쪽 →"]],"grid":10},sec:{"h":32,"d":46,"steps":3},eye:{az:1.3,el:.06,dist:1.25,cy:14,cx:0,cz:0},thumb:{c:[0,0],y:15,r:108,az:1.18,el:.15},build(K){
    // 출처: The Broad 공식 「The Building」(DS+R, 후드 디자인 스튜디오 광장, MATT 시공, 120,000 sq ft, 1억 4천만 달러, 맨 위 35,000 sq ft 천창 전시실, '베일'이 '볼트'를 감쌈, 볼트 아랫면이 로비를 깎음, 남쪽 이스트웨스트 뱅크 광장의 100년 된 올리브 나무·잔디, 221 S. Grand Ave) · ENR 「'Honeycomb' Wrapper Keeps Broad Museum Team on Its Toes」(3개 층, 지하 주차 3개 층 366대, 대지 200 × 300 ft, GFRC 판 2,500장·모양 400가지 넘음, 강재 약 650 t, 그랜드 애비뉴 쪽 가장 긴 보 57 ft, 볼트 캔틸레버 최대 45 ft) · Architectural Record 「The Broad Museum」(그랜드 애비뉴 두 모서리에서 베일이 들려 입구, 앞은 구멍·옆은 반쯤·뒤는 돋을새김, 2층 강의실이 정면에 볼록, 105 ft 에스컬레이터, 9 ft 깊이·45° 비튼 천창, 디즈니 홀 옆·MOCA 맞은편)
    // 추정: 건물 크기(그랜드 쪽 길이 약 70 m · 깊이 약 46 m · 높이 약 32 m), 들린 모서리 곡선(모서리 높이 약 11 m), 오목한 창 위치·깊이, 베일 무늬 크기(칸 약 2 m), 천창 줄 수, 로비 유리 위치, 광장·디즈니 홀·주변 고층 배치(디즈니 홀은 북쪽 2번가 건너, 덩어리만)
    // 좌표: +z = 그랜드 애비뉴 쪽 정면(동남쪽), +x = 북쪽(2번가·디즈니 홀), -x = 남쪽 광장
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
    const W=70, D=46, H=32;
    // 베일 질감: 흰 GFRC 판 사이 사다리꼴 구멍(앞) / 돋을새김(뒤)
    const VT=(key,hole)=>E.tex(key,256,(g,N,rr)=>{ g.fillStyle='#f2f0ea'; g.fillRect(0,0,N,N); const cw=N/4, ch=N/3; for(let r=0;r<3;r++) for(let c=0;c<5;c++){ const ox=(c-(r%2)*.5)*cw, oy=r*ch; const k=.35+.3*rr(); g.fillStyle=hole; g.beginPath(); g.moveTo(ox+cw*.18,oy+ch*.22); g.lineTo(ox+cw*.82,oy+ch*(.22+k*.25)); g.lineTo(ox+cw*.72,oy+ch*.82); g.lineTo(ox+cw*.28,oy+ch*(.82-k*.2)); g.closePath(); g.fill(); g.fillStyle='rgba(0,0,0,.07)'; g.fillRect(ox+cw*.18,oy+ch*.78,cw*.6,ch*.06); } for(let i=0;i<900;i++){ g.fillStyle='rgba(120,115,105,.06)'; g.fillRect(rr()*N,rr()*N,2,2); } });
    const VF=E.tmat(VT('br_vf','#3b3e44'),0xf2f0ea,{roughness:.75,side:T.DoubleSide}), VS=E.tmat(VT('br_vs','#5d5f62'),0xf2f0ea,{roughness:.75,side:T.DoubleSide}), VB=E.tmat(VT('br_vb','#d9d6cf'),0xf2f0ea,{roughness:.8,side:T.DoubleSide});
    const GL=K.col(0x2c3640,{roughness:.15,metalness:.5}), VLT=K.col(0x8c8c8a,{roughness:.8}), WH=K.col(0xeeece6,{roughness:.8});
    // ---------- 0: 땅·길 ----------
    K.layer(0); E.own();
    const hf=(x,z)=>0;
    E.terrain(0,0,0,0,E.axis(2200,90,3.4,0),E.axis(2200,90,3.4,0),hf,(x,z)=>{ const n=E.vn(x*.03,z*.03); return n<.5?[.44,.44,.43]:[.48,.47,.46]; });
    { const AS=K.col(0x38393c,{roughness:.95}), SW=K.col(0xc9c4ba,{roughness:.95}); const rd=[], sw=[];
      rd.push(bx(0,0,45,700,.05,22)); sw.push(bx(0,0,29,700,.07,10)); sw.push(bx(0,0,60,700,.07,8));
      rd.push(bx(60,0,0,16,.05,700)); rd.push(bx(-104,0,0,16,.05,700)); rd.push(bx(0,0,-44,700,.05,14));
      merge(rd,AS,false,K.life); merge(sw,SW,false,K.life);
      const ln=[]; for(let x=-340;x<340;x+=10) ln.push(bx(x,.06,45,4,.02,.25)); merge(ln,K.col(0xe8e4d8),false,K.life);
      const cars=[]; for(let i=0;i<34;i++){ cars.push([-330+E.r()*660,0,39+(E.r()<.5?0:10)+E.r()*2,Math.PI/2,1,1,1]); } const cg=E.mergeG([bx(0,.25,0,1.8,.75,4.4),bx(0,1.0,-.2,1.6,.55,2.4)]); const cm=new T.MeshStandardMaterial({color:0xffffff,roughness:.4,metalness:.3}); const im=inst(cg,cm,cars,false,K.life); const c=new T.Color(); const pal=[0xd8d8d8,0x2a2c33,0x8a1f1f,0x5a6b80,0xf0f0ee]; cars.forEach((_,i)=>{ c.setHex(pal[i%pal.length]).convertSRGBToLinear(); im.setColorAt(i,c); }); im.instanceColor.needsUpdate=true; }
    // 남쪽 광장(-x): 포장 + 잔디 + 올리브 나무 숲
    { K.b(-70,0,0,52,.08,84,K.col(0xd4cec2,{roughness:.95})); K.b(-74,0,-6,30,.12,40,K.col(0x7d9550,{roughness:1}));
      const ol=[]; for(let i=0;i<34;i++){ const x=-94+E.r()*46, z=-36+E.r()*68; if(x>-89&&x<-59&&z>-26&&z<14) continue; ol.push([x,0,z,6+E.r()*2.5,0,E.r(),1.35]); } E.forest(ol,{pal:[['#7d8a66','#8a957a','#6f7c5c','#949e80']]}); }
    // ---------- 1: 로비 유리·볼트(속) ----------
    K.layer(1);
    K.b(0,0,0,W-6,.2,D-6,K.col(0xb7b2a8,{roughness:.9}));
    K.b(0,0,0,W-7,8,D-7,GL);
    // 볼트: 로비 위에 떠 있는 회색 덩어리, 아랫면이 둥글게 깎임
    { const g=new T.BoxGeometry(W-6,13,D-9,24,4,12); const p=g.attributes.position; for(let i=0;i<p.count;i++){ const x=p.getX(i), y=p.getY(i), z=p.getZ(i); if(y<0){ const t=Math.pow(Math.max(Math.abs(x)/(W/2-2.5),Math.abs(z)/(D/2-2.5)),4); p.setY(i,y+ (1-t)*-2.5+ t*3); } } g.computeVertexNormals(); g.translate(0,8+6.5+1,0); put(new T.Mesh(g,VLT)); }
    // ---------- 2: 베일(앞·옆·뒤·지붕 가장자리) ----------
    K.layer(2);
    const lift=a=>14*Math.pow(E.ss((a-8)/27),1.1);        // 모서리 쪽 들림(정면 x)
    const liftS=z=>14*Math.pow(E.ss((z-(D/2-24))/24),1.1);  // 옆면 앞쪽 들림
    const dim=(x,y)=>{ const dx=(x+4)/9, dy=(y-17)/7.5; const d2=dx*dx+dy*dy; return d2<1?2.3*Math.pow(1-d2,1.6):0; };
    const TS=9;
    K.surf((u,v)=>{ const x=-W/2+W*u; const yb=lift(Math.abs(x)); const y=yb+(H-yb)*v; return [x,y,D/2-dim(x,y),x/TS,y/TS]; },72,30,VF);
    for(const s of [-1,1]) K.surf((u,v)=>{ const z=-D/2+D*u; const yb=liftS(z); const y=yb+(H-yb)*v; return [s*W/2,y,z,z/TS,y/TS]; },46,24,VS);
    K.surf((u,v)=>[-W/2+W*u,H*v,-D/2,u*W/TS,H*v/TS],20,8,VB);
    // 들린 모서리 가장자리 두께(베일 아랫단 띠)
    { const ed=[]; for(let i=0;i<40;i++){ const x0=-W/2+W*i/40, x1=-W/2+W*(i+1)/40; const y0=lift(Math.abs(x0)), y1=lift(Math.abs(x1)); if(y0<.05&&y1<.05) continue; const g=new T.BoxGeometry(Math.hypot(x1-x0,y1-y0)+.05,.5,.9); g.rotateZ(Math.atan2(y1-y0,x1-x0)); g.translate((x0+x1)/2,(y0+y1)/2,D/2-.45); ed.push(g); }
      for(const s of [-1,1]) for(let i=0;i<20;i++){ const z0=-D/2+D*i/20, z1=-D/2+D*(i+1)/20; const y0=liftS(z0), y1=liftS(z1); if(y0<.05&&y1<.05) continue; const g=new T.BoxGeometry(.9,.5,Math.hypot(z1-z0,y1-y0)+.05); g.rotateX(-Math.atan2(y1-y0,z1-z0)); g.translate(s*(W/2-.45),(y0+y1)/2,(z0+z1)/2); ed.push(g); } merge(ed,WH); }
    // 오목한 창(강의실): 눌린 자리 가운데 어두운 유리
    { const g=new T.CircleGeometry(2.6,20); g.scale(1.9,.75,1); g.translate(-4,15.6,D/2-dim(-4,15.6)+.6); merge([g],new T.MeshBasicMaterial({color:0x0a0c0e}),false); }
    // 지붕: 흰 판 + 45° 비튼 천창 줄
    { K.b(0,H-1.2,0,W-.6,.6,D-.6,WH); const sk=[]; for(let x=-W/2+5;x<W/2-3;x+=4.2) for(let z=-D/2+5;z<D/2-3;z+=4.2) sk.push([x,H-.6,z,Math.PI/4,1,1,1]); const sg=E.mergeG([(()=>{ const g=new T.BoxGeometry(2.6,1.2,2.6); g.translate(0,.6,0); return g; })(),(()=>{ const g=new T.BoxGeometry(2.6,.08,2.0); g.rotateX(-.5); g.translate(0,1.35,.2); return g; })()]); inst(sg,K.col(0xd9e2e8,{roughness:.2,metalness:.3}),sk); }
    // 사람
    { const pp=[]; for(let i=0;i<40;i++){ pp.push([-50+E.r()*100,.07,26+E.r()*7,E.r()*6,1,1,1]); } for(let i=0;i<14;i++) pp.push([-90+E.r()*40,.08,-30+E.r()*60,E.r()*6,1,1,1]); inst(E.mergeG([bx(0,0,0,.42,1.1,.3),bx(0,1.1,0,.5,.55,.32),bx(0,1.65,0,.22,.24,.22)]),K.col(0x3d4a6a,{roughness:.9}),pp); }
    // ---------- 배경: 디즈니 콘서트홀(북쪽, 스테인리스 돛 덩어리) · 벙커힐 고층 · MOCA ----------
    { const SS=new T.MeshStandardMaterial({color:0xe2e4e6,metalness:.55,roughness:.35,side:T.DoubleSide}); SS.color.convertSRGBToLinear();
      const cx=125, cz=-5;
      const base=new T.Mesh(new T.BoxGeometry(104,8,86),K.col(0xcfc7b8,{roughness:.9})); base.position.set(cx,4,cz); K.life.add(base);
      const sail=(x0,z0,a,len,h,bul,lean)=>{ const g=K.surf((u,v)=>{ const s=len*(u-.5); const b=bul*Math.sin(Math.PI*u)*(.4+.6*v); const ca=Math.cos(a), sa=Math.sin(a); const yy=8+h*v*(1-.25*Math.pow(2*u-1,2)); const off=b+lean*v*v; return [x0+ca*s-sa*off,yy,z0+sa*s+ca*off]; },18,10,SS); g.castShadow=true; if(g.parent) g.parent.remove(g); K.life.add(g); };
      sail(cx-40,cz+30,.25,46,26,6,8); sail(cx-20,cz+38,-.15,40,30,7,10); sail(cx+8,cz+40,.1,38,34,5,9); sail(cx-44,cz-2,1.45,40,22,5,7); sail(cx+30,cz+25,-.6,34,24,6,8); sail(cx+5,cz-10,.3,46,38,8,-6); sail(cx+38,cz-20,1.2,34,20,4,6);
      const tw=[]; for(const [x,z,w,d,h] of [[-60,-380,40,40,200],[50,-420,36,36,170],[-190,-330,38,32,150],[200,-380,40,30,230],[-280,-160,34,34,130],[300,-200,36,30,120],[-80,-520,40,40,210],[110,-540,34,34,160],[-300,60,36,36,110],[320,120,30,30,90]]) tw.push([x,0,z,0,w,h,d]);
      const tm=new T.MeshStandardMaterial({color:0xc2ccd3,roughness:.35,metalness:.2}); tm.color.convertSRGBToLinear(); inst(boxG(1,1,1),tm,tw,false,K.life);
      const cty=[]; for(let i=0;i<600;i++){ const x=-1000+E.r()*2000, z=-1000+E.r()*2000; if(x>-120&&x<190&&z>-70&&z<36) continue; if(x>-130&&x<220&&z>=36&&z<130) continue; const a=Math.atan2(z,x); if(Math.hypot(x,z)<350&&a>1.05&&a<2.1){ if(E.r()<.7) continue; } cty.push([x,0,z,0,20+E.r()*30,10+E.r()*(Math.hypot(x,z)<500?45:25),20+E.r()*30]); }
      const cm=new T.MeshStandardMaterial({color:0xffffff,roughness:.85}); const im=inst(boxG(1,1,1),cm,cty,false,K.life); const c=new T.Color(); const pal=[0xc9c3b6,0xa9a59c,0xd8d2c4,0x8f8f8c,0xbcb3a3,0x9aa4ad]; cty.forEach((_,i)=>{ c.setHex(pal[i%pal.length]).convertSRGBToLinear(); im.setColorAt(i,c); }); im.instanceColor.needsUpdate=true;
      // MOCA(그랜드 건너편, 낮은 붉은 사암 덩어리·피라미드 천창)
      const mo=[]; mo.push(bx(-95,0,100,56,7,36)); mo.push(bx(-70,0,96,16,11,16)); merge(mo,K.col(0x9a4a3a,{roughness:.9}),true,K.life); for(const [x,z] of [[-108,100],[-90,100]]){ const p=new T.Mesh(new T.ConeGeometry(6,5,4),K.col(0x6f8ba0,{roughness:.3,metalness:.3})); p.rotation.y=Math.PI/4; p.position.set(x,9.5,z); K.life.add(p); }
      E.forest([[-30,0,62,9,0],[-10,0,62,9,0],[10,0,62,9,0],[30,0,62,9,0],[-50,0,62,9,0],[50,0,62,9,0]],{}); }
    tidy(1);
  }},
 teatrocolon:{dims:"1889 착공 · 1908년 5월 25일 개관(베르디 「아이다」) · 프란체스코 탐부리니(1891 사망) → 비토리오 메아노(1904 사망) → 쥘(훌리오) 도르말이 완성 · 절충주의 양식(이탈리아식 바탕에 프랑스풍 장식) · 객석 2,487석(2,478석으로 적은 자료도 있음) + 입석 약 1,000명 · 말굽형 객석 홀 높이 약 28 m · 무대 폭 20 · 높이 15 · 깊이 20 m(자료값) · 리베르타드·투쿠만·토스카니니 거리와 7월 9일 대로가 둘러싼 한 블록 · 2001~2010 대보수(2006.10~2010.5 휴관, 2010.5.24 재개관) · 1989 국가 역사 기념물",desc:"콜론 극장은 아르헨티나 부에노스아이레스의 오페라 극장으로, 음향이 세계에서 가장 좋은 공연장 가운데 하나로 꼽혀요. 1889년에 공사를 시작했지만 설계자 프란체스코 탐부리니와 그 뒤를 이은 비토리오 메아노가 차례로 세상을 떠나, 벨기에 출신 건축가 쥘 도르말이 마무리해 1908년 「아이다」 공연으로 문을 열었어요. 리베르타드 거리 쪽 정면은 아치 입구와 이오니아식 쌍기둥 회랑, 회색 망사르드 지붕을 얹은 절충주의 석조 정면이고, 건물은 7월 9일 대로까지 한 블록을 통째로 차지해요. 안에는 2,500석 가까운 말굽형 객석이 높이 약 28 m로 겹겹이 솟고, 천장에는 1966년 라울 솔디가 그린 돔 그림이 있어요. 2001년부터 2010년까지 큰 보수를 거쳐 다시 문을 열었어요.",feats:["리베르타드 거리의 석조 정면 — 아치 입구와 이오니아식 쌍기둥 회랑","회색 망사르드 지붕과 모서리의 둥근 지붕","2,500석 가까운 말굽형 객석과 여러 층의 박스석(높이 약 28 m)","한 블록을 통째로 차지한 극장 — 앞은 라발레 광장, 뒤는 7월 9일 대로","세 건축가를 거쳐 20년 가까이 걸려 완성한 절충주의 건축"],see:["라발레 광장 나무 사이에서 본 리베르타드 거리 정면","대로 쪽으로 걸으며 보는 투쿠만 거리 쪽 긴 옆면","객석 맨 아래에서 올려다본 말굽 객석과 솔디의 돔 그림(가이드 투어)"],plan:{"w":90,"d":140,"walls":[[-35,-63,70,126]],"circles":[[0,2,16]],"notes":[[0,50,"현관·포이어"],[0,2,"말굽 객석"],[0,-36,"무대·무대탑"],[0,74,"리베르타드 거리 · 라발레 광장 →"],[0,-78,"7월 9일 대로"],[44,0,"투쿠만"],[-44,0,"토스카니니"]],"grid":10},sec:{"h":42,"d":126,"dome":1},eye:{az:1.3,el:.05,dist:.62,cy:14,cx:0,cz:30},thumb:{c:[0,10],y:18,r:135,az:1.17,el:.17},build(K){
    // 출처: 위키백과 영문 「Teatro Colón」(wikiwand 판 — 탐부리니·메아노·도르말, 1889 착공, 1908.5.25 개관 「아이다」, 2001~2010 보수·2006.10~2010.5 휴관·2010.5.24 재개관, 2,487석(정보 상자 2,478) + 입석 1,000, 말굽형 홀, 정보 상자 '지름 58 m·높이 28 m', 무대 20 × 15 × 20 m, 9 de Julio·Libertad·Arturo Toscanini·Tucumán로 둘러싸임, 주 출입구 리베르타드 거리, 절충주의, 1966 라울 솔디의 돔 그림) · 아르헨티나 정부 「Teatro Colón: 116 años de historia」(탐부리니·메아노·도르말, 유럽에서 들여온 재료, 1908.5.25 개관, 2010 재개관, 1989 국가 역사 기념물, 세리토 628)
    // 추정: 블록 크기(리베르타드 쪽 폭 약 70 m · 대로까지 깊이 약 126 m), 정면 구성(가운데 아치 셋·쌍기둥 수·모서리 둥근 지붕)과 처마 높이(약 22 m)·망사르드 높이, 홀 지붕 모양·랜턴, 무대탑 크기(폭 약 44 · 높이 약 42 m), 옆 날개 높이·창 수, 라발레 광장·법원·오벨리스크 위치(오벨리스크 높이 67.5 m는 널리 알려진 값)
    // 좌표: +z = 리베르타드 거리(정면·라발레 광장 쪽), -z = 7월 9일 대로(세리토), +x = 투쿠만 거리, -x = 토스카니니 거리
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
    const ST=E.tmat(E.tex('tc_st',256,(g,N,rr)=>{ g.fillStyle='#dccdaa'; g.fillRect(0,0,N,N); for(let i=0;i<2200;i++){ g.fillStyle=rr()<.5?'rgba(120,100,70,.07)':'rgba(255,250,235,.15)'; g.fillRect(rr()*N,rr()*N,2,2); } g.fillStyle='rgba(110,92,65,.28)'; for(let y=0;y<N;y+=N/8) g.fillRect(0,y,N,1.2); for(let y=0;y<N;y+=N/8) for(let x=((y/(N/8))%2)*N/6;x<N;x+=N/3) g.fillRect(x,y,1.2,N/8); }),0xdccdaa);
    const STL=K.col(0xe6dabd,{roughness:.8}), STD=K.col(0xbfae8a,{roughness:.85}), SLT=K.col(0x5d6764,{roughness:.6,metalness:.25}), DK=K.col(0x3a3a38,{roughness:.55,metalness:.1}), IRN=K.col(0x3a3d3a,{roughness:.5,metalness:.5});
    const FW=70, ZF=63, ZB=-63, HC=22;
    // 망사르드(옆이 꺾인 지붕): 직사각 평면 x0..x1, z0..z1 위 y에서 높이 h, 아래 기울기 들임 s
    const mans=(cx,cz,w,d,y,h,s,mat)=>{ const gg=new T.BufferGeometry(); const v=[], ix=[]; const p=[[-w/2,0,-d/2],[w/2,0,-d/2],[w/2,0,d/2],[-w/2,0,d/2],[-w/2+s,h,-d/2+s],[w/2-s,h,-d/2+s],[w/2-s,h,d/2-s],[-w/2+s,h,d/2-s]]; p.forEach(q=>v.push(q[0]+cx,q[1]+y,q[2]+cz)); [[0,1,5,0,5,4],[1,2,6,1,6,5],[2,3,7,2,7,6],[3,0,4,3,4,7],[4,5,6,4,6,7]].forEach(f=>ix.push(...f)); gg.setAttribute('position',new T.Float32BufferAttribute(v,3)); gg.setIndex(ix); const ng=gg.toNonIndexed(); ng.computeVertexNormals(); const mm=mat.clone(); mm.side=T.DoubleSide; return put(new T.Mesh(ng,mm)); };
    // ---------- 0: 땅·길·광장·대로 ----------
    K.layer(0); E.own();
    const hf=(x,z)=>0;
    E.terrain(0,0,0,0,E.axis(2200,90,3.4,0),E.axis(2200,90,3.4,0),hf,(x,z)=>{ const n=E.vn(x*.03,z*.03); return n<.5?[.45,.44,.42]:[.49,.48,.46]; });
    { const AS=K.col(0x3a3b3e,{roughness:.95}), SW=K.col(0xc4bcae,{roughness:.95}); const rd=[], sw=[];
      // 리베르타드(앞) · 투쿠만(+x) · 토스카니니(-x, 좁음) · 7월 9일 대로(뒤, 넓음)
      rd.push(bx(0,0,ZF+12,900,.05,14)); sw.push(bx(0,0,ZF+3,900,.07,5)); rd.push(bx(FW/2+10,0,0,14,.05,900)); sw.push(bx(FW/2+2.5,0,0,5,.07,ZF*2+6)); rd.push(bx(-FW/2-6,0,0,8,.05,ZF*2)); sw.push(bx(-FW/2-1.5,0,0,3,.07,ZF*2+6));
      rd.push(bx(0,0,ZB-75,1200,.05,120)); sw.push(bx(0,0,ZB-6,900,.07,10));
      merge(rd,AS,false,K.life); merge(sw,SW,false,K.life);
      // 대로 가운데 녹지 띠
      const gm=[]; for(const z of [ZB-45,ZB-105]) gm.push(bx(0,0,z,1200,.09,12)); merge(gm,K.col(0x6b8448,{roughness:1}),false,K.life);
      const ln=[]; for(let x=-560;x<560;x+=10) for(const z of [ZB-30,ZB-60,ZB-90,ZB-120]) ln.push(bx(x,.06,z,4,.02,.25)); merge(ln,K.col(0xe8e4d8),false,K.life);
      const cars=[]; for(let i=0;i<120;i++){ const z=ZB-20-E.r()*110; if(Math.abs(z-(ZB-45))<7||Math.abs(z-(ZB-105))<7) continue; cars.push([-550+E.r()*1100,0,z,Math.PI/2,1,1,1]); } for(let i=0;i<20;i++) cars.push([-300+E.r()*600,0,ZF+9+E.r()*6,Math.PI/2,1,1,1]); const cg=E.mergeG([bx(0,.25,0,1.8,.75,4.4),bx(0,1.0,-.2,1.6,.55,2.4)]); const cm=new T.MeshStandardMaterial({color:0xffffff,roughness:.4,metalness:.3}); const im=inst(cg,cm,cars,false,K.life); const c=new T.Color(); const pal=[0xd8d8d8,0x2a2c33,0xe0b81a,0x222222,0xb9b4a6,0x5a6b80]; cars.forEach((_,i)=>{ c.setHex(pal[i%pal.length]).convertSRGBToLinear(); im.setColorAt(i,c); }); im.instanceColor.needsUpdate=true; }
    // 라발레 광장(앞) — 잔디·길·큰 나무(티파·팔로 보라초) · 끝에 법원 덩어리
    { const PZ0=ZF+22, PZ1=ZF+230; K.b(0,0,(PZ0+PZ1)/2,130,.08,PZ1-PZ0,K.col(0x6f8a4c,{roughness:1}));
      const pth=[]; pth.push(bx(0,.1,(PZ0+PZ1)/2,6,.03,PZ1-PZ0)); for(const z of [PZ0+50,PZ0+120]) pth.push(bx(0,.1,z,130,.03,5)); pth.push(bx(0,.1,PZ0+4,130,.03,8)); merge(pth,K.col(0xd8cdb6,{roughness:1}),false,K.life);
      E.forest(E.scatter(-62,62,PZ0+10,PZ1-4,11,hf,(x,z)=>{ if(Math.abs(x)<5) return false; if(z<PZ0+46&&Math.abs(x)<26) return false; if(x>-30) return false; return E.r()<.7; },()=>13+E.r()*7,()=>0),{});
      const pj=[]; pj.push(bx(0,0,PZ1+40,140,26,60)); pj.push(bx(0,26,PZ1+40,40,10,24)); merge(pj,K.col(0xcfc3a8,{roughness:.85}),true,K.life); }
    // 둘레 도시 블록(6~12층) · 오벨리스크(7월 9일 대로·코리엔테스)
    { const cty=[]; for(let i=0;i<1100;i++){ const x=-1000+E.r()*2000, z=-1000+E.r()*2000; if(Math.abs(x)<58&&z>ZB-140&&z<ZF+300) continue; if(Math.abs(x)<85&&z>ZF+10&&z<ZF+300) continue; if(z>ZB-140&&z<ZB-8) continue; const a=Math.atan2(z-20,x); if(Math.hypot(x,z-20)<460&&a>.7&&a<2.2) continue; cty.push([x,0,z,0,18+E.r()*22,18+E.r()*(E.r()<.15?60:22),18+E.r()*22]); }
      const cm=new T.MeshStandardMaterial({color:0xffffff,roughness:.85}); const im=inst(boxG(1,1,1),cm,cty,false,K.life); const c=new T.Color(); const pal=[0xd6ccb8,0xc4b8a2,0xe0d8c8,0xa9a297,0xcbbfa8,0x9c968c,0xd3c4a8]; cty.forEach((_,i)=>{ c.setHex(pal[i%pal.length]).convertSRGBToLinear(); im.setColorAt(i,c); }); im.instanceColor.needsUpdate=true;
      const ob=new T.Mesh(new T.CylinderGeometry(1.8,3.5,63,4),K.col(0xe9e4d8,{roughness:.8})); ob.rotation.y=Math.PI/4; ob.position.set(300,31.5,ZB-75); K.life.add(ob); const op=new T.Mesh(new T.ConeGeometry(2.5,4.5,4),K.col(0xe9e4d8,{roughness:.8})); op.rotation.y=Math.PI/4; op.position.set(300,65.2,ZB-75); K.life.add(op); }
    // ---------- 1: 블록 전체 몸(옆 날개·뒤) ----------
    K.layer(1);
    tbox(0,0,0,FW,1.2,ZF-ZB,STD,4);
    // 옆 날개(투쿠만·토스카니니): 높이 약 20 m, 처마·망사르드
    for(const s of [-1,1]){ tbox(s*(FW/2-7),1.2,-6,14,HC-3-1.2,ZF-ZB-24,ST,4); K.b(s*(FW/2-7),HC-3,-6,14.8,1,ZF-ZB-23,STL); mans(s*(FW/2-7),-6,14.6,ZF-ZB-24,HC-2,4.5,2.2,SLT); }
    // 뒤(대로 쪽) 몸
    tbox(0,1.2,ZB+8,FW,HC-1.2,16,ST,4); K.b(0,HC,ZB+8,FW+.8,1,16.8,STL);
    // 옆면 창 리듬 + 벽기둥
    { const wn=[], pl=[]; for(const s of [-1,1]) for(let z=ZB+5;z<ZF-24;z+=5.4){ for(const y of [2.8,8.6,13.4]) wn.push(bx(s*(FW/2+.03),y,z,.1,y<4?3.8:3.2,2.2)); pl.push(bx(s*(FW/2+.25),1.2,z+2.7,.5,HC-4.2,1.1)); } merge(wn,DK,false); merge(pl,STL);
      const bw=[]; for(let x=-FW/2+5;x<FW/2-3;x+=5.4) for(const y of [3,9,14.5]) bw.push(bx(x,y,ZB-.03,2.2,3,.1)); merge(bw,DK,false); }
    // ---------- 2: 정면 현관 동(리베르타드) ----------
    K.layer(2);
    { const zf=ZF; tbox(0,1.2,zf-12,FW,HC-1.2,24,ST,4);
      // 1층 러스티카 기단 띠 + 아치 입구(가운데 셋 · 양옆 둘씩)
      K.b(0,1.2,zf+.2,FW+.4,6.4,.5,STD); K.b(0,7.6,zf+.2,FW+.6,.8,.9,STL);
      const ar=[]; const arch=(x,w,h)=>{ const sh=new T.Shape(); sh.moveTo(x-w/2,1.3); sh.lineTo(x-w/2,1.3+h-w/2); for(let i=1;i<=10;i++){ const a=Math.PI-i/10*Math.PI; sh.lineTo(x+w/2*Math.cos(a),1.3+h-w/2+w/2*Math.sin(a)); } sh.lineTo(x+w/2,1.3); const g=new T.ShapeGeometry(sh); g.translate(0,0,zf+.5); ar.push(g); };
      for(const x of [-6,0,6]) arch(x,3.8,6.0); for(const x of [-25,-19,19,25]) arch(x,2.8,5.2); merge(ar,DK,false);
      // 가운데 돌출부(폭 약 30 m): 2·3층 이오니아식 쌍기둥 회랑 + 발코니
      tbox(0,7.6,zf+1.2,30,HC-7.6,2.4,ST,4); K.b(0,8.4,zf+2.6,30,.5,1.6,STL); { const bl=[]; for(let x=-14.5;x<=14.5;x+=.6) bl.push(bx(x,8.9,zf+3.3,.18,1.0,.18)); merge(bl,STL); K.b(0,9.9,zf+3.3,30,.18,.3,STL); }
      { const cl=[]; for(const x of [-13,-7,-1.5,4.5,10]) for(const dx of [0,1.5]) cl.push([x+dx+.2,8.4,zf+3.2]); inst(cylG(.42,HC-9.6,12,.38),STL,cl); const cp=[]; cl.forEach(p=>cp.push(bx(p[0],HC-1.25,p[2],1.3,.55,1.1))); merge(cp,STL); const wn=[]; for(const x of [-10,-4.3,1.5,7.3,13]) { wn.push(bx(x-1.5,9.5,zf+2.45,2.4,4.6,.1)); wn.push(bx(x-1.5,15.6,zf+2.45,2.2,3,.1)); } merge(wn,DK,false); }
      // 날개 창(2·3층)과 벽기둥
      { const wn=[], pl=[]; for(const s of [-1,1]) for(const x of [19,25,30.5]){ wn.push(bx(s*x,9.2,zf+.05,2.4,4.4,.1)); wn.push(bx(s*x,15.2,zf+.05,2.2,3.2,.1)); pl.push(bx(s*(x-3),7.6,zf+.25,.9,HC-8.6,.5)); } merge(wn,DK,false); merge(pl,STL); }
      // 처마 코니스 + 난간 벽(아티크) + 이름 띠
      K.b(0,HC-1,zf-12,FW+1.6,1.1,25.6,STL); K.b(0,HC,zf+1.6,30.6,2.6,3.2,ST); K.b(0,HC+.1,zf+3.25,14,1.2,.08,K.col(0x8a7650,{metalness:.4,roughness:.5}));
      // 지붕: 날개 망사르드 + 가운데 높은 곡면 망사르드(둥근 창) + 모서리 둥근 지붕
      mans(0,zf-12,FW-1,23,HC+.1,4.2,2,SLT);
      { const g=new T.CylinderGeometry(1,1,1,24,1,false,0,Math.PI); g.rotateZ(Math.PI/2); g.rotateY(Math.PI/2); g.scale(15,9,8); g.translate(0,HC+2.6,zf-4); merge([g],SLT); K.b(0,HC+2.6,zf-4,32,.6,17,STL); const ow=[]; for(const x of [-8,0,8]){ const o=new T.CircleGeometry(1.2,14); o.translate(x,HC+6.2,zf+3.85); ow.push(o); } merge(ow,DK,false); const lan=new T.CylinderGeometry(1.4,1.8,3,8); lan.translate(0,HC+11,zf-4); merge([lan],SLT); K.c(0,HC+12.5,zf-4,.3,3,IRN,6); }
      for(const s of [-1,1]){ const x=s*(FW/2-6); tbox(x,HC,zf-6,12,2.2,12,ST,4); const dm=new T.SphereGeometry(6.4,24,10,0,Math.PI*2,0,Math.PI/2); dm.scale(1,1.0,1); dm.translate(x,HC+2.2,zf-6); merge([dm],SLT); K.c(x,HC+8.4,zf-6,.9,2.2,SLT,10); K.c(x,HC+10.6,zf-6,.15,2.2,IRN,6); }
      // 지붕창(도머)
      { const dm=[]; for(const s of [-1,1]) for(const x of [12,17.5,23]) dm.push(bx(s*x,HC+.8,zf+1.2,1.8,2.2,1.4)); merge(dm,STL); } }
    // ---------- 3: 말굽 객석 홀(둥근 몸 + 지붕 + 랜턴) · 무대탑 ----------
    K.layer(3);
    { const cz=4, R=20; const drm=new T.CylinderGeometry(R,R,HC+6,40); drm.translate(0,(HC+6)/2,cz); merge([drm],ST);
            const ring=new T.TorusGeometry(R+.3,.6,6,40); ring.rotateX(Math.PI/2); ring.translate(0,HC+6,cz); merge([ring],STL);
      const pts=[]; for(let i=0;i<=14;i++){ const t=i/14; pts.push(new T.Vector2(Math.max(.5,(R+.3)*Math.cos(t*Math.PI/2*.92)),t*9)); } const rf=new T.LatheGeometry(pts,40); rf.translate(0,HC+6,cz); merge([rf],SLT);
      const lt=new T.CylinderGeometry(3,3.4,3.4,16); lt.translate(0,HC+15,cz); merge([lt],STL); const lw=[]; for(let k=0;k<12;k++){ const a=k/12*Math.PI*2; lw.push(bx(Math.cos(a)*3.05,HC+15.6,cz+Math.sin(a)*3.05,.9,2,.1,-a+Math.PI/2)); } merge(lw,DK,false); const lc=new T.SphereGeometry(3.4,16,6,0,Math.PI*2,0,Math.PI/2); lc.scale(1,.6,1); lc.translate(0,HC+18.4,cz); merge([lc],SLT);
      // 무대탑(뒤): 높은 상자 + 망사르드
      const sz=-36; tbox(0,1.2,sz,46,40,30,ST,4); K.b(0,41,sz,47,1,31,STL); mans(0,sz,46.5,30.5,41.6,3.6,2.4,SLT);
      const sw=[]; for(const s of [-1,1]) for(let z=sz-11;z<=sz+11;z+=5.5) sw.push(bx(s*23.05,30,z,.1,5,1.8)); merge(sw,DK,false); }
    // 사람(광장·보도)
    { const pp=[]; for(let i=0;i<50;i++){ pp.push([-40+E.r()*80,.08,ZF+2+E.r()*4,E.r()*6,1,1,1]); } for(let i=0;i<20;i++) pp.push([-50+E.r()*100,.09,ZF+28+E.r()*14,E.r()*6,1,1,1]); inst(E.mergeG([bx(0,0,0,.42,1.1,.3),bx(0,1.1,0,.5,.55,.32),bx(0,1.65,0,.22,.24,.22)]),K.col(0x3d4a6a,{roughness:.9}),pp); }
    tidy(1);
  }},
};
