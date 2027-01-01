__bsigFill({"npm":function(K){
    // 출처: 국립고궁박물원 특별전 「Classical Architecture in Modern Taiwan」(1961 건립 결정·1965 완공, '기(器)'자 평면·양옆 대칭 날개·가운데로 흐르는 동선, 고전 양식 외관) · 위키백과 영문 「Huang Baoyu」(공모 당선자 왕다훙이 정부 요구대로 고치기를 거부해 황바오위 안 채택, 약 1965) · The News Lens 「台北的中國古典式建築」(1955~1966 타이베이 중국 고전식 건물 가운데 가장 큼, 황바오위의 세 원칙 — 타이베이 입지·보존 우선·'오실명당' 배치) · 연합보 udn 2025(정관 정비안: 로비 증설, '대홍문(大紅門)'을 정문으로 되살림)
    // 추정: 본채·날개·끝 누각 크기와 높이(본채 약 40 × 28 m, 처마 14·22 m, 용마루 약 31 m), 지붕 형식 배치(팔작·두 겹 처마), 벽 색(밝은 크림), 창 리듬, 계단 단 수·높이(약 12 m), 길 길이·패방 위치(앞 약 150 m)·칸 수(5칸 6기둥)·높이, 뒤쪽 늘린 동, 뒷산 높이와 숲 — 1차 도면·치수 자료를 찾지 못함
    // 좌표: +z = 남쪽 앞(패방·길), -z = 뒷산, 본채 중심 (0,0), 본관 단 높이 = 0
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
    const S=(()=>{ let sd=29; return ()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; }; })();
    const GRN=K.col(0x3d7a5a,{roughness:.42,metalness:.05}), GRU=K.col(0x2f4d3c,{roughness:.8}), RID=K.col(0x2e5e45,{roughness:.5});
    const WAL=K.col(0xeee3c8,{roughness:.85}), WAL2=K.col(0xe2d4b4,{roughness:.88}), RED=K.col(0x9b2a22,{roughness:.6}), WIN=K.col(0x3a4246,{roughness:.3,metalness:.2});
    const MAR=K.col(0xf1efe8,{roughness:.7}), STN=K.col(0xbdb8ad,{roughness:.95}), PAINT=K.col(0x2f6b72,{roughness:.7}), GOLD=K.col(0xb8893b,{roughness:.5,metalness:.3});
    const gR=(x,ye,z,w,d,h,dt,sori,swap)=>roofHF(x,ye,z,w,d,h,{dt,sori:sori||1,mat:GRN,under:GRU,rmat:RID,thk:.45,rw:1.1,rh:.9,swap:!!swap});
    // 기와 골(세로 줄) 대신 처마 밑 채색 두공 띠
    const bracket=(x,y,z,w,d)=>{ const gs=[]; gs.push(bx(x,y,z+d/2,w,1.1,.5)); gs.push(bx(x,y,z-d/2,w,1.1,.5)); gs.push(bx(x+w/2,y,z,.5,1.1,d)); gs.push(bx(x-w/2,y,z,.5,1.1,d)); merge(gs,PAINT); };
    const winRow=(x0,x1,y,z,h,n,face)=>{ const gs=[]; for(let i=0;i<n;i++){ const x=x0+(x1-x0)*(i+.5)/n; gs.push(bx(x,y,z+face*.06,(x1-x0)/n*.42,h,.1)); } merge(gs,WIN,false); };
    K.layer(0); E.own();
    // ---------- 땅(K.life): 뒷산 · 앞 비탈 · 길·패방 · 숲 ----------
    const hf=(x,z)=>{ let h=0; if(z>27) h=z<58?-12*(z-27)/31:-12; if(z<-70) h=40*E.ss((-z-70)/380)*(.55+.6*E.fbm(x*.004+2,z*.004,3))+E.peaks(x,z,[[-260,-520,420,300,150,1.4],[220,-600,380,320,120,1.3],[0,-900,900,400,240,1.2]]); if(Math.abs(x)>110&&z>-70) h+=E.ss((Math.abs(x)-110)/200)*14*E.fbm(x*.01,z*.01,2); return h; };
    { E.terrain(0,0,0,0,E.axis(2800,120,4,0),E.axis(2800,120,4,0),(x,z)=>{ const h=hf(x,z); if(Math.abs(x)<95&&z>-62&&z<27) return -.3; if(Math.abs(x)<13.5&&z>=27&&z<60) return h-1.2; return h; },(x,z,h,ny)=>{ const n=E.fbm(x*.03,z*.03,3); if(Math.abs(x)<100&&z>-70&&z<200) return [.40+.05*n,.50+.05*n,.30]; const c=E.mcol(x,z,h,ny,{far:600,farW:900,cx:0,cz:0,haze:[.66,.73,.78]}); return c; });
      const tr=E.scatter(-700,700,-800,300,12,hf,(x,z,h)=>{ if(Math.abs(x)<110&&z>-80&&z<200) return false; if(Math.abs(x)<34&&z>0) return false; return true; },(x,z)=>9+E.r()*6,(x,z)=>E.r()<.3?1:0);
      E.forest(tr,{cast:false,pal:[['#3a6a3a','#46783f','#2f5a33','#557f45']]});
      // 길 양옆 나무줄(열대 활엽)
      const rw=[]; for(let z=55;z<175;z+=10) for(const x of [-26,26]) rw.push([x,hf(x,z),z,7+E.r()*2,0,E.r(),1]); E.forest(rw,{cast:true});
    }
    // ---------- 0: 단·계단·길·패방 ----------
    K.layer(0);
    { // 본관 단(회색 돌) + 흰 난간
      tbox(0,-6,-2,150,6,58,E.tmat(E.wallTex('npm_stn','#bdb8ad',['#c6c1b6','#b3ad a1'.replace(' ',''),'#cac5ba','#aaa597'],40,60,140),0xbdb8ad,{roughness:.95}),3);
      K.b(0,0,-2,150.4,.3,58.4,STN);
      const bal=[]; const post=[]; const rail=(x0,z0,x1,z1)=>{ const L=Math.hypot(x1-x0,z1-z0), n=Math.round(L/2.2); const a=Math.atan2(z1-z0,x1-x0); bal.push(bx((x0+x1)/2,.3,(z0+z1)/2,L,.18,.35,-a)); bal.push(bx((x0+x1)/2,1.0,(z0+z1)/2,L,.16,.3,-a)); for(let i=0;i<=n;i++){ const t=i/n; post.push([x0+(x1-x0)*t,.3,z0+(z1-z0)*t,0,1,1,1]); } };
      rail(-75,27,-11,27); rail(11,27,75,27); rail(-75,27,-75,-31); rail(75,27,75,-31);
      merge(bal,MAR); inst(boxG(.32,1.15,.32),MAR,post,false);
      // 계단: 세 번 꺾임(단 사이 참) — 단 높이 0 → 길 -12
      const st=[]; let y=0, z=27; for(const [n,lw] of [[14,22],[14,22],[14,22]]){ for(let i=0;i<n;i++){ y-=.2857; z+=.42; st.push(bx(0,y,z,lw,.2857+.02,.44)); } z+=5; st.push(bx(0,y,z-2.5,lw+6,.3,5)); }
      merge(st,K.col(0xcdc8bd,{roughness:.9}));
      // 계단 옆 흰 난간·돌 벽
      { const sw=[]; for(const s of [-1,1]){ sw.push(bx(s*12.2,-12,38,1.2,12,22)); } merge(sw,STN); const sb=[]; for(const s of [-1,1]){ const g=new T.BoxGeometry(.4,.9,23); g.rotateX(Math.atan2(12,21)); g.translate(s*12.2,-6+.45,38); sb.push(g); } merge(sb,MAR); }
      // 길(패방까지)
      { const g=new T.PlaneGeometry(22,118,1,20); g.rotateX(-Math.PI/2); const p=g.attributes.position; for(let i=0;i<p.count;i++){ const z=p.getZ(i)+114; p.setZ(i,z); p.setY(i,hf(0,z)+.04); } g.computeVertexNormals(); put(new T.Mesh(g,K.col(0xd9d2c2,{roughness:.95})),false); }
      // 패방 '천하위공'(흰 대리석 5칸 6기둥, 초록 기와 — 칸 수·크기 추정)
      { const PZ=150, PY=hf(0,150); const xs=[-14.5,-8.5,-3.5,3.5,8.5,14.5]; const gs=[];
        xs.forEach(x=>{ const h=Math.abs(x)<4?12.5:Math.abs(x)<9?10.5:9; gs.push(bx(x,PY,PZ,1.2,h,1.2)); gs.push(bx(x,PY,PZ,2.2,1.2,2.2)); });
        for(const [x0,x1,y] of [[-3.5,3.5,10.2],[-8.5,-3.5,8.4],[3.5,8.5,8.4],[-14.5,-8.5,7],[8.5,14.5,7]]) gs.push(bx((x0+x1)/2,PY+y,PZ,x1-x0,1.4,1));
        merge(gs,MAR);
        K.b(0,PY+9.2,PZ+.55,5,.9,.1,K.col(0x2a4a7a,{roughness:.6}));
        for(const [x,w,y] of [[0,8.8,12],[-6,6.2,10],[6,6.2,10],[-11.5,7.4,8.5],[11.5,7.4,8.5]]){ gR(x,PY+y,PZ,w,3,1.2,.5,1.5); } }
      // 가로등·사람
      const pp=[]; for(let i=0;i<60;i++){ const z=40+S()*120, x=(S()-.5)*20; pp.push([x,hf(x,z)+.05,z,S()*6]); } for(let i=0;i<30;i++) pp.push([(S()-.5)*140,.3,12+S()*12,S()*6]);
      inst(E.mergeG([bx(0,0,0,.42,1.1,.3),bx(0,1.1,0,.5,.55,.32),bx(0,1.65,0,.22,.24,.22)]),K.col(0x3d4a6a,{roughness:.9}),pp);
    }
    // ---------- 1: 본관 몸 ----------
    K.layer(1);
    { // 본채(가운데): 3층 몸 + 두 겹 처마
      K.b(0,.3,0,40,13.7,28,WAL); winRow(-16,16,6,14,5.5,8,1); winRow(-16,16,6,-14,5.5,8,-1);
      // 앞 주랑: 붉은 기둥 6 + 붉은 큰 문
      { const co=[]; for(let i=0;i<6;i++) co.push([-12.5+i*5,.3,16.4,0,1,1,1]); inst(cylG(.55,9.5,12,.55),RED,co); K.b(0,9.8,16.4,28,1.2,1.6,PAINT); K.b(0,.3,14.9,28,.2,3.2,STN);
        for(const x of [-5,0,5]) K.b(x,.3,14.06,3.2,5.8,.12,RED); for(const x of [-5,0,5]) merge([bx(x,.3+2.9,14.14,2.6,.12,.06)],GOLD,false); }
      bracket(0,12.8,0,40.6,28.6);
      gR(0,14,0,49,37,3.2,0,1.2); // 아래 처마(우진각 띠)
      K.b(0,14,0,34,8.2,22,WAL); winRow(-13,13,16,11,4,6,1); bracket(0,21.2,0,34.6,22.6);
      gR(0,22.2,0,44,31,8.8,.42,1.6); // 위 팔작
      // 날개(양옆, 2층) + 끝 누각(팔작이 앞으로 — 박공면이 정면)
      for(const s of [-1,1]){ const wx=s*36; K.b(wx,.3,-.5,32,10.7,22,WAL2); winRow(wx-13,wx+13,2.5,10.5,3.6,7,1); winRow(wx-13,wx+13,6.8,10.5,2.8,7,1); bracket(wx,10.2,-.5,32.6,22.6);
        gR(wx,11,-.5,38,28,5.8,.34,1.1);
        const ex=s*60; K.b(ex,.3,-1,16,12.2,26,WAL); winRow(ex-5,ex+5,3,12,3.8,3,1); winRow(ex-5,ex+5,7.6,12,3.2,3,1); bracket(ex,11.6,-1,16.6,26.6);
        gR(ex,12.5,-1,22,32,6.6,.45,1.3,true); }
      // 뒤쪽 늘린 전시동(가운데 뒤, 낮은 팔작) — 추정
      K.b(0,.3,-36,80,10,22,WAL2); gR(0,10.3,-36,86,28,5.2,.36,1); winRow(-36,36,4,-47,3,10,-1);
      K.b(-50,.3,-40,20,8,18,WAL2); K.b(50,.3,-40,20,8,18,WAL2); gR(-50,8.3,-40,24,22,4,.3,1); gR(50,8.3,-40,24,22,4,.3,1);
      // 용마루 끝 장식(치미) — 본채 위
      for(const s of [-1,1]) K.b(s*((44-31*(1-.42))/2),22.2+8.8-.2,0,.9,1.8,1.2,RID);
    }
    tidy(1);
  }});
