__bsigFill({"tjibaou":function(K){
    // 출처: 위키백과 영문 「Jean-Marie Tjibaou Cultural Centre」(1991 공모·1993~1998 공사·1998 개관, 케이스 10채·세 마을, 마을마다 큰 케이스 하나·가장 큰 것 28 m, 휜 능선 약 250 m, 부지 약 8,550 ㎡, 누메아 북동쪽 약 8 km 티나 반도(라군과 불라리 만 사이), 이로코·강철 연결·골판 알루미늄 지붕, 400석 반지하 강당과 뒤 야외극장, 케이스만큼 키 큰 노퍽 소나무) · RPBW 공식 「Jean-Marie Tjibaou Cultural Center」(케이스 높이 20~28 m, 두 겹 외피·나무 살·조절 루버로 바닷바람, 세 면이 물인 곶, 길로 이어진 케이스)
    // 추정: 케이스마다 지름·높이(큰 것 28·26·24 m, 나머지 20~22 m)·위치·마을별 수(4·3·3), 갈빗대 수·곡선·두 겹 간격, 가로 살 띠 높이, 안쪽 방 크기·지붕, 길의 곡선·낮은 건물 크기, 곶 지형 높이, 라군 방향(+z), 나무 배치
    // 좌표: +z = 라군(케이스의 곡면 등 쪽), -z = 능선 길·낮은 건물·불라리 만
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
    const S=(()=>{ let sd=53; return ()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; }; })();
    const WOOD=K.col(0x8c7b66,{roughness:.88}), WOOD2=K.col(0x9d8d78,{roughness:.9}), STEEL=K.col(0x7b8084,{roughness:.5,metalness:.5}), ALU=K.col(0xb9bec0,{roughness:.45,metalness:.4}), GLS=K.col(0x5b6c73,{roughness:.15,metalness:.2});
    // 가로 살 질감(2 m 한 장에 살 9줄 · 틈은 투명)
    const slatT=E.tex('tjb_slat',256,(g,N,rr)=>{ g.clearRect(0,0,N,N); const n=9; for(let i=0;i<n;i++){ const y=i*N/n; const t=rr(); g.fillStyle=t<.4?'#9a8a74':t<.8?'#8d7d68':'#a89884'; g.fillRect(0,y+2,N,N/n*.66); g.fillStyle='rgba(255,255,255,.12)'; g.fillRect(0,y+2,N,2); } });
    const SLAT=new T.MeshStandardMaterial({color:0xffffff,map:slatT,alphaTest:.5,transparent:false,side:T.DoubleSide,roughness:.9}); SLAT.color.convertSRGBToLinear();
    const zs=x=>-8-.0009*x*x; // 능선 길 곡선
    // [x, 반지름 R, 높이 H, 마을]
    const CS=[[-110,6.5,20,1],[-91,8.5,28,1],[-73,6.5,21,1],[-57,6,20,1],[-18,6.5,21,2],[0,7.5,26,2],[18,6,20,2],[70,6.5,21,3],[88,8,24,3],[106,6,20,3]];
    K.layer(0); E.own();
    // ---------- 땅(K.life): 곶 능선 · 라군 · 만 · 숲 · 노퍽 소나무 ----------
    { const hf=(x,z)=>{ const zc=zs(x)+4; const dz=z-zc; const across=dz>0?dz/85:-dz/70; const along=Math.abs(x)>170?(Math.abs(x)-170)/140:0; const d=Math.max(across,0)+Math.max(along,0); let h=d<.55?0:-10*E.ss((d-.55)/.9); h+=-.5*E.ss((d-.35)/.3)*0+1.8*(E.fbm(x*.02,z*.02,3)-.5)*E.ss((d-.45)/.2); if(Math.abs(x)<150&&Math.abs(dz)<38) h=Math.min(h,0)*0; return h; };
      const tm=E.terrain(0,0,0,0,E.axis(2600,120,4,0),E.axis(2600,120,4,0),hf,(x,z,h,ny)=>{ const n=E.fbm(x*.04,z*.04,3); if(h<-2.2) return [.78,.74,.62]; if(h<-1.2) return [.74,.70,.58]; return [.36+.06*n,.46+.06*n,.24+.03*n]; });
      const w=new T.Mesh(new T.PlaneGeometry(5200,5200),E.WATER); w.rotation.x=-Math.PI/2; w.position.y=-2.6; K.life.add(w);
      // 먼 건너편 언덕(누메아 쪽)
      { const g=new T.Mesh(new T.PlaneGeometry(1,1),K.col(0x000000)); g.visible=false; K.life.add(g); }
      E.terrain(0,0,0,0,E.axis(3000,90,3,0),[900,1000,1200,1500,2000,2600],(x,z)=>-3+60*E.ss((z-950)/600)*(.5+E.fbm(x*.003,z*.003,3)),(x,z,h,ny)=>E.mcol(x,z,h,ny,{far:600,farW:900,cx:0,cz:0,haze:[.68,.76,.82]}));
      // 숲: 낮은 열대 숲 + 키 큰 노퍽 소나무(좁은 침엽, 케이스만큼)
      const tr=E.scatter(-260,260,-140,80,6.5,hf,(x,z,h)=>{ if(h<-1.5) return false; const dz=z-zs(x); if(dz>-22&&dz<28&&Math.abs(x)<135) return false; return true; },(x,z)=>{ const dz=z-zs(x); return dz>0?3.2+E.r()*3:5+E.r()*4; },0);
      const np=[]; for(let i=0;i<46;i++){ const x=-200+S()*400, z=zs(x)+(S()<.15?60+S()*30:-24-S()*40); const h=hf(x,z); if(h<-1.2) continue; if(CS.some(c=>Math.hypot(c[0]-x,zs(c[0])+c[1]+2-z)<c[1]+6)) continue; np.push([x,h,z,20+S()*9,2,S(),.2]); }
      E.forest(tr,{cast:false,pal:[['#3f6a35','#4a7a3c','#355c2e','#5a8a44']]}); E.forest(np,{cast:true,pal:[0,0,['#3d6340','#467046','#355a39']]});
      // 노퍽 소나무 층층 가지(원뿔 몇 단) — 인스턴스로 비슷한 모양
    }
    // ---------- 0: 능선 길·낮은 건물(나무·유리, 골판 알루미늄 평지붕) ----------
    K.layer(0);
    { const pv=[]; const roof=[]; for(let x=-128;x<128;x+=4){ const z0=zs(x), z1=zs(x+4); const a=Math.atan2(z1-z0,4); pv.push(bx(x+2,0,(z0+z1)/2,4.3,.18,5,-a)); roof.push(bx(x+2,3.4,(z0+z1)/2-.0,4.3,.18,6.4,-a)); }
      merge(pv,K.col(0xb9b1a2,{roughness:.95})); merge(roof,ALU);
      const po=[]; for(let x=-126;x<128;x+=6){ for(const s of [-1,1]) po.push([x,0,zs(x)+s*2.8,0,1,3.4,1]); } inst(cylG(.09,1,6,.09),STEEL,po,false);
      // 낮은 건물: 케이스 사이·길 뒤(-z) — 나무 벽·유리 띠·알루미늄 지붕
      const LB=[[-100,-18,16,12],[-65,-18,14,12],[-34,-16,18,11],[-5,-17,22,12],[24,-16,14,10],[45,-14,22,12],[79,-18,16,12],[97,-22,14,10]];
      const wb=[], gb=[], rb=[];
      for(const [x,dz,w,d] of LB){ const z=zs(x)+dz; wb.push(bx(x,0,z,w,4.2,d)); gb.push(bx(x,.8,z+d/2+.03,w-1,2.6,.08)); rb.push(bx(x,4.2,z,w+2,.35,d+2)); }
      merge(wb,WOOD2); merge(gb,GLS,false); merge(rb,ALU);
      // 반지하 강당 앞 야외극장(길 뒤, 추정)
      { const g=new T.RingGeometry(8,22,36,1,Math.PI*1.1,Math.PI*.8); g.rotateX(-Math.PI/2); const m=new T.Mesh(g,K.col(0x9a9486,{roughness:1})); m.position.set(-34,.05,zs(-34)-38); put(m,false); }
    }
    // ---------- 1: 케이스 10채 ----------
    K.layer(1);
    { const ribs=[], inner=[], ties=[]; const slatG=[];
      const curve=(cx,cz,th,R,h,inw)=>{ const P=[]; for(let k=0;k<=10;k++){ const t=k/10; const y=h*t; const bk=Math.max(0,Math.sin(th)); const r=R*(1-inw*t*t)+R*.16*bk*Math.pow(t,5); P.push(new T.Vector3(cx+Math.cos(th)*r,y,cz+Math.sin(th)*r)); } return new T.CatmullRomCurve3(P); };
      for(const [cx,R,H] of CS){ const cz=zs(cx)+R+3.2; const span=Math.PI*1.38; const th0=Math.PI/2-span/2; const NR=Math.round(R*3.2);
        const hOf=th=>H*(.5+.5*Math.pow(Math.max(0,Math.sin(th)),1.4));
        for(let i=0;i<=NR;i++){ const th=th0+span*i/NR; const h=hOf(th); ribs.push(new T.TubeGeometry(curve(cx,cz,th,R,h,.2),10,.2,4,false)); const hi=h*.64; inner.push(new T.TubeGeometry(curve(cx,cz,th,R-1.5,hi,.12),6,.13,4,false)); }
        // 가로 강철 띠(갈빗대를 잇는 얇은 고리 둘)
        for(const f of [.5,.84]){ const P=[]; for(let i=0;i<=24;i++){ const th=th0+span*i/24; const h=hOf(th); const y=h*f; const r=R*(1-.2*f*f)-.15; P.push(new T.Vector3(cx+Math.cos(th)*r,y,cz+Math.sin(th)*r)); } ties.push(new T.TubeGeometry(new T.CatmullRomCurve3(P),30,.06,3,false)); }
        // 바깥 가로 살 띠(갈빗대 안쪽 0.25 m, 높이의 0.12~0.62)
        slatG.push((()=>{ const g=E.mergeG([]); return null; })());
        const sm=K.surf((u,v)=>{ const th=th0+span*u; const h=hOf(th); const y=h*(.08+.64*v); const r=R*(1-.2*(y/h)*(y/h))-.28; return [cx+Math.cos(th)*r,y,cz+Math.sin(th)*r,u*span*R/2,y/2]; },48,8,SLAT); sm.castShadow=true;
        // 안쪽 살 띠(낮게, 더 촘촘)
        K.surf((u,v)=>{ const th=th0+span*u; const h=hOf(th)*.64; const y=h*(.05+.75*v); const r=(R-1.5)*(1-.12*(y/h)*(y/h))-.2; return [cx+Math.cos(th)*r,y,cz+Math.sin(th)*r,u*span*R/2,y/1.2]; },40,6,SLAT);
        // 안 방: 낮은 둥근 벽(유리·나무)과 기운 알루미늄 지붕
        const RI=R-2.2, HI=Math.min(8,H*.32); { const g=new T.CylinderGeometry(RI,RI,HI,28,1,true,-Math.PI/2-span/2+Math.PI,span); g.translate(cx,HI/2,cz); put(new T.Mesh(g,K.col(0x7a6d5d,{roughness:.9,side:T.DoubleSide}))); }
        { const g=new T.CircleGeometry(RI+.6,28); g.rotateX(-Math.PI/2); g.rotateZ(.0); const m=new T.Mesh(g,ALU); m.position.set(cx,HI+.3,cz); m.rotation.x=-Math.PI/2-.12; put(m); }
        // 바닥판
        K.c(cx,0,cz,R+.6,.2,K.col(0xb5ac9b,{roughness:.95}),28);
      }
      merge(ribs,WOOD); merge(inner,WOOD2); merge(ties,STEEL,false);
      // 사람
      const pp=[]; for(let i=0;i<30;i++){ const x=-120+S()*240; pp.push([x,.18,zs(x)+(S()-.5)*3,S()*6]); } inst(E.mergeG([bx(0,0,0,.42,1.1,.3),bx(0,1.1,0,.5,.55,.32),bx(0,1.65,0,.22,.24,.22)]),K.col(0x3d4a6a,{roughness:.9}),pp);
    }
    tidy(1);
  }});
