const BSIG_PATCH={
 yongsomak:{dims:"1914 착공 · 1915 가을 완공 · 시잘레(지사원) 신부가 직접 설계(중국인 기술자들과 지음) · 붉은 벽돌 고딕풍 성당, 정면 가운데 종탑과 높은 첨탑 · 건평 약 100평 · 안은 나무 기둥 줄로 신랑·측랑을 나눈 삼랑식 · 1986 강원도 유형문화유산",desc:"원주 신림면의 작은 언덕 위에 선 붉은 벽돌 성당이 용소막성당이에요. 1898년 초가집 공소로 시작해, 1914년에 부임한 시잘레 신부가 직접 설계하고 1년여 만인 1915년 가을에 벽돌 성당으로 완성했어요. 네모난 몸채 정면 가운데에 종탑이 앞으로 나오고, 그 위에 뾰족한 첨탑이 높이 솟아 있어요. 붉은 벽돌 벽에 회색 벽돌로 버팀벽과 아치 창 테두리를 둘렀고, 안에는 나무 기둥 줄이 신랑과 측랑을 나눠요. 성당 둘레에는 오래된 느티나무가 줄지어 서 있어 강원도의 대표적인 옛 성당 풍경을 만들어요.",feats:["정면 가운데로 나온 종탑과 높은 첨탑","붉은 벽돌 벽 + 회색 벽돌 버팀벽","회색 벽돌로 테를 두른 아치 창 줄","나무 기둥 줄로 나눈 삼랑식 내부(안)","성당을 둘러싼 오래된 느티나무 줄"],see:["언덕 아래에서 느티나무 사이로 보이는 첨탑","정면 종탑과 아치 문","옆벽 버팀벽과 아치 창의 리듬"],plan:{"w":50,"d":50,"walls":[[-6,-14,12,28],[-4,-19,8,5],[-2.3,14,4.6,4.4]],"notes":[[0,0,"신랑·측랑(나무 기둥)"],[0,-16,"제대"],[0,16,"종탑"]],"grid":3},sec:{"h":26,"d":34,"steps":1},eye:{"az":1.32,"el":0.08,"dist":1.35,"cy":8},thumb:{"c":[0,0],"y":10,"r":40,"az":1.22,"el":0.2},build(K){
// 출처: 한국민족문화대백과 「원주 용소막성당」(1914 시잘레 신부 부임 직후 직접 설계, 1915 가을 완공·루르드의 성모 주보, 건평 100평 벽돌조, 삼랑식 — 목조 열주로 신랑·측랑 구분, 정면 중앙 높은 첨탑 고딕식, 1986.5.23 강원도 유형문화재); 한국관광공사 ktriptips 「용소막성당」(1898 초가 공소에서 시작, 명동성당 축소판 같은 붉은 벽돌 고딕, 주위에 느티나무가 열을 지음, 왼쪽 언덕 아래 성모상·송림, 성 라우렌시오 유물관); 오늘의 위키 「원주 용소막성당」(네모난 벽돌 건물, 정면 중앙 종탑 돌출, 붉은 벽돌 본체·회색 벽돌 버팀벽, 모든 창 아치형·회색 벽돌 테, 마루 바닥·회벽, 한국전쟁 때 일부 파손 뒤 수리 — AI 생성 문서라 보조로만); 세계일보 2026-06-30(시잘레 신부가 풍수원·용소막에서 중국인 기술자들과 일함)
// 추정: 몸채 28 × 12 m(100평에 맞춤)·벽 높이 7 m, 종탑 4.4 m 각·높이 15.5 m + 첨탑 10 m(≈26 m), 첨탑 팔각, 창 모양(뾰족 아치)·개수(옆 5칸), 지붕 재료·색, 제대 쪽 작은 돌출부, 정면 방위(+z), 느티나무 위치·수, 유물관 위치·크기, 언덕 높이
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
      if(dt>0){ for(const s of [-1,1]){ const a=s*R/2; K.surf((u,v)=>{ const b=-dt*DD/2+dt*DD*u; const yt=yf(a-s*.02,b), yb=y0-thk; return P(a-s*.05,b,yb+(yt-yb)*v); },12,1,o.gmat||um); } }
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
      const tmat=(t,hex,o)=>{ const m=new TT.MeshStandardMaterial(Object.assign({color:t?0xffffff:hex,map:t||null,roughness:.95},o||{})); m.color.convertSRGBToLinear(); if(t&&o&&o.tint) m.color.setHex(o.tint).convertSRGBToLinear(); return m; };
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
    // ===== K7 한옥·도시 키트(이 build 안에서만): 재료 · 전각(hall7) · 담(wall7) · 지형(site7) · 도시 블록(blocks7) · 마을 인스턴스(village7) =====
    const C7={WD:K.col(0x7a5f47,{roughness:.88}),WDL:K.col(0x9c7d5c,{roughness:.88}),WDD:K.col(0x55432f,{roughness:.9}),WH:K.col(0xece5d4,{roughness:.97}),PAPER:K.col(0xf1ead8,{roughness:.95}),RED:K.col(0x8a3a2a,{roughness:.82}),GRN:K.col(0x2e6a5c,{roughness:.8}),BLU:K.col(0x2d5470,{roughness:.8}),YEL:K.col(0xc9a24a,{roughness:.8}),GW:K.M.giwa,RU:K.col(0x5c4b3c),RUD:K.col(0x356a60,{roughness:.85}),DR:K.col(0x2d2b28),ST:K.col(0xaaa395,{roughness:.95}),ST2:K.col(0x8c8679,{roughness:.95}),GRAN:K.col(0xc7c2b6,{roughness:.9}),MUD:K.col(0xb99f7a,{roughness:1}),TH:K.col(0xbfa36c,{roughness:1}),BRK:K.col(0x8e4a35,{roughness:.9}),CONC:K.col(0xb9b5ad,{roughness:.9}),BAS:K.col(0x4a4642,{roughness:.95}),ASP:K.col(0x55575a,{roughness:.95}),GRS:K.col(0x6f8a4e,{roughness:1})};
    const STW=E.tmat(E.wallTex('k7_wall','#6a5d4c',['#9b8f7c','#a99c86','#8b7f6c','#b3a58e','#7f7563','#c0b39a'],56,46,110),0xa59a86,{tint:0xdcd2c0});
    const ASH=E.tmat(E.wallTex('k7_ash','#8e8a82',['#c9c4b8','#bdb8ac','#d3cec2','#b4afa3'],120,160,260),0xc7c2b6,{tint:0xe6e1d6}); // 다듬은 화강석(장대석)
    const BASW=E.tmat(E.wallTex('k7_bas','#2c2a28',['#4a4642','#555049','#3f3b37','#5d5851'],50,40,90),0x4a4642,{tint:0xbdb7ad}); // 제주 현무암 돌담
    const MAS=E.tmat(E.masTex(),0xd2c6a6,{tint:0xd9cdb2});
    const tm7=(key,draw,base)=>{ const t=E.tex(key,256,draw); const m=new T.MeshStandardMaterial({map:t,roughness:.9}); if(!t) m.color.setHex(base).convertSRGBToLinear(); return m; };
    C7.DOOR=tm7('h18_door',(g,N)=>{ g.fillStyle='#e9e1cc'; g.fillRect(0,0,N,N); g.fillStyle='#5f4b37'; const lw=N/4; for(let l=0;l<4;l++){ const x0=l*lw; g.fillRect(x0,0,7,N); g.fillRect(x0+lw-7,0,7,N); for(let x=x0+14;x<x0+lw-10;x+=9) g.fillRect(x,0,2.6,N); for(const y0 of [10,N*.47,N-34]) for(let k=0;k<3;k++) g.fillRect(x0,y0+k*8,lw,2.6); g.fillRect(x0,0,lw,7); g.fillRect(x0,N-7,lw,7); } },0xcbbfa4);
    C7.PAN=tm7('h18_pan',(g,N)=>{ g.fillStyle='#6d5640'; g.fillRect(0,0,N,N); for(let x=0;x<N;x+=N/7){ g.fillStyle='rgba(0,0,0,.25)'; g.fillRect(x,0,2,N); } g.fillStyle='#3e3126'; g.fillRect(N/2-2,0,4,N); for(const y of [N*.18,N*.8]) g.fillRect(0,y,N,9); g.fillStyle='#b8a27a'; g.beginPath(); g.arc(N/2-14,N/2,5,0,7); g.arc(N/2+14,N/2,5,0,7); g.fill(); },0x6d5640);
    C7.DANT=tm7('h18_dan',(g,N)=>{ g.fillStyle='#4f8a74'; g.fillRect(0,0,N,N); g.fillStyle='#2f5f86'; g.fillRect(0,0,N,N*.16); g.fillRect(0,N*.84,N,N*.16); for(const x0 of [0,N*.62]){ const cs=['#b8432e','#f1ead7','#2f5f86','#f1ead7','#b8432e','#e0b54c']; cs.forEach((c,i)=>{ g.fillStyle=c; g.fillRect(x0+i*N*.05,N*.16,N*.035,N*.68); }); g.fillStyle='#e9c25a'; g.beginPath(); g.arc(x0+N*.33,N/2,N*.13,0,7); g.fill(); g.fillStyle='#b8432e'; g.beginPath(); g.arc(x0+N*.33,N/2,N*.06,0,7); g.fill(); } },0x4f8a74);
    // 렌더러가 build 뒤에 K.life에 더하는 기본 소품(벤치·볼라드·일반 나무, keep=0이면 사람까지) 숨김 — build 맨 끝에서 부를 것
    const tidy7=keep=>{ const L=K.life, add0=L.add; L.add=function(...a){ a.forEach(o=>{ if(keep&&o.isMesh&&!o.isInstancedMesh&&o.material===K.M.people) return; o.visible=false; }); return add0.apply(this,a); }; };
    const lay7=i=>{ K.layer(i); };
    // 질감 바닥판(UV를 크기에 맞춤) — y는 윗면
    const flat7=(x,z,w,d,y,mat,tm,ry)=>{ const g=new T.PlaneGeometry(w,d); g.rotateX(-Math.PI/2); const uv=g.attributes.uv; for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*w/(tm||4),uv.getY(i)*d/(tm||4)); const m=new T.Mesh(g,mat); m.position.set(x,y,z); if(ry) m.rotation.y=ry; m.receiveShadow=true; (K.cur||K.layer(0)).add(m); return m; };
    // 전각 한 채 — o: x,z,ry,layer,bays[],dbays[],y0(기단 높이),bm(기단 여유),H(기둥),roof('p' 팔작·'m' 맞배·'u' 우진각),rh,ov(처마),dan(단청),dapo,fill(side,i)→'door'|'win'|'wall'|'open'|'board',lift(누마루 높이),sqLow(아래 돌기둥),inner,up{…윗층},parent,yb
    const hall7=(o)=>{ const g=new T.Group(); g.position.set(o.x||0,0,o.z||0); g.rotation.y=o.ry||0; (o.parent||K.layer(o.layer===undefined?1:o.layer)).add(g); const prev=K.cur; K.cur=g;
      const bays=o.bays||[3,3,3], db=o.dbays||[2.4,2.4]; const L=bays.reduce((a,b)=>a+b,0), D=db.reduce((a,b)=>a+b,0);
      const xs=[-L/2]; bays.forEach(b=>xs.push(xs[xs.length-1]+b)); const zs=[-D/2]; db.forEach(b=>zs.push(zs[zs.length-1]+b));
      const y0=o.y0===undefined?.6:o.y0, H=o.H||3, bm=o.bm===undefined?1.1:o.bm, dan=!!o.dan, r=o.cr||.17;
      const COL=o.colMat||(dan?C7.RED:C7.WD), BEAM=o.beamMat||(dan?C7.GRN:C7.WDD);
      let yb=o.yb!==undefined?o.yb:y0;
      if(o.yb===undefined&&!o.noBase&&y0>0){ tbox(0,-.5,0,L+2*bm,y0+.5-.08,D+2*bm,o.baseMat||STW,2.4); K.b(0,y0-.08,0,L+2*bm+.06,.08,D+2*bm+.06,o.capMat||C7.ST2); }
      const cols=[]; for(let i=0;i<xs.length;i++) for(let j=0;j<zs.length;j++){ const edge=i===0||j===0||i===xs.length-1||j===zs.length-1; if(edge||o.inner) cols.push([xs[i],zs[j],edge]); }
      if(o.yb===undefined&&o.chos!==false) inst(cylG(r*1.65,.22,8,r*1.45),C7.ST,cols.map(c=>[c[0],yb,c[1]]));
      const c0=o.yb===undefined?.22:0;
      if(o.lift){ const lc=cols.map(c=>[c[0],yb+c0,c[1]]); if(o.sqLowEdge){ const ed=[],inn=[]; cols.forEach((c,i)=>(c[2]?ed:inn).push(lc[i])); inst(boxG(r*2.8,o.lift-c0,r*2.8),o.lowMat||C7.GRAN,ed); inst(cylG(r*1.45,o.lift-c0,14,r*1.45),o.lowMat||C7.GRAN,inn); } else if(o.sqLow) inst(o.lowRound?cylG(r*1.3,o.lift-c0,12,r*1.2):boxG(r*2.8,o.lift-c0,r*2.8),o.lowMat||C7.GRAN,lc); else inst(cylG(r*1.05,o.lift-c0,10,r),COL,lc);
        K.b(0,yb+o.lift,0,L+.5,.28,D+.5,C7.WDD);
        if(o.rail!==false){ const rl=[], rp=[]; const ry0=yb+o.lift+.28; for(const [sd,arr,cst,rot] of [['f',xs,D/2+.22,0],['b',xs,-D/2-.22,0],['l',zs,-L/2-.22,1],['r',zs,L/2+.22,1]]){ const len=(rot?D:L)+.44; rl.push(rot?[cst,ry0+.62,0,0,.1,.08,len]:[0,ry0+.62,cst,0,len,.08,.1]); rl.push(rot?[cst,ry0+.08,0,0,.08,.06,len]:[0,ry0+.08,cst,0,len,.06,.08]); const n=Math.round(len/.55); for(let k=0;k<=n;k++){ const t=-len/2+len*k/n; rp.push(rot?[cst,ry0,t,0,.06,.62,.06]:[t,ry0,cst,0,.06,.62,.06]); } } inst(boxG(1,1,1),o.railMat||(dan?C7.RED:C7.WDD),rl); inst(boxG(1,1,1),o.railMat||(dan?C7.RED:C7.WDD),rp); }
        yb=yb+o.lift+.28; }
      const cu=cols.filter(c=>!o.lift||c[2]||o.innerUp).map(c=>[c[0],yb+(o.lift?0:c0),c[1]]); const Hc=H-(o.lift?0:c0);
      if(o.sqUp) inst(boxG(r*2.2,Hc,r*2.2),COL,cu); else inst(cylG(r,Hc,10,r*.9),COL,cu);
      // 벽·창호(인스턴스 상자: [x,y,z,ry,sx,sy,sz])
      const fill=o.fill||((sd)=>(sd==='f'||sd==='b')?'door':'wall'); const pP=[],pF=[],pW=[],pB=[],pM=[],pD=[],pPn=[]; const yw=yb+(o.lift?0:c0), hw=Hc-.36;
      for(const [sd,arr,cst,rot] of [['f',xs,zs[zs.length-1],0],['b',xs,zs[0],0],['l',zs,xs[0],1],['r',zs,xs[xs.length-1],1]]){ for(let i=0;i<arr.length-1;i++){ const a0=arr[i]+r*.8, a1=arr[i+1]-r*.8, w=a1-a0, am=(a0+a1)/2; const t=fill(sd,i,arr.length-1); if(t==='open'||w<=.1) continue;
          const B=(a,y,ww,h,th)=>rot?[cst,y,a,0,th,h,ww]:[a,y,cst,0,ww,h,th];
          if(t==='door'){ pM.push(B(am,yw,w,.42,.16)); pD.push(B(am,yw+.42,w,hw-.42,.09)); }
          else if(t==='win'){ pW.push(B(am,yw,w,1.0,.16)); pP.push(B(am,yw+1.0,w,Math.max(.3,hw-1.5),.09)); pW.push(B(am,yw+1.0+Math.max(.3,hw-1.5),w,Math.max(.05,hw-1.0-Math.max(.3,hw-1.5)),.16)); pF.push(B(am,yw+1.0,.07,Math.max(.3,hw-1.5),.14)); }
          else if(t==='board'){ pB.push(B(am,yw,w,hw,.12)); } else if(t==='pan'){ pPn.push(B(am,yw,w,hw,.12)); }
          else { pW.push(B(am,yw,w,hw,.16)); pF.push(B(am,yw+hw*.48,w,.12,.18)); } } }
      const bx1=boxG(1,1,1); inst(bx1,C7.PAPER,pP); inst(bx1,C7.WD,pF); inst(bx1,o.wallMat||C7.WH,pW); inst(bx1,C7.WDD,pB); inst(bx1,C7.WDD,pM); inst(bx1,C7.DOOR,pD); inst(bx1,C7.PAN,pPn);
      // 창방·평방·공포
      const yt=yb+H; const bm2=[]; for(const [len,cst,rot] of [[L+.3,D/2,0],[L+.3,-D/2,0],[D+.3,-L/2,1],[D+.3,L/2,1]]) bm2.push(rot?[cst,yt-.34,0,0,.26,.34,len]:[0,yt-.34,cst,0,len,.34,.26]); inst(bx1,dan&&!o.beamMat?C7.DANT:BEAM,bm2);
      let ytop=yt; if(o.dapo||o.ik){ const bh=o.dapo?.62:.32; const pb=[]; for(const [len,cst,rot] of [[L+.5,D/2,0],[L+.5,-D/2,0],[D+.5,-L/2,1],[D+.5,L/2,1]]) pb.push(rot?[cst,yt,0,0,.36,.16,len]:[0,yt,cst,0,len,.16,.36]); inst(bx1,dan?C7.GRN:C7.WD,pb);
        const br=[]; const step=o.dapo?1.0:0; const pts=[]; if(o.dapo){ for(const [arr,cst,rot] of [[xs,D/2,0],[xs,-D/2,0],[zs,-L/2,1],[zs,L/2,1]]){ const a0=arr[0], a1=arr[arr.length-1]; const n=Math.round((a1-a0)/step); for(let k=0;k<=n;k++){ const a=a0+(a1-a0)*k/n; pts.push(rot?[cst,a,1]:[a,cst,0]); } } } else cols.filter(c=>c[2]).forEach(c=>pts.push([c[0],c[1],0]));
        pts.forEach(p=>{ br.push([p[0],yt+.16,p[1],p[2]?Math.PI/2:0,.34,bh-.16,.7]); }); inst(bx1,dan?C7.YEL:C7.WDL,br); ytop=yt+bh; }
      // 지붕
      const ov=o.ov||1.7, dt=o.dt!==undefined?o.dt:({p:.42,m:1,u:0})[o.roof||'p']; const RE=L+2*ov, RD=D+2*ov; const rh=o.rh||Math.min(RE,RD)*.36;
      let yf=null; if(o.roof!=='none') yf=roofHF(0,ytop-.25,0,RE,RD,rh,{dt,sori:o.sori===undefined?.5:o.sori,mat:o.roofMat||C7.GW,under:o.under||(dan?C7.RUD:C7.RU),thk:.32,gmat:dan?C7.GRN:C7.WD,swap:RD>RE,rmat:C7.DR,rh:.42,rw:.7,ridge:o.up?false:o.ridge});
      if(o.roof!=='none'&&dt<.99&&o.hips!==false&&!o.up&&yf){ const EE=RD>RE?RD:RE, DD=RD>RE?RE:RD, R=Math.max(0,EE-DD*(1-dt)); for(const s1 of [-1,1]) for(const s2 of [-1,1]){ const a0=s1*R/2, b0=dt>0?s2*dt*DD/2:0, a1=s1*EE/2, b1=s2*DD/2; if(RD>RE) hipLine((p,q)=>yf(q,p),0,0,b0,a0,b1,a1,12,C7.DR,.3); else hipLine(yf,0,0,a0,b0,a1,b1,12,C7.DR,.3); } }
      const out={g,ytop,yt,L,D,xs,zs,yb,rh,ye:ytop-.25};
      if(o.up){ const ub=o.up.yb!==undefined?o.up.yb:(ytop-.25+rh+.12); const u=Object.assign({},o.up,{x:0,z:0,ry:0,parent:g,yb:ub,dan:o.up.dan===undefined?dan:o.up.dan}); out.upper=hall7(u);
        // 중층: 아래 지붕과 위층 바닥 사이 판벽(치마) + 바닥판
        K.cur=g; const UL=u.bays.reduce((a,b)=>a+b,0), UD=u.dbays.reduce((a,b)=>a+b,0), y0s=ytop-.6, hs=ub-y0s; const sk=[]; for(const [len,cst,rot] of [[UL+.3,UD/2,0],[UL+.3,-UD/2,0],[UD+.3,-UL/2,1],[UD+.3,UL/2,1]]) sk.push(rot?[cst,y0s,0,0,.24,hs,len]:[0,y0s,cst,0,len,hs,.24]); inst(boxG(1,1,1),dan?C7.RED:C7.WDD,sk); K.b(0,ub-.14,0,UL+.2,.14,UD+.2,C7.WDD); K.cur=prev; }
      K.cur=prev; return out; };
    // 담: 흙/돌 담 + 기와 지붕 — x0,z0 → x1,z1, 높이 h, 재료 mat
    const wall7=(x0,z0,x1,z1,h,o)=>{ o=o||{}; const L=Math.hypot(x1-x0,z1-z0), a=Math.atan2(x1-x0,z1-z0), xm=(x0+x1)/2, zm=(z0+z1)/2, y0=o.y===undefined?-.2:o.y, th=o.th||.6; tbox(xm,y0,zm,th,h,L,o.mat||STW,2.2,a); if(o.cap!==false){ K.b(xm,y0+h,zm,th+.35,.14,L+.3,C7.RU,a); const r=new T.Mesh(boxG(th-.1,.22,L+.2),C7.GW); r.position.set(xm,y0+h+.14,zm); r.rotation.y=a; put(r); K.b(xm,y0+h+.36,zm,.24,.1,L+.2,C7.DR,a); } };
    // 담 둘레(사각) — 앞쪽 가운데 문 폭 gw 비움
    const court7=(cx,cz,w,d,h,gw,o)=>{ o=o||{}; const x0=cx-w/2,x1=cx+w/2,z0=cz-d/2,z1=cz+d/2; wall7(x0,z0,x1,z0,h,o); wall7(x0,z0,x0,z1,h,o); wall7(x1,z0,x1,z1,h,o); if(gw){ wall7(x0,z1,cx-gw/2,z1,h,o); wall7(cx+gw/2,z1,x1,z1,h,o); } else wall7(x0,z1,x1,z1,h,o); };
    // 계단(병합) — 중심 x,z, 폭 w, 앞으로 내려감(+z), 높이 hgt, 단 n, ry
    const stairs7=(x,z,w,hgt,n,ry,mat)=>{ const gs=[]; const rise=hgt/n, run=.32; for(let k=0;k<n;k++) gs.push(bx(0,0,(k+.5)*run,w,hgt-k*rise,run)); const m=merge(gs,mat||C7.ST); m.position.set(x,0,z); if(ry) m.rotation.y=ry; return m; };
    // 지형: flat=[x0,x1,z0,z1] 평탄(대지), hills=E.peaks 목록, water(x,z)→true면 물(높이 waterY), cf 색 함수(선택)
    const site7=(o)=>{ E.own(); const fl=o.flat||[-60,60,-60,60], ramp=o.ramp||90, Rr=o.R||2600;
      const dO=(x,z)=>{ const dx=Math.max(fl[0]-x,0,x-fl[1]), dz=Math.max(fl[2]-z,0,z-fl[3]); return Math.hypot(dx,dz); };
      const hf=(x,z)=>{ if(o.water&&o.water(x,z)) return (o.waterY||-.6)-1.4; const d=dO(x,z); const b=o.base?o.base(x,z):0; if(d<=0) return b-.06; let h=b+E.peaks(x,z,o.hills||[])*E.ss((d-(o.hold||10))/ramp)+(E.fbm(x*.03,z*.03,3)-.5)*(o.rough===undefined?2.2:o.rough)*E.ss(d/40); if(o.water&&o.water(x,z)) h=Math.min(h,(o.waterY||-.6)-1.4); else if(o.water) h=Math.max(h,b-.06); return h; };
      const cf=o.cf||((x,z,h,ny)=>{ const d=dO(x,z); if(d<o.near||(d<12&&!o.near)){ const n=E.fbm(x*.1,z*.1,2); return o.groundC?o.groundC(x,z,n):[.55+.05*n,.52+.04*n,.42]; } if(o.water&&o.water(x,z)) return [.46,.47,.42]; return E.mcol(x,z,h,ny,{far:o.far||600,farW:o.farW||1100,cliff:o.cliff||0}); });
      const axx=(A,ex)=>{ if(!ex) return A; const L=A.concat(ex).sort((a,b)=>a-b); return L.filter((v,i)=>i===0||v-L[i-1]>.05); }; const TR=E.terrain(0,0,0,0,axx(E.axis(Rr,o.n||150,4.2),o.xs),axx(E.axis(Rr,o.n||150,4.2),o.zs),hf,cf);
      if(o.waterY!==undefined){ const wm=new T.Mesh(new T.PlaneGeometry(Rr*2.2,Rr*2.2),E.WATER); wm.rotation.x=-Math.PI/2; wm.position.y=o.waterY; wm.receiveShadow=true; K.life.add(wm); }
      if(o.forest!==false){ const fo=o.forest||{}; E.forest(E.scatter(-(fo.R||1300),fo.R||1300,-(fo.R||1300),fo.R||1300,fo.sp||10,TR.h,(x,z,h)=>{ if(dO(x,z)<(fo.clear||30)) return false; if(o.water&&o.water(x,z)) return false; if(fo.ok&&!fo.ok(x,z,h)) return false; return h>(fo.minH===undefined?1.5:fo.minH)&&E.r()<(fo.dens||.85); },(x,z,h)=>(fo.h||9)+E.vn(x*.05,z*.05)*(fo.hv||7),(x,z,h)=>fo.kind!==undefined?fo.kind:(E.vn(x*.03+3,z*.03)<.5?1:0)),{trunks:false}); }
      return TR; };
    // 도시 블록(멀리·낮게): [x,z,w,d,h,hex] — 꼭짓점 색 한 메시
    const blocks7=(list,y0)=>{ if(!list.length) return; y0=y0||0; const n=list.length*30, P=new Float32Array(n*3), N=new Float32Array(n*3), Cc=new Float32Array(n*3); let o=0; const c=new T.Color();
      const quad=(a,b,cc,d,nx,ny,nz,k)=>{ for(const q of [a,b,cc,a,cc,d]){ P[o*3]=q[0]; P[o*3+1]=q[1]+y0; P[o*3+2]=q[2]; N[o*3]=nx; N[o*3+1]=ny; N[o*3+2]=nz; Cc[o*3]=c.r*k; Cc[o*3+1]=c.g*k; Cc[o*3+2]=c.b*k; o++; } };
      for(const [x,z,w,d,h,hex] of list){ c.set(hex).convertSRGBToLinear(); const X0=x-w/2,X1=x+w/2,Z0=z-d/2,Z1=z+d/2; quad([X0,h,Z1],[X1,h,Z1],[X1,h,Z0],[X0,h,Z0],0,1,0,1.06); quad([X0,0,Z1],[X1,0,Z1],[X1,h,Z1],[X0,h,Z1],0,0,1,.95); quad([X1,0,Z0],[X0,0,Z0],[X0,h,Z0],[X1,h,Z0],0,0,-1,.9); quad([X1,0,Z1],[X1,0,Z0],[X1,h,Z0],[X1,h,Z1],1,0,0,.86); quad([X0,0,Z0],[X0,0,Z1],[X0,h,Z1],[X0,h,Z0],-1,0,0,.86); }
      const g=new T.BufferGeometry(); g.setAttribute('position',new T.BufferAttribute(P,3)); g.setAttribute('normal',new T.BufferAttribute(N,3)); g.setAttribute('color',new T.BufferAttribute(Cc,3)); const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.9})); m.receiveShadow=true; m.castShadow=false; K.life.add(m); return m; };
    // 육축(돌 기단 문) — 폭 W·깊이 D·높이 H, 홍예 목록 [[x중심, 폭, 높이(꼭대기)]] — 정면 +z, 질감 UV를 tm m 단위로
    const yukchuk7=(x0,z0,W,D,H,arches,o)=>{ o=o||{}; const sh=new T.Shape(); sh.moveTo(-W/2,0); sh.lineTo(W/2,0); sh.lineTo(W/2,H); sh.lineTo(-W/2,H); sh.lineTo(-W/2,0);
      for(const [ax,aw,ah] of arches){ const r=aw/2, sp=ah-r; const hp=new T.Path(); hp.moveTo(ax-r,0); hp.lineTo(ax-r,sp); hp.absarc(ax,sp,r,Math.PI,0,true); hp.lineTo(ax+r,0); hp.lineTo(ax-r,0); sh.holes.push(hp); }
      const g=new T.ExtrudeGeometry(sh,{depth:D,bevelEnabled:false,curveSegments:16}); g.translate(0,0,-D/2); const uv=g.attributes.uv, pos=g.attributes.position, nrm=g.attributes.normal; const tm=o.tm||2.4;
      for(let i=0;i<uv.count;i++){ const nx=Math.abs(nrm.getX(i)), nz=Math.abs(nrm.getZ(i)); const px=pos.getX(i), py=pos.getY(i), pz=pos.getZ(i); if(nz>.5) uv.setXY(i,px/tm,py/tm); else if(nx>.5) uv.setXY(i,pz/tm,py/tm); else uv.setXY(i,px/tm,pz/tm); }
      const m=new T.Mesh(g,o.mat||ASH); m.position.set(x0,o.y||0,z0); if(o.ry) m.rotation.y=o.ry; put(m);
      // 여장(위 가장자리 낮은 담)
      if(o.parapet!==false){ const it=[]; const yy=(o.y||0)+H; for(const [cx,cz,w,d] of [[0,D/2-.3,W,.6],[0,-D/2+.3,W,.6],[W/2-.3,0,.6,D],[-W/2+.3,0,.6,D]]) it.push([x0+cx,yy,z0+cz,0,w,.9,d]); inst(boxG(1,1,1),C7.ST2,it); }
      return m; };
    // 도시 건물(창 무늬 질감) — K.life에 놓음: [x,z,w,d,h,hex,ry]
    const WINT=E.tex('k7_win',512,(g,N,rr)=>{ g.fillStyle='#e9e6df'; g.fillRect(0,0,N,N); for(let r=0;r<4;r++){ g.fillStyle='rgba(0,0,0,.05)'; g.fillRect(0,r*N/4+N/4-10,N,10); for(let c=0;c<6;c++){ const x=c*N/6+10, y=r*N/4+18; g.fillStyle=rr()<.2?'#a9b6bd':'#56626a'; g.fillRect(x,y,N/6-20,N/4-44); g.fillStyle='rgba(255,255,255,.18)'; g.fillRect(x,y,N/6-20,5); } } });
    const WM7={}; const winMat=hex=>WM7[hex]||(WM7[hex]=E.tmat(WINT,hex,{tint:hex,roughness:.85}));
    const bldg7=(list)=>{ const prev=K.cur; K.cur=K.life; for(const [x,z,w,d,h,hex,ry] of list){ tbox(x,0,z,w,h,d,winMat(hex),12,ry); K.b(x,h,z,w+.2,.5,d+.2,K.col(0x8a8780,{roughness:.9}),ry); } K.cur=prev; };
    // 도시 격자 블록 생성: 영역 밖 링(r0~r1)에 블록 — 높이 함수 hfn(x,z)
    const city7=(r0,r1,cell,hfn,ok,pal)=>{ const L=[]; let sd=19; const rr=()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; }; pal=pal||[0xb8b2a6,0xa9a49b,0xc9c2b4,0x9a958d,0xd6cfc2,0x8f9aa3,0xbfb6a4];
      for(let x=-r1;x<=r1;x+=cell) for(let z=-r1;z<=r1;z+=cell){ const d=Math.max(Math.abs(x),Math.abs(z)); if(d<r0) continue; if(ok&&!ok(x,z)) continue; const nb=1+Math.floor(rr()*3); for(let k=0;k<nb;k++){ const w=cell*(.3+rr()*.35), dd=cell*(.3+rr()*.35); const bx0=x+(rr()-.5)*(cell-w)*.8, bz0=z+(rr()-.5)*(cell-dd)*.8; L.push([bx0,bz0,w,dd,Math.max(3,hfn(bx0,bz0)*(.55+rr()*.9)),pal[Math.floor(rr()*pal.length)]]); } }
      return blocks7(L); };
    // 마을 인스턴스: 기와집·초가 단위 지붕 형상(hahoe 방식) — list [{x,z,a,w,d,k:'tile'|'th'|'thj',y,wh,rh,wall}]
    const surfG7=(fn,nu,nv)=>{ const pos=[],idx=[]; for(let j=0;j<=nv;j++) for(let i=0;i<=nu;i++){ const p=fn(i/nu,j/nv); pos.push(p[0],p[1],p[2]); } for(let j=0;j<nv;j++) for(let i=0;i<nu;i++){ const a=j*(nu+1)+i, b=a+1, c=a+nu+1, d=c+1; idx.push(a,c,b,b,c,d); } const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(pos,3)); g.setIndex(idx); g.computeVertexNormals(); return g; };
    const tileG7=(()=>{ const EE=1.8, DD=1, dt=.42, R=EE-DD*(1-dt); const g=t=>1-Math.pow(1-Math.min(1,Math.max(0,t)),1.7); const yf=(a,b)=>{ const bb=Math.abs(b)/(DD/2); const ta=Math.abs(a)>R/2?(Math.abs(a)-R/2)/(DD/2)+dt:0; return (1-g(Math.max(bb,ta)))+.12*Math.pow(Math.abs(a)/(EE/2),3)*Math.pow(bb,3); };
      const top=surfG7((u,v)=>{ const a=-EE/2+EE*u, b=-DD/2+DD*v; return [a,yf(a,b),b]; },24,10); const gs=[top]; for(const s of [-1,1]){ const sh=new T.Shape(); sh.moveTo(-dt*DD/2,1-g(dt)); sh.lineTo(0,1); sh.lineTo(dt*DD/2,1-g(dt)); const gg=new T.ShapeGeometry(sh); gg.rotateY(Math.PI/2); gg.translate(s*R/2,0,0); gs.push(gg); } const rg=new T.BoxGeometry(R+.06,.07,.05); rg.translate(0,1.0,0); gs.push(rg); return E.mergeG(gs); })();
    const thG7=(()=>{ const g=surfG7((u,v)=>{ const a=-.9+1.8*u, b=-.5+v; const q=Math.pow(Math.pow(Math.abs(a/.9),4)+Math.pow(Math.abs(b/.5),4),.25); return [a,Math.max(0,Math.pow(Math.max(0,1-q),.45))-.04,b]; },26,14); g.computeVertexNormals(); return g; })();
    const village7=(list,o)=>{ o=o||{}; const wT=[],wM=[],rT=[],rH=[],sT=[],dm=[],pp=[]; list.forEach(h=>{ const y=h.y||0; const ww=Math.max(1,h.w-1.0), dd=Math.max(1,h.d-1.2); const wh=h.wh||(h.k==='tile'?2.6:2.1), rh=h.rh||(h.k==='tile'?2.5:1.7);
        (h.k==='tile'?wT:wM).push([h.x,y+.45,h.z,h.a,ww,wh,dd]); sT.push([h.x,y,h.z,h.a,h.w-.4,.45,h.d-.6]);
        if(h.k==='tile') rT.push([h.x,y+.45+wh-.15,h.z,h.a,(h.w+1.6)/1.8,rh,h.d+1.8]); else rH.push([h.x,y+.45+wh-.2,h.z,h.a,(h.w+1.0)/1.8,rh,h.d+1.0]);
        const nx=Math.sin(h.a), nz=Math.cos(h.a); for(const u of [-.25,.15]){ const ux=Math.cos(h.a)*u*ww, uz=-Math.sin(h.a)*u*ww; (h.k==='tile'?pp:dm).push([h.x+ux+nx*(dd/2+.03),y+.6,h.z+uz+nz*(dd/2+.03),h.a,1.2,1.8,.05]); } });
      const G=o.grp||null; const mk=(geo,mat,items,cast)=>inst(geo,mat,items,cast,G,true);
      mk(boxG(1,1,1),o.wallT||C7.WH,wT,true); mk(boxG(1,1,1),o.wallM||C7.MUD,wM,true); mk(boxG(1,1,1),o.base||C7.ST,sT,true); mk(tileG7,C7.GW,rT,true); mk(thG7,o.thMat||C7.TH,rH,true); mk(boxG(1,1,1),C7.WDD,dm,false); mk(boxG(1,1,1),C7.PAPER,pp,false); };
    // 담장 인스턴스: 집 둘레 돌담 — list of [x,z,a,w,d], 앞 가운데 비움
    const yardWalls7=(list,h,mat,capMat)=>{ const wl=[],cap=[]; list.forEach(([x,z,a,W,D,y])=>{ const cs=Math.cos(a), sn=Math.sin(a); const P=(lx,lz)=>[x+lx*cs+lz*sn,z-lx*sn+lz*cs]; for(const [lx,lz,w,d] of [[0,-D/2,W,.45],[-W/2,0,.45,D],[W/2,0,.45,D],[-W*.3,D/2,W*.4,.45],[W*.3,D/2,W*.4,.45]]){ const [px,pz]=P(lx,lz); wl.push([px,(y||0)-.2,pz,a,w,h+.2,d]); if(capMat) cap.push([px,(y||0)+h,pz,a,w+.2,.2,d+.3]); } }); inst(boxG(1,1,1),mat||C7.ST,wl); if(capMat) inst(boxG(1,1,1),capMat,cap); };
    // ===== K5 추가 키트(이 build 안에서만): 풍판·하앙·나부상·휜 기둥·홍살문·담 인스턴스·육각 정자·둥근 문·탑 =====
    const INV=new T.MeshBasicMaterial({visible:false});
    const cbx=()=>new T.BoxGeometry(1,1,1);
    // 맞배 풍판(박공 양끝 널) — hall7 결과 o, 처마 ov
    const pung7=(o,ov,mat)=>{ const prev=K.cur; K.cur=o.g; const DD=o.D+2*ov, H=o.rh, ye=o.ye, w=DD/2*.8; const gs=[];
      for(const s of [-1,1]){ const sh=new T.Shape(); sh.moveTo(-w,ye-.75); sh.lineTo(w,ye-.75); for(let k=0;k<=12;k++){ const b=w-2*w*k/12, t=Math.abs(b)/(DD/2); sh.lineTo(b,ye+H*Math.pow(1-t,1.7)-.45); } sh.closePath();
        const g=new T.ExtrudeGeometry(sh,{depth:.08,bevelEnabled:false}); g.rotateY(Math.PI/2); g.translate(s*(o.L/2+ov-.45),0,0); gs.push(g); }
      merge(gs,mat||C7.WDD); K.cur=prev; };
    // 홍살문: 중심 x,z, ry, 폭 w, 높이 h
    const hong7=(x,z,ry,w,h,grp)=>{ const gs=[]; const P=(g)=>{ g.rotateY(ry||0); g.translate(x,0,z); gs.push(g); }; for(const s of [-1,1]){ const g=new T.CylinderGeometry(.16,.18,h+.4,8); g.translate(s*w/2,(h+.4)/2,0); P(g); } P(bx(0,h-.25,0,w+.6,.22,.22)); P(bx(0,h-1.55,0,w+.2,.18,.2)); const n=Math.round(w/.32); for(let k=1;k<n;k++){ P(bx(-w/2+w*k/n,h-1.55,0,.05,1.5,.05)); } const m=merge(gs,C7.RED,true,grp); return m; };
    // 담(인스턴스): segs [x0,z0,x1,z1], 높이 h, 몸 재료 mat
    const wallsI=(segs,h,mat,o)=>{ o=o||{}; const th=o.th||.6, y0=o.y===undefined?-.2:o.y; const W=[],Cp=[],Tl=[],Rg=[]; for(const [x0,z0,x1,z1,yy] of segs){ const L=Math.hypot(x1-x0,z1-z0), a=Math.atan2(x1-x0,z1-z0), xm=(x0+x1)/2, zm=(z0+z1)/2, y=yy===undefined?y0:yy; W.push([xm,y,zm,a,th,h+.2,L]); Cp.push([xm,y+h+.2,zm,a,th+.35,.12,L+.3]); Tl.push([xm,y+h+.32,zm,a,th-.1,.2,L+.2]); Rg.push([xm,y+h+.52,zm,a,.22,.1,L+.2]); }
      inst(boxG(1,1,1),mat||C7.WH,W,true,o.grp); inst(boxG(1,1,1),C7.RU,Cp,false,o.grp); inst(boxG(1,1,1),C7.GW,Tl,true,o.grp); inst(boxG(1,1,1),C7.DR,Rg,false,o.grp); };
    // 사각 둘레 담 세그먼트(앞 +z 가운데 gw 비움)
    const rectSegs=(cx,cz,w,d,gw,y)=>{ const x0=cx-w/2,x1=cx+w/2,z0=cz-d/2,z1=cz+d/2; const L=[[x0,z0,x1,z0,y],[x0,z0,x0,z1,y],[x1,z0,x1,z1,y]]; if(gw){ L.push([x0,z1,cx-gw/2,z1,y]); L.push([cx+gw/2,z1,x1,z1,y]); } else L.push([x0,z1,x1,z1,y]); return L; };
    // 육각 정자: 중심, 바닥 높이 y, 반지름 r, 기둥 h
    const hexPav=(x,y,z,r,h,o)=>{ o=o||{}; const posts=[]; for(let k=0;k<6;k++){ const a=k*Math.PI/3; posts.push([x+r*Math.cos(a),y+.5,z+r*Math.sin(a)]); } const fl=new T.CylinderGeometry(r+.35,r+.5,.5,6); fl.translate(x,y+.25,z); merge([fl],C7.GRAN,true); inst(cylG(.14,h,8,.13),o.col||C7.WD,posts,true);
      const rf=new T.ConeGeometry(r+1.25,h*.62,6,1,true); rf.translate(x,y+.5+h+h*.31-.1,z); merge([rf],C7.GW,true); const un=new T.ConeGeometry(r+1.2,h*.55,6); un.translate(x,y+.5+h+h*.27-.2,z); merge([un],C7.RU,false); const fn=new T.CylinderGeometry(.08,.2,.7,6); fn.translate(x,y+.5+h+h*.62-.1,z); merge([fn],C7.DR); };
    // 석탑 n층: 중심 x,z, 바닥 한 변 w0, 층 높이 hs, 체감 k
    const pagoda=(x,z,n,w0,hs,k,mat,y0)=>{ const gs=[]; let y=y0||0; gs.push(bx(x,y,z,w0*1.5,.7,w0*1.5)); y+=.7; gs.push(bx(x,y,z,w0*1.25,.9,w0*1.25)); y+=.9; for(let i=0;i<n;i++){ const w=w0*Math.pow(k,i); gs.push(bx(x,y,z,w*.78,hs*.62,w*.78)); y+=hs*.62; gs.push(bx(x,y,z,w*1.12,hs*.12,w*1.12)); gs.push(bx(x,y+hs*.12,z,w*.9,hs*.1,w*.9)); y+=hs*.22; } const sp=new T.CylinderGeometry(.06,.14,hs*1.6,6); sp.translate(x,y+hs*.8,z); gs.push(sp); merge(gs,mat||C7.GRAN,true); return y; };
    // ===== B 근대 키트(이 build 안에서만): 벽돌·화강석 질감 · 서양식 모임지붕(hipG) · 아치 벽(archWall) · 창 줄(winsB) =====
    const BRKT=E.tex('kB_brick',512,(g,N,rr)=>{ g.fillStyle='#d9d2c4'; g.fillRect(0,0,N,N); const rh=N/16, bw=N/8; for(let r=0;r<16;r++){ const off=(r%2)*bw/2; for(let c=-1;c<9;c++){ const x=c*bw+off; const t=rr(); g.fillStyle=t<.3?'#9a4632':t<.6?'#a9533b':t<.85?'#8d3f2d':'#b5634a'; g.fillRect(x+2,r*rh+2,bw-4,rh-4); g.fillStyle='rgba(0,0,0,.08)'; g.fillRect(x+2,r*rh+rh-5,bw-4,3); } } for(let i=0;i<3000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.06)':'rgba(0,0,0,.08)'; g.fillRect(rr()*N,rr()*N,1.5,1.5); } });
    const ASHT=E.tex('kB_ashlar',512,(g,N,rr)=>{ g.fillStyle='#d4cfc4'; g.fillRect(0,0,N,N); const rh=N/6; for(let r=0;r<6;r++){ let x=-rr()*N/3; while(x<N){ const w=N/5+rr()*N/5; const t=rr(); g.fillStyle=t<.3?'#dcd7cc':t<.6?'#cfc9bd':t<.85?'#d6d1c6':'#c7c1b4'; for(const ox of [0,N]) g.fillRect(ox+x+2,r*rh+2,w-3,rh-3); x+=w; } g.fillStyle='rgba(60,55,48,.35)'; g.fillRect(0,r*rh,N,2); } for(let i=0;i<6000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.08)':'rgba(40,36,30,.08)'; g.fillRect(rr()*N,rr()*N,1.3,1.3); } });
    const RUST=E.tex('kB_rust',512,(g,N,rr)=>{ g.fillStyle='#cdc7ba'; g.fillRect(0,0,N,N); const rh=N/4; for(let r=0;r<4;r++){ g.fillStyle=r%2?'#d3cdc1':'#c9c3b6'; g.fillRect(0,r*rh+6,N,rh-12); g.fillStyle='rgba(50,45,38,.55)'; g.fillRect(0,r*rh,N,5); g.fillStyle='rgba(255,255,255,.25)'; g.fillRect(0,r*rh+6,N,3); } for(let i=0;i<6000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.08)':'rgba(40,36,30,.08)'; g.fillRect(rr()*N,rr()*N,1.3,1.3); } });
    const SLT=E.tex('kB_slate',256,(g,N,rr)=>{ g.fillStyle='#3d4247'; g.fillRect(0,0,N,N); const rh=N/10; for(let r=0;r<10;r++){ const off=(r%2)*N/16; for(let c=-1;c<9;c++){ g.fillStyle=rr()<.5?'#474d53':'#41464c'; g.fillRect(c*N/8+off+1,r*rh+1,N/8-2,rh-2); } g.fillStyle='rgba(0,0,0,.35)'; g.fillRect(0,r*rh+rh-2,N,2); } });
    const MB={BRK:E.tmat(BRKT,0x9a4a36,{tint:0xffffff}),ASH:E.tmat(ASHT,0xd2ccc0,{tint:0xffffff,roughness:.9}),RUS:E.tmat(RUST,0xcbc5b8,{tint:0xffffff,roughness:.92}),SL:E.tmat(SLT,0x41464c,{tint:0xffffff,roughness:.75}),
      STN:K.col(0xd8d2c5,{roughness:.88}),STD:K.col(0xb9b2a4,{roughness:.9}),WHT:K.col(0xefebe2,{roughness:.9}),GL:K.col(0x2c3640,{roughness:.25,metalness:.2}),GLF:K.col(0x55636c,{roughness:.3,metalness:.15}),FR:K.col(0xe9e4d8,{roughness:.8}),FRD:K.col(0x4a3d33,{roughness:.8}),CU:K.col(0x4d6a62,{roughness:.6,metalness:.25}),CUD:K.col(0x3a4440,{roughness:.6,metalness:.2}),IRON:K.col(0x2a2c2e,{roughness:.6,metalness:.3}),ASP:K.col(0x5b5d5f,{roughness:.95}),PAV:K.col(0xa9a397,{roughness:.95}),GRS:K.col(0x6e8a4c,{roughness:1}),CLK:K.col(0xf4f1e8,{roughness:.6}),GOLD:K.col(0xc9a24a,{roughness:.45,metalness:.5})};
    // 서양식 모임지붕(직선 평면) — 바닥 중심 x,z, 처마 높이 y, 폭 w(x)·깊이 d(z)·높이 h; w=d면 사모
    const hipG=(w,d,h)=>{ const sw=d>w; const L=sw?d:w, S=sw?w:d, R=Math.max(0,L-S); const a=L/2, b=S/2, r=R/2; const P=sw?(x,y,z)=>[z,y,x]:(x,y,z)=>[x,y,z]; const v=[]; const tri=(p,q,s)=>v.push(...P(...p),...P(...q),...P(...s));
      const A=[-a,0,b],B=[a,0,b],Cq=[a,0,-b],D=[-a,0,-b],R1=[-r,h,0],R2=[r,h,0];
      tri(A,B,R2); tri(A,R2,R1); tri(Cq,D,R1); tri(Cq,R1,R2); tri(B,Cq,R2); tri(D,A,R1);
      const g=new T.BufferGeometry(); const arr=new Float32Array(v); if(sw){ for(let i=0;i<arr.length;i+=9){ const t=[arr[i+3],arr[i+4],arr[i+5]]; arr[i+3]=arr[i+6]; arr[i+4]=arr[i+7]; arr[i+5]=arr[i+8]; arr[i+6]=t[0]; arr[i+7]=t[1]; arr[i+8]=t[2]; } } g.setAttribute('position',new T.BufferAttribute(arr,3)); const uv=new Float32Array(arr.length/3*2); for(let i=0;i<arr.length/3;i++){ uv[i*2]=(arr[i*3]+arr[i*3+2]*.7)/3; uv[i*2+1]=(arr[i*3+1]*1.4+Math.abs(arr[i*3+2])*.3)/3; } g.setAttribute('uv',new T.BufferAttribute(uv,2)); g.computeVertexNormals(); return g; };
    const hip=(x,y,z,w,d,h,mat,ry)=>{ const m=new T.Mesh(hipG(w,d,h),mat||MB.SL); m.position.set(x,y,z); if(ry) m.rotation.y=ry; return put(m); };
    // 아치 구멍 벽(압출) — 중심 x,z, 바닥 y, 폭 W·높이 H·두께 D, arches [[cx, 폭, 꼭대기 높이, 바닥 높이, pointed]] — 정면 +z(ry로 회전)
    const archWall=(x,y,z,W,H,D,arches,mat,ry,tm)=>{ const sh=new T.Shape(); sh.moveTo(-W/2,0); sh.lineTo(W/2,0); sh.lineTo(W/2,H); sh.lineTo(-W/2,H); sh.lineTo(-W/2,0);
      for(const [ax,aw,ah,ab,pt] of (arches||[])){ const r=aw/2, b=ab||0; const hp=new T.Path(); if(pt){ const sp=ah-aw*.75; hp.moveTo(ax-r,b); hp.lineTo(ax-r,sp); hp.quadraticCurveTo(ax-r,sp+aw*.5,ax,ah); hp.quadraticCurveTo(ax+r,sp+aw*.5,ax+r,sp); hp.lineTo(ax+r,b); hp.lineTo(ax-r,b); } else { const sp=ah-r; hp.moveTo(ax-r,b); hp.lineTo(ax-r,sp); hp.absarc(ax,sp,r,Math.PI,0,true); hp.lineTo(ax+r,b); hp.lineTo(ax-r,b); } sh.holes.push(hp); }
      const g=new T.ExtrudeGeometry(sh,{depth:D,bevelEnabled:false,curveSegments:10}); g.translate(0,0,-D/2); const uv=g.attributes.uv, pos=g.attributes.position, nrm=g.attributes.normal; tm=tm||2.4;
      for(let i=0;i<uv.count;i++){ const nx=Math.abs(nrm.getX(i)), nz=Math.abs(nrm.getZ(i)); const px=pos.getX(i), py=pos.getY(i), pz=pos.getZ(i); if(nz>.5) uv.setXY(i,px/tm,py/tm); else if(nx>.5) uv.setXY(i,pz/tm,py/tm); else uv.setXY(i,px/tm,pz/tm); }
      const m=new T.Mesh(g,mat); m.position.set(x,y,z); if(ry) m.rotation.y=ry; return put(m); };
    // 창 줄(인스턴스) — 면 위 창: list [x,y,z,ry,w,h] → 어두운 유리(살짝 들어감) + 밝은 창틀 + 창턱
    const winsB=(list,o)=>{ o=o||{}; const gl=[],fr=[],sl=[],ln=[]; const dp=o.dp||.12; list.forEach(([x,y,z,ry,w,h])=>{ const s=Math.sin(ry||0), c=Math.cos(ry||0); const off=(k)=>[x+s*k,z+c*k];
        const [gx,gz]=off(.02); gl.push([gx,y,gz,ry||0,w,h,.06]); const [fx,fz]=off(dp*.5); if(o.transom!==false) fr.push([fx,y+h*.62,fz,ry||0,w,.08,.06]); if(w>1.0) fr.push([fx,y,fz,ry||0,.07,h,.06]);
        if(o.sill!==false){ const [sx,sz]=off(dp+.06); sl.push([sx,y-.14,sz,ry||0,w+.3,.14,.22]); }
        if(o.lintel){ const [lx,lz]=off(dp+.04); ln.push([lx,y+h,lz,ry||0,w+.5,o.lintel,.16]); } });
      const b1=boxG(1,1,1); inst(b1,o.glass||MB.GL,gl,false,o.grp); inst(b1,o.frame||MB.FR,fr,false,o.grp); if(sl.length) inst(b1,o.sillMat||MB.STN,sl,false,o.grp); if(ln.length) inst(b1,o.lintelMat||MB.STN,ln,false,o.grp); };
    // 사람(작게) — 배경 생동감: [x,z,ry]
    const peopleB=(list,y)=>{ const it=list.map(([x,z,ry],i)=>[x,y||0,z,ry||0,.5,1.7,.35]); inst(boxG(1,1,1),K.M.people||K.col(0x6b6e74),it,true,K.life); };
    // ===== K7 B 추가: 면 UV · 박공지붕(벽 삼각 + 지붕 판 둘) · 쇠창살 =====
    const uvP=(g,tm)=>{ const uv=g.attributes.uv,pos=g.attributes.position,nrm=g.attributes.normal; for(let i=0;i<uv.count;i++){ const nx=Math.abs(nrm.getX(i)),ny=Math.abs(nrm.getY(i)),nz=Math.abs(nrm.getZ(i)); const px=pos.getX(i),py=pos.getY(i),pz=pos.getZ(i); if(ny>=nx&&ny>=nz) uv.setXY(i,px/tm,pz/tm); else if(nz>nx) uv.setXY(i,px/tm,py/tm); else uv.setXY(i,pz/tm,py/tm); } };
    const gableRoof=(x,y,z,L,S,h,wm,rm,ry,ov)=>{ ov=ov===undefined?.6:ov; const g=new T.Group(); const sh=new T.Shape(); sh.moveTo(-S/2,0); sh.lineTo(S/2,0); sh.lineTo(0,h); sh.lineTo(-S/2,0); const pg=new T.ExtrudeGeometry(sh,{depth:L,bevelEnabled:false}); pg.translate(0,0,-L/2); pg.rotateY(Math.PI/2); uvP(pg,2.4); g.add(new T.Mesh(pg,wm));
      const a=Math.atan2(h,S/2), sl=Math.hypot(S/2,h)+ov/Math.cos(a); for(const s of [-1,1]){ const sg=new T.BoxGeometry(L+2*ov,.18,sl); uvP(sg,3); const m=new T.Mesh(sg,rm); const ez=s*(S/2+ov), ey=-ov*Math.tan(a); m.position.set(0,(ey+h)/2+.1*Math.cos(a),ez/2+s*.1*Math.sin(a)); m.rotation.x=s*a; g.add(m); }
      g.position.set(x,y,z); g.rotation.y=ry||0; g.traverse(m=>{ if(m.isMesh){ m.castShadow=true; m.receiveShadow=true; } }); (K.cur||K.layer(0)).add(g); return g; };

    K.layer(0);
    { const L=K.life; L.children.forEach(o=>{ if(Math.hypot(o.position.x,o.position.z)<40) o.visible=false; }); }
    const TR=site7({flat:[-26,26,-30,34],R:2200,ramp:160,base:(x,z)=>{ const d=Math.hypot(x*.9,z*.8)-40; return -Math.min(9,Math.max(0,d)*.12); },hills:[[-700,-1000,420,420,110,1.2],[600,-1100,380,380,95,1.2],[-1200,200,360,360,80,1.2],[1000,300,300,300,70,1.2],[0,-1600,500,500,130,1.2]],
      groundC:(x,z,n)=>[.45+.03*n,.5+.04*n,.34+.02*n],forest:{R:1800,sp:13,minH:-20,clear:70,dens:.5,h:10,hv:6,ok:(x,z)=>!(z>0&&Math.abs(x)<z*1.1+20)}});
    const BRK=MB.BRK, GRB=K.col(0x8c8983,{roughness:.9}), SL=K.col(0x3b3f44,{roughness:.7}), DK=K.col(0x2a2d31,{roughness:.6});
    const NW=12, NL=28, WH=7, B0=.5, zf=NL/2;
    tbox(0,-.6,-1,NW+1.2,B0+.6,NL+6,MB.ASH,2.4); stairs7(0,zf+2.6,3.2,B0,3,0,MB.STN);
    K.b(0,B0,0,NW-1.4,WH-.3,NL-1.6,DK);
    const bays=5, bw=NL/bays;
    for(const s of [-1,1]){ const holes=[]; for(let i=0;i<bays;i++){ const zc=-NL/2+(i+.5)*bw; holes.push([zc,1.5,5.0,1.6,1]); } archWall(s*(NW/2-.3),B0,0,NL,WH,.6,holes,BRK,Math.PI/2,2.4); }
    tbox(0,B0,zf-.3,NW,WH,.6,BRK,2.4); tbox(0,B0,-zf+.3,NW,WH,.6,BRK,2.4);
    for(const y of [B0+.0,B0+WH-.4]) K.b(0,y,0,NW+.12,.3,NL+.1,GRB);
    { const bt=[], bc=[]; for(let i=0;i<=bays;i++){ const z=-NL/2+i*bw; for(const s of [-1,1]){ bt.push([s*(NW/2+.3),B0,z,0,.6,WH-1.0,.8]); bc.push([s*(NW/2+.25),B0+WH-1.0,z,0,.5,.6,.7]); } } inst(boxG(1,1,1),GRB,bt,true); inst(boxG(1,1,1),GRB,bc,false); }
    { const tg=[], gl=[]; for(let i=0;i<bays;i++){ const zc=-NL/2+(i+.5)*bw; for(const s of [-1,1]){ const g=new T.TorusGeometry(.86,.13,5,12,Math.PI); g.rotateY(Math.PI/2); g.translate(s*(NW/2+.02),B0+4.2,zc); tg.push(g); gl.push([s*(NW/2-.35),B0+1.5,zc,0,.1,3.3,1.5]); } } merge(tg,GRB,false); inst(boxG(1,1,1),MB.GL,gl,false); }
    // 아치 창 꼭대기(뾰족) 유리 메움
    gableRoof(0,B0+WH,0,NL+.4,NW,4.6,BRK,SL,Math.PI/2,.6);
    // 제대 쪽 작은 돌출부(추정)
    { const zc=-zf-2.2; tbox(0,B0,zc,7,WH-1.4,4.4,BRK,2.4); K.b(0,B0+WH-1.8,zc,7.12,.3,4.52,GRB); gableRoof(0,B0+WH-1.4,zc,4.8,7,2.8,BRK,SL,Math.PI/2,.4); }
    // 정면 종탑
    K.layer(1);
    { const ts=4.4, tz=zf+2.0, th=B0+15.5; tbox(0,B0,tz,ts,th-B0,ts,BRK,2.4);
      const qn=[]; for(const sx of [-1,1]) for(const sz of [-1,1]) qn.push([sx*(ts/2+.04),B0,tz+sz*(ts/2+.04),0,.55,th-B0-.2,.55]); inst(boxG(1,1,1),GRB,qn,true);
      for(const y of [B0+4.6,B0+WH+.2,th-1.6]) K.b(0,y,tz,ts+.3,.3,ts+.3,GRB); K.b(0,th-.2,tz,ts+.5,.45,ts+.5,GRB);
      archWall(0,B0,tz+ts/2+.05,ts-.6,4.4,.3,[[0,1.9,3.8,0,1]],GRB,0,2.4); K.b(0,B0,tz+ts/2+.08,1.85,3.3,.08,K.col(0x4a3324,{roughness:.8}));
      { const rw=new T.CylinderGeometry(.75,.75,.2,22); rw.rotateX(Math.PI/2); rw.translate(0,B0+6.3,tz+ts/2+.06); put(new T.Mesh(rw,MB.GL)); const rr=new T.TorusGeometry(.8,.13,6,22); rr.translate(0,B0+6.3,tz+ts/2+.1); put(new T.Mesh(rr,GRB),false); }
      winsB([[-3.9,B0+1.5,zf,0,1.0,3.0],[3.9,B0+1.5,zf,0,1.0,3.0]],{sill:true,sillMat:GRB,frame:GRB,transom:false});
      const tw=[]; for(const [ry,ox,oz] of [[0,0,1],[Math.PI/2,1,0],[-Math.PI/2,-1,0],[Math.PI,0,-1]]){ tw.push([ox*ts/2,th-3.9,tz+oz*ts/2,ry,1.1,2.1]); tw.push([ox*ts/2,B0+9.6,tz+oz*ts/2,ry,.7,1.6]); }
      winsB(tw,{sill:true,sillMat:GRB,frame:GRB,transom:false,glass:DK});
      { const ag=[]; for(const [ry,ox,oz] of [[0,0,1],[Math.PI/2,1,0],[-Math.PI/2,-1,0],[Math.PI,0,-1]]){ const g=new T.TorusGeometry(.6,.11,5,10,Math.PI); g.rotateY(ry); g.translate(ox*(ts/2+.02),th-1.8,tz+oz*(ts/2+.02)); ag.push(g); } merge(ag,GRB,false); }
      // 정면 박공 끝(탑 양옆) 작은 뾰족탑
      for(const s of [-1,1]){ const p=new T.ConeGeometry(.42,1.6,4); p.rotateY(Math.PI/4); p.translate(s*(NW/2+.3),B0+WH-.2,zf); put(new T.Mesh(p,GRB)); }
      const sp=new T.ConeGeometry(ts*.58,10,8); sp.rotateY(Math.PI/8); sp.translate(0,th+.25+5,tz); put(new T.Mesh(sp,SL));
      for(const sx of [-1,1]) for(const sz of [-1,1]){ const p=new T.ConeGeometry(.34,1.9,4); p.rotateY(Math.PI/4); p.translate(sx*(ts/2-.05),th+.25+.95,tz+sz*(ts/2-.05)); put(new T.Mesh(p,GRB)); }
      const ty=th+.25+10; K.b(0,ty-.2,tz,.13,1.7,.13,MB.IRON); K.b(0,ty+.9,tz,.8,.13,.13,MB.IRON); }
    { const prev=K.cur; K.cur=K.life;
      flat7(0,27,18,10,.035,MB.PAV,3); flat7(0,44,4,24,.03,MB.PAV,3); flat7(-17,0,12,56,.03,MB.GRS,4); flat7(17,0,12,56,.03,MB.GRS,4);
      // 성 라우렌시오 유물관(위치·크기 추정): 성당 서쪽 낮은 벽돌 건물
      { const px=-28, pz=-6; tbox(px,0,pz,9,4.2,14,BRK,2.4); hip(px,4.2,pz,10,15,2.2,SL); winsB([[px+4.5,1.0,pz-3,Math.PI/2,1.2,1.8],[px+4.5,1.0,pz+3,Math.PI/2,1.2,1.8]],{sill:true}); }
      // 사제관(추정): 동쪽 단층
      { const px=26, pz=-10; tbox(px,0,pz,8,3.6,12,K.col(0xe6e0d2,{roughness:.9}),3); hip(px,3.6,pz,9,13,2.0,SL); }
      // 느티나무 줄(성당 둘레)
      const big=[]; for(const s of [-1,1]) for(let i=0;i<4;i++) big.push([s*(17.5+i%2),0,-16+i*8,11+((i*7+(s>0?3:0))%3),0,undefined,1.0]);
      big.push([-14,0,-26,12,0,undefined,1.1],[13,0,-27,11,0,undefined,1.05]);
      E.forest(big,{trunks:true,cast:true,grp:K.life});
      const tr=[]; let s=61; const rr=()=>{ s=(s*16807)%2147483647; return s/2147483647; };
      for(let i=0;i<200;i++){ const a=rr()*6.283, d=40+rr()*80, x=Math.cos(a)*d, z=Math.sin(a)*d; if(z>-10&&Math.abs(x)<z*1.1+30) continue; tr.push([x,TR.h(x,z),z,9+rr()*7,x<0?1:(rr()<.5?0:1)]); }
      E.forest(tr,{trunks:true,cast:false,grp:K.life});
      const vl=[]; let s2=23; const r2=()=>{ s2=(s2*16807)%2147483647; return s2/2147483647; };
      for(let i=0;i<50;i++){ const a=r2()*6.283, d=130+r2()*260, x=Math.cos(a)*d, z=Math.sin(a)*d; vl.push([x,z,8+r2()*7,7+r2()*5,3+r2()*3,[0xc9c4b8,0xb7b2a8,0x9fa6ab,0xc4b49c][i%4]]); }
      blocks7(vl,-9);
      K.cur=prev; }
    tidy7(1); K.cur=null; }},
 hirotsu:{dims:"1925 건축물대장 사용 승인(영문 해설에는 1935 완공으로 적힌 곳도 있음) · 포목점 주인이자 군산부 협의회 의원 히로쓰 게이사부로의 집 · 2층 목조 본채 + 비스듬히 붙은 단층 객실(ㄱ자) · 두 채 사이 석등과 나무의 일본식 정원 · 기와 박공지붕·합각지붕, 2층 앞 부섭지붕 · 비늘판벽과 회벽 · 연면적 381.66 ㎡ · 2005 국가등록문화유산",desc:"군산 신흥동의 부자 동네 골목, 높은 담 안에 남은 일본식 2층 목조 집이 히로쓰 가옥이에요. 군산에서 포목점을 하던 히로쓰 게이사부로가 살던 집으로, 건축물대장에는 1925년에 사용 승인을 받은 것으로 적혀 있어요. 오른쪽의 2층 본채와 왼쪽의 단층 객실이 비스듬히 이어져 ㄱ자를 이루고, 두 채 사이에 큼직한 석등과 나무로 꾸민 일본식 정원이 있어요. 지붕은 기와를 얹은 박공지붕과 합각지붕이고, 벽은 나무 비늘판과 회벽으로 마감했어요. 일본식 집에 서양식 응접실과 한국식 온돌이 섞여 있고, 영화 '타짜' 등의 촬영지로도 알려져 있어요.",feats:["2층 목조 본채와 비스듬히 붙은 단층 객실(ㄱ자)","두 채 사이 석등과 나무의 일본식 정원","기와 합각지붕과 2층 앞 부섭지붕","나무 비늘판벽과 회벽","현관의 박공지붕과 함석 차양"],see:["골목 대문 안으로 보이는 2층 본채","정원 석등 너머의 객실 툇마루","2층 합각지붕과 아래 부섭지붕의 겹친 처마"],plan:{"w":40,"d":34,"walls":[[1,-6,13,10],[-12,-4,10,7],[3,4,4,3]],"notes":[[7,-1,"본채(2층)"],[-7,-1,"객실(단층)"],[-3,6,"정원·석등"]],"grid":3},sec:{"h":9,"d":14,"steps":1},eye:{"az":1.45,"el":0.12,"dist":1.3,"cy":4},thumb:{"c":[-1,-1],"y":3.5,"r":22,"az":1.3,"el":0.22},build(K){
// 출처: 디지털 인문학 교육 위키 「군산 신흥동 일본식가옥(히로쓰가옥)」(1925 사용 승인, 건축주 히로쓰 게이사브로 — 군산부 협의회 의원·포목점, 2층 본채 + 비스듬히 붙은 단층 객실 ㄱ자, 뒷마당 부속채·우물·화장실, 기와, 본채 박공·합각지붕, 현관 박공·모임지붕 + 함석 차양, 심벽에 목재 비늘판벽·회벽, 두 건물 사이 일본식 정원·큰 석등, 2005.6.18 국가등록문화재 제183호); 한국학중앙연구원 문화유산 위키 「군산 신흥동 일본식 가옥」(1동 2층, 연면적 381.66 ㎡, 오른쪽 본채·왼쪽 부속채 비스듬히 연결, 중복도, 서양식 응접실·온돌 결합, 영문 해설 1935 완공); 위키트리 「서해안 항구도시 골목에 '일본식 가옥'?」(ㄱ자 배치, 2층 대형 목조 주택, 2층 합각지붕·전면 부섭지붕, 높은 담, 영화 '타짜' 촬영지)
// 추정: 본채 13 × 10 m·처마 높이, 객실 10 × 7 m·비스듬한 각도(약 20°), 지붕 기울기·처마 깊이, 벽 색(1층 짙은 비늘판·2층 회벽), 창 개수·배치, 현관 위치(본채 앞 왼쪽), 담 높이·재료, 대문 위치, 정원 나무·석등 크기, 부속채 크기, 주변 집 배치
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
      if(dt>0){ for(const s of [-1,1]){ const a=s*R/2; K.surf((u,v)=>{ const b=-dt*DD/2+dt*DD*u; const yt=yf(a-s*.02,b), yb=y0-thk; return P(a-s*.05,b,yb+(yt-yb)*v); },12,1,o.gmat||um); } }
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
      const tmat=(t,hex,o)=>{ const m=new TT.MeshStandardMaterial(Object.assign({color:t?0xffffff:hex,map:t||null,roughness:.95},o||{})); m.color.convertSRGBToLinear(); if(t&&o&&o.tint) m.color.setHex(o.tint).convertSRGBToLinear(); return m; };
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
    // ===== K7 한옥·도시 키트(이 build 안에서만): 재료 · 전각(hall7) · 담(wall7) · 지형(site7) · 도시 블록(blocks7) · 마을 인스턴스(village7) =====
    const C7={WD:K.col(0x7a5f47,{roughness:.88}),WDL:K.col(0x9c7d5c,{roughness:.88}),WDD:K.col(0x55432f,{roughness:.9}),WH:K.col(0xece5d4,{roughness:.97}),PAPER:K.col(0xf1ead8,{roughness:.95}),RED:K.col(0x8a3a2a,{roughness:.82}),GRN:K.col(0x2e6a5c,{roughness:.8}),BLU:K.col(0x2d5470,{roughness:.8}),YEL:K.col(0xc9a24a,{roughness:.8}),GW:K.M.giwa,RU:K.col(0x5c4b3c),RUD:K.col(0x356a60,{roughness:.85}),DR:K.col(0x2d2b28),ST:K.col(0xaaa395,{roughness:.95}),ST2:K.col(0x8c8679,{roughness:.95}),GRAN:K.col(0xc7c2b6,{roughness:.9}),MUD:K.col(0xb99f7a,{roughness:1}),TH:K.col(0xbfa36c,{roughness:1}),BRK:K.col(0x8e4a35,{roughness:.9}),CONC:K.col(0xb9b5ad,{roughness:.9}),BAS:K.col(0x4a4642,{roughness:.95}),ASP:K.col(0x55575a,{roughness:.95}),GRS:K.col(0x6f8a4e,{roughness:1})};
    const STW=E.tmat(E.wallTex('k7_wall','#6a5d4c',['#9b8f7c','#a99c86','#8b7f6c','#b3a58e','#7f7563','#c0b39a'],56,46,110),0xa59a86,{tint:0xdcd2c0});
    const ASH=E.tmat(E.wallTex('k7_ash','#8e8a82',['#c9c4b8','#bdb8ac','#d3cec2','#b4afa3'],120,160,260),0xc7c2b6,{tint:0xe6e1d6}); // 다듬은 화강석(장대석)
    const BASW=E.tmat(E.wallTex('k7_bas','#2c2a28',['#4a4642','#555049','#3f3b37','#5d5851'],50,40,90),0x4a4642,{tint:0xbdb7ad}); // 제주 현무암 돌담
    const MAS=E.tmat(E.masTex(),0xd2c6a6,{tint:0xd9cdb2});
    const tm7=(key,draw,base)=>{ const t=E.tex(key,256,draw); const m=new T.MeshStandardMaterial({map:t,roughness:.9}); if(!t) m.color.setHex(base).convertSRGBToLinear(); return m; };
    C7.DOOR=tm7('h18_door',(g,N)=>{ g.fillStyle='#e9e1cc'; g.fillRect(0,0,N,N); g.fillStyle='#5f4b37'; const lw=N/4; for(let l=0;l<4;l++){ const x0=l*lw; g.fillRect(x0,0,7,N); g.fillRect(x0+lw-7,0,7,N); for(let x=x0+14;x<x0+lw-10;x+=9) g.fillRect(x,0,2.6,N); for(const y0 of [10,N*.47,N-34]) for(let k=0;k<3;k++) g.fillRect(x0,y0+k*8,lw,2.6); g.fillRect(x0,0,lw,7); g.fillRect(x0,N-7,lw,7); } },0xcbbfa4);
    C7.PAN=tm7('h18_pan',(g,N)=>{ g.fillStyle='#6d5640'; g.fillRect(0,0,N,N); for(let x=0;x<N;x+=N/7){ g.fillStyle='rgba(0,0,0,.25)'; g.fillRect(x,0,2,N); } g.fillStyle='#3e3126'; g.fillRect(N/2-2,0,4,N); for(const y of [N*.18,N*.8]) g.fillRect(0,y,N,9); g.fillStyle='#b8a27a'; g.beginPath(); g.arc(N/2-14,N/2,5,0,7); g.arc(N/2+14,N/2,5,0,7); g.fill(); },0x6d5640);
    C7.DANT=tm7('h18_dan',(g,N)=>{ g.fillStyle='#4f8a74'; g.fillRect(0,0,N,N); g.fillStyle='#2f5f86'; g.fillRect(0,0,N,N*.16); g.fillRect(0,N*.84,N,N*.16); for(const x0 of [0,N*.62]){ const cs=['#b8432e','#f1ead7','#2f5f86','#f1ead7','#b8432e','#e0b54c']; cs.forEach((c,i)=>{ g.fillStyle=c; g.fillRect(x0+i*N*.05,N*.16,N*.035,N*.68); }); g.fillStyle='#e9c25a'; g.beginPath(); g.arc(x0+N*.33,N/2,N*.13,0,7); g.fill(); g.fillStyle='#b8432e'; g.beginPath(); g.arc(x0+N*.33,N/2,N*.06,0,7); g.fill(); } },0x4f8a74);
    // 렌더러가 build 뒤에 K.life에 더하는 기본 소품(벤치·볼라드·일반 나무, keep=0이면 사람까지) 숨김 — build 맨 끝에서 부를 것
    const tidy7=keep=>{ const L=K.life, add0=L.add; L.add=function(...a){ a.forEach(o=>{ if(keep&&o.isMesh&&!o.isInstancedMesh&&o.material===K.M.people) return; o.visible=false; }); return add0.apply(this,a); }; };
    const lay7=i=>{ K.layer(i); };
    // 질감 바닥판(UV를 크기에 맞춤) — y는 윗면
    const flat7=(x,z,w,d,y,mat,tm,ry)=>{ const g=new T.PlaneGeometry(w,d); g.rotateX(-Math.PI/2); const uv=g.attributes.uv; for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*w/(tm||4),uv.getY(i)*d/(tm||4)); const m=new T.Mesh(g,mat); m.position.set(x,y,z); if(ry) m.rotation.y=ry; m.receiveShadow=true; (K.cur||K.layer(0)).add(m); return m; };
    // 전각 한 채 — o: x,z,ry,layer,bays[],dbays[],y0(기단 높이),bm(기단 여유),H(기둥),roof('p' 팔작·'m' 맞배·'u' 우진각),rh,ov(처마),dan(단청),dapo,fill(side,i)→'door'|'win'|'wall'|'open'|'board',lift(누마루 높이),sqLow(아래 돌기둥),inner,up{…윗층},parent,yb
    const hall7=(o)=>{ const g=new T.Group(); g.position.set(o.x||0,0,o.z||0); g.rotation.y=o.ry||0; (o.parent||K.layer(o.layer===undefined?1:o.layer)).add(g); const prev=K.cur; K.cur=g;
      const bays=o.bays||[3,3,3], db=o.dbays||[2.4,2.4]; const L=bays.reduce((a,b)=>a+b,0), D=db.reduce((a,b)=>a+b,0);
      const xs=[-L/2]; bays.forEach(b=>xs.push(xs[xs.length-1]+b)); const zs=[-D/2]; db.forEach(b=>zs.push(zs[zs.length-1]+b));
      const y0=o.y0===undefined?.6:o.y0, H=o.H||3, bm=o.bm===undefined?1.1:o.bm, dan=!!o.dan, r=o.cr||.17;
      const COL=o.colMat||(dan?C7.RED:C7.WD), BEAM=o.beamMat||(dan?C7.GRN:C7.WDD);
      let yb=o.yb!==undefined?o.yb:y0;
      if(o.yb===undefined&&!o.noBase&&y0>0){ tbox(0,-.5,0,L+2*bm,y0+.5-.08,D+2*bm,o.baseMat||STW,2.4); K.b(0,y0-.08,0,L+2*bm+.06,.08,D+2*bm+.06,o.capMat||C7.ST2); }
      const cols=[]; for(let i=0;i<xs.length;i++) for(let j=0;j<zs.length;j++){ const edge=i===0||j===0||i===xs.length-1||j===zs.length-1; if(edge||o.inner) cols.push([xs[i],zs[j],edge]); }
      if(o.yb===undefined&&o.chos!==false) inst(cylG(r*1.65,.22,8,r*1.45),C7.ST,cols.map(c=>[c[0],yb,c[1]]));
      const c0=o.yb===undefined?.22:0;
      if(o.lift){ const lc=cols.map(c=>[c[0],yb+c0,c[1]]); if(o.sqLowEdge){ const ed=[],inn=[]; cols.forEach((c,i)=>(c[2]?ed:inn).push(lc[i])); inst(boxG(r*2.8,o.lift-c0,r*2.8),o.lowMat||C7.GRAN,ed); inst(cylG(r*1.45,o.lift-c0,14,r*1.45),o.lowMat||C7.GRAN,inn); } else if(o.sqLow) inst(o.lowRound?cylG(r*1.3,o.lift-c0,12,r*1.2):boxG(r*2.8,o.lift-c0,r*2.8),o.lowMat||C7.GRAN,lc); else inst(cylG(r*1.05,o.lift-c0,10,r),COL,lc);
        K.b(0,yb+o.lift,0,L+.5,.28,D+.5,C7.WDD);
        if(o.rail!==false){ const rl=[], rp=[]; const ry0=yb+o.lift+.28; for(const [sd,arr,cst,rot] of [['f',xs,D/2+.22,0],['b',xs,-D/2-.22,0],['l',zs,-L/2-.22,1],['r',zs,L/2+.22,1]]){ const len=(rot?D:L)+.44; rl.push(rot?[cst,ry0+.62,0,0,.1,.08,len]:[0,ry0+.62,cst,0,len,.08,.1]); rl.push(rot?[cst,ry0+.08,0,0,.08,.06,len]:[0,ry0+.08,cst,0,len,.06,.08]); const n=Math.round(len/.55); for(let k=0;k<=n;k++){ const t=-len/2+len*k/n; rp.push(rot?[cst,ry0,t,0,.06,.62,.06]:[t,ry0,cst,0,.06,.62,.06]); } } inst(boxG(1,1,1),o.railMat||(dan?C7.RED:C7.WDD),rl); inst(boxG(1,1,1),o.railMat||(dan?C7.RED:C7.WDD),rp); }
        yb=yb+o.lift+.28; }
      const cu=cols.filter(c=>!o.lift||c[2]||o.innerUp).map(c=>[c[0],yb+(o.lift?0:c0),c[1]]); const Hc=H-(o.lift?0:c0);
      if(o.sqUp) inst(boxG(r*2.2,Hc,r*2.2),COL,cu); else inst(cylG(r,Hc,10,r*.9),COL,cu);
      // 벽·창호(인스턴스 상자: [x,y,z,ry,sx,sy,sz])
      const fill=o.fill||((sd)=>(sd==='f'||sd==='b')?'door':'wall'); const pP=[],pF=[],pW=[],pB=[],pM=[],pD=[],pPn=[]; const yw=yb+(o.lift?0:c0), hw=Hc-.36;
      for(const [sd,arr,cst,rot] of [['f',xs,zs[zs.length-1],0],['b',xs,zs[0],0],['l',zs,xs[0],1],['r',zs,xs[xs.length-1],1]]){ for(let i=0;i<arr.length-1;i++){ const a0=arr[i]+r*.8, a1=arr[i+1]-r*.8, w=a1-a0, am=(a0+a1)/2; const t=fill(sd,i,arr.length-1); if(t==='open'||w<=.1) continue;
          const B=(a,y,ww,h,th)=>rot?[cst,y,a,0,th,h,ww]:[a,y,cst,0,ww,h,th];
          if(t==='door'){ pM.push(B(am,yw,w,.42,.16)); pD.push(B(am,yw+.42,w,hw-.42,.09)); }
          else if(t==='win'){ pW.push(B(am,yw,w,1.0,.16)); pP.push(B(am,yw+1.0,w,Math.max(.3,hw-1.5),.09)); pW.push(B(am,yw+1.0+Math.max(.3,hw-1.5),w,Math.max(.05,hw-1.0-Math.max(.3,hw-1.5)),.16)); pF.push(B(am,yw+1.0,.07,Math.max(.3,hw-1.5),.14)); }
          else if(t==='board'){ pB.push(B(am,yw,w,hw,.12)); } else if(t==='pan'){ pPn.push(B(am,yw,w,hw,.12)); }
          else { pW.push(B(am,yw,w,hw,.16)); pF.push(B(am,yw+hw*.48,w,.12,.18)); } } }
      const bx1=boxG(1,1,1); inst(bx1,C7.PAPER,pP); inst(bx1,C7.WD,pF); inst(bx1,o.wallMat||C7.WH,pW); inst(bx1,C7.WDD,pB); inst(bx1,C7.WDD,pM); inst(bx1,C7.DOOR,pD); inst(bx1,C7.PAN,pPn);
      // 창방·평방·공포
      const yt=yb+H; const bm2=[]; for(const [len,cst,rot] of [[L+.3,D/2,0],[L+.3,-D/2,0],[D+.3,-L/2,1],[D+.3,L/2,1]]) bm2.push(rot?[cst,yt-.34,0,0,.26,.34,len]:[0,yt-.34,cst,0,len,.34,.26]); inst(bx1,dan&&!o.beamMat?C7.DANT:BEAM,bm2);
      let ytop=yt; if(o.dapo||o.ik){ const bh=o.dapo?.62:.32; const pb=[]; for(const [len,cst,rot] of [[L+.5,D/2,0],[L+.5,-D/2,0],[D+.5,-L/2,1],[D+.5,L/2,1]]) pb.push(rot?[cst,yt,0,0,.36,.16,len]:[0,yt,cst,0,len,.16,.36]); inst(bx1,dan?C7.GRN:C7.WD,pb);
        const br=[]; const step=o.dapo?1.0:0; const pts=[]; if(o.dapo){ for(const [arr,cst,rot] of [[xs,D/2,0],[xs,-D/2,0],[zs,-L/2,1],[zs,L/2,1]]){ const a0=arr[0], a1=arr[arr.length-1]; const n=Math.round((a1-a0)/step); for(let k=0;k<=n;k++){ const a=a0+(a1-a0)*k/n; pts.push(rot?[cst,a,1]:[a,cst,0]); } } } else cols.filter(c=>c[2]).forEach(c=>pts.push([c[0],c[1],0]));
        pts.forEach(p=>{ br.push([p[0],yt+.16,p[1],p[2]?Math.PI/2:0,.34,bh-.16,.7]); }); inst(bx1,dan?C7.YEL:C7.WDL,br); ytop=yt+bh; }
      // 지붕
      const ov=o.ov||1.7, dt=o.dt!==undefined?o.dt:({p:.42,m:1,u:0})[o.roof||'p']; const RE=L+2*ov, RD=D+2*ov; const rh=o.rh||Math.min(RE,RD)*.36;
      let yf=null; if(o.roof!=='none') yf=roofHF(0,ytop-.25,0,RE,RD,rh,{dt,sori:o.sori===undefined?.5:o.sori,mat:o.roofMat||C7.GW,under:o.under||(dan?C7.RUD:C7.RU),thk:.32,gmat:dan?C7.GRN:C7.WD,swap:RD>RE,rmat:C7.DR,rh:.42,rw:.7,ridge:o.up?false:o.ridge});
      if(o.roof!=='none'&&dt<.99&&o.hips!==false&&!o.up&&yf){ const EE=RD>RE?RD:RE, DD=RD>RE?RE:RD, R=Math.max(0,EE-DD*(1-dt)); for(const s1 of [-1,1]) for(const s2 of [-1,1]){ const a0=s1*R/2, b0=dt>0?s2*dt*DD/2:0, a1=s1*EE/2, b1=s2*DD/2; if(RD>RE) hipLine((p,q)=>yf(q,p),0,0,b0,a0,b1,a1,12,C7.DR,.3); else hipLine(yf,0,0,a0,b0,a1,b1,12,C7.DR,.3); } }
      const out={g,ytop,yt,L,D,xs,zs,yb,rh,ye:ytop-.25};
      if(o.up){ const ub=o.up.yb!==undefined?o.up.yb:(ytop-.25+rh+.12); const u=Object.assign({},o.up,{x:0,z:0,ry:0,parent:g,yb:ub,dan:o.up.dan===undefined?dan:o.up.dan}); out.upper=hall7(u);
        // 중층: 아래 지붕과 위층 바닥 사이 판벽(치마) + 바닥판
        K.cur=g; const UL=u.bays.reduce((a,b)=>a+b,0), UD=u.dbays.reduce((a,b)=>a+b,0), y0s=ytop-.6, hs=ub-y0s; const sk=[]; for(const [len,cst,rot] of [[UL+.3,UD/2,0],[UL+.3,-UD/2,0],[UD+.3,-UL/2,1],[UD+.3,UL/2,1]]) sk.push(rot?[cst,y0s,0,0,.24,hs,len]:[0,y0s,cst,0,len,hs,.24]); inst(boxG(1,1,1),dan?C7.RED:C7.WDD,sk); K.b(0,ub-.14,0,UL+.2,.14,UD+.2,C7.WDD); K.cur=prev; }
      K.cur=prev; return out; };
    // 담: 흙/돌 담 + 기와 지붕 — x0,z0 → x1,z1, 높이 h, 재료 mat
    const wall7=(x0,z0,x1,z1,h,o)=>{ o=o||{}; const L=Math.hypot(x1-x0,z1-z0), a=Math.atan2(x1-x0,z1-z0), xm=(x0+x1)/2, zm=(z0+z1)/2, y0=o.y===undefined?-.2:o.y, th=o.th||.6; tbox(xm,y0,zm,th,h,L,o.mat||STW,2.2,a); if(o.cap!==false){ K.b(xm,y0+h,zm,th+.35,.14,L+.3,C7.RU,a); const r=new T.Mesh(boxG(th-.1,.22,L+.2),C7.GW); r.position.set(xm,y0+h+.14,zm); r.rotation.y=a; put(r); K.b(xm,y0+h+.36,zm,.24,.1,L+.2,C7.DR,a); } };
    // 담 둘레(사각) — 앞쪽 가운데 문 폭 gw 비움
    const court7=(cx,cz,w,d,h,gw,o)=>{ o=o||{}; const x0=cx-w/2,x1=cx+w/2,z0=cz-d/2,z1=cz+d/2; wall7(x0,z0,x1,z0,h,o); wall7(x0,z0,x0,z1,h,o); wall7(x1,z0,x1,z1,h,o); if(gw){ wall7(x0,z1,cx-gw/2,z1,h,o); wall7(cx+gw/2,z1,x1,z1,h,o); } else wall7(x0,z1,x1,z1,h,o); };
    // 계단(병합) — 중심 x,z, 폭 w, 앞으로 내려감(+z), 높이 hgt, 단 n, ry
    const stairs7=(x,z,w,hgt,n,ry,mat)=>{ const gs=[]; const rise=hgt/n, run=.32; for(let k=0;k<n;k++) gs.push(bx(0,0,(k+.5)*run,w,hgt-k*rise,run)); const m=merge(gs,mat||C7.ST); m.position.set(x,0,z); if(ry) m.rotation.y=ry; return m; };
    // 지형: flat=[x0,x1,z0,z1] 평탄(대지), hills=E.peaks 목록, water(x,z)→true면 물(높이 waterY), cf 색 함수(선택)
    const site7=(o)=>{ E.own(); const fl=o.flat||[-60,60,-60,60], ramp=o.ramp||90, Rr=o.R||2600;
      const dO=(x,z)=>{ const dx=Math.max(fl[0]-x,0,x-fl[1]), dz=Math.max(fl[2]-z,0,z-fl[3]); return Math.hypot(dx,dz); };
      const hf=(x,z)=>{ if(o.water&&o.water(x,z)) return (o.waterY||-.6)-1.4; const d=dO(x,z); const b=o.base?o.base(x,z):0; if(d<=0) return b-.06; let h=b+E.peaks(x,z,o.hills||[])*E.ss((d-(o.hold||10))/ramp)+(E.fbm(x*.03,z*.03,3)-.5)*(o.rough===undefined?2.2:o.rough)*E.ss(d/40); if(o.water&&o.water(x,z)) h=Math.min(h,(o.waterY||-.6)-1.4); else if(o.water) h=Math.max(h,b-.06); return h; };
      const cf=o.cf||((x,z,h,ny)=>{ const d=dO(x,z); if(d<o.near||(d<12&&!o.near)){ const n=E.fbm(x*.1,z*.1,2); return o.groundC?o.groundC(x,z,n):[.55+.05*n,.52+.04*n,.42]; } if(o.water&&o.water(x,z)) return [.46,.47,.42]; return E.mcol(x,z,h,ny,{far:o.far||600,farW:o.farW||1100,cliff:o.cliff||0}); });
      const axx=(A,ex)=>{ if(!ex) return A; const L=A.concat(ex).sort((a,b)=>a-b); return L.filter((v,i)=>i===0||v-L[i-1]>.05); }; const TR=E.terrain(0,0,0,0,axx(E.axis(Rr,o.n||150,4.2),o.xs),axx(E.axis(Rr,o.n||150,4.2),o.zs),hf,cf);
      if(o.waterY!==undefined){ const wm=new T.Mesh(new T.PlaneGeometry(Rr*2.2,Rr*2.2),E.WATER); wm.rotation.x=-Math.PI/2; wm.position.y=o.waterY; wm.receiveShadow=true; K.life.add(wm); }
      if(o.forest!==false){ const fo=o.forest||{}; E.forest(E.scatter(-(fo.R||1300),fo.R||1300,-(fo.R||1300),fo.R||1300,fo.sp||10,TR.h,(x,z,h)=>{ if(dO(x,z)<(fo.clear||30)) return false; if(o.water&&o.water(x,z)) return false; if(fo.ok&&!fo.ok(x,z,h)) return false; return h>(fo.minH===undefined?1.5:fo.minH)&&E.r()<(fo.dens||.85); },(x,z,h)=>(fo.h||9)+E.vn(x*.05,z*.05)*(fo.hv||7),(x,z,h)=>fo.kind!==undefined?fo.kind:(E.vn(x*.03+3,z*.03)<.5?1:0)),{trunks:false}); }
      return TR; };
    // 도시 블록(멀리·낮게): [x,z,w,d,h,hex] — 꼭짓점 색 한 메시
    const blocks7=(list,y0)=>{ if(!list.length) return; y0=y0||0; const n=list.length*30, P=new Float32Array(n*3), N=new Float32Array(n*3), Cc=new Float32Array(n*3); let o=0; const c=new T.Color();
      const quad=(a,b,cc,d,nx,ny,nz,k)=>{ for(const q of [a,b,cc,a,cc,d]){ P[o*3]=q[0]; P[o*3+1]=q[1]+y0; P[o*3+2]=q[2]; N[o*3]=nx; N[o*3+1]=ny; N[o*3+2]=nz; Cc[o*3]=c.r*k; Cc[o*3+1]=c.g*k; Cc[o*3+2]=c.b*k; o++; } };
      for(const [x,z,w,d,h,hex] of list){ c.set(hex).convertSRGBToLinear(); const X0=x-w/2,X1=x+w/2,Z0=z-d/2,Z1=z+d/2; quad([X0,h,Z1],[X1,h,Z1],[X1,h,Z0],[X0,h,Z0],0,1,0,1.06); quad([X0,0,Z1],[X1,0,Z1],[X1,h,Z1],[X0,h,Z1],0,0,1,.95); quad([X1,0,Z0],[X0,0,Z0],[X0,h,Z0],[X1,h,Z0],0,0,-1,.9); quad([X1,0,Z1],[X1,0,Z0],[X1,h,Z0],[X1,h,Z1],1,0,0,.86); quad([X0,0,Z0],[X0,0,Z1],[X0,h,Z1],[X0,h,Z0],-1,0,0,.86); }
      const g=new T.BufferGeometry(); g.setAttribute('position',new T.BufferAttribute(P,3)); g.setAttribute('normal',new T.BufferAttribute(N,3)); g.setAttribute('color',new T.BufferAttribute(Cc,3)); const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.9})); m.receiveShadow=true; m.castShadow=false; K.life.add(m); return m; };
    // 육축(돌 기단 문) — 폭 W·깊이 D·높이 H, 홍예 목록 [[x중심, 폭, 높이(꼭대기)]] — 정면 +z, 질감 UV를 tm m 단위로
    const yukchuk7=(x0,z0,W,D,H,arches,o)=>{ o=o||{}; const sh=new T.Shape(); sh.moveTo(-W/2,0); sh.lineTo(W/2,0); sh.lineTo(W/2,H); sh.lineTo(-W/2,H); sh.lineTo(-W/2,0);
      for(const [ax,aw,ah] of arches){ const r=aw/2, sp=ah-r; const hp=new T.Path(); hp.moveTo(ax-r,0); hp.lineTo(ax-r,sp); hp.absarc(ax,sp,r,Math.PI,0,true); hp.lineTo(ax+r,0); hp.lineTo(ax-r,0); sh.holes.push(hp); }
      const g=new T.ExtrudeGeometry(sh,{depth:D,bevelEnabled:false,curveSegments:16}); g.translate(0,0,-D/2); const uv=g.attributes.uv, pos=g.attributes.position, nrm=g.attributes.normal; const tm=o.tm||2.4;
      for(let i=0;i<uv.count;i++){ const nx=Math.abs(nrm.getX(i)), nz=Math.abs(nrm.getZ(i)); const px=pos.getX(i), py=pos.getY(i), pz=pos.getZ(i); if(nz>.5) uv.setXY(i,px/tm,py/tm); else if(nx>.5) uv.setXY(i,pz/tm,py/tm); else uv.setXY(i,px/tm,pz/tm); }
      const m=new T.Mesh(g,o.mat||ASH); m.position.set(x0,o.y||0,z0); if(o.ry) m.rotation.y=o.ry; put(m);
      // 여장(위 가장자리 낮은 담)
      if(o.parapet!==false){ const it=[]; const yy=(o.y||0)+H; for(const [cx,cz,w,d] of [[0,D/2-.3,W,.6],[0,-D/2+.3,W,.6],[W/2-.3,0,.6,D],[-W/2+.3,0,.6,D]]) it.push([x0+cx,yy,z0+cz,0,w,.9,d]); inst(boxG(1,1,1),C7.ST2,it); }
      return m; };
    // 도시 건물(창 무늬 질감) — K.life에 놓음: [x,z,w,d,h,hex,ry]
    const WINT=E.tex('k7_win',512,(g,N,rr)=>{ g.fillStyle='#e9e6df'; g.fillRect(0,0,N,N); for(let r=0;r<4;r++){ g.fillStyle='rgba(0,0,0,.05)'; g.fillRect(0,r*N/4+N/4-10,N,10); for(let c=0;c<6;c++){ const x=c*N/6+10, y=r*N/4+18; g.fillStyle=rr()<.2?'#a9b6bd':'#56626a'; g.fillRect(x,y,N/6-20,N/4-44); g.fillStyle='rgba(255,255,255,.18)'; g.fillRect(x,y,N/6-20,5); } } });
    const WM7={}; const winMat=hex=>WM7[hex]||(WM7[hex]=E.tmat(WINT,hex,{tint:hex,roughness:.85}));
    const bldg7=(list)=>{ const prev=K.cur; K.cur=K.life; for(const [x,z,w,d,h,hex,ry] of list){ tbox(x,0,z,w,h,d,winMat(hex),12,ry); K.b(x,h,z,w+.2,.5,d+.2,K.col(0x8a8780,{roughness:.9}),ry); } K.cur=prev; };
    // 도시 격자 블록 생성: 영역 밖 링(r0~r1)에 블록 — 높이 함수 hfn(x,z)
    const city7=(r0,r1,cell,hfn,ok,pal)=>{ const L=[]; let sd=19; const rr=()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; }; pal=pal||[0xb8b2a6,0xa9a49b,0xc9c2b4,0x9a958d,0xd6cfc2,0x8f9aa3,0xbfb6a4];
      for(let x=-r1;x<=r1;x+=cell) for(let z=-r1;z<=r1;z+=cell){ const d=Math.max(Math.abs(x),Math.abs(z)); if(d<r0) continue; if(ok&&!ok(x,z)) continue; const nb=1+Math.floor(rr()*3); for(let k=0;k<nb;k++){ const w=cell*(.3+rr()*.35), dd=cell*(.3+rr()*.35); const bx0=x+(rr()-.5)*(cell-w)*.8, bz0=z+(rr()-.5)*(cell-dd)*.8; L.push([bx0,bz0,w,dd,Math.max(3,hfn(bx0,bz0)*(.55+rr()*.9)),pal[Math.floor(rr()*pal.length)]]); } }
      return blocks7(L); };
    // 마을 인스턴스: 기와집·초가 단위 지붕 형상(hahoe 방식) — list [{x,z,a,w,d,k:'tile'|'th'|'thj',y,wh,rh,wall}]
    const surfG7=(fn,nu,nv)=>{ const pos=[],idx=[]; for(let j=0;j<=nv;j++) for(let i=0;i<=nu;i++){ const p=fn(i/nu,j/nv); pos.push(p[0],p[1],p[2]); } for(let j=0;j<nv;j++) for(let i=0;i<nu;i++){ const a=j*(nu+1)+i, b=a+1, c=a+nu+1, d=c+1; idx.push(a,c,b,b,c,d); } const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(pos,3)); g.setIndex(idx); g.computeVertexNormals(); return g; };
    const tileG7=(()=>{ const EE=1.8, DD=1, dt=.42, R=EE-DD*(1-dt); const g=t=>1-Math.pow(1-Math.min(1,Math.max(0,t)),1.7); const yf=(a,b)=>{ const bb=Math.abs(b)/(DD/2); const ta=Math.abs(a)>R/2?(Math.abs(a)-R/2)/(DD/2)+dt:0; return (1-g(Math.max(bb,ta)))+.12*Math.pow(Math.abs(a)/(EE/2),3)*Math.pow(bb,3); };
      const top=surfG7((u,v)=>{ const a=-EE/2+EE*u, b=-DD/2+DD*v; return [a,yf(a,b),b]; },24,10); const gs=[top]; for(const s of [-1,1]){ const sh=new T.Shape(); sh.moveTo(-dt*DD/2,1-g(dt)); sh.lineTo(0,1); sh.lineTo(dt*DD/2,1-g(dt)); const gg=new T.ShapeGeometry(sh); gg.rotateY(Math.PI/2); gg.translate(s*R/2,0,0); gs.push(gg); } const rg=new T.BoxGeometry(R+.06,.07,.05); rg.translate(0,1.0,0); gs.push(rg); return E.mergeG(gs); })();
    const thG7=(()=>{ const g=surfG7((u,v)=>{ const a=-.9+1.8*u, b=-.5+v; const q=Math.pow(Math.pow(Math.abs(a/.9),4)+Math.pow(Math.abs(b/.5),4),.25); return [a,Math.max(0,Math.pow(Math.max(0,1-q),.45))-.04,b]; },26,14); g.computeVertexNormals(); return g; })();
    const village7=(list,o)=>{ o=o||{}; const wT=[],wM=[],rT=[],rH=[],sT=[],dm=[],pp=[]; list.forEach(h=>{ const y=h.y||0; const ww=Math.max(1,h.w-1.0), dd=Math.max(1,h.d-1.2); const wh=h.wh||(h.k==='tile'?2.6:2.1), rh=h.rh||(h.k==='tile'?2.5:1.7);
        (h.k==='tile'?wT:wM).push([h.x,y+.45,h.z,h.a,ww,wh,dd]); sT.push([h.x,y,h.z,h.a,h.w-.4,.45,h.d-.6]);
        if(h.k==='tile') rT.push([h.x,y+.45+wh-.15,h.z,h.a,(h.w+1.6)/1.8,rh,h.d+1.8]); else rH.push([h.x,y+.45+wh-.2,h.z,h.a,(h.w+1.0)/1.8,rh,h.d+1.0]);
        const nx=Math.sin(h.a), nz=Math.cos(h.a); for(const u of [-.25,.15]){ const ux=Math.cos(h.a)*u*ww, uz=-Math.sin(h.a)*u*ww; (h.k==='tile'?pp:dm).push([h.x+ux+nx*(dd/2+.03),y+.6,h.z+uz+nz*(dd/2+.03),h.a,1.2,1.8,.05]); } });
      const G=o.grp||null; const mk=(geo,mat,items,cast)=>inst(geo,mat,items,cast,G,true);
      mk(boxG(1,1,1),o.wallT||C7.WH,wT,true); mk(boxG(1,1,1),o.wallM||C7.MUD,wM,true); mk(boxG(1,1,1),o.base||C7.ST,sT,true); mk(tileG7,C7.GW,rT,true); mk(thG7,o.thMat||C7.TH,rH,true); mk(boxG(1,1,1),C7.WDD,dm,false); mk(boxG(1,1,1),C7.PAPER,pp,false); };
    // 담장 인스턴스: 집 둘레 돌담 — list of [x,z,a,w,d], 앞 가운데 비움
    const yardWalls7=(list,h,mat,capMat)=>{ const wl=[],cap=[]; list.forEach(([x,z,a,W,D,y])=>{ const cs=Math.cos(a), sn=Math.sin(a); const P=(lx,lz)=>[x+lx*cs+lz*sn,z-lx*sn+lz*cs]; for(const [lx,lz,w,d] of [[0,-D/2,W,.45],[-W/2,0,.45,D],[W/2,0,.45,D],[-W*.3,D/2,W*.4,.45],[W*.3,D/2,W*.4,.45]]){ const [px,pz]=P(lx,lz); wl.push([px,(y||0)-.2,pz,a,w,h+.2,d]); if(capMat) cap.push([px,(y||0)+h,pz,a,w+.2,.2,d+.3]); } }); inst(boxG(1,1,1),mat||C7.ST,wl); if(capMat) inst(boxG(1,1,1),capMat,cap); };
    // ===== K5 추가 키트(이 build 안에서만): 풍판·하앙·나부상·휜 기둥·홍살문·담 인스턴스·육각 정자·둥근 문·탑 =====
    const INV=new T.MeshBasicMaterial({visible:false});
    const cbx=()=>new T.BoxGeometry(1,1,1);
    // 맞배 풍판(박공 양끝 널) — hall7 결과 o, 처마 ov
    const pung7=(o,ov,mat)=>{ const prev=K.cur; K.cur=o.g; const DD=o.D+2*ov, H=o.rh, ye=o.ye, w=DD/2*.8; const gs=[];
      for(const s of [-1,1]){ const sh=new T.Shape(); sh.moveTo(-w,ye-.75); sh.lineTo(w,ye-.75); for(let k=0;k<=12;k++){ const b=w-2*w*k/12, t=Math.abs(b)/(DD/2); sh.lineTo(b,ye+H*Math.pow(1-t,1.7)-.45); } sh.closePath();
        const g=new T.ExtrudeGeometry(sh,{depth:.08,bevelEnabled:false}); g.rotateY(Math.PI/2); g.translate(s*(o.L/2+ov-.45),0,0); gs.push(g); }
      merge(gs,mat||C7.WDD); K.cur=prev; };
    // 홍살문: 중심 x,z, ry, 폭 w, 높이 h
    const hong7=(x,z,ry,w,h,grp)=>{ const gs=[]; const P=(g)=>{ g.rotateY(ry||0); g.translate(x,0,z); gs.push(g); }; for(const s of [-1,1]){ const g=new T.CylinderGeometry(.16,.18,h+.4,8); g.translate(s*w/2,(h+.4)/2,0); P(g); } P(bx(0,h-.25,0,w+.6,.22,.22)); P(bx(0,h-1.55,0,w+.2,.18,.2)); const n=Math.round(w/.32); for(let k=1;k<n;k++){ P(bx(-w/2+w*k/n,h-1.55,0,.05,1.5,.05)); } const m=merge(gs,C7.RED,true,grp); return m; };
    // 담(인스턴스): segs [x0,z0,x1,z1], 높이 h, 몸 재료 mat
    const wallsI=(segs,h,mat,o)=>{ o=o||{}; const th=o.th||.6, y0=o.y===undefined?-.2:o.y; const W=[],Cp=[],Tl=[],Rg=[]; for(const [x0,z0,x1,z1,yy] of segs){ const L=Math.hypot(x1-x0,z1-z0), a=Math.atan2(x1-x0,z1-z0), xm=(x0+x1)/2, zm=(z0+z1)/2, y=yy===undefined?y0:yy; W.push([xm,y,zm,a,th,h+.2,L]); Cp.push([xm,y+h+.2,zm,a,th+.35,.12,L+.3]); Tl.push([xm,y+h+.32,zm,a,th-.1,.2,L+.2]); Rg.push([xm,y+h+.52,zm,a,.22,.1,L+.2]); }
      inst(boxG(1,1,1),mat||C7.WH,W,true,o.grp); inst(boxG(1,1,1),C7.RU,Cp,false,o.grp); inst(boxG(1,1,1),C7.GW,Tl,true,o.grp); inst(boxG(1,1,1),C7.DR,Rg,false,o.grp); };
    // 사각 둘레 담 세그먼트(앞 +z 가운데 gw 비움)
    const rectSegs=(cx,cz,w,d,gw,y)=>{ const x0=cx-w/2,x1=cx+w/2,z0=cz-d/2,z1=cz+d/2; const L=[[x0,z0,x1,z0,y],[x0,z0,x0,z1,y],[x1,z0,x1,z1,y]]; if(gw){ L.push([x0,z1,cx-gw/2,z1,y]); L.push([cx+gw/2,z1,x1,z1,y]); } else L.push([x0,z1,x1,z1,y]); return L; };
    // 육각 정자: 중심, 바닥 높이 y, 반지름 r, 기둥 h
    const hexPav=(x,y,z,r,h,o)=>{ o=o||{}; const posts=[]; for(let k=0;k<6;k++){ const a=k*Math.PI/3; posts.push([x+r*Math.cos(a),y+.5,z+r*Math.sin(a)]); } const fl=new T.CylinderGeometry(r+.35,r+.5,.5,6); fl.translate(x,y+.25,z); merge([fl],C7.GRAN,true); inst(cylG(.14,h,8,.13),o.col||C7.WD,posts,true);
      const rf=new T.ConeGeometry(r+1.25,h*.62,6,1,true); rf.translate(x,y+.5+h+h*.31-.1,z); merge([rf],C7.GW,true); const un=new T.ConeGeometry(r+1.2,h*.55,6); un.translate(x,y+.5+h+h*.27-.2,z); merge([un],C7.RU,false); const fn=new T.CylinderGeometry(.08,.2,.7,6); fn.translate(x,y+.5+h+h*.62-.1,z); merge([fn],C7.DR); };
    // 석탑 n층: 중심 x,z, 바닥 한 변 w0, 층 높이 hs, 체감 k
    const pagoda=(x,z,n,w0,hs,k,mat,y0)=>{ const gs=[]; let y=y0||0; gs.push(bx(x,y,z,w0*1.5,.7,w0*1.5)); y+=.7; gs.push(bx(x,y,z,w0*1.25,.9,w0*1.25)); y+=.9; for(let i=0;i<n;i++){ const w=w0*Math.pow(k,i); gs.push(bx(x,y,z,w*.78,hs*.62,w*.78)); y+=hs*.62; gs.push(bx(x,y,z,w*1.12,hs*.12,w*1.12)); gs.push(bx(x,y+hs*.12,z,w*.9,hs*.1,w*.9)); y+=hs*.22; } const sp=new T.CylinderGeometry(.06,.14,hs*1.6,6); sp.translate(x,y+hs*.8,z); gs.push(sp); merge(gs,mat||C7.GRAN,true); return y; };
    // ===== B 근대 키트(이 build 안에서만): 벽돌·화강석 질감 · 서양식 모임지붕(hipG) · 아치 벽(archWall) · 창 줄(winsB) =====
    const BRKT=E.tex('kB_brick',512,(g,N,rr)=>{ g.fillStyle='#d9d2c4'; g.fillRect(0,0,N,N); const rh=N/16, bw=N/8; for(let r=0;r<16;r++){ const off=(r%2)*bw/2; for(let c=-1;c<9;c++){ const x=c*bw+off; const t=rr(); g.fillStyle=t<.3?'#9a4632':t<.6?'#a9533b':t<.85?'#8d3f2d':'#b5634a'; g.fillRect(x+2,r*rh+2,bw-4,rh-4); g.fillStyle='rgba(0,0,0,.08)'; g.fillRect(x+2,r*rh+rh-5,bw-4,3); } } for(let i=0;i<3000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.06)':'rgba(0,0,0,.08)'; g.fillRect(rr()*N,rr()*N,1.5,1.5); } });
    const ASHT=E.tex('kB_ashlar',512,(g,N,rr)=>{ g.fillStyle='#d4cfc4'; g.fillRect(0,0,N,N); const rh=N/6; for(let r=0;r<6;r++){ let x=-rr()*N/3; while(x<N){ const w=N/5+rr()*N/5; const t=rr(); g.fillStyle=t<.3?'#dcd7cc':t<.6?'#cfc9bd':t<.85?'#d6d1c6':'#c7c1b4'; for(const ox of [0,N]) g.fillRect(ox+x+2,r*rh+2,w-3,rh-3); x+=w; } g.fillStyle='rgba(60,55,48,.35)'; g.fillRect(0,r*rh,N,2); } for(let i=0;i<6000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.08)':'rgba(40,36,30,.08)'; g.fillRect(rr()*N,rr()*N,1.3,1.3); } });
    const RUST=E.tex('kB_rust',512,(g,N,rr)=>{ g.fillStyle='#cdc7ba'; g.fillRect(0,0,N,N); const rh=N/4; for(let r=0;r<4;r++){ g.fillStyle=r%2?'#d3cdc1':'#c9c3b6'; g.fillRect(0,r*rh+6,N,rh-12); g.fillStyle='rgba(50,45,38,.55)'; g.fillRect(0,r*rh,N,5); g.fillStyle='rgba(255,255,255,.25)'; g.fillRect(0,r*rh+6,N,3); } for(let i=0;i<6000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.08)':'rgba(40,36,30,.08)'; g.fillRect(rr()*N,rr()*N,1.3,1.3); } });
    const SLT=E.tex('kB_slate',256,(g,N,rr)=>{ g.fillStyle='#3d4247'; g.fillRect(0,0,N,N); const rh=N/10; for(let r=0;r<10;r++){ const off=(r%2)*N/16; for(let c=-1;c<9;c++){ g.fillStyle=rr()<.5?'#474d53':'#41464c'; g.fillRect(c*N/8+off+1,r*rh+1,N/8-2,rh-2); } g.fillStyle='rgba(0,0,0,.35)'; g.fillRect(0,r*rh+rh-2,N,2); } });
    const MB={BRK:E.tmat(BRKT,0x9a4a36,{tint:0xffffff}),ASH:E.tmat(ASHT,0xd2ccc0,{tint:0xffffff,roughness:.9}),RUS:E.tmat(RUST,0xcbc5b8,{tint:0xffffff,roughness:.92}),SL:E.tmat(SLT,0x41464c,{tint:0xffffff,roughness:.75}),
      STN:K.col(0xd8d2c5,{roughness:.88}),STD:K.col(0xb9b2a4,{roughness:.9}),WHT:K.col(0xefebe2,{roughness:.9}),GL:K.col(0x2c3640,{roughness:.25,metalness:.2}),GLF:K.col(0x55636c,{roughness:.3,metalness:.15}),FR:K.col(0xe9e4d8,{roughness:.8}),FRD:K.col(0x4a3d33,{roughness:.8}),CU:K.col(0x4d6a62,{roughness:.6,metalness:.25}),CUD:K.col(0x3a4440,{roughness:.6,metalness:.2}),IRON:K.col(0x2a2c2e,{roughness:.6,metalness:.3}),ASP:K.col(0x5b5d5f,{roughness:.95}),PAV:K.col(0xa9a397,{roughness:.95}),GRS:K.col(0x6e8a4c,{roughness:1}),CLK:K.col(0xf4f1e8,{roughness:.6}),GOLD:K.col(0xc9a24a,{roughness:.45,metalness:.5})};
    // 서양식 모임지붕(직선 평면) — 바닥 중심 x,z, 처마 높이 y, 폭 w(x)·깊이 d(z)·높이 h; w=d면 사모
    const hipG=(w,d,h)=>{ const sw=d>w; const L=sw?d:w, S=sw?w:d, R=Math.max(0,L-S); const a=L/2, b=S/2, r=R/2; const P=sw?(x,y,z)=>[z,y,x]:(x,y,z)=>[x,y,z]; const v=[]; const tri=(p,q,s)=>v.push(...P(...p),...P(...q),...P(...s));
      const A=[-a,0,b],B=[a,0,b],Cq=[a,0,-b],D=[-a,0,-b],R1=[-r,h,0],R2=[r,h,0];
      tri(A,B,R2); tri(A,R2,R1); tri(Cq,D,R1); tri(Cq,R1,R2); tri(B,Cq,R2); tri(D,A,R1);
      const g=new T.BufferGeometry(); const arr=new Float32Array(v); if(sw){ for(let i=0;i<arr.length;i+=9){ const t=[arr[i+3],arr[i+4],arr[i+5]]; arr[i+3]=arr[i+6]; arr[i+4]=arr[i+7]; arr[i+5]=arr[i+8]; arr[i+6]=t[0]; arr[i+7]=t[1]; arr[i+8]=t[2]; } } g.setAttribute('position',new T.BufferAttribute(arr,3)); const uv=new Float32Array(arr.length/3*2); for(let i=0;i<arr.length/3;i++){ uv[i*2]=(arr[i*3]+arr[i*3+2]*.7)/3; uv[i*2+1]=(arr[i*3+1]*1.4+Math.abs(arr[i*3+2])*.3)/3; } g.setAttribute('uv',new T.BufferAttribute(uv,2)); g.computeVertexNormals(); return g; };
    const hip=(x,y,z,w,d,h,mat,ry)=>{ const m=new T.Mesh(hipG(w,d,h),mat||MB.SL); m.position.set(x,y,z); if(ry) m.rotation.y=ry; return put(m); };
    // 아치 구멍 벽(압출) — 중심 x,z, 바닥 y, 폭 W·높이 H·두께 D, arches [[cx, 폭, 꼭대기 높이, 바닥 높이, pointed]] — 정면 +z(ry로 회전)
    const archWall=(x,y,z,W,H,D,arches,mat,ry,tm)=>{ const sh=new T.Shape(); sh.moveTo(-W/2,0); sh.lineTo(W/2,0); sh.lineTo(W/2,H); sh.lineTo(-W/2,H); sh.lineTo(-W/2,0);
      for(const [ax,aw,ah,ab,pt] of (arches||[])){ const r=aw/2, b=ab||0; const hp=new T.Path(); if(pt){ const sp=ah-aw*.75; hp.moveTo(ax-r,b); hp.lineTo(ax-r,sp); hp.quadraticCurveTo(ax-r,sp+aw*.5,ax,ah); hp.quadraticCurveTo(ax+r,sp+aw*.5,ax+r,sp); hp.lineTo(ax+r,b); hp.lineTo(ax-r,b); } else { const sp=ah-r; hp.moveTo(ax-r,b); hp.lineTo(ax-r,sp); hp.absarc(ax,sp,r,Math.PI,0,true); hp.lineTo(ax+r,b); hp.lineTo(ax-r,b); } sh.holes.push(hp); }
      const g=new T.ExtrudeGeometry(sh,{depth:D,bevelEnabled:false,curveSegments:10}); g.translate(0,0,-D/2); const uv=g.attributes.uv, pos=g.attributes.position, nrm=g.attributes.normal; tm=tm||2.4;
      for(let i=0;i<uv.count;i++){ const nx=Math.abs(nrm.getX(i)), nz=Math.abs(nrm.getZ(i)); const px=pos.getX(i), py=pos.getY(i), pz=pos.getZ(i); if(nz>.5) uv.setXY(i,px/tm,py/tm); else if(nx>.5) uv.setXY(i,pz/tm,py/tm); else uv.setXY(i,px/tm,pz/tm); }
      const m=new T.Mesh(g,mat); m.position.set(x,y,z); if(ry) m.rotation.y=ry; return put(m); };
    // 창 줄(인스턴스) — 면 위 창: list [x,y,z,ry,w,h] → 어두운 유리(살짝 들어감) + 밝은 창틀 + 창턱
    const winsB=(list,o)=>{ o=o||{}; const gl=[],fr=[],sl=[],ln=[]; const dp=o.dp||.12; list.forEach(([x,y,z,ry,w,h])=>{ const s=Math.sin(ry||0), c=Math.cos(ry||0); const off=(k)=>[x+s*k,z+c*k];
        const [gx,gz]=off(.02); gl.push([gx,y,gz,ry||0,w,h,.06]); const [fx,fz]=off(dp*.5); if(o.transom!==false) fr.push([fx,y+h*.62,fz,ry||0,w,.08,.06]); if(w>1.0) fr.push([fx,y,fz,ry||0,.07,h,.06]);
        if(o.sill!==false){ const [sx,sz]=off(dp+.06); sl.push([sx,y-.14,sz,ry||0,w+.3,.14,.22]); }
        if(o.lintel){ const [lx,lz]=off(dp+.04); ln.push([lx,y+h,lz,ry||0,w+.5,o.lintel,.16]); } });
      const b1=boxG(1,1,1); inst(b1,o.glass||MB.GL,gl,false,o.grp); inst(b1,o.frame||MB.FR,fr,false,o.grp); if(sl.length) inst(b1,o.sillMat||MB.STN,sl,false,o.grp); if(ln.length) inst(b1,o.lintelMat||MB.STN,ln,false,o.grp); };
    // 사람(작게) — 배경 생동감: [x,z,ry]
    const peopleB=(list,y)=>{ const it=list.map(([x,z,ry],i)=>[x,y||0,z,ry||0,.5,1.7,.35]); inst(boxG(1,1,1),K.M.people||K.col(0x6b6e74),it,true,K.life); };
    // ===== K7 B 추가: 면 UV · 박공지붕(벽 삼각 + 지붕 판 둘) · 쇠창살 =====
    const uvP=(g,tm)=>{ const uv=g.attributes.uv,pos=g.attributes.position,nrm=g.attributes.normal; for(let i=0;i<uv.count;i++){ const nx=Math.abs(nrm.getX(i)),ny=Math.abs(nrm.getY(i)),nz=Math.abs(nrm.getZ(i)); const px=pos.getX(i),py=pos.getY(i),pz=pos.getZ(i); if(ny>=nx&&ny>=nz) uv.setXY(i,px/tm,pz/tm); else if(nz>nx) uv.setXY(i,px/tm,py/tm); else uv.setXY(i,pz/tm,py/tm); } };
    const gableRoof=(x,y,z,L,S,h,wm,rm,ry,ov)=>{ ov=ov===undefined?.6:ov; const g=new T.Group(); const sh=new T.Shape(); sh.moveTo(-S/2,0); sh.lineTo(S/2,0); sh.lineTo(0,h); sh.lineTo(-S/2,0); const pg=new T.ExtrudeGeometry(sh,{depth:L,bevelEnabled:false}); pg.translate(0,0,-L/2); pg.rotateY(Math.PI/2); uvP(pg,2.4); g.add(new T.Mesh(pg,wm));
      const a=Math.atan2(h,S/2), sl=Math.hypot(S/2,h)+ov/Math.cos(a); for(const s of [-1,1]){ const sg=new T.BoxGeometry(L+2*ov,.18,sl); uvP(sg,3); const m=new T.Mesh(sg,rm); const ez=s*(S/2+ov), ey=-ov*Math.tan(a); m.position.set(0,(ey+h)/2+.1*Math.cos(a),ez/2+s*.1*Math.sin(a)); m.rotation.x=s*a; g.add(m); }
      g.position.set(x,y,z); g.rotation.y=ry||0; g.traverse(m=>{ if(m.isMesh){ m.castShadow=true; m.receiveShadow=true; } }); (K.cur||K.layer(0)).add(g); return g; };

    K.layer(0);
    { const L=K.life; L.children.forEach(o=>{ if(Math.hypot(o.position.x,o.position.z)<40) o.visible=false; }); }
    const TR=site7({flat:[-40,40,-40,40],R:1600,ramp:200,hills:[[-500,-900,380,300,70,1.2],[600,-800,300,300,55,1.2]],rough:.6,
      groundC:(x,z,n)=>[.52+.03*n,.5+.03*n,.45],forest:{R:1200,sp:16,minH:6,clear:400,dens:.35,h:9,hv:5}});
    // 재료: 일본 기와(짙은 은회색), 비늘판, 회벽, 나무
    const JT=E.tex('kB15_jtile',256,(g,N,rr)=>{ g.fillStyle='#4a4d52'; g.fillRect(0,0,N,N); const rh=N/8, cw=N/10; for(let r=0;r<8;r++){ for(let c=0;c<10;c++){ const v=70+Math.floor(rr()*22); g.fillStyle=`rgb(${v},${v+3},${v+8})`; g.fillRect(c*cw+1,r*rh+1,cw-2,rh-3); } g.fillStyle='#2c2e32'; g.fillRect(0,r*rh+rh-3,N,3); } });
    const WB=E.tex('kB15_wboard',256,(g,N,rr)=>{ g.fillStyle='#4b3b2e'; g.fillRect(0,0,N,N); const rh=N/12; for(let r=0;r<12;r++){ const v=rr()*14; g.fillStyle=`rgb(${78+v},${60+v},${46+v})`; g.fillRect(0,r*rh,N,rh-4); g.fillStyle='#2f251d'; g.fillRect(0,r*rh+rh-4,N,4); } });
    const TILE=E.tmat(JT,0x4a4d52,{tint:0xffffff,roughness:.7}), WBM=E.tmat(WB,0x5a4636,{tint:0xffffff,roughness:.9});
    const PL=K.col(0xe9e4d8,{roughness:.95}), WD=K.col(0x5a4332,{roughness:.85}), WDL=K.col(0x8a6a4e,{roughness:.85}), RIDGE=K.col(0x2e3034,{roughness:.6}), GLS=K.col(0x3a444c,{roughness:.2,metalness:.2}), SHJ=K.col(0xf2eee4,{roughness:.9}), TIN=K.col(0x7d8389,{roughness:.5,metalness:.4});
    const jroof=(cx,ye,cz,E0,D,H,dt,sw)=>roofHF(cx,ye,cz,E0,D,H,{dt,mat:TILE,under:WD,sori:0,thk:.22,swap:!!sw,rmat:RIDGE,rw:.5,rh:.4,gmat:PL});
    // 창(나무 살 유리 미닫이) — 면 위 [x,y,z,ry,w,h]
    const jwin=(list)=>{ const gl=[],fr=[],mu=[]; list.forEach(([x,y,z,ry,w,h])=>{ const s=Math.sin(ry||0), c=Math.cos(ry||0); const off=d=>[x+s*d,z+c*d]; const [gx,gz]=off(.03); gl.push([gx,y,gz,ry||0,w,h,.05]); const [fx,fz]=off(.07); fr.push([fx,y-.06,fz,ry||0,w+.16,.1,.08]); fr.push([fx,y+h-.04,fz,ry||0,w+.16,.1,.08]); const n=Math.max(2,Math.round(w/.9)); for(let k=0;k<=n;k++){ const t=-w/2+w*k/n; mu.push([fx+c*t,y,fz-s*t,ry||0,.07,h,.08]); } mu.push([fx,y+h*.55,fz,ry||0,w,.05,.07]); });
      const b=boxG(1,1,1); inst(b,GLS,gl,false); inst(b,WD,fr,false); inst(b,WD,mu,false); };
    const B0=.45;
    // ---- 본채(2층): 1층 비늘판 · 2층 회벽 + 기둥·띠 나무 ----
    const MX=6, MZ=-3, MW=13, MD=10, H1=3.3, H2=2.9;
    tbox(MX,0,MZ,MW+.4,B0,MD+.4,MB.ASH,2.4);
    tbox(MX,B0,MZ,MW,H1,MD,WBM,2.0);
    tbox(MX+.5,B0+H1,MZ-.3,MW-1.2,H2,MD-1.2,PL,3);
    { const pf=[]; for(let i=0;i<=6;i++){ const x=MX+.5-(MW-1.2)/2+i*(MW-1.2)/6; pf.push([x,B0+H1,MZ-.3+(MD-1.2)/2+.03,0,.16,H2,.08]); } for(let i=0;i<=4;i++){ const z=MZ-.3-(MD-1.2)/2+i*(MD-1.2)/4; for(const s of [-1,1]) pf.push([MX+.5+s*((MW-1.2)/2+.03),B0+H1,z,0,.08,H2,.16]); } inst(boxG(1,1,1),WD,pf,false); }
    K.b(MX,B0+H1-.08,MZ,MW+.1,.16,MD+.1,WD); K.b(MX+.5,B0+H1+H2-.12,MZ-.3,MW-1.0,.14,MD-1.0,WD);
    // 1층 둘레 부섭지붕(차양 지붕) + 2층 합각지붕
    { const ye=B0+H1+.55; jroof(MX,ye-.75,MZ,MW+1.6,MD+1.6,.9,0); }
    K.b(MX+.5,B0+H1,MZ-.3,MW-1.25,.6,MD-1.25,PL);
    jroof(MX+.5,B0+H1+H2,MZ-.3,MW+.3,MD+.4,2.5,.45);
    // 본채 창: 1층 앞 띠창(유리문) · 2층 앞·옆 창
    jwin([[MX+2.2,B0+.9,MZ+MD/2,0,5.2,1.7],[MX-4.6,B0+1.1,MZ+MD/2,0,1.6,1.3],[MX+.5+2.6,B0+H1+.75,MZ-.3+(MD-1.2)/2,0,3.6,1.4],[MX+.5-2.6,B0+H1+.75,MZ-.3+(MD-1.2)/2,0,3.0,1.4],
      [MX+MW/2,B0+1.0,MZ,Math.PI/2,3.4,1.5],[MX+.5+(MW-1.2)/2,B0+H1+.75,MZ-.3,Math.PI/2,3.2,1.4],[MX+.5-(MW-1.2)/2,B0+H1+.75,MZ-1,-Math.PI/2,2.4,1.4]]);
    // 현관: 본채 앞 왼쪽 작은 박공 + 함석 차양
    { const ex=MX-2.6, ez=MZ+MD/2+1.4; tbox(ex,B0,ez,3.6,2.9,2.8,PL,3); K.b(ex,B0,ez+1.42,1.9,2.2,.06,WDL); for(const s of [-1,1]) K.b(ex+s*1.82,B0,ez+1.4,.16,2.9,.16,WD);
      gableRoof(ex,B0+2.9,ez+.2,3.4,4.8,1.4,PL,TILE,Math.PI/2,.35);
      const c=new T.Mesh(boxG(3.4,.05,1.1),TIN); c.position.set(ex,B0+2.35,ez+1.9); c.rotation.x=.18; put(c,false);
      stairs7(ex,ez+1.4,2.2,B0,2,0,MB.STN); }
    // ---- 객실(단층) — 본채 왼쪽에 비스듬히 ----
    { const g=new T.Group(); g.position.set(-6.5,0,-1.5); g.rotation.y=-.35; (K.layer(0)).add(g); const prev=K.cur; K.cur=g;
      const W=10, D=7, H=3.0; tbox(0,0,0,W+.4,B0,D+.4,MB.ASH,2.4); tbox(0,B0,-.6,W,H,D-1.2,WBM,2.0);
      // 정원 쪽(+z) 툇마루 + 유리 미닫이
      K.b(0,B0,D/2-.65,W,.12,1.3,WDL); const ps=[]; for(let i=0;i<=5;i++) ps.push([-W/2+i*W/5,B0,D/2-.1,0,.16,H,.16]); inst(boxG(1,1,1),WD,ps,false);
      jwin([[0,B0+.4,D/2-1.2,0,W-.6,2.0],[-W/2,B0+1.1,-.6,-Math.PI/2,3.0,1.3]]);
      jroof(0,B0+H,-.2,W+1.6,D+1.2,2.1,.45);
      K.cur=prev; }
    // 뒷마당 부속채(추정)
    tbox(MX+1,0,MZ-9.5,7,2.8,4.5,WBM,2.0); jroof(MX+1,2.8,MZ-9.5,8,5.4,1.5,1);
    // ---- 정원: 석등·나무·돌·자갈 + 담·대문 ----
    K.layer(1);
    { const prev=K.cur; K.cur=K.life;
      flat7(-2,8,30,12,.03,K.col(0xbdb6a6,{roughness:1}),2); flat7(-6,5,12,7,.04,MB.GRS,3);
      // 석등(큰 석등 — 기단·기둥·화사석·지붕돌·보주)
      { const lx=-3.5, lz=5.2, S=K.col(0x8f8d86,{roughness:.95}); K.b(lx,0,lz,1.0,.35,1.0,S); K.c(lx,.35,lz,.16,1.0,S); K.b(lx,1.35,lz,.75,.2,.75,S); K.b(lx,1.55,lz,.55,.55,.55,K.col(0x55524c)); const cp=new T.ConeGeometry(.75,.45,6); cp.translate(lx,2.32,lz); put(new T.Mesh(cp,S)); const bj=new T.SphereGeometry(.13,8,6); bj.translate(lx,2.6,lz); put(new T.Mesh(bj,S)); }
      const st=[]; for(const [x,z,s] of [[-8,6,.8],[-1,7,.6],[-5,3.4,.5],[1.5,5.5,.7],[-10,8,.6]]) st.push([x,0,z,0,s*1.4,s*.7,s]); inst(new T.IcosahedronGeometry(.5,0),K.col(0x7d7a73,{roughness:1}),st.map(([x,y,z,r,a,b,c])=>[x,y+b*.3,z,r,a,b,c]),true);
      E.forest([[-9.5,0,3.8,5.5,1,undefined,.8],[-1.5,0,9,4.5,1,undefined,.7],[2.5,0,8.5,3.6,0,undefined,.7],[-12,0,8,6,1,undefined,.8],[15,0,6,5,0,undefined,.8],[13,0,-12,7,0,undefined,.9]],{trunks:true,cast:true,grp:K.life});
      // 높은 담(회벽 + 기와 갓) · 대문(골목 쪽 +z, 오른쪽)
      const WM=K.col(0xcfc6b4,{roughness:.95}); const wseg=[[-18,-15,-18,13],[19,-15,19,13],[-18,-15,19,-15],[-18,13,7,13],[11,13,19,13]];
      for(const [x0,z0,x1,z1] of wseg){ const L=Math.hypot(x1-x0,z1-z0), a=Math.atan2(x1-x0,z1-z0); tbox((x0+x1)/2,0,(z0+z1)/2,.35,2.4,L,WM,3,a); K.b((x0+x1)/2,2.4,(z0+z1)/2,.7,.12,L+.3,TILE,a); }
      for(const s of [-1,1]) K.b(9+s*2.1,0,13,.45,2.9,.45,WD); jroof(9,2.75,13,5.2,1.6,.7,1); K.b(9,0,13,3.7,2.3,.1,WDL);
      flat7(0,17,60,5.5,.03,MB.ASP,4);
      // 주변 옛 집(낮은 덩어리)
      const vl=[]; let s2=41; const r2=()=>{ s2=(s2*16807)%2147483647; return s2/2147483647; };
      for(let x=-160;x<=160;x+=14) for(let z=-160;z<=160;z+=14){ if(Math.abs(x)<26&&Math.abs(z)<24) continue; if(z>14&&z<22) continue; if(r2()<.2) continue; vl.push([x+(r2()-.5)*4,z+(r2()-.5)*4,8+r2()*4,7+r2()*4,3.5+r2()*3.5,[0xc9c4b8,0xb7b2a8,0xa9a49b,0xd6cfc2,0x8f9aa3][Math.floor(r2()*5)]]); }
      blocks7(vl,0);
      K.cur=prev; }
    tidy7(1); K.cur=null; }},
 busanprovcap:{dims:"1925 착공(경남도청 진주→부산 이전) · 1926.8.10 준공 · 1983.7까지 경상남도지사 관사 · 1950.8~1953.8 피란 임시수도 대통령 관저 · 1984.6.25 임시수도기념관 개관 · 2층 + 지하 · 외벽 조적조, 안쪽 일부 일본식 목구조(혼합구조) · 일식 기와 모임지붕 + 박공지붕 · ㄱ자 평면, 오른쪽에 접견용 출입구·응접실 돌출 · 부지 2,621 ㎡, 건물 452 ㎡ · 2018 사적 · 2012 옆 전시관 개관",desc:"부산 서구 부민동 비탈에 남은 2층 벽돌집이 임시수도기념관이에요. 1926년 경남도청이 진주에서 부산으로 옮겨 오면서 도지사 관사로 지었고, 한국전쟁 때 부산이 임시수도가 되자 1950년부터 3년 동안 대통령 관저로 쓰였어요. 바깥벽은 벽돌로 쌓고 안쪽 일부는 일본식 나무 구조로 짠 혼합 구조로, 지붕은 모임지붕과 박공지붕을 섞어 일본식 기와를 얹었어요. 위에서 보면 ㄱ자 모양이고, 오른쪽에 손님을 맞는 출입구와 응접실이 앞으로 나와 있어요. 서양식 주택과 일본식 주택을 절충한 모습이 잘 남아 2018년 사적이 되었고, 지금은 피란 시절 이야기를 전하는 기념관이에요.",feats:["벽돌 바깥벽과 일본식 기와 지붕의 절충","모임지붕과 박공지붕이 섞인 지붕선","ㄱ자 평면과 오른쪽으로 나온 접견용 현관·응접실","지하층을 둔 2층 관사","피란 시절 대통령 관저 — 2층 집무실·응접실(안)"],see:["앞마당에서 본 박공 돌출부와 현관","벽돌 담장 너머로 보이는 기와 지붕","비탈 아래로 내려다보이는 부민동 거리"],plan:{"w":46,"d":40,"walls":[[-10,-4,18,9],[-10,-13,8,9],[5,3,6,4]],"notes":[[-1,0,"거실·식당(1층) / 집무실(2층)"],[-6,-9,"안채(다다미방)"],[8,5,"현관·응접실"]],"grid":3},sec:{"h":11,"d":18,"steps":1},eye:{"az":1.35,"el":0.1,"dist":1.3,"cy":4.5},thumb:{"c":[0,-2],"y":4.5,"r":25,"az":1.25,"el":0.22},build(K){
// 출처: 한국민족문화대백과 「부산 임시수도 대통령관저」(1926 경상남도지사 관사, 목조 2층 기와집 — 외벽 조적조·내부 일부 일본식 목구조 혼합구조, 건립 당시 2층 일식 다다미방 3·툇마루, 모임지붕과 박공지붕 혼용·일식기와, ㄱ자 평면, 오른쪽 외부 접견인 출입구·응접실 돌출, 서양식·일본식 절충, 2018.11.6 사적, 국가기록원 「경상남도지사관사 신축설계도」); 한국민족문화대백과 「임시수도기념관」(1925 착공·1926.8.10 준공, 1983.7까지 관사, 1984.6.25 개관, 부지 2,621 ㎡·건물 452 ㎡); 부산시 영문 해설(2층·지하, 동서양 절충; 목조 2층 기와지붕); 위키트리 2026(2층 벽돌 가옥, 붉은 벽돌 담장, 2012.9 옛 부산고검 검사장 관사 벽돌조 건물을 고친 전시관)
// 추정: 본채 18 × 9 m·안채 날개 8 × 9 m(건물 452 ㎡에 맞춤), 층고, 벽돌 색, 지붕 기울기·박공 위치, 창 개수·흰 창틀, 현관 돌출 크기, 지하층 노출 높이, 정면 방위(+z), 비탈 경사, 전시관 위치·크기, 담·마당·나무 배치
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
      if(dt>0){ for(const s of [-1,1]){ const a=s*R/2; K.surf((u,v)=>{ const b=-dt*DD/2+dt*DD*u; const yt=yf(a-s*.02,b), yb=y0-thk; return P(a-s*.05,b,yb+(yt-yb)*v); },12,1,o.gmat||um); } }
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
      const tmat=(t,hex,o)=>{ const m=new TT.MeshStandardMaterial(Object.assign({color:t?0xffffff:hex,map:t||null,roughness:.95},o||{})); m.color.convertSRGBToLinear(); if(t&&o&&o.tint) m.color.setHex(o.tint).convertSRGBToLinear(); return m; };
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
    // ===== K7 한옥·도시 키트(이 build 안에서만): 재료 · 전각(hall7) · 담(wall7) · 지형(site7) · 도시 블록(blocks7) · 마을 인스턴스(village7) =====
    const C7={WD:K.col(0x7a5f47,{roughness:.88}),WDL:K.col(0x9c7d5c,{roughness:.88}),WDD:K.col(0x55432f,{roughness:.9}),WH:K.col(0xece5d4,{roughness:.97}),PAPER:K.col(0xf1ead8,{roughness:.95}),RED:K.col(0x8a3a2a,{roughness:.82}),GRN:K.col(0x2e6a5c,{roughness:.8}),BLU:K.col(0x2d5470,{roughness:.8}),YEL:K.col(0xc9a24a,{roughness:.8}),GW:K.M.giwa,RU:K.col(0x5c4b3c),RUD:K.col(0x356a60,{roughness:.85}),DR:K.col(0x2d2b28),ST:K.col(0xaaa395,{roughness:.95}),ST2:K.col(0x8c8679,{roughness:.95}),GRAN:K.col(0xc7c2b6,{roughness:.9}),MUD:K.col(0xb99f7a,{roughness:1}),TH:K.col(0xbfa36c,{roughness:1}),BRK:K.col(0x8e4a35,{roughness:.9}),CONC:K.col(0xb9b5ad,{roughness:.9}),BAS:K.col(0x4a4642,{roughness:.95}),ASP:K.col(0x55575a,{roughness:.95}),GRS:K.col(0x6f8a4e,{roughness:1})};
    const STW=E.tmat(E.wallTex('k7_wall','#6a5d4c',['#9b8f7c','#a99c86','#8b7f6c','#b3a58e','#7f7563','#c0b39a'],56,46,110),0xa59a86,{tint:0xdcd2c0});
    const ASH=E.tmat(E.wallTex('k7_ash','#8e8a82',['#c9c4b8','#bdb8ac','#d3cec2','#b4afa3'],120,160,260),0xc7c2b6,{tint:0xe6e1d6}); // 다듬은 화강석(장대석)
    const BASW=E.tmat(E.wallTex('k7_bas','#2c2a28',['#4a4642','#555049','#3f3b37','#5d5851'],50,40,90),0x4a4642,{tint:0xbdb7ad}); // 제주 현무암 돌담
    const MAS=E.tmat(E.masTex(),0xd2c6a6,{tint:0xd9cdb2});
    const tm7=(key,draw,base)=>{ const t=E.tex(key,256,draw); const m=new T.MeshStandardMaterial({map:t,roughness:.9}); if(!t) m.color.setHex(base).convertSRGBToLinear(); return m; };
    C7.DOOR=tm7('h18_door',(g,N)=>{ g.fillStyle='#e9e1cc'; g.fillRect(0,0,N,N); g.fillStyle='#5f4b37'; const lw=N/4; for(let l=0;l<4;l++){ const x0=l*lw; g.fillRect(x0,0,7,N); g.fillRect(x0+lw-7,0,7,N); for(let x=x0+14;x<x0+lw-10;x+=9) g.fillRect(x,0,2.6,N); for(const y0 of [10,N*.47,N-34]) for(let k=0;k<3;k++) g.fillRect(x0,y0+k*8,lw,2.6); g.fillRect(x0,0,lw,7); g.fillRect(x0,N-7,lw,7); } },0xcbbfa4);
    C7.PAN=tm7('h18_pan',(g,N)=>{ g.fillStyle='#6d5640'; g.fillRect(0,0,N,N); for(let x=0;x<N;x+=N/7){ g.fillStyle='rgba(0,0,0,.25)'; g.fillRect(x,0,2,N); } g.fillStyle='#3e3126'; g.fillRect(N/2-2,0,4,N); for(const y of [N*.18,N*.8]) g.fillRect(0,y,N,9); g.fillStyle='#b8a27a'; g.beginPath(); g.arc(N/2-14,N/2,5,0,7); g.arc(N/2+14,N/2,5,0,7); g.fill(); },0x6d5640);
    C7.DANT=tm7('h18_dan',(g,N)=>{ g.fillStyle='#4f8a74'; g.fillRect(0,0,N,N); g.fillStyle='#2f5f86'; g.fillRect(0,0,N,N*.16); g.fillRect(0,N*.84,N,N*.16); for(const x0 of [0,N*.62]){ const cs=['#b8432e','#f1ead7','#2f5f86','#f1ead7','#b8432e','#e0b54c']; cs.forEach((c,i)=>{ g.fillStyle=c; g.fillRect(x0+i*N*.05,N*.16,N*.035,N*.68); }); g.fillStyle='#e9c25a'; g.beginPath(); g.arc(x0+N*.33,N/2,N*.13,0,7); g.fill(); g.fillStyle='#b8432e'; g.beginPath(); g.arc(x0+N*.33,N/2,N*.06,0,7); g.fill(); } },0x4f8a74);
    // 렌더러가 build 뒤에 K.life에 더하는 기본 소품(벤치·볼라드·일반 나무, keep=0이면 사람까지) 숨김 — build 맨 끝에서 부를 것
    const tidy7=keep=>{ const L=K.life, add0=L.add; L.add=function(...a){ a.forEach(o=>{ if(keep&&o.isMesh&&!o.isInstancedMesh&&o.material===K.M.people) return; o.visible=false; }); return add0.apply(this,a); }; };
    const lay7=i=>{ K.layer(i); };
    // 질감 바닥판(UV를 크기에 맞춤) — y는 윗면
    const flat7=(x,z,w,d,y,mat,tm,ry)=>{ const g=new T.PlaneGeometry(w,d); g.rotateX(-Math.PI/2); const uv=g.attributes.uv; for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*w/(tm||4),uv.getY(i)*d/(tm||4)); const m=new T.Mesh(g,mat); m.position.set(x,y,z); if(ry) m.rotation.y=ry; m.receiveShadow=true; (K.cur||K.layer(0)).add(m); return m; };
    // 전각 한 채 — o: x,z,ry,layer,bays[],dbays[],y0(기단 높이),bm(기단 여유),H(기둥),roof('p' 팔작·'m' 맞배·'u' 우진각),rh,ov(처마),dan(단청),dapo,fill(side,i)→'door'|'win'|'wall'|'open'|'board',lift(누마루 높이),sqLow(아래 돌기둥),inner,up{…윗층},parent,yb
    const hall7=(o)=>{ const g=new T.Group(); g.position.set(o.x||0,0,o.z||0); g.rotation.y=o.ry||0; (o.parent||K.layer(o.layer===undefined?1:o.layer)).add(g); const prev=K.cur; K.cur=g;
      const bays=o.bays||[3,3,3], db=o.dbays||[2.4,2.4]; const L=bays.reduce((a,b)=>a+b,0), D=db.reduce((a,b)=>a+b,0);
      const xs=[-L/2]; bays.forEach(b=>xs.push(xs[xs.length-1]+b)); const zs=[-D/2]; db.forEach(b=>zs.push(zs[zs.length-1]+b));
      const y0=o.y0===undefined?.6:o.y0, H=o.H||3, bm=o.bm===undefined?1.1:o.bm, dan=!!o.dan, r=o.cr||.17;
      const COL=o.colMat||(dan?C7.RED:C7.WD), BEAM=o.beamMat||(dan?C7.GRN:C7.WDD);
      let yb=o.yb!==undefined?o.yb:y0;
      if(o.yb===undefined&&!o.noBase&&y0>0){ tbox(0,-.5,0,L+2*bm,y0+.5-.08,D+2*bm,o.baseMat||STW,2.4); K.b(0,y0-.08,0,L+2*bm+.06,.08,D+2*bm+.06,o.capMat||C7.ST2); }
      const cols=[]; for(let i=0;i<xs.length;i++) for(let j=0;j<zs.length;j++){ const edge=i===0||j===0||i===xs.length-1||j===zs.length-1; if(edge||o.inner) cols.push([xs[i],zs[j],edge]); }
      if(o.yb===undefined&&o.chos!==false) inst(cylG(r*1.65,.22,8,r*1.45),C7.ST,cols.map(c=>[c[0],yb,c[1]]));
      const c0=o.yb===undefined?.22:0;
      if(o.lift){ const lc=cols.map(c=>[c[0],yb+c0,c[1]]); if(o.sqLowEdge){ const ed=[],inn=[]; cols.forEach((c,i)=>(c[2]?ed:inn).push(lc[i])); inst(boxG(r*2.8,o.lift-c0,r*2.8),o.lowMat||C7.GRAN,ed); inst(cylG(r*1.45,o.lift-c0,14,r*1.45),o.lowMat||C7.GRAN,inn); } else if(o.sqLow) inst(o.lowRound?cylG(r*1.3,o.lift-c0,12,r*1.2):boxG(r*2.8,o.lift-c0,r*2.8),o.lowMat||C7.GRAN,lc); else inst(cylG(r*1.05,o.lift-c0,10,r),COL,lc);
        K.b(0,yb+o.lift,0,L+.5,.28,D+.5,C7.WDD);
        if(o.rail!==false){ const rl=[], rp=[]; const ry0=yb+o.lift+.28; for(const [sd,arr,cst,rot] of [['f',xs,D/2+.22,0],['b',xs,-D/2-.22,0],['l',zs,-L/2-.22,1],['r',zs,L/2+.22,1]]){ const len=(rot?D:L)+.44; rl.push(rot?[cst,ry0+.62,0,0,.1,.08,len]:[0,ry0+.62,cst,0,len,.08,.1]); rl.push(rot?[cst,ry0+.08,0,0,.08,.06,len]:[0,ry0+.08,cst,0,len,.06,.08]); const n=Math.round(len/.55); for(let k=0;k<=n;k++){ const t=-len/2+len*k/n; rp.push(rot?[cst,ry0,t,0,.06,.62,.06]:[t,ry0,cst,0,.06,.62,.06]); } } inst(boxG(1,1,1),o.railMat||(dan?C7.RED:C7.WDD),rl); inst(boxG(1,1,1),o.railMat||(dan?C7.RED:C7.WDD),rp); }
        yb=yb+o.lift+.28; }
      const cu=cols.filter(c=>!o.lift||c[2]||o.innerUp).map(c=>[c[0],yb+(o.lift?0:c0),c[1]]); const Hc=H-(o.lift?0:c0);
      if(o.sqUp) inst(boxG(r*2.2,Hc,r*2.2),COL,cu); else inst(cylG(r,Hc,10,r*.9),COL,cu);
      // 벽·창호(인스턴스 상자: [x,y,z,ry,sx,sy,sz])
      const fill=o.fill||((sd)=>(sd==='f'||sd==='b')?'door':'wall'); const pP=[],pF=[],pW=[],pB=[],pM=[],pD=[],pPn=[]; const yw=yb+(o.lift?0:c0), hw=Hc-.36;
      for(const [sd,arr,cst,rot] of [['f',xs,zs[zs.length-1],0],['b',xs,zs[0],0],['l',zs,xs[0],1],['r',zs,xs[xs.length-1],1]]){ for(let i=0;i<arr.length-1;i++){ const a0=arr[i]+r*.8, a1=arr[i+1]-r*.8, w=a1-a0, am=(a0+a1)/2; const t=fill(sd,i,arr.length-1); if(t==='open'||w<=.1) continue;
          const B=(a,y,ww,h,th)=>rot?[cst,y,a,0,th,h,ww]:[a,y,cst,0,ww,h,th];
          if(t==='door'){ pM.push(B(am,yw,w,.42,.16)); pD.push(B(am,yw+.42,w,hw-.42,.09)); }
          else if(t==='win'){ pW.push(B(am,yw,w,1.0,.16)); pP.push(B(am,yw+1.0,w,Math.max(.3,hw-1.5),.09)); pW.push(B(am,yw+1.0+Math.max(.3,hw-1.5),w,Math.max(.05,hw-1.0-Math.max(.3,hw-1.5)),.16)); pF.push(B(am,yw+1.0,.07,Math.max(.3,hw-1.5),.14)); }
          else if(t==='board'){ pB.push(B(am,yw,w,hw,.12)); } else if(t==='pan'){ pPn.push(B(am,yw,w,hw,.12)); }
          else { pW.push(B(am,yw,w,hw,.16)); pF.push(B(am,yw+hw*.48,w,.12,.18)); } } }
      const bx1=boxG(1,1,1); inst(bx1,C7.PAPER,pP); inst(bx1,C7.WD,pF); inst(bx1,o.wallMat||C7.WH,pW); inst(bx1,C7.WDD,pB); inst(bx1,C7.WDD,pM); inst(bx1,C7.DOOR,pD); inst(bx1,C7.PAN,pPn);
      // 창방·평방·공포
      const yt=yb+H; const bm2=[]; for(const [len,cst,rot] of [[L+.3,D/2,0],[L+.3,-D/2,0],[D+.3,-L/2,1],[D+.3,L/2,1]]) bm2.push(rot?[cst,yt-.34,0,0,.26,.34,len]:[0,yt-.34,cst,0,len,.34,.26]); inst(bx1,dan&&!o.beamMat?C7.DANT:BEAM,bm2);
      let ytop=yt; if(o.dapo||o.ik){ const bh=o.dapo?.62:.32; const pb=[]; for(const [len,cst,rot] of [[L+.5,D/2,0],[L+.5,-D/2,0],[D+.5,-L/2,1],[D+.5,L/2,1]]) pb.push(rot?[cst,yt,0,0,.36,.16,len]:[0,yt,cst,0,len,.16,.36]); inst(bx1,dan?C7.GRN:C7.WD,pb);
        const br=[]; const step=o.dapo?1.0:0; const pts=[]; if(o.dapo){ for(const [arr,cst,rot] of [[xs,D/2,0],[xs,-D/2,0],[zs,-L/2,1],[zs,L/2,1]]){ const a0=arr[0], a1=arr[arr.length-1]; const n=Math.round((a1-a0)/step); for(let k=0;k<=n;k++){ const a=a0+(a1-a0)*k/n; pts.push(rot?[cst,a,1]:[a,cst,0]); } } } else cols.filter(c=>c[2]).forEach(c=>pts.push([c[0],c[1],0]));
        pts.forEach(p=>{ br.push([p[0],yt+.16,p[1],p[2]?Math.PI/2:0,.34,bh-.16,.7]); }); inst(bx1,dan?C7.YEL:C7.WDL,br); ytop=yt+bh; }
      // 지붕
      const ov=o.ov||1.7, dt=o.dt!==undefined?o.dt:({p:.42,m:1,u:0})[o.roof||'p']; const RE=L+2*ov, RD=D+2*ov; const rh=o.rh||Math.min(RE,RD)*.36;
      let yf=null; if(o.roof!=='none') yf=roofHF(0,ytop-.25,0,RE,RD,rh,{dt,sori:o.sori===undefined?.5:o.sori,mat:o.roofMat||C7.GW,under:o.under||(dan?C7.RUD:C7.RU),thk:.32,gmat:dan?C7.GRN:C7.WD,swap:RD>RE,rmat:C7.DR,rh:.42,rw:.7,ridge:o.up?false:o.ridge});
      if(o.roof!=='none'&&dt<.99&&o.hips!==false&&!o.up&&yf){ const EE=RD>RE?RD:RE, DD=RD>RE?RE:RD, R=Math.max(0,EE-DD*(1-dt)); for(const s1 of [-1,1]) for(const s2 of [-1,1]){ const a0=s1*R/2, b0=dt>0?s2*dt*DD/2:0, a1=s1*EE/2, b1=s2*DD/2; if(RD>RE) hipLine((p,q)=>yf(q,p),0,0,b0,a0,b1,a1,12,C7.DR,.3); else hipLine(yf,0,0,a0,b0,a1,b1,12,C7.DR,.3); } }
      const out={g,ytop,yt,L,D,xs,zs,yb,rh,ye:ytop-.25};
      if(o.up){ const ub=o.up.yb!==undefined?o.up.yb:(ytop-.25+rh+.12); const u=Object.assign({},o.up,{x:0,z:0,ry:0,parent:g,yb:ub,dan:o.up.dan===undefined?dan:o.up.dan}); out.upper=hall7(u);
        // 중층: 아래 지붕과 위층 바닥 사이 판벽(치마) + 바닥판
        K.cur=g; const UL=u.bays.reduce((a,b)=>a+b,0), UD=u.dbays.reduce((a,b)=>a+b,0), y0s=ytop-.6, hs=ub-y0s; const sk=[]; for(const [len,cst,rot] of [[UL+.3,UD/2,0],[UL+.3,-UD/2,0],[UD+.3,-UL/2,1],[UD+.3,UL/2,1]]) sk.push(rot?[cst,y0s,0,0,.24,hs,len]:[0,y0s,cst,0,len,hs,.24]); inst(boxG(1,1,1),dan?C7.RED:C7.WDD,sk); K.b(0,ub-.14,0,UL+.2,.14,UD+.2,C7.WDD); K.cur=prev; }
      K.cur=prev; return out; };
    // 담: 흙/돌 담 + 기와 지붕 — x0,z0 → x1,z1, 높이 h, 재료 mat
    const wall7=(x0,z0,x1,z1,h,o)=>{ o=o||{}; const L=Math.hypot(x1-x0,z1-z0), a=Math.atan2(x1-x0,z1-z0), xm=(x0+x1)/2, zm=(z0+z1)/2, y0=o.y===undefined?-.2:o.y, th=o.th||.6; tbox(xm,y0,zm,th,h,L,o.mat||STW,2.2,a); if(o.cap!==false){ K.b(xm,y0+h,zm,th+.35,.14,L+.3,C7.RU,a); const r=new T.Mesh(boxG(th-.1,.22,L+.2),C7.GW); r.position.set(xm,y0+h+.14,zm); r.rotation.y=a; put(r); K.b(xm,y0+h+.36,zm,.24,.1,L+.2,C7.DR,a); } };
    // 담 둘레(사각) — 앞쪽 가운데 문 폭 gw 비움
    const court7=(cx,cz,w,d,h,gw,o)=>{ o=o||{}; const x0=cx-w/2,x1=cx+w/2,z0=cz-d/2,z1=cz+d/2; wall7(x0,z0,x1,z0,h,o); wall7(x0,z0,x0,z1,h,o); wall7(x1,z0,x1,z1,h,o); if(gw){ wall7(x0,z1,cx-gw/2,z1,h,o); wall7(cx+gw/2,z1,x1,z1,h,o); } else wall7(x0,z1,x1,z1,h,o); };
    // 계단(병합) — 중심 x,z, 폭 w, 앞으로 내려감(+z), 높이 hgt, 단 n, ry
    const stairs7=(x,z,w,hgt,n,ry,mat)=>{ const gs=[]; const rise=hgt/n, run=.32; for(let k=0;k<n;k++) gs.push(bx(0,0,(k+.5)*run,w,hgt-k*rise,run)); const m=merge(gs,mat||C7.ST); m.position.set(x,0,z); if(ry) m.rotation.y=ry; return m; };
    // 지형: flat=[x0,x1,z0,z1] 평탄(대지), hills=E.peaks 목록, water(x,z)→true면 물(높이 waterY), cf 색 함수(선택)
    const site7=(o)=>{ E.own(); const fl=o.flat||[-60,60,-60,60], ramp=o.ramp||90, Rr=o.R||2600;
      const dO=(x,z)=>{ const dx=Math.max(fl[0]-x,0,x-fl[1]), dz=Math.max(fl[2]-z,0,z-fl[3]); return Math.hypot(dx,dz); };
      const hf=(x,z)=>{ if(o.water&&o.water(x,z)) return (o.waterY||-.6)-1.4; const d=dO(x,z); const b=o.base?o.base(x,z):0; if(d<=0) return b-.06; let h=b+E.peaks(x,z,o.hills||[])*E.ss((d-(o.hold||10))/ramp)+(E.fbm(x*.03,z*.03,3)-.5)*(o.rough===undefined?2.2:o.rough)*E.ss(d/40); if(o.water&&o.water(x,z)) h=Math.min(h,(o.waterY||-.6)-1.4); else if(o.water) h=Math.max(h,b-.06); return h; };
      const cf=o.cf||((x,z,h,ny)=>{ const d=dO(x,z); if(d<o.near||(d<12&&!o.near)){ const n=E.fbm(x*.1,z*.1,2); return o.groundC?o.groundC(x,z,n):[.55+.05*n,.52+.04*n,.42]; } if(o.water&&o.water(x,z)) return [.46,.47,.42]; return E.mcol(x,z,h,ny,{far:o.far||600,farW:o.farW||1100,cliff:o.cliff||0}); });
      const axx=(A,ex)=>{ if(!ex) return A; const L=A.concat(ex).sort((a,b)=>a-b); return L.filter((v,i)=>i===0||v-L[i-1]>.05); }; const TR=E.terrain(0,0,0,0,axx(E.axis(Rr,o.n||150,4.2),o.xs),axx(E.axis(Rr,o.n||150,4.2),o.zs),hf,cf);
      if(o.waterY!==undefined){ const wm=new T.Mesh(new T.PlaneGeometry(Rr*2.2,Rr*2.2),E.WATER); wm.rotation.x=-Math.PI/2; wm.position.y=o.waterY; wm.receiveShadow=true; K.life.add(wm); }
      if(o.forest!==false){ const fo=o.forest||{}; E.forest(E.scatter(-(fo.R||1300),fo.R||1300,-(fo.R||1300),fo.R||1300,fo.sp||10,TR.h,(x,z,h)=>{ if(dO(x,z)<(fo.clear||30)) return false; if(o.water&&o.water(x,z)) return false; if(fo.ok&&!fo.ok(x,z,h)) return false; return h>(fo.minH===undefined?1.5:fo.minH)&&E.r()<(fo.dens||.85); },(x,z,h)=>(fo.h||9)+E.vn(x*.05,z*.05)*(fo.hv||7),(x,z,h)=>fo.kind!==undefined?fo.kind:(E.vn(x*.03+3,z*.03)<.5?1:0)),{trunks:false}); }
      return TR; };
    // 도시 블록(멀리·낮게): [x,z,w,d,h,hex] — 꼭짓점 색 한 메시
    const blocks7=(list,y0)=>{ if(!list.length) return; y0=y0||0; const n=list.length*30, P=new Float32Array(n*3), N=new Float32Array(n*3), Cc=new Float32Array(n*3); let o=0; const c=new T.Color();
      const quad=(a,b,cc,d,nx,ny,nz,k)=>{ for(const q of [a,b,cc,a,cc,d]){ P[o*3]=q[0]; P[o*3+1]=q[1]+y0; P[o*3+2]=q[2]; N[o*3]=nx; N[o*3+1]=ny; N[o*3+2]=nz; Cc[o*3]=c.r*k; Cc[o*3+1]=c.g*k; Cc[o*3+2]=c.b*k; o++; } };
      for(const [x,z,w,d,h,hex] of list){ c.set(hex).convertSRGBToLinear(); const X0=x-w/2,X1=x+w/2,Z0=z-d/2,Z1=z+d/2; quad([X0,h,Z1],[X1,h,Z1],[X1,h,Z0],[X0,h,Z0],0,1,0,1.06); quad([X0,0,Z1],[X1,0,Z1],[X1,h,Z1],[X0,h,Z1],0,0,1,.95); quad([X1,0,Z0],[X0,0,Z0],[X0,h,Z0],[X1,h,Z0],0,0,-1,.9); quad([X1,0,Z1],[X1,0,Z0],[X1,h,Z0],[X1,h,Z1],1,0,0,.86); quad([X0,0,Z0],[X0,0,Z1],[X0,h,Z1],[X0,h,Z0],-1,0,0,.86); }
      const g=new T.BufferGeometry(); g.setAttribute('position',new T.BufferAttribute(P,3)); g.setAttribute('normal',new T.BufferAttribute(N,3)); g.setAttribute('color',new T.BufferAttribute(Cc,3)); const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.9})); m.receiveShadow=true; m.castShadow=false; K.life.add(m); return m; };
    // 육축(돌 기단 문) — 폭 W·깊이 D·높이 H, 홍예 목록 [[x중심, 폭, 높이(꼭대기)]] — 정면 +z, 질감 UV를 tm m 단위로
    const yukchuk7=(x0,z0,W,D,H,arches,o)=>{ o=o||{}; const sh=new T.Shape(); sh.moveTo(-W/2,0); sh.lineTo(W/2,0); sh.lineTo(W/2,H); sh.lineTo(-W/2,H); sh.lineTo(-W/2,0);
      for(const [ax,aw,ah] of arches){ const r=aw/2, sp=ah-r; const hp=new T.Path(); hp.moveTo(ax-r,0); hp.lineTo(ax-r,sp); hp.absarc(ax,sp,r,Math.PI,0,true); hp.lineTo(ax+r,0); hp.lineTo(ax-r,0); sh.holes.push(hp); }
      const g=new T.ExtrudeGeometry(sh,{depth:D,bevelEnabled:false,curveSegments:16}); g.translate(0,0,-D/2); const uv=g.attributes.uv, pos=g.attributes.position, nrm=g.attributes.normal; const tm=o.tm||2.4;
      for(let i=0;i<uv.count;i++){ const nx=Math.abs(nrm.getX(i)), nz=Math.abs(nrm.getZ(i)); const px=pos.getX(i), py=pos.getY(i), pz=pos.getZ(i); if(nz>.5) uv.setXY(i,px/tm,py/tm); else if(nx>.5) uv.setXY(i,pz/tm,py/tm); else uv.setXY(i,px/tm,pz/tm); }
      const m=new T.Mesh(g,o.mat||ASH); m.position.set(x0,o.y||0,z0); if(o.ry) m.rotation.y=o.ry; put(m);
      // 여장(위 가장자리 낮은 담)
      if(o.parapet!==false){ const it=[]; const yy=(o.y||0)+H; for(const [cx,cz,w,d] of [[0,D/2-.3,W,.6],[0,-D/2+.3,W,.6],[W/2-.3,0,.6,D],[-W/2+.3,0,.6,D]]) it.push([x0+cx,yy,z0+cz,0,w,.9,d]); inst(boxG(1,1,1),C7.ST2,it); }
      return m; };
    // 도시 건물(창 무늬 질감) — K.life에 놓음: [x,z,w,d,h,hex,ry]
    const WINT=E.tex('k7_win',512,(g,N,rr)=>{ g.fillStyle='#e9e6df'; g.fillRect(0,0,N,N); for(let r=0;r<4;r++){ g.fillStyle='rgba(0,0,0,.05)'; g.fillRect(0,r*N/4+N/4-10,N,10); for(let c=0;c<6;c++){ const x=c*N/6+10, y=r*N/4+18; g.fillStyle=rr()<.2?'#a9b6bd':'#56626a'; g.fillRect(x,y,N/6-20,N/4-44); g.fillStyle='rgba(255,255,255,.18)'; g.fillRect(x,y,N/6-20,5); } } });
    const WM7={}; const winMat=hex=>WM7[hex]||(WM7[hex]=E.tmat(WINT,hex,{tint:hex,roughness:.85}));
    const bldg7=(list)=>{ const prev=K.cur; K.cur=K.life; for(const [x,z,w,d,h,hex,ry] of list){ tbox(x,0,z,w,h,d,winMat(hex),12,ry); K.b(x,h,z,w+.2,.5,d+.2,K.col(0x8a8780,{roughness:.9}),ry); } K.cur=prev; };
    // 도시 격자 블록 생성: 영역 밖 링(r0~r1)에 블록 — 높이 함수 hfn(x,z)
    const city7=(r0,r1,cell,hfn,ok,pal)=>{ const L=[]; let sd=19; const rr=()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; }; pal=pal||[0xb8b2a6,0xa9a49b,0xc9c2b4,0x9a958d,0xd6cfc2,0x8f9aa3,0xbfb6a4];
      for(let x=-r1;x<=r1;x+=cell) for(let z=-r1;z<=r1;z+=cell){ const d=Math.max(Math.abs(x),Math.abs(z)); if(d<r0) continue; if(ok&&!ok(x,z)) continue; const nb=1+Math.floor(rr()*3); for(let k=0;k<nb;k++){ const w=cell*(.3+rr()*.35), dd=cell*(.3+rr()*.35); const bx0=x+(rr()-.5)*(cell-w)*.8, bz0=z+(rr()-.5)*(cell-dd)*.8; L.push([bx0,bz0,w,dd,Math.max(3,hfn(bx0,bz0)*(.55+rr()*.9)),pal[Math.floor(rr()*pal.length)]]); } }
      return blocks7(L); };
    // 마을 인스턴스: 기와집·초가 단위 지붕 형상(hahoe 방식) — list [{x,z,a,w,d,k:'tile'|'th'|'thj',y,wh,rh,wall}]
    const surfG7=(fn,nu,nv)=>{ const pos=[],idx=[]; for(let j=0;j<=nv;j++) for(let i=0;i<=nu;i++){ const p=fn(i/nu,j/nv); pos.push(p[0],p[1],p[2]); } for(let j=0;j<nv;j++) for(let i=0;i<nu;i++){ const a=j*(nu+1)+i, b=a+1, c=a+nu+1, d=c+1; idx.push(a,c,b,b,c,d); } const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(pos,3)); g.setIndex(idx); g.computeVertexNormals(); return g; };
    const tileG7=(()=>{ const EE=1.8, DD=1, dt=.42, R=EE-DD*(1-dt); const g=t=>1-Math.pow(1-Math.min(1,Math.max(0,t)),1.7); const yf=(a,b)=>{ const bb=Math.abs(b)/(DD/2); const ta=Math.abs(a)>R/2?(Math.abs(a)-R/2)/(DD/2)+dt:0; return (1-g(Math.max(bb,ta)))+.12*Math.pow(Math.abs(a)/(EE/2),3)*Math.pow(bb,3); };
      const top=surfG7((u,v)=>{ const a=-EE/2+EE*u, b=-DD/2+DD*v; return [a,yf(a,b),b]; },24,10); const gs=[top]; for(const s of [-1,1]){ const sh=new T.Shape(); sh.moveTo(-dt*DD/2,1-g(dt)); sh.lineTo(0,1); sh.lineTo(dt*DD/2,1-g(dt)); const gg=new T.ShapeGeometry(sh); gg.rotateY(Math.PI/2); gg.translate(s*R/2,0,0); gs.push(gg); } const rg=new T.BoxGeometry(R+.06,.07,.05); rg.translate(0,1.0,0); gs.push(rg); return E.mergeG(gs); })();
    const thG7=(()=>{ const g=surfG7((u,v)=>{ const a=-.9+1.8*u, b=-.5+v; const q=Math.pow(Math.pow(Math.abs(a/.9),4)+Math.pow(Math.abs(b/.5),4),.25); return [a,Math.max(0,Math.pow(Math.max(0,1-q),.45))-.04,b]; },26,14); g.computeVertexNormals(); return g; })();
    const village7=(list,o)=>{ o=o||{}; const wT=[],wM=[],rT=[],rH=[],sT=[],dm=[],pp=[]; list.forEach(h=>{ const y=h.y||0; const ww=Math.max(1,h.w-1.0), dd=Math.max(1,h.d-1.2); const wh=h.wh||(h.k==='tile'?2.6:2.1), rh=h.rh||(h.k==='tile'?2.5:1.7);
        (h.k==='tile'?wT:wM).push([h.x,y+.45,h.z,h.a,ww,wh,dd]); sT.push([h.x,y,h.z,h.a,h.w-.4,.45,h.d-.6]);
        if(h.k==='tile') rT.push([h.x,y+.45+wh-.15,h.z,h.a,(h.w+1.6)/1.8,rh,h.d+1.8]); else rH.push([h.x,y+.45+wh-.2,h.z,h.a,(h.w+1.0)/1.8,rh,h.d+1.0]);
        const nx=Math.sin(h.a), nz=Math.cos(h.a); for(const u of [-.25,.15]){ const ux=Math.cos(h.a)*u*ww, uz=-Math.sin(h.a)*u*ww; (h.k==='tile'?pp:dm).push([h.x+ux+nx*(dd/2+.03),y+.6,h.z+uz+nz*(dd/2+.03),h.a,1.2,1.8,.05]); } });
      const G=o.grp||null; const mk=(geo,mat,items,cast)=>inst(geo,mat,items,cast,G,true);
      mk(boxG(1,1,1),o.wallT||C7.WH,wT,true); mk(boxG(1,1,1),o.wallM||C7.MUD,wM,true); mk(boxG(1,1,1),o.base||C7.ST,sT,true); mk(tileG7,C7.GW,rT,true); mk(thG7,o.thMat||C7.TH,rH,true); mk(boxG(1,1,1),C7.WDD,dm,false); mk(boxG(1,1,1),C7.PAPER,pp,false); };
    // 담장 인스턴스: 집 둘레 돌담 — list of [x,z,a,w,d], 앞 가운데 비움
    const yardWalls7=(list,h,mat,capMat)=>{ const wl=[],cap=[]; list.forEach(([x,z,a,W,D,y])=>{ const cs=Math.cos(a), sn=Math.sin(a); const P=(lx,lz)=>[x+lx*cs+lz*sn,z-lx*sn+lz*cs]; for(const [lx,lz,w,d] of [[0,-D/2,W,.45],[-W/2,0,.45,D],[W/2,0,.45,D],[-W*.3,D/2,W*.4,.45],[W*.3,D/2,W*.4,.45]]){ const [px,pz]=P(lx,lz); wl.push([px,(y||0)-.2,pz,a,w,h+.2,d]); if(capMat) cap.push([px,(y||0)+h,pz,a,w+.2,.2,d+.3]); } }); inst(boxG(1,1,1),mat||C7.ST,wl); if(capMat) inst(boxG(1,1,1),capMat,cap); };
    // ===== K5 추가 키트(이 build 안에서만): 풍판·하앙·나부상·휜 기둥·홍살문·담 인스턴스·육각 정자·둥근 문·탑 =====
    const INV=new T.MeshBasicMaterial({visible:false});
    const cbx=()=>new T.BoxGeometry(1,1,1);
    // 맞배 풍판(박공 양끝 널) — hall7 결과 o, 처마 ov
    const pung7=(o,ov,mat)=>{ const prev=K.cur; K.cur=o.g; const DD=o.D+2*ov, H=o.rh, ye=o.ye, w=DD/2*.8; const gs=[];
      for(const s of [-1,1]){ const sh=new T.Shape(); sh.moveTo(-w,ye-.75); sh.lineTo(w,ye-.75); for(let k=0;k<=12;k++){ const b=w-2*w*k/12, t=Math.abs(b)/(DD/2); sh.lineTo(b,ye+H*Math.pow(1-t,1.7)-.45); } sh.closePath();
        const g=new T.ExtrudeGeometry(sh,{depth:.08,bevelEnabled:false}); g.rotateY(Math.PI/2); g.translate(s*(o.L/2+ov-.45),0,0); gs.push(g); }
      merge(gs,mat||C7.WDD); K.cur=prev; };
    // 홍살문: 중심 x,z, ry, 폭 w, 높이 h
    const hong7=(x,z,ry,w,h,grp)=>{ const gs=[]; const P=(g)=>{ g.rotateY(ry||0); g.translate(x,0,z); gs.push(g); }; for(const s of [-1,1]){ const g=new T.CylinderGeometry(.16,.18,h+.4,8); g.translate(s*w/2,(h+.4)/2,0); P(g); } P(bx(0,h-.25,0,w+.6,.22,.22)); P(bx(0,h-1.55,0,w+.2,.18,.2)); const n=Math.round(w/.32); for(let k=1;k<n;k++){ P(bx(-w/2+w*k/n,h-1.55,0,.05,1.5,.05)); } const m=merge(gs,C7.RED,true,grp); return m; };
    // 담(인스턴스): segs [x0,z0,x1,z1], 높이 h, 몸 재료 mat
    const wallsI=(segs,h,mat,o)=>{ o=o||{}; const th=o.th||.6, y0=o.y===undefined?-.2:o.y; const W=[],Cp=[],Tl=[],Rg=[]; for(const [x0,z0,x1,z1,yy] of segs){ const L=Math.hypot(x1-x0,z1-z0), a=Math.atan2(x1-x0,z1-z0), xm=(x0+x1)/2, zm=(z0+z1)/2, y=yy===undefined?y0:yy; W.push([xm,y,zm,a,th,h+.2,L]); Cp.push([xm,y+h+.2,zm,a,th+.35,.12,L+.3]); Tl.push([xm,y+h+.32,zm,a,th-.1,.2,L+.2]); Rg.push([xm,y+h+.52,zm,a,.22,.1,L+.2]); }
      inst(boxG(1,1,1),mat||C7.WH,W,true,o.grp); inst(boxG(1,1,1),C7.RU,Cp,false,o.grp); inst(boxG(1,1,1),C7.GW,Tl,true,o.grp); inst(boxG(1,1,1),C7.DR,Rg,false,o.grp); };
    // 사각 둘레 담 세그먼트(앞 +z 가운데 gw 비움)
    const rectSegs=(cx,cz,w,d,gw,y)=>{ const x0=cx-w/2,x1=cx+w/2,z0=cz-d/2,z1=cz+d/2; const L=[[x0,z0,x1,z0,y],[x0,z0,x0,z1,y],[x1,z0,x1,z1,y]]; if(gw){ L.push([x0,z1,cx-gw/2,z1,y]); L.push([cx+gw/2,z1,x1,z1,y]); } else L.push([x0,z1,x1,z1,y]); return L; };
    // 육각 정자: 중심, 바닥 높이 y, 반지름 r, 기둥 h
    const hexPav=(x,y,z,r,h,o)=>{ o=o||{}; const posts=[]; for(let k=0;k<6;k++){ const a=k*Math.PI/3; posts.push([x+r*Math.cos(a),y+.5,z+r*Math.sin(a)]); } const fl=new T.CylinderGeometry(r+.35,r+.5,.5,6); fl.translate(x,y+.25,z); merge([fl],C7.GRAN,true); inst(cylG(.14,h,8,.13),o.col||C7.WD,posts,true);
      const rf=new T.ConeGeometry(r+1.25,h*.62,6,1,true); rf.translate(x,y+.5+h+h*.31-.1,z); merge([rf],C7.GW,true); const un=new T.ConeGeometry(r+1.2,h*.55,6); un.translate(x,y+.5+h+h*.27-.2,z); merge([un],C7.RU,false); const fn=new T.CylinderGeometry(.08,.2,.7,6); fn.translate(x,y+.5+h+h*.62-.1,z); merge([fn],C7.DR); };
    // 석탑 n층: 중심 x,z, 바닥 한 변 w0, 층 높이 hs, 체감 k
    const pagoda=(x,z,n,w0,hs,k,mat,y0)=>{ const gs=[]; let y=y0||0; gs.push(bx(x,y,z,w0*1.5,.7,w0*1.5)); y+=.7; gs.push(bx(x,y,z,w0*1.25,.9,w0*1.25)); y+=.9; for(let i=0;i<n;i++){ const w=w0*Math.pow(k,i); gs.push(bx(x,y,z,w*.78,hs*.62,w*.78)); y+=hs*.62; gs.push(bx(x,y,z,w*1.12,hs*.12,w*1.12)); gs.push(bx(x,y+hs*.12,z,w*.9,hs*.1,w*.9)); y+=hs*.22; } const sp=new T.CylinderGeometry(.06,.14,hs*1.6,6); sp.translate(x,y+hs*.8,z); gs.push(sp); merge(gs,mat||C7.GRAN,true); return y; };
    // ===== B 근대 키트(이 build 안에서만): 벽돌·화강석 질감 · 서양식 모임지붕(hipG) · 아치 벽(archWall) · 창 줄(winsB) =====
    const BRKT=E.tex('kB_brick',512,(g,N,rr)=>{ g.fillStyle='#d9d2c4'; g.fillRect(0,0,N,N); const rh=N/16, bw=N/8; for(let r=0;r<16;r++){ const off=(r%2)*bw/2; for(let c=-1;c<9;c++){ const x=c*bw+off; const t=rr(); g.fillStyle=t<.3?'#9a4632':t<.6?'#a9533b':t<.85?'#8d3f2d':'#b5634a'; g.fillRect(x+2,r*rh+2,bw-4,rh-4); g.fillStyle='rgba(0,0,0,.08)'; g.fillRect(x+2,r*rh+rh-5,bw-4,3); } } for(let i=0;i<3000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.06)':'rgba(0,0,0,.08)'; g.fillRect(rr()*N,rr()*N,1.5,1.5); } });
    const ASHT=E.tex('kB_ashlar',512,(g,N,rr)=>{ g.fillStyle='#d4cfc4'; g.fillRect(0,0,N,N); const rh=N/6; for(let r=0;r<6;r++){ let x=-rr()*N/3; while(x<N){ const w=N/5+rr()*N/5; const t=rr(); g.fillStyle=t<.3?'#dcd7cc':t<.6?'#cfc9bd':t<.85?'#d6d1c6':'#c7c1b4'; for(const ox of [0,N]) g.fillRect(ox+x+2,r*rh+2,w-3,rh-3); x+=w; } g.fillStyle='rgba(60,55,48,.35)'; g.fillRect(0,r*rh,N,2); } for(let i=0;i<6000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.08)':'rgba(40,36,30,.08)'; g.fillRect(rr()*N,rr()*N,1.3,1.3); } });
    const RUST=E.tex('kB_rust',512,(g,N,rr)=>{ g.fillStyle='#cdc7ba'; g.fillRect(0,0,N,N); const rh=N/4; for(let r=0;r<4;r++){ g.fillStyle=r%2?'#d3cdc1':'#c9c3b6'; g.fillRect(0,r*rh+6,N,rh-12); g.fillStyle='rgba(50,45,38,.55)'; g.fillRect(0,r*rh,N,5); g.fillStyle='rgba(255,255,255,.25)'; g.fillRect(0,r*rh+6,N,3); } for(let i=0;i<6000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.08)':'rgba(40,36,30,.08)'; g.fillRect(rr()*N,rr()*N,1.3,1.3); } });
    const SLT=E.tex('kB_slate',256,(g,N,rr)=>{ g.fillStyle='#3d4247'; g.fillRect(0,0,N,N); const rh=N/10; for(let r=0;r<10;r++){ const off=(r%2)*N/16; for(let c=-1;c<9;c++){ g.fillStyle=rr()<.5?'#474d53':'#41464c'; g.fillRect(c*N/8+off+1,r*rh+1,N/8-2,rh-2); } g.fillStyle='rgba(0,0,0,.35)'; g.fillRect(0,r*rh+rh-2,N,2); } });
    const MB={BRK:E.tmat(BRKT,0x9a4a36,{tint:0xffffff}),ASH:E.tmat(ASHT,0xd2ccc0,{tint:0xffffff,roughness:.9}),RUS:E.tmat(RUST,0xcbc5b8,{tint:0xffffff,roughness:.92}),SL:E.tmat(SLT,0x41464c,{tint:0xffffff,roughness:.75}),
      STN:K.col(0xd8d2c5,{roughness:.88}),STD:K.col(0xb9b2a4,{roughness:.9}),WHT:K.col(0xefebe2,{roughness:.9}),GL:K.col(0x2c3640,{roughness:.25,metalness:.2}),GLF:K.col(0x55636c,{roughness:.3,metalness:.15}),FR:K.col(0xe9e4d8,{roughness:.8}),FRD:K.col(0x4a3d33,{roughness:.8}),CU:K.col(0x4d6a62,{roughness:.6,metalness:.25}),CUD:K.col(0x3a4440,{roughness:.6,metalness:.2}),IRON:K.col(0x2a2c2e,{roughness:.6,metalness:.3}),ASP:K.col(0x5b5d5f,{roughness:.95}),PAV:K.col(0xa9a397,{roughness:.95}),GRS:K.col(0x6e8a4c,{roughness:1}),CLK:K.col(0xf4f1e8,{roughness:.6}),GOLD:K.col(0xc9a24a,{roughness:.45,metalness:.5})};
    // 서양식 모임지붕(직선 평면) — 바닥 중심 x,z, 처마 높이 y, 폭 w(x)·깊이 d(z)·높이 h; w=d면 사모
    const hipG=(w,d,h)=>{ const sw=d>w; const L=sw?d:w, S=sw?w:d, R=Math.max(0,L-S); const a=L/2, b=S/2, r=R/2; const P=sw?(x,y,z)=>[z,y,x]:(x,y,z)=>[x,y,z]; const v=[]; const tri=(p,q,s)=>v.push(...P(...p),...P(...q),...P(...s));
      const A=[-a,0,b],B=[a,0,b],Cq=[a,0,-b],D=[-a,0,-b],R1=[-r,h,0],R2=[r,h,0];
      tri(A,B,R2); tri(A,R2,R1); tri(Cq,D,R1); tri(Cq,R1,R2); tri(B,Cq,R2); tri(D,A,R1);
      const g=new T.BufferGeometry(); const arr=new Float32Array(v); if(sw){ for(let i=0;i<arr.length;i+=9){ const t=[arr[i+3],arr[i+4],arr[i+5]]; arr[i+3]=arr[i+6]; arr[i+4]=arr[i+7]; arr[i+5]=arr[i+8]; arr[i+6]=t[0]; arr[i+7]=t[1]; arr[i+8]=t[2]; } } g.setAttribute('position',new T.BufferAttribute(arr,3)); const uv=new Float32Array(arr.length/3*2); for(let i=0;i<arr.length/3;i++){ uv[i*2]=(arr[i*3]+arr[i*3+2]*.7)/3; uv[i*2+1]=(arr[i*3+1]*1.4+Math.abs(arr[i*3+2])*.3)/3; } g.setAttribute('uv',new T.BufferAttribute(uv,2)); g.computeVertexNormals(); return g; };
    const hip=(x,y,z,w,d,h,mat,ry)=>{ const m=new T.Mesh(hipG(w,d,h),mat||MB.SL); m.position.set(x,y,z); if(ry) m.rotation.y=ry; return put(m); };
    // 아치 구멍 벽(압출) — 중심 x,z, 바닥 y, 폭 W·높이 H·두께 D, arches [[cx, 폭, 꼭대기 높이, 바닥 높이, pointed]] — 정면 +z(ry로 회전)
    const archWall=(x,y,z,W,H,D,arches,mat,ry,tm)=>{ const sh=new T.Shape(); sh.moveTo(-W/2,0); sh.lineTo(W/2,0); sh.lineTo(W/2,H); sh.lineTo(-W/2,H); sh.lineTo(-W/2,0);
      for(const [ax,aw,ah,ab,pt] of (arches||[])){ const r=aw/2, b=ab||0; const hp=new T.Path(); if(pt){ const sp=ah-aw*.75; hp.moveTo(ax-r,b); hp.lineTo(ax-r,sp); hp.quadraticCurveTo(ax-r,sp+aw*.5,ax,ah); hp.quadraticCurveTo(ax+r,sp+aw*.5,ax+r,sp); hp.lineTo(ax+r,b); hp.lineTo(ax-r,b); } else { const sp=ah-r; hp.moveTo(ax-r,b); hp.lineTo(ax-r,sp); hp.absarc(ax,sp,r,Math.PI,0,true); hp.lineTo(ax+r,b); hp.lineTo(ax-r,b); } sh.holes.push(hp); }
      const g=new T.ExtrudeGeometry(sh,{depth:D,bevelEnabled:false,curveSegments:10}); g.translate(0,0,-D/2); const uv=g.attributes.uv, pos=g.attributes.position, nrm=g.attributes.normal; tm=tm||2.4;
      for(let i=0;i<uv.count;i++){ const nx=Math.abs(nrm.getX(i)), nz=Math.abs(nrm.getZ(i)); const px=pos.getX(i), py=pos.getY(i), pz=pos.getZ(i); if(nz>.5) uv.setXY(i,px/tm,py/tm); else if(nx>.5) uv.setXY(i,pz/tm,py/tm); else uv.setXY(i,px/tm,pz/tm); }
      const m=new T.Mesh(g,mat); m.position.set(x,y,z); if(ry) m.rotation.y=ry; return put(m); };
    // 창 줄(인스턴스) — 면 위 창: list [x,y,z,ry,w,h] → 어두운 유리(살짝 들어감) + 밝은 창틀 + 창턱
    const winsB=(list,o)=>{ o=o||{}; const gl=[],fr=[],sl=[],ln=[]; const dp=o.dp||.12; list.forEach(([x,y,z,ry,w,h])=>{ const s=Math.sin(ry||0), c=Math.cos(ry||0); const off=(k)=>[x+s*k,z+c*k];
        const [gx,gz]=off(.02); gl.push([gx,y,gz,ry||0,w,h,.06]); const [fx,fz]=off(dp*.5); if(o.transom!==false) fr.push([fx,y+h*.62,fz,ry||0,w,.08,.06]); if(w>1.0) fr.push([fx,y,fz,ry||0,.07,h,.06]);
        if(o.sill!==false){ const [sx,sz]=off(dp+.06); sl.push([sx,y-.14,sz,ry||0,w+.3,.14,.22]); }
        if(o.lintel){ const [lx,lz]=off(dp+.04); ln.push([lx,y+h,lz,ry||0,w+.5,o.lintel,.16]); } });
      const b1=boxG(1,1,1); inst(b1,o.glass||MB.GL,gl,false,o.grp); inst(b1,o.frame||MB.FR,fr,false,o.grp); if(sl.length) inst(b1,o.sillMat||MB.STN,sl,false,o.grp); if(ln.length) inst(b1,o.lintelMat||MB.STN,ln,false,o.grp); };
    // 사람(작게) — 배경 생동감: [x,z,ry]
    const peopleB=(list,y)=>{ const it=list.map(([x,z,ry],i)=>[x,y||0,z,ry||0,.5,1.7,.35]); inst(boxG(1,1,1),K.M.people||K.col(0x6b6e74),it,true,K.life); };
    // ===== K7 B 추가: 면 UV · 박공지붕(벽 삼각 + 지붕 판 둘) · 쇠창살 =====
    const uvP=(g,tm)=>{ const uv=g.attributes.uv,pos=g.attributes.position,nrm=g.attributes.normal; for(let i=0;i<uv.count;i++){ const nx=Math.abs(nrm.getX(i)),ny=Math.abs(nrm.getY(i)),nz=Math.abs(nrm.getZ(i)); const px=pos.getX(i),py=pos.getY(i),pz=pos.getZ(i); if(ny>=nx&&ny>=nz) uv.setXY(i,px/tm,pz/tm); else if(nz>nx) uv.setXY(i,px/tm,py/tm); else uv.setXY(i,pz/tm,py/tm); } };
    const gableRoof=(x,y,z,L,S,h,wm,rm,ry,ov)=>{ ov=ov===undefined?.6:ov; const g=new T.Group(); const sh=new T.Shape(); sh.moveTo(-S/2,0); sh.lineTo(S/2,0); sh.lineTo(0,h); sh.lineTo(-S/2,0); const pg=new T.ExtrudeGeometry(sh,{depth:L,bevelEnabled:false}); pg.translate(0,0,-L/2); pg.rotateY(Math.PI/2); uvP(pg,2.4); g.add(new T.Mesh(pg,wm));
      const a=Math.atan2(h,S/2), sl=Math.hypot(S/2,h)+ov/Math.cos(a); for(const s of [-1,1]){ const sg=new T.BoxGeometry(L+2*ov,.18,sl); uvP(sg,3); const m=new T.Mesh(sg,rm); const ez=s*(S/2+ov), ey=-ov*Math.tan(a); m.position.set(0,(ey+h)/2+.1*Math.cos(a),ez/2+s*.1*Math.sin(a)); m.rotation.x=s*a; g.add(m); }
      g.position.set(x,y,z); g.rotation.y=ry||0; g.traverse(m=>{ if(m.isMesh){ m.castShadow=true; m.receiveShadow=true; } }); (K.cur||K.layer(0)).add(g); return g; };

    K.layer(0);
    { const L=K.life; L.children.forEach(o=>{ if(Math.hypot(o.position.x,o.position.z)<40) o.visible=false; }); }
    // 비탈: 북서쪽(-z,-x)이 높고 앞(+z)으로 내려감 — 대지는 평탄
    const TR=site7({flat:[-24,26,-24,22],R:2200,ramp:220,base:(x,z)=>{ const t=-(z+24)*.08-(x+24)*.03; return Math.max(-14,Math.min(14,t<0?t:t*.4)); },hills:[[-700,-900,700,500,320,1.3],[400,-1200,600,500,260,1.3]],rough:1,
      groundC:(x,z,n)=>[.5+.03*n,.5+.03*n,.42],forest:{R:1800,sp:14,minH:40,clear:300,dens:.6,h:9,hv:5}});
    const JT=E.tex('kB15_jtile',256,(g,N,rr)=>{ g.fillStyle='#4a4d52'; g.fillRect(0,0,N,N); const rh=N/8, cw=N/10; for(let r=0;r<8;r++){ for(let c=0;c<10;c++){ const v=70+Math.floor(rr()*22); g.fillStyle=`rgb(${v},${v+3},${v+8})`; g.fillRect(c*cw+1,r*rh+1,cw-2,rh-3); } g.fillStyle='#2c2e32'; g.fillRect(0,r*rh+rh-3,N,3); } });
    const TILE=E.tmat(JT,0x4a4d52,{tint:0xffffff,roughness:.7}), BRK=E.tmat(E.tex('kB_brick',512,()=>{}),0x8e4a38,{tint:0xc9a99e});
    const TRIM=K.col(0xe8e3d6,{roughness:.85}), RIDGE=K.col(0x2e3034,{roughness:.6}), WD=K.col(0x4d3b2d,{roughness:.85});
    const jroof=(cx,ye,cz,E0,D,H,dt,sw)=>roofHF(cx,ye,cz,E0,D,H,{dt,mat:TILE,under:WD,sori:0,thk:.2,swap:!!sw,rmat:RIDGE,rw:.45,rh:.32,gmat:BRK});
    const B0=1.2, H1=3.6, H2=3.4, YE=B0+H1+H2;
    // 지하층 노출 기단(화강석)
    tbox(-1,-.2,-4,18.6,B0+.2,9.6,MB.ASH,2.4); tbox(-6,-.2,-9,8.6,B0+.2,10.6,MB.ASH,2.4); tbox(7.5,-.2,2.6,6.6,B0+.2,5.2,MB.ASH,2.4);
    // 본채(동서로 긴 2층) · 안채 날개(뒤로) · 오른쪽 앞 돌출(현관·응접실)
    tbox(-1,B0,-4,18,H1+H2,9,BRK,2.4);
    tbox(-6,B0,-9,8,H1+H2,10,BRK,2.4);
    tbox(7.5,B0,2.4,6,H1+H2,4.8,BRK,2.4);
    for(const [x,z,w,d] of [[-1,-4,18,9],[-6,-9,8,10],[7.5,2.4,6,4.8]]){ K.b(x,B0+H1-.15,z,w+.16,.3,d+.16,TRIM); K.b(x,B0-.05,z,w+.2,.25,d+.2,TRIM); }
    // 지붕: 본채 모임지붕 · 안채 모임지붕(뒤로) · 돌출부 박공(앞으로 박공면)
    hip(-1,YE,-4,19.8,10.8,3.6,TILE); hip(-6,YE,-10.2,9.8,11.4,3.3,TILE);
    for(const [x,z,w,d] of [[-1,-4,19.8,10.8],[-6,-10.2,9.8,11.4]]) K.b(x,YE-.22,z,w,.24,d,WD);
    gableRoof(7.5,YE,2.4,6.8,6.0,2.9,BRK,TILE,Math.PI/2,.45);
    K.b(7.5,YE-.22,2.4,6.9,.24,5.6,WD);
    // 굴뚝 2(추정)
    K.b(-6.5,YE,-5,.9,4.0,.9,BRK); K.b(3.5,YE,-6.5,.9,3.6,.9,BRK);
    // 창(흰 창틀 오르내리창)
    const W=[];
    for(const x of [-8.5,-5,-1.5,2]){ W.push([x,B0+.9,.5,0,1.4,2.0]); W.push([x,B0+H1+.7,.5,0,1.4,1.9]); }
    for(const y of [B0+.9,B0+H1+.7]){ W.push([6.1,y,4.8,0,1.3,y>3?1.9:2.0]); W.push([8.9,y,4.8,0,1.3,y>3?1.9:2.0]); W.push([10.5,y,1.6,Math.PI/2,1.3,1.9]); W.push([-10,y,-5,-Math.PI/2,1.3,1.9]); W.push([-10,y,-11,-Math.PI/2,1.3,1.9]); W.push([-2,y,-14,Math.PI,1.3,1.9]); W.push([4,y,-8.5,Math.PI,1.3,1.9]); W.push([8,y,-4,Math.PI/2,1.3,1.9]); }
    winsB(W,{frame:TRIM,sillMat:TRIM,lintel:.18,transom:true});
    // 현관: 돌출부 동쪽 옆, 작은 차양 + 계단
    { const ex=11.0, ez=.4; K.b(ex-.3,B0,ez,.12,2.6,1.6,WD); K.b(ex+.9,B0+2.7,ez,2.0,.18,2.6,TRIM); for(const s of [-1,1]) K.b(ex+1.7,B0,ez+s*1.1,.22,2.7,.22,TRIM); stairs7(ex+.7,ez,2.2,B0,5,Math.PI/2,MB.STN); }
    // 1층 앞 툇마루 같은 유리 베란다(2층 앞 다다미방 앞 — 추정 생략)
    K.layer(1);
    { const prev=K.cur; K.cur=K.life;
      // 앞마당 잔디·길, 붉은 벽돌 담장, 대문
      flat7(0,13,46,14,.03,MB.GRS,4); flat7(14,10,5,22,.035,MB.PAV,3); flat7(-14,-6,16,30,.03,MB.GRS,4);
      const BW=E.tmat(E.tex('kB_brick',512,()=>{}),0x9a4a36,{tint:0xffffff});
      for(const [x0,z0,x1,z1] of [[-24,21,11.5,21],[16.5,21,26,21],[-24,-24,-24,21],[26,-24,26,21],[-24,-24,26,-24]]){ const L=Math.hypot(x1-x0,z1-z0), a=Math.atan2(x1-x0,z1-z0); tbox((x0+x1)/2,-.2,(z0+z1)/2,.4,2.0,L,BW,2.4,a); K.b((x0+x1)/2,1.8,(z0+z1)/2,.55,.14,L+.2,TRIM,a); }
      for(const s of [-1,1]) K.b(14+s*2.5,-.2,21,.7,2.6,.7,BW);
      // 전시관(옛 부산고검 검사장 관사 — 2층 벽돌, 위치·크기 추정)
      { const px=-19, pz=11; tbox(px,0,pz,9,6.4,7,BW,2.4); hip(px,6.4,pz,10,8,2.4,TILE); winsB([[px-2.4,1.0,pz+3.5,0,1.3,1.8],[px+2.4,1.0,pz+3.5,0,1.3,1.8],[px-2.4,4.0,pz+3.5,0,1.3,1.6],[px+2.4,4.0,pz+3.5,0,1.3,1.6]],{frame:TRIM,sillMat:TRIM}); }
      // 마당 나무(소나무·활엽)
      E.forest([[-8,0,17,7,1,undefined,.8],[2,0,16,6,1,undefined,.75],[20,0,15,9,0,undefined,1],[21,0,-10,10,0,undefined,1],[-20,0,-18,10,0,undefined,1],[2,0,-20,9,1,undefined,.9],[-21,0,-4,8,1,undefined,.8]],{trunks:true,cast:true,grp:K.life});
      // 부민동 도시: 비탈을 따라 놓인 건물
      const vl=[]; let s2=57; const r2=()=>{ s2=(s2*16807)%2147483647; return s2/2147483647; };
      for(let x=-420;x<=420;x+=18) for(let z=-420;z<=420;z+=18){ if(Math.abs(x)<38&&Math.abs(z)<36) continue; if(Math.abs(z-30)<6) continue; if(r2()<.15) continue; const xx=x+(r2()-.5)*5, zz=z+(r2()-.5)*5; const near=Math.hypot(xx,zz)<120; vl.push([xx,zz,9+r2()*6,8+r2()*6,(near?4:6)+r2()*(near?7:18),[0xc9c4b8,0xb7b2a8,0xa9a49b,0xd6cfc2,0x8f9aa3,0xbfb6a4][Math.floor(r2()*6)]]); }
      const vb=vl.map(v=>[v[0],v[1],v[2],v[3],v[4]+Math.max(0,TR.h(v[0],v[1])+8),v[5]]); blocks7(vb,-8);
      flat7(0,30,120,10,.04,MB.ASP,4);
      K.cur=prev; }
    tidy7(1); K.cur=null; }},
 shinsegae:{dims:"1930.10.24 미쓰코시 경성점 신관으로 개점(지하 1층·지상 4층) · 광복 뒤 동화백화점 · 1963.11 신세계백화점 · 여러 차례 증·개축으로 지금 지상 6층 규모 · 규칙적으로 늘어선 세로 창의 르네상스풍 석조 외관 · 맞은편 옛 조선은행(한국은행 화폐박물관)과 분수 광장 · 1985 신관·2005 뒤쪽 새 본관",desc:"서울 명동 입구, 한국은행 앞 분수 광장을 마주한 돌빛 건물이 신세계백화점 본점의 옛 건물이에요. 1930년 일본 미쓰코시 백화점의 경성점 신관으로 지하 1층, 지상 4층 규모로 문을 열었고, 당시 경성에서 가장 화려한 백화점이었어요. 광장 쪽으로 꺾인 모서리에 정문을 두고, 두 길을 따라 돌빛 벽에 세로로 긴 창을 규칙적으로 늘어놓은 르네상스풍 얼굴이 특징이에요. 광복 뒤 동화백화점을 거쳐 1963년 신세계백화점이 되었고, 여러 번 고치고 키워 지금은 6층 규모예요. 뒤쪽에는 2005년에 지은 큰 새 본관이 붙어 있어요.",feats:["광장 쪽으로 꺾인 모서리 정문","규칙적으로 늘어선 세로 창과 벽기둥","1층 돌 기단과 위 처마 돌림띠","옛 미쓰코시 경성점(1930)에서 이어진 백화점","앞 분수 광장 건너 옛 조선은행과 마주 봄"],see:["분수 광장에서 본 모서리 정면","남대문로를 따라 이어지는 세로 창 줄","광장 둘레 옛 은행 건물과의 짝"],plan:{"w":110,"d":110,"walls":[[-30,-42,30,40]],"notes":[[0,-10,"본관(옛 미쓰코시)"],[0,30,"분수 광장"],[-20,-40,"2005 새 본관"]],"grid":6},sec:{"h":30,"d":50,"steps":1},eye:{"az":1.57,"el":0.07,"dist":1.05,"cy":11,"cx":0,"cz":-8},thumb:{"c":[0,-12],"y":12,"r":72,"az":1.5,"el":0.16},build(K){
// 출처: 경향신문 2015-06-09 「국내 최초 백화점 논란···신세계 '뿌리'는 미쓰코시?」(1930.10.24 지금 본점 자리에 지하 1층·지상 4층 미쓰코시 백화점, 1906 미쓰코시 오복점, 1929 백화점 승격 뒤 이듬해 신관); 비즈한국 「[근대 건축 이야기] …」(1930 미쓰코시 경성점 개관, 규칙적으로 늘어선 수직 창의 르네상스 양식, 봉 마르셰·해러즈를 본떴다는 설, 처음 지하 1·지상 4층 → 증·개축으로 지상 6층); 한국민족문화대백과 「신세계백화점」(1930.9 지금 장소로 이전, 광복 뒤 동화백화점, 1963.11 신세계백화점, 1985.9 신관, 1986.9 본점 전관); 서울시 미디어허브 「영화 '암살'의 주인공이 본 경성…」(맞은편 조선은행)
// 추정: 평면 크기(남대문로 쪽 약 60 m·옆 약 50 m)·모서리 깎은 폭, 층고, 벽기둥 간격, 창 크기·개수, 증축 5·6층의 물러난 정도·재료, 돌 색, 2005 새 본관 크기·높이(덩어리로만), 광장·분수 크기, 옛 조선은행·주변 건물 위치·크기, 방위(모서리 정문을 +z로)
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
      if(dt>0){ for(const s of [-1,1]){ const a=s*R/2; K.surf((u,v)=>{ const b=-dt*DD/2+dt*DD*u; const yt=yf(a-s*.02,b), yb=y0-thk; return P(a-s*.05,b,yb+(yt-yb)*v); },12,1,o.gmat||um); } }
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
      const tmat=(t,hex,o)=>{ const m=new TT.MeshStandardMaterial(Object.assign({color:t?0xffffff:hex,map:t||null,roughness:.95},o||{})); m.color.convertSRGBToLinear(); if(t&&o&&o.tint) m.color.setHex(o.tint).convertSRGBToLinear(); return m; };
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
    // ===== K7 한옥·도시 키트(이 build 안에서만): 재료 · 전각(hall7) · 담(wall7) · 지형(site7) · 도시 블록(blocks7) · 마을 인스턴스(village7) =====
    const C7={WD:K.col(0x7a5f47,{roughness:.88}),WDL:K.col(0x9c7d5c,{roughness:.88}),WDD:K.col(0x55432f,{roughness:.9}),WH:K.col(0xece5d4,{roughness:.97}),PAPER:K.col(0xf1ead8,{roughness:.95}),RED:K.col(0x8a3a2a,{roughness:.82}),GRN:K.col(0x2e6a5c,{roughness:.8}),BLU:K.col(0x2d5470,{roughness:.8}),YEL:K.col(0xc9a24a,{roughness:.8}),GW:K.M.giwa,RU:K.col(0x5c4b3c),RUD:K.col(0x356a60,{roughness:.85}),DR:K.col(0x2d2b28),ST:K.col(0xaaa395,{roughness:.95}),ST2:K.col(0x8c8679,{roughness:.95}),GRAN:K.col(0xc7c2b6,{roughness:.9}),MUD:K.col(0xb99f7a,{roughness:1}),TH:K.col(0xbfa36c,{roughness:1}),BRK:K.col(0x8e4a35,{roughness:.9}),CONC:K.col(0xb9b5ad,{roughness:.9}),BAS:K.col(0x4a4642,{roughness:.95}),ASP:K.col(0x55575a,{roughness:.95}),GRS:K.col(0x6f8a4e,{roughness:1})};
    const STW=E.tmat(E.wallTex('k7_wall','#6a5d4c',['#9b8f7c','#a99c86','#8b7f6c','#b3a58e','#7f7563','#c0b39a'],56,46,110),0xa59a86,{tint:0xdcd2c0});
    const ASH=E.tmat(E.wallTex('k7_ash','#8e8a82',['#c9c4b8','#bdb8ac','#d3cec2','#b4afa3'],120,160,260),0xc7c2b6,{tint:0xe6e1d6}); // 다듬은 화강석(장대석)
    const BASW=E.tmat(E.wallTex('k7_bas','#2c2a28',['#4a4642','#555049','#3f3b37','#5d5851'],50,40,90),0x4a4642,{tint:0xbdb7ad}); // 제주 현무암 돌담
    const MAS=E.tmat(E.masTex(),0xd2c6a6,{tint:0xd9cdb2});
    const tm7=(key,draw,base)=>{ const t=E.tex(key,256,draw); const m=new T.MeshStandardMaterial({map:t,roughness:.9}); if(!t) m.color.setHex(base).convertSRGBToLinear(); return m; };
    C7.DOOR=tm7('h18_door',(g,N)=>{ g.fillStyle='#e9e1cc'; g.fillRect(0,0,N,N); g.fillStyle='#5f4b37'; const lw=N/4; for(let l=0;l<4;l++){ const x0=l*lw; g.fillRect(x0,0,7,N); g.fillRect(x0+lw-7,0,7,N); for(let x=x0+14;x<x0+lw-10;x+=9) g.fillRect(x,0,2.6,N); for(const y0 of [10,N*.47,N-34]) for(let k=0;k<3;k++) g.fillRect(x0,y0+k*8,lw,2.6); g.fillRect(x0,0,lw,7); g.fillRect(x0,N-7,lw,7); } },0xcbbfa4);
    C7.PAN=tm7('h18_pan',(g,N)=>{ g.fillStyle='#6d5640'; g.fillRect(0,0,N,N); for(let x=0;x<N;x+=N/7){ g.fillStyle='rgba(0,0,0,.25)'; g.fillRect(x,0,2,N); } g.fillStyle='#3e3126'; g.fillRect(N/2-2,0,4,N); for(const y of [N*.18,N*.8]) g.fillRect(0,y,N,9); g.fillStyle='#b8a27a'; g.beginPath(); g.arc(N/2-14,N/2,5,0,7); g.arc(N/2+14,N/2,5,0,7); g.fill(); },0x6d5640);
    C7.DANT=tm7('h18_dan',(g,N)=>{ g.fillStyle='#4f8a74'; g.fillRect(0,0,N,N); g.fillStyle='#2f5f86'; g.fillRect(0,0,N,N*.16); g.fillRect(0,N*.84,N,N*.16); for(const x0 of [0,N*.62]){ const cs=['#b8432e','#f1ead7','#2f5f86','#f1ead7','#b8432e','#e0b54c']; cs.forEach((c,i)=>{ g.fillStyle=c; g.fillRect(x0+i*N*.05,N*.16,N*.035,N*.68); }); g.fillStyle='#e9c25a'; g.beginPath(); g.arc(x0+N*.33,N/2,N*.13,0,7); g.fill(); g.fillStyle='#b8432e'; g.beginPath(); g.arc(x0+N*.33,N/2,N*.06,0,7); g.fill(); } },0x4f8a74);
    // 렌더러가 build 뒤에 K.life에 더하는 기본 소품(벤치·볼라드·일반 나무, keep=0이면 사람까지) 숨김 — build 맨 끝에서 부를 것
    const tidy7=keep=>{ const L=K.life, add0=L.add; L.add=function(...a){ a.forEach(o=>{ if(keep&&o.isMesh&&!o.isInstancedMesh&&o.material===K.M.people) return; o.visible=false; }); return add0.apply(this,a); }; };
    const lay7=i=>{ K.layer(i); };
    // 질감 바닥판(UV를 크기에 맞춤) — y는 윗면
    const flat7=(x,z,w,d,y,mat,tm,ry)=>{ const g=new T.PlaneGeometry(w,d); g.rotateX(-Math.PI/2); const uv=g.attributes.uv; for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*w/(tm||4),uv.getY(i)*d/(tm||4)); const m=new T.Mesh(g,mat); m.position.set(x,y,z); if(ry) m.rotation.y=ry; m.receiveShadow=true; (K.cur||K.layer(0)).add(m); return m; };
    // 전각 한 채 — o: x,z,ry,layer,bays[],dbays[],y0(기단 높이),bm(기단 여유),H(기둥),roof('p' 팔작·'m' 맞배·'u' 우진각),rh,ov(처마),dan(단청),dapo,fill(side,i)→'door'|'win'|'wall'|'open'|'board',lift(누마루 높이),sqLow(아래 돌기둥),inner,up{…윗층},parent,yb
    const hall7=(o)=>{ const g=new T.Group(); g.position.set(o.x||0,0,o.z||0); g.rotation.y=o.ry||0; (o.parent||K.layer(o.layer===undefined?1:o.layer)).add(g); const prev=K.cur; K.cur=g;
      const bays=o.bays||[3,3,3], db=o.dbays||[2.4,2.4]; const L=bays.reduce((a,b)=>a+b,0), D=db.reduce((a,b)=>a+b,0);
      const xs=[-L/2]; bays.forEach(b=>xs.push(xs[xs.length-1]+b)); const zs=[-D/2]; db.forEach(b=>zs.push(zs[zs.length-1]+b));
      const y0=o.y0===undefined?.6:o.y0, H=o.H||3, bm=o.bm===undefined?1.1:o.bm, dan=!!o.dan, r=o.cr||.17;
      const COL=o.colMat||(dan?C7.RED:C7.WD), BEAM=o.beamMat||(dan?C7.GRN:C7.WDD);
      let yb=o.yb!==undefined?o.yb:y0;
      if(o.yb===undefined&&!o.noBase&&y0>0){ tbox(0,-.5,0,L+2*bm,y0+.5-.08,D+2*bm,o.baseMat||STW,2.4); K.b(0,y0-.08,0,L+2*bm+.06,.08,D+2*bm+.06,o.capMat||C7.ST2); }
      const cols=[]; for(let i=0;i<xs.length;i++) for(let j=0;j<zs.length;j++){ const edge=i===0||j===0||i===xs.length-1||j===zs.length-1; if(edge||o.inner) cols.push([xs[i],zs[j],edge]); }
      if(o.yb===undefined&&o.chos!==false) inst(cylG(r*1.65,.22,8,r*1.45),C7.ST,cols.map(c=>[c[0],yb,c[1]]));
      const c0=o.yb===undefined?.22:0;
      if(o.lift){ const lc=cols.map(c=>[c[0],yb+c0,c[1]]); if(o.sqLowEdge){ const ed=[],inn=[]; cols.forEach((c,i)=>(c[2]?ed:inn).push(lc[i])); inst(boxG(r*2.8,o.lift-c0,r*2.8),o.lowMat||C7.GRAN,ed); inst(cylG(r*1.45,o.lift-c0,14,r*1.45),o.lowMat||C7.GRAN,inn); } else if(o.sqLow) inst(o.lowRound?cylG(r*1.3,o.lift-c0,12,r*1.2):boxG(r*2.8,o.lift-c0,r*2.8),o.lowMat||C7.GRAN,lc); else inst(cylG(r*1.05,o.lift-c0,10,r),COL,lc);
        K.b(0,yb+o.lift,0,L+.5,.28,D+.5,C7.WDD);
        if(o.rail!==false){ const rl=[], rp=[]; const ry0=yb+o.lift+.28; for(const [sd,arr,cst,rot] of [['f',xs,D/2+.22,0],['b',xs,-D/2-.22,0],['l',zs,-L/2-.22,1],['r',zs,L/2+.22,1]]){ const len=(rot?D:L)+.44; rl.push(rot?[cst,ry0+.62,0,0,.1,.08,len]:[0,ry0+.62,cst,0,len,.08,.1]); rl.push(rot?[cst,ry0+.08,0,0,.08,.06,len]:[0,ry0+.08,cst,0,len,.06,.08]); const n=Math.round(len/.55); for(let k=0;k<=n;k++){ const t=-len/2+len*k/n; rp.push(rot?[cst,ry0,t,0,.06,.62,.06]:[t,ry0,cst,0,.06,.62,.06]); } } inst(boxG(1,1,1),o.railMat||(dan?C7.RED:C7.WDD),rl); inst(boxG(1,1,1),o.railMat||(dan?C7.RED:C7.WDD),rp); }
        yb=yb+o.lift+.28; }
      const cu=cols.filter(c=>!o.lift||c[2]||o.innerUp).map(c=>[c[0],yb+(o.lift?0:c0),c[1]]); const Hc=H-(o.lift?0:c0);
      if(o.sqUp) inst(boxG(r*2.2,Hc,r*2.2),COL,cu); else inst(cylG(r,Hc,10,r*.9),COL,cu);
      // 벽·창호(인스턴스 상자: [x,y,z,ry,sx,sy,sz])
      const fill=o.fill||((sd)=>(sd==='f'||sd==='b')?'door':'wall'); const pP=[],pF=[],pW=[],pB=[],pM=[],pD=[],pPn=[]; const yw=yb+(o.lift?0:c0), hw=Hc-.36;
      for(const [sd,arr,cst,rot] of [['f',xs,zs[zs.length-1],0],['b',xs,zs[0],0],['l',zs,xs[0],1],['r',zs,xs[xs.length-1],1]]){ for(let i=0;i<arr.length-1;i++){ const a0=arr[i]+r*.8, a1=arr[i+1]-r*.8, w=a1-a0, am=(a0+a1)/2; const t=fill(sd,i,arr.length-1); if(t==='open'||w<=.1) continue;
          const B=(a,y,ww,h,th)=>rot?[cst,y,a,0,th,h,ww]:[a,y,cst,0,ww,h,th];
          if(t==='door'){ pM.push(B(am,yw,w,.42,.16)); pD.push(B(am,yw+.42,w,hw-.42,.09)); }
          else if(t==='win'){ pW.push(B(am,yw,w,1.0,.16)); pP.push(B(am,yw+1.0,w,Math.max(.3,hw-1.5),.09)); pW.push(B(am,yw+1.0+Math.max(.3,hw-1.5),w,Math.max(.05,hw-1.0-Math.max(.3,hw-1.5)),.16)); pF.push(B(am,yw+1.0,.07,Math.max(.3,hw-1.5),.14)); }
          else if(t==='board'){ pB.push(B(am,yw,w,hw,.12)); } else if(t==='pan'){ pPn.push(B(am,yw,w,hw,.12)); }
          else { pW.push(B(am,yw,w,hw,.16)); pF.push(B(am,yw+hw*.48,w,.12,.18)); } } }
      const bx1=boxG(1,1,1); inst(bx1,C7.PAPER,pP); inst(bx1,C7.WD,pF); inst(bx1,o.wallMat||C7.WH,pW); inst(bx1,C7.WDD,pB); inst(bx1,C7.WDD,pM); inst(bx1,C7.DOOR,pD); inst(bx1,C7.PAN,pPn);
      // 창방·평방·공포
      const yt=yb+H; const bm2=[]; for(const [len,cst,rot] of [[L+.3,D/2,0],[L+.3,-D/2,0],[D+.3,-L/2,1],[D+.3,L/2,1]]) bm2.push(rot?[cst,yt-.34,0,0,.26,.34,len]:[0,yt-.34,cst,0,len,.34,.26]); inst(bx1,dan&&!o.beamMat?C7.DANT:BEAM,bm2);
      let ytop=yt; if(o.dapo||o.ik){ const bh=o.dapo?.62:.32; const pb=[]; for(const [len,cst,rot] of [[L+.5,D/2,0],[L+.5,-D/2,0],[D+.5,-L/2,1],[D+.5,L/2,1]]) pb.push(rot?[cst,yt,0,0,.36,.16,len]:[0,yt,cst,0,len,.16,.36]); inst(bx1,dan?C7.GRN:C7.WD,pb);
        const br=[]; const step=o.dapo?1.0:0; const pts=[]; if(o.dapo){ for(const [arr,cst,rot] of [[xs,D/2,0],[xs,-D/2,0],[zs,-L/2,1],[zs,L/2,1]]){ const a0=arr[0], a1=arr[arr.length-1]; const n=Math.round((a1-a0)/step); for(let k=0;k<=n;k++){ const a=a0+(a1-a0)*k/n; pts.push(rot?[cst,a,1]:[a,cst,0]); } } } else cols.filter(c=>c[2]).forEach(c=>pts.push([c[0],c[1],0]));
        pts.forEach(p=>{ br.push([p[0],yt+.16,p[1],p[2]?Math.PI/2:0,.34,bh-.16,.7]); }); inst(bx1,dan?C7.YEL:C7.WDL,br); ytop=yt+bh; }
      // 지붕
      const ov=o.ov||1.7, dt=o.dt!==undefined?o.dt:({p:.42,m:1,u:0})[o.roof||'p']; const RE=L+2*ov, RD=D+2*ov; const rh=o.rh||Math.min(RE,RD)*.36;
      let yf=null; if(o.roof!=='none') yf=roofHF(0,ytop-.25,0,RE,RD,rh,{dt,sori:o.sori===undefined?.5:o.sori,mat:o.roofMat||C7.GW,under:o.under||(dan?C7.RUD:C7.RU),thk:.32,gmat:dan?C7.GRN:C7.WD,swap:RD>RE,rmat:C7.DR,rh:.42,rw:.7,ridge:o.up?false:o.ridge});
      if(o.roof!=='none'&&dt<.99&&o.hips!==false&&!o.up&&yf){ const EE=RD>RE?RD:RE, DD=RD>RE?RE:RD, R=Math.max(0,EE-DD*(1-dt)); for(const s1 of [-1,1]) for(const s2 of [-1,1]){ const a0=s1*R/2, b0=dt>0?s2*dt*DD/2:0, a1=s1*EE/2, b1=s2*DD/2; if(RD>RE) hipLine((p,q)=>yf(q,p),0,0,b0,a0,b1,a1,12,C7.DR,.3); else hipLine(yf,0,0,a0,b0,a1,b1,12,C7.DR,.3); } }
      const out={g,ytop,yt,L,D,xs,zs,yb,rh,ye:ytop-.25};
      if(o.up){ const ub=o.up.yb!==undefined?o.up.yb:(ytop-.25+rh+.12); const u=Object.assign({},o.up,{x:0,z:0,ry:0,parent:g,yb:ub,dan:o.up.dan===undefined?dan:o.up.dan}); out.upper=hall7(u);
        // 중층: 아래 지붕과 위층 바닥 사이 판벽(치마) + 바닥판
        K.cur=g; const UL=u.bays.reduce((a,b)=>a+b,0), UD=u.dbays.reduce((a,b)=>a+b,0), y0s=ytop-.6, hs=ub-y0s; const sk=[]; for(const [len,cst,rot] of [[UL+.3,UD/2,0],[UL+.3,-UD/2,0],[UD+.3,-UL/2,1],[UD+.3,UL/2,1]]) sk.push(rot?[cst,y0s,0,0,.24,hs,len]:[0,y0s,cst,0,len,hs,.24]); inst(boxG(1,1,1),dan?C7.RED:C7.WDD,sk); K.b(0,ub-.14,0,UL+.2,.14,UD+.2,C7.WDD); K.cur=prev; }
      K.cur=prev; return out; };
    // 담: 흙/돌 담 + 기와 지붕 — x0,z0 → x1,z1, 높이 h, 재료 mat
    const wall7=(x0,z0,x1,z1,h,o)=>{ o=o||{}; const L=Math.hypot(x1-x0,z1-z0), a=Math.atan2(x1-x0,z1-z0), xm=(x0+x1)/2, zm=(z0+z1)/2, y0=o.y===undefined?-.2:o.y, th=o.th||.6; tbox(xm,y0,zm,th,h,L,o.mat||STW,2.2,a); if(o.cap!==false){ K.b(xm,y0+h,zm,th+.35,.14,L+.3,C7.RU,a); const r=new T.Mesh(boxG(th-.1,.22,L+.2),C7.GW); r.position.set(xm,y0+h+.14,zm); r.rotation.y=a; put(r); K.b(xm,y0+h+.36,zm,.24,.1,L+.2,C7.DR,a); } };
    // 담 둘레(사각) — 앞쪽 가운데 문 폭 gw 비움
    const court7=(cx,cz,w,d,h,gw,o)=>{ o=o||{}; const x0=cx-w/2,x1=cx+w/2,z0=cz-d/2,z1=cz+d/2; wall7(x0,z0,x1,z0,h,o); wall7(x0,z0,x0,z1,h,o); wall7(x1,z0,x1,z1,h,o); if(gw){ wall7(x0,z1,cx-gw/2,z1,h,o); wall7(cx+gw/2,z1,x1,z1,h,o); } else wall7(x0,z1,x1,z1,h,o); };
    // 계단(병합) — 중심 x,z, 폭 w, 앞으로 내려감(+z), 높이 hgt, 단 n, ry
    const stairs7=(x,z,w,hgt,n,ry,mat)=>{ const gs=[]; const rise=hgt/n, run=.32; for(let k=0;k<n;k++) gs.push(bx(0,0,(k+.5)*run,w,hgt-k*rise,run)); const m=merge(gs,mat||C7.ST); m.position.set(x,0,z); if(ry) m.rotation.y=ry; return m; };
    // 지형: flat=[x0,x1,z0,z1] 평탄(대지), hills=E.peaks 목록, water(x,z)→true면 물(높이 waterY), cf 색 함수(선택)
    const site7=(o)=>{ E.own(); const fl=o.flat||[-60,60,-60,60], ramp=o.ramp||90, Rr=o.R||2600;
      const dO=(x,z)=>{ const dx=Math.max(fl[0]-x,0,x-fl[1]), dz=Math.max(fl[2]-z,0,z-fl[3]); return Math.hypot(dx,dz); };
      const hf=(x,z)=>{ if(o.water&&o.water(x,z)) return (o.waterY||-.6)-1.4; const d=dO(x,z); const b=o.base?o.base(x,z):0; if(d<=0) return b-.06; let h=b+E.peaks(x,z,o.hills||[])*E.ss((d-(o.hold||10))/ramp)+(E.fbm(x*.03,z*.03,3)-.5)*(o.rough===undefined?2.2:o.rough)*E.ss(d/40); if(o.water&&o.water(x,z)) h=Math.min(h,(o.waterY||-.6)-1.4); else if(o.water) h=Math.max(h,b-.06); return h; };
      const cf=o.cf||((x,z,h,ny)=>{ const d=dO(x,z); if(d<o.near||(d<12&&!o.near)){ const n=E.fbm(x*.1,z*.1,2); return o.groundC?o.groundC(x,z,n):[.55+.05*n,.52+.04*n,.42]; } if(o.water&&o.water(x,z)) return [.46,.47,.42]; return E.mcol(x,z,h,ny,{far:o.far||600,farW:o.farW||1100,cliff:o.cliff||0}); });
      const axx=(A,ex)=>{ if(!ex) return A; const L=A.concat(ex).sort((a,b)=>a-b); return L.filter((v,i)=>i===0||v-L[i-1]>.05); }; const TR=E.terrain(0,0,0,0,axx(E.axis(Rr,o.n||150,4.2),o.xs),axx(E.axis(Rr,o.n||150,4.2),o.zs),hf,cf);
      if(o.waterY!==undefined){ const wm=new T.Mesh(new T.PlaneGeometry(Rr*2.2,Rr*2.2),E.WATER); wm.rotation.x=-Math.PI/2; wm.position.y=o.waterY; wm.receiveShadow=true; K.life.add(wm); }
      if(o.forest!==false){ const fo=o.forest||{}; E.forest(E.scatter(-(fo.R||1300),fo.R||1300,-(fo.R||1300),fo.R||1300,fo.sp||10,TR.h,(x,z,h)=>{ if(dO(x,z)<(fo.clear||30)) return false; if(o.water&&o.water(x,z)) return false; if(fo.ok&&!fo.ok(x,z,h)) return false; return h>(fo.minH===undefined?1.5:fo.minH)&&E.r()<(fo.dens||.85); },(x,z,h)=>(fo.h||9)+E.vn(x*.05,z*.05)*(fo.hv||7),(x,z,h)=>fo.kind!==undefined?fo.kind:(E.vn(x*.03+3,z*.03)<.5?1:0)),{trunks:false}); }
      return TR; };
    // 도시 블록(멀리·낮게): [x,z,w,d,h,hex] — 꼭짓점 색 한 메시
    const blocks7=(list,y0)=>{ if(!list.length) return; y0=y0||0; const n=list.length*30, P=new Float32Array(n*3), N=new Float32Array(n*3), Cc=new Float32Array(n*3); let o=0; const c=new T.Color();
      const quad=(a,b,cc,d,nx,ny,nz,k)=>{ for(const q of [a,b,cc,a,cc,d]){ P[o*3]=q[0]; P[o*3+1]=q[1]+y0; P[o*3+2]=q[2]; N[o*3]=nx; N[o*3+1]=ny; N[o*3+2]=nz; Cc[o*3]=c.r*k; Cc[o*3+1]=c.g*k; Cc[o*3+2]=c.b*k; o++; } };
      for(const [x,z,w,d,h,hex] of list){ c.set(hex).convertSRGBToLinear(); const X0=x-w/2,X1=x+w/2,Z0=z-d/2,Z1=z+d/2; quad([X0,h,Z1],[X1,h,Z1],[X1,h,Z0],[X0,h,Z0],0,1,0,1.06); quad([X0,0,Z1],[X1,0,Z1],[X1,h,Z1],[X0,h,Z1],0,0,1,.95); quad([X1,0,Z0],[X0,0,Z0],[X0,h,Z0],[X1,h,Z0],0,0,-1,.9); quad([X1,0,Z1],[X1,0,Z0],[X1,h,Z0],[X1,h,Z1],1,0,0,.86); quad([X0,0,Z0],[X0,0,Z1],[X0,h,Z1],[X0,h,Z0],-1,0,0,.86); }
      const g=new T.BufferGeometry(); g.setAttribute('position',new T.BufferAttribute(P,3)); g.setAttribute('normal',new T.BufferAttribute(N,3)); g.setAttribute('color',new T.BufferAttribute(Cc,3)); const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.9})); m.receiveShadow=true; m.castShadow=false; K.life.add(m); return m; };
    // 육축(돌 기단 문) — 폭 W·깊이 D·높이 H, 홍예 목록 [[x중심, 폭, 높이(꼭대기)]] — 정면 +z, 질감 UV를 tm m 단위로
    const yukchuk7=(x0,z0,W,D,H,arches,o)=>{ o=o||{}; const sh=new T.Shape(); sh.moveTo(-W/2,0); sh.lineTo(W/2,0); sh.lineTo(W/2,H); sh.lineTo(-W/2,H); sh.lineTo(-W/2,0);
      for(const [ax,aw,ah] of arches){ const r=aw/2, sp=ah-r; const hp=new T.Path(); hp.moveTo(ax-r,0); hp.lineTo(ax-r,sp); hp.absarc(ax,sp,r,Math.PI,0,true); hp.lineTo(ax+r,0); hp.lineTo(ax-r,0); sh.holes.push(hp); }
      const g=new T.ExtrudeGeometry(sh,{depth:D,bevelEnabled:false,curveSegments:16}); g.translate(0,0,-D/2); const uv=g.attributes.uv, pos=g.attributes.position, nrm=g.attributes.normal; const tm=o.tm||2.4;
      for(let i=0;i<uv.count;i++){ const nx=Math.abs(nrm.getX(i)), nz=Math.abs(nrm.getZ(i)); const px=pos.getX(i), py=pos.getY(i), pz=pos.getZ(i); if(nz>.5) uv.setXY(i,px/tm,py/tm); else if(nx>.5) uv.setXY(i,pz/tm,py/tm); else uv.setXY(i,px/tm,pz/tm); }
      const m=new T.Mesh(g,o.mat||ASH); m.position.set(x0,o.y||0,z0); if(o.ry) m.rotation.y=o.ry; put(m);
      // 여장(위 가장자리 낮은 담)
      if(o.parapet!==false){ const it=[]; const yy=(o.y||0)+H; for(const [cx,cz,w,d] of [[0,D/2-.3,W,.6],[0,-D/2+.3,W,.6],[W/2-.3,0,.6,D],[-W/2+.3,0,.6,D]]) it.push([x0+cx,yy,z0+cz,0,w,.9,d]); inst(boxG(1,1,1),C7.ST2,it); }
      return m; };
    // 도시 건물(창 무늬 질감) — K.life에 놓음: [x,z,w,d,h,hex,ry]
    const WINT=E.tex('k7_win',512,(g,N,rr)=>{ g.fillStyle='#e9e6df'; g.fillRect(0,0,N,N); for(let r=0;r<4;r++){ g.fillStyle='rgba(0,0,0,.05)'; g.fillRect(0,r*N/4+N/4-10,N,10); for(let c=0;c<6;c++){ const x=c*N/6+10, y=r*N/4+18; g.fillStyle=rr()<.2?'#a9b6bd':'#56626a'; g.fillRect(x,y,N/6-20,N/4-44); g.fillStyle='rgba(255,255,255,.18)'; g.fillRect(x,y,N/6-20,5); } } });
    const WM7={}; const winMat=hex=>WM7[hex]||(WM7[hex]=E.tmat(WINT,hex,{tint:hex,roughness:.85}));
    const bldg7=(list)=>{ const prev=K.cur; K.cur=K.life; for(const [x,z,w,d,h,hex,ry] of list){ tbox(x,0,z,w,h,d,winMat(hex),12,ry); K.b(x,h,z,w+.2,.5,d+.2,K.col(0x8a8780,{roughness:.9}),ry); } K.cur=prev; };
    // 도시 격자 블록 생성: 영역 밖 링(r0~r1)에 블록 — 높이 함수 hfn(x,z)
    const city7=(r0,r1,cell,hfn,ok,pal)=>{ const L=[]; let sd=19; const rr=()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; }; pal=pal||[0xb8b2a6,0xa9a49b,0xc9c2b4,0x9a958d,0xd6cfc2,0x8f9aa3,0xbfb6a4];
      for(let x=-r1;x<=r1;x+=cell) for(let z=-r1;z<=r1;z+=cell){ const d=Math.max(Math.abs(x),Math.abs(z)); if(d<r0) continue; if(ok&&!ok(x,z)) continue; const nb=1+Math.floor(rr()*3); for(let k=0;k<nb;k++){ const w=cell*(.3+rr()*.35), dd=cell*(.3+rr()*.35); const bx0=x+(rr()-.5)*(cell-w)*.8, bz0=z+(rr()-.5)*(cell-dd)*.8; L.push([bx0,bz0,w,dd,Math.max(3,hfn(bx0,bz0)*(.55+rr()*.9)),pal[Math.floor(rr()*pal.length)]]); } }
      return blocks7(L); };
    // 마을 인스턴스: 기와집·초가 단위 지붕 형상(hahoe 방식) — list [{x,z,a,w,d,k:'tile'|'th'|'thj',y,wh,rh,wall}]
    const surfG7=(fn,nu,nv)=>{ const pos=[],idx=[]; for(let j=0;j<=nv;j++) for(let i=0;i<=nu;i++){ const p=fn(i/nu,j/nv); pos.push(p[0],p[1],p[2]); } for(let j=0;j<nv;j++) for(let i=0;i<nu;i++){ const a=j*(nu+1)+i, b=a+1, c=a+nu+1, d=c+1; idx.push(a,c,b,b,c,d); } const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(pos,3)); g.setIndex(idx); g.computeVertexNormals(); return g; };
    const tileG7=(()=>{ const EE=1.8, DD=1, dt=.42, R=EE-DD*(1-dt); const g=t=>1-Math.pow(1-Math.min(1,Math.max(0,t)),1.7); const yf=(a,b)=>{ const bb=Math.abs(b)/(DD/2); const ta=Math.abs(a)>R/2?(Math.abs(a)-R/2)/(DD/2)+dt:0; return (1-g(Math.max(bb,ta)))+.12*Math.pow(Math.abs(a)/(EE/2),3)*Math.pow(bb,3); };
      const top=surfG7((u,v)=>{ const a=-EE/2+EE*u, b=-DD/2+DD*v; return [a,yf(a,b),b]; },24,10); const gs=[top]; for(const s of [-1,1]){ const sh=new T.Shape(); sh.moveTo(-dt*DD/2,1-g(dt)); sh.lineTo(0,1); sh.lineTo(dt*DD/2,1-g(dt)); const gg=new T.ShapeGeometry(sh); gg.rotateY(Math.PI/2); gg.translate(s*R/2,0,0); gs.push(gg); } const rg=new T.BoxGeometry(R+.06,.07,.05); rg.translate(0,1.0,0); gs.push(rg); return E.mergeG(gs); })();
    const thG7=(()=>{ const g=surfG7((u,v)=>{ const a=-.9+1.8*u, b=-.5+v; const q=Math.pow(Math.pow(Math.abs(a/.9),4)+Math.pow(Math.abs(b/.5),4),.25); return [a,Math.max(0,Math.pow(Math.max(0,1-q),.45))-.04,b]; },26,14); g.computeVertexNormals(); return g; })();
    const village7=(list,o)=>{ o=o||{}; const wT=[],wM=[],rT=[],rH=[],sT=[],dm=[],pp=[]; list.forEach(h=>{ const y=h.y||0; const ww=Math.max(1,h.w-1.0), dd=Math.max(1,h.d-1.2); const wh=h.wh||(h.k==='tile'?2.6:2.1), rh=h.rh||(h.k==='tile'?2.5:1.7);
        (h.k==='tile'?wT:wM).push([h.x,y+.45,h.z,h.a,ww,wh,dd]); sT.push([h.x,y,h.z,h.a,h.w-.4,.45,h.d-.6]);
        if(h.k==='tile') rT.push([h.x,y+.45+wh-.15,h.z,h.a,(h.w+1.6)/1.8,rh,h.d+1.8]); else rH.push([h.x,y+.45+wh-.2,h.z,h.a,(h.w+1.0)/1.8,rh,h.d+1.0]);
        const nx=Math.sin(h.a), nz=Math.cos(h.a); for(const u of [-.25,.15]){ const ux=Math.cos(h.a)*u*ww, uz=-Math.sin(h.a)*u*ww; (h.k==='tile'?pp:dm).push([h.x+ux+nx*(dd/2+.03),y+.6,h.z+uz+nz*(dd/2+.03),h.a,1.2,1.8,.05]); } });
      const G=o.grp||null; const mk=(geo,mat,items,cast)=>inst(geo,mat,items,cast,G,true);
      mk(boxG(1,1,1),o.wallT||C7.WH,wT,true); mk(boxG(1,1,1),o.wallM||C7.MUD,wM,true); mk(boxG(1,1,1),o.base||C7.ST,sT,true); mk(tileG7,C7.GW,rT,true); mk(thG7,o.thMat||C7.TH,rH,true); mk(boxG(1,1,1),C7.WDD,dm,false); mk(boxG(1,1,1),C7.PAPER,pp,false); };
    // 담장 인스턴스: 집 둘레 돌담 — list of [x,z,a,w,d], 앞 가운데 비움
    const yardWalls7=(list,h,mat,capMat)=>{ const wl=[],cap=[]; list.forEach(([x,z,a,W,D,y])=>{ const cs=Math.cos(a), sn=Math.sin(a); const P=(lx,lz)=>[x+lx*cs+lz*sn,z-lx*sn+lz*cs]; for(const [lx,lz,w,d] of [[0,-D/2,W,.45],[-W/2,0,.45,D],[W/2,0,.45,D],[-W*.3,D/2,W*.4,.45],[W*.3,D/2,W*.4,.45]]){ const [px,pz]=P(lx,lz); wl.push([px,(y||0)-.2,pz,a,w,h+.2,d]); if(capMat) cap.push([px,(y||0)+h,pz,a,w+.2,.2,d+.3]); } }); inst(boxG(1,1,1),mat||C7.ST,wl); if(capMat) inst(boxG(1,1,1),capMat,cap); };
    // ===== K5 추가 키트(이 build 안에서만): 풍판·하앙·나부상·휜 기둥·홍살문·담 인스턴스·육각 정자·둥근 문·탑 =====
    const INV=new T.MeshBasicMaterial({visible:false});
    const cbx=()=>new T.BoxGeometry(1,1,1);
    // 맞배 풍판(박공 양끝 널) — hall7 결과 o, 처마 ov
    const pung7=(o,ov,mat)=>{ const prev=K.cur; K.cur=o.g; const DD=o.D+2*ov, H=o.rh, ye=o.ye, w=DD/2*.8; const gs=[];
      for(const s of [-1,1]){ const sh=new T.Shape(); sh.moveTo(-w,ye-.75); sh.lineTo(w,ye-.75); for(let k=0;k<=12;k++){ const b=w-2*w*k/12, t=Math.abs(b)/(DD/2); sh.lineTo(b,ye+H*Math.pow(1-t,1.7)-.45); } sh.closePath();
        const g=new T.ExtrudeGeometry(sh,{depth:.08,bevelEnabled:false}); g.rotateY(Math.PI/2); g.translate(s*(o.L/2+ov-.45),0,0); gs.push(g); }
      merge(gs,mat||C7.WDD); K.cur=prev; };
    // 홍살문: 중심 x,z, ry, 폭 w, 높이 h
    const hong7=(x,z,ry,w,h,grp)=>{ const gs=[]; const P=(g)=>{ g.rotateY(ry||0); g.translate(x,0,z); gs.push(g); }; for(const s of [-1,1]){ const g=new T.CylinderGeometry(.16,.18,h+.4,8); g.translate(s*w/2,(h+.4)/2,0); P(g); } P(bx(0,h-.25,0,w+.6,.22,.22)); P(bx(0,h-1.55,0,w+.2,.18,.2)); const n=Math.round(w/.32); for(let k=1;k<n;k++){ P(bx(-w/2+w*k/n,h-1.55,0,.05,1.5,.05)); } const m=merge(gs,C7.RED,true,grp); return m; };
    // 담(인스턴스): segs [x0,z0,x1,z1], 높이 h, 몸 재료 mat
    const wallsI=(segs,h,mat,o)=>{ o=o||{}; const th=o.th||.6, y0=o.y===undefined?-.2:o.y; const W=[],Cp=[],Tl=[],Rg=[]; for(const [x0,z0,x1,z1,yy] of segs){ const L=Math.hypot(x1-x0,z1-z0), a=Math.atan2(x1-x0,z1-z0), xm=(x0+x1)/2, zm=(z0+z1)/2, y=yy===undefined?y0:yy; W.push([xm,y,zm,a,th,h+.2,L]); Cp.push([xm,y+h+.2,zm,a,th+.35,.12,L+.3]); Tl.push([xm,y+h+.32,zm,a,th-.1,.2,L+.2]); Rg.push([xm,y+h+.52,zm,a,.22,.1,L+.2]); }
      inst(boxG(1,1,1),mat||C7.WH,W,true,o.grp); inst(boxG(1,1,1),C7.RU,Cp,false,o.grp); inst(boxG(1,1,1),C7.GW,Tl,true,o.grp); inst(boxG(1,1,1),C7.DR,Rg,false,o.grp); };
    // 사각 둘레 담 세그먼트(앞 +z 가운데 gw 비움)
    const rectSegs=(cx,cz,w,d,gw,y)=>{ const x0=cx-w/2,x1=cx+w/2,z0=cz-d/2,z1=cz+d/2; const L=[[x0,z0,x1,z0,y],[x0,z0,x0,z1,y],[x1,z0,x1,z1,y]]; if(gw){ L.push([x0,z1,cx-gw/2,z1,y]); L.push([cx+gw/2,z1,x1,z1,y]); } else L.push([x0,z1,x1,z1,y]); return L; };
    // 육각 정자: 중심, 바닥 높이 y, 반지름 r, 기둥 h
    const hexPav=(x,y,z,r,h,o)=>{ o=o||{}; const posts=[]; for(let k=0;k<6;k++){ const a=k*Math.PI/3; posts.push([x+r*Math.cos(a),y+.5,z+r*Math.sin(a)]); } const fl=new T.CylinderGeometry(r+.35,r+.5,.5,6); fl.translate(x,y+.25,z); merge([fl],C7.GRAN,true); inst(cylG(.14,h,8,.13),o.col||C7.WD,posts,true);
      const rf=new T.ConeGeometry(r+1.25,h*.62,6,1,true); rf.translate(x,y+.5+h+h*.31-.1,z); merge([rf],C7.GW,true); const un=new T.ConeGeometry(r+1.2,h*.55,6); un.translate(x,y+.5+h+h*.27-.2,z); merge([un],C7.RU,false); const fn=new T.CylinderGeometry(.08,.2,.7,6); fn.translate(x,y+.5+h+h*.62-.1,z); merge([fn],C7.DR); };
    // 석탑 n층: 중심 x,z, 바닥 한 변 w0, 층 높이 hs, 체감 k
    const pagoda=(x,z,n,w0,hs,k,mat,y0)=>{ const gs=[]; let y=y0||0; gs.push(bx(x,y,z,w0*1.5,.7,w0*1.5)); y+=.7; gs.push(bx(x,y,z,w0*1.25,.9,w0*1.25)); y+=.9; for(let i=0;i<n;i++){ const w=w0*Math.pow(k,i); gs.push(bx(x,y,z,w*.78,hs*.62,w*.78)); y+=hs*.62; gs.push(bx(x,y,z,w*1.12,hs*.12,w*1.12)); gs.push(bx(x,y+hs*.12,z,w*.9,hs*.1,w*.9)); y+=hs*.22; } const sp=new T.CylinderGeometry(.06,.14,hs*1.6,6); sp.translate(x,y+hs*.8,z); gs.push(sp); merge(gs,mat||C7.GRAN,true); return y; };
    // ===== B 근대 키트(이 build 안에서만): 벽돌·화강석 질감 · 서양식 모임지붕(hipG) · 아치 벽(archWall) · 창 줄(winsB) =====
    const BRKT=E.tex('kB_brick',512,(g,N,rr)=>{ g.fillStyle='#d9d2c4'; g.fillRect(0,0,N,N); const rh=N/16, bw=N/8; for(let r=0;r<16;r++){ const off=(r%2)*bw/2; for(let c=-1;c<9;c++){ const x=c*bw+off; const t=rr(); g.fillStyle=t<.3?'#9a4632':t<.6?'#a9533b':t<.85?'#8d3f2d':'#b5634a'; g.fillRect(x+2,r*rh+2,bw-4,rh-4); g.fillStyle='rgba(0,0,0,.08)'; g.fillRect(x+2,r*rh+rh-5,bw-4,3); } } for(let i=0;i<3000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.06)':'rgba(0,0,0,.08)'; g.fillRect(rr()*N,rr()*N,1.5,1.5); } });
    const ASHT=E.tex('kB_ashlar',512,(g,N,rr)=>{ g.fillStyle='#d4cfc4'; g.fillRect(0,0,N,N); const rh=N/6; for(let r=0;r<6;r++){ let x=-rr()*N/3; while(x<N){ const w=N/5+rr()*N/5; const t=rr(); g.fillStyle=t<.3?'#dcd7cc':t<.6?'#cfc9bd':t<.85?'#d6d1c6':'#c7c1b4'; for(const ox of [0,N]) g.fillRect(ox+x+2,r*rh+2,w-3,rh-3); x+=w; } g.fillStyle='rgba(60,55,48,.35)'; g.fillRect(0,r*rh,N,2); } for(let i=0;i<6000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.08)':'rgba(40,36,30,.08)'; g.fillRect(rr()*N,rr()*N,1.3,1.3); } });
    const RUST=E.tex('kB_rust',512,(g,N,rr)=>{ g.fillStyle='#cdc7ba'; g.fillRect(0,0,N,N); const rh=N/4; for(let r=0;r<4;r++){ g.fillStyle=r%2?'#d3cdc1':'#c9c3b6'; g.fillRect(0,r*rh+6,N,rh-12); g.fillStyle='rgba(50,45,38,.55)'; g.fillRect(0,r*rh,N,5); g.fillStyle='rgba(255,255,255,.25)'; g.fillRect(0,r*rh+6,N,3); } for(let i=0;i<6000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.08)':'rgba(40,36,30,.08)'; g.fillRect(rr()*N,rr()*N,1.3,1.3); } });
    const SLT=E.tex('kB_slate',256,(g,N,rr)=>{ g.fillStyle='#3d4247'; g.fillRect(0,0,N,N); const rh=N/10; for(let r=0;r<10;r++){ const off=(r%2)*N/16; for(let c=-1;c<9;c++){ g.fillStyle=rr()<.5?'#474d53':'#41464c'; g.fillRect(c*N/8+off+1,r*rh+1,N/8-2,rh-2); } g.fillStyle='rgba(0,0,0,.35)'; g.fillRect(0,r*rh+rh-2,N,2); } });
    const MB={BRK:E.tmat(BRKT,0x9a4a36,{tint:0xffffff}),ASH:E.tmat(ASHT,0xd2ccc0,{tint:0xffffff,roughness:.9}),RUS:E.tmat(RUST,0xcbc5b8,{tint:0xffffff,roughness:.92}),SL:E.tmat(SLT,0x41464c,{tint:0xffffff,roughness:.75}),
      STN:K.col(0xd8d2c5,{roughness:.88}),STD:K.col(0xb9b2a4,{roughness:.9}),WHT:K.col(0xefebe2,{roughness:.9}),GL:K.col(0x2c3640,{roughness:.25,metalness:.2}),GLF:K.col(0x55636c,{roughness:.3,metalness:.15}),FR:K.col(0xe9e4d8,{roughness:.8}),FRD:K.col(0x4a3d33,{roughness:.8}),CU:K.col(0x4d6a62,{roughness:.6,metalness:.25}),CUD:K.col(0x3a4440,{roughness:.6,metalness:.2}),IRON:K.col(0x2a2c2e,{roughness:.6,metalness:.3}),ASP:K.col(0x5b5d5f,{roughness:.95}),PAV:K.col(0xa9a397,{roughness:.95}),GRS:K.col(0x6e8a4c,{roughness:1}),CLK:K.col(0xf4f1e8,{roughness:.6}),GOLD:K.col(0xc9a24a,{roughness:.45,metalness:.5})};
    // 서양식 모임지붕(직선 평면) — 바닥 중심 x,z, 처마 높이 y, 폭 w(x)·깊이 d(z)·높이 h; w=d면 사모
    const hipG=(w,d,h)=>{ const sw=d>w; const L=sw?d:w, S=sw?w:d, R=Math.max(0,L-S); const a=L/2, b=S/2, r=R/2; const P=sw?(x,y,z)=>[z,y,x]:(x,y,z)=>[x,y,z]; const v=[]; const tri=(p,q,s)=>v.push(...P(...p),...P(...q),...P(...s));
      const A=[-a,0,b],B=[a,0,b],Cq=[a,0,-b],D=[-a,0,-b],R1=[-r,h,0],R2=[r,h,0];
      tri(A,B,R2); tri(A,R2,R1); tri(Cq,D,R1); tri(Cq,R1,R2); tri(B,Cq,R2); tri(D,A,R1);
      const g=new T.BufferGeometry(); const arr=new Float32Array(v); if(sw){ for(let i=0;i<arr.length;i+=9){ const t=[arr[i+3],arr[i+4],arr[i+5]]; arr[i+3]=arr[i+6]; arr[i+4]=arr[i+7]; arr[i+5]=arr[i+8]; arr[i+6]=t[0]; arr[i+7]=t[1]; arr[i+8]=t[2]; } } g.setAttribute('position',new T.BufferAttribute(arr,3)); const uv=new Float32Array(arr.length/3*2); for(let i=0;i<arr.length/3;i++){ uv[i*2]=(arr[i*3]+arr[i*3+2]*.7)/3; uv[i*2+1]=(arr[i*3+1]*1.4+Math.abs(arr[i*3+2])*.3)/3; } g.setAttribute('uv',new T.BufferAttribute(uv,2)); g.computeVertexNormals(); return g; };
    const hip=(x,y,z,w,d,h,mat,ry)=>{ const m=new T.Mesh(hipG(w,d,h),mat||MB.SL); m.position.set(x,y,z); if(ry) m.rotation.y=ry; return put(m); };
    // 아치 구멍 벽(압출) — 중심 x,z, 바닥 y, 폭 W·높이 H·두께 D, arches [[cx, 폭, 꼭대기 높이, 바닥 높이, pointed]] — 정면 +z(ry로 회전)
    const archWall=(x,y,z,W,H,D,arches,mat,ry,tm)=>{ const sh=new T.Shape(); sh.moveTo(-W/2,0); sh.lineTo(W/2,0); sh.lineTo(W/2,H); sh.lineTo(-W/2,H); sh.lineTo(-W/2,0);
      for(const [ax,aw,ah,ab,pt] of (arches||[])){ const r=aw/2, b=ab||0; const hp=new T.Path(); if(pt){ const sp=ah-aw*.75; hp.moveTo(ax-r,b); hp.lineTo(ax-r,sp); hp.quadraticCurveTo(ax-r,sp+aw*.5,ax,ah); hp.quadraticCurveTo(ax+r,sp+aw*.5,ax+r,sp); hp.lineTo(ax+r,b); hp.lineTo(ax-r,b); } else { const sp=ah-r; hp.moveTo(ax-r,b); hp.lineTo(ax-r,sp); hp.absarc(ax,sp,r,Math.PI,0,true); hp.lineTo(ax+r,b); hp.lineTo(ax-r,b); } sh.holes.push(hp); }
      const g=new T.ExtrudeGeometry(sh,{depth:D,bevelEnabled:false,curveSegments:10}); g.translate(0,0,-D/2); const uv=g.attributes.uv, pos=g.attributes.position, nrm=g.attributes.normal; tm=tm||2.4;
      for(let i=0;i<uv.count;i++){ const nx=Math.abs(nrm.getX(i)), nz=Math.abs(nrm.getZ(i)); const px=pos.getX(i), py=pos.getY(i), pz=pos.getZ(i); if(nz>.5) uv.setXY(i,px/tm,py/tm); else if(nx>.5) uv.setXY(i,pz/tm,py/tm); else uv.setXY(i,px/tm,pz/tm); }
      const m=new T.Mesh(g,mat); m.position.set(x,y,z); if(ry) m.rotation.y=ry; return put(m); };
    // 창 줄(인스턴스) — 면 위 창: list [x,y,z,ry,w,h] → 어두운 유리(살짝 들어감) + 밝은 창틀 + 창턱
    const winsB=(list,o)=>{ o=o||{}; const gl=[],fr=[],sl=[],ln=[]; const dp=o.dp||.12; list.forEach(([x,y,z,ry,w,h])=>{ const s=Math.sin(ry||0), c=Math.cos(ry||0); const off=(k)=>[x+s*k,z+c*k];
        const [gx,gz]=off(.02); gl.push([gx,y,gz,ry||0,w,h,.06]); const [fx,fz]=off(dp*.5); if(o.transom!==false) fr.push([fx,y+h*.62,fz,ry||0,w,.08,.06]); if(w>1.0) fr.push([fx,y,fz,ry||0,.07,h,.06]);
        if(o.sill!==false){ const [sx,sz]=off(dp+.06); sl.push([sx,y-.14,sz,ry||0,w+.3,.14,.22]); }
        if(o.lintel){ const [lx,lz]=off(dp+.04); ln.push([lx,y+h,lz,ry||0,w+.5,o.lintel,.16]); } });
      const b1=boxG(1,1,1); inst(b1,o.glass||MB.GL,gl,false,o.grp); inst(b1,o.frame||MB.FR,fr,false,o.grp); if(sl.length) inst(b1,o.sillMat||MB.STN,sl,false,o.grp); if(ln.length) inst(b1,o.lintelMat||MB.STN,ln,false,o.grp); };
    // 사람(작게) — 배경 생동감: [x,z,ry]
    const peopleB=(list,y)=>{ const it=list.map(([x,z,ry],i)=>[x,y||0,z,ry||0,.5,1.7,.35]); inst(boxG(1,1,1),K.M.people||K.col(0x6b6e74),it,true,K.life); };
    // ===== K7 B 추가: 면 UV · 박공지붕(벽 삼각 + 지붕 판 둘) · 쇠창살 =====
    const uvP=(g,tm)=>{ const uv=g.attributes.uv,pos=g.attributes.position,nrm=g.attributes.normal; for(let i=0;i<uv.count;i++){ const nx=Math.abs(nrm.getX(i)),ny=Math.abs(nrm.getY(i)),nz=Math.abs(nrm.getZ(i)); const px=pos.getX(i),py=pos.getY(i),pz=pos.getZ(i); if(ny>=nx&&ny>=nz) uv.setXY(i,px/tm,pz/tm); else if(nz>nx) uv.setXY(i,px/tm,py/tm); else uv.setXY(i,pz/tm,py/tm); } };
    const gableRoof=(x,y,z,L,S,h,wm,rm,ry,ov)=>{ ov=ov===undefined?.6:ov; const g=new T.Group(); const sh=new T.Shape(); sh.moveTo(-S/2,0); sh.lineTo(S/2,0); sh.lineTo(0,h); sh.lineTo(-S/2,0); const pg=new T.ExtrudeGeometry(sh,{depth:L,bevelEnabled:false}); pg.translate(0,0,-L/2); pg.rotateY(Math.PI/2); uvP(pg,2.4); g.add(new T.Mesh(pg,wm));
      const a=Math.atan2(h,S/2), sl=Math.hypot(S/2,h)+ov/Math.cos(a); for(const s of [-1,1]){ const sg=new T.BoxGeometry(L+2*ov,.18,sl); uvP(sg,3); const m=new T.Mesh(sg,rm); const ez=s*(S/2+ov), ey=-ov*Math.tan(a); m.position.set(0,(ey+h)/2+.1*Math.cos(a),ez/2+s*.1*Math.sin(a)); m.rotation.x=s*a; g.add(m); }
      g.position.set(x,y,z); g.rotation.y=ry||0; g.traverse(m=>{ if(m.isMesh){ m.castShadow=true; m.receiveShadow=true; } }); (K.cur||K.layer(0)).add(g); return g; };

    K.layer(0);
    { const L=K.life; L.children.forEach(o=>{ if(Math.hypot(o.position.x,o.position.z)<40) o.visible=false; }); }
    const TR=site7({flat:[-200,200,-200,200],R:2200,ramp:300,hills:[[0,-900,500,300,230,1.3],[-900,-700,400,400,180,1.2]],rough:.4,
      groundC:(x,z,n)=>[.47+.02*n,.47+.02*n,.46],forest:{R:1800,sp:15,minH:50,clear:500,dens:.6,h:9,hv:5}});
    const STN=E.tmat(E.tex('kB_ashlar',512,()=>{}),0xd2ccc0,{tint:0xe2d6c0,roughness:.9}), STD=K.col(0xc8bca6,{roughness:.9}), STL=K.col(0xe4dccb,{roughness:.88}), GLD=K.col(0x2a3138,{roughness:.2,metalness:.25}), GLS=K.col(0x3d4a55,{roughness:.15,metalness:.3}), BRZ=K.col(0x5a4a38,{roughness:.5,metalness:.4});
    // 각기둥 압출: 평면 점 [x,z] → y0부터 h
    const prism=(pts,y0,h,mat)=>{ const sh=new T.Shape(); pts.forEach(([x,z],i)=>i?sh.lineTo(x,-z):sh.moveTo(x,-z)); const g=new T.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false}); g.rotateX(-Math.PI/2); g.translate(0,y0,0); uvP(g,4); return put(new T.Mesh(g,mat)); };
    // 본관: 모서리(+x,+z)를 깎은 직사각형 — 그룹을 -45° 돌려 모서리 정문이 +z를 봄
    const g=new T.Group(); g.position.set(0,0,-6); g.rotation.y=-Math.PI/4; K.layer(0).add(g); K.cur=g;
    const W=60, D=48, C=9, hw=W/2, hd=D/2;
    const P0=[[-hw,-hd],[hw,-hd],[hw,hd-C],[hw-C,hd],[-hw,hd]];
    const H1=5.6, HF=4.4, Y4=H1+3*HF; // 4층 처마 18.8
    prism(P0,0,1.0,STD); prism(P0,1.0,Y4-1.0,STN);
    // 1층 돌 기단 띠·층 띠·처마 돌림띠
    const band=(y,h,o)=>{ const Q=[[-hw-o,-hd-o],[hw+o,-hd-o],[hw+o,hd-C+o*.4],[hw-C+o*.4,hd+o],[-hw-o,hd+o]]; prism(Q,y,h,STL); };
    band(H1-.1,.5,.25); band(Y4-.2,.7,.55); band(Y4+.5,.3,.35);
    // 5·6층(증축 — 조금 물러남, 밝은 돌빛)
    const P1=[[-hw+1.5,-hd+1.5],[hw-1.5,-hd+1.5],[hw-1.5,hd-C-.5],[hw-C-.5,hd-1.5],[-hw+1.5,hd-1.5]];
    prism(P1,Y4+.8,7.6,K.col(0xd9d0bf,{roughness:.9})); { const Q=P1.map(([x,z])=>[x*1.01,z*1.01]); prism(Q,Y4+8.4,.5,STL); const R=P1.map(([x,z])=>[x*.985,z*.985]); prism(R,Y4+8.9,.08,K.col(0x8e8c86,{roughness:.95})); }
    tbox(-8,Y4+8.9,-6,14,3.2,10,K.col(0xcfc8b8),4); tbox(12,Y4+8.9,-12,8,2.4,6,K.col(0xcfc8b8),4);
    // 면 목록: [시작 x,z, 끝 x,z]
    const faces=[[[hw,-hd+6],[hw,hd-C]],[[hw,hd-C],[hw-C,hd]],[[hw-C,hd],[-hw+6,hd]]];
    const W1=[],W2=[],PIL=[],SF=[],SFr=[];
    for(const [[x0,z0],[x1,z1]] of faces){ const L=Math.hypot(x1-x0,z1-z0); const nx=(z1-z0)/L, nz=-(x1-x0)/L; const ry=Math.atan2(nx,nz); const corner=Math.abs(nx-nz)<.01; const bay=corner?L/3:4.6; const n=Math.max(1,Math.round(L/bay)), bw=L/n;
      for(let i=0;i<=n;i++){ const t=i*bw, x=x0+(x1-x0)*t/L, z=z0+(z1-z0)*t/L; PIL.push([x+nx*.25,H1+.4,z+nz*.25,ry,.9,Y4-H1-.6,.5]); }
      for(let i=0;i<n;i++){ const t=(i+.5)*bw, x=x0+(x1-x0)*t/L, z=z0+(z1-z0)*t/L;
        for(let f=0;f<3;f++) W1.push([x,H1+.9+f*HF,z,ry,bw*.5,3.0]);
        if(!corner){ SF.push([x+nx*.04,1.1,z+nz*.04,ry,bw*.78,3.6,.08]); SFr.push([x+nx*.15,4.75,z+nz*.15,ry,bw*.86,.18,.2]); }
        const o2=corner?1.36:1.47; W2.push([x-nx*o2,Y4+1.8,z-nz*o2,ry,bw*.45,2.0]); W2.push([x-nx*o2,Y4+5.4,z-nz*o2,ry,bw*.45,2.0]); } }
    winsB(W1,{frame:STL,sillMat:STL,lintel:.3,transom:true,glass:GLD});
    winsB(W2,{frame:K.col(0xbfb6a4),sill:false,transom:false,glass:GLD});
    inst(boxG(1,1,1),STL,PIL,true); inst(boxG(1,1,1),GLS,SF,false); inst(boxG(1,1,1),BRZ,SFr,false);
    // 모서리 정문: 기둥 4 + 위 엔타블러처 + 깃발 없음
    { const cx=hw-C/2, cz=hd-C/2, ry=Math.PI/4, nx=Math.SQRT1_2, nz=Math.SQRT1_2; const cols=[]; for(const t of [-3.3,-1.1,1.1,3.3]){ const x=cx+nx*.9+(-nz)*t*-1, z=cz+nz*.9+nx*t*-1; cols.push([cx+nx*1.2+nz*t,0,cz+nz*1.2-nx*t]); }
      for(const [x,y,z] of cols){ K.c(x,1.0,z,.42,H1-1.0,STL); K.b(x,0,z,1.1,1.0,1.1,STD,ry); }
      K.b(cx+nx*1.2,H1,cz+nz*1.2,9.2,.9,1.6,STL,ry); K.b(cx+nx*.1,1.0,cz+nz*.1,7.4,4.0,.12,GLS,ry);
      stairs7(cx+nx*1.6,cz+nz*1.6,8.4,1.0,3,ry,STD);
      // 모서리 위 낮은 다락(정면 강조 — 추정)
      K.b(cx-nx*.6,Y4+8.9,cz-nz*.6,7.0,1.6,1.0,STL,ry); }
    K.cur=null;
    // 2005 뒤쪽 새 본관(회색 덩어리로만, 크기 추정)
    K.layer(1);
    { const prev=K.cur; const g2=new T.Group(); g2.position.set(0,0,-6); g2.rotation.y=-Math.PI/4; K.layer(1).add(g2); K.cur=g2;
      tbox(-6,0,-hd-20,54,56,34,K.col(0x8f969b,{roughness:.5,metalness:.15}),8); K.b(-6,56,-hd-20,54.4,.8,34.4,K.col(0x6f7579)); tbox(-6,0,-hd-4,40,26,8,K.col(0x9aa0a4,{roughness:.6}),8);
      K.cur=prev; }
    // ---- 광장·분수·옛 조선은행·명동 도시 ----
    { const prev=K.cur; K.cur=K.life;
      flat7(0,60,260,110,.03,MB.ASP,4); flat7(0,40,70,34,.04,MB.PAV,3);
      { const fr=new T.CylinderGeometry(9.5,9.8,.6,40); fr.translate(0,.3,40); put(new T.Mesh(fr,STD)); const w=new T.Mesh(new T.CircleGeometry(9,40),E.WATER); w.rotation.x=-Math.PI/2; w.position.set(0,.5,40); K.life.add(w); const c=new T.CylinderGeometry(1.6,2.0,.9,20); c.translate(0,.5,40); put(new T.Mesh(c,STD)); }
      // 옛 조선은행(한국은행 화폐박물관) — 화강석 덩어리 + 돔(위치·크기 개략)
      { const bx0=-78, bz0=96; tbox(bx0,0,bz0,46,15,26,STN,4,.5); K.b(bx0,15,bz0,46.6,.8,26.6,STL,.5); for(const s of [-1,1]){ const x=bx0+s*20*Math.cos(.5), z=bz0-s*20*Math.sin(.5); const d=new T.CylinderGeometry(3.2,3.2,3,16); d.translate(x,15.8,z); put(new T.Mesh(d,STN)); const dm=new T.SphereGeometry(3.4,16,8,0,Math.PI*2,0,Math.PI/2); dm.translate(x,18.8,z); put(new T.Mesh(dm,MB.CU)); } }
      // 둘레 도시(명동·회현)
      const vl=[]; let s2=83; const r2=()=>{ s2=(s2*16807)%2147483647; return s2/2147483647; };
      for(let x=-480;x<=480;x+=26) for(let z=-480;z<=480;z+=26){ if(Math.hypot(x,z+8)<62) continue; if(z>0&&Math.abs(x)<z*.9+70&&z<320) continue; if(Math.hypot(x+78,z-96)<36) continue; if(r2()<.12) continue; const xx=x+(r2()-.5)*6, zz=z+(r2()-.5)*6; const d=Math.hypot(xx,zz); vl.push([xx,zz,14+r2()*8,14+r2()*8,(d<200?14:9)+r2()*(d<200?40:28),[0xc9c4b8,0xb7b2a8,0xa9a49b,0xd6cfc2,0x8f9aa3,0xbfb6a4,0x9aa3a8][Math.floor(r2()*7)]]); }
      blocks7(vl,0);
      E.forest([[-30,0,24,8,0,undefined,.8],[30,0,24,8,0,undefined,.8],[-55,0,40,9,0,undefined,.8],[55,0,40,9,0,undefined,.8]],{trunks:true,cast:true,grp:K.life});
      K.cur=prev; }
    tidy7(1); K.cur=null; }},
};
