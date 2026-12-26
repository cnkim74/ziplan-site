__bsigFill({"thebroad":function(K){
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
  }});
