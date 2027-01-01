const BSIG_PATCH={
 samarra:{dims:"848~851년 아바스 왕조 칼리프 알무타와킬이 지음 · 안쪽 담장 약 239 × 156 m(구운 벽돌) · 반원 부벽 탑 44개(모서리 포함) · 창 28개(키블라 쪽 24개) · 문 16개 · 바깥 마당(지야다) 포함 약 443 × 374 m · 북쪽 담에서 약 27 m 떨어진 나선 첨탑 '말위야' 높이 약 52 m(자료에 따라 55 m) · 첨탑 기단 약 33 m 사각 · 나선 5바퀴(시계 반대 방향) · 예배실 기둥 464개(지금은 없음) · 2007 유네스코 세계유산 '사마라 고고 도시'",desc:"사마라 대모스크는 이라크 바그다드 북쪽 티그리스강 가의 옛 아바스 왕조 수도 사마라에 있는 모스크예요. 칼리프 알무타와킬이 848년부터 851년까지 지었고, 한때 세계에서 가장 큰 모스크로 6만 명 넘게 함께 기도할 수 있었다고 해요. 1258년 몽골 침입 뒤 무너져, 지금은 구운 벽돌로 쌓은 거대한 바깥 담장과 반원 부벽 탑 44개, 그리고 북쪽에 홀로 선 나선 첨탑만 남아 있습니다. '말위야(감긴 것)'라고 불리는 이 첨탑은 높이 약 52 m로, 바깥을 감아 도는 비탈길을 따라 시계 반대 방향으로 다섯 바퀴를 돌아 꼭대기까지 걸어 올라갈 수 있어요. 난간이 없어 아찔한 이 길은 옛 메소포타미아의 지구라트를 떠올리게 합니다. 2005년 폭발로 꼭대기 정자가 부서졌고, 지금은 복원 작업이 이어지고 있어요.",feats:["바깥을 감아 오르는 비탈길이 다섯 바퀴 도는 나선 첨탑 '말위야'(약 52 m)","한 변 약 33 m 사각 기단 위에서 시작하는 난간 없는 비탈길","길이 약 239 m·폭 약 156 m의 구운 벽돌 담장","담장 바깥에 일정하게 붙은 반원 부벽 탑 44개","키블라(남쪽) 담에 몰린 높은 창 — 예배실 기둥 464개는 사라지고 담만 남음"],see:["첨탑 기단 앞에서 올려다본 나선 비탈길과 꼭대기 정자","첨탑 꼭대기에서 내려다보는 거대한 담장 안 빈 마당","해 질 녘 사막 위로 길게 그림자를 드리우는 반원 탑의 리듬"],plan:{"w":200,"d":340,"walls":[[-78,-119.5,156,239],[-16.5,146.75,33,33]],"circles":[[0,163.25,15]],"notes":[[0,-90,"예배실(9줄 회랑, 기둥 464개 — 지금은 없음)"],[0,0,"안마당"],[0,163,"말위야 나선 첨탑"],[0,130,"북쪽 문"],[0,-135,"키블라 ↓"]],"grid":20},sec:{"h":52,"d":33,"steps":5},eye:{az:1.05,el:.05,dist:.42,cy:22,cx:0,cz:120},thumb:{c:[0,70],y:20,r:190,az:1.15,el:.2},build(K){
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
  }},
 shrinebook:{dims:"1965년 4월 20일 개관 · 프레더릭 키슬러·아르망 바르토스 설계(게제르 헬러 협력) · 약 7년에 걸친 설계·공사 · 이스라엘 박물관(예루살렘 기바트 람)의 한 동 · 건물의 약 3분의 2가 땅 아래 · 흰 도자기 타일 돔 + 마주 선 검은 현무암 벽 · 돔 둘레 물 · 사해 문서와 알레포 코덱스(10세기) 소장 · 가까이에 제2성전 시대 예루살렘 모형(1:50, 약 4,000 ㎡, 2006 이전)",desc:"성서의 전당은 예루살렘 이스라엘 박물관 안에 있는, 사해 문서를 모신 전시관이에요. 건축가 프레더릭 키슬러와 아르망 바르토스가 설계해 1965년에 문을 열었습니다. 흰 타일로 덮은 돔은 쿰란 동굴에서 처음 두루마리가 나온 항아리의 뚜껑 모양을 본뜬 것이고, 그 앞에는 검은 현무암 벽이 마주 서 있어요. 흰색과 검은색의 대비는 사해 문서 가운데 하나인 '빛의 아들들과 어둠의 아들들의 전쟁'을 떠올리게 한다고 해요. 건물의 3분의 2는 땅속에 묻혀 있어, 어두운 통로를 지나 안으로 들어가면 두루마리가 발견된 동굴에 들어가는 느낌이 듭니다. 돔 둘레는 물로 둘러싸여 있고, 물줄기가 돔을 적셔 식혀 줘요. 돔 아래 전시실 한가운데에는 이사야서 두루마리의 복제본이 커다란 두루마리 손잡이 모양 단 위에 펼쳐져 있습니다.",feats:["항아리 뚜껑을 닮아 안으로 휘며 솟는 흰 타일 돔","흰 돔과 마주 선 검은 현무암 벽 — '빛의 아들들과 어둠의 아들들'의 대비","돔을 둘러싼 물과 돔을 적시는 물줄기","3분의 2가 땅속에 묻힌 동굴 같은 전시실과 어두운 진입 통로","돔 아래 두루마리 손잡이 모양 단 위의 이사야서 두루마리 복제본"],see:["흰 돌 광장에서 검은 현무암 벽과 흰 돔을 한눈에 보는 자리","물가에서 올려다본 타일 돔의 휜 선과 물줄기","옆 야외의 제2성전 시대 예루살렘 모형과 함께 보는 박물관 언덕"],plan:{"w":130,"d":90,"walls":[[-23.2,-15,2.4,30],[-7,-19,38,38]],"circles":[[12,0,13]],"notes":[[12,0,"흰 돔(아래 전시실)"],[-22,20,"검은 현무암 벽"],[12,22,"물"],[70,40,"예루살렘 모형(1:50)"],[20,-40,"진입 통로 · 박물관 본관 쪽"]],"grid":10},sec:{"h":10,"d":34,"dome":1},eye:{az:1.22,el:.08,dist:.5,cy:4,cx:-3,cz:2},thumb:{c:[-2,0],y:4,r:52,az:1.2,el:.22},build(K){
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
  }},
 tjibaou:{dims:"1991 국제 설계공모 · 1993~1998 공사 · 1998년 개관 · 렌조 피아노 설계(RPBW) · 곶 능선을 따라 휜 약 250 m 길 · '케이스'(오두막) 10채를 세 마을로 묶음 · 케이스 높이 약 20~28 m(마을마다 가장 큰 케이스 하나) · 부지 약 8,550 ㎡ · 이로코 나무 곡선 갈빗대 + 강철 연결 · 두 겹 외피(나무 살·조절 루버) · 지붕 골판 알루미늄 · 400석 반지하 강당과 뒤 야외극장 · 누메아 중심에서 약 8 km 북동쪽 티나 반도",desc:"장마리 치바우 문화센터는 남태평양 뉴칼레도니아 누메아의 티나 반도에 있는 카나크 문화센터예요. 카나크 독립운동 지도자 장마리 치바우의 이름을 땄고, 이탈리아 건축가 렌조 피아노가 1991년 공모에서 당선되어 1998년에 문을 열었습니다. 라군과 만 사이 좁은 곶의 능선을 따라 약 250 m 길이 휘어 지나고, 그 길 옆에 '케이스'라 부르는 높이 20~28 m의 나무 오두막 10채가 세 마을로 모여 서 있어요. 케이스는 카나크 전통 오두막의 둥근 모양을 따르되, 풀을 엮는 대신 아프리카산 이로코 나무 갈빗대와 가로 살을 써서 지었습니다. 바깥 갈빗대는 위로 갈수록 열려 하늘로 뻗고, 두 겹 외피 사이로 바닷바람이 드나들며 루버를 여닫아 바람을 조절해요. 둘레의 키 큰 쿡 소나무(노퍽 소나무)와 나란히 선 케이스들은 마치 아직 다 짓지 않은 마을처럼 보입니다.",feats:["이로코 나무 곡선 갈빗대로 지은 높이 20~28 m의 케이스 10채","위로 갈수록 가로 살이 성글어지며 하늘로 열린 갈빗대 끝 — '미완성'의 실루엣","두 겹 외피와 조절 루버로 바닷바람을 끌어들이는 자연 환기","곶 능선을 따라 휜 약 250 m의 길과 세 마을(전시·도서관과 회의·작업실과 학교)","라군 쪽으로 곡면 등을 돌린 케이스와 둘레의 키 큰 쿡 소나무"],see:["라군 건너편에서 본, 숲 위로 솟은 케이스들의 줄","케이스 안에서 올려다본 두 겹 나무 살과 하늘로 열린 꼭대기","능선 길을 따라 걸으며 만나는 세 마을과 카나크 전통 오두막 정원"],plan:{"w":280,"d":120,"lines":[[[-125,-22],[-60,-11],[0,-8],[60,-11],[125,-22]]],"circles":[[-110,-4,6.5],[-91,1,8.5],[-73,1,6.5],[-57,3,6],[-18,6,6.5],[0,7,7.5],[18,6,6],[70,2,6.5],[88,-1,8],[106,-6,6]],"notes":[[-82,22,"마을 1 · 전시"],[0,26,"마을 2 · 도서관·회의"],[88,22,"마을 3 · 작업실·학교"],[0,-22,"능선 길(약 250 m)"],[0,55,"라군 →"]],"grid":20},sec:{"h":28,"d":20,"lift":0},eye:{az:1.36,el:.09,dist:.3,cy:12,cx:-50,cz:0},thumb:{c:[-45,0],y:12,r:82,az:1.25,el:.14},build(K){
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
  }},
 npm:{dims:"1961년 건립 결정 · 1965년 완공·개관 · 황바오위 설계(공모 당선안 왕다훙 안은 채택되지 않음) · 중국 전통 궁전 양식의 철근콘크리트 건물 · '기(器)'자 평면, 양옆으로 대칭으로 뻗은 날개 · 초록 유리 기와 팔작지붕 · 타이베이 스린구 와이솽시, 산을 등진 비탈 · 앞 광장의 흰 패방 '천하위공(天下爲公)'에서 긴 길과 계단을 올라 본관에 이름 · 정면 붉은 큰 문(대홍문)",desc:"국립고궁박물원은 대만 타이베이 북쪽 스린구의 산자락에 있는 박물관으로, 베이징 자금성에서 옮겨 온 황실 소장품 약 70만 점을 지키고 있어요. 1965년에 문을 열었고, 중국 고전 궁전 양식을 잘 아는 건축가 황바오위가 설계했습니다. 처음 공모에서 뽑힌 왕다훙의 현대적인 안이 정부의 요구에 따라 바뀌지 않자, 궁전풍 지붕을 얹은 황바오위 안이 지어졌다고 해요. 앞 광장의 흰 패방 '천하위공'을 지나 곧게 뻗은 길과 넓은 계단을 오르면, 초록 유리 기와 지붕을 겹겹이 얹은 본관이 양옆으로 날개를 펼친 채 산을 등지고 서 있습니다. 가운데 높은 본채 정면에는 붉은 큰 문이 있고, 흰 난간을 두른 단이 건물을 받쳐요. 이후 여러 차례 뒤쪽과 옆으로 늘려 지었고, 2007년 크게 새단장했어요.",feats:["초록 유리 기와를 겹겹이 얹은 팔작지붕 — 가운데 본채는 두 겹 처마","가운데 본채에서 양옆으로 대칭으로 뻗는 날개와 끝 누각","흰 대리석 패방 '천하위공'에서 시작하는 곧은 축의 길과 넓은 계단","흰 난간을 두른 높은 단 위의 붉은 큰 문(대홍문)","산을 등지고 앞을 내려다보는 비탈 위 자리"],see:["패방 아래에서 계단 끝 본관까지 곧게 바라보는 축","계단 위 단에서 돌아본 타이베이 분지와 앞 광장","초록 기와 처마 아래 채색 두공과 붉은 기둥"],plan:{"w":160,"d":230,"walls":[[-20,-14,40,28],[-52,-10,32,22],[20,-10,32,22],[-68,-14,16,26],[52,-14,16,26],[-40,-46,80,26]],"notes":[[0,0,"본채(두 겹 처마)"],[-46,6,"서쪽 날개"],[46,6,"동쪽 날개"],[0,-34,"뒤쪽 전시동(늘린 부분)"],[0,40,"계단"],[0,150,"패방 '천하위공'"]],"grid":20},sec:{"h":32,"d":60,"steps":3},eye:{az:1.5708,el:.08,dist:.38,cy:14,cx:0,cz:10},thumb:{c:[0,20],y:10,r:115,az:1.38,el:.2},build(K){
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
  }},
};
