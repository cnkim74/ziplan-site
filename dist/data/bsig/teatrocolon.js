__bsigFill({"teatrocolon":function(K){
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
  }});
