const BSIG_PATCH={
 mplus:{dims:"2021년 11월 12일 개관 · 헤르조그 & 드 뫼롱 설계(현지 협력 TFP 패럴스, 구조 아럽) · 연면적 약 65,000 ㎡ · 전시실 33개 약 17,000 ㎡ · 기단(포디움) 길이 약 110 m · 폭 약 130 m · 높이 약 12 m · 타워 길이 약 110 m · 두께 약 10 m · 높이 약 66 m · 전체 높이 약 94 m(CTBUH 94.4 m) · 지상 16층(자료마다 18~20층) + 지하 2층 · 항구 쪽 LED 정면 · 짙은 녹색 도자기 타일",desc:"M+는 홍콩 서구룡 문화지구의 빅토리아 항구 바로 앞에 선 시각문화 박물관이에요. 스위스 건축가 헤르조그 & 드 뫼롱이 설계해 2021년 11월에 문을 열었습니다. 낮고 넓은 기단 위에 얇고 긴 타워가 서 있어, 동쪽이나 서쪽에서 보면 거꾸로 뒤집은 'T' 모양이에요. 겉은 짙은 녹색 도자기 타일로 덮었고, 항구를 향한 타워 정면에는 LED 띠가 들어 있어 밤이면 커다란 화면처럼 영상 작품을 비춥니다. 기단은 땅 위로 들어 올려 그 아래 로비를 그늘지게 하고, 아래로 지나가는 공항철도 터널을 드러낸 '파운드 스페이스'를 품고 있어요. 기단 지붕은 항구를 내려다보는 옥상 정원이에요.",feats:["넓고 낮은 기단 위에 얇은 판 타워를 세운 거꾸로 된 'T'","항구 쪽 타워 정면 전체가 LED 띠로 된 밤의 대형 화면","짙은 녹색 도자기 타일을 세로 줄로 붙인 주름진 벽","땅 위로 들린 기단 아래의 넓은 로비와 철도 터널 위 '파운드 스페이스'","항구와 홍콩섬 스카이라인을 내려다보는 기단 옥상 정원"],see:["빅토리아 항구 산책로에서 올려다본 T자 실루엣과 녹색 타일","해 진 뒤 항구 건너 홍콩섬에서 보는 LED 정면","옥상 정원에 올라 바라보는 항구와 홍콩섬 고층 빌딩"],plan:{"w":160,"d":170,"walls":[[-55,-65,110,130],[-55,10,110,10]],"notes":[[0,15,"타워(지상 약 66 m 판)"],[0,-30,"기단 · 전시실(가운데 아트리움)"],[0,75,"빅토리아 항구 →"],[-75,0,"아트 파크"],[0,-5,"파운드 스페이스(철도 터널 위)"]],"grid":10},sec:{"h":94,"d":130,"podium":27},eye:{az:1.22,el:.05,dist:.4,cy:32,cx:0,cz:0},thumb:{c:[0,5],y:42,r:175,az:1.02,el:.16},build(K){
    // 출처: M+ 공식 「The Building」(뒤집힌 T, 전시실 33개 17,000 ㎡, 짙은 녹색 타일 세로 줄, 항구 쪽 LED 정면, 옥상 정원, 11층 회원 라운지) · M+ 오디오가이드 「Audio description for the M+ building」(타워 높이 66 m·길이 110 m·폭 약 10 m, 기단 높이 12 m·길이 110 m·폭 약 130 m, 지상 16층·지하 2층, 물결·원통형 녹색 타일) · Architectural Record 「M+ by Herzog & de Meuron」(3층 기단·18층 타워, 약 700,000 sq ft, LED 튜브 5,600개, 철도 터널 위 '파운드 스페이스', 기단 옥상 정원) · Dezeen 2021-11-15(2021.11.12 개관, 65,000 ㎡, 66 m LED 화면, 두 개의 MTR 터널) · CTBUH Skyscraper Center 「M+」(건축 높이 94.4 m)
    // 추정: 기단 아랫면 높이(약 14 m — 전체 94.4 m에서 기단 12·타워 66 m를 빼고 남은 것을 아래층과 지붕 설비로 나눔), 타워의 남북 위치(기단 가운데보다 항구 쪽), 기단 가장자리 들림·내밀기 정도, 로비 유리 위치, 옥상 정원 나무·잔디 배치, 파운드 스페이스 구멍 크기·위치, 타일 줄 간격, 주변(아트 파크·프리스페이스·ICC·홍콩섬 빌딩) 배치·높이
    // 좌표: +z = 남쪽 빅토리아 항구(LED 정면), -x = 서쪽 아트 파크, +x = 동쪽(ICC 쪽)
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
    const PW=110, PD=130, PY=14, PH=12, TZ=14, TT=11, TH=66;   // 기단·타워
    const TOPY=PY+PH, TTOP=TOPY+TH;
    // 녹색 타일: 세로 홈(원통·물결 타일) — 판 하나 4 m
    const tileTex=(key,ln)=>E.tex(key,256,(g,N,rr)=>{ g.fillStyle='#3a4a40'; g.fillRect(0,0,N,N); const n=16, w=N/n; for(let i=0;i<n;i++){ const x=i*w; const gr=g.createLinearGradient(x,0,x+w,0); gr.addColorStop(0,'#263229'); gr.addColorStop(.35,'#5d7064'); gr.addColorStop(.6,'#4a5c50'); gr.addColorStop(1,'#222c26'); g.fillStyle=gr; g.fillRect(x,0,w,N); } for(let y=0;y<N;y+=N/(ln||4)){ g.fillStyle='rgba(0,0,0,.35)'; g.fillRect(0,y,N,2); } for(let i=0;i<1500;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.04)':'rgba(0,0,0,.08)'; g.fillRect(rr()*N,rr()*N,2,2); } });
    const TL=E.tmat(tileTex('mp_tile',3),0x2e3a33,{roughness:.55,metalness:.05});
    // LED 정면: 가로 줄(LED 튜브)이 촘촘한 녹회색, 일부 은은하게 빛남
    const LEDT=E.tex('mp_led',256,(g,N,rr)=>{ g.fillStyle='#2b3832'; g.fillRect(0,0,N,N); for(let y=0;y<N;y+=16){ g.fillStyle='#62766a'; g.fillRect(0,y,N,6); g.fillStyle='rgba(200,230,215,.22)'; g.fillRect(0,y,N,2); } for(let i=0;i<60;i++){ g.fillStyle='rgba(0,0,0,.18)'; g.fillRect(Math.floor(rr()*16)*16,0,1,N); } });
    const LED=E.tmat(LEDT,0x25302b,{roughness:.45,metalness:.15,emissive:0x0e1714,emissiveIntensity:.6});
    const tq=(m,u,v)=>{ m=m.clone(); m.map=m.map&&m.map.clone(); if(m.map){ m.map.repeat.set(u,v); m.map.needsUpdate=true; } return m; };
    const GL=K.col(0x3c4a52,{roughness:.12,metalness:.5}), GLL=K.col(0x8fa6ad,{roughness:.15,metalness:.4}), SOF=K.col(0x1f2622,{roughness:.8}), CON=K.col(0xbfbab0,{roughness:.9});
    // ---------- 0: 땅·항구·주변 ----------
    K.layer(0); E.own();
    { const hf=(x,z)=>z>95?-3:0;
      E.terrain(0,0,0,0,E.axis(3200,110,4.2,0),E.axis(3200,110,4.2,0),(x,z)=>z>96?-3.2:(z>92?-3.2*(z-92)/4:0),(x,z,h)=>{ if(h<-1) return [.25,.3,.32]; const n=E.vn(x*.03,z*.03); return (x<-70&&z<90)?[.33+.05*n,.43+.05*n,.24]:[.62+.03*n,.6+.03*n,.57]; });
      // 바다(빅토리아 항구)
      const sea=new T.Mesh(new T.PlaneGeometry(6000,2600),E.WATER); sea.rotation.x=-Math.PI/2; sea.position.set(0,-.6,95+1300); K.life.add(sea);
      // 항구 산책로(포장 띠)·난간
      K.b(0,0,86,800,.06,12,K.col(0xc9c3b6,{roughness:.95})); 
      const rl=[]; for(let x=-380;x<380;x+=2.4) rl.push(bx(x,0,92.2,.08,1.1,.08)); rl.push(bx(0,1.05,92.2,760,.08,.1)); merge(rl,K.col(0x6c6f70,{metalness:.4,roughness:.5}),false,K.life);
      // 아트 파크(서쪽): 잔디 위 나무
      const tr=[]; for(let i=0;i<260;i++){ const x=-90-E.r()*520, z=-260+E.r()*340; tr.push([x,0,z,7+E.r()*5,E.r()<.3?0:(E.r()<.5?0:2),E.r(),1.1]); } E.forest(tr,{cast:false});
      // 프리스페이스(공연장, 서쪽 공원 속 낮은 덩어리)
      K.life.add((()=>{ const m=new T.Mesh(new T.BoxGeometry(60,16,38),K.col(0x9a8f80,{roughness:.8})); m.position.set(-330,8,-40); return m; })());
      // 북쪽·동쪽 서구룡 고층(ICC 484 m 포함)·도로
      const tw=[[520,-420,60,484,60],[420,-560,40,250,40],[620,-560,40,230,40],[300,-700,36,200,36],[720,-380,38,190,38],[150,-620,34,160,34],[-60,-700,40,150,40],[820,-640,38,210,38],[220,-480,32,120,32],[-220,-620,36,130,36],[0,-520,40,90,40]];
      const tm=new T.MeshStandardMaterial({color:0xaeb9c1,roughness:.3,metalness:.3}); tm.color.convertSRGBToLinear(); inst(boxG(1,1,1),tm,tw.map(([x,z,w,h,d])=>[x,0,z,0,w,h,d]),false,K.life);
      const cty=[]; for(let i=0;i<420;i++){ const x=-1400+E.r()*2800, z=-1400+E.r()*1100; if(z>-260&&x>-700&&x<200) continue; cty.push([x,0,z,0,24+E.r()*22,12+E.r()*60,24+E.r()*22]); }
      const cm=new T.MeshStandardMaterial({color:0xffffff,roughness:.8}); const im=inst(boxG(1,1,1),cm,cty,false,K.life); const c=new T.Color(); const pal=[0xc9c4ba,0xa7aaa8,0xd5d0c5,0x8e9497,0xbab3a6]; cty.forEach((_,i)=>{ c.setHex(pal[i%pal.length]).convertSRGBToLinear(); im.setColorAt(i,c); }); im.instanceColor.needsUpdate=true;
      // 동쪽 문화지구: 낮은 건물(고궁박물관·시취센터 등 덩어리 — 위치 추정)·가로수
      { const ea=[[150,-10,70,30,50],[250,30,60,24,60],[200,-160,80,40,60],[330,-120,50,20,40],[120,-260,60,30,40]]; inst(boxG(1,1,1),K.col(0xc9bba3,{roughness:.85}),ea.map(([x,z,w,h,d])=>[x,0,z,0,w,h,d]),false,K.life);
        const et=[]; for(let i=0;i<120;i++){ const x=70+E.r()*330, z=-300+E.r()*380; if(ea.some(([bx_,bz,w,h,d])=>Math.abs(x-bx_)<w/2+4&&Math.abs(z-bz)<d/2+4)) continue; et.push([x,0,z,6+E.r()*4,0,E.r(),1]); } E.forest(et,{});
        K.life.add((()=>{ const m=new T.Mesh(new T.PlaneGeometry(340,380),K.col(0x7f9a55,{roughness:1})); m.rotation.x=-Math.PI/2; m.position.set(235,.03,-110); return m; })()); }
      // 항구 건너 홍콩섬 스카이라인(IFC 412 m 포함) + 산(빅토리아 피크)
      const hk=[[-300,1700,60,412,60],[0,1750,50,346,50],[200,1720,50,300,50],[-600,1760,46,260,46],[450,1780,46,240,46],[-150,1800,40,220,40],[700,1820,40,200,40],[-850,1800,40,180,40]]; for(let i=0;i<70;i++) hk.push([-1500+E.r()*3000,0,1680+E.r()*160,0,30+E.r()*25,40+E.r()*140,30+E.r()*25]);
      inst(boxG(1,1,1),tm,hk.map(a=>a.length===5?[a[0],0,a[1],0,a[2],a[3],a[4]]:a),false,K.life);
      E.terrain(0,0,0,0,E.axis(2600,60,1.5,0),[1900,2100,2300,2600,2900,3300],(x,z)=>E.peaks(x,z,[[-200,2500,1600,600,520,1.4],[1100,2450,900,500,380,1.4]])-1,(x,z,h,ny)=>E.mcol(x,z,h,ny,{far:600,farW:1500,cx:0,cz:0}));
    }
    // ---------- 1: 1층 로비 · 들린 기단 아래 ----------
    K.layer(0);
    K.b(0,-.02,0,PW+30,.1,PD+20,CON);
    // 로비 유리 몸(기단 안쪽으로 물림)
    K.b(-6,0,-6,PW-24,PY-.2,PD-36,K.col(0x8a9ea6,{roughness:.15,metalness:.2,emissive:0x2a261c,emissiveIntensity:.5}));
    // 큰 계단(동쪽 '극장 계단' — 옥상 정원으로) — 추정 위치
    { const st=[]; const n=22; for(let k=0;k<n;k++) st.push(bx(PW/2-6,k*(TOPY/n),-PD/2+28+k*2.4,12,TOPY/n,2.4)); merge(st,CON); }
    // 기둥·코어(기단을 받치는 굵은 코어 몇 개)
    inst(boxG(1,1,1),SOF,[[-40,0,-30,0,8,PY,8],[30,0,-30,0,8,PY,8],[-40,0,25,0,8,PY,8],[30,0,25,0,8,PY,8]],true);
    // 파운드 스페이스: 로비 바닥 구멍(어두운 구덩이) — 추정 위치
    { K.b(-8,-.01,-8,34,.04,12,K.col(0x15181a,{roughness:1})); const rl=[]; for(const [x,z,w,d] of [[-8,-14.2,34.4,.12],[-8,-1.8,34.4,.12],[-25.1,-8,.12,12.4],[9.1,-8,.12,12.4]]) rl.push(bx(x,0,z,w,1.05,d)); merge(rl,GLL); }
    // ---------- 2: 기단(포디움) ----------
    K.layer(1);
    { const g=new T.BoxGeometry(PW,PH,PD); g.translate(0,PY+PH/2,0); const uv=g.attributes.uv; const D=[[PD,PH],[PD,PH],[PW,PD],[PW,PD],[PW,PH],[PW,PH]]; for(let f=0;f<6;f++) for(let i=0;i<4;i++){ const k=f*4+i; uv.setXY(k,uv.getX(k)*D[f][0]/4,uv.getY(k)*D[f][1]/4); } put(new T.Mesh(g,TL)); }
    // 기단 아랫면 어두운 처마(조명 띠)
    K.b(0,PY-.15,0,PW-.4,.16,PD-.4,SOF);
    const ln=[]; for(let z=-PD/2+6;z<PD/2-4;z+=8) ln.push(bx(0,PY-.2,z,PW-6,.06,.5)); merge(ln,K.col(0xf3ead6,{emissive:0xf3ead6,emissiveIntensity:.6}),false);
    // 기단 가로 띠창(전시층 사이 가는 유리 줄)
    for(const s of [-1,1]){ K.b(0,PY+5.6,s*(PD/2+.05),PW-8,1.0,.2,GL); K.b(s*(PW/2+.05),PY+5.6,0,.2,1.0,PD-8,GL); }
    // 옥상 정원: 잔디·나무·난간
    K.b(0,TOPY,0,PW-1,.25,PD-1,K.col(0xb8b3a8,{roughness:.95}));
    for(const [x,z,w,d] of [[-26,-38,52,50],[28,-36,44,54],[-30,36,44,24],[30,40,40,18]]) K.b(x,TOPY+.2,z,w,.25,d,K.col(0x6f8b49,{roughness:1}));
    { const rt=[]; for(let i=0;i<46;i++){ const x=-50+E.r()*100, z=-60+E.r()*112; if(Math.abs(z-TZ)<10) continue; rt.push([x,TOPY+.3,z,4+E.r()*2.5,0,E.r(),1]); } E.forest(rt,{grp:K.cur,cast:true}); }
    { const rl=[]; for(const s of [-1,1]){ rl.push(bx(0,TOPY+.2,s*(PD/2-.3),PW-1,1.1,.08)); rl.push(bx(s*(PW/2-.3),TOPY+.2,0,.08,1.1,PD-1)); } merge(rl,GLL); }
    // ---------- 3: 타워(판) ----------
    K.layer(2);
    { // 몸: 옆·뒤 = 녹색 세로 타일, 앞(항구) = LED 띠
      const mats=[tq(TL,TT/4,TH/4),tq(TL,TT/4,TH/4),K.col(0x2a332e),K.col(0x2a332e),tq(LED,PW/12,TH/6),tq(TL,PW/4,TH/4)];
      const g=new T.BoxGeometry(PW,TH,TT); g.translate(0,TOPY+TH/2,TZ); put(new T.Mesh(g,mats));
      // 타워 아래 짧은 틈(유리 로비층)
      K.b(0,TOPY,TZ,PW-.6,.01,TT-.6,GL);
      // 꼭대기 설비층(조금 들어간 짙은 판)·파라펫
      K.b(0,TTOP,TZ,PW-4,1.6,TT-2,K.col(0x3f4c44,{roughness:.7}));
      // 측면 끝 세로 홈(얕은 그림자 줄)
      for(const s of [-1,1]) K.b(s*(PW/2+.06),TOPY,TZ,.12,TH,TT*.3,K.col(0x34403a,{roughness:.8}));
      // 뒷면(북쪽) 가로 띠창 몇 줄
      for(let k=0;k<6;k++) K.b(0,TOPY+8+k*10,TZ-TT/2-.08,PW-10,1.2,.16,GL);
    }
    // ---------- 사람(로비·산책로) ----------
    { const pp=[]; for(let i=0;i<60;i++) pp.push([-60+E.r()*120,.07,72+E.r()*18,E.r()*6]); for(let i=0;i<30;i++) pp.push([-50+E.r()*90,.05,40+E.r()*25,E.r()*6]); for(let i=0;i<20;i++) pp.push([-50+E.r()*100,TOPY+.45,-60+E.r()*55,E.r()*6]);
      inst(E.mergeG([bx(0,0,0,.42,1.1,.3),bx(0,1.1,0,.5,.55,.32),bx(0,1.65,0,.22,.24,.22)]),K.col(0x3d4a6a,{roughness:.9}),pp); }
    tidy(1);
  }},
 taichung:{dims:"2016년 9월 개관 · 이토 도요 설계(현지 다주 건축, 구조 아럽·에버그린) · 2005 설계공모 당선, 약 11년 공사 · 연면적 약 51,000 ㎡(551,000 sq ft, 아럽 자료 36,000 ㎡) · 지상 6층 + 지하 · 대극장 약 2,000석 · 중극장 800석 · 블랙박스 200석 · 곡면 관 58개('캐티노이드') · 곡면 벽 두께 약 45 cm · 로비 층고 약 17 m",desc:"타이중 국립가극원은 대만 타이중 서둔구의 넓은 가로수 길 끝에 선 공연장이에요. 일본 건축가 이토 도요가 설계해 2016년에 문을 열었습니다. 바깥은 반듯한 흰 상자처럼 보이지만, 안은 '캐티노이드'라 부르는 곡면 관 58개가 위아래·옆으로 이어져 동굴처럼 흐르는 공간이에요. 이토 도요는 이 건물을 '소리의 동굴'이라고 불렀어요. 네 면의 벽은 그 동굴을 칼로 자른 단면이라, 잘린 관 자리가 둥근 유리 창이 되어 모래시계처럼 휜 흰 벽 사이에 드러납니다. 2,000석 대극장, 800석 중극장, 200석 블랙박스가 들어 있고, 지붕은 관 끝이 솟아오른 옥상 정원이에요.",feats:["곡면 관 58개가 이어진 '소리의 동굴' — 바닥·벽·천장이 하나로 흐름","동굴을 자른 단면 같은 네 정면 — 둥근 유리 창과 모래시계 모양 흰 벽","철망 거푸집에 콘크리트를 채워 만든 두께 약 45 cm 곡면 벽","관 끝이 솟아 나온 옥상 정원","앞 광장의 얕은 물과 건물 안으로 이어지는 물길"],see:["앞 광장 물가에서 본 흰 상자 정면과 둥근 유리 창","2층 로비 안에서 올려다보는 곡면 동굴 천장","옥상 정원에서 걸어 보는 솟아오른 관 사이 길"],plan:{"w":150,"d":110,"walls":[[-55,-29,110,58]],"circles":[[-20,0,16],[25,-2,12],[0,-15,8]],"notes":[[-20,0,"대극장 2,000석"],[25,-2,"중극장 800석"],[0,40,"광장 · 물"],[0,-45,"뒤 회차로"]],"grid":10},sec:{"h":33,"d":58,"blob":1},eye:{az:1.34,el:.08,dist:1.0,cy:14,cx:0,cz:0},thumb:{c:[0,4],y:15,r:128,az:1.1,el:.2},build(K){
    // 출처: Architectural Record 「National Taichung Theater」(2016-12-01 — 다주 건축·아럽·에버그린·리밍 건설, 551,000 sq ft, 약 11년 1억 3,500만 달러, 대극장 2,000석·중극장 800석·블랙박스 200석(지하, 야외 원형극장으로 열림), '캐티노이드' 58개·제어점 423개, 아사히 빌딩월 트러스 벽·철망 거푸집, 벽 두께 18 in, 네 정면은 '단면'이며 모래시계 모양 유리·둥근 유리 원판, 로비 높이 56 ft, 5층 갤러리·식당, 옥상 정원에 관이 솟음, 광장의 연못 같은 분수·건물로 이어지는 물길, 뒤 회차로) · 아럽 「The National Taichung Theater」(6층, 36,000 ㎡, 2,009석·800석·200석, 2016.9 개관) · 대만 문화부 「Did You Know That…?」('소리의 동굴', 철망 세 겹 강철 틀 곡면 벽)
    // 추정: 건물 바깥 크기(약 110 × 58 m, 높이 약 33 m), 층 띠 높이, 정면 구멍 위치·크기(사진 기억으로 엇갈린 '떠오르는 격자'를 흉내), 옥상 관 끝 개수·크기·배치, 광장 물·잔디·나무 배치, 주변 고층 주거(제7 재개발 구역) 배치·높이
    // 좌표: +z = 앞 광장(가로수 길 쪽), -z = 뒤 회차로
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
    const W=110, D=58, H=33, LV=[[0,11],[11,22],[22,32.2]];
    const WHT=K.col(0xf1efea,{roughness:.82}), WH2=K.col(0xe4e1da,{roughness:.9}), GLS=K.col(0x7d8f98,{roughness:.18,metalness:.15,emissive:0x2a2a22,emissiveIntensity:.35}), INN=K.col(0xd9d4ca,{roughness:.9});
    // 한 면: 흰 판(구멍 = 잘린 관) — 구멍은 위아래가 둥근 '배럴' 모양, 사이 흰 벽은 모래시계
    const facade=(L,seed,ox,oz,ry)=>{ let sd=seed; const r=()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; };
      const sh=new T.Shape(); sh.moveTo(0,0); sh.lineTo(L,0); sh.lineTo(L,H); sh.lineTo(0,H); sh.lineTo(0,0);
      const holes=[];
      const HL=[];
      LV.forEach(([y0,y1],li)=>{ let x=.7+r()*2.5; const step=()=>11+r()*8; while(x<L-6){ const w=Math.min(step(),L-.8-x); if(w<5) break; const tall=(li===0&&r()<.3); const x0=x+.3, x1=x+w-.3;
          if(li===1&&HL.some(h=>h.tall&&h.x1>x0-.4&&h.x0<x1+.4)){ x+=w; continue; }
          const yy0=li===0?.35:y0+.3, yy1=(tall?LV[1][1]:y1)-.3; const ym=(yy0+yy1)/2, hh=(yy1-yy0)/2, xc=x+w/2, hw=w/2-.45-r()*.3;
          const eT=1.8+r()*1.6, eB=li===0?8:1.8+r()*3.5, pin=.08+r()*.16;
          const half=t=>{ const e=t>0?eT:eB; return Math.pow(Math.max(0,1-Math.pow(Math.abs(t),e)),.55)*(1-pin*(1-t*t)); };
          const P=new T.Path(); const n=30; for(let k=0;k<=n;k++){ const t=-1+2*k/n; const xx=xc-hw*half(t); k?P.lineTo(xx,ym+hh*t):P.moveTo(xx,ym+hh*t); } for(let k=n;k>=0;k--){ const t=-1+2*k/n; P.lineTo(xc+hw*half(t),ym+hh*t); }
          HL.push({P,y0:yy0,y1:yy1,xc,x0,x1,tall});
          x+=w; } });
      const keep=HL; keep.forEach(h=>sh.holes.push(h.P));
      // 둥근 유리 원판(작은 동그라미 창)
      for(let i=0;i<Math.round(L/14);i++){ const cx=3+r()*(L-6), cy=4+r()*(H-8); const ok=!keep.some(h=>cx>h.x0-1.6&&cx<h.x1+1.6&&cy>h.y0-1.6&&cy<h.y1+1.6); if(!ok) continue; const P=new T.Path(); P.absarc(cx,cy,.6+r()*.5,0,Math.PI*2,true); sh.holes.push(P); }
      const g=new T.ExtrudeGeometry(sh,{depth:.9,bevelEnabled:false,curveSegments:10}); g.translate(-L/2,0,-.9);
      const m=new T.Mesh(g,WHT); m.rotation.y=ry; m.position.set(ox,0,oz); put(m);
      // 구멍 안쪽: 오목한 흰 관 벽(깊이감) + 뒤 유리
      const gl=new T.Mesh(new T.PlaneGeometry(L-1,H-1),GLS); gl.position.set(0,H/2,-2.6); const grp=new T.Group(); grp.add(gl); grp.rotation.y=ry; grp.position.set(ox,0,oz); K.cur.add(grp);
      // 관 벽 띠: 구멍마다 안쪽으로 휜 흰 링(얕은 원통 조각)
      keep.forEach(h=>{ const hh=(h.y1-h.y0)/2; const lg=new T.CylinderGeometry(1,1,1,24,1,true); lg.scale(1,1,1); const mm=new T.Mesh(lg,INN); mm.scale.set(Math.max(2,(h.tall?6:4.5)),1.6,hh*.98); mm.rotation.x=Math.PI/2; mm.position.set(h.xc-L/2,(h.y0+h.y1)/2,-1.7); grp.add(mm); });
      return keep; };
    K.layer(0); E.own();
    // ---------- 0: 땅·광장·물·나무·주변 고층 ----------
    { E.terrain(0,0,0,0,E.axis(2600,100,4,0),E.axis(2600,100,4,0),(x,z)=>0,(x,z)=>{ const n=E.vn(x*.02,z*.02); if(Math.abs(x)<75&&z>-45&&z<110) return [.75,.73,.69]; return n<.45?[.42+.04*n,.52+.04*n,.3]:[.62,.61,.58]; });
      // 앞 광장 포장(밝은 돌)·물(얕은 연못)·물길
      K.b(0,0,62,140,.06,70,K.col(0xd8d3c8,{roughness:.95}));
      K.b(-8,.06,62,52,.08,22,K.col(0x8fa2a6,{roughness:.9}));
      { const w=new T.Mesh(new T.PlaneGeometry(50,20),E.WATER); w.rotation.x=-Math.PI/2; w.position.set(-8,.2,62); K.cur.add(w); }
      K.b(-8,.06,40,3,.08,22,K.col(0x8fa2a6,{roughness:.9})); { const w=new T.Mesh(new T.PlaneGeometry(2.4,22),E.WATER); w.rotation.x=-Math.PI/2; w.position.set(-8,.2,40); K.cur.add(w); }
      // 잔디 둔덕·나무(광장 양옆·가로수 길)
      for(const [x,z,w,d] of [[-60,60,30,60],[60,60,30,60],[-75,0,20,70],[75,0,20,70]]) K.b(x,.03,z,w,.08,d,K.col(0x6e8d4a,{roughness:1}));
      const tr=[]; for(let z=100;z<520;z+=11){ for(const x of [-34,-22,22,34]) tr.push([x+(E.r()-.5)*2,0,z,9+E.r()*3,0,E.r(),1.1]); }
      for(let i=0;i<90;i++){ const x=(E.r()<.5?-1:1)*(62+E.r()*30), z=-40+E.r()*140; tr.push([x,0,z,7+E.r()*4,0,E.r(),1]); }
      E.forest(tr,{cast:true});
      // 뒤 회차로(둥근 길)
      { const g=new T.RingGeometry(18,26,40); g.rotateX(-Math.PI/2); const m=new T.Mesh(g,K.col(0x3a3b3d,{roughness:.95})); m.position.set(0,.04,-62); K.life.add(m); }
      // 도로(앞 가로수 길·옆 큰길)
      { const AS=K.col(0x38393c,{roughness:.95}); merge([bx(0,0,300,20,.05,420),bx(0,0,-95,900,.05,22),bx(-120,0,0,22,.05,900),bx(120,0,0,22,.05,900)],AS,false,K.life); }
      // 주변 고층 주거(제7 재개발 구역) — 추정
      const tw=[]; for(let i=0;i<120;i++){ const a=E.r()*6.28, rr=220+E.r()*900; const x=Math.cos(a)*rr, z=Math.sin(a)*rr; if(z>60&&Math.abs(x)<120) continue; if(Math.abs(Math.atan2(z,x)-1.25)<.35&&rr<600) continue; const big=E.r()<.4; tw.push([x,0,z,E.r()*1.5,big?28:40+E.r()*20,big?80+E.r()*100:12+E.r()*30,big?28:30+E.r()*20]); }
      const tm=new T.MeshStandardMaterial({color:0xffffff,roughness:.6,metalness:.1}); const im=inst(boxG(1,1,1),tm,tw,false,K.life); const c=new T.Color(); const pal=[0xc8ccd0,0xd9d4c8,0xa9b2b8,0xe3dfd6,0x9aa3a8]; tw.forEach((_,i)=>{ c.setHex(pal[i%pal.length]).convertSRGBToLinear(); im.setColorAt(i,c); }); im.instanceColor.needsUpdate=true;
    }
    // ---------- 1: 몸(바닥판·속) ----------
    K.layer(0);
    K.b(0,-.02,0,W+8,.12,D+8,K.col(0xc9c4ba,{roughness:.95}));
    // 속 덩어리(유리 뒤 어둡지 않게 흰 속살)
    K.b(0,.1,0,W-6,H-1.2,D-6,K.col(0xe8e4dc,{roughness:.95}));
    // 층 바닥판 가장자리(유리 뒤로 보이는 슬래브 띠)
    for(const y of [11,22]) K.b(0,y-.4,0,W-2.4,.4,D-2.4,WH2);
    // ---------- 2: 네 정면(단면) ----------
    K.layer(1);
    facade(W,7,0,D/2,0); facade(W,11,0,-D/2,Math.PI); facade(D,23,W/2,0,Math.PI/2); facade(D,31,-W/2,0,-Math.PI/2);
    // 지붕판·가장자리
    K.b(0,H-.01,0,W,.5,D,WHT);
    // ---------- 3: 옥상 정원 · 솟은 관 끝 ----------
    K.layer(2);
    K.b(-20,H+.48,-6,44,.2,30,K.col(0x6f8b49,{roughness:1})); K.b(30,H+.48,8,30,.2,22,K.col(0x7a9450,{roughness:1}));
    { const tub=[[-38,-14,7,4.5],[-12,8,6,3.5],[8,-16,8,5.5],[28,-6,5,3.2],[44,14,6,4],[-30,16,5,3],[16,16,4.5,2.8]];
      for(const [x,z,r0,h] of tub){ const pts=[]; for(let k=0;k<=12;k++){ const t=k/12; const rr=r0*(.55+.45*Math.cosh(1.6*(t-1))/Math.cosh(1.6)); pts.push(new T.Vector2(rr,t*h)); } pts.push(new T.Vector2(r0*.55*.98,h)); const g=new T.LatheGeometry(pts,28); g.translate(x,H+.5,z); put(new T.Mesh(g,WHT)); const top=new T.CircleGeometry(r0*.55,24); top.rotateX(-Math.PI/2); top.translate(x,H+.5+h-.05,z); put(new T.Mesh(top,GLS)); }
      const rt=[]; for(let i=0;i<40;i++){ const x=-50+E.r()*100, z=-24+E.r()*48; if(tub.some(t=>Math.hypot(t[0]-x,t[1]-z)<t[2]+2)) continue; rt.push([x,H+.6,z,3+E.r()*2,0,E.r(),1]); } E.forest(rt,{grp:K.cur,cast:true});
      const rl=[]; for(const s of [-1,1]){ rl.push(bx(0,H+.5,s*(D/2-.2),W-.4,1.1,.06)); rl.push(bx(s*(W/2-.2),H+.5,0,.06,1.1,D-.4)); } merge(rl,K.col(0x9aa8ae,{roughness:.2,metalness:.4})); }
    // 사람
    { const pp=[]; for(let i=0;i<70;i++) pp.push([-60+E.r()*120,.07,32+E.r()*55,E.r()*6]); inst(E.mergeG([bx(0,0,0,.42,1.1,.3),bx(0,1.1,0,.5,.55,.32),bx(0,1.65,0,.22,.24,.22)]),K.col(0x3d4a6a,{roughness:.9}),pp); }
    tidy(1);
  }},
 nikko:{dims:"1617년 도쿠가와 히데타다가 '도쇼샤'로 창건 · 1636년 이에미쓰의 '간에이 대조영'으로 지금 사당 무리 · 국보 8동·중요문화재 34동 포함 55동 · 요메이몬 기둥 사이 약 7 m · 깊이 약 4 m · 높이 약 11 m · 조각 508점 · 가라몬 조각 611점 · 돌 도리이 높이 약 9 m(1618) · 오층탑 1818 재건 · 사카시타몬에서 오쿠미야까지 돌계단 207단 · 1999 세계유산 '닛코의 사찰과 신사'",desc:"닛코 도쇼구는 에도 막부를 연 도쿠가와 이에야스를 신으로 모신 신사예요. 1617년 처음 세워졌고, 지금의 화려한 건물들은 손자 이에미쓰가 1636년에 크게 다시 지은 것입니다. 삼나무 숲 비탈을 따라 돌 도리이와 오층탑, 붉은 오모테몬, 세 개의 창고와 원숭이 조각으로 유명한 신마구간이 이어지고, 계단을 올라가면 흰 기둥에 금박과 채색 조각 508점을 두른 요메이몬이 나타나요. 하루 종일 봐도 질리지 않는다고 '해 저무는 문'이라고도 불려요. 그 안쪽 흰 가라몬과 투각 담 너머에 검은 옻칠과 금장식의 본전·배전이 '곤겐즈쿠리'로 이어져 있습니다. 1999년 '닛코의 사찰과 신사'로 세계유산이 되었어요.",feats:["요메이몬 — 흰 기둥·금박·채색 조각 508점, 사방에 둥근 가라하후를 단 2층 누문","가라몬 — 흰 몸에 조각 611점, 앞뒤 가라하후, 둘레를 두른 투각 담(스키베이)","배전·이시노마·본전을 한 지붕 아래 잇는 곤겐즈쿠리, 검은 옻칠과 금장식","주홍빛 오층탑(1818 재건)과 화강암 돌 도리이(1618)","삼나무 숲 비탈을 따라 높아지는 돌 석축과 계단 — 오쿠미야까지 207단"],see:["돌 도리이 아래에서 올려다본 오층탑과 오모테몬","계단 아래에서 올려다본 요메이몬과 좌우로 뻗은 채색 회랑","신마구간 처마 밑의 세 원숭이 조각과 회랑 위 잠자는 고양이"],plan:{"w":140,"d":200,"walls":[[-3.5,-27,7,4],[-2,-50,4,3],[-9,-72,18,9],[-6,-88,12,12],[-4,43,8,5],[18,10,20,7],[-30,5,12,5],[-52,-36,22,18]],"notes":[[0,72,"돌 도리이"],[-30,78,"오층탑"],[0,48,"오모테몬"],[28,8,"산진코"],[-30,0,"신마구간"],[0,-22,"요메이몬"],[0,-46,"가라몬"],[0,-76,"배전·본전"],[-52,-27,"혼지도"]],"grid":10},sec:{"h":36,"d":180,"steps":4},eye:{az:1.5,el:.13,dist:.3,cy:9,cx:0,cz:-22},thumb:{c:[0,-14],y:9,r:104,az:1.4,el:.28},build(K){
    // 출처: 일본 정부 홍보지 Highlighting Japan 2022.10 「The Glittering Beauty of the Yomeimon Gate」(요메이몬 기둥 사이 약 7 m·깊이 4 m·높이 11 m, 조각 508점, 금박 약 24만 장, 2017 4년 수리 완료) · 일본 관광청 다언어 해설 「Yōmeimon Gate」(조각 500점 넘음, '히구라시몬', 기둥 12개 중 하나 문양 거꾸로, 사방 가라하후) · 루루부 「日光東照宮のみどころ」(1617 창건·1636 간에이 대조영, 국보 8동·중문 34동 등 55동, 오층탑 1818 재건·1~4층 평행 서까래·5층만 부채 서까래, 가라몬 조각 611점, 돌 도리이 높이 9 m, 신마구간만 칠하지 않은 나무, 혼지도가 가장 큰 건물, 오쿠미야 계단 207단, 도리이·요메이몬·본사·오쿠미야·북극성이 한 줄) · tabi-mag 「日光東照宮・石鳥居」(돌 도리이 높이 9.2 m·기둥 사이 6.7 m, 1618)
    // 추정: 오층탑 높이 약 36 m(널리 쓰이는 값 — 이번에 1차 출처로 확인 못 함), 건물 사이 거리·단 높이(실제 배치를 약 0.8배로 압축), 오모테몬·산진코·신마구간·혼지도·배전·본전·가라몬 크기와 칸 수, 회랑·투각 담 길이, 지붕 높이·내밀기, 석축 높이, 삼나무 높이(30~45 m)·밀도, 오쿠미야는 생략
    // 좌표: +z = 남쪽 참배길(돌 도리이), -z = 북쪽 본전·산, 땅이 북쪽으로 단단이 높아짐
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
    // ---- 일본 전통 공용(s2): 재질·질감(기와·히와다·고케라·가야·연자창·쇼지·판문) · 기둥 · 두공 · 서까래 · 난간 · 탑 층 · 상륜 · 석등 ----
    const J=(()=>{ const c=K.col; const J={VER:c(0xc4472b,{roughness:.66}), VERD:c(0xa0543a,{roughness:.86}), WH:c(0xf0ebdf,{roughness:.96}), WD:c(0x57432f,{roughness:.86}), WDL:c(0x9a7c5a,{roughness:.86}), WDG:c(0x6f6458,{roughness:.92}), ST:c(0xb3ada1,{roughness:.95}), ST2:c(0x8f897e,{roughness:.95}), DK:c(0x1d1a17,{roughness:.8}), GD:c(0xd8b04a,{metalness:.6,roughness:.35,emissive:0x3a2a08,emissiveIntensity:.3}), BRZ:c(0x56675a,{metalness:.45,roughness:.5}), RU:c(0x3c3027,{roughness:.9}), RD:c(0x34363a,{roughness:.75}), YEL:c(0xd9b84a,{roughness:.6}), WD2:c(0x3a2c22,{roughness:.85})};
      const tm=(key,draw,base,o)=>{ const t=E.tex(key,256,draw); const m=new T.MeshStandardMaterial(Object.assign({map:t,roughness:.88},o||{})); if(!t) m.color.setHex(base); m.color.convertSRGBToLinear(); return m; };
      // 본가와라 기와: 수키와 줄(2 m에 8줄, 경사 방향) + 암키와 단 — 지붕면 uv 기준
      J.KAW=tm('j_kaw',(g,N,rr)=>{ g.fillStyle='#4f5257'; g.fillRect(0,0,N,N); const n=8, w=N/n; for(let i=0;i<n;i++){ const x=i*w; const gr=g.createLinearGradient(x,0,x+w*.46,0); gr.addColorStop(0,'#33363a'); gr.addColorStop(.45,'#8b9097'); gr.addColorStop(1,'#3a3d41'); g.fillStyle=gr; g.fillRect(x,0,w*.46,N); g.fillStyle='rgba(0,0,0,.35)'; g.fillRect(x+w*.46,0,2,N); } for(let y=0;y<N;y+=N/7){ g.fillStyle='rgba(0,0,0,.28)'; g.fillRect(0,y,N,2); g.fillStyle='rgba(255,255,255,.08)'; g.fillRect(0,y+2,N,2); } for(let i=0;i<1500;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.05)':'rgba(0,0,0,.08)'; g.fillRect(rr()*N,rr()*N,2,2); } },0x5a5d62,{roughness:.62,metalness:.05});
      // 히와다부키(노송나무 껍질): 가는 단 줄이 촘촘한 갈색 면
      J.HIW=tm('j_hiw',(g,N,rr)=>{ g.fillStyle='#4e3427'; g.fillRect(0,0,N,N); for(let y=0;y<N;y+=3){ g.fillStyle=rr()<.5?'rgba(40,22,12,.35)':'rgba(120,85,62,.16)'; g.fillRect(0,y,N,1.2); } for(let i=0;i<2500;i++){ g.fillStyle=rr()<.5?'rgba(120,80,55,.25)':'rgba(30,18,10,.2)'; g.fillRect(rr()*N,rr()*N,1+rr()*5,1); } },0x4e3427,{roughness:.95});
      J.HIW.color.setHex(0x9a8a82).convertSRGBToLinear();
      // 고케라부키(얇은 너와): 회갈색, 단 줄이 조금 굵음
      J.KOK=tm('j_kok',(g,N,rr)=>{ g.fillStyle='#6d6052'; g.fillRect(0,0,N,N); for(let y=0;y<N;y+=6){ g.fillStyle='rgba(30,24,18,.4)'; g.fillRect(0,y,N,1.5); let x=rr()*10; while(x<N){ g.fillStyle='rgba(20,16,12,.25)'; g.fillRect(x,y,1,6); x+=6+rr()*10; } } for(let i=0;i<1800;i++){ g.fillStyle=rr()<.5?'rgba(160,150,130,.18)':'rgba(30,25,20,.15)'; g.fillRect(rr()*N,rr()*N,2,1); } },0x6d6052,{roughness:.95});
      // 가야부키(억새 이엉): 경사 방향 짧은 결
      J.KAYA=tm('j_kaya',(g,N,rr)=>{ g.fillStyle='#8a7a5a'; g.fillRect(0,0,N,N); const cs=['#a39370','#77684b','#6a5c42','#b2a27e','#8f7f5f']; for(let i=0;i<4200;i++){ g.strokeStyle=cs[Math.floor(rr()*cs.length)]; g.lineWidth=1+rr(); const x=rr()*N, y=rr()*N; g.beginPath(); g.moveTo(x,y); g.lineTo(x+(rr()-.5)*2,y+6+rr()*10); g.stroke(); } },0x8a7a5a,{roughness:1});
      // 연자창(連子窓): 녹청 살대 · 단(丹) 틀
      J.REN=tm('j_ren',(g,N)=>{ g.fillStyle='#16130f'; g.fillRect(0,0,N,N); g.fillStyle='#4d8a6c'; for(let x=6;x<N;x+=16) g.fillRect(x,0,7,N); g.fillStyle='rgba(255,255,255,.12)'; for(let x=6;x<N;x+=16) g.fillRect(x,0,2,N); },0x2f4a3c);
      // 쇼지(장지): 흰 창호지 + 가는 살
      J.SHO=tm('j_sho',(g,N)=>{ g.fillStyle='#efe9da'; g.fillRect(0,0,N,N); g.fillStyle='#7d664c'; for(let x=0;x<N;x+=32) g.fillRect(x,0,3,N); for(let y=0;y<N;y+=26) g.fillRect(0,y,N,3); g.fillStyle='#5b4632'; for(let x=0;x<N;x+=128) g.fillRect(x,0,8,N); g.fillRect(0,N-20,N,20); },0xe7e0cf);
      // 판문: 세로 널 + 청동 못머리 줄
      J.ITA=tm('j_ita',(g,N,rr)=>{ g.fillStyle='#5a4130'; g.fillRect(0,0,N,N); for(let x=0;x<N;x+=N/8){ g.fillStyle='rgba(0,0,0,.35)'; g.fillRect(x,0,2,N); g.fillStyle='rgba(255,220,180,.06)'; g.fillRect(x+3,0,N/8-6,N); } g.fillStyle='#b99a5a'; for(const y of [N*.12,N*.5,N*.88]) for(let x=N/16;x<N;x+=N/8){ g.beginPath(); g.arc(x,y,3,0,7); g.fill(); } },0x5a4130);
      // 흰 자갈(백석)
      J.GRV=E.tmat(E.tex('j_grv',256,(g,N,rr)=>{ g.fillStyle='#dcd8cf'; g.fillRect(0,0,N,N); const cs=['#f1eee8','#c9c4b9','#e6e2da','#b8b2a6','#fbfaf6']; for(let i=0;i<5200;i++){ g.fillStyle=cs[Math.floor(rr()*cs.length)]; g.beginPath(); g.arc(rr()*N,rr()*N,.8+rr()*1.8,0,7); g.fill(); } }),0xdcd8cf);
      J.COL=(r,h,ent)=>{ if(!ent) return cylG(r,h,10,r*.96); const pts=[]; for(let k=0;k<=10;k++){ const t=k/10; const d=t<.35?1-.06*Math.pow((.35-t)/.35,2):1-.24*Math.pow((t-.35)/.65,2); pts.push(new T.Vector2(r*d,t*h)); } return new T.LatheGeometry(pts,10); };
      // 기둥: XC×ZC 격자 둘레(all이면 전부)
      J.cols=(XC,ZC,y,h,r,mat,all,ent,ox,oz)=>{ const L=[]; XC.forEach((x,i)=>ZC.forEach((z,j)=>{ if(all||i===0||i===XC.length-1||j===0||j===ZC.length-1) L.push([x+(ox||0),y,z+(oz||0)]); })); inst(J.COL(r,h,ent),mat,L); return L; };
      // 두리 도리(테두리 보)
      J.ring=(cx,cz,W,D,y,h,t,mat)=>{ K.b(cx,y,cz+D/2,W+t,h,t,mat); K.b(cx,y,cz-D/2,W+t,h,t,mat); K.b(cx+W/2,y,cz,t,h,D,mat); K.b(cx-W/2,y,cz,t,h,D,mat); };
      // 두공: 둘레 기둥 위 바깥으로 내민 3단 공포(+ 칸 사이 간포)
      J.brk=(XC,ZC,y,s,mat,mid,cx,cz,mat2)=>{ cx=cx||0; cz=cz||0; const X0=XC[0],X1=XC[XC.length-1],Z0=ZC[0],Z1=ZC[ZC.length-1]; const R=[]; XC.forEach(x=>{ R.push([x,Z1,0,0],[x,Z0,Math.PI,0]); }); ZC.slice(1,-1).forEach(z=>{ R.push([X1,z,Math.PI/2,0],[X0,z,-Math.PI/2,0]); });
        if(mid){ for(let i=0;i<XC.length-1;i++){ const x=(XC[i]+XC[i+1])/2; R.push([x,Z1,0,1],[x,Z0,Math.PI,1]); } for(let j=0;j<ZC.length-1;j++){ const z=(ZC[j]+ZC[j+1])/2; R.push([X1,z,Math.PI/2,1],[X0,z,-Math.PI/2,1]); } }
        for(const sx of [-1,1]) for(const sz of [-1,1]) R.push([sx>0?X1:X0,sz>0?Z1:Z0,Math.atan2(sx,sz),2]);
        const a=[],b=[],c2=[],d=[]; R.forEach(([x,z,ry,k])=>{ x+=cx; z+=cz; const nx=Math.sin(ry), nz=Math.cos(ry), e=k===2?1.35:1; a.push([x,y,z,ry,s,s,s]); c2.push([x,y+.26*s,z,ry,s,s,s]); if(k===1) return; b.push([x+nx*.5*s*e,y+.26*s,z+nz*.5*s*e,ry,s,s,s*e]); d.push([x+nx*1.0*s*e,y+.5*s,z+nz*1.0*s*e,ry,s,s,s*e]); });
        inst(boxG(.46,.26,.46),mat,a); inst(boxG(.28,.24,1.1),mat,b); inst(boxG(1.4,.22,.28),mat2||mat,c2); inst(boxG(.3,.26,1.3),mat,d); };
      // 서까래: 사각 처마 둘레(W×D 벽선)에서 처마 끝까지 평행 서까래(인스턴스)
      J.raft=(cx,cz,W,D,yw,ye,ov,sp,mat,sz)=>{ sz=sz||.13; const L=Math.hypot(ov,yw-ye), th=Math.atan2(yw-ye,ov); const g=new T.BoxGeometry(sz,sz,L); g.translate(0,0,L/2); g.rotateX(th); const it=[];
        for(const [len,ry,ox,oz] of [[W,0,0,D/2],[W,Math.PI,0,-D/2],[D,Math.PI/2,W/2,0],[D,-Math.PI/2,-W/2,0]]){ const n=Math.max(2,Math.round((len+ov*1.4)/sp)); for(let i=0;i<=n;i++){ const t=-len/2-ov*.7+(len+ov*1.4)*i/n; const lx=Math.cos(ry)*t, lz=-Math.sin(ry)*t; it.push([cx+ox+lx,yw,cz+oz+lz,ry]); } } inst(g,mat,it); };
      // 난간(고란): 기둥 인스턴스 + 두 줄 가로대
      J.rail=(cx,y,cz,w,d,h,mat,sp)=>{ sp=sp||.9; const P=[]; for(const [x0,z0,x1,z1] of [[-w/2,-d/2,w/2,-d/2],[w/2,-d/2,w/2,d/2],[w/2,d/2,-w/2,d/2],[-w/2,d/2,-w/2,-d/2]]){ const L=Math.hypot(x1-x0,z1-z0), n=Math.max(2,Math.round(L/sp)); for(let i=0;i<n;i++){ const t=i/n; P.push([cx+x0+(x1-x0)*t,y,cz+z0+(z1-z0)*t]); } } inst(boxG(.1,h,.1),mat,P); const gs=[]; for(const yy of [h-.08,h*.45]) gs.push(bx(cx,y+yy,cz+d/2,w+.1,.08,.09),bx(cx,y+yy,cz-d/2,w+.1,.08,.09),bx(cx+w/2,y+yy,cz,.09,.08,d+.1),bx(cx-w/2,y+yy,cz,.09,.08,d+.1)); merge(gs,mat); };
      // 탑 상륜: 노반·복발·앙화·구륜(9)·수연·용차·보주
      J.sorin=(x,y,z,h,mat)=>{ const s=h/9; const gs=[bx(x,y,z,1.5*s,.45*s,1.5*s)]; const hb=new T.SphereGeometry(.62*s,12,6,0,Math.PI*2,0,Math.PI/2); hb.translate(x,y+.45*s,z); gs.push(hb); const uk=cylG(.5*s,.35*s,12,.7*s); uk.translate(x,y+1.0*s,z); gs.push(uk); const sh=cylG(.09*s,h-1.2*s,8,.07*s); sh.translate(x,y+1.2*s,z); gs.push(sh);
        for(let i=0;i<9;i++){ const r=cylG(.42*s*(1-i*.025),.13*s,14,.42*s*(1-i*.025)); r.translate(x,y+1.55*s+i*.48*s,z); gs.push(r); } for(const ry of [0,Math.PI/2]){ const f=new T.BoxGeometry(1.0*s,1.1*s,.05); f.rotateY(ry); f.translate(x,y+6.4*s,z); gs.push(f); } const ry2=new T.SphereGeometry(.2*s,10,8); ry2.translate(x,y+7.7*s,z); gs.push(ry2); const hj=new T.SphereGeometry(.26*s,10,8); hj.translate(x,y+8.4*s,z); gs.push(hj); merge(gs,mat||J.BRZ); };
      // 석등(도로): 받침·간석·화대·화창·갓·보주(한 메시)
      J.toro=(x,y,z,s,mat,oct)=>{ const sg=oct?8:6; const gs=[]; const p=(g,yy)=>{ g.translate(0,yy,0); g.scale(s,s,s); g.translate(x,y,z); gs.push(g); }; p(cylG(.55,.25,sg,.5),0); p(cylG(.16,1.1,sg,.16),.25); p(cylG(.48,.2,sg,.32),1.35); p(cylG(.36,.6,sg,.36),1.55); p(cylG(.75,.3,sg,.12),2.15); p(new T.SphereGeometry(.13,8,6),2.55); merge(gs,mat||J.ST); };
      // 카메라 쐐기(기본·눈높이·정면 시점 방향, 모형 중심에서 R m 안) 비우기 — 앞나무가 건물을 가리지 않게
      J.clr=(x,z,cx,cz,R)=>{ const dx=x-cx, dz=z-cz; if(Math.hypot(dx,dz)>(R||360)) return true; const a=Math.atan2(dz,dx); return !(a>.38&&a<1.85); };
      return J; })();
    const VER=K.col(0xb5482f,{roughness:.66}), VERD=K.col(0x8e4a36,{roughness:.82}), OLD=K.col(0x7b4a37,{roughness:.88}), OLD2=K.col(0x5e3d2f,{roughness:.9});
    const KW=J.KAW, RU=J.RU, RD=J.RD, WH=J.WH;
    const RENB=J.REN.clone(); RENB.color.setHex(0xd8f0e2).convertSRGBToLinear();
    const story=(cx,cz,y,XC,ZC,h,o)=>{ o=o||{}; const W=XC[XC.length-1]-XC[0], D=ZC[ZC.length-1]-ZC[0], s=o.s||1, ov=o.ov||3; const CM=o.cm||VER, CM2=o.cm2||VERD, REN=o.ren||RENB;
      J.cols(XC,ZC,y,h,o.cr||.3,CM,0,o.ent!==false,cx,cz);
      const G={}; const P=(m,g)=>{ (G[m.uuid]=G[m.uuid]||{m,gs:[]}).gs.push(g); };
      const sides=[[o.f,XC,cz+ZC[ZC.length-1],0],[o.b,XC,cz+ZC[0],Math.PI],[o.r,ZC,cx+XC[XC.length-1],Math.PI/2],[o.l,ZC,cx+XC[0],-Math.PI/2]];
      sides.forEach(([tt,AX,pos,ry],si)=>{ if(!tt) return; for(let i=0;i<AX.length-1;i++){ const t=tt[i%tt.length]; if(t==='o') continue; const cc=(si<2?cx:cz)+(AX[i]+AX[i+1])/2, w=AX[i+1]-AX[i]-(o.cr||.3)*1.6; const at=(yy,hh,dd,off)=>{ const X=si<2?cc:pos+(si===2?off:-off), Z=si<2?pos+(si===0?off:-off):cc; return bx(X,yy,Z,w,hh,dd,ry); };
          P(WH,at(y,h-.45,.16,0)); if(t==='d') P(o.door||J.ITA,at(y+.15,h-.9,.08,.06)); if(t==='r') P(REN,at(y+h*.36,h*.4,.08,.06)); } });
      Object.values(G).forEach(({m,gs})=>merge(gs,m));
      J.ring(cx,cz,W,D,y+h-.5,.5,.36,CM); J.ring(cx,cz,W,D,y,.3,.34,CM);
      J.brk(XC,ZC,y+h,s,CM2,o.mid,cx,cz);
      const yw=y+h+.5*s, ye=yw+.25, thk=.36; J.raft(cx,cz,W,D,yw,ye-thk-.12,ov*.92,o.rsp||.42,CM2);
      const E0=W+2*ov, D0=D+2*ov, dt=o.dt||0; const yf=roofHF(cx,ye,cz,E0,D0,o.H,{dt,mat:KW,under:RU,thk,sori:o.sori===undefined?.7:o.sori,ridge:o.ridge,rmat:RD,rw:.7,rh:.55,gmat:CM2,nu:28,nv:12});
      const R=Math.max(0,E0-D0*(1-dt));
      if(o.hip!==false) for(const sx of [-1,1]) for(const sz of [-1,1]){ if(dt>0){ hipLine(yf,cx,cz,sx*(E0/2-.3),sz*(D0/2-.3),sx*R/2,sz*dt*D0/2,10,RD,.36); hipLine(yf,cx,cz,sx*R/2,0,sx*R/2,sz*dt*D0/2,4,RD,.34); } else hipLine(yf,cx,cz,sx*(E0/2-.3),sz*(D0/2-.3),sx*(o.hipEnd!==undefined?o.hipEnd:R/2),sz*(o.hipEnd!==undefined?o.hipEnd:0),12,RD,.38); }
      return {yf,ye,E0,D0,R,W,D}; };
    const mok=(cx,cz,y,W,D,h,ov,o)=>{ o=o||{}; const CM=o.cm||VER, nx=o.nx||3, nz=o.nz||3; const XC=[],ZC=[]; for(let k=0;k<=nx;k++) XC.push(-W/2+W*k/nx); for(let k=0;k<=nz;k++) ZC.push(-D/2+D*k/nz);
      J.cols(XC,ZC,y,h,.24,CM,0,0,cx,cz); const gw=[], gr=[], gd=[];
      for(const [L,n,fix,alongX,s] of [[W,nx,D/2,1,1],[W,nx,-D/2,1,-1],[D,nz,W/2,0,1],[D,nz,-W/2,0,-1]]) for(let i=0;i<n;i++){ const c=-L/2+L*(i+.5)/n, bw=L/n-.4; const X=alongX?cx+c:cx+fix, Z=alongX?cz+fix:cz+c; gw.push(bx(X,y,Z,alongX?bw:.14,h-.2,alongX?.14:bw)); const mid=Math.abs(i-(n-1)/2)<1.6;
        if(!mid) gr.push(bx(X+(alongX?0:s*.05),y+h*.32,Z+(alongX?s*.05:0),alongX?bw-.4:.08,h*.42,alongX?.08:bw-.4)); else gd.push(bx(X+(alongX?0:s*.06),y+.12,Z+(alongX?s*.06:0),alongX?bw-.3:.08,h-.6,alongX?.08:bw-.3)); }
      merge(gw,WH); merge(gr,RENB); merge(gd,J.ITA);
      J.ring(cx,cz,W,D,y+h-.35,.35,.28,CM);
      return roofHF(cx,y+h+.1,cz,W+2*ov,D+2*ov,o.H||1.3,{mat:KW,under:RU,thk:.24,sori:.25,ridge:false,nu:24,nv:8}); };
    const grid=(w,n)=>{ const L=[]; for(let k=0;k<=n;k++) L.push(-w/2+w*k/n); return L; };
    J.KAW.color.setHex(0x5f6462).convertSRGBToLinear();
    const BLK=K.col(0x1b1a19,{roughness:.45,metalness:.1}), GOLD=J.GD, WHG=K.col(0xf4f1ea,{roughness:.7});
    // 채색 조각 띠(금 바탕에 빨강·초록·파랑 조각 조각) — 두공·난간·회랑 판에
    const CARV=E.tmat(E.tex('nk_carv',256,(g,N,rr)=>{ g.fillStyle='#b8902f'; g.fillRect(0,0,N,N); const cs=['#c23b2a','#2f7a5a','#2e5a9a','#e8e2d0','#d9b44a','#1a1a1a','#e07a3a']; for(let i=0;i<420;i++){ g.fillStyle=cs[Math.floor(rr()*cs.length)]; const x=rr()*N, y=rr()*N, s=4+rr()*14; g.beginPath(); g.ellipse(x,y,s,s*(.4+rr()*.6),rr()*3,0,7); g.fill(); } for(let y=0;y<N;y+=32){ g.fillStyle='#7a5a1a'; g.fillRect(0,y,N,3); } }),0xb8902f,{roughness:.5,metalness:.25});
    const KAIR=E.tmat(E.tex('nk_kairo',256,(g,N,rr)=>{ g.fillStyle='#b5482f'; g.fillRect(0,0,N,N); const cs=['#2f7a5a','#2e5a9a','#e8e2d0','#d9b44a','#c23b2a','#7fb07a']; for(let x=8;x<N;x+=64){ g.fillStyle='#d6b04a'; g.fillRect(x-3,N*.18-3,54,N*.44+6); g.fillStyle='#244d3c'; g.fillRect(x,N*.18,48,N*.44); for(let i=0;i<40;i++){ g.fillStyle=cs[Math.floor(rr()*cs.length)]; g.beginPath(); g.arc(x+4+rr()*40,N*.2+rr()*N*.4,2+rr()*5,0,7); g.fill(); } } g.fillStyle='#d6b04a'; g.fillRect(0,N*.72,N,4); g.fillRect(0,N*.1,N,4); }),0xb5482f,{roughness:.7});
    const STN=J.ST, WALLT=E.tmat(E.wallTex('nk_wall','#8d877b',['#9a9488','#7f796e','#a7a195','#8a8478','#6f6a60'],40,50,110),0x8d877b);
    // 가라하후(둥근 박공): 처마 앞 가운데에 솟은 활 모양 지붕 조각
    const kara=(x,y,z,w,d,h,ry,mat)=>{ const g=new T.Group(); g.position.set(x,y,z); g.rotation.y=ry||0; K.cur.add(g); const c0=K.cur; K.cur=g;
      const f=v=>{ const t=v*2-1; return h*(Math.pow(Math.cos(t*Math.PI/2),.7))+.25*h*Math.pow(Math.abs(t),3); };
      K.surf((u,v)=>[w*(u-.5),f(v),d*(v-.5),u,v],8,18,mat||KW); K.surf((u,v)=>[w*(u-.5),f(v)-.3,d*(v-.5),u,v],4,18,J.RU);
      for(const s of [-.5,.5]) K.surf((u,v)=>{ const vv=u; return [s*w,(f(vv)-.3)+.3*v-.02,d*(vv-.5),u,v]; },18,1,GOLD);
      K.b(0,f(.5)-.32,d/2-.05,w*.98,.32,.12,GOLD); K.cur=c0; };
    // 단 높이: T0 돌 도리이 마당 0 · T1 오모테몬 안 1.8 · T2 요메이몬 마당 5.4 · T3 본전 7.2
    const lev=z=>z>46?0:(z>-14?1.8:(z>-44?5.4:7.2));
    // ---------- 0: 지형 · 삼나무 숲 · 석축 ----------
    K.layer(0); E.own(); let TR;
    { const pad=(x,z)=>Math.abs(x)<62&&z>-108&&z<84;
      const hf=(x,z)=>{ const base=z>84?-(z-84)*.09:(z<-108?7.2+(-108-z)*.22:lev(z)); let h=base+E.peaks(x,z,[[-200,-700,900,500,240,1.3],[500,-500,600,500,190,1.3],[-700,-200,500,600,160,1.3],[800,200,500,700,130,1.3]])+(E.fbm(x*.01,z*.01,3)-.5)*6;
        const e=Math.max(0,Math.max(Math.abs(x)-62,0)/40+Math.max(0,(-108-z))/40+Math.max(0,z-84)/40); const k=E.ss(e); if(pad(x,z)) return lev(z); return lev(Math.max(-108,Math.min(84,z)))*(1-k)+h*k; };
      TR=E.terrain(0,0,0,0,E.axis(2400,130,4,0),(()=>{ const L=E.axis(2400,130,4,0); [46.01,45.99,-13.99,-14.01,-43.99,-44.01].forEach(v=>L.push(v)); return L.sort((a,b)=>a-b); })(),hf,(x,z,h,ny)=>{ if(Math.abs(x)<62&&z>-108&&z<84) return [.66,.64,.6]; return E.mcol(x,z,h,ny,{far:700,farW:1200,cliff:.15}); });
      // 삼나무 숲: 경내 밖 빽빽(높이 30~45 m), 카메라 쪽(남동) 조금 비움
      const tr=E.scatter(-900,900,-900,700,9.5,TR.h,(x,z,h)=>{ if(Math.abs(x)<66&&z>-112&&z<88) return false; if(Math.abs(x)<14&&z>84) return false; if(z>84&&z<240&&Math.abs(x)<90) return false; if(z>90&&x>10&&x<260&&z<380) return E.r()<.2; return true; },(x,z,h)=>30+E.vn(x*.05,z*.05)*14,2);
      // 참배길 양옆 삼나무 줄
      for(let z=170;z<300;z+=8) for(const x of [-12,12]) tr.push([x+(E.r()-.5),TR.h(x,z),z,34+E.r()*8,2,E.r(),.8]);
      E.forest(tr,{pal:[0,0,['#2d4a2d','#355434','#2a4229','#3b5a37']],cast:false});
      // 경내 바닥 자갈
      const gm=J.GRV.clone(); gm.color.setHex(0x9e9789).convertSRGBToLinear(); for(const [z0,z1] of [[46,84],[-14,46],[-44,-14],[-108,-44]]) K.b(0,lev((z0+z1)/2)-.04,(z0+z1)/2,122,.1,z1-z0,gm);
      // 석축(단 앞 벽)과 계단
      for(const [z,y0,y1,sw] of [[46,0,1.8,10],[-14,1.8,5.4,8],[-44,5.4,7.2,5]]){ for(const s of [-1,1]) tbox(s*(61+sw/2)/2+s*0,y0,z-.6,(122-sw)/2-0.5,y1-y0,1.2,WALLT,2); const n=Math.round((y1-y0)/.18); const st=[]; for(let k=0;k<n;k++) st.push(bx(0,y0,z+.6+(n-k)*.32-.32,sw,(k+1)*(y1-y0)/n,.32)); merge(st,STN); }
      // 참배길(돌 포장)
      K.b(0,-.02,140,8,.08,120,STN,0); 
    }
    // ---------- 돌 도리이(1618, 높이 약 9 m) ----------
    K.layer(0);
    { const z=72; inst(cylG(.48,8.2,16,.42),STN,[[-3.35,0,z],[3.35,0,z]]); K.b(0,6.4,z,8.2,.55,.6,STN); K.b(0,7.3,z,.6,.9,.5,STN);
      const kg=K.surf((u,v)=>{ const x=-5.6+11.2*u; return [x,8.15+.55*Math.pow(Math.abs(x)/5.6,2.2)+.6*v,z+(v-.5)*.01,u,v]; },20,1,STN); K.surf((u,v)=>{ const x=-5.6+11.2*u; return [x,8.15+.55*Math.pow(Math.abs(x)/5.6,2.2),z-.45+.9*v,u,v]; },20,1,STN); K.surf((u,v)=>{ const x=-5.6+11.2*u; return [x,8.75+.55*Math.pow(Math.abs(x)/5.6,2.2),z-.45+.9*v,u,v]; },20,1,STN); }
    // 석등 몇 기(참배길·마당)
    { const grp=new T.Group(); K.cur.add(grp); const c0=K.cur; for(const [x,z] of [[-8,64],[8,64],[-8,56],[8,56],[-10,20],[10,20],[-10,-2],[10,-2],[-9,-34],[9,-34]]) J.toro(x,lev(z),z,1.2,STN); K.cur=c0; }
    // ---------- 오층탑(1818 재건) — 도리이 왼쪽(서쪽) ----------
    { const cx=-30, cz=76; K.layer(0); tbox(cx,-.05,cz,10,1.0,10,STN,2.2);
      const WS=[6.4,6.0,5.6,5.2,4.8], HS=[3.6,2.8,2.7,2.6,2.6], OV=[3.4,3.3,3.2,3.1,3.0], RH=[1.9,1.85,1.8,1.8,2.4];
      let y=1.0, top=0;
      WS.forEach((w,i)=>{ K.layer(Math.min(4,i)); const XC=grid(w,3);
        if(i>0){ K.b(cx,y-.05,cz,w+1.0,.22,w+1.0,VERD); J.rail(cx,y+.17,cz,w+.8,w+.8,.55,VERD,.7); }
        const S=story(cx,cz,y,XC,XC,HS[i],{s:1.0-i*.03,ov:OV[i],H:RH[i],cr:.22,cm:VER,cm2:GOLD,f:['w','d','w'],b:['w','d','w'],r:['w','d','w'],l:['w','d','w'],ridge:false,hipEnd:.15,rsp:.34,sori:.8});
        if(i<4) y=S.yf(WS[i+1]/2+.6,0)-.1; else top=S.ye+RH[i]-.12; });
      K.layer(4); J.sorin(cx,top,cz,Math.max(9,36-top),J.BRZ); }
    // ---------- 오모테몬(인왕문) ----------
    { const cz=48, y=0; K.layer(1); tbox(0,y-.05,cz,11,.45,6.4,STN,2);
      story(0,cz,y+.4,grid(8.4,3),grid(4.2,2),5.6,{s:1.05,ov:2.6,H:3.4,dt:.45,cr:.3,cm:VER,cm2:CARV,f:['w','o','w'],b:['w','o','w'],r:['w','w'],l:['w','w'],sori:.6});
      for(const s of [-1,1]) K.b(s*2.8,y+.4,cz,1.0,2.6,1.0,K.col(0xa83a2a,{roughness:.7})); }
    // ---------- 산진코(세 창고, 동쪽) · 신마구간(서쪽, 칠하지 않은 나무) ----------
    K.layer(1);
    for(const [x,z,w,d] of [[26,30,16,6],[26,16,16,6],[42,8,6,14]]){ const y=1.8; tbox(x,y-.05,z,w+1,.7,d+1,STN,2); K.b(x,y+.6,z,w,4.4,d,KAIR); K.b(x,y+.6,z,w+.2,.3,d+.2,BLK); story(x,z,y+.6,grid(w,4),grid(d,2),4.4,{s:.8,ov:1.8,H:2.4,dt:.5,cr:.22,cm:VER,cm2:CARV,f:['w'],b:['w'],r:['w'],l:['w'],sori:.5}); }
    { const x=-28, z=12, y=1.8; const WD=K.col(0x8a6a4a,{roughness:.9}); tbox(x,y-.05,z,15,.5,6,STN,2); K.b(x,y+.45,z,13,3.4,4.6,WD); K.b(x,y+.45+2.6,z+2.35,13,.6,.1,CARV);
      roofHF(x,y+4.1,z,17,8.6,2.2,{dt:.5,mat:KW,under:J.RU,thk:.24,sori:.3,ridge:true,rmat:J.RD,rw:.5,rh:.4}); }
    // ---------- 혼지도(약사당, 서쪽 큰 건물) ----------
    { const cx=-48, cz=-30, y=5.4; K.layer(1); tbox(cx,y-.05,cz,26,.7,20,STN,2);
      story(cx,cz,y+.6,grid(20,7),grid(14,5),7.2,{s:1.2,ov:3.2,H:6.0,dt:.45,cr:.36,cm:VER,cm2:CARV,f:['w','d','d','d','d','d','w'],b:['w'],r:['w','r','r','r','w'],l:['w','r','r','r','w'],sori:.55}); }
    // 청동 도리이(요메이몬 계단 아래)
    { const z=-10, BZ=K.col(0x3d4a44,{metalness:.5,roughness:.45}); inst(cylG(.36,6.6,14,.32),BZ,[[-3,1.8,z],[3,1.8,z]]); K.b(0,1.8+5.2,z,7,.45,.45,BZ); K.surf((u,v)=>{ const x=-4.6+9.2*u; return [x,1.8+6.65+.4*Math.pow(Math.abs(x)/4.6,2.2),z-.35+.7*v,u,v]; },16,1,BZ); K.b(0,1.8+6.2,z,7.8,.35,.55,BZ); }
    // ---------- 회랑(요메이몬 좌우 → 북쪽으로 꺾임) ----------
    { const y=5.4, z=-25, h=4.2; K.layer(1);
      for(const s of [-1,1]){ const x0=s*6.5, x1=s*36; const cx=(x0+x1)/2, L=Math.abs(x1-x0); tbox(cx,y-.05,z,L,.6,4.6,STN,2); { const g=new T.BoxGeometry(L,h,.5); const uv=g.attributes.uv; for(let i=0;i<uv.count;i++) uv.setX(i,uv.getX(i)*L/5); const m=new T.Mesh(g,KAIR); m.position.set(cx,y+.55+h/2,z); put(m); }
        roofHF(cx,y+.55+h,z,L+2,6.2,1.9,{dt:1,mat:KW,under:J.RU,thk:.22,sori:.2,ridge:true,rmat:J.RD,rw:.45,rh:.35,swap:false});
        for(const [za,zb] of [[-27.5,-44],[-44,-106]]){ const zc=(za+zb)/2, L2=za-zb, yy=lev(zc+.5); { const g=new T.BoxGeometry(.5,h,L2); const uv=g.attributes.uv; for(let i=0;i<uv.count;i++) uv.setX(i,uv.getX(i)*L2/5); const m=new T.Mesh(g,KAIR); m.position.set(x1,yy+.55+h/2,zc); put(m); }
          roofHF(x1,yy+.55+h,zc,6.2,L2+(zb<-50?2:1),1.9,{dt:1,mat:KW,under:J.RU,thk:.22,sori:.2,ridge:true,rmat:J.RD,rw:.45,rh:.35,swap:true}); } } }
    // ---------- 요메이몬(2층 누문, 흰 기둥·금·채색) ----------
    { const cz=-25, y=5.4; K.layer(2); tbox(0,y-.05,cz,10.4,.65,6.6,STN,2);
      const XC=grid(7,3), ZC=grid(4,2);
      const L=story(0,cz,y+.6,XC,ZC,4.2,{s:1.0,ov:1.9,H:1.2,dt:.6,cr:.3,cm:WHG,cm2:CARV,f:['w','o','w'],b:['w','o','w'],r:['w','w'],l:['w','w'],sori:.4,mid:1});
      // 아래층 기둥 사이 흰 벽 위 채색 조각 띠
      for(const s of [-1,1]) K.b(0,y+.6+3.2,cz+s*2.05,7.2,1.0,.2,CARV);
      K.layer(3); const y2=L.yf(4.2,0)+.2; K.b(0,y2,cz,8.8,.3,5.8,GOLD); J.rail(0,y2+.3,cz,8.6,5.6,.8,CARV,.5);
      const U=story(0,cz,y2+.3,grid(6.4,3),grid(3.6,2),2.8,{s:1.35,ov:2.7,H:3.4,dt:.55,cr:.28,cm:WHG,cm2:CARV,f:['w','w','w'],b:['w','w','w'],r:['w','w'],l:['w','w'],sori:.7,mid:1});
      // 사방 가라하후 + 금빛 용마루 장식
      kara(0,U.ye-.5,cz+U.D0/2-.6,3.6,2.2,1.3,0); kara(0,U.ye-.5,cz-U.D0/2+.6,3.6,2.2,1.3,Math.PI);
      kara(U.E0/2-.6,U.ye-.5,cz,3.0,2.0,1.2,Math.PI/2); kara(-U.E0/2+.6,U.ye-.5,cz,3.0,2.0,1.2,-Math.PI/2);
      K.b(0,U.ye+3.0-.25,cz,U.R+.6,.55,.55,GOLD); for(const s of [-1,1]) K.b(s*(U.R/2+.3),U.ye+3.0-.2,cz,.6,1.0,.6,GOLD); }
    // ---------- 가라몬 + 투각 담(스키베이) ----------
    { const cz=-48, y=7.2; K.layer(2); tbox(0,y-.05,cz,6,.5,4.6,STN,2);
      const S=story(0,cz,y+.45,grid(3.6,1),grid(2.6,1),3.4,{s:.8,ov:1.3,H:1.4,dt:1,cr:.26,cm:WHG,cm2:GOLD,f:['o'],b:['o'],r:['w'],l:['w'],sori:.3,ridge:true,hip:false});
      kara(0,S.ye-.3,cz+S.D0/2-.4,4.2,2.0,1.1,0); kara(0,S.ye-.3,cz-S.D0/2+.4,4.2,2.0,1.1,Math.PI);
      // 투각 담: 낮은 붉은 기단 + 금빛 격자 + 작은 지붕
      const G=E.tmat(E.tex('nk_lat',128,(g,N)=>{ g.fillStyle='#1e1a14'; g.fillRect(0,0,N,N); g.fillStyle='#c9a640'; for(let x=0;x<N;x+=16) g.fillRect(x,0,5,N); for(let y2=0;y2<N;y2+=16) g.fillRect(0,y2,N,4); }),0xc9a640,{roughness:.5,metalness:.2,transparent:true,opacity:.92});
      for(const [x0,z0,x1,z1] of [[-26,-48,-2.6,-48],[2.6,-48,26,-48],[26,-48,26,-100],[-26,-48,-26,-100],[-26,-100,26,-100]]){ const L=Math.hypot(x1-x0,z1-z0), cx=(x0+x1)/2, cz2=(z0+z1)/2, ry=x0===x1?Math.PI/2:0; K.b(cx,y,cz2,L,1.0,.6,VER,ry); const g=new T.BoxGeometry(L,1.8,.12); const uv=g.attributes.uv; for(let i=0;i<uv.count;i++) uv.setX(i,uv.getX(i)*L/2); const m=new T.Mesh(g,G); m.position.set(cx,y+1.9,cz2); m.rotation.y=ry; put(m,false); K.b(cx,y+2.8,cz2,L+.4,.25,1.3,KW,ry); } }
    // ---------- 배전 · 이시노마 · 본전(곤겐즈쿠리) ----------
    { const y=7.2; K.layer(2); tbox(0,y-.05,-75,26,.9,40,STN,2);
      const H=story(0,-64,y+.85,grid(16,7),grid(8,3),5.2,{s:1.15,ov:2.8,H:3.8,dt:.5,cr:.32,cm:BLK,cm2:GOLD,f:['w','d','d','d','d','d','w'],b:['w'],r:['w','w','w'],l:['w','w','w'],sori:.5,mid:1});
      kara(0,H.ye-.4,-64+H.D0/2-.5,6.2,3.0,1.8,0);
      K.b(0,y+.85,-72.5,7,4.6,5,BLK); roofHF(0,y+.85+4.6,-72.5,9,7,1.6,{dt:1,mat:KW,under:J.RU,thk:.24,sori:.2,ridge:true,rmat:J.RD,rw:.5,rh:.4,swap:true});
      K.layer(3); story(0,-82,y+.85,grid(11,5),grid(11,5),6.4,{s:1.25,ov:3.0,H:5.0,dt:.5,cr:.34,cm:BLK,cm2:GOLD,f:['w','d','d','d','w'],b:['w'],r:['w','w','w','w','w'],l:['w','w','w','w','w'],sori:.55,mid:1});
      // 금빛 띠(옻칠 위 장식 쇠)
      for(const zz of [-64,-82]) K.b(0,y+.85+.2,zz,zz===-64?16.6:11.6,.25,zz===-64?8.6:11.6,GOLD); }
    // 경내 큰 삼나무(마당 가장자리)
    { const ct=[]; for(const [x,z] of [[-58,30],[-58,8],[56,-6],[57,14],[-58,-60],[58,-62],[-50,-96],[50,-98]]) ct.push([x,lev(z),z,34+E.r()*8,2,E.r(),.75]); E.forest(ct,{pal:[0,0,['#2d4a2d','#355434','#2a4229']],cast:true}); }
    // 사람(참배객)
    { const pp=[]; for(let i=0;i<60;i++){ const z=-40+E.r()*125, x=-14+E.r()*28; pp.push([x,lev(z)+.05,z,E.r()*6]); } inst(E.mergeG([bx(0,0,0,.42,1.1,.3),bx(0,1.1,0,.5,.55,.32),bx(0,1.65,0,.22,.24,.22)]),K.col(0x3d4a6a,{roughness:.9}),pp); }
    // 메시 줄이기: 층 그룹마다 같은 재질 일반 메시를 하나로 병합(인스턴스·투명 제외)
    { const sig=m=>[m.type,m.color&&m.color.getHex(),m.map&&m.map.uuid,m.side,m.transparent,m.roughness,m.metalness,m.emissive&&m.emissive.getHex(),m.opacity].join('|');
      K.bldg.updateMatrixWorld(true);
      K.bldg.children.forEach(L=>{ const inv=new T.Matrix4().copy(L.matrixWorld).invert(); const G={}; const dead=[];
        L.traverse(o=>{ if(!o.isMesh||o.isInstancedMesh||Array.isArray(o.material)||o.material.transparent) return; const g=o.geometry; if(!g||!g.attributes.position||!g.attributes.normal||g.attributes.color) return; const k=sig(o.material); (G[k]=G[k]||{m:o.material,L:[]}).L.push(o); });
        Object.values(G).forEach(({m,L:arr})=>{ if(arr.length<2) return; const gs=arr.map(o=>{ let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone(); const M=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld); g.applyMatrix4(M); if(!g.attributes.uv){ g.setAttribute('uv',new T.BufferAttribute(new Float32Array(g.attributes.position.count*2),2)); } return g; });
          const cast=arr.some(o=>o.castShadow); arr.forEach(o=>o.parent.remove(o)); const c0=K.cur; K.cur=L; merge(gs,m,cast,L); K.cur=c0; }); }); }
    tidy(1);
  }},
 yamoussoukro:{dims:"1985년 8월 10일 머릿돌 · 1985~1989 공사 · 1990년 9월 10일 교황 요한 바오로 2세 축성 · 피에르 파쿠리 설계 · 높이 158 m(십자가 포함) · 돔 지름 약 90 m · 전체 약 195 × 150 m · 부지 약 30,000 ㎡(사제관·빌라 포함) · 신자석 7,000 + 입석 11,000 = 약 18,000명 · 스테인드글라스 약 8,400 ㎡(유리 조각 18,500장) · 이탈리아산 대리석",desc:"평화의 성모 대성당은 코트디부아르의 행정 수도 야무수크로에 있는 가톨릭 대성당이에요. 레바논 출신 건축가 피에르 파쿠리가 설계해 1985년부터 4년 남짓 만에 지었고, 1990년 교황 요한 바오로 2세가 축성했습니다. 로마의 성 베드로 대성당을 본떠, 큰 돔을 얹은 둥근 몸체 둘레에 거대한 기둥 열을 두르고, 앞에는 두 팔로 감싸 안은 듯한 둥근 열주 광장을 만들었어요. 십자가까지 높이는 158 m이고, 돔 지름은 약 90 m로 성 베드로 대성당보다 훨씬 넓습니다. 돔 아래 둥근 벽은 8,400 ㎡에 이르는 스테인드글라스로 채워져 안이 푸른 빛으로 가득해요. 바깥은 이탈리아에서 들여온 흰 대리석으로 마감했습니다.",feats:["십자가까지 158 m — 성 베드로 대성당을 닮은 큰 돔과 랜턴","지름 약 90 m 돔 아래 둥근 몸체를 두른 거대한 기둥 열","앞 광장을 두 팔로 감싸는 둥근 열주(콜로네이드)","돔 아래를 채운 약 8,400 ㎡의 푸른 스테인드글라스","약 18,000명이 들어가는 신자석과 입석 공간"],see:["앞 광장 한가운데에서 올려다본 돔과 열주의 두 팔","멀리 진입로 끝에서 사바나 위로 솟은 돔 실루엣","안에서 보는 푸른 스테인드글라스 원통 벽과 돔 천장"],plan:{"w":200,"d":230,"circles":[[0,-35,52],[0,-35,42],[0,65,72]],"notes":[[0,-35,"돔 · 신자석"],[0,65,"열주 광장"],[-75,40,"열주(서쪽 팔)"],[75,40,"열주(동쪽 팔)"],[0,125,"진입로"]],"grid":20},sec:{"h":158,"d":110,"dome":1},eye:{az:1.5708,el:.05,dist:.62,cy:40,cx:0,cz:-10},thumb:{c:[0,-2],y:62,r:300,az:1.36,el:.16},build(K){
    // 출처: 위키백과 영문 「Basilica of Our Lady of Peace」(높이 158 m, 돔 지름 90 m(성 베드로 41 m), 돔은 조금 낮지만 십자가가 더 큼, 면적 30,000 ㎡(사제관·빌라 포함), 길이 195 m·폭 150 m, 1985.8.10 머릿돌·1985~1989 공사·1990 완공, 1990.9.10 요한 바오로 2세 축성, 피에르 파쿠리, 이탈리아산 대리석, 스테인드글라스 8,400 ㎡·18,500장(France Vitrail International), 신자석 7,000·입석 11,000, 기둥은 구조용(작은 것)·장식용(큰 것, 승강기·빗물관을 품음) 두 가지, 똑같은 빌라 두 채)
    // 추정: 몸체·열주·드럼 반지름과 높이(돔 바깥 지름 90 m에 맞춰 둥근 몸 반지름 약 42 m, 돔이 약 62 m에서 시작), 기둥 개수·높이(큰 열 약 30 m), 앞 열주 광장 반지름(약 72 m)·두 팔 각도·기둥 줄 수, 랜턴·작은 돔·십자가 크기, 돔 색(밝은 청회색), 광장 포장 무늬, 진입로·잔디·야자수·빌라 위치
    // 좌표: +z = 앞 열주 광장·진입로, 돔 중심 (0,-35)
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
    const CZ=-35, MAR=K.col(0xeee8dc,{roughness:.55}), MAR2=K.col(0xdcd4c4,{roughness:.6}), DOMEM=K.col(0xaebcc4,{roughness:.4,metalness:.3}), GLB=K.col(0x2c4a8a,{roughness:.15,metalness:.4,emissive:0x0c1838,emissiveIntensity:.4}), GOLD=K.col(0xd9b14a,{metalness:.7,roughness:.3});
    // 기둥(받침·몸·주두 한 덩어리) — 높이 1 기준, 인스턴스로 늘림
    const colG=(r)=>{ const gs=[]; const b=new T.BoxGeometry(r*2.6,.035,r*2.6); b.translate(0,.0175,0); gs.push(b); const sh=new T.CylinderGeometry(r*.88,r,.9,16); sh.translate(0,.035+.45,0); gs.push(sh); const ca=new T.CylinderGeometry(r*1.15,r*.88,.035,16); ca.translate(0,.935+.0175,0); gs.push(ca); const ab=new T.BoxGeometry(r*2.5,.03,r*2.5); ab.translate(0,.97+.015,0); gs.push(ab); return E.mergeG(gs); };
    // 둥근 띠(반지름 r1~r2, 높이 h, 각 a0~a1)
    const ringG=(r1,r2,y,h,a0,a1,seg)=>{ const sh=new T.Shape(); const n=seg||64; for(let i=0;i<=n;i++){ const a=a0+(a1-a0)*i/n; const x=Math.cos(a)*r2, z=Math.sin(a)*r2; i?sh.lineTo(x,-z):sh.moveTo(x,-z); } for(let i=n;i>=0;i--){ const a=a0+(a1-a0)*i/n; sh.lineTo(Math.cos(a)*r1,-Math.sin(a)*r1); } const g=new T.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false,curveSegments:4}); g.rotateX(-Math.PI/2); g.translate(0,y,0); return g; };
    // ---------- 0: 땅 · 광장 · 진입로 · 사바나 ----------
    K.layer(0); E.own();
    { E.terrain(0,0,0,0,E.axis(2600,100,4,0),E.axis(2600,100,4,0),(x,z)=>0,(x,z)=>{ const n=E.vn(x*.02,z*.02), m=E.vn(x*.004,z*.004); return [.46+.08*n+.06*m,.52+.06*n,.28+.04*m]; });
      // 대성당 바닥 원(기단) + 둥근 계단
      for(let k=0;k<6;k++){ const g=new T.CylinderGeometry(66-k*1.1,66-k*1.1,.5,72); g.translate(0,.25+k*.5,CZ); put(new T.Mesh(g,MAR2)); }
      // 열주 광장 포장: 둥근 광장 + 방사형 줄(질감)
      const PT=E.tmat(E.tex('ym_plaza',512,(g,N)=>{ g.fillStyle='#e2dccf'; g.fillRect(0,0,N,N); g.strokeStyle='rgba(150,135,110,.55)'; g.lineWidth=3; for(let i=0;i<32;i++){ const a=i/32*Math.PI*2; g.beginPath(); g.moveTo(N/2,N/2); g.lineTo(N/2+Math.cos(a)*N/2,N/2+Math.sin(a)*N/2); g.stroke(); } for(const r of [.12,.24,.36,.48]){ g.beginPath(); g.arc(N/2,N/2,r*N,0,7); g.stroke(); } g.fillStyle='#c9bfa9'; g.beginPath(); g.arc(N/2,N/2,N*.06,0,7); g.fill(); }),0xe2dccf);
      { const g=new T.CircleGeometry(78,72); g.rotateX(-Math.PI/2); g.translate(0,.06,65); put(new T.Mesh(g,PT),false); }
      // 진입로(앞으로 곧게) + 잔디 띠 + 야자수 줄
      K.b(0,.03,375,24,.06,460,K.col(0xd3cdc0,{roughness:.95})); for(const s of [-1,1]) K.b(s*24,.02,375,18,.06,460,K.col(0x6f8f44,{roughness:1}));
      // 야자수(줄기·잎 덩어리 인스턴스)
      const pl=[]; for(let z=150;z<560;z+=14) for(const s of [-1,1]) pl.push([s*20,0,z,E.r()*6]); for(let i=0;i<120;i++){ const a=E.r()*6.28, r=130+E.r()*260; const x=Math.cos(a)*r, z=CZ+Math.sin(a)*r; if(z>20&&Math.abs(x)<40) continue; pl.push([x,0,z,E.r()*6]); }
      { const tg=cylG(.35,12,7,.25); inst(tg,K.M.trunk,pl,false,K.life); const lg=[]; for(let i=0;i<7;i++){ const g=new T.ConeGeometry(.6,4.6,4); g.rotateZ(Math.PI/2+.5); g.translate(2,0,0); g.rotateY(i/7*Math.PI*2); g.translate(0,12,0); lg.push(g); } inst(E.mergeG(lg),K.col(0x4f7a36,{roughness:.9}),pl,false,K.life); }
      // 사바나 나무
      const tr=[]; for(let i=0;i<700;i++){ const x=-1200+E.r()*2400, z=-1200+E.r()*2400; if(Math.hypot(x,z-CZ)<170) continue; if(z>0&&Math.abs(x)<60) continue; tr.push([x,0,z,8+E.r()*6,0,E.r(),1.4]); } E.forest(tr,{});
      // 사제관·빌라 두 채(같은 모양) — 위치 추정
      for(const s of [-1,1]){ const x=s*150, z=-60; K.life.add((()=>{ const m=new T.Mesh(new T.BoxGeometry(40,10,26),MAR); m.position.set(x,5,z); m.castShadow=true; return m; })()); K.life.add((()=>{ const g=new T.ConeGeometry(28,5,4); g.rotateY(Math.PI/4); g.scale(1,1,.65); const m=new T.Mesh(g,K.col(0x8a5a40,{roughness:.8})); m.position.set(x,12.5,z); return m; })()); }
    }
    // ---------- 1: 둥근 몸(스테인드글라스 벽) + 큰 기둥 열 ----------
    K.layer(1);
    const Y0=3;
    { const g=new T.CylinderGeometry(42,42,32,72,1,true); g.translate(0,Y0+16,CZ); put(new T.Mesh(g,GLB)); }
    // 벽 띠(유리 사이 흰 세로 살)
    { const ms=[]; for(let i=0;i<48;i++){ const a=i/48*Math.PI*2; ms.push([Math.cos(a)*42.2,Y0,CZ+Math.sin(a)*42.2,-a,1.4,32,.8]); } inst(boxG(1,1,1),MAR,ms); }
    // 큰 기둥 열(반지름 50, 높이 30)
    { const L=[]; const n=60; for(let i=0;i<n;i++){ const a=i/n*Math.PI*2; L.push([Math.cos(a)*50,Y0,CZ+Math.sin(a)*50,0,30,30,30]); } inst(colG(.055),MAR,L); }
    // 엔타블러처·난간
    merge([ringG(40,52.5,Y0+30,3.2,0,Math.PI*2,96)],MAR2);
    merge([ringG(51.6,52.4,Y0+33.2,1.5,0,Math.PI*2,96)],MAR);
    { const bl=[]; for(let i=0;i<40;i++){ const a=i/40*Math.PI*2; bl.push([Math.cos(a)*52,Y0+34.7,CZ+Math.sin(a)*52,-a,1.4,2.6,1.4]); } inst(boxG(1,1,1),MAR,bl); }
    // 정면 현관(돌출 포치 — 큰 기둥 둘 사이 높은 입구) 추정
    K.b(0,Y0,CZ+52,24,30,6,MAR2); K.b(0,Y0,CZ+55.2,14,18,.6,K.col(0x5a4a3c,{roughness:.6})); K.b(0,Y0+19,CZ+55.2,14,8,.5,GLB);
    // ---------- 2: 드럼 · 돔 · 랜턴 · 십자가 ----------
    K.layer(2);
    const DY=Y0+33.2, DR=38;
    { const g=new T.CylinderGeometry(DR,DR,28,72); g.translate(0,DY+14,CZ); put(new T.Mesh(g,MAR)); }
    // 드럼 창(푸른 유리)과 짝기둥
    { const W=[], C=[]; const n=16; for(let i=0;i<n;i++){ const a=(i+.5)/n*Math.PI*2; W.push([Math.cos(a)*(DR+.05),DY+6,CZ+Math.sin(a)*(DR+.05),-a+Math.PI/2,.4,12,4.6]); for(const da of [-.045,.045]){ const b=a+Math.PI/n+da; C.push([Math.cos(b)*(DR+1.1),DY,CZ+Math.sin(b)*(DR+1.1),0,24,24,24]); } } inst(boxG(1,1,1),GLB,W); inst(colG(.045),MAR,C); }
    merge([ringG(DR-.5,DR+1.6,DY+24,4,0,Math.PI*2,96)],MAR2);
    // 돔(살짝 뾰족한 반구) + 갈빗대 16
    const DS=DY+28, DH=50, DB=41;
    const prof=t=>{ const a=t*Math.PI/2; return [DB*Math.cos(a)*(1-.06*Math.sin(a)), DH*Math.pow(Math.sin(a),.92)]; };
    { const pts=[]; for(let i=0;i<=24;i++){ const [r,y]=prof(i/24); if(r<6.5){ pts.push(new T.Vector2(6.5,y)); break; } pts.push(new T.Vector2(r,y)); } const g=new T.LatheGeometry(pts,72); g.translate(0,DS,CZ); put(new T.Mesh(g,DOMEM)); }
    { const rb=[]; for(let i=0;i<16;i++){ const a=i/16*Math.PI*2; for(let k=0;k<20;k++){ const t0=k/20, t1=(k+1)/20; const [r0,y0]=prof(t0), [r1,y1]=prof(t1); if(r1<6.5) break; const L=Math.hypot(r1-r0,y1-y0); const g=new T.BoxGeometry(1.3,1.0,L+.1); g.rotateX(Math.atan2(y1-y0,r0-r1)); g.translate(0,0,0); g.rotateY(Math.PI/2-a); g.translate(Math.cos(a)*(r0+r1)/2,DS+(y0+y1)/2+.35,CZ+Math.sin(a)*(r0+r1)/2); rb.push(g); } } merge(rb,MAR); }
    // 돔 띠창(작은 둥근 창 줄)
    if(0){ const dw=[]; for(let i=0;i<32;i++){ const a=(i+.5)/32*Math.PI*2; const [r,y]=prof(.18); dw.push([Math.cos(a)*(r-.2),DS+y,CZ+Math.sin(a)*(r-.2),-a+Math.PI/2,.5,2.4,2.4]); } inst(boxG(1,1,1),GLB,dw); }
    // 랜턴(기둥 열 원통) · 작은 돔 · 공 · 십자가 — 158 m까지
    const LY=DS+DH-.5;
    { K.c(0,LY,CZ,6.2,14,MAR,32); const lc=[]; for(let i=0;i<16;i++){ const a=i/16*Math.PI*2; lc.push([Math.cos(a)*7,LY,CZ+Math.sin(a)*7,0,13,13,13]); } inst(colG(.06),MAR,lc);
      merge([ringG(5,7.8,LY+13,1.4,0,Math.PI*2,48)],MAR2);
      const pts=[]; for(let i=0;i<=16;i++){ const a=i/16*Math.PI/2; pts.push(new T.Vector2(Math.max(.4,7*Math.cos(a)),9*Math.sin(a))); } const g=new T.LatheGeometry(pts,32); g.translate(0,LY+14.4,CZ); put(new T.Mesh(g,DOMEM));
      const top=LY+23.4; K.c(0,top,CZ,1.2,4,MAR2,16); const sp=new T.SphereGeometry(1.8,16,12); sp.translate(0,top+5.4,CZ); put(new T.Mesh(sp,GOLD));
      const ch=158-(top+7.2); K.b(0,top+7.2,CZ,.9,ch,.9,GOLD); K.b(0,top+7.2+ch*.62,CZ,ch*.55,.9,.9,GOLD); }
    // ---------- 3: 앞 열주 광장(두 팔) ----------
    K.layer(3);
    { const PZ=65, R1=72, R2=79, h=17, a0=Math.PI*1.02, a1=Math.PI*1.40, b0=Math.PI*1.60, b1=Math.PI*1.98;
      // 각도는 광장 중심 기준(-z가 대성당 쪽) — 팔은 대성당 쪽에서 시작해 앞 옆까지
      const arm=(s0,s1)=>{ const L=[]; for(const R of [R1,R1+3.5,R2-3.5,R2]){ const n=Math.round((s1-s0)*R/5.2); for(let i=0;i<=n;i++){ const a=s0+(s1-s0)*i/n; L.push([Math.cos(a)*R,3,PZ-Math.sin(a)*R,0,h,h,h]); } } inst(colG(.06),MAR,L);
        const g=ringG(R1-1.4,R2+1.4,3+h,2.4,s0,s1,40); g.translate(0,0,PZ); merge([g],MAR2);
        const g2=ringG(R1-1.4,R2+1.4,3+h+2.4,.6,s0,s1,40); g2.translate(0,0,PZ); merge([g2],K.col(0x8a8378,{roughness:.8}));
        const g3=ringG(R1-1,R1-.2,3+h+2.4,1.4,s0,s1,40); g3.translate(0,0,PZ); const g4=ringG(R2+.2,R2+1,3+h+2.4,1.4,s0,s1,40); g4.translate(0,0,PZ); merge([g3,g4],MAR);
        const base=ringG(R1-2,R2+2,0,3,s0,s1,40); base.translate(0,0,PZ); merge([base],MAR2);
        // 팔 끝 기둥 탑(파빌리온)
        for(const a of [s0,s1]){ const x=Math.cos(a)*(R1+R2)/2, z=PZ-Math.sin(a)*(R1+R2)/2; K.b(x,3,z,10,h+4,10,MAR2,-a); } };
      // 광장 중심에서 본 각: 대성당 쪽(-z)이 sin>0 → -z
      arm(-Math.PI*.30,Math.PI*.27); arm(Math.PI*.73,Math.PI*1.30); }
    // 사람
    { const pp=[]; for(let i=0;i<120;i++){ const a=E.r()*6.28, r=E.r()*60; pp.push([Math.cos(a)*r,.1,65+Math.sin(a)*r,E.r()*6]); } inst(E.mergeG([bx(0,0,0,.42,1.1,.3),bx(0,1.1,0,.5,.55,.32),bx(0,1.65,0,.22,.24,.22)]),K.col(0x3d4a6a,{roughness:.9}),pp); }
    tidy(1);
  }},
};
