__bsigFill({"mplus":function(K){
    // 출처: M+ 공식 「The Building」(뒤집힌 T, 전시실 33개 17,000 ㎡, 짙은 녹색 타일 세로 줄, 항구 쪽 LED 정면, 옥상 정원, 11층 회원 라운지) · M+ 오디오가이드 「Audio description for the M+ building」(타워 높이 66 m·길이 110 m·폭 약 10 m, 기단 높이 12 m·길이 110 m·폭 약 130 m, 지상 16층·지하 2층, 물결·원통형 녹색 타일) · Architectural Record 「M+ by Herzog & de Meuron」(3층 기단·18층 타워, 약 700,000 sq ft, LED 튜브 5,600개, 철도 터널 위 '파운드 스페이스', 기단 옥상 정원) · Dezeen 2021-11-15(2021.11.12 개관, 65,000 ㎡, 66 m LED 화면, 두 개의 MTR 터널) · CTBUH Skyscraper Center 「M+」(건축 높이 94.4 m)
    // 추정: 기단 아랫면 높이(약 14 m — 전체 94.4 m에서 기단 12·타워 66 m를 빼고 남은 것을 아래층과 지붕 설비로 나눔), 타워의 남북 위치(기단 가운데보다 항구 쪽), 기단 가장자리 들림·내밀기 정도, 로비 유리 위치, 옥상 정원 나무·잔디 배치, 파운드 스페이스 구멍 크기·위치, 타일 줄 간격, 주변(아트 파크·프리스페이스·ICC·홍콩섬 빌딩) 배치·높이
    // 좌표: +z = 남쪽 빅토리아 항구(LED 정면), -x = 서쪽 아트 파크, +x = 동쪽(ICC 쪽)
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
    const PW=110, PD=130, PY=14, PH=12, TZ=14, TT=11, TH=66;   // 기단·타워
    const TOPY=PY+PH, TTOP=TOPY+TH;
    // 녹색 타일: 세로 홈(원통·물결 타일) — 판 하나 4 m
    const tileTex=(key,ln)=>E.tex(key,256,(g,N,rr)=>{ g.fillStyle='#3a4a40'; g.fillRect(0,0,N,N); const n=16, w=N/n; for(let i=0;i<n;i++){ const x=i*w; const gr=g.createLinearGradient(x,0,x+w,0); gr.addColorStop(0,'#263229'); gr.addColorStop(.35,'#5d7064'); gr.addColorStop(.6,'#4a5c50'); gr.addColorStop(1,'#222c26'); g.fillStyle=gr; g.fillRect(x,0,w,N); } for(let y=0;y<N;y+=N/(ln||4)){ g.fillStyle='rgba(0,0,0,.35)'; g.fillRect(0,y,N,2); } for(let i=0;i<1500;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.04)':'rgba(0,0,0,.08)'; g.fillRect(rr()*N,rr()*N,2,2); } });
    const TL=E.tmat(tileTex('mp_tile',3),0x2e3a33,{roughness:.55,metalness:.05});
    // LED 정면: 가로 줄(LED 튜브)이 촘촘한 녹회색, 일부 은은하게 빛남
    const LEDT=E.tex('mp_led',256,(g,N,rr)=>{ g.fillStyle='#2b3832'; g.fillRect(0,0,N,N); for(let y=0;y<N;y+=16){ g.fillStyle='#62766a'; g.fillRect(0,y,N,6); g.fillStyle='rgba(200,230,215,.22)'; g.fillRect(0,y,N,2); } for(let i=0;i<60;i++){ g.fillStyle='rgba(0,0,0,.18)'; g.fillRect(Math.floor(rr()*16)*16,0,1,N); } });
    const LED=E.tmat(LEDT,0x25302b,{roughness:.45,metalness:.15,emissive:0x0e1714,emissiveIntensity:.6});
    const tq=(m,u,v)=>{ m=m.clone(); m.map=m.map&&m.map.clone(); if(m.map){ m.map.repeat.set(u,v); m.map.needsUpdate=true; } return m; };
    const GL=K.col(0x3c4a52,{roughness:.12,metalness:.5}), GLL=K.col(0x8fa6ad,{roughness:.15,metalness:.4}), SOF=K.col(0x1f2622,{roughness:.8}), CON=K.col(0xbfbab0,{roughness:.9});
    // ---------- 0: 땅·항구·주변 ----------
    K.layer(0); E.own();
    { const hf=(x,z)=>z>95?-3:0;
      E.terrain(0,0,0,0,E.axis(3200,110,4.2,0),E.axis(3200,110,4.2,0),(x,z)=>z>96?-3.2:(z>92?-3.2*(z-92)/4:0),(x,z,h)=>{ if(h<-1) return [.25,.3,.32]; const n=E.vn(x*.03,z*.03); return (x<-70&&z<90)?[.33+.05*n,.43+.05*n,.24]:[.62+.03*n,.6+.03*n,.57]; });
      // 바다(빅토리아 항구)
      const sea=new T.Mesh(new T.PlaneGeometry(6000,2600),E.WATER); sea.rotation.x=-Math.PI/2; sea.position.set(0,-.6,95+1300); K.life.add(sea);
      // 항구 산책로(포장 띠)·난간
      K.b(0,0,86,800,.06,12,K.col(0xc9c3b6,{roughness:.95})); 
      const rl=[]; for(let x=-380;x<380;x+=2.4) rl.push(bx(x,0,92.2,.08,1.1,.08)); rl.push(bx(0,1.05,92.2,760,.08,.1)); merge(rl,K.col(0x6c6f70,{metalness:.4,roughness:.5}),false,K.life);
      // 아트 파크(서쪽): 잔디 위 나무
      const tr=[]; for(let i=0;i<260;i++){ const x=-90-E.r()*520, z=-260+E.r()*340; tr.push([x,0,z,7+E.r()*5,E.r()<.3?0:(E.r()<.5?0:2),E.r(),1.1]); } E.forest(tr,{cast:false});
      // 프리스페이스(공연장, 서쪽 공원 속 낮은 덩어리)
      K.life.add((()=>{ const m=new T.Mesh(new T.BoxGeometry(60,16,38),K.col(0x9a8f80,{roughness:.8})); m.position.set(-330,8,-40); return m; })());
      // 북쪽·동쪽 서구룡 고층(ICC 484 m 포함)·도로
      const tw=[[520,-420,60,484,60],[420,-560,40,250,40],[620,-560,40,230,40],[300,-700,36,200,36],[720,-380,38,190,38],[150,-620,34,160,34],[-60,-700,40,150,40],[820,-640,38,210,38],[220,-480,32,120,32],[-220,-620,36,130,36],[0,-520,40,90,40]];
      const tm=new T.MeshStandardMaterial({color:0xaeb9c1,roughness:.3,metalness:.3}); tm.color.convertSRGBToLinear(); inst(boxG(1,1,1),tm,tw.map(([x,z,w,h,d])=>[x,0,z,0,w,h,d]),false,K.life);
      const cty=[]; for(let i=0;i<420;i++){ const x=-1400+E.r()*2800, z=-1400+E.r()*1100; if(z>-260&&x>-700&&x<200) continue; cty.push([x,0,z,0,24+E.r()*22,12+E.r()*60,24+E.r()*22]); }
      const cm=new T.MeshStandardMaterial({color:0xffffff,roughness:.8}); const im=inst(boxG(1,1,1),cm,cty,false,K.life); const c=new T.Color(); const pal=[0xc9c4ba,0xa7aaa8,0xd5d0c5,0x8e9497,0xbab3a6]; cty.forEach((_,i)=>{ c.setHex(pal[i%pal.length]).convertSRGBToLinear(); im.setColorAt(i,c); }); im.instanceColor.needsUpdate=true;
      // 동쪽 문화지구: 낮은 건물(고궁박물관·시취센터 등 덩어리 — 위치 추정)·가로수
      { const ea=[[150,-10,70,30,50],[250,30,60,24,60],[200,-160,80,40,60],[330,-120,50,20,40],[120,-260,60,30,40]]; inst(boxG(1,1,1),K.col(0xc9bba3,{roughness:.85}),ea.map(([x,z,w,h,d])=>[x,0,z,0,w,h,d]),false,K.life);
        const et=[]; for(let i=0;i<120;i++){ const x=70+E.r()*330, z=-300+E.r()*380; if(ea.some(([bx_,bz,w,h,d])=>Math.abs(x-bx_)<w/2+4&&Math.abs(z-bz)<d/2+4)) continue; et.push([x,0,z,6+E.r()*4,0,E.r(),1]); } E.forest(et,{});
        K.life.add((()=>{ const m=new T.Mesh(new T.PlaneGeometry(340,380),K.col(0x7f9a55,{roughness:1})); m.rotation.x=-Math.PI/2; m.position.set(235,.03,-110); return m; })()); }
      // 항구 건너 홍콩섬 스카이라인(IFC 412 m 포함) + 산(빅토리아 피크)
      const hk=[[-300,1700,60,412,60],[0,1750,50,346,50],[200,1720,50,300,50],[-600,1760,46,260,46],[450,1780,46,240,46],[-150,1800,40,220,40],[700,1820,40,200,40],[-850,1800,40,180,40]]; for(let i=0;i<70;i++) hk.push([-1500+E.r()*3000,0,1680+E.r()*160,0,30+E.r()*25,40+E.r()*140,30+E.r()*25]);
      inst(boxG(1,1,1),tm,hk.map(a=>a.length===5?[a[0],0,a[1],0,a[2],a[3],a[4]]:a),false,K.life);
      E.terrain(0,0,0,0,E.axis(2600,60,1.5,0),[1900,2100,2300,2600,2900,3300],(x,z)=>E.peaks(x,z,[[-200,2500,1600,600,520,1.4],[1100,2450,900,500,380,1.4]])-1,(x,z,h,ny)=>E.mcol(x,z,h,ny,{far:600,farW:1500,cx:0,cz:0}));
    }
    // ---------- 1: 1층 로비 · 들린 기단 아래 ----------
    K.layer(0);
    K.b(0,-.02,0,PW+30,.1,PD+20,CON);
    // 로비 유리 몸(기단 안쪽으로 물림)
    K.b(-6,0,-6,PW-24,PY-.2,PD-36,K.col(0x8a9ea6,{roughness:.15,metalness:.2,emissive:0x2a261c,emissiveIntensity:.5}));
    // 큰 계단(동쪽 '극장 계단' — 옥상 정원으로) — 추정 위치
    { const st=[]; const n=22; for(let k=0;k<n;k++) st.push(bx(PW/2-6,k*(TOPY/n),-PD/2+28+k*2.4,12,TOPY/n,2.4)); merge(st,CON); }
    // 기둥·코어(기단을 받치는 굵은 코어 몇 개)
    inst(boxG(1,1,1),SOF,[[-40,0,-30,0,8,PY,8],[30,0,-30,0,8,PY,8],[-40,0,25,0,8,PY,8],[30,0,25,0,8,PY,8]],true);
    // 파운드 스페이스: 로비 바닥 구멍(어두운 구덩이) — 추정 위치
    { K.b(-8,-.01,-8,34,.04,12,K.col(0x15181a,{roughness:1})); const rl=[]; for(const [x,z,w,d] of [[-8,-14.2,34.4,.12],[-8,-1.8,34.4,.12],[-25.1,-8,.12,12.4],[9.1,-8,.12,12.4]]) rl.push(bx(x,0,z,w,1.05,d)); merge(rl,GLL); }
    // ---------- 2: 기단(포디움) ----------
    K.layer(1);
    { const g=new T.BoxGeometry(PW,PH,PD); g.translate(0,PY+PH/2,0); const uv=g.attributes.uv; const D=[[PD,PH],[PD,PH],[PW,PD],[PW,PD],[PW,PH],[PW,PH]]; for(let f=0;f<6;f++) for(let i=0;i<4;i++){ const k=f*4+i; uv.setXY(k,uv.getX(k)*D[f][0]/4,uv.getY(k)*D[f][1]/4); } put(new T.Mesh(g,TL)); }
    // 기단 아랫면 어두운 처마(조명 띠)
    K.b(0,PY-.15,0,PW-.4,.16,PD-.4,SOF);
    const ln=[]; for(let z=-PD/2+6;z<PD/2-4;z+=8) ln.push(bx(0,PY-.2,z,PW-6,.06,.5)); merge(ln,K.col(0xf3ead6,{emissive:0xf3ead6,emissiveIntensity:.6}),false);
    // 기단 가로 띠창(전시층 사이 가는 유리 줄)
    for(const s of [-1,1]){ K.b(0,PY+5.6,s*(PD/2+.05),PW-8,1.0,.2,GL); K.b(s*(PW/2+.05),PY+5.6,0,.2,1.0,PD-8,GL); }
    // 옥상 정원: 잔디·나무·난간
    K.b(0,TOPY,0,PW-1,.25,PD-1,K.col(0xb8b3a8,{roughness:.95}));
    for(const [x,z,w,d] of [[-26,-38,52,50],[28,-36,44,54],[-30,36,44,24],[30,40,40,18]]) K.b(x,TOPY+.2,z,w,.25,d,K.col(0x6f8b49,{roughness:1}));
    { const rt=[]; for(let i=0;i<46;i++){ const x=-50+E.r()*100, z=-60+E.r()*112; if(Math.abs(z-TZ)<10) continue; rt.push([x,TOPY+.3,z,4+E.r()*2.5,0,E.r(),1]); } E.forest(rt,{grp:K.cur,cast:true}); }
    { const rl=[]; for(const s of [-1,1]){ rl.push(bx(0,TOPY+.2,s*(PD/2-.3),PW-1,1.1,.08)); rl.push(bx(s*(PW/2-.3),TOPY+.2,0,.08,1.1,PD-1)); } merge(rl,GLL); }
    // ---------- 3: 타워(판) ----------
    K.layer(2);
    { // 몸: 옆·뒤 = 녹색 세로 타일, 앞(항구) = LED 띠
      const mats=[tq(TL,TT/4,TH/4),tq(TL,TT/4,TH/4),K.col(0x2a332e),K.col(0x2a332e),tq(LED,PW/12,TH/6),tq(TL,PW/4,TH/4)];
      const g=new T.BoxGeometry(PW,TH,TT); g.translate(0,TOPY+TH/2,TZ); put(new T.Mesh(g,mats));
      // 타워 아래 짧은 틈(유리 로비층)
      K.b(0,TOPY,TZ,PW-.6,.01,TT-.6,GL);
      // 꼭대기 설비층(조금 들어간 짙은 판)·파라펫
      K.b(0,TTOP,TZ,PW-4,1.6,TT-2,K.col(0x3f4c44,{roughness:.7}));
      // 측면 끝 세로 홈(얕은 그림자 줄)
      for(const s of [-1,1]) K.b(s*(PW/2+.06),TOPY,TZ,.12,TH,TT*.3,K.col(0x34403a,{roughness:.8}));
      // 뒷면(북쪽) 가로 띠창 몇 줄
      for(let k=0;k<6;k++) K.b(0,TOPY+8+k*10,TZ-TT/2-.08,PW-10,1.2,.16,GL);
    }
    // ---------- 사람(로비·산책로) ----------
    { const pp=[]; for(let i=0;i<60;i++) pp.push([-60+E.r()*120,.07,72+E.r()*18,E.r()*6]); for(let i=0;i<30;i++) pp.push([-50+E.r()*90,.05,40+E.r()*25,E.r()*6]); for(let i=0;i<20;i++) pp.push([-50+E.r()*100,TOPY+.45,-60+E.r()*55,E.r()*6]);
      inst(E.mergeG([bx(0,0,0,.42,1.1,.3),bx(0,1.1,0,.5,.55,.32),bx(0,1.65,0,.22,.24,.22)]),K.col(0x3d4a6a,{roughness:.9}),pp); }
    tidy(1);
  }});
