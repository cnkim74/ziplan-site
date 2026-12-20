const BSIG_PATCH={
 kofukuji:{dims:"오층탑 높이 약 50.1 m(상륜 약 15 m 포함) · 1426년 재건 · 중금당 동서 약 37 × 남북 약 23 m · 높이 약 21 m(2018 재건) · 동금당 정면 7칸 × 측면 4칸 우진각(1415 재건)",desc:"나라 공원 한가운데에 있는 법상종 대본산이에요. 후지와라 가문의 절로 710년 평성경 천도와 함께 지금 자리에 세워졌고, 여러 번 불탔다가 다시 지어졌습니다. 높이 약 50 m의 오층탑은 1426년에 다시 지은 것으로, 일본 목탑 가운데 교토 도지 탑 다음으로 높아요. 탑 바로 북쪽에는 1415년에 다시 지은 동금당이 있고, 가운데에는 2018년에 나라 시대 설계대로 다시 지은 붉은 기둥의 중금당이 섭니다. 둘레 잔디밭에는 나라 공원의 사슴이 자유롭게 돌아다녀요. 오층탑은 2023년부터 약 120년 만의 큰 수리 중이라 가설 덧집에 덮여 있는데, 이 모형은 수리 전 원래 모습으로 지었습니다.",feats:["오층탑 — 층마다 깊게 내민 처마와 조금씩 줄어드는 몸체, 상륜이 전체 높이의 약 3할","동금당 — 정면 7칸·측면 4칸 단층 우진각 기와지붕, 나라 시대 모습을 따른 무로마치 재건","중금당(2018) — 동서 약 37 m의 큰 몸체에 주홍 기둥과 청록 연자창, 차양 지붕이 붙은 두 겹 지붕","탑과 동금당이 남북으로 짝을 이루는 동쪽 구역과 가운데 중금당의 배치","나라 공원 잔디와 사슴, 둘레 소나무·녹나무 숲"],see:["사루사와 연못 쪽 남쪽에서 올려다본 오층탑 실루엣","탑 처마 밑 삼단 공포와 층마다 짧아지는 처마","잔디에서 쉬는 사슴 너머로 보이는 동금당과 탑"],plan:{"w":160,"d":120,"walls":[[-18.5,-21.5,37,23],[57,-22,26,14],[70.6,30.6,8.8,8.8]],"circles":[[-62,52,7]],"notes":[[0,-10,"중금당(2018)"],[70,-15,"동금당(1415)"],[75,35,"오층탑(1426)"],[-62,52,"남원당"],[20,60,"나라 공원 잔디"]],"grid":10},sec:{"h":50,"d":9,"hanok":2},eye:{az:1.95,el:.06,dist:.55,cy:20,cx:62,cz:22},thumb:{c:[50,10],y:20,r:96,az:1.3,el:.2},build(K){
// 출처: 일본 관광청 다언어 해설 「Five-story Pagoda」(높이 50.1 m, 730 창건·다섯 번 소실, 지금 탑 1426, 도지 다음으로 높음, 깊은 처마) · 같은 해설 「Eastern Golden Hall」(726 창건, 1411 소실·1415 재건, 우진각, 삼단 공포) · 문화청 문화유산 온라인 「興福寺東金堂」(桁行七間・梁間四間・一重・寄棟造・本瓦葺) · 관광청 「Central Golden Hall」(2018 재건·10월 낙경, 나라 시대 설계 재현, 동·서금당 사이 가운데) · 사라이(serai.jp) 「中金堂」(동서 37 m·남북 23 m·높이 21 m, 주기둥 66, 주홍 기둥·청록 연자창) · 구마니치 2026.4 기사(약 120년 만의 대수리, 탑 전체 덧집, 상륜 약 15 m — 2031 재설치 예정, 탑 약 51 m) · World History Encyclopedia 「Kofukuji」(탑은 동금당 옆, 남원당 1741)
// 추정: 탑 각 층 폭(1층 8.7 m → 5층 약 6 m)·층 높이·처마 내밀기, 동금당 크기(약 26 × 14 m·높이 약 15 m), 중금당 차양 구성·지붕 높이, 건물 사이 거리(실제보다 약 0.8배로 좁힘), 남원당 크기, 숲·잔디·사슴 위치. 수리 덧집(2023~2031)은 짓지 않고 원래 모습으로.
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

    { const LM=[K.M.leaf1,K.M.leaf2,K.M.leaf3,K.M.trunk]; K.life.children.slice().forEach(o=>{ if(o.isMesh&&LM.includes(o.material)) o.visible=false; }); }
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
    // ---------- 0: 나라 공원 · 숲 · 먼 산(가스가야마·와카쿠사야마) ----------
    K.layer(0); E.own(); let TR;
    { const hf=(x,z)=>{ let h=(E.fbm(x*.012,z*.012,3)-.5)*1.4*E.ss((Math.hypot(x-30,z*.8)-150)/90);
        h+=E.peaks(x,z,[[1500,-400,700,900,280,1.3],[1100,300,500,500,180,1.3],[-1800,-1200,1400,500,140,1.2]]);
        if(x>-110&&x<130&&z>-70&&z<110) h=Math.min(h,-.04); return h; };
      TR=E.terrain(0,0,0,0,E.axis(2600,150,4.0,30),E.axis(2600,150,4.0,10),hf,(x,z,h,ny)=>{ if(h<4) return E.vn(x*.01,z*.01)<.5?[.44,.53,.3]:[.49,.56,.34]; return E.mcol(x,z,h,ny,{far:900,farW:1200,cliff:.1}); });
      // 큰 숲(녹나무·소나무·삼나무) — 경내 밖, 카메라 쪽 비움
      E.forest(E.scatter(-1000,1150,-1000,1100,10,TR.h,(x,z,h)=>{ if(x>-115&&x<135&&z>-75&&z<115) return false; if(Math.hypot((x+40)/42,(z-165)/30)<1) return false; if(!J.clr(x,z,40,10,380)) return false; if(h>6) return E.r()<.85; return (x>150||z<-120)?E.r()<.55:E.r()<.08; },(x,z,h)=>10+E.vn(x*.05,z*.05)*7,(x,z)=>E.vn(x*.02+3,z*.02)<.45?1:(E.vn(x*.03,z*.03+7)<.35?2:0)),{trunks:false});
      // 남쪽 나라 시가(낮은 집)
      const cty=[], roofs=[]; for(let i=0;i<500;i++){ const x=-800+E.r()*1300, z=180+E.r()*600; if(!J.clr(x,z,40,10,420)) continue; const h=TR.h(x,z); if(h>4) continue; const w=8+E.r()*9, d=8+E.r()*10, hh=4+E.r()*5, ry=E.r()<.5?0:Math.PI/2; cty.push([x,h,z,ry,w,hh,d]); roofs.push([x,h+hh,z,ry,w*1.08,1.8,d*1.08]); }
      inst(boxG(1,1,1),K.col(0xdcd6ca,{roughness:.9}),cty,false,K.life); { const rg=new T.ConeGeometry(.72,1,4,1); rg.rotateY(Math.PI/4); rg.translate(0,.5,0); inst(rg,K.col(0x55585c,{roughness:.8}),roofs,false,K.life); }
      // 경내 둘레 나무(드문드문) — 탑 앞(남쪽)은 비움
      const pn=[]; for(let i=0;i<70;i++){ const x=-110+E.r()*240, z=-72+E.r()*180; if(z>-30&&x>-35&&x<100) continue; if(Math.hypot(x+62,z-52)<14) continue; pn.push([x,-.04,z,9+E.r()*6,E.r()<.5?1:0,E.r(),1]); } E.forest(pn,{trunks:true,cast:true});
      // 사루사와 연못(남서)
      const pond=new T.Mesh(new T.CircleGeometry(1,40),E.WATER); pond.rotation.x=-Math.PI/2; pond.scale.set(34,22,1); pond.position.set(-40,.08,165); K.life.add(pond);
      { const rim=new T.Mesh(new T.CircleGeometry(1,40),K.col(0x9a9384,{roughness:.95})); rim.rotation.x=-Math.PI/2; rim.scale.set(38,26,1); rim.position.set(-40,.03,165); K.life.add(rim); }
    }
    // 경내 바닥: 자갈 마당(가운데) · 잔디
    { const gm=J.GRV.clone(); gm.color.setHex(0xc9c0ae).convertSRGBToLinear(); K.b(20,-.05,-8,140,.09,56,gm); }
    // 사슴(인스턴스: 몸통·목·다리 단순화)
    { const D=K.col(0x9a6a43,{roughness:.9}); const body=[], neck=[], legs=[]; for(let i=0;i<34;i++){ const x=-90+E.r()*200, z=36+E.r()*70; if(Math.hypot(x-75,z-35)<9||Math.hypot(x+62,z-52)<10) continue; const ry=E.r()*6.28, c=Math.cos(ry), s=Math.sin(ry); body.push([x,.75,z,ry]); neck.push([x+s*.55,1.05,z+c*.55,ry,1,1,1,-.5]); for(const [a,b] of [[.18,.45],[-.18,.45],[.18,-.45],[-.18,-.45]]) legs.push([x+a*c+b*s,0,z-a*s+b*c,ry]); }
      inst(boxG(.42,.42,1.15),D,body,true); inst(boxG(.2,.55,.22),D,neck,true); inst(boxG(.08,.78,.08),D,legs,false); }
    // ---------- 오층탑(1426) — +z 남, 동금당 남쪽 ----------
    { const cx=75, cz=35; K.layer(0); tbox(cx,-.05,cz,13.2,1.0,13.2,J.ST,2.2);
      for(const [dx,dz,ry] of [[0,1,0],[0,-1,Math.PI],[1,0,Math.PI/2],[-1,0,-Math.PI/2]]){ const g=new T.Group(); g.position.set(cx+dx*6.6,0,cz+dz*6.6); g.rotation.y=ry; K.layer(0).add(g); K.cur=g; for(let k=0;k<3;k++) K.b(0,0,.2+k*.3,2.4,.95-k*.3,.32,J.ST2); K.cur=null; }
      const WS=[8.7,8.0,7.3,6.7,6.1], HS=[5.4,4.1,4.0,3.9,3.9], OV=[4.7,4.5,4.3,4.1,4.0], RH=[2.7,2.6,2.5,2.5,3.2];
      let y=1.0, top=0;
      WS.forEach((w,i)=>{ K.layer(Math.min(4,i)); const XC=grid(w,3);
        if(i>0){ K.b(cx,y-.05,cz,w+1.2,.26,w+1.2,OLD2); J.rail(cx,y+.21,cz,w+1.0,w+1.0,.62,OLD2,.8); }
        const S=story(cx,cz,y,XC,XC,HS[i],{s:1.35-i*.06,ov:OV[i],H:RH[i],cr:.27,cm:OLD,cm2:OLD2,f:['w','d','w'],b:['w','d','w'],r:['w','d','w'],l:['w','d','w'],ridge:false,hipEnd:.2,rsp:.38,sori:.8});
        if(i<4) y=S.yf(WS[i+1]/2+.7,0)-.1; else top=S.ye+RH[i]-.12; });
      K.layer(4); J.sorin(cx,top,cz,Math.max(14.5,50.1-top),J.BRZ); window.__kfTop=top; }
    // ---------- 동금당(1415) — 정면 7칸 × 측면 4칸 단층 우진각 ----------
    { const cx=70, cz=-15; K.layer(0); tbox(cx,-.05,cz,30,1.0,18,J.ST,2.2);
      { const g=new T.Group(); g.position.set(cx,0,cz+9); K.layer(0).add(g); K.cur=g; for(let k=0;k<3;k++) K.b(0,0,.2+k*.3,5,.95-k*.3,.32,J.ST2); K.cur=null; }
      K.layer(1); const XC=grid(24,7), ZC=grid(12,4);
      story(cx,cz,1.0,XC,ZC.slice(0,4).concat([ZC[4]]),6.4,{s:1.1,ov:3.6,H:5.2,dt:0,cr:.36,cm:OLD,cm2:OLD2,f:['o','d','d','d','d','d','o'],b:['w','w','w','d','w','w','w'],r:['w','r','r','w'],l:['w','r','r','w']});
      // 정면 한 칸 열린 툇간(벽 안쪽으로)
      K.b(cx,1.0,cz+3,23.4,.08,.2,OLD2); }
    // ---------- 중금당(2018) — 동서 37 · 남북 23 · 높이 21 m, 차양 + 우진각 ----------
    { const cx=0, cz=-10; K.layer(0); tbox(cx,-.05,cz,42,1.2,28,J.ST,2.2);
      { const g=new T.Group(); g.position.set(cx,0,cz+14); K.layer(0).add(g); K.cur=g; for(let k=0;k<4;k++) K.b(0,0,.2+k*.3,9,1.15-k*.28,.32,J.ST2); K.cur=null; }
      K.layer(1); mok(cx,cz,1.2,35,21,4.0,1.9,{cm:VER,nx:9,nz:5,H:1.4});
      K.layer(2); const XC=grid(27,7), ZC=grid(13,4);
      const U=story(cx,cz,1.2,XC,ZC,10.2,{s:1.2,ov:4.0,H:6.8,dt:0,cr:.42,cm:VER,cm2:VERD,ren:RENB,f:['r','r','d','d','d','r','r'],b:['r','r','r','r','r','r','r'],r:['r','d','d','r'],l:['r','d','d','r']});
      // 금빛 치미(용마루 양끝)
      for(const sx of [-1,1]){ const g=new T.Group(); g.position.set(cx+sx*(U.R/2+.1),U.ye+6.8-.4,cz); g.rotation.y=sx>0?Math.PI:0; K.layer(2).add(g); K.cur=g; K.b(0,0,0,.8,1.0,1.0,J.GD); K.b(.28,.9,0,.55,1.1,.7,J.GD); K.b(.5,1.8,0,.4,.7,.45,J.GD); K.cur=null; } }
    // ---------- 남원당(1741) — 팔각 원당(단순) ----------
    { const cx=-62, cz=52; K.layer(0); K.c(cx,0,cz,8.6,1.3,J.ST,8); K.layer(1); const r=6.2, h=5.6; K.c(cx,1.3,cz,r-.4,h,WH,8); const cl=[]; for(let i=0;i<8;i++){ const a=i/8*Math.PI*2+Math.PI/8; cl.push([cx+Math.cos(a)*r,1.3,cz+Math.sin(a)*r]); } inst(J.COL(.28,h,0),VER,cl);
      const og=new T.ConeGeometry(r+3.6,4.8,8,1,true); og.rotateY(Math.PI/8); og.translate(cx,1.3+h+2.2,cz); merge([og],KW); const ug=new T.ConeGeometry(r+3.6,4.8,8,1,true); ug.rotateY(Math.PI/8); ug.translate(cx,1.3+h+2.0,cz); const um=RU.clone(); um.side=T.BackSide; merge([ug],um,false); J.sorin(cx,1.3+h+4.4,cz,4.2,J.GD); }
    // 석등
    K.layer(0); J.toro(75,0,50,1.1,J.ST,0); J.toro(70,0,0,1.0,J.ST,0); J.toro(0,0,10,1.2,J.ST,1);
    tidy(1);

  }},
 brihadisvara:{dims:"비마나(본전 탑) 높이 약 60~66 m(자료마다 59.82·63.4·65.83 m) · 기단 한 변 약 30.18 m · 탑 몸 13단 · 꼭대기 돌 한 변 약 7.77 m · 회랑 마당 동서 약 240.8 × 남북 약 121.9 m · 1003~1010년",desc:"남인도 탄자부르에 있는 시바 사원으로, 촐라 왕조의 라자라자 1세가 1010년에 완성했어요. 화강암을 쌓은 본전 탑(비마나)이 60 m가 넘게 곧게 솟아, 당시 인도에서 가장 높은 사원 탑이었습니다. 탑은 13단으로 줄어드는 피라미드이고, 맨 위에는 한 변 약 7.8 m의 큰 돌판 위에 둥근 꼭대기 돌(시카라)과 금빛 칼라샤가 얹혀 있어요. 동쪽의 문탑(고푸람) 두 개를 지나면 긴 회랑으로 둘러싸인 마당이 나오고, 거대한 소 난디상이 앉은 정자에서 본전을 향해 축이 곧게 이어집니다. 1987년 '위대한 촐라 사원들'로 유네스코 세계유산이 되었어요.",feats:["13단으로 곧게 줄어드는 화강암 비마나 — 문탑보다 본전이 훨씬 높은 촐라 초기 배치","꼭대기의 큰 돌판과 팔각 시카라, 네 모서리의 난디 쌍, 금빛 칼라샤","동쪽 두 고푸람(바깥 케랄란타칸 문, 안쪽 라자라잔 문)에서 본전까지 곧은 동서 축","무게 약 25 t의 한 덩어리 난디상이 앉은 난디 만다파","동서 약 240 m 마당을 두른 기둥 회랑과 북쪽 수브라마니아·암만 사당"],see:["안쪽 고푸람을 지나 난디 만다파 너머로 처음 보이는 비마나","본전 벽의 두 층 벽감과 기둥 장식, 층마다 줄지은 작은 사당 모양","해 질 녘 붉게 물드는 화강암 탑과 넓은 마당"],plan:{"w":130,"d":330,"walls":[[-61,-120,122,3],[-61,117,50,3],[11,117,50,3],[-61,-120,3,240],[58,-120,3,240],[-15.1,-65.1,30.2,30.2],[-9,-35,18,40],[-7,28,14,14],[-15,112,30,16],[-17,196,34,18]],"notes":[[0,-50,"비마나"],[0,-15,"만다파"],[0,35,"난디 만다파"],[0,120,"라자라잔 문"],[0,205,"케랄란타칸 문"],[38,-25,"수브라마니아"],[40,35,"암만 사당"]],"grid":20},sec:{"h":63,"d":30,"steps":13},eye:{az:1.42,el:.06,dist:.42,cy:22,cx:0,cz:-40},thumb:{c:[0,-10],y:24,r:118,az:1.2,el:.22},build(K){
// 출처: 위키백과 영문 「Brihadisvara Temple」(1003~1010 라자라자 1세, 화강암, 비마나 59.82/63.4/65.83 m로 자료 갈림, 기단 30.18 m 정사각, 16층 중 13단 줄어드는 사각, 꼭대기 돌 80 t·7.77 m, 시카라 25 t, 스투피 3.81 m, 모서리 난디 쌍, 마당 240.79 × 121.92 m, 회랑 둘레 약 450 m, 동향, 바깥 케랄란타칸 문·안쪽 라자라잔 문(약 100 m 앞), 바깥 문 5층 약 30 m, 난디 약 25 t, 난디 만다파→무카→마하 만다파→안타랄라→성소 순서, 1777 프랑스군 요새 벽, 해자 메움, 유네스코 1987) · Incredible India 「Brihadeeswarar Temple」 · 고푸람 높이 표 — wikiwand 「List of tallest gopurams」(비마나 216 ft)
// 추정: 기단 벽 높이(약 16 m, 두 층)·단 높이, 13단 각 폭(30 → 8.6 m 곧게), 시카라 크기, 만다파 길이·폭·높이, 난디 만다파 크기·위치, 비마나 위치(마당 서쪽 3분의 1), 라자라잔 문(3층 약 24 m)·케랄란타칸 문 크기와 거리, 회랑 높이, 수브라마니아·암만 사당 크기·위치, 해자·요새 벽·마을·야자수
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

    { const LM=[K.M.leaf1,K.M.leaf2,K.M.leaf3,K.M.trunk]; K.life.children.slice().forEach(o=>{ if(o.isMesh&&LM.includes(o.material)) o.visible=false; }); }
    // ---- 드라비다 공용(이 build 안에서만): 고푸람(층마다 줄어드는 몸체 + 작은 사당 줄 + 꼭대기 원통 볼트 지붕·칼라샤) ----
    const DR=(()=>{ const D={};
      const tbG=(x,y,z,w,h,d,tm)=>{ const g=new T.BoxGeometry(w,h,d); const uv=g.attributes.uv; const dims=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]]; for(let f=0;f<6;f++) for(let i=0;i<4;i++){ const k=f*4+i; uv.setXY(k,uv.getX(k)*dims[f][0]/tm,uv.getY(k)*dims[f][1]/tm); } g.translate(x,y+h/2,z); return g; };
      // 고푸람: 긴 축 x, 문 통로 z. W×Dp 기단 폭·깊이, H 전체 높이, n 층, o:{hb 기단 높이, top 꼭대기 폭 비, cc 오목 지수, mat 돌, pm 층 재질 배열/함수, kal 칼라샤 수, ry}
      D.gopuram=(cx,cz,W,Dp,H,n,o)=>{ o=o||{}; const g=new T.Group(); g.position.set(cx,0,cz); if(o.ry) g.rotation.y=o.ry; (K.cur||K.layer(0)).add(g); const prev=K.cur; K.cur=g;
        const hb=o.hb||H*.22, hv=o.hv||H*.12, top=o.top||.42, tD=o.tD||.5, cc=o.cc||1, ST=o.mat, DK=K.col(0x1c1714,{roughness:.9});
        // 기단(두 단 몰딩) + 문 통로(어두운 면)
        tbox(0,0,0,W,hb*.18,Dp+.6,ST,2); tbox(0,hb*.18,0,W-.8,hb*.82,Dp,ST,2.4); K.b(0,hb*.98,0,W+.4,.45,Dp+.4,ST);
        const dw=Math.min(W*.24,5.5), dh=hb*.78; for(const s of [-1,1]) K.b(0,0,s*(Dp/2+.02),dw,dh,.1,DK);
        const pil=[]; for(let i=0;i<=8;i++){ const x=-W/2+.4+(W-.8)*i/8; if(Math.abs(x)<dw/2+.6) continue; for(const s of [-1,1]) pil.push([x,hb*.18,s*(Dp/2+.05)]); } inst(boxG(.55,hb*.8,.25),ST,pil);
        // 층
        const BUCK=new Map(); const addG=(m,g)=>{ if(!BUCK.has(m)) BUCK.set(m,[]); BUCK.get(m).push(g); }; const hs=(H-hb-hv)/n; const ws=t=>W*(top+(1-top)*Math.pow(1-t,cc)), ds=t=>Dp*(tD+(1-tD)*Math.pow(1-t,cc)); const kut=[], sal=[], bh=[]; let y=hb+.45;
        for(let i=0;i<n;i++){ const t0=i/n, t1=(i+1)/n, w=ws(t0), d=ds(t0), w1=ws(t1), d1=ds(t1); const m=typeof o.pm==='function'?o.pm(i):(o.pm||ST);
          addG(m,tbG(0,y,0,w*(o.bw||.9),hs*(o.bh||.62),d*((o.bw||.9)-.02),o.tm||3)); // 몸
          addG(o.cm||m,tbG(0,y+hs*(o.bh||.62),0,w+(o.cw||0),hs*.12,d+(o.cw||0),o.tm||3)); // 처마 띠
          addG(m,tbG(0,y,0,w*.36,hs*(o.bh||.62),d*.92+.4,o.tm||3)); // 가운데 돌출(문 축)
          // 처마 위 작은 사당 줄: 모서리 쿠타(네모), 사이 살라(가로 원통)
          const yy=y+hs*((o.bh||.62)+.12), ks=Math.min(hs*(o.ks||.5),1.6); for(const sx of [-1,1]) for(const sz of [-1,1]) kut.push([sx*(w1/2+.2),yy,sz*(d1/2+.15),0,ks*1.1,ks,ks*1.1]);
          const nn=Math.max(1,Math.round((w1-ks*2)/(ks*2.2))); for(let k=0;k<nn;k++){ const x=-w1/2+ks*1.4+(w1-ks*2.8)*(k+.5)/nn; for(const sz of [-1,1]) sal.push([x,yy,sz*(d1/2+.15),0,ks*1.5,ks*.85,ks*.9]); }
          for(const sx of [-1,1]) for(let k=0;k<2;k++) sal.push([sx*(w1/2+.15),yy,-d1/4+d1/2*k,Math.PI/2,ks*1.2,ks*.85,ks*.9]);
          y+=hs; }
        BUCK.forEach((gs,m)=>merge(gs,m));
        const kg=boxG(1,1,1); const sk=new T.CylinderGeometry(.5,.5,1,10,1,false,0,Math.PI); sk.rotateZ(Math.PI/2); sk.rotateY(Math.PI/2); sk.translate(0,.5,0); const sg=E.mergeG([(()=>{ const b=new T.BoxGeometry(1,.5,1); b.translate(0,.25,0); return b; })(),(()=>{ const c=new T.CylinderGeometry(.5,.5,1,8,1,false,0,Math.PI); c.rotateZ(Math.PI/2); c.scale(1,.9,1); c.translate(0,.5,0); return c; })()]);
        inst(kg,o.km||ST,kut); inst(sg,o.km||ST,sal);
        // 꼭대기 볼트 지붕(살라) + 칼라샤
        const wt=ws(1), dt=ds(1); K.b(0,y,0,wt+.4,.5,dt+.4,o.cm||ST);
        const vg=new T.CylinderGeometry(dt*.55,dt*.55,wt,16,1,false,0,Math.PI); vg.rotateZ(Math.PI/2); vg.scale(1,hv/(dt*.55),1); vg.translate(0,y+.5,0); merge([vg],o.vm||o.cm||ST);
        for(const s of [-1,1]){ const eg=new T.CircleGeometry(dt*.55,16,0,Math.PI); eg.scale(1,hv/(dt*.55),1); eg.rotateY(Math.PI/2); eg.translate(s*wt/2,y+.5,0); merge([eg],o.vm||o.cm||ST); const ar=new T.TorusGeometry(dt*.6,.22,6,16,Math.PI); ar.scale(1,hv/(dt*.6),1); ar.rotateY(Math.PI/2); ar.translate(s*(wt/2+.1),y+.5,0); merge([ar],o.vm||o.cm||ST); }
        const kc=o.kal||5, kl=[]; for(let k=0;k<kc;k++){ const x=-wt/2+.8+(wt-1.6)*k/Math.max(1,kc-1); kl.push([x,y+.5+hv,0]); } const kgeo=E.mergeG([cylG(.32,.5,8,.45),(()=>{ const s=new T.SphereGeometry(.38,8,6); s.translate(0,.75,0); return s; })(),(()=>{ const c=new T.ConeGeometry(.16,1.2,6); c.translate(0,1.4,0); return c; })()]); inst(kgeo,o.gm||K.col(0xc9a24a,{metalness:.55,roughness:.4}),kl);
        K.cur=prev; return y+.5+hv; };
      return D; })();

    const GR=E.tmat(E.wallTex('br_gr','#b39470',['#a8865f','#bf9f78','#9c7b56','#c4a985','#ae8e69','#8f7152'],46,70,150),0xb39470);
    const GR2=E.tmat(E.wallTex('br_gr2','#a88762',['#9c7b56','#b6936c','#8f7152','#a5845e'],38,50,110),0xa88762);
    const GS=K.col(0xae8d68,{roughness:.92}), GD2=K.col(0x8a6c4c,{roughness:.95}), DK=K.col(0x221a14,{roughness:.9}), GOLD=K.col(0xd2a84a,{metalness:.6,roughness:.35}), NB=K.col(0x3a3532,{roughness:.6});
    const PAVE=K.col(0xcbbba0,{roughness:.95}), LAWN=K.col(0x7f9a55,{roughness:1});
    // ---------- 0: 지형·마을·해자·야자수 ----------
    K.layer(0); E.own();
    { const hf=(x,z)=>{ let h=(E.fbm(x*.01,z*.01,3)-.5)*1.2*E.ss((Math.hypot(x,z*.5)-170)/90); if(x>-100&&x<100&&z>-170&&z<240) h=Math.min(h,-.04); return h; };
      const TR=E.terrain(0,0,0,0,E.axis(2400,140,4.0,0),E.axis(2400,140,4.0,30),hf,(x,z,h,ny)=>{ const n=E.vn(x*.02,z*.02); return n<.5?[.52,.52,.36]:[.58,.55,.4]; });
      // 마을(낮은 흰·황토 집) — 동쪽 앞·남북, 카메라 쐐기 비움
      const cty=[]; for(let i=0;i<900;i++){ const x=-900+E.r()*1800, z=-700+E.r()*1500; if(x>-125&&x<125&&z>-200&&z<260) continue; const a=Math.atan2(z-(-30),x); if(Math.hypot(x,z+30)<420&&a>.9&&a<2.2) continue; const w=6+E.r()*9, d=6+E.r()*10, hh=3+E.r()*7; cty.push([x,0,z,E.r()<.5?0:Math.PI/2,w,hh,d]); }
      const cm=new T.MeshStandardMaterial({color:0xffffff,roughness:.9}); const im=inst(boxG(1,1,1),cm,cty,false,K.life); const c=new T.Color(); const pal=[0xe8dfcf,0xd9c7a6,0xcfd6d0,0xe2c9a8,0xf0ebe0,0xc9b597]; cty.forEach((_,i)=>{ c.setHex(pal[i%pal.length]).convertSRGBToLinear(); im.setColorAt(i,c); }); im.instanceColor.needsUpdate=true;
      // 야자수·나무
      E.forest(E.scatter(-900,900,-700,800,16,()=>0,(x,z)=>{ if(x>-125&&x<125&&z>-200&&z<260) return false; const a=Math.atan2(z+30,x); if(Math.hypot(x,z+30)<420&&a>.9&&a<2.2) return false; return E.r()<.35; },()=>10+E.r()*6,()=>0),{trunks:true});
      // 코코야자(줄기 + 늘어진 잎 7장, 인스턴스)
      { const lf=[]; for(let k=0;k<7;k++){ const g=new T.ConeGeometry(.55,4.2,4,1); g.scale(1,1,.22); g.translate(0,2.1,0); g.rotateX(Math.PI/2+.35); g.rotateY(k/7*Math.PI*2); g.translate(0,0,0); lf.push(g); } const crown=E.mergeG(lf); const tr=new T.CylinderGeometry(.16,.24,1,6); tr.translate(0,.5,0);
        const pt=[], pc=[]; for(let i=0;i<160;i++){ const s=E.r()<.5?-1:1; let x, z; if(i<70){ x=s*(68+E.r()*20); z=-160+E.r()*390; } else { x=-500+E.r()*1000; z=-450+E.r()*900; if(x>-125&&x<125&&z>-200&&z<260) continue; const a=Math.atan2(z+30,x); if(Math.hypot(x,z+30)<420&&a>.9&&a<2.2) continue; } const h=10+E.r()*7, lean=(E.r()-.5)*.12; pt.push([x,0,z,0,1,h,1,lean]); pc.push([x+Math.sin(lean)*0,h,z,E.r()*6.28,1,1,1]); }
        inst(tr,K.col(0x7a6a55,{roughness:.95}),pt,false,K.life); inst(crown,K.col(0x4f7a35,{roughness:.9,side:T.DoubleSide}),pc,false,K.life); }
      // 해자(서·남·북, 동쪽은 메워진 길)
      const W2=E.WATER; for(const [x,z,w,d] of [[0,-158,200,18],[-92,30,16,360],[92,30,16,360]]){ const m=new T.Mesh(new T.PlaneGeometry(w,d),W2); m.rotation.x=-Math.PI/2; m.position.set(x,-.6,z); K.life.add(m); K.life.add((()=>{ const b=new T.Mesh(new T.BoxGeometry(w+2,1.2,d+2),K.col(0x8f7a5c,{roughness:1})); b.position.set(x,-1.25,z); return b; })()); }
      // 요새 벽(1777, 낮은 벽돌·돌 벽)
      const fw=[]; for(const [x,z,w,d] of [[0,-147,170,2.5],[-80,30,2.5,350],[80,30,2.5,350],[-50,205,58,2.5],[50,205,58,2.5]]) fw.push(bx(x,0,z,w,5,d)); merge(fw,K.col(0x9a7e5e,{roughness:.95}),false,K.life);
    }
    // 마당 바닥: 돌 포장 + 잔디 칸
    K.b(0,-.05,0,118,.08,238,PAVE); for(const [x,z,w,d] of [[-36,-5,40,90],[36,-5,40,90],[-36,80,40,60],[36,80,40,60],[-38,-90,34,50],[38,-90,34,50]]) K.b(x,.03,z,w,.05,d,LAWN);
    K.b(0,-.05,162,24,.08,84,PAVE);
    // ---------- 1: 회랑(마당 둘레 기둥 회랑) ----------
    K.layer(1);
    { const cl=[], wl=[], rf=[]; const H=5.2, Dd=6; const run=(x0,z0,x1,z1,nx,nz)=>{ const L=Math.hypot(x1-x0,z1-z0), n=Math.round(L/3.6); const ux=(x1-x0)/L, uz=(z1-z0)/L; for(let i=0;i<=n;i++){ const t=i/n*L; cl.push([x0+ux*t-nx*(Dd-.6),.6,z0+uz*t-nz*(Dd-.6)]); }
        const cx=(x0+x1)/2, cz=(z0+z1)/2; const along=Math.abs(ux)>.5; wl.push(bx(cx,0,cz,along?L:1.2,H+.6,along?1.2:L)); rf.push(bx(cx-nx*Dd/2,H+.6,cz-nz*Dd/2,along?L+1:Dd+1,.8,along?Dd+1:L+1)); rf.push(bx(cx-nx*Dd/2,0,cz-nz*Dd/2,along?L:Dd,.6,along?Dd:L)); };
      run(-60,-119,60,-119,0,-1); run(-60,-119,-60,119,-1,0); run(60,-119,60,119,1,0); run(-60,119,-16,119,0,1); run(16,119,60,119,0,1);
      inst(boxG(.6,H,.6),GS,cl); merge(wl,GR2); merge(rf,GD2); }
    // ---------- 비마나(본전 탑) ----------
    const cx=0, cz=-50;
    K.layer(2);
    { // 기단·두 층 벽(벽감·기둥)
      tbox(cx,0,cz,33.4,1.4,33.4,GR2,2.4); tbox(cx,1.4,cz,31.6,2.0,31.6,GR,2.4); const y1=3.4;
      tbox(cx,y1,cz,30.2,6.0,30.2,GR,2.4); K.b(cx,y1+6.0,cz,31.6,.9,31.6,GS); tbox(cx,y1+6.9,cz,29.6,5.4,29.6,GR,2.4); K.b(cx,y1+12.3,cz,31.2,.9,31.2,GS);
      const pr=[], ni=[], pi=[]; for(const [nx,nz] of [[0,1],[0,-1],[1,0],[-1,0]]){ for(const [c0,wd,pp] of [[0,10,1.3],[-11.5,4.2,.7],[11.5,4.2,.7]]){ const X=cx+nx*(15.1+pp/2)+(nz?c0:0), Z=cz+nz*(15.1+pp/2)+(nx?c0:0); pr.push(bx(X,y1,Z,nz?wd:pp,13.2,nz?pp:wd)); }
        for(let k=-6;k<=6;k++){ const off=k*2.25; const X=cx+nx*15.3+(nz?off:0), Z=cz+nz*15.3+(nx?off:0); if(k%2===0){ pi.push(bx(X+nx*.9*(Math.abs(off)<5?1.3:Math.abs(off)>9&&Math.abs(off)<14?.7:0),y1+.3,Z+nz*.9*(Math.abs(off)<5?1.3:Math.abs(off)>9&&Math.abs(off)<14?.7:0),nz?.5:.5,5.4,nz?.5:.5)); pi.push(bx(X+nx*.9*(Math.abs(off)<5?1.3:Math.abs(off)>9&&Math.abs(off)<14?.7:0),y1+7.2,Z+nz*.9*(Math.abs(off)<5?1.3:Math.abs(off)>9&&Math.abs(off)<14?.7:0),.5,4.8,.5)); } else if(Math.abs(off)<14){ const pp=Math.abs(off)<5?1.3:Math.abs(off)>9?.7:0; ni.push(bx(X+nx*(pp+.86),y1+1.2,Z+nz*(pp+.86),nz?1.3:.1,3.4,nz?.1:1.3)); ni.push(bx(X+nx*(pp+.86),y1+8.0,Z+nz*(pp+.86),nz?1.3:.1,3.0,nz?.1:1.3)); } } }
      merge(pr,GR); merge(pi,GS); merge(ni,DK);
      // 문(동쪽): 만다파와 이어짐 — 13단 피라미드
      let y=y1+13.2; const N=13, yT=51.6, wB=28.0, wT=8.4, hs=(yT-y)/N; const kut=[], sal=[], bhd=[], crn=[];
      for(let i=0;i<N;i++){ const t0=i/N, t1=(i+1)/N; const w=wB+(wT-wB)*t0, w1=wB+(wT-wB)*t1;
        tbox(cx,y,cz,w-.8,hs*.6,w-.8,GR,2.4); K.b(cx,y+hs*.6,cz,w+.3,hs*.14,w+.3,GS);
        for(const [nx,nz] of [[0,1],[0,-1],[1,0],[-1,0]]) bhd.push(bx(cx+nx*(w/2-.2),y,cz+nz*(w/2-.2),nz?w*.3:.9,hs*.6,nz?.9:w*.3));
        const yy=y+hs*.74, ks=Math.min(hs*.55,1.5); for(const sx of [-1,1]) for(const sz of [-1,1]) kut.push([cx+sx*(w1/2+.2),yy,cz+sz*(w1/2+.2),0,ks*1.15,ks*.9,ks*1.15]);
        const nn=Math.max(1,Math.round((w1-ks*2.4)/(ks*2.3))); for(let k=0;k<nn;k++){ const a=-w1/2+ks*1.5+(w1-ks*3)*(k+.5)/nn; for(const [nx,nz] of [[0,1],[0,-1],[1,0],[-1,0]]) sal.push([cx+nx*(w1/2+.2)+(nz?a:0),yy,cz+nz*(w1/2+.2)+(nx?a:0),nz?0:Math.PI/2,ks*1.5,ks*.8,ks*.85]); }
        y+=hs; }
      merge(bhd,GR);
      const domeTop=E.mergeG([(()=>{ const b=new T.BoxGeometry(1,.55,1); b.translate(0,.275,0); return b; })(),(()=>{ const c=new T.CylinderGeometry(.5,.5,1,8,1,false,0,Math.PI); c.rotateZ(Math.PI/2); c.scale(1,.75,1); c.translate(0,.55,0); return c; })()]);
      const kutG=E.mergeG([(()=>{ const b=new T.BoxGeometry(1,.55,1); b.translate(0,.275,0); return b; })(),(()=>{ const s=new T.SphereGeometry(.55,8,5,0,Math.PI*2,0,Math.PI/2); s.translate(0,.55,0); return s; })()]);
      inst(kutG,GS,kut); inst(domeTop,GS,sal);
      // 꼭대기 돌판(7.77 m) · 난디 쌍 · 팔각 시카라 · 칼라샤
      K.b(cx,y,cz,8.6,.9,8.6,GS); tbox(cx,y+.9,cz,7.8,1.1,7.8,GR,2.4); const yc=y+2.0;
      for(const sx of [-1,1]) for(const sz of [-1,1]) for(const k of [-1,1]){ const X=cx+sx*3.3+(k*.6), Z=cz+sz*3.3; K.b(X,yc,Z,.7,.9,1.4,GS); K.b(X,yc+.6,Z+(sz>0?.5:-.5),.45,.6,.45,GS); }
      const pts=[]; const R=4.4, HH=6.6; for(let k=0;k<=12;k++){ const t=k/12; let r; if(t<.12) r=R*(.78+t*.8); else r=R*Math.sin(Math.min(1,(1-t)/.88)*Math.PI/2)*1.0+R*.0; pts.push(new T.Vector2(Math.max(.25,r),t*HH)); }
      const sg=new T.LatheGeometry(pts,8); sg.rotateY(Math.PI/8); sg.translate(cx,yc,cz); merge([sg],GR);
      const st=E.mergeG([cylG(.55,.6,10,.8),(()=>{ const s=new T.SphereGeometry(.7,10,8); s.translate(0,1.1,0); return s; })(),(()=>{ const c=new T.ConeGeometry(.3,1.9,8); c.translate(0,2.6,0); return c; })()]); st.translate(cx,yc+HH-.3,cz); merge([st],GOLD);
    }
    // ---------- 만다파(동쪽으로 이어진 무카·마하·아르다) ----------
    K.layer(1);
    { const z0=-35, z1=8; tbox(0,0,(z0+z1)/2,22,3.4,z1-z0,GR2,2.4); tbox(0,3.4,(z0+8+z1)/2-4,19,8.6,z1-z0-8,GR,2.4); K.b(0,12,(z0+z1)/2-4,20.4,.8,z1-z0-6,GS);
      const pa=[]; for(let z=z0+2;z<z1-6;z+=2.4) for(const s of [-1,1]) pa.push([s*10.3,12.8,z,0,1.2,1.1,1.6]); for(let x=-9;x<=9;x+=2.4) pa.push([x,12.8,z1-6.2,0,1.6,1.1,1.2]); inst(boxG(1,1,1),GS,pa);
      // 무카 만다파 앞(동쪽) 열린 기둥칸 + 양옆 계단
      const cl=[]; for(let x=-6;x<=6;x+=3) for(const z of [z1-6,z1-3,z1]) cl.push([x,3.4,z]); inst(boxG(.7,6.2,.7),GS,cl); K.b(0,9.6,z1-3,15,1,8,GS);
      for(const s of [-1,1]) for(let k=0;k<10;k++) K.b(s*(11.6+k*.42),0,z1-2,.42,3.4-k*.34,4,GR2);
      for(const s of [-1,1]){ K.b(s*2.6,3.4,z1+.3,1.6,3.6,1.6,GS); K.b(s*2.6,7,z1+.3,1.1,1.2,1.1,GS); }
      K.b(0,3.4,z1-5.98,4,5,.1,DK); }
    // ---------- 난디 만다파 ----------
    { const cz2=35; K.layer(1); tbox(0,0,cz2,15,1.8,15,GR2,2.4); const cl=[]; for(const x of [-6,-2,2,6]) for(const z of [-6,-2,2,6]) if(Math.abs(x)>3||Math.abs(z)>3) cl.push([x,1.8,cz2+z]); inst(boxG(.8,6.4,.8),GS,cl);
      K.b(0,8.2,cz2,15.6,.9,15.6,GS); const pa=[]; for(let k=-6;k<=6;k+=2) for(const s of [-1,1]){ pa.push([k,9.1,cz2+s*7.2,0,1.2,1.0,1.0]); pa.push([s*7.2,9.1,cz2+k,0,1.0,1.0,1.2]); } inst(boxG(1,1,1),GS,pa);
      // 난디상(약 5.9 × 2.6 × 3.7 m, 서쪽 본전을 봄)
      K.b(0,1.8,cz2,2.6,1.0,5.6,NB); K.b(0,2.8,cz2+.4,2.4,1.5,4.6,NB); K.b(0,3.9,cz2-2.2,1.3,1.8,1.6,NB); K.b(0,4.6,cz2-2.9,1.0,.9,1.1,NB); K.b(0,4.3,cz2-.9,1.1,.9,1.0,NB); }
    // ---------- 고푸람 두 개(동쪽) ----------
    K.layer(1);
    DR.gopuram(0,120,30,16,24,3,{hb:9,top:.5,tD:.55,mat:GR,km:GS,cm:GS,tm:2.4,kal:5,gm:GOLD});
    DR.gopuram(0,205,34,18,30,5,{hb:9.5,top:.45,tD:.5,mat:GR,km:GS,cm:GS,tm:2.4,kal:5,gm:GOLD});
    // 길: 두 문 사이
    // ---------- 북쪽 사당(수브라마니아·암만, 단순) ----------
    K.layer(1);
    { const sx=38, sz=-25; tbox(sx,0,sz,12,2,12,GR2,2.4); tbox(sx,2,sz,10,6,10,GR,2.4); let y=8; for(let i=0;i<4;i++){ const w=9.4-i*1.6; tbox(sx,y,sz,w,1.4,w,GR,2.4); K.b(sx,y+1.4,sz,w+.4,.35,w+.4,GS); y+=1.75; } const g=new T.SphereGeometry(1.8,8,6,0,Math.PI*2,0,Math.PI/2); g.translate(sx,y,sz); merge([g],GR); K.c(sx,y+1.6,sz,.4,1.4,GOLD,8); tbox(sx,0,sz+11,9,6,10,GR2,2.4); }
    { const sx=40, sz=35; tbox(sx,0,sz,14,1.6,22,GR2,2.4); tbox(sx,1.6,sz-4,10,6.4,10,GR,2.4); K.b(sx,8,sz-4,11,.6,11,GS); const g=new T.SphereGeometry(2.4,8,6,0,Math.PI*2,0,Math.PI/2); g.translate(sx,8.6,sz-4); merge([g],GR); const cl=[]; for(const x of [-5,-1.7,1.7,5]) for(const z of [3,7,10.5]) cl.push([sx+x,1.6,sz+z]); inst(boxG(.6,5,.6),GS,cl); K.b(sx,6.6,sz+7,12,.7,9,GS); }
    tidy(1);

  }},
 meenakshi:{dims:"담장 안 약 6.5 ha(약 70만 제곱피트) · 고푸람 14개(대부분 45~50 m) · 가장 높은 남쪽 고푸람 약 51.9 m(170 ft) · 지금 모습은 주로 16~17세기 나야크 왕조",desc:"남인도 마두라이 한가운데에 있는 미낙시(파르바티)와 순다레스와라(시바)의 사원이에요. 7세기부터 이어진 성지지만 지금 보이는 모습은 대부분 16~17세기 나야크 왕조 때 지은 것입니다. 높은 담장 네 면에 선 거대한 문탑(고푸람)을 포함해 고푸람이 14개나 되고, 가장 높은 남쪽 고푸람은 약 52 m예요. 고푸람마다 신과 악마를 빚은 회반죽 조각 수천 개가 원색으로 칠해져 있고, 약 12년마다 다시 칠합니다. 안쪽에는 금빛 연꽃 연못과 두 성소, 북동쪽의 천 기둥 회랑이 있어요.",feats:["네 방향 담장 가운데 선 거대한 고푸람 — 위로 갈수록 오목하게 좁아지는 실루엣과 꼭대기 원통 지붕·칼라샤","남쪽 고푸람(약 51.9 m) — 사원에서 가장 높고, 조각 1,500개가 넘음","원색으로 칠한 회반죽 신상이 층마다 빽빽이 줄지은 표면(약 12년마다 다시 칠함)","남쪽의 금빛 연꽃 연못과 둘레 기둥 회랑","가운데 순다레스와라·미낙시 두 성소의 금빛 비마나, 북동쪽 천 기둥 회랑"],see:["금빛 연꽃 연못 너머로 보이는 남쪽 고푸람","가까이에서 본 고푸람 층마다의 원색 조각 무리","도시 지붕 위로 사방에서 솟은 고푸람들"],plan:{"w":260,"d":250,"walls":[[-125,-120,250,3],[-125,117,250,3],[-125,-120,3,240],[122,-120,3,240],[-6,111,32,18],[-6,-129,32,18],[116,-15,18,30],[-134,-15,18,30],[-80,-30,50,60],[-20,-60,100,74],[-70,42,50,37],[52,-110,60,44]],"notes":[[10,120,"남쪽 고푸람"],[10,-120,"북쪽"],[125,0,"동쪽"],[-125,0,"서쪽"],[-55,0,"미낙시 성소"],[30,-23,"순다레스와라 성소"],[-45,60,"금빛 연꽃 연못"],[82,-88,"천 기둥 회랑"]],"grid":20},sec:{"h":52,"d":33,"steps":9},eye:{az:1.66,el:.05,dist:.38,cy:24,cx:6,cz:110},thumb:{c:[0,20],y:20,r:205,az:1.2,el:.3},build(K){
// 출처: Smarthistory 「The Meenakshi Temple at Madurai」(약 70만 ft², 고푸람 14개·대략 동서남북 방향, 바깥으로 갈수록 높아짐, 가장 높은 것 약 170 ft, 원색 회반죽 신상·약 12년마다 다시 칠함, 가장 높은 고푸람 조각 1,500개 이상, 두 성소 가운데·금빛 꼭대기, 금빛 연꽃 연못은 남쪽, 천 기둥 회랑은 북동쪽, 지금 모습 16~17세기 나야크) · wikiwand 「List of tallest gopurams」(남쪽 고푸람 51.9 m, 고푸람 14개 대부분 45~50 m) · Incredible India 「Meenakshi Amman Temple」(고푸람 14개 45~50 m, 천 기둥 회랑, 음악 기둥) — 위키백과 영문 「Meenakshi Temple」은 이번에 열지 못함
// 추정: 담장 크기(약 250 × 240 m — 면적에서 역산), 고푸람 기단 크기·층수(바깥 네 개 9층, 안쪽 5~7층)·정확한 위치(가운데에서 조금 비낀 것 무시), 동·서·북 고푸람 높이(45~50 m 범위 안에서), 두 성소와 안쪽 담·작은 고푸람의 위치·크기, 연못 크기(약 50 × 37 m)·위치, 천 기둥 회랑 크기, 덮인 회랑 지붕, 둘레 거리·도시 블록, 칠 색(일반적인 원색 조합 — 조각 하나하나는 무늬로 대신)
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

    { const LM=[K.M.leaf1,K.M.leaf2,K.M.leaf3,K.M.trunk]; K.life.children.slice().forEach(o=>{ if(o.isMesh&&LM.includes(o.material)) o.visible=false; }); }
    // ---- 드라비다 공용(이 build 안에서만): 고푸람(층마다 줄어드는 몸체 + 작은 사당 줄 + 꼭대기 원통 볼트 지붕·칼라샤) ----
    const DR=(()=>{ const D={};
      const tbG=(x,y,z,w,h,d,tm)=>{ const g=new T.BoxGeometry(w,h,d); const uv=g.attributes.uv; const dims=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]]; for(let f=0;f<6;f++) for(let i=0;i<4;i++){ const k=f*4+i; uv.setXY(k,uv.getX(k)*dims[f][0]/tm,uv.getY(k)*dims[f][1]/tm); } g.translate(x,y+h/2,z); return g; };
      // 고푸람: 긴 축 x, 문 통로 z. W×Dp 기단 폭·깊이, H 전체 높이, n 층, o:{hb 기단 높이, top 꼭대기 폭 비, cc 오목 지수, mat 돌, pm 층 재질 배열/함수, kal 칼라샤 수, ry}
      D.gopuram=(cx,cz,W,Dp,H,n,o)=>{ o=o||{}; const g=new T.Group(); g.position.set(cx,0,cz); if(o.ry) g.rotation.y=o.ry; (K.cur||K.layer(0)).add(g); const prev=K.cur; K.cur=g;
        const hb=o.hb||H*.22, hv=o.hv||H*.12, top=o.top||.42, tD=o.tD||.5, cc=o.cc||1, ST=o.mat, DK=K.col(0x1c1714,{roughness:.9});
        // 기단(두 단 몰딩) + 문 통로(어두운 면)
        tbox(0,0,0,W,hb*.18,Dp+.6,ST,2); tbox(0,hb*.18,0,W-.8,hb*.82,Dp,ST,2.4); K.b(0,hb*.98,0,W+.4,.45,Dp+.4,ST);
        const dw=Math.min(W*.24,5.5), dh=hb*.78; for(const s of [-1,1]) K.b(0,0,s*(Dp/2+.02),dw,dh,.1,DK);
        const pil=[]; for(let i=0;i<=8;i++){ const x=-W/2+.4+(W-.8)*i/8; if(Math.abs(x)<dw/2+.6) continue; for(const s of [-1,1]) pil.push([x,hb*.18,s*(Dp/2+.05)]); } inst(boxG(.55,hb*.8,.25),ST,pil);
        // 층
        const BUCK=new Map(); const addG=(m,g)=>{ if(!BUCK.has(m)) BUCK.set(m,[]); BUCK.get(m).push(g); }; const hs=(H-hb-hv)/n; const ws=t=>W*(top+(1-top)*Math.pow(1-t,cc)), ds=t=>Dp*(tD+(1-tD)*Math.pow(1-t,cc)); const kut=[], sal=[], bh=[]; let y=hb+.45;
        for(let i=0;i<n;i++){ const t0=i/n, t1=(i+1)/n, w=ws(t0), d=ds(t0), w1=ws(t1), d1=ds(t1); const m=typeof o.pm==='function'?o.pm(i):(o.pm||ST);
          addG(m,tbG(0,y,0,w*(o.bw||.9),hs*(o.bh||.62),d*((o.bw||.9)-.02),o.tm||3)); // 몸
          addG(o.cm||m,tbG(0,y+hs*(o.bh||.62),0,w+(o.cw||0),hs*.12,d+(o.cw||0),o.tm||3)); // 처마 띠
          addG(m,tbG(0,y,0,w*.36,hs*(o.bh||.62),d*.92+.4,o.tm||3)); // 가운데 돌출(문 축)
          // 처마 위 작은 사당 줄: 모서리 쿠타(네모), 사이 살라(가로 원통)
          const yy=y+hs*((o.bh||.62)+.12), ks=Math.min(hs*(o.ks||.5),1.6); for(const sx of [-1,1]) for(const sz of [-1,1]) kut.push([sx*(w1/2+.2),yy,sz*(d1/2+.15),0,ks*1.1,ks,ks*1.1]);
          const nn=Math.max(1,Math.round((w1-ks*2)/(ks*2.2))); for(let k=0;k<nn;k++){ const x=-w1/2+ks*1.4+(w1-ks*2.8)*(k+.5)/nn; for(const sz of [-1,1]) sal.push([x,yy,sz*(d1/2+.15),0,ks*1.5,ks*.85,ks*.9]); }
          for(const sx of [-1,1]) for(let k=0;k<2;k++) sal.push([sx*(w1/2+.15),yy,-d1/4+d1/2*k,Math.PI/2,ks*1.2,ks*.85,ks*.9]);
          y+=hs; }
        BUCK.forEach((gs,m)=>merge(gs,m));
        const kg=boxG(1,1,1); const sk=new T.CylinderGeometry(.5,.5,1,10,1,false,0,Math.PI); sk.rotateZ(Math.PI/2); sk.rotateY(Math.PI/2); sk.translate(0,.5,0); const sg=E.mergeG([(()=>{ const b=new T.BoxGeometry(1,.5,1); b.translate(0,.25,0); return b; })(),(()=>{ const c=new T.CylinderGeometry(.5,.5,1,8,1,false,0,Math.PI); c.rotateZ(Math.PI/2); c.scale(1,.9,1); c.translate(0,.5,0); return c; })()]);
        inst(kg,o.km||ST,kut); inst(sg,o.km||ST,sal);
        // 꼭대기 볼트 지붕(살라) + 칼라샤
        const wt=ws(1), dt=ds(1); K.b(0,y,0,wt+.4,.5,dt+.4,o.cm||ST);
        const vg=new T.CylinderGeometry(dt*.55,dt*.55,wt,16,1,false,0,Math.PI); vg.rotateZ(Math.PI/2); vg.scale(1,hv/(dt*.55),1); vg.translate(0,y+.5,0); merge([vg],o.vm||o.cm||ST);
        for(const s of [-1,1]){ const eg=new T.CircleGeometry(dt*.55,16,0,Math.PI); eg.scale(1,hv/(dt*.55),1); eg.rotateY(Math.PI/2); eg.translate(s*wt/2,y+.5,0); merge([eg],o.vm||o.cm||ST); const ar=new T.TorusGeometry(dt*.6,.22,6,16,Math.PI); ar.scale(1,hv/(dt*.6),1); ar.rotateY(Math.PI/2); ar.translate(s*(wt/2+.1),y+.5,0); merge([ar],o.vm||o.cm||ST); }
        const kc=o.kal||5, kl=[]; for(let k=0;k<kc;k++){ const x=-wt/2+.8+(wt-1.6)*k/Math.max(1,kc-1); kl.push([x,y+.5+hv,0]); } const kgeo=E.mergeG([cylG(.32,.5,8,.45),(()=>{ const s=new T.SphereGeometry(.38,8,6); s.translate(0,.75,0); return s; })(),(()=>{ const c=new T.ConeGeometry(.16,1.2,6); c.translate(0,1.4,0); return c; })()]); inst(kgeo,o.gm||K.col(0xc9a24a,{metalness:.55,roughness:.4}),kl);
        K.cur=prev; return y+.5+hv; };
      return D; })();

    // 원색 신상 질감: 층 띠 안에 색 조각 무리
    const paint=(key,base,pal)=>E.tmat(E.tex(key,512,(g,N,rr)=>{ g.fillStyle=base; g.fillRect(0,0,N,N); const rows=6, rh=N/rows; for(let r=0;r<rows;r++){ const y=r*rh; g.fillStyle='rgba(60,40,30,.35)'; g.fillRect(0,y+rh-5,N,5); g.fillStyle='rgba(255,255,255,.35)'; g.fillRect(0,y+rh-9,N,3); let x=rr()*8; while(x<N){ const w=10+rr()*16, h=rh*(.45+rr()*.4); g.fillStyle=pal[Math.floor(rr()*pal.length)]; g.beginPath(); g.ellipse(x+w/2,y+rh-10-h*.75,w*.32,h*.2,0,0,7); g.fill(); g.fillRect(x+w*.18,y+rh-10-h*.62,w*.64,h*.62); g.fillStyle='rgba(30,20,15,.35)'; g.fillRect(x+w*.18,y+rh-12,w*.64,2); x+=w+2+rr()*4; } } for(let i=0;i<3000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.08)':'rgba(0,0,0,.08)'; g.fillRect(rr()*N,rr()*N,2,2); } }),0xd8b88a);
    const PAL=['#2f6fb5','#c8372d','#e8b830','#3d9a52','#e46fa0','#f2efe6','#7a4fb0','#e9813a','#4cb3c9','#b8862f'];
    const PM=[paint('mk_p1','#d9a85c',PAL),paint('mk_p2','#8fb7c9',PAL),paint('mk_p3','#d7c19a',PAL),paint('mk_p4','#c98a6a',PAL)];
    const BASE=E.tmat(E.wallTex('mk_gr','#a99b86',['#9c8f7b','#b3a690','#8f826f','#bcae97'],46,70,150),0xa99b86);
    const ST=K.col(0xb3a58e,{roughness:.92}), ROOF=K.col(0xcfc6b6,{roughness:.95}), GOLD=K.col(0xd8ad48,{metalness:.65,roughness:.32,emissive:0x3a2a08,emissiveIntensity:.25}), KM=K.col(0xc79a5e,{roughness:.85}), VM=K.col(0xc98f4e,{roughness:.85}), DK=K.col(0x221a14,{roughness:.9});
    const gp=(x,z,W,Dp,H,n,ry,o)=>DR.gopuram(x,z,W,Dp,H,n,Object.assign({hb:H*.2,hv:H*.1,top:.36,tD:.46,cc:1.55,bw:.97,bh:.82,cw:.5,ks:.32,mat:BASE,pm:i=>PM[i%PM.length],tm:3.2,km:KM,cm:ST,vm:VM,kal:Math.max(5,Math.round(n*.9)|1),gm:GOLD,ry},o||{}));
    // ---------- 0: 도시(마두라이) · 둘레 거리 ----------
    K.layer(0); E.own();
    { const hf=(x,z)=>{ let h=(E.fbm(x*.008,z*.008,3)-.5)*1.0*E.ss((Math.hypot(x,z)-260)/120); h+=E.peaks(x,z,[[-1700,-1500,900,500,90,1.3],[1900,-900,500,600,70,1.3]]); if(Math.abs(x)<200&&Math.abs(z)<200) h=Math.min(h,-.04); return h; };
      E.terrain(0,0,0,0,E.axis(2600,140,4.0,0),E.axis(2600,140,4.0,0),hf,(x,z,h,ny)=>{ if(h>8) return E.mcol(x,z,h,ny,{far:900,farW:1200,cliff:.3}); return [.56,.53,.47]; });
      const cty=[]; for(let i=0;i<2600;i++){ const x=-1100+E.r()*2200, z=-1100+E.r()*2200; if(Math.abs(x)<160&&Math.abs(z)<155) continue; const a=Math.atan2(z-30,x); if(Math.hypot(x,z-30)<330&&a>1.1&&a<2.25) { if(E.r()<.75) continue; } const w=7+E.r()*12, d=7+E.r()*12, hh=(Math.hypot(x,z)<400?6:4)+E.r()*10; cty.push([x,0,z,E.r()<.5?0:Math.PI/2,w,hh,d]); }
      const cm=new T.MeshStandardMaterial({color:0xffffff,roughness:.9}); const im=inst(boxG(1,1,1),cm,cty,false,K.life); const c=new T.Color(); const pal=[0xe9e2d4,0xd8c3a0,0xc6d3d6,0xe6d08e,0xf2efe8,0xbcd1b4,0xe0b8a6,0xd0c8bb]; cty.forEach((_,i)=>{ c.setHex(pal[(i*7)%pal.length]).convertSRGBToLinear(); im.setColorAt(i,c); }); im.instanceColor.needsUpdate=true;
      // 둘레 나무 드문드문
      E.forest(E.scatter(-900,900,-900,900,26,()=>0,(x,z)=>{ if(Math.abs(x)<170&&Math.abs(z)<165) return false; return E.r()<.22; },()=>9+E.r()*5,()=>0),{trunks:true});
    }
    // 바깥 둘레 길(치트라이 거리) 포장 · 마당 바닥
    K.b(0,-.06,0,330,.08,320,K.col(0xa59c8e,{roughness:.95})); K.b(0,-.02,0,248,.08,238,K.col(0xcdbfa5,{roughness:.95}));
    // ---------- 1: 바깥 담장 ----------
    K.layer(1);
    { const wl=[], cp=[]; for(const [x,z,w,d] of [[0,-120,250,3],[0,120,250,3],[-125,0,3,240],[125,0,3,240]]){ wl.push(bx(x,0,z,w,8,d)); cp.push(bx(x,8,z,w+.8,.6,d+.8)); } merge(wl,BASE); merge(cp,ST); }
    // 안쪽을 덮은 회랑·만다파 지붕(평지붕 덩어리)
    { const rf=[], cl=[]; for(const [x,z,w,d,h] of [[0,-108,230,14,7],[0,106,180,14,7],[-112,0,14,200,7],[112,0,14,200,7],[30,-23,110,86,6.5],[-55,0,62,74,6.5],[-45,95,70,12,6],[-8,62,18,42,6],[-90,62,24,42,6],[82,-88,62,46,6.8]]){ rf.push(bx(x,0,z,w,h,d)); rf.push(bx(x,h,z,w+.6,.5,d+.6)); } merge(rf,K.col(0xa29b8e,{roughness:.95})); }
    // ---------- 2: 금빛 연꽃 연못(남쪽) ----------
    { const cx=-49, cz=62; K.layer(1); const s=[]; for(let k=0;k<6;k++){ const w=48-k*2.4, d=36-k*2.4; s.push(bx(cx,-k*.6-.6,cz,w,.6,d)); } merge(s,K.col(0xbcb09b,{roughness:.95}));
      const wt=new T.Mesh(new T.PlaneGeometry(34,22),E.WATER); wt.rotation.x=-Math.PI/2; wt.position.set(cx,-2.9,cz); K.cur.add(wt);
      K.b(cx,-3.4,cz,36,.4,24,K.col(0x3d5a5f,{roughness:.9}));
      // 둘레 기둥 회랑
      const cl=[]; for(let x=-24;x<=24;x+=3.2) for(const z of [-19,19]) cl.push([cx+x,0,cz+z]); for(let z=-15.8;z<=15.8;z+=3.2) for(const x of [-25,25]) cl.push([cx+x,0,cz+z]); inst(boxG(.6,5.4,.6),ST,cl);
      // 가운데 금빛 연꽃 기둥
      K.c(cx,-2.95,cz,.4,4.2,GOLD,10); const lot=[]; for(let k=0;k<8;k++){ const g=new T.SphereGeometry(.9,8,6); g.scale(.45,1,1); g.translate(0,.4,.7); g.rotateY(k/8*Math.PI*2); g.translate(cx,1.25,cz); lot.push(g); } merge(lot,GOLD); }
    // ---------- 3: 두 성소(금빛 비마나) + 안쪽 고푸람 ----------
    K.layer(2);
    const vim=(x,z,w,h)=>{ K.b(x,6.5,z,w+3,1,w+3,ST); let y=7.5; for(let i=0;i<4;i++){ const ww=w-i*w*.17; K.b(x,y,z,ww,h*.14,ww,GOLD); K.b(x,y+h*.14,z,ww+.4,.3,ww+.4,GOLD); y+=h*.14+.3; } const g=new T.SphereGeometry(w*.3,10,6,0,Math.PI*2,0,Math.PI/2); g.scale(1,1.2,1); g.translate(x,y,z); merge([g],GOLD); K.c(x,y+w*.34,z,.35,1.6,GOLD,8); };
    vim(30,-23,11,12); vim(-55,0,8,10);
    // 순다레스와라 구역 안쪽 고푸람(동·남·북·서)
    gp(30,20,20,12,32,7,0); gp(30,-66,18,11,28,6,0); gp(85,-23,18,11,30,6,Math.PI/2); gp(-25,-23,16,10,24,5,Math.PI/2);
    // 미낙시 구역 안쪽 고푸람(동·남)
    gp(-24,0,14,9,22,5,Math.PI/2); gp(-55,37,14,9,20,5,0);
    // ---------- 4: 바깥 고푸람 네 개 ----------
    K.layer(3);
    gp(10,120,34,19,51.9,9,0);
    gp(10,-120,32,18,49.0,9,0);
    gp(125,-2,32,18,48.0,9,Math.PI/2);
    gp(-125,-2,32,18,49.0,9,Math.PI/2);
    // 천 기둥 회랑 앞 기둥 줄(보이는 쪽)
    { const cl=[]; for(let x=-28;x<=28;x+=3) cl.push([82+x,0,-64]); inst(boxG(.7,6.8,.7),ST,cl); }
    tidy(1);

  }},
 sunyatsen:{dims:"패방에서 무덤방까지 수평 약 700 m · 높이 차 약 70 m · 돌계단 392단·참 10곳 · 능문 높이 16 × 폭 27 m · 제당 길이 약 30 × 폭 25 × 높이 29 m · 화표 12.6 m · 1926~1929년",desc:"중국 난징 쯔진산 남쪽 비탈에 있는 쑨원(쑨중산)의 무덤이에요. 1925년 설계 공모에서 건축가 뤼옌즈의 안이 뽑혔고, 1926년 1월에 착공해 1929년 봄에 완성했습니다. 남쪽 끝 패방에서 묘도·능문·비정을 지나 392개의 돌계단을 오르면 산 중턱의 제당과 둥근 무덤방에 이르는데, 수평으로 약 700 m, 높이 차가 약 70 m나 돼요. 하늘에서 보면 배치 전체가 경종(종) 모양이 되도록 계획했습니다. 흰 화강암과 철근 콘크리트로 지은 건물들은 파란 유리 기와를 얹어, 숲 속에서 흰 벽과 파란 지붕이 또렷하게 보여요.",feats:["산비탈을 곧게 오르는 남북 중심축 — 패방 → 묘도 → 능문 → 비정 → 392계단 → 제당 → 무덤방","제당 — 네 모서리를 보루처럼 두껍게 세운 흰 화강암 몸체에 파란 유리 기와 겹처마 지붕","아래가 넓고 위로 좁아지는 계단 무리와 10곳의 참 — 위에서 보면 종 모양","세 아치 문의 능문과 겹처마의 비정, 제당 앞 한 쌍의 화표(12.6 m)","쯔진산의 짙은 숲과 그 사이로 곧게 뻗은 넓은 묘도"],see:["계단 아래에서 올려다본 제당과 파란 지붕","제당 앞 참에서 뒤돌아본 계단과 난징 시내 방향","묘도 양옆 가로수 끝에 보이는 능문"],plan:{"w":120,"d":780,"walls":[[-9,393,18,5],[-13.5,-84,27,9],[-6,-121,12,12],[-15,-324,30,25]],"circles":[[0,-350,10]],"lines":[[[0,395],[0,-80]],[[-30,-130],[30,-130],[18,-295],[-18,-295],[-30,-130]]],"notes":[[0,398,"패방(박애)"],[0,160,"묘도 480 m"],[0,-80,"능문"],[0,-115,"비정"],[0,-210,"392계단"],[0,-312,"제당"],[0,-352,"무덤방"]],"grid":50},sec:{"h":70,"d":200,"steps":10},eye:{az:1.57,el:.1,dist:.17,cy:60,cx:0,cz:-285},thumb:{c:[0,-235],y:50,r:140,az:1.42,el:.17},build(K){
// 출처: 위키백과 영문 「Sun Yat-sen Mausoleum」(뤼옌즈 설계 1925.9 당선·1926.1.15 착공·1929 봄 완공·1929.6.1 안장, 패방~무덤방 수평 약 700 m·높이 차 약 70 m, 돌계단 392·참 10, 흰 화강암·철근 콘크리트·파란 유리 기와, 묘도(계단길) 480 m·폭 50 m, 세 아치 능문 높이 16 m·폭 27 m, 비정 안 비석 9 m, 화표 12.6 m, 제당 약 30 × 25 × 29 m·안 쑨원 좌상 4.6 m, 종 모양 계획, 패방은 묘도 남쪽 끝으로 옮김, 경관 구역 3.22 km²) · History Hit 「The Sun Yat-sen Mausoleum」 · 난징시 영문 누리집 2025.4 기사
// 추정: 묘도·계단 구간 나눔(위키백과는 계단길 480 m라 쓰지만 모형은 평평한 묘도 약 470 m + 계단 약 165 m로 나눔), 각 지점 높이(능문 약 10 m·제당 기단 약 70 m), 패방 크기(폭 약 17 m·높이 약 12 m), 비정 크기(약 12 m 정사각·높이 약 17 m), 계단 폭(아래 약 64 → 위 약 36 m)·참 위치, 제당 모서리 보루 크기·지붕 높이, 무덤방 지름(약 20 m), 산 높이·숲·묘도 가로수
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

    { const LM=[K.M.leaf1,K.M.leaf2,K.M.leaf3,K.M.trunk]; K.life.children.slice().forEach(o=>{ if(o.isMesh&&LM.includes(o.material)) o.visible=false; }); }
    const BLU=J.KAW.clone(); BLU.color.setHex(0x5b86c8).convertSRGBToLinear(); BLU.metalness=.15; BLU.roughness=.45;
    const BLUU=K.col(0x3d4a55,{roughness:.85}), RIDGE=K.col(0x2d4f86,{roughness:.5});
    const GW=E.tmat(E.wallTex('sy_gr','#e4e1da',['#dedbd3','#ebe8e2','#d4d0c7','#e7e4dd'],40,90,170),0xe4e1da);
    const WS=K.col(0xe9e6df,{roughness:.88}), WS2=K.col(0xd2cec5,{roughness:.9}), DK=K.col(0x23262a,{roughness:.8}), BRZ=K.col(0x4a5a50,{metalness:.45,roughness:.5});
    const PAVE=K.col(0xc9c4b8,{roughness:.95}), LAWN=K.col(0x6f8f4a,{roughness:1});
    // 중심축 높이(지형·계단 공통): z>=-80 완만, -80~-130 비정 마당, -130~-295 계단, -295~ 제당 기단
    const STEP=[[-130,12],[-148,18],[-166,24],[-184,30],[-202,36],[-218,42],[-234,48],[-250,54],[-266,60],[-280,65],[-295,70]];
    const prof=z=>{ if(z>=395) return 0; if(z>=-80) return 10*(1-(z+80)/475)*(1-(z+80)/475*.15); if(z>=-130) return 10+(-80-z)/50*2; if(z>=-295){ for(let i=0;i<STEP.length-1;i++){ const a=STEP[i], b=STEP[i+1]; if(z<=a[0]&&z>=b[0]) return a[1]+(b[1]-a[1])*(a[0]-z)/(a[0]-b[0]); } } if(z>=-370) return 70; return 70+(-370-z)*.6; };
    // 수평 지붕(중국식): roofHF + 파란 유리 기와
    const croof=(cx,ye,cz,E0,D0,H,dt,o)=>{ o=o||{}; const yf=roofHF(cx,ye,cz,E0,D0,H,{dt,mat:BLU,under:BLUU,thk:.35,sori:o.sori===undefined?.45:o.sori,rmat:RIDGE,rw:.6,rh:.6,gmat:WS,nu:28,nv:12}); const R=Math.max(0,E0-D0*(1-dt)); for(const sx of [-1,1]) for(const sz of [-1,1]){ if(dt>0){ hipLine(yf,cx,cz,sx*(E0/2-.3),sz*(D0/2-.3),sx*R/2,sz*dt*D0/2,10,RIDGE,.34); hipLine(yf,cx,cz,sx*R/2,0,sx*R/2,sz*dt*D0/2,4,RIDGE,.32); } else hipLine(yf,cx,cz,sx*(E0/2-.3),sz*(D0/2-.3),sx*R/2,0,12,RIDGE,.36); } return yf; };
    const arches=(cx,y,cz,xs,w,h,face)=>{ for(const x of xs){ K.b(cx+x,y,cz+face,w,h-w/2,.12,DK); const g=new T.CircleGeometry(w/2,12,0,Math.PI); g.translate(cx+x,y+h-w/2,cz+face+(face>0?.07:-.07)); if(face<0) g.rotateY(0); merge([g],DK); } };
    const bal=(x0,z0,x1,z1,y0,y1,h)=>{ const L=Math.hypot(x1-x0,z1-z0), n=Math.max(2,Math.round(L/1.6)); const P=[]; for(let i=0;i<=n;i++){ const t=i/n; P.push([x0+(x1-x0)*t,y0+(y1-y0)*t,z0+(z1-z0)*t]); } inst(boxG(.32,h,.32),WS,P); const ry=Math.atan2(x1-x0,z1-z0), sl=Math.atan2(y1-y0,L); const g=new T.BoxGeometry(.36,.22,L); g.rotateX(-sl); g.rotateY(ry); g.translate((x0+x1)/2,(y0+y1)/2+h,(z0+z1)/2); merge([g],WS); };
    // ---------- 0: 쯔진산 지형 · 숲 · 묘도 ----------
    K.layer(0); E.own(); let TR;
    { const hf=(x,z)=>{ const ax=Math.abs(x); let base=prof(Math.min(z,395)); if(z<-80){ // 산: 축에서 멀어질수록 능선 기복
          base+=E.ss((ax-40)/80)*((E.fbm(x*.006,z*.006,3)-.4)*40); }
        let h=base+(z<0?E.ss((ax-60)/200)*(-z)*.08:0)+(E.fbm(x*.01,z*.01,3)-.5)*3*E.ss((ax-40)/60);
        h+=E.peaks(x,z,[[300,-1500,900,700,380,1.2],[-900,-1100,700,600,260,1.3],[1200,-600,600,700,180,1.3]]);
        if(ax<45&&z<398&&z>-375) h=Math.min(h,prof(z)-(z<-128&&z>-297&&ax<34?2.6:.25)); if(ax<70&&z>380&&z<460) h=Math.min(h,-.04); return h; };
      TR=E.terrain(0,0,0,0,E.axis(2600,160,4.0,0),E.axis(2800,190,4.0,-150),hf,(x,z,h,ny)=>{ if(Math.abs(x)<45&&z>-375&&z<398) return [.48,.56,.34]; if(z>380) return [.5,.53,.42]; return E.mcol(x,z,h,ny,{far:1000,farW:1300,cliff:.08}); });
      // 숲: 산 전체(소나무·활엽 섞음), 묘도·계단 옆 비움, 카메라 쪽(남쪽 축) 비움
      E.forest(E.scatter(-1050,1050,-1300,650,11,TR.h,(x,z,h)=>{ const ax=Math.abs(x); if(ax<52&&z>-380&&z<400) return false; if(ax<90&&z>380&&z<470) return false; if(z>460) return E.r()<.12; return E.r()<.9; },(x,z,h)=>10+E.vn(x*.05,z*.05)*7,(x,z)=>E.vn(x*.02+3,z*.02)<.5?1:(E.vn(x*.03,z*.03)<.3?2:0)),{trunks:false});
      // 묘도 가로수(두 줄씩) — 삼나무·은행 느낌
      const av=[]; for(let z=-70;z<385;z+=9) for(const x of [-22,-30,22,30]) av.push([x,TR.h(x,z),z,11+E.r()*3,2,E.r(),.8]); E.forest(av,{trunks:true,cast:true});
      // 남쪽 아래 광장 너머 낮은 숲·도로
    }
    // 묘도 포장·잔디
    { const n=24; const gs=[], ls=[]; for(let i=0;i<n;i++){ const z0=-78+i*475/n, z1=z0+475/n; const y0=prof(z1), y1=prof(z0); const L=z1-z0, sl=Math.atan2(y1-y0,L); for(const [arr,w,x] of [[gs,14,0],[ls,10,-12],[ls,10,12]]){ const g=new T.BoxGeometry(w,.2,L+.05); g.rotateX(sl); g.translate(x,(y0+y1)/2-.1,(z0+z1)/2); arr.push(g); } } merge(gs,PAVE); merge(ls,LAWN); }
    // ---------- 1: 패방(박애방) — 남쪽 끝 ----------
    K.layer(1);
    { const cz=395; K.b(0,-.05,cz+20,60,.1,40,PAVE); for(const x of [-7.5,-2.6,2.6,7.5]) tbox(x,0,cz,1.1,8.2,1.1,GW,2); K.b(0,8.2,cz,17,1.0,1.3,WS); K.b(0,6.8,cz,4.8,.9,1.1,WS);
      for(const [x,w,y] of [[0,6.6,9.2],[-5.1,5,8.6],[5.1,5,8.6]]) croof(x,y,cz,w,2.8,1.8,1,{sori:.25});
      // 큰 청동 솥(삼단 받침)
      for(let k=0;k<3;k++) K.b(0,k*.7,cz-30,8-k*2,.7,8-k*2,WS2); K.c(0,2.1,cz-30,1.3,2.0,BRZ,12); }
    // ---------- 2: 능문 — 폭 27 · 높이 16 m, 세 아치 · 홑처마 팔작 ----------
    { const cz=-80, y0=prof(cz); tbox(0,y0-.4,cz,30,1.4,12,GW,2); tbox(0,y0+1,cz,26,9.4,8.6,GW,2.2); K.b(0,y0+10.4,cz,26.8,.7,9.4,WS);
      arches(0,y0+1,cz,[-7.6,0,7.6],3.6,7.2,4.32); arches(0,y0+1,cz,[-7.6,0,7.6],3.6,7.2,-4.32);
      croof(0,y0+11.2,cz,31,13.4,4.7,.45); bal(-15,cz+6.5,-35,cz+6.5,y0+.9,y0+.9,1.1); bal(15,cz+6.5,35,cz+6.5,y0+.9,y0+.9,1.1); }
    // ---------- 3: 비정 — 겹처마 ----------
    { const cz=-115, y0=prof(cz); K.b(0,y0-.5,cz+4,46,.6,44,PAVE); tbox(0,y0,cz,13,1.2,13,GW,2); tbox(0,y0+1.2,cz,10.4,8.2,10.4,GW,2.2); arches(0,y0+1.2,cz,[0],3.0,5.4,5.22);
      const yf=croof(0,y0+9.6,cz,15.6,15.6,2.0,0,{sori:.35}); tbox(0,y0+10.4,cz,8.6,3.2,8.6,GW,2); croof(0,y0+13.6,cz,12.6,12.6,3.8,.45);
      K.b(0,y0+1.2,cz,1.6,7.6,.7,K.col(0x8c8f8c,{roughness:.7})); }
    // ---------- 4: 392 계단 · 참 · 난간 ----------
    K.layer(2);
    { const sl=[]; for(let i=0;i<STEP.length-1;i++){ const [za,ya]=STEP[i], [zb,yb]=STEP[i+1]; const t0=i/(STEP.length-1), t1=(i+1)/(STEP.length-1); const wa=64-28*Math.pow(t0,.8), wb=64-28*Math.pow(t1,.8);
        // 참(평지) 3 m + 계단 무리
        const land=3.2; sl.push(bx(0,ya-3,za-land/2,wa,3,land)); const n=Math.max(6,Math.round((yb-ya)/.155)), run=Math.abs(zb-za)-land; for(let k=0;k<n;k++){ const z=za-land-run*(k+.5)/n, y=ya+(yb-ya)*(k+1)/n, w=wa+(wb-wa)*k/n; sl.push(bx(0,ya-3,z,w,y-ya+3,run/n+.01)); }
        for(const s of [-1,1]){ bal(s*wa/2,za,s*wb/2,zb,ya,yb,1.0); } }
      merge(sl,K.col(0xdcd8cf,{roughness:.9})); }
    // ---------- 5: 제당 기단 · 화표 · 제당 ----------
    { const cz=-312, y0=70; tbox(0,y0-2,cz+8,58,2,40,GW,2); K.b(0,y0,cz+8,57,.12,39,PAVE); bal(-28,cz+27,-18,cz+27,y0,y0,1.1); bal(18,cz+27,28,cz+27,y0,y0,1.1); bal(-28,cz+27,-28,cz-11,y0,y0,1.1); bal(28,cz+27,28,cz-11,y0,y0,1.1);
      for(const s of [-1,1]){ tbox(s*20,y0,cz+22,1.8,1.4,1.8,GW,2); K.c(s*20,y0+1.4,cz+22,.55,10.4,WS,8); K.b(s*20-.2,y0+10.2,cz+22,2.6,.4,.5,WS); K.c(s*20,y0+11.8,cz+22,.9,.8,WS,8); }
      K.layer(3); tbox(0,y0,cz,30,1.4,25,GW,2);
      // 몸체 + 네 모서리 보루
      tbox(0,y0+1.4,cz,22,13.6,20,GW,2.2); for(const sx of [-1,1]) for(const sz of [-1,1]) tbox(sx*11.6,y0+1.4,cz+sz*9.4,6.8,15.4,6.2,GW,2.2);
      K.b(0,y0+15,cz,23,.6,20.6,WS);
      arches(0,y0+1.4,cz,[-4.6,0,4.6],3.0,7.4,10.02); K.b(0,y0+9.6,cz+10.1,10,.5,.2,WS2); K.b(0,y0+10.4,cz+10.12,7.4,1.5,.2,K.col(0x24407a,{roughness:.6})); K.b(0,y0+10.85,cz+10.24,5.2,.5,.05,K.col(0xd8b04a,{metalness:.5,roughness:.4}));
      // 겹처마 팔작: 아래 처마(보루 위) + 위 지붕
      croof(0,y0+16.9,cz,32.6,29,2.4,0,{sori:.35}); tbox(0,y0+17.6,cz,19,3.2,16,GW,2); croof(0,y0+20.8,cz,26.4,23.4,7.4,.46); }
    // ---------- 6: 무덤방(둥근 지붕) ----------
    { const cz=-352, y0=70; K.b(0,y0-.1,cz+12,14,.2,12,PAVE); K.c(0,y0,cz,10.5,9,WS,32); K.b(0,y0+9,cz,22,.1,22,WS); K.c(0,y0+9,cz,10.9,.8,WS2,32); const g=new T.SphereGeometry(10.6,32,10,0,Math.PI*2,0,Math.PI*.38); g.scale(1,.55,1); g.translate(0,y0+9.2-10.6*.55*Math.cos(Math.PI*.38),cz); merge([g],K.col(0x5a7894,{roughness:.6,metalness:.1})); K.c(0,y0+14.3,cz,.9,1.4,WS,12); }
    tidy(1);

  }},
};
