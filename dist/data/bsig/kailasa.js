__bsigFill({"kailasa":function(K){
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

  }});
