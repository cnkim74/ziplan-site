__bsigFill({"tokyostation":function(K){
// 출처: 도쿄문화재연구소 미술계 동향 「도쿄역 마루노우치 역사 복원」(다쓰노 긴고·가사이 만지 설계, 1914 완공, 1945 공습으로 대부분 소실, 전후 팔각 지붕, 2007 착공 2012.10.1 전면 개관, 남·북 돔과 내외장 재현, 지하 1·2층 신설해 면진 장치) · 재팬타임스 2012.10.23 「Tokyo Station's Marunouchi side restored to 1914 glory」(길이 335 m, 붉은 벽돌·돌 정면, 5년 반 공사, 호텔) · JR동일본 기술지 「丸の内駅舎の免震」(약 335 m, 1914 3층으로 개업·전후 2층, 3층 복원, 납 플러그 적층 고무 약 350개·오일 댐퍼 160개)
// 추정: 깊이(날개 약 20 m·중앙 약 26 m), 층 높이·처마 높이(약 17 m), 돔 지름(약 20 m)·꼭대기 높이(약 35 m), 중앙·중간 탑옥 위치와 지붕 높이, 창 간격, 앞 광장·교코 거리·주변 고층 건물(마루노우치 빌딩·신마루 빌딩·JP 타워·그랑 도쿄)의 크기·위치 — 개략 배치
        const T=K.T;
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

    const BRK=tmat('ts_brick',512,(g,N,rr)=>{ g.fillStyle='#8c3b2a'; g.fillRect(0,0,N,N); const bh=8; for(let y=0;y<N;y+=bh){ const off=(y/bh)%2?12:0; for(let x=-off;x<N;x+=24){ const t=rr(); g.fillStyle=t<.3?'#a04a35':t<.6?'#93412f':t<.85?'#a85540':'#7d3526'; g.fillRect(x+1,y+1,22,bh-2); } } for(const yb of [0,N/2]){ g.fillStyle='#e9e2d2'; g.fillRect(0,yb,N,26); g.fillStyle='rgba(120,110,95,.4)'; g.fillRect(0,yb+24,N,2); } },0x9a4632,{roughness:.88});
    const STN=K.col(0xe6dfcf,{roughness:.85}), SLT=K.col(0x3d4247,{roughness:.6,metalness:.2}), SLU=K.col(0x2b2e31,{roughness:.8}), CU=K.col(0x5d7a6e,{roughness:.5,metalness:.4}), GLS=K.col(0x273038,{roughness:.25,metalness:.4}), DK=K.col(0x2a2624,{roughness:.8});
    const WINM=tmat('ts_win',128,(g,N)=>{ g.fillStyle='#e9e2d2'; g.fillRect(0,0,N,N); g.fillStyle='#1d2328'; g.fillRect(22,18,N-44,N-30); g.fillStyle='#d9d2c2'; g.fillRect(N/2-3,18,6,N-30); g.fillRect(22,N*.45,N-44,5); },0x3a3a3a,{roughness:.6});
    // 큰 상자(UV = 월드 m / 8): 벽돌 결이 크기에 맞게 — 흰 띠가 4 m마다
    const wbx=(x,y,z,w,h,d)=>{ const g=new T.BoxGeometry(w,h,d); const p=g.attributes.position, uv=g.attributes.uv, nm=g.attributes.normal; for(let i=0;i<p.count;i++){ const X=p.getX(i)+x, Y=p.getY(i)+y+h/2, Z=p.getZ(i)+z; const ax=Math.abs(nm.getX(i)), ay=Math.abs(nm.getY(i)); uv.setXY(i,(ax>.5?Z:X)/8,(ay>.5?Z:Y)/8); } g.translate(x,y+h/2,z); return g; };
    const WL=[]; const wins=(x0,x1,zf,ry,floors,sp)=>{ const n=Math.max(1,Math.round((x1-x0)/sp)); for(const [yy,hh] of floors) for(let i=0;i<n;i++){ const t=x0+(x1-x0)*(i+.5)/n; WL.push(ry?[zf,yy,t,ry,1.6,hh]:[t,yy,zf,0,1.6,hh]); } };
    // ================= 배경(K.life): 역 앞 광장 · 교코 거리 · 마루노우치 고층 · 선로 · 야에스 =================
    LIFE(()=>{
      E.terrain(-1500,1500,-1500,1500,40,40,()=>0,(x,z)=>{ const n=E.fbm(x*.01,z*.01,2); return [.5+.03*n,.5+.03*n,.5+.03*n]; });
      // 광장(화강석) · 잔디 띠 · 교코 거리(서쪽 = +z)
      E.plane(E.BAK,0,.03,60,300,70); const GRN=K.col(0x4a6632,{roughness:1}); for(const sx of [-1,1]) K.b(sx*55,.03,58,60,.12,26,GRN); E.plane(E.BAK,0,.04,230,36,280);
      const GK=[]; for(let z=160;z<380;z+=9) for(const sx of [-1,1]) GK.push([sx*21,0,z,11,0,.2]); E.forest(GK,{trunks:true});
      // 고층 건물(앞 양옆 · 뒤 야에스) — [x,z,w,d,h,색]
      const BL=[[-120,150,70,60,180,'#8a919a'],[105,150,70,60,198,'#7d8792'],[-240,120,70,60,200,'#9aa1a8'],[-150,-170,60,50,205,'#6f7a86'],[150,-170,60,50,205,'#6f7a86'],[230,130,70,70,150,'#a4a8ad'],[-330,200,80,70,110,'#b0b2b4'],[320,250,90,70,120,'#a8aaad'],[0,330,120,40,30,'#b9b6ad']];
      for(let i=0;i<70;i++){ const x=(E.r()-.5)*1800, z=(E.r()-.5)*1800; if(Math.abs(x)<300&&z>-260&&z<380) continue; BL.push([x,z,40+E.r()*40,40+E.r()*40,30+E.r()*90,E.r()<.5?'#9fa4aa':'#b5b3ad']); } E.blocks(BL);
      // 야에스 쪽 그랑 루프(막 지붕) — 두 탑 사이
      // 선로·승강장 지붕(뒤)
      const PF=[]; for(let i=0;i<5;i++) PF.push(bx(0,6,-45-i*16,320,.6,9)); merge(PF,K.col(0x8a8f95,{roughness:.6}),false); const PP=[]; for(let i=0;i<5;i++) for(let x=-150;x<=150;x+=15) PP.push(bx(x,0,-45-i*16,.4,6,.4)); merge(PP,K.col(0x6a6e73),false);
      // 택시·버스 정차 띠(광장 양끝)
      const CAR=[]; for(let i=0;i<14;i++) CAR.push(bx(-140+(i%7)*6+(i<7?0:230),0,34+(i%2)*3,4.5,1.5,1.8)); merge(CAR,K.col(0x2d3a4a,{roughness:.4}),false);
    });
    // ================= 역사 =================
    const Dw=20, H3=17.2, FLR=[[2.2,3.4],[7.6,3.6],[13.2,3.2]]; const G=[];
    // 날개(중앙 현관과 돔 사이): 3층 벽돌
    K.layer(0);
    for(const sx of [-1,1]){ const x0=sx*17, x1=sx*129; G.push(wbx((x0+x1)/2,0,-Dw/2,Math.abs(x1-x0),H3,Dw)); wins(Math.min(x0,x1),Math.max(x0,x1),.05,0,FLR,4.4); }
    // 중간 탑옥(앞으로 1.5 m 튀어나온 칸, 지붕이 조금 높음) — 날개마다 둘
    const PAV=[]; for(const px of [-95,-52,52,95]){ PAV.push(px); G.push(wbx(px,0,-Dw/2+.8,14,H3+3,Dw+1.6)); }
    // 중앙 현관(황실용) — 더 깊고 높게
    G.push(wbx(0,0,-12,34,H3+4,26)); wins(-14,14,1.05,0,FLR.concat([[18.4,2.4]]),4.2);
    // 남·북 돔 칸: 넓은 사각 몸 + 팔각 드럼
    for(const sx of [-1,1]){ const cx=sx*148; G.push(wbx(cx,0,-Dw/2-1,38,H3+2,Dw+6)); wins(cx-17,cx+17,2.05,0,FLR,4.2); }
    merge(G,BRK);
    // 흰 돌 띠·코니스·기단
    K.layer(1); { const B=[]; const band=(x,w,zf,d,y,hh)=>B.push(bx(x,y,zf,w,hh,d));
      for(const sx of [-1,1]){ band(sx*74.5,109,-Dw/2,Dw+.5,0,1.4); band(sx*74.5,109.6,-Dw/2,Dw+.6,H3-.7,.8); band(sx*148,38.6,-Dw/2-1,Dw+6.6,0,1.6); band(sx*148,39,-Dw/2-1,Dw+7,H3+1.3,1.0); }
      band(0,34.6,-12,26.6,0,1.6); band(0,35,-12,27,H3+3.2,1.0); for(const px of PAV){ band(px,14.6,-Dw/2+.8,Dw+2.2,H3+2.3,.9); }
      // 입구 지붕(캐노피)
      for(const cx of [-148,0,148]) band(cx,cx?16:20,cx?13.5:1.9,cx?4:3.6,5.6,.5);
      merge(B,STN); }
    // 창
    { const g=new T.PlaneGeometry(1,1); const m=new T.InstancedMesh(g,WINM,WL.length); const M4=new T.Matrix4(), Q=new T.Quaternion(), Eu=new T.Euler(); WL.forEach((w,i)=>{ Eu.set(0,w[3],0); Q.setFromEuler(Eu); M4.compose(new T.Vector3(w[0],w[1]+w[5]/2,w[2]),Q,new T.Vector3(w[4],w[5],1)); m.setMatrixAt(i,M4); }); m.instanceMatrix.needsUpdate=true; put(m,false); }
    // ================= 지붕: 슬레이트 우진각(날개) · 탑옥 · 중앙 · 돔 =================
    K.layer(2);
    for(const sx of [-1,1]) hip(sx*73,H3,-Dw/2,112,Dw+1.2,4.2,{p:1,mat:SLT,under:SLU,thk:.3,rmat:CU,rw:.4,rh:.3,nu:20,nv:8});
    for(const px of PAV) hip(px,H3+3.1,-Dw/2+.8,15,Dw+2.4,5.4,{p:.9,mat:SLT,under:SLU,thk:.3,rmat:CU,rw:.4,rh:.4,nu:10,nv:8});
    hip(0,H3+4.1,-12,35.5,27.5,10,{p:1.0,mat:SLT,under:SLU,thk:.35,rmat:CU,rw:.5,rh:.4,nu:16,nv:10}); K.b(0,H3+13,-12,2,3,2,CU);
    // 돔: 팔각 드럼(벽돌) + 팔각 돔(슬레이트) + 구리 리브 + 꼭대기 랜턴
    for(const sx of [-1,1]){ const cx=sx*148, cz=-Dw/2-1, R=10.4;
      const dr=new T.Mesh(new T.CylinderGeometry(R,R,5.5,8),BRK); dr.rotation.y=Math.PI/8; dr.position.set(cx,H3+2.3+2.75,cz); put(dr);
      K.c(cx,H3+7.8,cz,R+.6,.7,STN,8);
      const dm=new T.Mesh(new T.SphereGeometry(R+.3,8,8,0,Math.PI*2,0,Math.PI/2),SLT); dm.rotation.y=Math.PI/8; dm.scale.set(1,1.05,1); dm.position.set(cx,H3+8.4,cz); put(dm);
      // (구리 리브는 생략 — 슬레이트 팔각 면으로만)
      K.c(cx,H3+8.4+R*1.05-.4,cz,1.4,2.2,CU,8); const sp=new T.Mesh(new T.ConeGeometry(.9,2.6,8),CU); sp.position.set(cx,H3+8.4+R*1.05+3.1,cz); put(sp);
      // 돔 아래 모서리 작은 탑 4개
      const CT=[]; for(const ox of [-17,17]) for(const oz of [-11.5,11.5]) CT.push([cx+ox,H3+2.3,cz+oz]); inst(cylG(1.6,3.2,8,1.6),BRK,CT); inst((()=>{ const g=new T.ConeGeometry(2,3.6,8); g.translate(0,1.8,0); return g; })(),SLT,CT.map(c=>[c[0],c[1]+3.2,c[2]])); }
    // 입구 아치 문(어두운 면)
    { const D=[]; for(const cx of [-148,148]) for(const o of [-5,0,5]) D.push(bx(cx+o,0,2.1,3.4,4.6,.1)); for(const o of [-8,-4,0,4,8]) D.push(bx(o,0,1.1,2.8,4.2,.1)); merge(D,DK); }
        // 정리: 기본 대지(평지 바닥·도로·잔디·가로수)는 빼고 사람만
    { const rt=K.bldg.parent, st=rt&&rt.children[0]; if(st&&st!==K.bldg&&st!==K.life) st.add=()=>st;
      const la=K.life.add.bind(K.life); K.life.add=(...o)=>{ o.forEach(m=>{ if(m&&m.material===K.M.people) la(m); }); return K.life; }; }

  }});
