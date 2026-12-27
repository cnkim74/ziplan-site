const BSIG_PATCH={
 jeonjugaeksa:{dims:"전주 도심(중앙동), 객사길 북쪽 · 조선 전주부 객사 · 1471(성종 2) 또는 1473(성종 4)에 전주사고를 짓고 남은 재목으로 서익헌을 고쳐 지었다는 기록 — 객사는 그보다 먼저 있었음(2022 발굴로 고려 때부터 쓰인 자리임이 확인) · 1597 정유재란 때 불탄 뒤 다시 지음, 1872 보수 · 가운데 주관: 정면 3칸·측면 3칸, 맞배 지붕, 겹처마, 주심포 · 서익헌: 정면 5칸·측면 3칸 팔작 · 동익헌: 일제강점기 길을 내며 잘려 나간 것을 1999 복원 · 객사를 지키던 수직사가 남아 있음 · 1975 보물 지정",desc:"객사는 고을마다 두었던 관아 건물로, 가운데 주관에 임금을 뜻하는 전패를 모시고 고을 수령이 예를 올렸으며, 양옆 익헌은 서울에서 온 관리와 사신이 묵는 숙소였어요. 전주 객사의 이름 '풍패지관'은 조선 왕조의 본향이라는 뜻으로, 주관 처마 아래 커다란 현판에 쓰여 있어요. 가운데 주관은 맞배 지붕을 높게 올려 위엄을 세우고, 양옆 익헌은 지붕을 한 단 낮춘 팔작 지붕으로 날개처럼 붙어 있어 '높은 가운데와 낮은 두 날개'가 객사의 얼굴이 돼요. 일제강점기에 길을 넓히며 동익헌이 잘려 나갔다가 1999년에 다시 지었고, 서익헌은 2018년부터 해체 보수해 2022년에 다시 문을 열었어요. 지금은 전주 시내 한복판, 객리단길로 불리는 골목 사이에 앞마당과 함께 남아 있어요.",feats:["가운데 주관은 높은 맞배 지붕, 양옆 익헌은 한 단 낮은 팔작 지붕","주관 처마 아래 커다란 '풍패지관' 현판","임금의 전패를 모시던 주관과 손님이 묵던 동·서 익헌의 짜임","1999년에 다시 지은 동익헌과 2022년 보수를 마친 서익헌","도심 골목 한가운데 남은 객사 앞마당"],see:["앞마당 가운데에서 본 높은 주관과 낮은 두 날개","주관 처마 아래 큰 현판과 맞배 지붕 옆면의 풍판","해 질 녘 불 켜진 객리단길 쪽에서 본 객사"],plan:{"w":80,"d":60,"walls":[[-5.4,-4.15,10.8,8.3],[-19.7,-3.7,14,7.4],[5.7,-3.7,14,7.4],[-33,-18,8,5]],"notes":[[0,0,"주관"],[-12.7,0,"서익헌"],[12.7,0,"동익헌"],[-29,-15.5,"수직사"],[0,18,"앞마당"],[0,32,"객사길"]],"grid":5},sec:{"h":11,"d":8.3,"hanok":1},eye:{"az":1.66,"el":0.05,"dist":0.9,"cy":4,"cx":0,"cz":2},thumb:{"c":[0,-1],"y":5,"r":36,"az":1.7,"el":0.15},build(K){
// 출처: 한국민족문화대백과 「전주 풍패지관」(주관 정면 3칸·측면 3칸, 맞배·겹처마, 주심포 일출목 / 서익헌 정면 5칸·측면 3칸 단층 팔작, 외일출목 주심포 / 원래 주관 양쪽 익헌·삼문·담 — 1473 서익헌 개축 기록) · 한국학중앙연구원 디지털인문학 위키 「전주 풍패지관」(주관·동서 익헌·수직사, 1473(성종 4) 전주서고 남은 재목으로 서익헌 개축, 1597 소실 뒤 재건, 1872 보수, 일제강점기 도로 확장으로 동익헌 철거 → 1999 복원, 주관 처마 아래 '풍패지관' 큰 편액, 1975 보물) · 전북일보 사설 2023.9.7(서익헌 2018~ 해체 보수, 2022.5 재개방, 2022 발굴로 고려 때부터 객사 터 확인) · 아이티위키(1471 성종 2 기록 — 출처마다 1471/1473 갈림)
// 추정: 칸 폭(주관 3.4·4.0·3.4 m × 2.7·2.9·2.7 m, 익헌 2.8 m×5 · 2.4·2.6·2.4 m), 기둥 높이(주관 4.4 m·익헌 3.4 m), 기단 높이, 지붕 높이, 동익헌 칸수(서익헌과 같게 5칸), 창호 구성, 단청 색, 수직사 위치·크기, 앞마당 크기·나무 위치, 둘레 건물 높이. 모형 정면(+z)=남쪽 앞마당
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

    // ---------- 0: 지형 — 평탄한 전주 도심 ----------
    K.layer(0);
    const base=(x,z)=>0;
    const TR=site7({flat:[-500,500,-500,500],R:2600,ramp:300,rough:.2,base,
      hills:[[-1900,-1500,900,700,240,1.3],[1700,-1800,800,700,200,1.3],[200,-2300,900,500,180,1.3],[-1300,1900,700,600,150,1.3]],
      groundC:(x,z,n)=>[.55+.03*n,.54+.03*n,.5+.03*n],near:520,forest:{R:2400,sp:24,clear:1200,minH:25,dens:.7}});
    { K.cur=K.layer(0);
      // 앞마당(마사토) · 가운데 박석 길 · 잔디 띠
      flat7(0,13,64,30,.03,MAS,3); flat7(0,12,3.2,22,.05,ASH,2.4);
      for(const s of [-1,1]) flat7(s*22,17,16,16,.045,C7.GRS,4);
      // 뒷마당
      flat7(0,-16,56,16,.03,MAS,3);
      K.cur=K.life; flat7(0,35,900,14,.02,C7.ASP,8); flat7(-46,0,10,600,.02,C7.ASP,8); flat7(46,0,10,600,.02,C7.ASP,8); flat7(0,-40,900,9,.02,C7.ASP,8);
      // 길가 보도 경계석
      flat7(0,27.4,900,2.2,.06,C7.GRAN,3); }
    // ---------- 1: 주관(맞배, 높게) ----------
    lay7(1);
    const ZG=hall7({x:0,z:0,layer:1,bays:[3.4,4.0,3.4],dbays:[2.7,2.9,2.7],y0:1.1,bm:1.0,baseMat:ASH,H:4.4,cr:.26,ik:true,dan:true,roof:'m',rh:3.9,ov:1.7,sori:.3,inner:true,fill:(sd)=>sd==='f'?'door':'wall'});
    pung7(ZG,1.7,C7.RUD);
    { K.cur=K.layer(1); stairs7(0,ZG.D/2+1.0,3.6,1.1,5,0,ASH);
      // 큰 현판(풍패지관) — 글씨 대신 흰 바탕 판
      K.b(0,ZG.yt-1.35,ZG.D/2+.2,4.2,1.25,.12,K.col(0x2a1e14)); K.b(0,ZG.yt-1.2,ZG.D/2+.27,3.7,.95,.03,K.col(0xe7dcc0)); }
    // ---------- 2: 서익헌·동익헌(팔작, 한 단 낮게) ----------
    lay7(2);
    const wingFill=(sd,i)=>sd==='f'?(i===0||i===4?'win':(i%2?'door':'win')):(sd==='b'?(i%2?'win':'wall'):'wall');
    const WX=10.8/2+14/2+.15;
    const W1=hall7({x:-WX,z:-.2,layer:2,bays:[2.8,2.8,2.8,2.8,2.8],dbays:[2.4,2.6,2.4],y0:.8,bm:.8,baseMat:ASH,H:3.4,cr:.2,ik:true,dan:true,roof:'p',rh:2.9,ov:1.55,sori:.5,fill:wingFill});
    const W2=hall7({x:WX,z:-.2,layer:2,bays:[2.8,2.8,2.8,2.8,2.8],dbays:[2.4,2.6,2.4],y0:.8,bm:.8,baseMat:ASH,H:3.4,cr:.2,ik:true,dan:true,roof:'p',rh:2.9,ov:1.55,sori:.5,fill:wingFill});
    { K.cur=K.layer(2); for(const s of [-1,1]){ stairs7(s*WX,W1.D/2+.95,2.4,.8,3,0,ASH);
        // 앞 툇마루(익헌 앞)
        K.b(s*WX,.82,W1.D/2-.05,13.6,.12,.9,C7.WDL); } }
    // ---------- 3: 수직사(작은 맞배, 뒤 서쪽) ----------
    lay7(3);
    { const S=hall7({x:-29,z:-15.5,layer:3,bays:[2.6,2.6,2.6],dbays:[2.3,2.3],y0:.5,bm:.5,H:2.8,cr:.16,ik:false,dan:false,roof:'m',rh:2.3,ov:1.2,fill:(sd,i)=>sd==='f'?(i===1?'door':'win'):'wall'}); pung7(S,1.2,C7.WDD); }
    // ---------- 배경: 마당 나무 · 전주 도심(객리단길) ----------
    E.forest([[-29,0,16,8,0,.3,.9],[29,0,18,8,0,.6,.9],[-31,0,-8,9,0,.5,1.0],[31,0,-10,9,1,.4,1.0],[-12,0,-21,8,0,.2,.9],[16,0,-22,9,0,.7,1.0]],{trunks:true,cast:true,grp:K.life});
    { const B=[]; let s=37; const rr=()=>{ s=(s*16807)%2147483647; return s/2147483647; };
      for(let x=-440;x<=440;x+=16) for(let z=-440;z<=440;z+=15){ const xx=x+(rr()-.5)*4, zz=z+(rr()-.5)*4; if(Math.abs(xx)<44&&zz>-36&&zz<30) continue; if(Math.abs(xx)<36&&zz>30&&zz<150) continue; if(Math.abs(zz-35)<10||Math.abs(xx-46)<8||Math.abs(xx+46)<8||Math.abs(zz+40)<7) continue;
        const d=Math.hypot(xx,zz); B.push([xx,zz,10+rr()*5,10+rr()*4,d<160?3+rr()*7:4+rr()*rr()*26,[0xd6d0c4,0xc9c2b4,0xb8b2a6,0xe0dacd,0xa9a49b,0xc4b8a6,0x9aa3a8][Math.floor(rr()*7)]]); }
      blocks7(B,0); }
    tidy7(1); K.cur=null;
  }},
 unmunsa:{dims:"경북 청도 호거산 아래, 운문천 가 평지 절 · 557 수행 시작 · 560(진흥왕 21) '대작갑사'로 창건 전승 → 937 보양이 중창, 고려 태조가 '운문선사' 사액 → 1129 원응국사 중창 → 1654 화재 뒤 재건, 1678 만세루 중건 · 옛 대웅보전(1985 보물): 정면 3칸·측면 3칸, 다포 팔작, 겹처마, 막돌 기단, 꽃살 창호 — 1994 새 대웅보전을 지으며 '비로전'으로 이름이 바뀜 · 앞마당 동·서 삼층석탑 2기(통일신라, 보물, 높이 5.91 m) · 처진소나무(1966 천연기념물): 높이 약 6 m, 가슴높이 둘레 2.9 m, 가지 폭 동서 17.6 m·남북 20.3 m · 일주문 없이 범종루 아래로 들어감 · 비구니 승가대학",desc:"운문사는 신라 진흥왕 때 처음 세웠다고 전하는 오래된 절로, 지금은 비구니 스님들이 공부하는 승가대학으로 이름나 있어요. 일주문 없이 소나무 숲길 끝 범종루 아래를 지나 들어가면 넓고 평평한 마당이 펼쳐지고, 가장 먼저 키 낮게 사방으로 가지를 늘어뜨린 처진소나무가 손님을 맞아요. 높이는 6 m쯤이지만 가지가 동서로 17 m, 남북으로 20 m 넘게 퍼져 있어 한 그루가 커다란 우산 같아요. 보물로 지정된 옛 대웅보전은 정면·측면 모두 세 칸인 다포계 팔작 지붕 불전으로, 1994년에 새 대웅보전을 지으면서 이름이 비로전으로 바뀌어 '대웅보전 현판이 둘인 절'이 되었어요. 그 앞마당에는 통일신라 삼층석탑 두 기가 동서로 마주 서 있고, 마당 한쪽에는 조선 후기에 다시 지은 큰 누각 만세루가 길게 누워 있어요.",feats:["가지를 우산처럼 사방으로 늘어뜨린 처진소나무(천연기념물)","옛 대웅보전(비로전) — 정면 3칸·측면 3칸 다포 팔작, 보물","비로전 앞에 동서로 마주 선 통일신라 삼층석탑 두 기","일주문 없이 범종루 아래로 들어가는 넓은 평지 마당","마당을 길게 가로지르는 큰 누각 만세루와 호거산 능선"],see:["처진소나무 아래에서 가지 끝 너머로 본 마당","두 석탑 사이에서 본 비로전 정면과 꽃살문","운문천 따라 이어지는 솔숲길에서 범종루로 들어오는 길"],plan:{"w":130,"d":110,"walls":[[-4.8,-4.3,9.6,8.6],[22,18,30,11],[24,-24,22,13],[-52,30,10,7]],"circles":[[-24,26,10]],"notes":[[0,0,"비로전(옛 대웅보전)"],[-7,13,"석탑"],[7,13,"석탑"],[-24,26,"처진소나무"],[37,23.5,"만세루"],[35,-17,"새 대웅보전"],[-47,33.5,"범종루"],[-30,-30,"승가대학"],[0,-80,"호거산"]],"grid":10},sec:{"h":10,"d":8.6,"hanok":1},eye:{"az":1.8,"el":0.06,"dist":0.32,"cy":4,"cx":-6,"cz":8},thumb:{"c":[6,6],"y":5,"r":46,"az":1.8,"el":0.2},build(K){
// 출처: 한국민족문화대백과 「운문사」(557 수행·560 대작갑사 창건, 600 원광·937 보양 중창, 운문선사 사액, 1129 원응국사, 1654 화재 뒤 재건, 1678 만세루 중건, 통일신라 동·서 삼층석탑 보물, 처진소나무 천연기념물, 승가대학) · 한국민족문화대백과 「청도 운문사 대웅보전」(1985 보물, 정면 3칸·측면 3칸, 팔작·겹처마, 다포 외삼출목·내사출목, 막돌 기단, 우물천장, 꽃살 창호) · 한국민족문화대백과 「청도 운문사 처진소나무」(높이 약 6 m, 가슴높이 둘레 2.9 m, 수관 동서 17.6 m·남북 20.3 m, 1966 천연기념물, 앞뜰) · 주간경향 2012.7.31 「청도 운문사에서 삶을 묻다」(일주문 없이 범종루 아래로 들어감, 들어서면 처진소나무, 만세루 — 사찰 건물 중 큰 규모, 1994 옛 법당 이름을 비로전으로 바꾸고 새 대웅보전, 대웅보전 뒤 솔숲길·운문계곡) · 매일신문 2024.1.9(비로전 앞마당 동서 삼층석탑, 높이 591 cm)
// 추정: 전각 배치 전체(마당 위치 관계는 개념 배치 — 실제 배치도 확인 못 함), 비로전 칸 폭·기둥 높이·기단, 만세루 칸수(정면 7칸·측면 4칸 맞배로 둠)·크기, 새 대웅보전 크기(정면 5칸·측면 3칸 다포 팔작), 범종루 칸수(3칸×2칸 2층), 승가대학 건물(덩어리), 담 위치, 처진소나무 가지 모양(우산형 근사), 호거산 거리·높이(약 400 m 뒤로 압축), 운문천 위치. 모형 정면(+z)=남쪽 마당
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

    // ---------- 0: 지형 — 평지 절 마당, 뒤(북) 호거산, 앞(남) 운문천 ----------
    K.layer(0);
    const WY=-2.2;
    const river=(x,z)=>z>70&&Math.abs(z-(92+10*Math.sin(x/60)))<9;
    const base=(x,z)=>{ let h=0; if(z>58) h=-2.6*E.ss((z-58)/10); return h; };
    const TR=site7({flat:[-70,70,-60,56],R:2600,ramp:220,hold:40,rough:.6,base,water:river,waterY:WY,
      xs:(()=>{ const L=[]; for(let x=-80;x<=80;x+=4) L.push(x); return L; })(),
      zs:(()=>{ const L=[]; for(let z=-70;z<=110;z+=4) L.push(z); return L; })(),
      hills:[[-60,-430,520,300,330,1.25],[420,-300,360,380,260,1.3],[-480,-220,380,420,280,1.3],[-700,560,520,420,200,1.3],[700,600,520,420,180,1.3],[60,-900,700,380,520,1.25]],
      groundC:(x,z,n)=>[.6+.03*n,.56+.03*n,.46+.03*n],near:70,
      forest:{R:1500,sp:10,clear:56,minH:-1,dens:.82,h:10,hv:6,ok:(x,z,h)=>!river(x,z)}});
    { K.cur=K.layer(0);
      flat7(0,0,124,100,.03,MAS,3); for(const [x,z,w,d] of [[-40,46,40,10],[30,46,50,10]]) flat7(x,z,w,d,.04,C7.GRS,4);
      // 비로전 앞 박석 길
      flat7(0,9,3.4,14,.05,ASH,2.4); }
    // ---------- 1: 비로전(옛 대웅보전 — 3×3 다포 팔작) · 석탑 2기 ----------
    lay7(1);
    const G=hall7({x:0,z:0,layer:1,bays:[3.0,3.6,3.0],dbays:[2.7,3.0,2.7],y0:1.2,bm:1.0,baseMat:STW,H:3.7,cr:.24,dapo:true,dan:true,roof:'p',rh:3.3,ov:1.9,sori:.75,inner:true,fill:(sd)=>sd==='f'?'door':'wall'});
    { K.cur=K.layer(1); stairs7(0,G.D/2+1.0,2.6,1.2,5,0,STW);
      K.b(0,G.yt-.95,G.D/2+.2,1.6,.8,.1,K.col(0x2a1e14)); K.b(0,G.yt-.85,G.D/2+.26,1.25,.6,.03,K.col(0xe0c97a));
      // 통일신라 삼층석탑(높이 약 5.9 m) 동·서
      for(const s of [-1,1]) pagoda(s*7.2,13,3,1.55,1.05,.86,K.col(0xa9a395,{roughness:.95}),0);
      // 석등(비로전 앞)
      { const gs=[]; const c=(r1,r2,h,y)=>{ const g=new T.CylinderGeometry(r1,r2,h,8); g.translate(0,y+h/2,7.2); gs.push(g); }; c(.55,.6,.35,0); c(.14,.16,1.1,.35); c(.42,.3,.25,1.45); gs.push(bx(0,1.7,7.2,.6,.75,.6)); c(.05,.62,.35,2.45); c(.04,.08,.4,2.8); merge(gs,K.col(0xa9a395,{roughness:.95}),true); } }
    // ---------- 2: 처진소나무(우산형, 폭 약 18×20 m, 높이 약 6 m) ----------
    lay7(2);
    { K.cur=K.layer(2); const px=-24, pz=26;
      const bark=K.col(0x5a4636,{roughness:.95});
      const tr=[]; // 줄기·큰 가지(병합)
      { const g=new T.CylinderGeometry(.42,.55,2.4,10); g.translate(px,1.2,pz); tr.push(g); }
      const AR=[]; for(let i=0;i<9;i++){ const a=i/9*Math.PI*2+.3; const L=8.2+1.6*Math.sin(i*1.7); AR.push([a,L]); }
      const cyl=(x0,y0,z0,x1,y1,z1,r0,r1)=>{ const L=Math.hypot(x1-x0,y1-y0,z1-z0); const g=new T.CylinderGeometry(r1,r0,L,7); g.translate(0,L/2,0); const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3((x1-x0)/L,(y1-y0)/L,(z1-z0)/L)); g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(q)); g.translate(x0,y0,z0); tr.push(g); };
      for(const [a,L0] of AR){ const L=L0*.92; const ca=Math.cos(a), sa=Math.sin(a); const x1=px+ca*L*.45, z1=pz+sa*L*.45, x2=px+ca*L, z2=pz+sa*L; cyl(px,2.0,pz,x1,4.3,z1,.3,.2); cyl(x1,4.3,z1,x2,2.3,z2,.2,.08); }
      merge(tr,bark,true);
      // 우산처럼 처진 솔잎 지붕: 가운데 약 6.3 m, 가장자리 약 2 m까지 늘어짐 — 동서 약 17.6 m · 남북 약 20.3 m(타원), 가장자리 들쭉날쭉
      const RX=8.8, RZ=10.1; const rim=u=>1+.07*Math.sin(u*5+1)+.05*Math.sin(u*9+2)+.04*Math.sin(u*13);
      const yT=(u,v)=>6.3-4.2*Math.pow(v,1.7)+.35*Math.sin(u*7)*Math.sin(v*Math.PI*3)*v+.25*Math.sin(u*11+v*9);
      const P=(u,v,dy)=>{ const r=v*rim(u); return [px+Math.cos(u)*RX*r,yT(u,v)+dy,pz+Math.sin(u)*RZ*r]; };
      const top=surfG7((uu,vv)=>P(uu*Math.PI*2,vv,0),72,14); const bot=surfG7((uu,vv)=>P((1-uu)*Math.PI*2,vv,-(.75*(1-vv)+.35)),72,10);
      const sk=surfG7((uu,vv)=>{ const u=uu*Math.PI*2, r=rim(u); return [px+Math.cos(u)*RX*r,yT(u,1)-(.35)*vv,pz+Math.sin(u)*RZ*r]; },72,1);
      const ndl=K.col(0x3d5c35,{roughness:.92,flatShading:true}), ndl2=K.col(0x4e6e3f,{roughness:.92,flatShading:true});
      put(new T.Mesh(top,ndl),true); put(new T.Mesh(bot,K.col(0x2c4228,{roughness:.95,flatShading:true})),true); const skm=new T.Mesh(sk,ndl); skm.material.side=T.DoubleSide; put(skm,true);
      // 솔잎 덩어리 결(위에 얹은 작은 덩어리)
      const tufts=[]; for(let i=0;i<70;i++){ const u=E.r()*Math.PI*2, v=.15+E.r()*.82; const p=P(u,v,0); tufts.push([p[0],p[1]-.15,p[2],u,1.6+E.r()*1.2,.55,1.4+E.r()*1.0]); } const cg=new T.IcosahedronGeometry(.5,0); inst(cg,ndl2,tufts,true);
      // 늘어진 가지 끝을 받친 지주(추정) · 둘레 낮은 돌 울
      const sp=[]; for(const [a,L0] of AR){ const L=L0*.74; sp.push([px+Math.cos(a)*L,0,pz+Math.sin(a)*L]); } inst(cylG(.07,2.7,6,.07),K.col(0x6b5a48),sp,true);
      const rg=[]; for(let i=0;i<40;i++){ const a=i/40*Math.PI*2; rg.push([px+Math.cos(a)*10.6,0,pz+Math.sin(a)*11.6,-a,.9,.35,.28]); } inst(boxG(1,1,1),K.col(0x9e978a,{roughness:.95}),rg,true); }
    // ---------- 3: 만세루(긴 맞배 누각) · 새 대웅보전 · 범종루 ----------
    lay7(3);
    { const M=hall7({x:37,z:23.5,ry:Math.PI,layer:3,bays:[4,4,4,4.4,4,4,4],dbays:[2.7,2.8,2.8,2.7],y0:.7,bm:.8,H:4.4,cr:.27,inner:true,ik:true,dan:false,roof:'m',rh:3.6,ov:1.7,sori:.2,fill:(sd,i)=>sd==='f'?'open':(sd==='b'?'board':'board')}); pung7(M,1.7,C7.WDD); }
    { hall7({x:35,z:-17,layer:3,bays:[3.4,3.6,4.0,3.6,3.4],dbays:[3.0,3.4,3.0],y0:1.6,bm:1.1,baseMat:ASH,H:4.2,cr:.27,dapo:true,dan:true,roof:'p',rh:3.9,ov:2.1,sori:.8,fill:(sd)=>sd==='f'?'door':'wall'});
      K.cur=K.layer(3); stairs7(35,-17+9.4/2+1.4,5,1.6,6,0,ASH); }
    { const B=hall7({x:-47,z:33.5,ry:Math.PI/2,layer:3,bays:[3.0,3.6,3.0],dbays:[2.8,2.8],y0:.3,bm:.5,lift:3.0,sqLow:true,H:2.8,cr:.2,ik:true,dan:true,roof:'p',rh:2.8,ov:1.6,sori:.6,fill:()=> 'open'}); }
    // 승가대학·요사(덩어리 한옥) · 담
    { lay7(4); for(const [x,z,n,ry] of [[-30,-30,6,0],[-46,-12,5,Math.PI/2],[-12,-38,4,0],[58,4,5,-Math.PI/2]]){ const bays=[]; for(let i=0;i<n;i++) bays.push(2.7); hall7({x,z,ry,layer:4,bays,dbays:[2.4,2.4],y0:.6,bm:.6,H:3.0,cr:.18,ik:true,dan:false,roof:'p',rh:2.6,ov:1.3,fill:(sd,i)=>sd==='f'?(i%2?'door':'win'):'wall'}); }
      K.cur=K.layer(4); wallsI([[-60,-50,60,-50],[-60,-50,-60,24],[60,-50,60,8]],1.9,C7.WH,{th:.5}); }
    // ---------- 배경: 솔숲(들머리)·마당 나무 ----------
    { const P=[]; for(let k=0;k<160;k++){ const x=-200+E.r()*150, z=36+E.r()*40; if(river(x,z)) continue; P.push([x,TR.h(x,z),z,13+E.r()*7,1,E.r(),1]); }
      for(const [x,z,k] of [[-50,-2,1],[50,8,0],[-55,18,1],[55,-36,0],[-36,-46,0],[12,-46,1],[48,-46,0]]) P.push([x,0,z,k?12:13,k,E.r(),k?1:1.2]);
      E.forest(P,{trunks:true,cast:true,grp:K.life}); }
    tidy7(1); K.cur=null;
  }},
 chilgung:{dims:"서울 종로구 궁정동, 청와대 서쪽 · 조선 왕을 낳은 후궁 일곱 분의 신주를 모신 사당 일곽 · 1725(영조 1) 영조가 어머니 숙빈 최씨의 사당 숙빈묘를 지음 → 1753 육상궁으로 높임 → 1870 연호궁을 육상궁 안으로 옮김 → 1882 불탄 뒤 이듬해 다시 지음 → 1908 저경궁·대빈궁·선희궁·경우궁을 옮겨 육궁 → 1929 덕안궁이 들어와 칠궁 · 사당은 동쪽에서 서쪽으로 육상궁(연호궁 합사)·덕안궁·경우궁·선희궁·대빈궁·저경궁 순 · 재실 풍월헌·송죽재, 냉천정과 냉천, 긴 돌 연못 '자연' · 1966 사적 · 면적 약 27,150 ㎡ · 1968년 뒤 일반 관람 금지 → 2001 청와대 관람과 함께 → 2018 단독 관람",desc:"칠궁은 조선의 왕을 낳았지만 왕비가 되지 못한 후궁 일곱 분의 사당을 한곳에 모은 곳이에요. 영조가 어머니 숙빈 최씨를 위해 1725년에 지은 사당이 시작이고, 1908년과 1929년에 서울 곳곳에 흩어져 있던 사당들이 이리로 옮겨 와 일곱 사당이 되었어요. 낮은 담으로 나뉜 작은 마당마다 정면 세 칸 남짓한 맞배 지붕 사당이 한 채씩 서 있어, 궁이라는 이름보다 훨씬 조용하고 단정한 분위기예요. 그중 경종의 어머니 희빈 장씨를 모신 대빈궁은 둥근 기둥과 한 단 높은 계단으로 조금 더 격을 높였어요. 재실 앞을 지나 동쪽으로 가면 영조가 자주 들렀다는 냉천정과 샘, 그리고 길쭉한 돌 연못 '자연'이 있는 작은 뜰이 나와요. 1968년 뒤로 오랫동안 닫혀 있다가 2018년부터 따로 둘러볼 수 있게 되었어요.",feats:["담으로 나뉜 작은 마당마다 한 채씩 선 맞배 지붕 사당","왕을 낳은 후궁 일곱 분 — 동쪽 육상궁부터 서쪽 저경궁까지 한 줄","둥근 기둥과 높은 계단으로 격을 높인 대빈궁","냉천정과 샘, 길쭉한 돌 연못 '자연'이 있는 뜰","제사를 준비하던 재실 풍월헌·송죽재와 오래된 나무 그늘"],see:["담 너머로 겹겹이 보이는 사당 지붕들","냉천정 마루와 그 앞 길쭉한 연못","외삼문을 들어서며 만나는 큰 나무 그늘과 재실"],plan:{"w":110,"d":70,"walls":[[24,-22,13,7],[6,-22,9,6],[-9,-22,9,6],[-23,-22,9,6],[-38,-22,10,7],[-52,-22,9,6],[36,0,16,7]],"notes":[[30,-19,"육상궁·연호궁"],[10,-19,"덕안궁"],[-4,-19,"경우궁"],[-18,-19,"선희궁"],[-33,-19,"대빈궁"],[-47,-19,"저경궁"],[44,3,"풍월헌·송죽재(재실)"],[58,-16,"냉천정"],[58,-6,"자연(연못)"],[36,16,"외삼문"],[0,-50,"북악산"]],"grid":5},sec:{"h":8,"d":7,"hanok":1},eye:{"az":1.42,"el":0.1,"dist":0.2,"cy":3,"cx":2,"cz":-16},thumb:{"c":[-8,-20],"y":3,"r":36,"az":1.42,"el":0.42},build(K){
// 출처: 한국민족문화대백과 「서울 육상궁(칠궁)」(종로구 창의문로 12, 1966 사적, 27,150 ㎡, 사당이 동서로 나란히 — 동쪽부터 육상궁·연호궁·덕안궁·경우궁·선희궁·대빈궁·저경궁, 행랑·재실 2(송죽재·풍월헌), 냉천정·초정·처진 소나무·긴 돌 연못·벽돌담, 외삼문, 1725 숙빈묘 → 1753 육상궁, 1882 소실 뒤 재건, 1908 다섯 사당 이전, 1929 덕안궁) · 서울시 내 손안에 서울 「왕의 어머니 모신 '칠궁'은 왜 궁궐이 아닐까?」(외삼문 들어서면 큰 나무 그늘, 중문 뒤 재실 풍월헌·송죽재, 육상궁 영역에 연호궁 합사, 냉천정 — 영조 어진 봉안, 대빈궁 영역에 저경궁·대빈궁·선희궁·경우궁, 대빈궁은 두리기둥·한 단 높은 계단, 1870 연호궁, 1968 관람 금지 → 2001 청와대 관람 코스 → 2018 단독 관람)
// 추정: 사당 칸수·크기(정면 3칸·측면 2칸 맞배로 통일 — 실제는 사당마다 조금씩 다름), 각 사당 마당·담 크기와 정확한 위치(동서 한 줄 개념 배치), 삼문 형식, 재실 모양(ㄱ자 대신 일자 두 채), 냉천정 크기(정면 2칸), 연못 크기, 담 재료, 지형 경사, 나무 위치. 모형 정면(+z)=남쪽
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

    // ---------- 0: 지형 — 북악산 남쪽 기슭 낮은 단, 뒤(북) 산 ----------
    K.layer(0);
    const base=(x,z)=>{ let h=0; if(z<-36) h+=(-36-z)*.18; return h; };
    const TR=site7({flat:[-66,76,-44,22],R:2600,ramp:160,hold:20,rough:.5,base,
      xs:(()=>{ const L=[]; for(let x=-80;x<=84;x+=4) L.push(x); return L; })(), zs:(()=>{ const L=[]; for(let z=-60;z<=40;z+=4) L.push(z); return L; })(),
      hills:[[-60,-560,700,420,300,1.3],[-700,-380,480,520,280,1.25],[600,-640,520,420,230,1.3],[-900,700,620,420,120,1.3]],
      groundC:(x,z,n)=>[.58+.03*n,.55+.03*n,.46+.03*n],near:40,
      forest:{R:1500,sp:9,clear:6,minH:-1,dens:.88,h:12,hv:6,ok:(x,z)=>z<-40||(Math.abs(x-6)>74&&z<20)||z>150}});
    { K.cur=K.layer(0); flat7(6,-12,136,56,.03,MAS,3);
      for(const [x,z,w,d] of [[-40,7,30,10],[-6,7,30,10],[58,8,24,10]]) flat7(x,z,w,d,.045,C7.GRS,4);
      K.cur=K.life; flat7(0,28,900,11,.02,C7.ASP,8); flat7(0,21.6,900,2.0,.05,C7.GRAN,3); }
    // ---------- 1: 사당 일곱(여섯 채) — 동→서 한 줄, 마당마다 담과 삼문 ----------
    lay7(1);
    const SH=[[30,'육상궁·연호궁',[3.0,3.4,3.0],1],[10,'덕안궁',[2.6,3.0,2.6],0],[-4,'경우궁',[2.6,3.0,2.6],0],[-18,'선희궁',[2.6,3.0,2.6],0],[-33,'대빈궁',[2.8,3.2,2.8],2],[-48,'저경궁',[2.6,3.0,2.6],0]];
    const segs=[], gates=[];
    for(const [x,nm,bays,kind] of SH){ const W=bays.reduce((a,b)=>a+b,0); const cw=W+5.4, zc=-21, zf=-21+11;
      const S=hall7({x,z:zc,layer:1,bays,dbays:[2.5,2.5,1.7],y0:kind===2?1.35:.95,bm:.8,baseMat:kind===2?ASH:STW,H:3.3,cr:kind===2?.21:.18,sqUp:kind!==2,inner:true,ik:true,dan:true,roof:'m',rh:2.9,ov:1.35,sori:.25,fill:(sd)=>sd==='f'?'open':(sd==='b'?'wall':'board')});
      pung7(S,1.35,C7.RUD);
      // 앞 툇간 안쪽 판문 줄(신실 문)
      K.cur=S.g; const yb=S.yb; const dz=-S.D/2+1.7+.0; const dr=[]; for(let i=0;i<bays.length;i++){ const a0=S.xs[i]+.25, a1=S.xs[i+1]-.25; dr.push([(a0+a1)/2,yb+.22+.4,S.zs[S.zs.length-2],0,a1-a0,2.5,.1]); } inst(boxG(1,1,1),C7.DOOR,dr,true); inst(boxG(1,1,1),C7.WDD,dr.map(d=>[d[0],yb+.22,d[2],0,d[4],.4,.16]),true);
      K.cur=K.layer(1); stairs7(x,zc+S.D/2+.85,2.2,kind===2?1.35:.95,kind===2?6:4,0,ASH);
      // 마당 담(뒤·옆) + 앞 담(가운데 삼문 자리 비움)
      const x0=x-cw/2, x1=x+cw/2, zb=zc-S.D/2-3.2; segs.push([x0,zb,x1,zb],[x0,zb,x0,zf],[x1,zb,x1,zf],[x0,zf,x-2.9,zf],[x+2.9,zf,x1,zf]);
      gates.push([x,zf]); flat7(x,(zb+zf)/2,cw-.6,zf-zb-.6,.05,ASH,2.4).material=K.col(0xcfc7b4,{roughness:.95}); }
    wallsI(segs,2.0,C7.WH,{th:.45});
    // 삼문(가운데 높은 문 + 양옆 낮은 문 — 하나의 맞배로 근사)
    lay7(2);
    for(const [x,z] of gates){ const G=hall7({x,z,layer:2,bays:[1.4,1.9,1.4],dbays:[1.7],y0:.3,bm:.3,H:2.35,cr:.13,sqUp:true,ik:false,dan:true,roof:"m",rh:1.7,ov:.85,sori:.1,fill:(sd)=>(sd==='f')?'pan':'open'}); }
    // ---------- 3: 재실(풍월헌·송죽재) · 외삼문 · 행랑 ----------
    lay7(3);
    hall7({x:36,z:2,layer:3,bays:[2.6,2.6,2.8,2.6,2.6],dbays:[2.4,2.4],y0:.7,bm:.6,H:3.0,cr:.17,sqUp:true,ik:true,dan:false,roof:'p',rh:2.6,ov:1.3,fill:(sd,i)=>sd==='f'?(i%2?'door':'win'):'wall'});
    hall7({x:51,z:5,ry:-Math.PI/2,layer:3,bays:[2.5,2.5,2.5],dbays:[2.3,2.3],y0:.6,bm:.5,H:2.9,cr:.16,sqUp:true,ik:true,dan:false,roof:'p',rh:2.4,ov:1.2,fill:(sd,i)=>sd==='f'?(i===1?'door':'win'):'wall'});
    { const G=hall7({x:36,z:16,layer:3,bays:[2.4,3.0,2.4],dbays:[2.2,2.2],y0:.45,bm:.4,H:3.0,cr:.17,sqUp:true,inner:true,ik:true,dan:true,roof:'m',rh:2.4,ov:1.1,fill:(sd)=>'open'}); pung7(G,1.1,C7.RUD);
      // 대문짝(가운데 줄 판문)
      K.cur=G.g; const dr=[]; for(let i=0;i<3;i++){ const a0=G.xs[i]+.2, a1=G.xs[i+1]-.2; dr.push([(a0+a1)/2,G.yb+.25,0,0,a1-a0,2.5,.12]); } inst(boxG(1,1,1),C7.PAN,dr,true); }
    { K.cur=K.layer(3); wallsI([[-60,16,31.6,16],[40.4,16,72,16],[72,16,72,-40],[-60,16,-60,-40],[22,8,22,-8],[22,-30,22,-40]],2.3,K.col(0x9a7c69,{roughness:.95}),{th:.5}); }
    // ---------- 4: 냉천정 · 냉천 · 자연(긴 돌 연못) ----------
    lay7(4);
    { hall7({x:58,z:-17,layer:4,bays:[2.6,2.6],dbays:[2.4,2.4],y0:.75,bm:.6,baseMat:ASH,H:2.9,cr:.17,sqUp:true,ik:true,dan:true,roof:'p',rh:2.5,ov:1.3,fill:(sd,i)=>sd==='f'?(i===0?'open':'door'):'wall'});
      K.cur=K.layer(4); stairs7(56.7,-17+2.4+.8,1.4,.75,3,0,ASH);
      // 자연: 긴 네모 돌 연못(약 8×1.6 m 추정) — 돌 테두리 + 물
      tbox(58,-.5,-6,9.4,.75,2.6,ASH,2.4); const w=new T.Mesh(new T.PlaneGeometry(8.4,1.6),E.WATER); w.rotation.x=-Math.PI/2; w.position.set(58,.12,-6); put(w,false);
      K.b(58,-.4,-6,8.4,.5,1.6,K.col(0x3d4a44));
      // 냉천(샘) — 돌 우물틀
      tbox(64,0,-13,1.6,.5,1.6,ASH,2.4); K.b(64,.38,-13,1.0,.14,1.0,K.col(0x3d4a44));
      // 초정(초가 정자 — 추정 위치)
      hexPav(66,0,-2,1.8,2.4,{col:C7.WD}); }
    // ---------- 배경: 큰 나무 그늘 · 북악산 숲 ----------
    { const P=[]; for(const [x,z,k,h] of [[27,10,0,12],[46,10,0,12],[64,10,1,11],[67,-30,0,12],[48,-34,1,11],[-56,10,0,11],[-66,-6,1,11],[-68,-30,0,12],[-58,-46,1,11],[0,-46,0,12],[24,-46,1,11],[-26,-46,0,12],[-62,25,0,10],[76,25,0,10]]) P.push([x,TR.h(x,z),z,h,k,E.r(),1.1]);
      E.forest(P,{trunks:true,cast:true,grp:K.life}); }
    tidy7(1); K.cur=null;
  }},
 museom:{dims:"경북 영주시 문수면 수도리 · 내성천이 마을의 세 면을 휘감아 도는 물돌이 마을 · 1666(현종 7) 반남 박씨 박수가 강 건너에서 들어와 터를 잡음(만죽재) → 그 증손녀와 혼인한 예안(선성) 김씨 김대가 들어와 두 성씨 집성촌 · 대한제국 때 120여 가구 → 지금 약 50가구, 전통 가옥 40여 동 · 해우당(경북 민속문화유산), 만죽재(1666, 마을에서 가장 오래된 집) 등 경북 북부식 ㅁ자 뜰집과 초가 · 외나무다리: 길이 약 150 m, 폭 약 30 cm — 장마 때마다 떠내려가 해마다 새로 놓던 다리, 1983 콘크리트 다리(수도교)가 생기며 사라졌다가 2005 다시 놓음 · 2013 국가민속문화유산",desc:"무섬마을은 내성천이 마을을 삼면으로 휘감아 돌아 '물 위에 뜬 섬'처럼 보인다고 붙은 이름이에요. 1666년 반남 박씨가 처음 들어와 살기 시작했고, 뒤에 예안(선성) 김씨가 들어와 두 집안이 함께 사는 마을이 되었어요. 마을 안에는 가운데 마당을 둘러싼 경북 북부식 ㅁ자 기와집과 낮은 초가가 섞여 있고, 그중 해우당과 만죽재가 대표 고택이에요. 마을 앞 넓은 모래톱 위로는 폭이 한 뼘 남짓한 외나무다리가 S자로 굽이치며 강을 건너는데, 예전에는 이 다리가 바깥으로 나가는 유일한 길이라 장마에 떠내려가면 해마다 다시 놓았어요. 1983년 콘크리트 다리가 생기며 사라졌다가 2005년에 다시 놓아, 지금은 마을을 대표하는 풍경이 되었어요.",feats:["내성천이 세 면을 감싸 도는 물돌이 지형 — 육지 속의 섬","넓고 하얀 모래톱 위를 S자로 건너는 외나무다리(약 150 m, 폭 약 30 cm)","가운데 마당을 둘러싼 경북 북부식 ㅁ자 뜰집 — 해우당·만죽재","기와집 사이사이 낮은 초가와 흙돌담 골목","1666년 반남 박씨 입향 뒤 두 성씨가 이어 온 집성촌"],see:["강 건너 모래톱에서 본 외나무다리와 그 너머 마을","외나무다리 한가운데에서 본 물과 모래, 휘어지는 다리","마을 뒤 언덕에서 내려다본 물돌이 강줄기"],plan:{"w":420,"d":380,"walls":[],"circles":[[0,-50,140]],"lines":[[[0,64],[8,95],[-6,125],[4,160],[0,188]]],"notes":[[0,-40,"무섬마을"],[-30,10,"해우당"],[24,0,"만죽재"],[0,125,"외나무다리"],[-150,90,"내성천 모래톱"],[210,40,"수도교(콘크리트 다리)"],[0,-220,"뒷산"]],"grid":20},sec:{"h":8,"d":12,"hanok":1},eye:{"az":1.64,"el":0.045,"dist":0.16,"cy":3,"cx":0,"cz":118},thumb:{"c":[0,42],"y":2,"r":100,"az":1.62,"el":0.2},build(K){
// 출처: 한국학중앙연구원 디지털인문학 위키 「영주 무섬마을」(1666 박수(반남 박씨) 입향, 증손서 김대(예안 김씨), 약 50가구·전통 가옥 40여 동, 대한제국 때 120여 가구, 내성천이 삼면을 감싸 섬처럼, 외나무다리 — 장마 때마다 떠내려가 해마다 새로 놓음, 1983 콘크리트 다리로 사라짐 → 2005 복원, 2013 국가민속문화유산, 해우당·만죽재(1666, 가장 오래된 한옥)·김위진 가옥·김규진 가옥) · 위키트리 「총 150m 외나무다리로 들어가는 '이 마을'」(외나무다리 길이 약 150 m·폭 약 30 cm, 수도교, 경북 대표 물돌이 마을)
// 분위기 재현: 집 배치·골목·담은 실제 지도를 따른 것이 아니라 ㅁ자 기와집과 초가가 섞인 마을의 분위기를 재현한 개념 배치(해우당·만죽재 위치도 개념)
// 추정: 강 너비(모래톱 약 130 m로 압축)·물길 위치와 폭, 외나무다리 경로·받침 간격·높이(모형에서 약 135 m), 마을 땅 높이(모래톱보다 약 3 m 위), 집 크기·수(ㅁ자 11채 + 일자 기와집·초가 여러 채), 수도교 위치·모양, 뒷산 높이, 나무 위치. 모형 정면(+z)=남쪽 강 건너(외나무다리 쪽)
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

    // ---------- 0: 지형 — 마을 언덕(섬처럼) · 모래톱 · 물길 · 강 건너 들 · 뒷산 ----------
    K.layer(0);
    const CZ=-50, WY=.12;
    const qf=(x,z)=>Math.hypot(x,(z-CZ)/.8);
    const ang=(x,z)=>Math.atan2((z-CZ)/.8,x);
    const band=(x,z)=>{ const q=qf(x,z); return z>-150&&q>138&&q<300; };
    const chan=(x,z)=>{ if(!band(x,z)) return false; const a=ang(x,z), q=qf(x,z); const c=205+28*Math.sin(a*3.1+.6)+10*Math.sin(a*7); return Math.abs(q-c)<16+5*Math.sin(a*5); };
    const base=(x,z)=>{ const q=qf(x,z); let h;
      if(z<-150){ h=3.2+(-150-z)*.035; }
      else if(q<138) h=3.2-.4*E.ss((q-110)/28)+(q<110?.4*E.fbm(x*.02,z*.02,2):0);
      else if(q<300) h=.5+.25*E.fbm(x*.03,z*.03,2);
      else h=.5+2.6*E.ss((q-300)/14);
      if(z<-150&&q<300) h=Math.max(h,3.2);
      return h; };
    const isSand=(x,z)=>band(x,z)&&!chan(x,z);
    const TR=site7({flat:[-330,330,-150,320],R:2600,ramp:260,hold:30,rough:.5,base,water:chan,waterY:WY,
      xs:(()=>{ const L=[]; for(let x=-330;x<=330;x+=4) L.push(x); return L; })(), zs:(()=>{ const L=[]; for(let z=-180;z<=330;z+=4) L.push(z); return L; })(),
      hills:[[0,-600,600,330,80,1.3],[-560,-260,360,380,170,1.3],[560,-240,380,380,160,1.3],[-520,640,520,360,150,1.3],[520,700,520,360,170,1.3],[0,1100,700,360,210,1.3]],
      cf:(x,z,h,ny)=>{ if(chan(x,z)) return [.42,.43,.38]; const n=E.fbm(x*.1,z*.1,2); if(isSand(x,z)) return [.68+.04*n,.62+.04*n,.5+.04*n]; const q=qf(x,z); if(q<138&&z>-150) return [.5+.04*n,.52+.05*n,.36+.03*n]; if(q<330&&z>-150) return [.52+.05*n,.56+.05*n,.36+.03*n]; return E.mcol(x,z,h,ny,{far:700,farW:1200}); },
      forest:{R:1600,sp:11,clear:10,minH:6,dens:.8,h:11,hv:6}});
    // ---------- 1: 외나무다리(S자, 통나무 반쪽을 이은 길 + Y자 받침) ----------
    lay7(1);
    { K.cur=K.layer(1); const LOG=K.col(0x9c8462,{roughness:.95}), LEG=K.col(0x6e5a44,{roughness:.95});
      const path=t=>[ 9*Math.sin(t*Math.PI*2.0)+4*Math.sin(t*Math.PI*5), 62+128*t ];
      const pts=[]; const N=60; for(let i=0;i<=N;i++) pts.push(path(i/N));
      const logs=[], legs=[]; const yd=WY+.75;
      for(let i=0;i<N;i++){ const [x0,z0]=pts[i], [x1,z1]=pts[i+1]; const L=Math.hypot(x1-x0,z1-z0); const a=Math.atan2(x1-x0,z1-z0); const g=new T.CylinderGeometry(.17,.17,L+.06,8,1,false,0,Math.PI); g.rotateZ(Math.PI/2); g.rotateY(Math.PI/2); g.rotateY(a); g.translate((x0+x1)/2,yd,(z0+z1)/2); logs.push(g);
        const yb=Math.max(WY-.3,TR.h(x0,z0)-.2); for(const s of [-1,1]){ const lg=new T.CylinderGeometry(.05,.06,yd-yb,5); lg.translate(0,(yd-yb)/2,0); lg.rotateZ(s*.22); lg.rotateY(a); lg.translate(x0-Math.cos(a)*s*.18,yb,z0+Math.sin(a)*s*.18); legs.push(lg); } }
      // 비켜서는 곳(짧은 곁다리 두 군데 — 위치 추정)
      for(const t of [.36,.68]){ const [x,z]=path(t); const g=new T.CylinderGeometry(.17,.17,3.2,8,1,false,0,Math.PI); g.rotateZ(Math.PI/2); g.rotateY(Math.PI/2); g.translate(x+.42,yd,z); logs.push(g); }
      merge(logs,LOG,true); merge(legs,LEG,true);
      // 다리 양 끝 강가로 내려오는 흙길
      flat7(pts[0][0],56,2.4,14,3.0,MAS,3); flat7(pts[N][0],196,2.4,14,.62,MAS,3); }
    // ---------- 2: 마을 — ㅁ자 뜰집(기와) · 일자 기와집 · 초가 · 흙돌담 ----------
    lay7(2);
    { const H=[]; const W=[]; let s=71; const rr=()=>{ s=(s*16807)%2147483647; return s/2147483647; };
      const yAt=(x,z)=>TR.h(x,z)+.05;
      const mja=(x,z,a,w,d)=>{ const y=yAt(x,z); const cs=Math.cos(a), sn=Math.sin(a); const P=(lx,lz)=>[x+lx*cs+lz*sn,z-lx*sn+lz*cs];
        for(const [lx,lz,ww,dd,aa] of [[0,d/2-2.3,w,4.6,0],[0,-d/2+2.3,w,4.6,0],[-w/2+2.2,0,d-4.6,4.4,Math.PI/2],[w/2-2.2,0,d-4.6,4.4,Math.PI/2]]){ const [px,pz]=P(lx,lz); H.push({x:px,z:pz,a:a+aa,w:ww,d:dd,k:'tile',y,wh:2.5,rh:2.3}); }
        W.push([x,z,a,w+8,d+8,y]); };
      // 대표 고택 두 채(해우당·만죽재 — 위치는 개념)
      mja(-30,10,.05,14,13); mja(24,0,-.06,13,12);
      const spots=[[-70,-8],[62,-22],[-8,-36],[-52,-48],[40,-58],[0,-84],[-86,-70],[86,-46],[-30,-96]];
      spots.forEach(([x,z],i)=>mja(x+(rr()-.5)*4,z+(rr()-.5)*4,(rr()-.5)*.3,11+rr()*3,10+rr()*2.5));
      // 일자 기와집·초가(ㄱ·일자) — 개념 배치
      const occ=[[-30,10],[24,0]].concat(spots);
      for(let z=-110;z<=46;z+=17) for(let x=-120;x<=120;x+=17){ const xx=x+(rr()-.5)*7, zz=z+(rr()-.5)*7; if(qf(xx,zz)>118) continue; if(Math.abs(xx-2)<9&&zz>20) continue; if(occ.some(([ox,oz])=>Math.hypot(ox-xx,oz-zz)<15)) continue; if(rr()<.3) continue;
        const y=yAt(xx,zz), a=(rr()-.5)*.4, th=rr()<.62; H.push({x:xx,z:zz,a,w:th?8+rr()*2:10+rr()*3,d:th?4.4:5,k:th?'th':'tile',y,wh:th?2.0:2.5,rh:th?1.6:2.3});
        if(th&&rr()<.5) H.push({x:xx+Math.cos(a)*4.2-Math.sin(a)*3.2,z:zz-Math.sin(a)*4.2-Math.cos(a)*3.2,a:a+Math.PI/2,w:5,d:3.8,k:'th',y,wh:1.9,rh:1.4});
        if(rr()<.55) W.push([xx,zz,a,14,12,y]); }
      village7(H,{wallT:C7.WH,wallM:C7.MUD});
      yardWalls7(W,1.4,K.col(0x9a8b74,{roughness:1}),C7.GW);
      // 마을 안 길(흙길) — 다리에서 마을 가운데로
      K.cur=K.layer(2); for(const [x,z,w,d,ry] of [[2,40,3.2,30,0],[0,8,3,34,.05],[-40,-20,70,3,.15],[40,-30,70,3,-.12]]) { const m=flat7(x,z,w,d,yAt(x,z)+.03,MAS,3,ry); } }
    // ---------- 배경: 수도교(콘크리트 다리, 동쪽) · 물가 나무 · 마을 뒤 숲 ----------
    { K.cur=K.life; const CB=K.col(0xb4b0a6,{roughness:.9}); const yb=4.0;
      // 마을 동쪽 강을 건너는 낮은 콘크리트 다리(위치·모양 추정)
      const bx0=210, bz=10; K.b(bx0,yb,bz,170,.7,5.5,CB); for(let i=0;i<12;i++) K.b(bx0-80+i*14.5,0,bz,1.2,yb,4.2,CB); K.b(bx0,yb+.7,bz+2.6,170,.6,.2,CB); K.b(bx0,yb+.7,bz-2.6,170,.6,.2,CB); }
    { const P=[]; for(let k=0;k<160;k++){ const a=E.r()*Math.PI*2, q=100+E.r()*36; const x=Math.cos(a)*q, z=CZ+Math.sin(a)*q*.8; if(z>30&&Math.abs(x)<14) continue; if(z<-150) continue; if(z>-20&&E.r()<.6) continue; P.push([x,TR.h(x,z),z,8+E.r()*6,E.r()<.6?1:0,E.r(),1]); }
      for(let k=0;k<70;k++){ const x=-120+E.r()*240, z=-120-E.r()*60; P.push([x,TR.h(x,z),z,10+E.r()*6,1,E.r(),1]); }
      for(let k=0;k<30;k++){ const x=-110+E.r()*220, z=-100+E.r()*150; if(qf(x,z)>115||(Math.abs(x)<10&&z>0)) continue; P.push([x,TR.h(x,z),z,7+E.r()*4,0,E.r(),.9]); }
      E.forest(P,{trunks:true,cast:false,grp:K.life}); }
    tidy7(1); K.cur=null;
  }},
};
