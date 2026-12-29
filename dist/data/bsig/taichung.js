__bsigFill({"taichung":function(K){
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
  }});
