__bsigFill({"nyatapola":function(K){
// 출처: 위키백과 영문 「Nyatapola Temple」(높이 33.23 m·전설 부분 30 m, 5단 기단·5층 지붕, 수호상 순서 레슬러 자이·프라탑 → 코끼리 → 싱하 → 사르둘라 → 심하니·뱌그라니, 1701.12 착공 ~ 1702.7.15 완성, 부파틴드라 말라, 싯디 락슈미, 벽돌 약 110만 장·살 나무, 금 첨탑·종, 1934·2015 지진에도 남음, 타우마디 광장 북쪽·바이라브 사원 앞) · 네팔관광청 「Nyatapole: Pride of Bhaktapur」
// 추정: 기단 한 변(아래 24 m → 위 11.5 m)·단 높이 1.75 m, 계단 폭, 지붕 너비(12.6 → 5.8 m)·층 높이, 버팀대 수, 수호상 크기·모양(단순화), 바이라브나트 사원 크기·위치(광장 동쪽), 주변 집 높이·배치
    const T=K.T;
    const WH=K.col(0xf3f2ee,{roughness:.92}), WH2=K.col(0xe2e1dc,{roughness:.95}), GR=K.col(0x5d6166,{roughness:.6}), GRD=K.col(0x3d4045,{roughness:.7}), DKW=K.col(0x2b2a29,{roughness:.8}), PIN=K.col(0x2f4a2c,{roughness:.95}), MOAT=K.M.water;
    const ST=WH2, SG2=WH2, JUN=PIN;
    // --- 공용 헬퍼(이 build 안에서만) ---
    const roofHF=(cx,ye,cz,E,D,H,o)=>{ o=o||{}; const dt=o.dt||0, so=o.sori||0, thk=o.thk||.3, sw=!!o.swap, mt=o.mat, um=o.under||mt; const EE=sw?D:E, DD=sw?E:D; const R=Math.max(0,EE-DD*(1-dt));
      const g=t=>1-Math.pow(1-Math.min(1,Math.max(0,t)),1.7); const y0=ye+H*(1-g(dt));
      const yf=(a,b)=>{ const aa=Math.abs(a)/(EE/2), bb=Math.abs(b)/(DD/2); const ta=Math.abs(a)>R/2?(Math.abs(a)-R/2)/(DD/2)+dt:0; return ye+H*(1-g(Math.max(bb,ta)))+so*Math.pow(aa,3)*Math.pow(bb,3); };
      const P=(a,b,y)=>sw?[cx+b,y,cz+a,b/2,a/2]:[cx+a,y,cz+b,a/2,b/2];
      const sheet=(a0,a1,m,dy,n)=>K.surf((u,v)=>{ const a=a0+(a1-a0)*u, b=-DD/2+DD*v; return P(a,b,yf(a,b)+dy); },n,o.nv||12,m);
      const segs=(dt>0&&dt<1)?[[-EE/2,-R/2,8],[-R/2,R/2,20],[R/2,EE/2,8]]:[[-EE/2,EE/2,o.nu||32]];
      for(const [a0,a1,n] of segs){ sheet(a0,a1,mt,0,n); sheet(a0,a1,um,-thk,n); }
      K.surf((u,v)=>{ const s=u*4, k=Math.floor(s), f=s-k; let a,b; if(k===0){a=-EE/2+EE*f;b=-DD/2;} else if(k===1){a=EE/2;b=-DD/2+DD*f;} else if(k===2){a=EE/2-EE*f;b=DD/2;} else {a=-EE/2;b=DD/2-DD*f;} const y=yf(a,b); return P(a,b,y-thk+thk*v); },64,1,um);
      if(dt>0){ for(const s of [-1,1]){ const a=s*R/2; K.surf((u,v)=>{ const b=-dt*DD/2+dt*DD*u; const yt=yf(a-s*.02,b), yb=y0-thk; return P(a-s*.05,b,yb+(yt-yb)*v); },12,1,o.gmat||um); } }
      if(R>.6&&o.ridge!==false) K.b(cx,ye+H-.15,cz,sw?(o.rw||.8):R+.5,o.rh||.5,sw?R+.5:(o.rw||.8),o.rmat||K.col(0x2b2a28)); return yf; };
    const put=(m,cast)=>{ m.castShadow=cast!==false; m.receiveShadow=true; (K.cur||K.layer(0)).add(m); return m; };
    // 인스턴스: geo(밑면 y=0 기준) 를 items=[[x,y,z,ry,sx,sy,sz]] 자리에 복제 — 기둥·판문·공포처럼 같은 부재 반복
    const inst=(geo,mat,items,cast)=>{ const m=new T.InstancedMesh(geo,mat,items.length); const M4=new T.Matrix4(),Q=new T.Quaternion(),S=new T.Vector3(),V=new T.Vector3(),E=new T.Euler(); items.forEach((it,i)=>{ V.set(it[0],it[1],it[2]); E.set(0,it[3]||0,0); Q.setFromEuler(E); S.set(it[4]||1,it[5]||1,it[6]||1); M4.compose(V,Q,S); m.setMatrixAt(i,M4); }); m.instanceMatrix.needsUpdate=true; return put(m,cast); };
    // 병합: 박스 지오메트리 여러 개를 메시 하나로 (박석 줄눈·난간살처럼 작은 조각 수백 개)
    const bx=(x,y,z,w,h,d,ry)=>{ const g=new T.BoxGeometry(w,h,d); if(ry) g.rotateY(ry); g.translate(x,y+h/2,z); return g; };
    const merge=(geos,mat,cast)=>{ if(!geos.length) return null; let n=0; const G=geos.map(g=>g.index?g.toNonIndexed():g); for(const g of G) n+=g.attributes.position.count; const Pa=new Float32Array(n*3),Na=new Float32Array(n*3),Ua=new Float32Array(n*2); let o=0; for(const g of G){ Pa.set(g.attributes.position.array,o*3); Na.set(g.attributes.normal.array,o*3); if(g.attributes.uv) Ua.set(g.attributes.uv.array,o*2); o+=g.attributes.position.count; } const g=new T.BufferGeometry(); g.setAttribute('position',new T.BufferAttribute(Pa,3)); g.setAttribute('normal',new T.BufferAttribute(Na,3)); g.setAttribute('uv',new T.BufferAttribute(Ua,2)); return put(new T.Mesh(g,mat),cast); };
    const cylG=(r,h,seg,r2)=>{ const g=new T.CylinderGeometry(r2===undefined?r*.9:r2,r,h,seg||10); g.translate(0,h/2,0); return g; };
    const boxG=(w,h,d)=>{ const g=new T.BoxGeometry(w,h,d); g.translate(0,h/2,0); return g; };
    const stairs=(x,z,yt,yb,w,n,axis,dir)=>{ const rise=(yt-yb)/n, run=.42; const gs=[]; for(let k=0;k<n-1;k++){ const h=yt-yb-(k+1)*rise, off=dir*(k+.5)*run; if(axis==='z') gs.push(bx(x,yb,z+off,w,h,run)); else gs.push(bx(x+off,yb,z,run,h,w)); } for(const s of [-1,1]){ const L=(n-1)*run; if(axis==='z') gs.push(bx(x+s*(w/2+.2),yb,z+dir*L/2,.4,yt-yb+.25,L+.2)); else gs.push(bx(x+dir*L/2,yb,z+s*(w/2+.2),L+.2,yt-yb+.25,.4)); } return merge(gs,ST); }; // 소맷돌 포함
    // 박석 줄눈: 넓은 돌판 위에 불규칙한 줄눈을 얇은 선으로 새김 (박석 느낌)
    const paving=(cx,y,cz,w,d,sx,sz,seed)=>{ const gs=[]; let r=seed||3; const rnd=()=>{ r=(r*9301+49297)%233280; return r/233280; }; for(let x=-w/2+sx*(.6+rnd()*.5);x<w/2-.5;x+=sx*(.75+rnd()*.5)) gs.push(bx(cx+x,y,cz,.09,.025,d)); for(let z=-d/2+sz*(.6+rnd()*.5);z<d/2-.5;z+=sz*(.75+rnd()*.5)) gs.push(bx(cx,y,cz+z,w,.025,.09)); return merge(gs,SG2,false); };
    const juniper=(x,z,h)=>{ K.c(x,0,z,.22,h*.35,K.M.trunk,6,{r2:.16}); const gs=[]; for(let k=0;k<4;k++){ const yy=h*(.22+k*.19), rr=h*(.26-k*.05); const g=new T.ConeGeometry(rr,h*.3,7); g.translate(x+(k%2?.3:-.3),yy+h*.15,z+(k%3-1)*.25); gs.push(g); } merge(gs,JUN); };

    // ---- 배경·바닥 공용(v13): 캔버스 질감(박석·마사토) · 높이장 지형(K.life — bbox 밖이라 썸네일 거리에 영향 없음) · 인스턴스 숲 ----
    const E=(()=>{ const TT=K.T; let sd=97; const r=()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; };
      const C=(typeof window!=='undefined')?(window.__kTex13||(window.__kTex13={})):{};
      const tex=(key,px,draw)=>{ if(C[key]) return C[key]; if(typeof document==='undefined') return null; const cv=document.createElement('canvas'); cv.width=cv.height=px; const g=cv.getContext('2d'); let s=31; const rr=()=>{ s=(s*16807)%2147483647; return s/2147483647; }; draw(g,px,rr); const t=new TT.CanvasTexture(cv); t.wrapS=t.wrapT=TT.RepeatWrapping; t.encoding=TT.sRGBEncoding; t.anisotropy=8; return C[key]=t; };
      // 박석: 회색 화강석을 가로줄로 불규칙하게(줄 높이·돌 너비가 제각각), 줄눈은 어둡게 — 512 px = 9 m
      const bakTex=()=>tex('bak',512,(g,N,rr)=>{ g.fillStyle='#6f6a61'; g.fillRect(0,0,N,N); const tones=['#a8a296','#b3ad9f','#9a9488','#a39d90','#aea89a','#958f83','#b8b2a4']; let y=0; while(y<N){ let h=Math.round(26+rr()*26); if(N-y<40) h=N-y; let x=-rr()*60; while(x<N){ const w=38+rr()*70; const j=()=>(rr()-.5)*5; g.fillStyle=tones[Math.floor(rr()*tones.length)]; for(const ox of [0,-N]){ g.beginPath(); g.moveTo(ox+x+2+j(),y+2+j()); g.lineTo(ox+x+w-2+j(),y+2+j()); g.lineTo(ox+x+w-2+j(),y+h-2+j()); g.lineTo(ox+x+2+j(),y+h-2+j()); g.closePath(); g.fill(); } x+=w; } y+=h; }
        for(let i=0;i<4000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.10)':'rgba(40,36,30,.10)'; g.fillRect(rr()*N,rr()*N,1.5,1.5); } });
      // 마사토: 옅은 황토 바탕(#d9cdb0) + 모래 알갱이 점 — 512 px = 7 m
      const masTex=()=>tex('mas',512,(g,N,rr)=>{ g.fillStyle='#cfc1a0'; g.fillRect(0,0,N,N); for(let i=0;i<0;i++){ g.fillStyle=`rgba(${rr()<.5?'190,172,135':'232,224,204'},.07)`; const x=rr()*N,y=rr()*N,w=30+rr()*90; g.beginPath(); g.ellipse(x,y,w,w*.6,rr()*3,0,7); g.fill(); } const cs=['#bfae88','#dacfb4','#ae9d77','#9c8d6f','#c8b997']; for(let i=0;i<7000;i++){ g.fillStyle=cs[Math.floor(rr()*cs.length)]; const z=rr()<.85?1.2:2.4; g.fillRect(rr()*N,rr()*N,z,z); } });
      const lin=(h)=>new TT.Color(h).convertSRGBToLinear();
      const mat=(t,hex,tm,o)=>{ const m=new TT.MeshStandardMaterial(Object.assign({color:t?0xffffff:hex,map:t||null,roughness:.96},o||{})); if(!t) m.color.convertSRGBToLinear(); m.userData.tm=tm; m.userData.nocast=1; return m; };
      const BAK=mat(bakTex(),0xb9b3a6,9), MAS=mat(masTex(),0xd9cdb0,7); if(BAK.map) BAK.color.setHex(0xd2cec6).convertSRGBToLinear(); if(MAS.map) MAS.color.setHex(0xd8d0c0).convertSRGBToLinear();
      // 평면 바닥 한 장(월드 좌표 UV) → 병합 큐 Q가 있으면 그쪽으로
      const plane=(m,x,y,z,w,d,q)=>{ const g=new TT.PlaneGeometry(w,d,1,1); g.rotateX(-Math.PI/2); g.translate(x,y,z); const p=g.attributes.position, uv=g.attributes.uv, tm=m.userData.tm||5; for(let i=0;i<p.count;i++) uv.setXY(i,p.getX(i)/tm,-p.getZ(i)/tm); if(q){ q(m,g); return null; } const me=new TT.Mesh(g,m); me.receiveShadow=true; (K.cur||K.layer(0)).add(me); return me; };
      // 지형: hf(x,z) 높이, cf(x,z,h,ny) → [r,g,b](sRGB 0~1). life 그룹(그림자 안 던짐)
      const terrain=(x0,x1,z0,z1,nx,nz,hf,cf,hole)=>{ // hole [hx0,hx1,hz0,hz1]: 그 사각형만 비움(격자선을 구멍 모서리에 맞춤) — 모형 바닥을 그대로 보이게
        const ax=(a0,a1,n,e)=>{ const L=[]; for(let i=0;i<=n;i++) L.push(a0+(a1-a0)*i/n); if(e) e.forEach(v=>{ if(v>a0&&v<a1) L.push(v); }); L.sort((a,b)=>a-b); return L.filter((v,i)=>i===0||v-L[i-1]>.01); };
        const XS=ax(x0,x1,nx,hole&&[hole[0],hole[1]]), ZS=ax(z0,z1,nz,hole&&[hole[2],hole[3]]); const W=XS.length, H=ZS.length, n=W*H; const Y=new Float32Array(n), P=new Float32Array(n*3), N=new Float32Array(n*3), Cc=new Float32Array(n*3);
        for(let j=0;j<H;j++) for(let i=0;i<W;i++){ const k=j*W+i, x=XS[i], z=ZS[j]; Y[k]=hf(x,z); P[k*3]=x; P[k*3+1]=Y[k]; P[k*3+2]=z; }
        const lc=v=>v<.04045?v*.0773993808:Math.pow(v*.9478672986+.0521327014,2.4);
        for(let j=0;j<H;j++) for(let i=0;i<W;i++){ const k=j*W+i, i0=Math.max(0,i-1), i1=Math.min(W-1,i+1), j0=Math.max(0,j-1), j1=Math.min(H-1,j+1); const hx=(Y[j*W+i1]-Y[j*W+i0])/(XS[i1]-XS[i0]), hz=(Y[j1*W+i]-Y[j0*W+i])/(ZS[j1]-ZS[j0]); const L=Math.sqrt(hx*hx+1+hz*hz); N[k*3]=-hx/L; N[k*3+1]=1/L; N[k*3+2]=-hz/L; const v=cf(P[k*3],P[k*3+2],Y[k],1/L); Cc[k*3]=lc(v[0]); Cc[k*3+1]=lc(v[1]); Cc[k*3+2]=lc(v[2]); }
        const I=[]; for(let j=0;j<H-1;j++) for(let i=0;i<W-1;i++){ if(hole){ const cx=(XS[i]+XS[i+1])/2, cz=(ZS[j]+ZS[j+1])/2; if(cx>hole[0]&&cx<hole[1]&&cz>hole[2]&&cz<hole[3]) continue; } const a=j*W+i, b=a+1, c=a+W, d=c+1; I.push(a,c,b,b,c,d); }
        const g=new TT.BufferGeometry(); g.setAttribute('position',new TT.BufferAttribute(P,3)); g.setAttribute('normal',new TT.BufferAttribute(N,3)); g.setAttribute('color',new TT.BufferAttribute(Cc,3)); g.setIndex(new TT.BufferAttribute(new Uint32Array(I),1)); g.computeBoundingSphere();
        const m=new TT.Mesh(g,new TT.MeshStandardMaterial({vertexColors:true,roughness:1})); m.receiveShadow=true; m.castShadow=false; K.life.add(m);
        const bs=(A,v)=>{ let lo=0, hi=A.length-2; if(v<=A[0]) return 0; if(v>=A[hi+1]) return hi; while(lo<hi){ const md=(lo+hi+1)>>1; if(A[md]<=v) lo=md; else hi=md-1; } return lo; };
        m.h=(x,z)=>{ const i=bs(XS,x), j=bs(ZS,z); const u=Math.min(1,Math.max(0,(x-XS[i])/(XS[i+1]-XS[i]))), v=Math.min(1,Math.max(0,(z-ZS[j])/(ZS[j+1]-ZS[j]))); const a=Y[j*W+i], b=Y[j*W+i+1], c=Y[(j+1)*W+i], d=Y[(j+1)*W+i+1]; return (a*(1-u)+b*u)*(1-v)+(c*(1-u)+d*u)*v; }; return m; };
      // 숲: 나무 무리 — items [x,y,z,h,kind(0 활엽 둥근 수관,1 소나무 납작 수관,2 침엽 원뿔), tone 0~1]. 수관 + 줄기 InstancedMesh, 색은 인스턴스마다 다르게
      const mergeG=gs=>{ const G=gs.map(g=>g.index?g.toNonIndexed():g); let n=0; for(const g of G) n+=g.attributes.position.count; const P=new Float32Array(n*3), N=new Float32Array(n*3); let o=0; for(const g of G){ P.set(g.attributes.position.array,o*3); N.set(g.attributes.normal.array,o*3); o+=g.attributes.position.count; } const g=new TT.BufferGeometry(); g.setAttribute('position',new TT.BufferAttribute(P,3)); g.setAttribute('normal',new TT.BufferAttribute(N,3)); return g; };
      const crownG=[ (()=>{ const a=new TT.IcosahedronGeometry(.5,1); a.scale(1,.78,1); a.translate(0,.62,0); const b=new TT.IcosahedronGeometry(.3,0); b.translate(.22,.78,.1); return mergeG([a,b]); })(),
        (()=>{ const a=new TT.IcosahedronGeometry(.5,0); a.scale(1.15,.42,1.0); a.translate(0,.82,0); const b=new TT.IcosahedronGeometry(.32,0); b.scale(1.1,.45,1); b.translate(-.25,.66,.12); return mergeG([a,b]); })(),
        (()=>{ const a=new TT.ConeGeometry(.36,.62,7); a.translate(0,.55,0); const b=new TT.ConeGeometry(.26,.45,7); b.translate(0,.85,0); return mergeG([a,b]); })() ];
      const trunkG=(()=>{ const g=new TT.CylinderGeometry(.03,.05,.6,5); g.translate(0,.3,0); return g; })();
      const LEAF=[['#46663a','#567a43','#3a5833','#62824a','#4d6e3e'],['#34502f','#3f5d36','#2e482b','#4a6739'],['#2a432b','#344f33','#243a25']];
      const forest=(items,o)=>{ o=o||{}; const byK=[[],[],[]]; items.forEach(it=>byK[it[4]||0].push(it)); const M4=new TT.Matrix4(), Qt=new TT.Quaternion(), V=new TT.Vector3(), Sc=new TT.Vector3(), Eu=new TT.Euler(), c=new TT.Color(); const out=[];
        byK.forEach((L,k)=>{ if(!L.length) return; const cm=new TT.MeshStandardMaterial({color:0xffffff,roughness:.92,flatShading:true}); const im=new TT.InstancedMesh(crownG[k],cm,L.length); const tm=o.trunks!==false?new TT.InstancedMesh(trunkG,K.M.trunk,L.length):null;
          L.forEach((it,i)=>{ const h=it[3], w=h*(it[6]||1); Eu.set(0,(it[0]*13.1+it[2]*7.7)%6.28,0); Qt.setFromEuler(Eu); V.set(it[0],it[1],it[2]); Sc.set(w,h,w); M4.compose(V,Qt,Sc); im.setMatrixAt(i,M4); if(tm) tm.setMatrixAt(i,M4); const P=LEAF[k]; const t=it[5]===undefined?((it[0]*.37+it[2]*.61)%1+1)%1:it[5]; c.set(P[Math.floor(t*P.length)%P.length]).convertSRGBToLinear(); im.setColorAt(i,c); });
          im.instanceMatrix.needsUpdate=true; if(im.instanceColor) im.instanceColor.needsUpdate=true; im.castShadow=!!o.cast; im.receiveShadow=true; (o.grp||K.life).add(im); out.push(im); if(tm){ tm.instanceMatrix.needsUpdate=true; tm.castShadow=!!o.cast; (o.grp||K.life).add(tm); } }); return out; };
      // 숲 흩뿌리기: 영역 [x0,x1,z0,z1], 간격 sp, 높이 함수 hf, 조건 ok(x,z,h)→false면 생략, 나무 크기 hs(x,z,h)
      const scatter=(x0,x1,z0,z1,sp,hf,ok,hs,kind)=>{ const L=[]; for(let z=z0;z<z1;z+=sp) for(let x=x0;x<x1;x+=sp){ const xx=x+(r()-.5)*sp*.9, zz=z+(r()-.5)*sp*.9; const h=hf(xx,zz); if(ok&&!ok(xx,zz,h)) continue; const s=hs?hs(xx,zz,h):sp*1.2; const kd=typeof kind==='function'?kind(xx,zz,h):(kind===undefined?(r()<.45?1:0):kind); L.push([xx,h-s*.08,zz,s*(.8+r()*.45),kd,r(),.85+r()*.4]); } return L; };
      // 도시 블록(멀리, 낮게): 한 메시 · 꼭짓점 색
      const blocks=(list)=>{ if(!list.length) return; const n=list.length*30, P=new Float32Array(n*3), N=new Float32Array(n*3), Cc=new Float32Array(n*3); let o=0; const c=new TT.Color();
        const quad=(a,b,cc,d,nx,ny,nz,k)=>{ for(const q of [a,b,cc,a,cc,d]){ P[o*3]=q[0]; P[o*3+1]=q[1]; P[o*3+2]=q[2]; N[o*3]=nx; N[o*3+1]=ny; N[o*3+2]=nz; Cc[o*3]=c.r*k; Cc[o*3+1]=c.g*k; Cc[o*3+2]=c.b*k; o++; } };
        for(const [x,z,w,d,h,hex] of list){ c.set(hex).convertSRGBToLinear(); const X0=x-w/2,X1=x+w/2,Z0=z-d/2,Z1=z+d/2; quad([X0,h,Z1],[X1,h,Z1],[X1,h,Z0],[X0,h,Z0],0,1,0,1.06); quad([X0,0,Z1],[X1,0,Z1],[X1,h,Z1],[X0,h,Z1],0,0,1,.95); quad([X1,0,Z0],[X0,0,Z0],[X0,h,Z0],[X1,h,Z0],0,0,-1,.9); quad([X1,0,Z1],[X1,0,Z0],[X1,h,Z0],[X1,h,Z1],1,0,0,.86); quad([X0,0,Z0],[X0,0,Z1],[X0,h,Z1],[X0,h,Z0],-1,0,0,.86); }
        const g=new TT.BufferGeometry(); g.setAttribute('position',new TT.BufferAttribute(P,3)); g.setAttribute('normal',new TT.BufferAttribute(N,3)); g.setAttribute('color',new TT.BufferAttribute(Cc,3)); const m=new TT.Mesh(g,new TT.MeshStandardMaterial({vertexColors:true,roughness:.9})); m.receiveShadow=true; K.life.add(m); return m; };
      // 값 잡음(능선 질감)
      const hsh=(x,z)=>{ let n=Math.imul(x|0,374761393)+Math.imul(z|0,668265263)|0; n=Math.imul(n^(n>>>13),1274126177); return ((n^(n>>>16))>>>0)/4294967296; };
      const vn=(x,z)=>{ const xi=Math.floor(x), zi=Math.floor(z), xf=x-xi, zf=z-zi; const u=xf*xf*(3-2*xf), v=zf*zf*(3-2*zf); const a=hsh(xi,zi), b=hsh(xi+1,zi), c=hsh(xi,zi+1), d=hsh(xi+1,zi+1); return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v; };
      const fbm=(x,z,o)=>{ let s=0, a=.5, f=1; for(let i=0;i<(o||4);i++){ s+=a*vn(x*f,z*f); a*=.5; f*=2.03; } return s; };
      const ridged=(x,z)=>{ let s=0,a=.5,f=1; for(let i=0;i<3;i++){ s+=a*(1-Math.abs(vn(x*f,z*f)*2-1)); a*=.5; f*=2.1; } return s; };
      const ss=t=>{ t=Math.min(1,Math.max(0,t)); return t*t*(3-2*t); };
      // 산 봉우리 합: pk [x,z,rx,rz,h,pow]
      const peaks=(x,z,pk)=>{ let h=0; for(let i=0;i<pk.length;i++){ const q=pk[i]; const ax=(x-q[0])/q[2], az=(z-q[1])/q[3]; const d2=ax*ax+az*az; if(d2<1){ const d=Math.sqrt(d2); const e=1-ss(d); h=Math.max(h,q[4]*Math.pow(e,q[5]||1.3))+q[4]*.04*(1-d)*(1-d); } } return h; };
      // 기본 산색: 숲(짙은 녹색 변주) · 바위(높은 곳·급경사) · 아래 풀
      const mcol=(x,z,h,ny,o)=>{ o=o||{}; const n=fbm(x*.02,z*.02,2), m=vn(x*.006+5,z*.006); let c=[.2+.07*n,.29+.08*n,.16+.05*n]; if(m>.6) c=[c[0]*.85+.05,c[1]*.9+.04,c[2]*.85]; const rock=Math.min(1,(h>(o.rockH||150)-50?(o.rock||0)*ss((h-(o.rockH||150))/50)*ss((.9-ny)/.12)*ss((vn(x*.012,z*.012)-.35)/.2):0)+(o.cliff||0)*ss((.62-ny)/.12)); if(rock>0){ const rc=[.58+.08*n,.56+.07*n,.52+.06*n]; c=c.map((v,i)=>v+(rc[i]-v)*Math.min(1,rock)); } const low=ss((o.low||6)-h); if(low>0){ const gc=o.lowc||[.62,.66,.5]; c=c.map((v,i)=>v+(gc[i]-v)*low); } return c; };
      return {BAK,MAS,mat,plane,terrain,forest,scatter,blocks,fbm,ridged,vn,ss,peaks,mcol,r,lin,tex}; })();

    const LIFE=f=>{ const pc=K.cur; K.cur=K.life; f(); K.cur=pc; };
    const tmat=(key,px,draw,fb,o)=>{ const t=E.tex(key,px,draw); const m=new T.MeshStandardMaterial(Object.assign({color:0xffffff,map:t||null,roughness:.6},o||{})); if(!t){ m.color.set(fb); m.color.convertSRGBToLinear(); } return m; };
    // 혼가와라(本瓦) 회색 기와 + 흰 회반죽 이음매: 256px = 2 m, 기왓골 7줄
    const HT=tmat('d_htile',256,(g,N)=>{ g.fillStyle='#585c61'; g.fillRect(0,0,N,N); const n=7, cw=N/n; for(let i=0;i<n;i++){ const x=i*cw; const gr=g.createLinearGradient(x,0,x+cw,0); gr.addColorStop(0,'#4a4e53'); gr.addColorStop(.25,'#6c7076'); gr.addColorStop(.5,'#8b8f95'); gr.addColorStop(.72,'#666a70'); gr.addColorStop(1,'#46494e'); g.fillStyle=gr; g.fillRect(x+cw*.22,0,cw*.56,N); g.fillStyle='#ecebe6'; g.fillRect(x+cw*.16,0,cw*.07,N); g.fillRect(x+cw*.77,0,cw*.07,N); } g.fillStyle='rgba(30,30,30,.25)'; for(let j=0;j<8;j++) g.fillRect(0,j*N/8,N,2); },0x7a7e83,{roughness:.55,metalness:.05});
    // 석축(石垣): 다듬은 화강암 쌓기(打込接) — 512px = 8 m
    const STN=tmat('d_ishi',512,(g,N,rr)=>{ g.fillStyle='#54504a'; g.fillRect(0,0,N,N); let y=0; while(y<N){ const h=22+rr()*20; let x=-rr()*40; while(x<N){ const w=30+rr()*55; const t=128+Math.floor(rr()*50); g.fillStyle=`rgb(${t},${t-4},${t-12})`; for(const ox of [0,-N]){ g.beginPath(); g.moveTo(ox+x+2,y+2+rr()*2); g.lineTo(ox+x+w-2,y+1+rr()*3); g.lineTo(ox+x+w-1,y+h-2); g.lineTo(ox+x+1,y+h-1-rr()*3); g.closePath(); g.fill(); } x+=w; } y+=h; } for(let i=0;i<3000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.08)':'rgba(20,20,20,.1)'; g.fillRect(rr()*N,rr()*N,2,2); } },0x8a857c,{roughness:.95});
    // 격자창(格子窓): 흰 회반죽 틀 + 어두운 나무 살
    const WIN=tmat('d_hwin',128,(g,N)=>{ g.fillStyle='#ecebe6'; g.fillRect(0,0,N,N); g.fillStyle='#24211e'; g.fillRect(14,14,N-28,N-28); g.fillStyle='#8f8a82'; for(let i=0;i<7;i++) g.fillRect(20+i*(N-40)/6-3,14,6,N-28); },0x2b2a29,{roughness:.8});
    const hip=(cx,ye,cz,E,D,H,o)=>{ o=o||{}; const R=o.R!==undefined?o.R:Math.max(0,E-D), p=o.p||1.5, lift=o.lift||0, thk=o.thk||.45, us=o.us||.5, mt=o.mat, um=o.under||mt;
      const tt=(a,b)=>{ const bb=Math.abs(b)/(D/2), ta=E>R?Math.max(0,(Math.abs(a)-R/2)/((E-R)/2)):0; return [Math.min(1,Math.max(ta,bb)),bb>=ta]; };
      const yf=(a,b)=>{ const aa=Math.abs(a)/(E/2), bb=Math.abs(b)/(D/2); return ye+H*Math.pow(1-tt(a,b)[0],p)+lift*Math.pow(aa,3)*Math.pow(bb,3); };
      const sheet=(m,dy,uv)=>K.surf((u,v)=>{ const a=-E/2+E*u, b=-D/2+D*v; const f=tt(a,b)[1]; return [cx+a,yf(a,b)+dy,cz+b,uv?(f?a*us:b*us):a/2,uv?(f?b*us:a*us):b/2]; },o.nu||40,o.nv||24,m);
      sheet(mt,0,true); sheet(um,-thk,false);
      K.surf((u,v)=>{ const s=u*4, k=Math.floor(Math.min(3.999,s)), f=s-k; let a,b; if(k===0){a=-E/2+E*f;b=-D/2;} else if(k===1){a=E/2;b=-D/2+D*f;} else if(k===2){a=E/2-E*f;b=D/2;} else {a=-E/2;b=D/2-D*f;} const y=yf(a,b); return [cx+a,y-thk-(o.fas||.2)+(thk+(o.fas||.2))*v,cz+b]; },96,1,o.rim||um);
      const rw=o.rw||.55, rh=o.rh||.45;
      for(const sx of [-1,1]) for(const sz of [-1,1]){ const a0=sx*R/2, a1=sx*E/2, b1=sz*D/2; const L=Math.hypot(a1-a0,b1), nx=-b1/L, nz=(a1-a0)/L; const t0=o.hip0||0;
        K.surf((u,v)=>{ const uu=t0+(1-t0)*u, a=a0+(a1-a0)*uu, b=b1*uu, th=Math.PI*v; const ox=Math.cos(th)*rw/2; return [cx+a+nx*ox,yf(a,b)+Math.sin(th)*rh,cz+b+nz*ox]; },16,5,o.rmat||mt); }
      return yf; };
    // 연직 삼각판(박공 면): 앞면이 로컬 +z
    const tri=(x,y,z,w,h,ry,mat,dep)=>{ dep=dep||.12; const sh=new T.Shape(); sh.moveTo(-w/2,0); sh.lineTo(0,h); sh.lineTo(w/2,0); sh.lineTo(-w/2,0); const g=new T.ExtrudeGeometry(sh,{depth:dep,bevelEnabled:false}); g.translate(0,0,-dep); const m=new T.Mesh(g,mat); m.position.set(x,y,z); m.rotation.y=ry||0; return put(m); };
    // 치도리하후(千鳥破風): 지붕 경사 위에 앉은 삼각 박공 — 기와 프리즘 + 흰 박공면 + 게교(懸魚). (x,z)=처마선 위 박공 앞면 중심, ry=바깥 방향
    const chidori=(x,yb,z,w,h,ry,dep)=>{ dep=dep||h/.55+1; const c=Math.cos(ry), s=Math.sin(ry); const g=new T.ExtrudeGeometry((()=>{ const sh=new T.Shape(); sh.moveTo(-w/2-.5,-.15); sh.lineTo(0,h+.35); sh.lineTo(w/2+.5,-.15); sh.lineTo(-w/2-.5,-.15); return sh; })(),{depth:dep,bevelEnabled:false}); g.translate(0,0,-dep);
      const m=new T.Mesh(g,HT); m.position.set(x,yb,z); m.rotation.y=ry; put(m); tri(x+s*.22,yb,z+c*.22,w,h,ry,WH,.25); K.b(x+s*.3,yb+h*.62,z+c*.3,.5,h*.3,.5,WH2,ry); K.b(x+s*.3,yb+h*.78,z+c*.3,.9,.12,.5,DKW,ry); };
    // 가라하후(唐破風): 가운데 볼록, 끝이 살짝 들리는 곡선 박공
    const kara=(x,yb,z,w,h,ry,dep)=>{ dep=dep||4.2; const c=Math.cos(ry), s=Math.sin(ry); const f=t=>{ const q=Math.abs(t); return h*(.5*(1+Math.cos(Math.PI*Math.min(1,q/.92))))+(q>.8?h*.22*Math.pow((q-.8)/.2,2):0); };
      const P=(t,dz,y)=>{ const lx=t*w/2; return [x+c*lx+s*dz,y,z-s*lx+c*dz]; };
      K.surf((u,v)=>{ const t=u*2-1, dz=.6-v*dep; const p=P(t,dz,yb+f(t)+.35); return [p[0],p[1],p[2],u*w/2,v*dep/2]; },28,4,HT);
      K.surf((u,v)=>{ const t=u*2-1; const p=P(t,.55,yb+(f(t)+.1)*v); return p; },28,1,WH);
      K.surf((u,v)=>{ const t=u*2-1; const p=P(t,.62,yb+f(t)+.05+.32*v); return p; },28,1,WH2); };
    // 석축: 아래로 갈수록 바깥으로 벌어지는 곡선 경사(扇の勾配) — 윗면 w×d, 높이 h, 밑 벌어짐 bt
    const ishigaki=(cx,cz,w,d,y0,h,bt)=>{ const off=t=>bt*Math.pow(1-t,2.2);
      K.surf((u,v)=>{ const s=u*4, k=Math.floor(Math.min(3.999,s)), f=s-k, o=off(v); let x,z,L0; if(k===0){ x=-(w/2+o)+(w+2*o)*f; z=d/2+o; } else if(k===1){ x=w/2+o; z=d/2+o-(d+2*o)*f; } else if(k===2){ x=w/2+o-(w+2*o)*f; z=-(d/2+o); } else { x=-(w/2+o); z=-(d/2+o)+(d+2*o)*f; } L0=(k%2?d:w); return [cx+x,y0+h*v,cz+z,(k*(w+d)/2+f*L0)/8*2,h*v/8]; },96,10,STN);
      K.b(cx,y0+h-.3,cz,w-.1,.3,d-.1,STN); };
    // 한 층(흰 벽 몸통 + 격자창 줄)
    const WINL=[]; const story=(cx,cz,w,d,y0,h,yWin,nWin)=>{ K.b(cx,y0,cz,w,h,d,WH); for(const [ox,oz,L,ry] of [[0,d/2,w,0],[0,-d/2,w,Math.PI],[w/2,0,d,Math.PI/2],[-w/2,0,d,-Math.PI/2]]){ const n=Math.max(1,Math.floor(L/(nWin||2.6))); for(let i=0;i<n;i++){ const u=-L/2+L*(i+.5)/n; WINL.push([cx+ox+Math.cos(ry)*u+Math.sin(ry)*.03,yWin,cz+oz-Math.sin(ry)*u+Math.cos(ry)*.03,ry]); } } };
    const flushWin=()=>{ if(!WINL.length) return; const g=new T.PlaneGeometry(1.1,1.25); const m=new T.InstancedMesh(g,WIN,WINL.length); const M4=new T.Matrix4(), Q=new T.Quaternion(), E3=new T.Euler(); WINL.forEach((p,i)=>{ E3.set(0,p[3],0); Q.setFromEuler(E3); M4.compose(new T.Vector3(p[0],p[1],p[2]),Q,new T.Vector3(1,1,1)); m.setMatrixAt(i,M4); }); m.instanceMatrix.needsUpdate=true; put(m,false); WINL.length=0; };
    // 샤치호코(鯱): 회색 기와 — 몸통 + 위로 휜 꼬리
    const shachi=(x,y,z,s,sc)=>{ sc=sc||1; K.b(x,y,z,.7*sc,1.1*sc,.5*sc,GR); K.b(x-s*.25*sc,y+1.0*sc,z,.5*sc,.7*sc,.45*sc,GR); K.b(x-s*.5*sc,y+1.5*sc,z,.6*sc,.3*sc,.3*sc,GRD); };
    // 소천수(3층) — 층마다 처마, 꼭대기 이리모야
    // 흰 토담(土塀) + 기와 갓 + 총안(狹間) · 망루(櫓)
    const DW=[], DR=[], HZ=[]; const dobe=(x0,z0,x1,z1,y)=>{ const L=Math.hypot(x1-x0,z1-z0), ry=Math.atan2(x1-x0,z1-z0)+Math.PI/2; DW.push(bx((x0+x1)/2,y,(z0+z1)/2,L,2.2,.6,ry)); DR.push(bx((x0+x1)/2,y+2.2,(z0+z1)/2,L+.3,.35,1.3,ry)); const n=Math.floor(L/2.2); for(let i=0;i<n;i++){ const t=(i+.5)/n; HZ.push([x0+(x1-x0)*t,y+1.1,z0+(z1-z0)*t,ry]); } };
    const flushDobe=()=>{ merge(DW,WH); merge(DR,GR); if(HZ.length) inst(boxG(.35,.35,.7),DKW,HZ.map(h=>[h[0],h[1],h[2],h[3]])); DW.length=0; DR.length=0; HZ.length=0; };
    const yagura=(x,z,w,d,y)=>{ K.b(x,y,z,w,4.2,d,WH); K.b(x,y+4.2,z,w-1.5,3.4,d-1.5,WH); hip(x,y+3.9,z,w+2,d+2,1.3,{p:1.1,mat:HT,under:WH,thk:.25,ridge:false,nu:12,nv:8,rmat:GR}); roofHF(x,y+7.4,z,w+.6,d+.6,(d+.6)/2*.8,{dt:.45,mat:HT,under:WH,gmat:WH,thk:.25,sori:.3,rmat:GR,rw:.4,rh:.4}); };

    // 가토마도(花頭窓): 위가 종 모양인 창 — 테두리(흰) + 어두운 창면, 앞면 로컬 +z
    const KATO=[]; const kato=(x,y,z,w,h,ry)=>KATO.push([x,y,z,ry,w,h]);
    const katoG=(()=>{ const sh=new T.Shape(); const w=.5, h=1; sh.moveTo(-w,0); sh.lineTo(-w,h*.55); sh.quadraticCurveTo(-w,h*.8,-w*.55,h*.86); sh.quadraticCurveTo(-w*.25,h*.88,0,h); sh.quadraticCurveTo(w*.25,h*.88,w*.55,h*.86); sh.quadraticCurveTo(w,h*.8,w,h*.55); sh.lineTo(w,0); sh.lineTo(-w,0); const g=new T.ExtrudeGeometry(sh,{depth:.06,bevelEnabled:false,curveSegments:6}); return g; })();
    const flushKato=()=>{ if(!KATO.length) return; const DKG=K.col(0x221e1a,{roughness:.7}), FR=K.col(0x2f2a24,{roughness:.8}); inst(katoG,FR,KATO.map(k=>[k[0],k[1]-.08,k[2]+Math.cos(k[3])*.02,k[3],k[4]*1.25,k[5]*1.12,1])); inst(katoG,DKG,KATO.map(k=>[k[0]+Math.sin(k[3])*.05,k[1],k[2]+Math.cos(k[3])*.05,k[3],k[4],k[5],1])); KATO.length=0; };
    const GLD=K.col(0xd2a84a,{metalness:.55,roughness:.4,emissive:0x2a1d05,emissiveIntensity:.3});

    const BRK=tmat('ny_brick',256,(g,N,rr)=>{ g.fillStyle='#5e2f22'; g.fillRect(0,0,N,N); const bh=10, bw=30; for(let y=0,r=0;y<N;y+=bh,r++){ for(let x=(r%2)*bw/2-bw;x<N;x+=bw){ const t=rr(); g.fillStyle=t<.3?'#a0533b':t<.6?'#8f4632':t<.85?'#ad5d42':'#7d3d2b'; g.fillRect(x+1,y+1,bw-2,bh-2); } } },0x94503a,{roughness:.9});
    const PAV=tmat('ny_pav',256,(g,N,rr)=>{ g.fillStyle='#6a4a3c'; g.fillRect(0,0,N,N); const bh=12, bw=24; for(let y=0,r=0;y<N;y+=bh,r++){ for(let x=(r%2)*bw/2-bw;x<N;x+=bw){ const t=rr(); g.fillStyle=t<.4?'#9b6a55':t<.7?'#8c6150':'#a67763'; g.fillRect(x+1,y+1,bw-2,bh-2); } } for(let i=0;i<2000;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.05)':'rgba(0,0,0,.08)'; g.fillRect(rr()*N,rr()*N,2,2); } },0x8c6150,{roughness:.95}); PAV.userData.tm=3;
    const NTILE=tmat('ny_tile',256,(g,N,rr)=>{ g.fillStyle='#3d2e28'; g.fillRect(0,0,N,N); for(let y=0;y<N;y+=12){ for(let x=(y/12%2)*8;x<N;x+=16){ const t=rr(); g.fillStyle=t<.5?'#5a463d':t<.8?'#4c3b33':'#66524a'; g.fillRect(x+1,y,14,10); } } },0x4c3b33,{roughness:.85});
    const WD=K.col(0x3a2418,{roughness:.75}), WD2=K.col(0x5a3624,{roughness:.75}), RED=K.col(0x8e2a20,{roughness:.7}), GOLD=K.col(0xc9a043,{metalness:.6,roughness:.35,emissive:0x2a1d05,emissiveIntensity:.3}), STO=K.col(0x7f766b,{roughness:.9}), STO2=K.col(0x57534d,{roughness:.85});
    // 뉴아르 처마 지붕 한 겹: 사각뿔(용마루 없음), 처마 밑 버팀대, 처마 끝 종
    const SR=[], BELL=[];
    const nroof=(ye,E2,core,H2,ry)=>{ hip(0,ye,0,E2,E2,H2,{R:0,p:1.04,lift:.25,mat:NTILE,under:WD,rim:WD2,thk:.28,rmat:NTILE,ridge:false,nu:24,nv:24,hip0:.15,rw:.35,rh:.25});
      // 버팀대: 벽(core) 위쪽 → 처마 아래로 비스듬히
      const n=Math.max(3,Math.round(core/1.15)); for(const [nx,nz] of [[0,1],[0,-1],[1,0],[-1,0]]) for(let i=0;i<=n;i++){ const u=-core/2+core*i/n, ox=nz?u:nx*core/2, oz=nx?u:nz*core/2; SR.push([ox,ye-1.7,oz,Math.atan2(nx,nz)]); }
      for(const sx of [-1,1]) for(const sz of [-1,1]) BELL.push([sx*E2/2*.98,ye-.75,sz*E2/2*.98]); };
    // ================= 배경(K.life): 타우마디 광장 · 바이라브나트 사원 · 벽돌 집 · 박타푸르 시가지 =================
    LIFE(()=>{
      E.plane(PAV,6,-.03,22,130,116);
      // 바이라브나트 사원(동쪽, 3층 지붕 직사각) — 서쪽(광장 쪽)을 봄
      { const cx=39, cz=4, w=10, d=18; K.b(cx,0,cz,w+2,1.2,d+2,BRK); K.b(cx,1.2,cz,w,6,d,BRK); K.b(cx-w/2-.02,1.2,cz,.1,3,d-3,WD2); for(let i=0;i<3;i++){ const yy=7.2+i*3.2, s=1-i*.18; roofHF(cx,yy,cz,(d+4)*s,(w+4)*s,i<2?1.9:2.6,{dt:i<2?0:1,mat:NTILE,under:WD,thk:.25,sori:.2,rmat:NTILE,rw:.4,rh:.4,swap:true,nu:18,ridge:i===2}); if(i<2) K.b(cx,yy+.3,cz,w*s*.8,1.6,d*s*.85,BRK); } }
      // 광장 둘레 벽돌 집(3~4층) + 맞배 기와 지붕
      const HS=[], RF=[]; const house=(x,z,w,d,h,ry)=>{ HS.push(bx(x,0,z,w,h,d,ry)); const sh=new T.Shape(); sh.moveTo(-d/2-.7,0); sh.lineTo(0,d*.3); sh.lineTo(d/2+.7,0); sh.lineTo(-d/2-.7,0); const g=new T.ExtrudeGeometry(sh,{depth:w+1,bevelEnabled:false}); g.translate(0,0,-(w+1)/2); g.rotateY(Math.PI/2+(ry||0)); g.translate(x,h,z); RF.push(g); };
      const R=E.r; for(let x=-60;x<=26;x+=9) house(x,-32-R()*3,8.4,11,8+R()*6,0); for(let x=-60;x<=60;x+=9.5) if(x<26||x>52) house(x,60+R()*2,8.8,11,8+R()*6,0); for(let z=-24;z<=54;z+=9) house(-64-R()*2,z,11,8.6,9+R()*4,Math.PI/2); for(let z=-24;z<=54;z+=9) if(z<-12||z>22) house(62+R()*2,z,11,8.6,9+R()*4,Math.PI/2);
      merge(HS,BRK); merge(RF,NTILE); { const WW=[]; for(const g of HS){ g.computeBoundingBox(); const b=g.boundingBox, cx=(b.min.x+b.max.x)/2, cz=(b.min.z+b.max.z)/2, h=b.max.y; let nx=0,nz=0; if(Math.abs(cz)>Math.abs(cx)*.7&&Math.abs(cx)<58) nz=cz>0?-1:1; else nx=cx>0?-1:1; const face=nz?(nz>0?b.max.z:b.min.z):(nx>0?b.max.x:b.min.x); for(let yy=3.2;yy<h-1.5;yy+=2.8) for(const u of [-2.2,0,2.2]) WW.push([nz?cx+u:face+nx*.03,yy,nx?cz+u:face+nz*.03,Math.atan2(nx,nz)]); } inst(boxG(1.0,1.3,.06),K.col(0x2a1a12,{roughness:.8}),WW,false); }
      // 뒤 시가지(낮게) · 먼 산
      const BL=[]; for(let x=-900;x<900;x+=20) for(let z=-900;z<900;z+=20){ const xx=x+(R()-.5)*5, zz=z+(R()-.5)*5; if(Math.abs(xx)<80&&zz>-48&&zz<78) continue; if(Math.hypot(xx,zz)>900||R()<.12) continue; BL.push([xx,zz,9+R()*6,9+R()*6,6+R()*5,R()<.6?'#7a4636':R()<.5?'#8c5a46':'#6c4033']); }
      E.blocks(BL); E.plane(K.col(0x9a8a76,{roughness:1}),0,-.25,0,1900,1900);
      const TR=E.terrain(-2400,2400,-2400,2400,90,90,(x,z)=>{ const d=Math.hypot(x,z); return d<1000?-.2:-.2+E.ss((d-1000)/900)*(80+E.fbm(x*.002,z*.002,3)*240); },(x,z,h,ny)=>{ const n=E.fbm(x*.01,z*.01,2); return h<1?[.55,.52,.45]:[.3+.06*n,.38+.06*n,.24+.04*n]; },[-940,940,-940,940]);
    });
    // ================= 0: 5단 벽돌 기단 + 가운데 계단 + 수호상 =================
    K.layer(0);
    const PS=[21,18,15.2,12.8,10.6], PH=2.0; let y=0;
    const stW=3.4, STP=[];
    for(let k=0;k<5;k++){ const s=PS[k]; K.b(0,y,0,s,PH-.14,s,BRK); K.b(0,y+PH-.14,0,s+.12,.14,s+.12,K.col(0x7a5848,{roughness:.9})); // 단 위 돌 테두리
      // 이 단 높이만큼 남쪽 계단(앞 단 가장자리에서 이 단 가장자리까지)
      const z1=s/2, z0=(k===0?s/2+3.6:PS[k-1]/2); const n=Math.max(4,Math.round(PH/.25)); for(let i=0;i<n;i++){ const t=(i+.5)/n; STP.push(bx(0,y,z0+(z1-z0)*(i+.5)/n,stW,PH*(i+1)/n,Math.abs(z1-z0)/n+.02)); }
      for(const sx of [-1,1]) STP.push(bx(sx*(stW/2+.35),y,(z0+z1)/2,.7,PH+.25,Math.abs(z0-z1)+.1));
      y+=PH; }
    merge(STP,STO);
    // 수호상(아래부터 레슬러 → 코끼리 → 사자 → 그리핀 → 여신) — 계단 아래 끝 양옆, 단순화
    { const G=[], k0=[]; const yb=k=>k*PH, zb=k=>(k===0?PS[0]/2+2.2:(PS[k-1]+PS[k])/4+.1);
      const ped=(x,yy,z)=>G.push(bx(x,yy,z,1.4,.5,1.4));
      for(let k=0;k<5;k++) for(const sx of [-1,1]){ const x=sx*(stW/2+1.4), yy=yb(k), z=zb(k); const g0=G.length; ped(x,yy,z); const y1=yy+.5;
        if(k===0){ // 레슬러: 다리·몸통·머리·곤봉
          G.push(bx(x-.18,y1,z,.25,1.0,.3),bx(x+.18,y1,z,.25,1.0,.3),bx(x,y1+1.0,z,.75,1.0,.45),bx(x,y1+2.0,z,.4,.45,.4),bx(x+sx*.45,y1+1.2,z+.1,.16,1.2,.16)); }
        else if(k===1){ // 코끼리: 몸통·다리 4·머리·코
          for(const a of [-.35,.35]) for(const b of [-.45,.45]) G.push(bx(x+a,y1,z+b,.3,.8,.3)); G.push(bx(x,y1+.8,z,1.0,1.0,1.5),bx(x,y1+1.1,z+.85,.8,.9,.4),bx(x,y1+.3,z+1.05,.25,1.0,.25)); }
        else if(k===2||k===3){ // 사자·그리핀: 앉은 자세(뒷다리 몸통 + 세운 가슴 + 머리, 그리핀은 날개)
          G.push(bx(x,y1,z-.2,.9,.7,1.0),bx(x,y1+.4,z+.25,.7,1.1,.5),bx(x,y1+1.5,z+.32,.62,.55,.6)); if(k===3) G.push(bx(x-sx*.48,y1+.9,z,.12,.8,.9)); }
        else { // 여신(심하니·뱌그라니): 앉은 몸 + 머리 + 관
          G.push(bx(x,y1,z,.95,.6,.8),bx(x,y1+.6,z,.6,1.0,.45),bx(x,y1+1.6,z,.38,.42,.38),bx(x,y1+2.02,z,.26,.3,.26)); } for(let q=g0;q<G.length;q++){ G[q].translate(-x,-yy,-z); G[q].scale(1.35,1.35,1.35); G[q].translate(x,yy,z); } }
      { const m=merge(G,STO2); } }
    // ================= 1~5: 5층 지붕 목조 탑 =================
    const yP=y; // 기단 꼭대기
    // 1층: 벽돌 성소 + 둘레 나무 기둥 회랑, 사방 3칸 나무 문
    K.layer(1); const C1=6.0, P1=8.4, H1=3.4; K.b(0,yP,0,P1+.6,.25,P1+.6,STO); K.b(0,yP+.25,0,C1,H1,C1,BRK);
    { const P=[]; const n=6; for(let i=0;i<=n;i++){ const u=-P1/2+P1*i/n; for(const s of [-1,1]){ P.push([u,yP+.25,s*P1/2]); if(i>0&&i<n) P.push([s*P1/2,yP+.25,u]); } } inst(cylG(.16,H1-.2,8,.14),WD,P);
      const gs=[]; for(const s of [-1,1]){ gs.push(bx(0,yP+H1-.25,s*P1/2,P1+.3,.35,.35),bx(s*P1/2,yP+H1-.25,0,.35,.35,P1+.3)); } merge(gs,WD2);
      const DR=[]; for(const [nx,nz] of [[0,1],[0,-1],[1,0],[-1,0]]) for(const u of [-1.9,0,1.9]) DR.push([nz?u:nx*(C1/2+.03),yP+.25,nx?u:nz*(C1/2+.03),Math.atan2(nx,nz)]); inst(boxG(1.2,2.3,.12),WD2,DR); inst(boxG(1.5,.3,.16),RED,DR.map(d=>[d[0],d[1]+2.3,d[2],d[3]])); }
    const TS=[[12.2,5.6,2.9],[10.4,4.8,2.8],[8.8,4.1,2.7],[7.3,3.4,2.6],[6.0,2.8,2.5]]; // [지붕 너비, 다음 층 몸통 폭, 몸통 높이]
    let ye=yP+.25+H1+.6;
    for(let k=0;k<5;k++){ K.layer(1+k); const [Er,cw,ch]=TS[k]; const Hr=(Er/2)*.5; nroof(ye,Er,k===0?C1:TS[k-1][1],Hr);
      if(k<4){ const yb=ye+Hr*.28; K.b(0,yb,0,cw,ch+.4,cw,WD2); // 위층 몸통(나무 벽)
        const P=[]; for(const [nx,nz] of [[0,1],[0,-1],[1,0],[-1,0]]) for(const u of [-cw/4,cw/4]) P.push([nz?u:nx*(cw/2+.03),yb+ch*.45,nx?u:nz*(cw/2+.03),Math.atan2(nx,nz)]); inst(boxG(.9,.8,.08),K.col(0x1a120d,{roughness:.7}),P);
        K.b(0,yb+ch*.8,0,cw+.08,.22,cw+.08,RED); ye=yb+ch+.5; }
      else { // 꼭대기 금빛 첨탑(가주르)
        const yt=ye+Hr-.3; K.c(0,yt,0,.75,.5,GOLD,12,{r2:.55}); K.c(0,yt+.5,0,.55,.9,GOLD,12,{r2:.75}); K.c(0,yt+1.4,0,.42,.7,GOLD,12,{r2:.25}); K.c(0,yt+2.1,0,.22,.9,GOLD,10,{r2:.06}); K.c(0,yt+3.0,0,.12,.25,GOLD,8); } }
    // 버팀대(투날라)·종 인스턴스
    K.layer(1); { const g=new T.BoxGeometry(.22,2.3,.18); g.translate(0,1.15,0); g.rotateX(.62); inst(g,WD2,SR,false); }
    inst((()=>{ const g=new T.ConeGeometry(.22,.45,8,1,true); g.translate(0,.22,0); return g; })(),GOLD,BELL,false);
    // 정리: 기본 대지(평지 바닥·도로·잔디·가로수)는 빼고 사람만
    { const rt=K.bldg.parent, st=rt&&rt.children[0]; if(st&&st!==K.bldg&&st!==K.life) st.add=()=>st;
      const la=K.life.add.bind(K.life); K.life.add=(...o)=>{ o.forEach(m=>{ if(m&&m.material===K.M.people) la(m); }); return K.life; }; }

  }});
