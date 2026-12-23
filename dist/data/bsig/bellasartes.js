__bsigFill({"bellasartes":function(K){
    // 출처: 위키백과 영문 「Palacio de Bellas Artes」(1904.10.1 착공, 1934.11.29 개관 — 다른 자료는 9.29, 설계 아다모 보아리 → 1932 이후 페데리코 마리스칼(실내), 게저 마로티(유리 천장·무대 아치), 아구스티 케롤(페가수스 조각), 정면 흰 대리석(카라라·게레로 부에나비스타 데 쿠에야르), 아래 구조는 모렐로스 야우테펙의 베이지 대리석, 1904년 이후 약 4 m 가라앉음, 정면은 후아레스 대로 쪽, 알라메다 공원 곁) · chilango.com 「21 datos del Palacio de Bellas Artes」(높이 53 m, 4개 층 + 지하 주차장, 돔 위 마로티 조각(1909) — 날개 달린 여인 넷이 뱀을 문 독수리를 둘러쌈, 페가수스 넷, 1987 유네스코 예술 기념물) · 멕시코시티 관광청 「Bellas Artes」(흰 카라라 대리석 정면, 1916 바깥 마무리·돔 공사, 앞 광장도 보아리 설계, 페가수스 넷)
    // 추정: 평면 크기(정면 폭 약 82 m · 깊이 약 112 m), +z = 알라메다 쪽 정면(서쪽), 처마 높이(약 22 m), 큰 돔 지름(약 27 m)·북(드럼) 높이, 돔 타일 색(아래 주황 → 노랑 → 위 흰빛, 사진 기준 개략), 모서리 작은 돔 위치·크기, 무대 뒤채(플라이 타워) 크기·높이(약 38 m), 정면 기둥 수·창 배치, 가운데 아치 입구 크기, 광장·페가수스 받침 위치, 알라메다 나무·분수, 라티노아메리카나 타워 위치(약 SE 200 m)·높이(약 182 m 자료값, 꼭대기 안테나 포함 개략), 둘레 도시 블록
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

    const MW=E.tmat(E.tex('ba_mw',256,(g,N,rr)=>{ g.fillStyle='#ece6db'; g.fillRect(0,0,N,N); for(let i=0;i<900;i++){ g.strokeStyle=rr()<.5?'rgba(160,150,135,.12)':'rgba(255,255,255,.2)'; g.lineWidth=.6+rr(); g.beginPath(); const x=rr()*N, y=rr()*N; g.moveTo(x,y); g.lineTo(x+(rr()-.5)*60,y+(rr()-.5)*30); g.stroke(); } g.fillStyle='rgba(120,110,95,.3)'; for(let y=0;y<N;y+=N/4) g.fillRect(0,y,N,1.2); for(let y=0;y<N;y+=N/4) for(let x=((y/(N/4))%2)*N/4;x<N;x+=N/2) g.fillRect(x,y,1.2,N/4); }),0xece6db);
    const MB=K.col(0xd9cdb8,{roughness:.8}), MWS=K.col(0xf3efe8,{roughness:.7}), DK=K.col(0x2a2a30,{roughness:.4,metalness:.2}), BRZ=K.col(0x6f7d6a,{metalness:.5,roughness:.45}), GLD=K.col(0xd8b45a,{metalness:.6,roughness:.35});
    // 돔 타일: 비늘 무늬, v(아래→위)로 주황 → 노랑 → 흰빛
    const DT=(()=>{ const t=E.tex('ba_dome',256,(g,N,rr)=>{ for(let y=0;y<N;y+=4){ const v=1-y/N; const c=v<.45?[220-v*40,110+v*150,40+v*20]:v<.8?[236,190+ (v-.45)*80,70+(v-.45)*200]:[245,232,200]; g.fillStyle=`rgb(${c.map(Math.round).join(',')})`; g.fillRect(0,y,N,4); } for(let y=0;y<N;y+=8){ for(let x=((y/8)%2)*6;x<N;x+=12){ g.strokeStyle='rgba(90,50,20,.35)'; g.lineWidth=1; g.beginPath(); g.arc(x,y,6,0,Math.PI); g.stroke(); } } for(let x=0;x<N;x+=N/16){ g.fillStyle='rgba(250,248,240,.9)'; g.fillRect(x,0,3,N); } }); const m=new T.MeshStandardMaterial({map:t||null,color:t?0xffffff:0xe8a640,roughness:.45,metalness:.1}); if(!t) m.color.convertSRGBToLinear(); return m; })();
    // ---------- 0: 땅·알라메다·도시 블록 ----------
    K.layer(0); E.own();
    const hf=(x,z)=>0;
    E.terrain(0,0,0,0,E.axis(2200,90,3.4,0),E.axis(2200,90,3.4,0),hf,(x,z)=>{ const n=E.vn(x*.03,z*.03); return n<.5?[.5,.5,.49]:[.47,.47,.46]; });
    // 앞 광장(포장) + 알라메다 공원(서쪽 = +z 쪽, 잔디·길·나무)
    K.b(0,0,78,150,.06,44,K.col(0xcfc8bb,{roughness:.95})); K.b(0,0,0,128,.05,150,K.col(0xc4bcae,{roughness:.95}));
    { const A0=104, A1=330; K.b(-20,0,(A0+A1)/2,240,.08,A1-A0,K.col(0x6d8a4c,{roughness:1}));
      const pth=[]; for(const x of [-120,-60,0,60]) pth.push(bx(x,.09,(A0+A1)/2,5,.03,A1-A0)); for(const z of [150,220,290]) pth.push(bx(-20,.09,z,240,.03,5)); merge(pth,K.col(0xd6cbb5,{roughness:1}),false,K.life);
      const pool=new T.Mesh(new T.CylinderGeometry(9,9,.3,28),E.WATER); pool.position.set(0,.2,220); K.life.add(pool);
      E.forest(E.scatter(-138,98,A0+8,A1,9,hf,(x,z)=>{ if(Math.abs(x)<5||Math.abs(z-220)<12&&Math.abs(x)<14) return false; const a=Math.atan2(z-20,x); if(Math.hypot(x,z-20)<230&&a>1.15&&a<1.95) return false; return E.r()<.75; },()=>12+E.r()*7,()=>0),{});
      // 광장 앞 가로수 두 줄(쿠에야르 대로 쪽)
      E.forest([[-70,0,96,13,0,.3,1],[-55,0,96,12,0,.6,1],[55,0,96,13,0,.4,1],[70,0,96,12,0,.7,1]],{}); }
    // 둘레 도시 블록(옛 시가 4~7층) + 라티노아메리카나 타워(남동쪽)
    { const cty=[]; for(let i=0;i<700;i++){ const x=-900+E.r()*1800, z=-900+E.r()*1800; if(Math.abs(x)<75&&z>-90&&z<105) continue; if(x>-150&&x<110&&z>95&&z<340) continue; const a=Math.atan2(z,x); if(Math.hypot(x,z)<300&&a>1.0&&a<2.2) continue; const w=18+E.r()*26, d=18+E.r()*26, h=12+E.r()*18; cty.push([x,0,z,0,w,h,d]); }
      const cm=new T.MeshStandardMaterial({color:0xffffff,roughness:.9}); const im=inst(boxG(1,1,1),cm,cty,false,K.life); const c=new T.Color(); const pal=[0xc9b8a0,0xb89b80,0xd8cfc0,0xa98f78,0xcfc4b2,0xbcae9c]; cty.forEach((_,i)=>{ c.setHex(pal[i%pal.length]).convertSRGBToLinear(); im.setColorAt(i,c); }); im.instanceColor.needsUpdate=true;
      const tw=[], x0=190, z0=-230; tw.push(bx(x0,0,z0,34,24,34)); for(let k=0;k<5;k++) tw.push(bx(x0,24+k*28,z0,30-k*1.2,28,30-k*1.2)); tw.push(bx(x0,164,z0,18,8,18)); tw.push(bx(x0,172,z0,10,10,10)); const tm=merge(tw,K.col(0x6f7f8c,{roughness:.3,metalness:.4}),true,K.life);
      const an=new T.Mesh(new T.CylinderGeometry(.4,1.2,26,8),K.col(0x9aa3aa,{metalness:.6,roughness:.4})); an.position.set(x0,195,z0); K.life.add(an); }
    // ---------- 1: 기단·본체 ----------
    K.layer(1);
    const FW=82, DD=112, ZF=50, ZB=-62, HC=22;   // 정면 폭, 깊이, 정면 z, 뒤 z, 처마 높이
    tbox(0,0,(ZF+ZB)/2,FW+4,2.2,DD+4,MW,4);
    tbox(0,2.2,(ZF+ZB)/2-6,FW,HC-2.2,DD-12,MW,4);
    // 앞 정면 몸(가운데 아치 + 양옆 날개 + 모서리 파빌리온)
    { const zf=ZF; tbox(0,2.2,zf-6,FW,HC-2.2,12,MW,4);
      // 가운데 큰 아치 입구(반원) — 어두운 유리 + 아치 테
      const ap=new T.Shape(); ap.moveTo(-8,0); ap.lineTo(-8,10); for(let i=1;i<=16;i++){ const a=Math.PI-i/16*Math.PI; ap.lineTo(8*Math.cos(a),10+8*Math.sin(a)); } ap.lineTo(8,0); ap.lineTo(-8,0); const ag=new T.ShapeGeometry(ap); ag.translate(0,2.2,zf+.06); merge([ag],K.col(0x3b414d,{roughness:.25,metalness:.35}),false); { const mu=[]; for(const x of [-4,0,4]) mu.push(bx(x,2.2,zf+.1,.3,16,.06)); for(const y of [5,9,13]) mu.push(bx(0,2.2+y,zf+.1,15,.3,.06)); merge(mu,BRZ,false); }
      const rg=new T.RingGeometry(8,9.4,24,1,0,Math.PI); rg.translate(0,12.2,zf+.12); merge([rg],MWS,false); for(const s of [-1,1]) K.b(s*8.7,2.2,zf+.12,1.4,10,.4,MWS);
      // 아치 위 조각군(보아리 정면 '조화' 군상 자리) · 가운데 박공 덩어리
      K.b(0,HC,zf-1.5,24,4.5,3,MW); { const sc=[]; for(const [x,y] of [[-6,HC+4.5],[-2,HC+5.5],[2,HC+5.5],[6,HC+4.5],[0,HC+6.8]]){ const g=new T.IcosahedronGeometry(1.0,1); g.scale(.8,1.9,.6); g.translate(x,y+1.5,zf-1.2); sc.push(g); } merge(sc,MWS); }
      // 기둥(쌍 기둥, 정면 날개) + 창
      const cl=[], wn=[]; for(const s of [-1,1]){ for(const x of [12,15.5,22,25.5]){ cl.push([s*x,2.2,zf+.9]); } for(const x of [18.8,28.6]){ wn.push(bx(s*x,4.5,zf+.05,3.2,7,.1)); wn.push(bx(s*x,13.8,zf+.05,3.2,5,.1)); } }
      inst(cylG(.8,HC-4.4,14,.72),MWS,cl); { const cap=[]; cl.forEach(p=>cap.push(bx(p[0],HC-2.2,p[2],2.0,.9,2.0))); merge(cap,MWS); } merge(wn,DK,false);
      K.b(0,HC-1.3,zf+.4,FW+1.6,1.3,2.2,MWS); K.b(0,HC,zf-6,FW+1,1.2,13.5,MB);
      // 모서리 파빌리온(앞으로 내밀고 작은 타일 돔)
      for(const s of [-1,1]){ const x=s*(FW/2-6.5); tbox(x,2.2,zf-4,13,HC+1-2.2,14,MW,4); K.b(x,HC+1,zf-4,14,1,15,MWS); const dr=new T.CylinderGeometry(4.6,4.8,3,24); dr.translate(x,HC+3.5,zf-4); merge([dr],MW); const dm=new T.SphereGeometry(4.8,24,10,0,Math.PI*2,0,Math.PI/2); dm.scale(1,1.15,1); dm.translate(x,HC+5,zf-4); merge([dm],DT); K.c(x,HC+10.5,zf-4,.6,2.4,GLD,8); } }
    // 옆면 창 리듬(남·북)
    { const wn=[], cl=[]; for(const s of [-1,1]) for(let z=ZB+6;z<ZF-14;z+=7.5){ wn.push(bx(s*(FW/2+.05),5,z,.1,7,3)); wn.push(bx(s*(FW/2+.05),14,z,.1,4.5,3)); cl.push([s*(FW/2+.6),2.2,z+3.75]); } merge(wn,DK,false); inst(boxG(1.1,HC-3.4,1.1),MWS,cl); K.b(0,HC-1.2,(ZF+ZB)/2-6,FW+2.2,1.2,DD-11,MWS); }
    // ---------- 2: 큰 돔(북 + 비늘 타일 돔 + 꼭대기 조각) ----------
    K.layer(2);
    { const cz=14, R=13.5; const dr=new T.CylinderGeometry(R,R+.3,6,40); dr.translate(0,HC+1.2+3,cz); merge([dr],MW); K.b(0,HC+1.2,cz,2*R+4,1.2,2*R+4,MB);
      const rib=[]; for(let k=0;k<16;k++){ const a=k/16*Math.PI*2; rib.push([Math.cos(a)*(R+.2),HC+1.2,cz+Math.sin(a)*(R+.2),-a,1,1,1]); } inst(boxG(1.0,6.4,1.0),MWS,rib);
      const pts=[]; const H=16.5; for(let i=0;i<=20;i++){ const t=i/20; const r=R*Math.pow(Math.cos(t*Math.PI/2),.62)*(1+.05*Math.sin(t*Math.PI)); pts.push(new T.Vector2(Math.max(.4,r),t*H)); } const dm=new T.LatheGeometry(pts,40); dm.translate(0,HC+7.2,cz); merge([dm],DT);
      // 꼭대기: 랜턴 받침 + 마로티 조각(독수리를 둘러싼 날개 여인 넷 — 개략)
      const yt=HC+7.2+H; K.c(0,yt-.6,cz,2.6,1.6,MWS,16); K.c(0,yt+1,cz,1.8,2.2,BRZ,12); const fg=[]; for(let k=0;k<4;k++){ const a=k*Math.PI/2+.4; const g=new T.ConeGeometry(.7,3.6,6); g.translate(Math.cos(a)*1.5,yt+4.0,cz+Math.sin(a)*1.5); fg.push(g); const hd=new T.SphereGeometry(.35,6,5); hd.translate(Math.cos(a)*1.5,yt+6.1,cz+Math.sin(a)*1.5); fg.push(hd); const w=new T.BoxGeometry(.12,2.6,1.4); w.rotateY(-a); w.translate(Math.cos(a)*2.1,yt+5.2,cz+Math.sin(a)*2.1); fg.push(w); } const eg=new T.IcosahedronGeometry(.9,0); eg.translate(0,yt+6.6,cz); fg.push(eg); merge(fg,BRZ); }
    // ---------- 3: 무대 뒤채(플라이 타워) + 뒤 작은 돔 ----------
    K.layer(3);
    { const cz=-38; tbox(0,HC,cz,46,14,30,MW,4); K.b(0,HC+14,cz,48,1.2,32,MWS); const rf=new T.ConeGeometry(25,5,4); rf.rotateY(Math.PI/4); rf.scale(1,1,.66); rf.translate(0,HC+15.2+2.5,cz); merge([rf],K.col(0x6f8a7a,{metalness:.4,roughness:.5})); const wn=[]; for(const s of [-1,1]) for(let z=cz-10;z<=cz+10;z+=5) wn.push(bx(s*23.05,HC+4,z,.1,6,2.2)); merge(wn,DK,false);
      for(const s of [-1,1]){ const x=s*28, z=-50; const dr=new T.CylinderGeometry(3.6,3.8,2.4,20); dr.translate(x,HC+1.2,z); merge([dr],MW); const dm=new T.SphereGeometry(3.8,20,8,0,Math.PI*2,0,Math.PI/2); dm.scale(1,1.2,1); dm.translate(x,HC+3.6,z); merge([dm],DT); } }
    // ---------- 4: 앞 광장 페가수스 넷(받침 + 날개 말, 개략) · 사람 ----------
    K.layer(4);
    { const pd=[], hs=[]; for(const [x,z] of [[-30,64],[30,64],[-30,84],[30,84]]){ pd.push(bx(x,0,z,3.2,3.6,5)); hs.push(bx(x,3.6,z,1.5,1.4,3.4)); hs.push(bx(x,4.6,z+1.9,.8,1.9,.8)); hs.push(bx(x,6.2,z+2.3,.6,.7,1.3)); for(const dx of [-.5,.5]) for(const dz of [-1.2,1.2]) hs.push(bx(x+dx,3.6-0,z+dz,.3,.01,.3)); for(const s of [-1,1]){ const w=new T.BoxGeometry(.15,1.6,3.2); w.rotateZ(s*.7); w.translate(x+s*1.4,6,z-.2); hs.push(w); } }
      merge(pd,MWS); merge(hs,BRZ);
      const pp=[]; for(let i=0;i<46;i++){ const x=-60+E.r()*120, z=58+E.r()*38; pp.push([x,.06,z,E.r()*6,1,1,1]); } inst(E.mergeG([bx(0,0,0,.42,1.1,.3),bx(0,1.1,0,.5,.55,.32),bx(0,1.65,0,.22,.24,.22)]),K.col(0x48405a,{roughness:.9}),pp); }
    tidy(1);

  }});
