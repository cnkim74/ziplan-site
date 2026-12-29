__bsigFill({"yamoussoukro":function(K){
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
  }});
