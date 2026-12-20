__bsigFill({"brihadisvara":function(K){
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

  }});
