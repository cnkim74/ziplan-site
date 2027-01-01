__bsigFill({"samarra":function(K){
    // 출처: 위키백과 영문 「Great Mosque of Samarra」(848 착공·850/851 완공, 알무타와킬, 구운 벽돌 담, 반원 탑 44개·창 28개(키블라 쪽 24개)·문 16개, 17개 회랑·기둥 464개·천장 11 m, 안마당과 분수, 말위야 높이 52 m·기단 폭 33 m(55 m로 적은 자료도), 첨탑은 다리로 모스크와 이어졌었음, 1258 파괴, 2005 폭발로 꼭대기 손상) · Archnet 「Great Mosque of al-Mutawakkil」(본체 239 × 156 m, 지야다 374 × 443 m, 모서리마다 탑 하나, 첨탑 기단 33 m 사각·높이 약 3 m, 북쪽 면 가운데에서 27.25 m, 나선 5바퀴 시계 반대 방향, 키블라 쪽 9줄·북쪽 3줄·동서 4줄 회랑)
    // 추정: 담 높이 약 10 m·두께 약 2.6 m, 탑 반지름·높이, 창·문 위치·크기, 안 마당 표시, 첨탑 나선의 바퀴당 높이(약 8.5 m)·비탈 폭(약 2.3 m), 꼭대기 정자 크기, 남쪽 출발 비탈, 지야다 흙둔덕, 주변 도시·야자 숲 배치
    // 좌표: +z = 북쪽(첨탑 쪽), -z = 남쪽 키블라, 담장 중심 (0,0)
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
    const S=(()=>{ let sd=77; return ()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; }; })();
    // 구운 벽돌 질감(4 m 한 장) — 누런 벽돌 켜·줄눈·얼룩
    const brickT=E.tex('smr_brick',512,(g,N,rr)=>{ g.fillStyle='#a88c66'; g.fillRect(0,0,N,N); const rh=N/40; for(let r=0;r<40;r++){ const off=(r%2)*N/24; for(let c=-1;c<13;c++){ const x=off+c*N/12; const t=rr(); g.fillStyle=t<.3?'#c2a57b':t<.6?'#b89b72':t<.85?'#ad9069':'#cbb28a'; g.fillRect(x+1.2,r*rh+1,N/12-2.4,rh-1.8); } } for(let i=0;i<6000;i++){ g.fillStyle=rr()<.5?'rgba(255,245,220,.10)':'rgba(70,50,30,.10)'; g.fillRect(rr()*N,rr()*N,1.5,1.5); } for(let i=0;i<30;i++){ const gr=g.createRadialGradient(0,0,0,0,0,40); const x=rr()*N,y=rr()*N; g.fillStyle='rgba(90,70,45,.08)'; g.beginPath(); g.arc(x,y,10+rr()*40,0,7); g.fill(); } });
    const BR=E.tmat(brickT,0xb09570,{roughness:.96}); const BR2=E.tmat(brickT,0xb09570,{roughness:.96,tint:0xe2d2b6});
    const DK=K.col(0x2a2119,{roughness:1}), SAND=K.col(0xcdb690,{roughness:1});
    const suv=(g,su,sv)=>{ const uv=g.attributes.uv; for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*su,uv.getY(i)*sv); return g; };
    const WL=156, WD=239, WH=10, WT=2.6;
    K.layer(0); E.own();
    // ---------- 땅: 평평한 사막(K.life) · 지야다 흙둔덕 · 먼 도시·야자 숲 ----------
    { E.terrain(0,0,0,0,E.axis(3000,110,4,0),E.axis(3000,110,4,0),(x,z)=>{ const d=Math.hypot(x,z+100); return d<420?0:E.ss((d-420)/900)*6*E.fbm(x*.004,z*.004,3); },(x,z,h)=>{ const n=E.fbm(x*.03,z*.03,3), m=E.vn(x*.005,z*.005); const inside=Math.abs(x)<WL/2&&Math.abs(z)<WD/2; if(inside) return [.58+.04*n,.49+.04*n,.36+.03*n]; return [.64+.07*n-.05*m,.53+.06*n-.04*m,.38+.04*n]; });
      // 지야다(바깥 마당) 흙둔덕 — 거의 무너져 낮은 둔덕만
      const zg=[]; const ZL=374, ZD=443; for(const s of [-1,1]){ for(let x=-ZL/2;x<ZL/2;x+=22){ if(Math.abs(x)<14) continue; zg.push(bx(x+11,0,s*ZD/2,20,1.1+S()*.6,7)); } for(let z=-ZD/2;z<ZD/2;z+=22){ if(Math.abs(z)<14) continue; zg.push(bx(s*ZL/2,0,z+11,7,1.1+S()*.6,20)); } }
      merge(zg,K.col(0xbfa57e,{roughness:1}),false,K.life);
      // 먼 도시(남쪽 사마라 시가) — 낮은 흙색 상자
      const tw=[]; for(let i=0;i<260;i++){ const x=-700+S()*1500, z=-620-S()*900; tw.push([x,0,z,S()*1.5,8+S()*14,3+S()*8,8+S()*14]); }
      const tm=new T.MeshStandardMaterial({color:0xffffff,roughness:.9}); const im=inst(boxG(1,1,1),tm,tw,false,K.life); const c=new T.Color(); const pal=[0xc2ad88,0xb39d78,0xcbb995,0xa89372]; tw.forEach((_,i)=>{ c.setHex(pal[i%4]).convertSRGBToLinear(); im.setColorAt(i,c); }); im.instanceColor.needsUpdate=true;
      // 황금 돔(알아스카리 성소 — 남쪽 시가 안, 위치 추정)
      { const dm=new T.Mesh(new T.SphereGeometry(14,24,12,0,Math.PI*2,0,Math.PI/2),K.col(0xd9a83a,{roughness:.3,metalness:.7})); dm.position.set(-120,26,-1150); K.life.add(dm); const dr=new T.Mesh(cylG(14.5,26,24,14.5),K.col(0xd9c9a9,{roughness:.9})); dr.position.set(-120,0,-1150); K.life.add(dr); }
      // 야자 숲(서쪽 티그리스 쪽 — 추정)
      const pt=[], pc=[]; for(let i=0;i<420;i++){ const x=-520-S()*700, z=-900+S()*1500; const h=9+S()*7; pt.push([x,0,z,0,1,h,1]); pc.push([x,h,z,S()*6.3,h*.55,h*.28,h*.55]); }
      for(let i=0;i<40;i++){ const x=(S()<.5?-1:1)*(260+S()*200), z=-300+S()*700; const h=8+S()*6; pt.push([x,0,z,0,1,h,1]); pc.push([x,h,z,S()*6.3,h*.55,h*.28,h*.55]); }
      inst(cylG(.25,1,6,.2),K.col(0x6b5a44,{roughness:1}),pt,false,K.life);
      const crown=(()=>{ const gs=[]; for(let k=0;k<7;k++){ const a=k/7*6.283; const g=new T.ConeGeometry(.16,1,4); g.rotateZ(-Math.PI/2+.55); g.translate(.5,-.12,0); g.rotateY(a); gs.push(g); } return E.mergeG(gs); })();
      inst(crown,K.col(0x55693a,{roughness:.95,flatShading:true}),pc,false,K.life);
    }
    // ---------- 1: 담장·부벽 탑·창·문 ----------
    K.layer(0);
    // 담: 네 변(북쪽 가운데 문 틈)
    const wall=(x,z,w,d)=>tbox(x,0,z,w,WH,d,BR,4);
    wall(0,-WD/2+WT/2,WL,WT); wall(-WL/2+WT/2,0,WT,WD-WT*2); wall(WL/2-WT/2,0,WT,WD-WT*2);
    wall(-(WL/2+4)/2-0,WD/2-WT/2,WL/2-4,WT); wall((WL/2+4)/2,WD/2-WT/2,WL/2-4,WT);
    // 담 꼭대기 갓돌(조금 밝은 벽돌 한 켜)
    merge([bx(0,WH,-WD/2+WT/2,WL+.4,.45,WT+.3),bx(-WL/2+WT/2,WH,0,WT+.3,.45,WD),bx(WL/2-WT/2,WH,0,WT+.3,.45,WD),bx(-(WL/2+4)/2,WH,WD/2-WT/2,WL/2-4,.45,WT+.3),bx((WL/2+4)/2,WH,WD/2-WT/2,WL/2-4,.45,WT+.3)],BR2);
    // 반원 부벽 탑 44개: 모서리 4 + 긴 변 12씩 + 짧은 변 8씩 — 담보다 조금 높음
    { const tw=[]; const TR=2.15, TH=WH+.6; for(const s of [-1,1]) for(const t of [-1,1]) tw.push([s*WL/2,0,t*WD/2,0,1,1,1]);
      for(const s of [-1,1]){ for(let i=1;i<=12;i++){ const z=-WD/2+i*WD/13; tw.push([s*(WL/2),0,z,0,1,1,1]); } for(let i=1;i<=8;i++){ const x=-WL/2+i*WL/9; if(s>0&&Math.abs(x)<5) continue; tw.push([x,0,s*WD/2,0,1,1,1]); } }
      const g=suv(cylG(TR,TH,16,TR),2*Math.PI*TR/4,TH/4); inst(g,BR,tw,true,null,true);
      const cap=suv(cylG(TR+.12,.45,16,TR+.12),1,.1); cap.translate(0,TH,0); inst(cap,BR2,tw,true,null,true); }
    // 북문 양옆 큰 탑
    for(const s of [-1,1]){ const g=suv(cylG(3,WH+1.6,18,3),2*Math.PI*3/4,(WH+1.6)/4); g.translate(s*5,0,WD/2+.3); put(new T.Mesh(g,BR)); }
    // 창(담 위쪽 어두운 아치 구멍 — 바깥 면에서 살짝 띄움): 남쪽 24 · 북쪽 4
    { const wn=[]; const arch=(()=>{ const sh=new T.Shape(); const w=1.1,h=2.6; sh.moveTo(-w/2,0); sh.lineTo(w/2,0); sh.lineTo(w/2,h-w/2); sh.absarc(0,h-w/2,w/2,0,Math.PI,false); sh.lineTo(-w/2,0); const g=new T.ShapeGeometry(sh,8); return g; })();
      const pos=[]; for(let i=0;i<24;i++){ const x=-WL/2+6+i*(WL-12)/23; pos.push([x,6.2,-WD/2-.06,Math.PI]); } for(const x of [-52,-30,30,52]) pos.push([x,6.2,WD/2+.06,0]);
      // 문(어두운 사각 — 동·서·남 일부)
      const doors=[]; for(const s of [-1,1]) for(const z of [-80,-30,20,70]) doors.push([s*(WL/2+.06),0,z,s*Math.PI/2]); for(const x of [-40,40]) doors.push([x,0,-WD/2-.06,Math.PI]);
      const ag=[]; pos.forEach(p=>{ const g=arch.clone(); g.rotateY(p[3]); g.translate(p[0],p[1],p[2]); ag.push(g); });
      const dg=[]; const door=(()=>{ const sh=new T.Shape(); const w=3,h=5.2; sh.moveTo(-w/2,0); sh.lineTo(w/2,0); sh.lineTo(w/2,h-w/2); sh.absarc(0,h-w/2,w/2,0,Math.PI,false); sh.lineTo(-w/2,0); return new T.ShapeGeometry(sh,8); })();
      doors.forEach(p=>{ const g=door.clone(); g.rotateY(p[3]); g.translate(p[0],p[1],p[2]); ag.push(g); });
      const m=merge(ag,K.col(0x2c241b,{roughness:1,side:T.DoubleSide}),false); }
    // 안: 예배실 자리(남쪽 9줄) 흔적 — 낮은 둔덕 줄(발굴 흔적, 추정) · 안마당 가장자리
    { const gs=[]; const hall0=-WD/2+WT, hallD=9*5.6; for(let j=0;j<=9;j++){ const z=hall0+j*5.6; gs.push(bx(0,0,z,WL-8,.28,.9)); }
      for(let i=0;i<=24;i++){ const x=-WL/2+4+i*(WL-8)/24; gs.push(bx(x,0,hall0+hallD/2,.9,.24,hallD)); }
      // 동·서·북 회랑 자리
      gs.push(bx(-WL/2+WT+11,0,20,.9,.26,WD-hallD-40)); gs.push(bx(WL/2-WT-11,0,20,.9,.26,WD-hallD-40)); gs.push(bx(0,0,WD/2-WT-8.5,WL-30,.26,.9));
      merge(gs,K.col(0xb7a07c,{roughness:1}),false);
      // 안마당 가운데 분수 자리(둥근 얕은 흔적)
      { const g=new T.RingGeometry(3,4.2,24); g.rotateX(-Math.PI/2); const m=new T.Mesh(g,K.col(0xa88f6b,{roughness:1})); m.position.set(0,.05,10); K.cur.add(m); } }
    // ---------- 2: 말위야 나선 첨탑 ----------
    K.layer(1);
    { const MZ=WD/2+27.25+16.5, BH=3, NT=5, R0=14.6, RW=2.3, Y0=BH, YT=45.6, P=(YT-Y0)/NT;
      // 기단(33 m 사각)
      tbox(0,0,MZ,33,BH,33,BR,4); K.b(0,BH,MZ,33.3,.35,33.3,BR2);
      // 남쪽에서 기단으로 오르는 비탈
      { const g=new T.BoxGeometry(6,1,16); const p=g.attributes.position; for(let i=0;i<p.count;i++){ const z=p.getZ(i), y=p.getY(i); if(y>0) p.setY(i,(BH+.35)*(z+8)/16); else p.setY(i,0); } g.computeVertexNormals(); suv(g,2,2); const m=new T.Mesh(g,BR); m.position.set(0,0,MZ-16.5-8); put(m); }
      const R=s=>R0-RW*s; const yR=s=>Y0+P*s; const ang=s=>Math.PI/2-2*Math.PI*s; // 남쪽(-z)에서 출발, 위에서 볼 때 시계 반대 방향
      const at=(s,r,y)=>{ const a=ang(s); return [Math.cos(a)*r, y, MZ-Math.sin(a)*r]; };
      const NU=NT*96;
      // 바깥 벽(살짝 안으로 기움): 비탈 s 아래 벽 — 높이는 바로 아래 바퀴 비탈까지
      K.surf((u,v)=>{ const s=u*NT; const yt=yR(s), yb=Math.max(Y0,yt-P); const y=yb+(yt-yb)*v; const r=R(s)+.35*(1-v); const p=at(s,r,y); const arc=s*2*Math.PI*R(s); return [p[0],p[1],p[2],arc/4,y/4]; },NU,2,BR);
      // 비탈 바닥(디딤면): 바깥 R(s) → 안 R(s+1)
      K.surf((u,v)=>{ const s=u*NT; const r=R(s)-(RW)*v*1.0; const p=at(s,r,yR(s)+.02); const arc=s*2*Math.PI*R(s); return [p[0],p[1],p[2],arc/4,v*RW/4]; },NU,1,BR2);
      // 마지막 바퀴 안쪽 심(꼭대기 원통)
      const RT=R(NT); { const g=suv(cylG(RT,YT-Y0+.2,24,RT),2*Math.PI*RT/4,(YT-Y0)/4); g.translate(0,Y0,MZ); put(new T.Mesh(g,BR)); }
      // 꼭대기 정자(둥근 몸 + 아치 구멍 8, 2005 손상 전 모습) — 높이 약 52 m
      { const PH=6.2; const g=suv(cylG(3.1,PH,24,2.9),2*Math.PI*3/4,PH/4); g.translate(0,YT,MZ); put(new T.Mesh(g,BR2));
        const ag=[]; for(let k=0;k<8;k++){ const a=k/8*6.283; const sh=new T.Shape(); const w=.9,h=2.4; sh.moveTo(-w/2,0); sh.lineTo(w/2,0); sh.lineTo(w/2,h-w/2); sh.absarc(0,h-w/2,w/2,0,Math.PI,false); sh.lineTo(-w/2,0); const gg=new T.ShapeGeometry(sh,6); gg.translate(0,0,3.03); gg.rotateY(a); gg.translate(0,YT+1.6,MZ); ag.push(gg); } merge(ag,K.col(0x2c241b,{roughness:1,side:T.DoubleSide}),false);
        K.b(0,YT+PH,MZ,6.2,.35,6.2,BR2); }
      // 사람(비탈 위·기단 앞) — 크기 가늠
      const pp=[]; for(let i=0;i<10;i++){ const s=.2+i*.45; const p=at(s,R(s)-1.1,yR(s)); pp.push([p[0],p[1],p[2],-ang(s)]); } for(let i=0;i<14;i++) pp.push([-14+S()*28,0,MZ-38-S()*20,S()*6]);
      inst(E.mergeG([bx(0,0,0,.42,1.1,.3),bx(0,1.1,0,.5,.55,.32),bx(0,1.65,0,.22,.24,.22)]),K.col(0x3b3a36,{roughness:.9}),pp);
    }
    tidy(1);
  }});
