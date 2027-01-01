__bsigFill({"shrinebook":function(K){
    // 출처: 위키백과 영문 「Shrine of the Book」(1965 완공, 바르토스·키슬러·게제르 헬러, 약 7년, 흰 돔은 3분의 2가 땅 아래인 건물을 덮음, 돔은 둘레 물에 비치고 맞은편에 검은 현무암 벽, 흰 돔=빛의 아들들·검은 벽=어둠의 아들들 해석, 사해 문서·알레포 코덱스) · DOCOMOMO US 「Shrine of the Book」(1957 의뢰, 1965.4.20 완공) · See the Holy Land 「Israel Museum」(돔은 첫 두루마리 항아리 뚜껑 모양, 물 분사로 식힘, 돔 아래 전시실 가운데 거대한 손잡이 단 위 이사야서 복제본, 예루살렘 모형 1:50·약 4,000 ㎡·2006년 1,000조각으로 옮김) · daniellaondesign 「Shrine of the Book」(흰 도자기 타일, 긴 어두운 통로)
    // 추정: 돔 지름(약 24 m)·높이(물 위 약 9 m)·곡선, 물 둘레 크기, 현무암 벽 길이·높이·두께·위치, 광장·진입 마당·통로 위치, 박물관 본관 동들·예루살렘 모형 위치와 크기, 나무
    // 좌표: +z = 남쪽 광장(보는 쪽 — 실제 방위는 추정), 돔 중심 (12,0)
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
    const S=(()=>{ let sd=91; return ()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; }; })();
    const tileT=E.tex('sob_tile',512,(g,N,rr)=>{ g.fillStyle='#c9ccc8'; g.fillRect(0,0,N,N); const n=16, s=N/n; for(let i=0;i<n;i++) for(let j=0;j<n;j++){ const t=rr(); g.fillStyle=t<.5?'#f5f5f1':t<.85?'#ecedea':'#e2e4e1'; g.fillRect(i*s+1.5,j*s+1.5,s-3,s-3); g.fillStyle='rgba(255,255,255,.35)'; g.fillRect(i*s+3,j*s+3,s*.5,2); } });
    const tileR=tileT.clone(); tileR.needsUpdate=true; tileR.repeat.set(40,10);
    const TILE=new T.MeshStandardMaterial({color:0xffffff,map:tileR,roughness:.22,metalness:.02}); 
    const basT=E.wallTex('sob_bas','#2a2927',['#1d1c1b','#2f2e2b','#262522','#3a3834','#22211f'],34,50,120);
    const BAS=E.tmat(basT,0x2a2927,{roughness:.9});
    const stoneT=E.wallTex('sob_jst','#d8cdb5',['#e3d9c2','#d3c6aa','#ddd1b8','#cbbd9f','#e9e0cc'],60,70,150);
    const JST=E.tmat(stoneT,0xd8cdb5,{roughness:.92});
    const PAV=K.col(0xe4dccb,{roughness:.95}), COP=K.col(0xeee8dc,{roughness:.85});
    const DCX=12, DR=13, DH=10;
    K.layer(0); E.own();
    // ---------- 땅(K.life): 박물관 언덕 · 잔디 · 나무 · 본관 동들 · 예루살렘 모형 ----------
    { const hf=(x,z)=>{ const d=Math.hypot(x-10,z+5); const base=d<110?0:E.ss((d-110)/500)*(-14+26*E.fbm(x*.004+3,z*.004,3)); return base+E.ss((-z-60)/260)*10; };
      E.terrain(0,0,0,0,E.axis(2400,110,4,0),E.axis(2400,110,4,0),hf,(x,z,h,ny)=>{ const n=E.fbm(x*.03,z*.03,3); const d=Math.hypot(x-10,z+5); if(d<100) return [.44+.05*n,.52+.05*n,.30]; const c=E.mcol(x,z,h,ny,{far:700,farW:900,cx:0,cz:0,haze:[.78,.76,.72]}); return [c[0]*1.25+.08,c[1]*1.1+.06,c[2]*1.1+.05]; });
      // 광장(흰 예루살렘 돌 포장) — 돔·벽 둘레
      K.b(0,0,4,92,.08,66,PAV);
      { const lines=[]; for(let x=-44;x<=44;x+=4) lines.push(bx(x,.08,4,.08,.012,66)); merge(lines,K.col(0xcfc6b2,{roughness:1}),false); }
      // 박물관 본관(만스펠트의 낮은 흰 돌 상자 + 얇은 지붕판 — 북동쪽 언덕, 배치 추정)
      const mb=[]; const roofs=[]; for(let i=0;i<14;i++){ const x=50+(i%5)*22+(S()-.5)*4, z=-70-Math.floor(i/5)*22+(S()-.5)*4; const y=hf(x,z); const h=6+S()*5; mb.push([x,y,z,0,16,h,16]); roofs.push([x,y+h,z,0,20,.6,20]); }
      inst(boxG(1,1,1),JST,mb,false,K.life); inst(boxG(1,1,1),K.col(0xf0ece4,{roughness:.8}),roofs,false,K.life);
      // 제2성전 시대 예루살렘 모형(1:50) — 낮은 작은 돌집 덩어리(위치·크기 추정)
      { const mx=70, mz=38; K.b(mx,.0,mz,62,.3,58,K.col(0xbdb29c,{roughness:1})); const hs=[]; for(let i=0;i<700;i++){ const a=S()*6.28, r=Math.sqrt(S())*27; const x=mx+Math.cos(a)*r, z=mz+Math.sin(a)*r*1.05; hs.push([x,.3,z,S()*1.5,.6+S()*.9,.3+S()*.9,.6+S()*.9]); } const im=inst(boxG(1,1,1),new T.MeshStandardMaterial({color:0xffffff,roughness:.95}),hs,false,K.life); const c=new T.Color(); const pal=[0xd6c9ab,0xc9b993,0xe1d6bd,0xbfae8c]; hs.forEach((_,i)=>{ c.setHex(pal[i%4]).convertSRGBToLinear(); im.setColorAt(i,c); }); im.instanceColor.needsUpdate=true;
        K.b(mx-6,.3,mz-4,9,1.4,6.5,K.col(0xeee6d2,{roughness:.6})); K.b(mx-6,1.7,mz-4,3,1.6,2.4,K.col(0xe8d9a8,{roughness:.4,metalness:.3}));
        const wl=[]; for(let k=0;k<40;k++){ const a=k/40*6.28; wl.push(bx(mx+Math.cos(a)*28,.3,mz+Math.sin(a)*29.4,4.6,.9,.5,-a+Math.PI/2)); } merge(wl,K.col(0xc8b896,{roughness:1}),false,K.life); }
      // 나무: 올리브·소나무(광장 밖)
      const tr=E.scatter(-300,320,-260,260,11,hf,(x,z)=>{ if(x>-60&&x<60&&z>-46&&z<46) return false; if(z>-20&&z<200&&x>-110&&x<120&&!(x>36&&x<104&&z>6&&z<70)&&Math.abs(x+0.0)<1e9&&z<150&&Math.abs(x)<110) return false; if(x>36&&x<104&&z>6&&z<70) return false; if(x>36&&x<150&&z<-55&&z>-140) return false; return Math.hypot(x,z)>60; },(x,z)=>6+E.r()*4,(x,z)=>E.r()<.55?1:0);
      E.forest(tr,{cast:false,pal:[['#7d8a5e','#8a9668','#6f7c52','#93a070'],['#3f5a33','#4a6639','#36502e']]});
      // 광장 둘레 올리브 몇 그루(그늘)
      const ol=[]; for(const [x,z] of [[-40,30],[-44,12],[34,30],[40,14],[-38,-22],[44,-20]]) ol.push([x,.08,z,4.6,0,E.r(),1.2]); E.forest(ol,{cast:true,pal:[['#7d8a5e','#8a9668','#6f7c52']]});
    }
    // ---------- 1: 물 · 돔 ----------
    K.layer(0);
    // 물 둘레(사각 못, 흰 돌 가장자리)
    { const PW=38; const cp=[]; for(const s of [-1,1]){ cp.push(bx(DCX,0,s*(PW/2+.5),PW+2,.55,1)); cp.push(bx(DCX+s*(PW/2+.5),0,0,1,.55,PW)); } merge(cp,COP);
      K.b(DCX,-.02,0,PW,.3,PW,K.col(0x7f969a,{roughness:.9}));
      const w=new T.Mesh(new T.PlaneGeometry(PW,PW),E.WATER); w.rotation.x=-Math.PI/2; w.position.set(DCX,.38,0); K.cur.add(w); }
    // 돔: 항아리 뚜껑 — 가장자리에서 안으로 휘며 솟고 꼭대기는 작은 둥근 꼭지
    { const pts=[]; const N=40; for(let i=0;i<=N;i++){ const t=i/N; const y=DH*Math.pow(t,1.3); const r=DR*(1-Math.pow(t,1.05))+3.2*Math.pow(t,1.05); pts.push(new T.Vector2(Math.max(.01,r),y)); }
      // 꼭지(작은 반구)
      for(let i=1;i<=6;i++){ const a=i/6*Math.PI/2; pts.push(new T.Vector2(Math.max(.01,3.2*Math.cos(a)),DH+1.1*Math.sin(a))); }
      // 휜 곡선을 아래는 완만, 위는 가파르게: 가장자리 0.3 m 턱
      pts.unshift(new T.Vector2(DR+.35,0)); pts.unshift(new T.Vector2(DR+.35,-.2));
      const g=new T.LatheGeometry(pts,72); g.translate(DCX,.2,0); put(new T.Mesh(g,TILE)); }
    // 물줄기(돔 둘레 못 가장자리에서 돔으로 — 반투명 점선 포물선)
    { const jt=[]; for(let k=0;k<20;k++){ const a=k/20*6.283; const r0=DR+4.2, r1=DR-2.8; for(let i=1;i<10;i++){ const t=i/10; const r=r0+(r1-r0)*t; const y=.5+t*(1-t)*7+t*1.6; jt.push([DCX+Math.cos(a)*r,y,Math.sin(a)*r,-a,.09,.09,.09]); } }
      const wm=new T.MeshStandardMaterial({color:0xeaf3f5,roughness:.1,transparent:true,opacity:.45}); inst(new T.SphereGeometry(1,6,4),wm,jt,false);
    }
    // ---------- 2: 검은 현무암 벽 ----------
    K.layer(1);
    { const WX=-22, WLN=30, WHH=8, WTH=2.4; tbox(WX,0,0,WTH,WHH,WLN,BAS,3); K.b(WX,WHH,0,WTH+.08,.12,WLN+.08,K.col(0x1c1b1a,{roughness:.8}));
      // 벽 아래 흰 돌 바닥 띠(광장과 구분)
      K.b(WX,0,0,WTH+3,.14,WLN+3,K.col(0xd2c8b4,{roughness:.95})); }
    // ---------- 3: 진입 마당·통로(땅속 건물로 내려가는 흰 돌 옹벽, 배치 추정) ----------
    K.layer(2);
    { // 돔 뒤(북쪽) 낮게 파인 마당과 통로: 옹벽 두 줄 + 어두운 입구
      const gs=[]; tbox(DCX+2,-3.2,-27,28,3.6,1.2,JST,3); tbox(DCX-12.6,-3.2,-34,1.2,3.6,15,JST,3); tbox(DCX+16.6,-3.2,-34,1.2,3.6,15,JST,3);
      K.b(DCX+2,-3.25,-34,28,.08,14,K.col(0xc9bfa9,{roughness:1}));
      // 입구(옹벽의 어두운 문)
      K.b(DCX+2,-3.2,-26.35,5,2.8,.08,K.col(0x141414,{roughness:1}));
      // 광장에서 마당으로 내려가는 계단(동쪽)
      for(let i=0;i<10;i++) K.b(DCX+22-i*.0,-.32*i-.3,-30-i*.0,5,.32,1.0+0,JST);
      // 마당 가장자리 난간(흰 돌 낮은 벽)
      merge([bx(DCX+2,0,-41.2,31,.9,.5),bx(DCX-12.8,0,-34,.5,.9,15),bx(DCX+16.8,0,-34,.5,.9,15)],COP);
      // 통로 지붕 띠(땅속 통로가 돔 쪽으로 — 잔디 위로 낮게 드러난 흰 판)
      K.b(DCX+2,-.05,-21,6,.35,10,COP);
      // 사람
      const pp=[]; for(let i=0;i<34;i++){ const x=-38+S()*76, z=-24+S()*54; if(Math.abs(x-DCX)<19&&Math.abs(z)<19) continue; if(Math.abs(x+22)<2.5&&Math.abs(z)<16) continue; pp.push([x,.08,z,S()*6]); }
      inst(E.mergeG([bx(0,0,0,.42,1.1,.3),bx(0,1.1,0,.5,.55,.32),bx(0,1.65,0,.22,.24,.22)]),K.col(0x3d4a6a,{roughness:.9}),pp); }
    tidy(1);
  }});
