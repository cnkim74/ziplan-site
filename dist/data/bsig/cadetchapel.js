__bsigFill({"cadetchapel":function(K){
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

  }});
