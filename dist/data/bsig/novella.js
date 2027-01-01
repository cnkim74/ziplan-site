__bsigFill({"novella":function(K){
    // 출처: 영어 위키백과 「Santa Maria Novella」(1279 착공·1276/1290설, 1420 봉헌, 아래 정면 대리석 1350, 알베르티 윗부분 1470·루첼라이 발주, 코린트식 기둥 넷·네모 판 띠·둥근 창과 도미니코회 문장 박공·줄무늬 벽기둥 넷·S자 소용돌이, 오른쪽 소용돌이 1920 대리석, 흰 대리석 + 녹색 사문석, 길이 약 100 m·T자 라틴 십자, 종탑·성구실 1360 탈렌티, 1572 단티 천문 기구, 광장 오벨리스크 1608 잠볼로냐 거북)
    // 출처: W. Paatz 『Die Kirchen von Florenz』 요약(florenceasitwas.wlu.edu 「Santa Maria Novella, Paatz」: 세 통로 여섯 칸, 1279~1310, 종탑은 서쪽 트랜셉트 남서 모서리·1330·네 층·꼭대기 1778 갱신, 녹색 회랑 한 변 둥근 아치 다섯·1350~60, 아벨리는 정면 아래·신랑 동쪽 묘지 담), florenceasitwas.wlu.edu 「S. Maria Novella Rafters and Bell Tower」(종탑 아래는 성구실 볼트로 이어짐)
    // 추정: 정면 폭·높이 약 32 m(정사각형 비율), 아래층 높이 15 m·띠 3 m·위층 10 m·박공 4.5 m, 신랑 폭 14 m·측랑 7 m·높이, 트랜셉트 크기, 종탑 높이 약 68 m(몸 56 m + 뾰족 지붕), 광장 크기·오벨리스크 위치, 산 파올로 회랑 위치, 회랑 크기
    // 좌표: +z = 남쪽 광장(정면), -z = 북쪽 트랜셉트·제단, -x = 서쪽(종탑·회랑), +x = 동쪽(아벨리 담)
    const T=K.T;
    // ---- 공용 조립 도구(이 build 안에서만) ----
    const put=(m,cast)=>{ m.castShadow=cast!==false; m.receiveShadow=true; (K.cur||K.layer(0)).add(m); return m; };
    const inst=(geo,mat,items,cast)=>{ if(!items.length) return null; const m=new T.InstancedMesh(geo,mat,items.length); const M4=new T.Matrix4(),Q=new T.Quaternion(),S=new T.Vector3(),V=new T.Vector3(),Eu=new T.Euler(); items.forEach((it,i)=>{ V.set(it[0],it[1],it[2]); Eu.set(it[7]||0,it[3]||0,it[8]||0); Q.setFromEuler(Eu); S.set(it[4]||1,it[5]||1,it[6]||1); M4.compose(V,Q,S); m.setMatrixAt(i,M4); }); m.instanceMatrix.needsUpdate=true; return put(m,cast); };
    const boxG=(w,h,d)=>{ const g=new T.BoxGeometry(w,h,d); g.translate(0,h/2,0); return g; };
    // 박스 조각(밑면 y) — tm을 주면 UV를 m 단위/tm로(질감 반복)
    const bx=(x,y,z,w,h,d,ry,tm)=>{ const g=new T.BoxGeometry(w,h,d); if(tm){ const uv=g.attributes.uv; const dims=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]]; for(let f=0;f<6;f++) for(let i=0;i<4;i++){ const k=f*4+i; uv.setXY(k,uv.getX(k)*dims[f][0]/tm,uv.getY(k)*dims[f][1]/tm); } } if(ry) g.rotateY(ry); g.translate(x,y+h/2,z); return g; };
    const merge=(geos,mat,cast)=>{ geos=geos.filter(Boolean); if(!geos.length) return null; let n=0; const G=geos.map(g=>g.index?g.toNonIndexed():g); for(const g of G) n+=g.attributes.position.count; const Pa=new Float32Array(n*3),Na=new Float32Array(n*3),Ua=new Float32Array(n*2); let o=0; for(const g of G){ if(!g.attributes.normal) g.computeVertexNormals(); Pa.set(g.attributes.position.array,o*3); Na.set(g.attributes.normal.array,o*3); if(g.attributes.uv) Ua.set(g.attributes.uv.array,o*2); o+=g.attributes.position.count; } const g=new T.BufferGeometry(); g.setAttribute('position',new T.BufferAttribute(Pa,3)); g.setAttribute('normal',new T.BufferAttribute(Na,3)); g.setAttribute('uv',new T.BufferAttribute(Ua,2)); return put(new T.Mesh(g,mat),cast); };
    // 평면 다각형 조각(볼록, 점 3개 이상, 같은 평면) — UV는 첫 변 방향 u·평면 안 수직 v (m/tm)
    const facetG=(pts,tm,u0,v0)=>{ tm=tm||1; const A=new T.Vector3(...pts[0]), B=new T.Vector3(...pts[1]); const eu=B.clone().sub(A).normalize(); let nn=new T.Vector3(); for(let i=2;i<pts.length&&nn.lengthSq()<1e-8;i++) nn=B.clone().sub(A).cross(new T.Vector3(...pts[i]).sub(A)); nn.normalize(); const ev=nn.clone().cross(eu); if(Math.abs(eu.y)<.5&&ev.y<0) ev.negate(); const P=[],U=[]; for(let i=1;i<pts.length-1;i++) for(const q of [pts[0],pts[i],pts[i+1]]){ P.push(q[0],q[1],q[2]); const d=new T.Vector3(...q).sub(A); U.push((u0||0)+d.dot(eu)/tm,(v0||0)+d.dot(ev)/tm); } const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(P,3)); g.setAttribute('uv',new T.Float32BufferAttribute(U,2)); g.computeVertexNormals(); return g; };
    const LIFE=f=>{ const pc=K.cur; K.cur=K.life; f(); K.cur=pc; };
    const mtex=(map,rx,ry)=>{ if(!map) return null; const t=map.clone(); t.needsUpdate=true; t.wrapS=t.wrapT=T.RepeatWrapping; t.repeat.set(rx||1,ry||1); return t; };
    const tmat=(t,hex,o)=>{ o=Object.assign({},o||{}); const tint=o.tint; delete o.tint; const m=new T.MeshStandardMaterial(Object.assign({color:t?(tint||0xffffff):hex,map:t||null,roughness:.85},o)); m.color.convertSRGBToLinear(); return m; };
    // 뷰어가 뒤에 덧붙이는 앞마당 소품(벤치·화분·큰 나무)은 빼고 사람만 남김 — build 맨 끝에서 호출
    const KEEP_PEOPLE=()=>{ const la=K.life.add.bind(K.life); K.life.add=(...o)=>{ o.forEach(m=>{ if(m&&m.material===K.M.people) la(m); }); return K.life; }; };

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
    const W=(()=>{ const TT=K.T;
      // 하늘 돔(초고층·넓은 맥락용): 뷰어 하늘 구(600)보다 카메라가 멀어질 때 검게 비는 것을 막음 — 밤이면 밤색
      const sky=(R)=>{ const g=new TT.SphereGeometry(R,32,16); const p=g.attributes.position; const mk=night=>{ const col=[]; const top=new TT.Color(night?0x0b1226:0x9fc0de).convertSRGBToLinear(), hor=new TT.Color(night?0x2a3350:0xeee9df).convertSRGBToLinear(), c=new TT.Color(); for(let i=0;i<p.count;i++){ const t=Math.max(0,Math.min(1,p.getY(i)/(R*.63))); c.copy(hor).lerp(top,Math.pow(t,.65)); col.push(c.r,c.g,c.b); } return new TT.Float32BufferAttribute(col,3); }; const cD=mk(false), cN=mk(true); g.setAttribute('color',cD); const m=new TT.Mesh(g,new TT.MeshBasicMaterial({vertexColors:true,side:TT.BackSide,fog:false,depthWrite:false})); m.renderOrder=-1; m.frustumCulled=false; let cur=0; m.onBeforeRender=(r,sc)=>{ const n=sc.fog&&sc.fog.color&&sc.fog.color.r<.3?1:0; if(n!==cur){ cur=n; g.setAttribute('color',n?cN:cD); } }; K.life.add(m); return m; };
      // life 평면(bbox 밖): 재질 m, 중심 x,z, 크기 w,d, 높이 y, 회전 ry
      const lplane=(m,x,y,z,w,d,ry)=>{ const g=new TT.PlaneGeometry(w,d); g.rotateX(-Math.PI/2); if(ry) g.rotateY(ry); g.translate(x,y,z); if(m.userData&&m.userData.tm){ const p=g.attributes.position, uv=g.attributes.uv, tm=m.userData.tm; for(let i=0;i<p.count;i++) uv.setXY(i,p.getX(i)/tm,-p.getZ(i)/tm); } const me=new TT.Mesh(g,m); me.receiveShadow=m!==WATER; K.life.add(me); return me; };
      // 다각형 바닥(life): pts [[x,z],…]
      const lpoly=(m,pts,y)=>{ pts=pts.slice(); { let a=0; for(let i=0;i<pts.length;i++){ const p=pts[i], q=pts[(i+1)%pts.length]; a+=p[0]*q[1]-q[0]*p[1]; } if(a>0) pts.reverse(); } const sh=new TT.Shape(); pts.forEach(([x,z],i)=>i?sh.lineTo(x,-z):sh.moveTo(x,-z)); const g=new TT.ShapeGeometry(sh); g.rotateX(-Math.PI/2); g.translate(0,y,0); if(m.userData&&m.userData.tm){ const p=g.attributes.position, uv=g.attributes.uv, tm=m.userData.tm; for(let i=0;i<p.count;i++) uv.setXY(i,p.getX(i)/tm,-p.getZ(i)/tm); } m.side=TT.DoubleSide; const me=new TT.Mesh(g,m); me.receiveShadow=true; K.life.add(me); return me; };
      const solid=(hex,o)=>{ const m=new TT.MeshStandardMaterial(Object.assign({color:hex,roughness:.95},o||{})); m.color.convertSRGBToLinear(); m.userData.nocast=1; return m; };
      const WATER=new TT.MeshStandardMaterial({color:0x4f7d8c,roughness:.05,metalness:.02,transparent:true,opacity:.86}); WATER.color.convertSRGBToLinear(); WATER.userData.nocast=1;
      // 창 질감: 'p' 석조 펀치창(3 m × 3.4 m 칸) · 'g' 커튼월 띠(유리 + 멀리언) — 흰 바탕, 꼭짓점 색으로 물들임
      const winTex=(kind)=>E.tex('win'+kind,256,(g,N,rr)=>{ if(kind==='g'){ g.fillStyle='#c9d1d8'; g.fillRect(0,0,N,N); for(let j=0;j<4;j++){ g.fillStyle='#f2f4f5'; g.fillRect(0,j*N/4,N,N/4*.14); for(let i=0;i<8;i++){ const t=.85+rr()*.3; g.fillStyle=`rgb(${Math.round(168*t)},${Math.round(186*t)},${Math.round(200*t)})`; g.fillRect(i*N/8+2,j*N/4+N/4*.16,N/8-4,N/4*.84); } } }
        else { g.fillStyle='#ffffff'; g.fillRect(0,0,N,N); for(let j=0;j<4;j++) for(let i=0;i<4;i++){ const lit=rr(); g.fillStyle=lit<.15?'#7d8590':'#59616b'; g.fillRect(i*N/4+N/4*.28,j*N/4+N/4*.22,N/4*.44,N/4*.56); } } });
      // 블록: [x,z,w,d,h,hex,ry,kind('p'|'g'|'n'),roofHex,roofH,roofInset]
      // 뷰 시선 확보: 뷰어 카메라(눈높이 az≈.75·정면 az=π/2, 거리는 bbox로 정해짐 — r=max(폭,깊이,높이×1.5))와 모형 사이 원뿔 안의 블록은 시선보다 낮게 깎음
      let VB=null; const vcap=(x,z,w,d,h)=>{ if(!VB){ const bb=new TT.Box3().setFromObject(K.bldg), sz=bb.getSize(new TT.Vector3()), c=bb.getCenter(new TT.Vector3()); const r=Math.max(sz.x,sz.z,sz.y*1.5); VB={c,sz,r,cams:[[.75,(r*.95+10),1.7+r*.05,.07],[1.0,(r*.95+10),1.7+r*.05,.07],[Math.PI/2,(r*1.3+12),1.7+r*.05,.18],[Math.PI/2,(r*1.3+12),Math.max(2,sz.y*.42),.18]]}; }
        let lim=h; const R0=Math.max(VB.sz.x,VB.sz.z)/2+10, br=Math.hypot(w,d)/2; for(const [a,D,yt,el] of VB.cams){ const ca=Math.cos(a), sa=Math.sin(a); const dx=x-VB.c.x, dz=z-VB.c.z; const t=(dx*ca+dz*sa)/D; if(t<0||t>1.1) continue; const p=Math.abs(-dx*sa+dz*ca); const hw=R0*(1-t)+6+br; if(p>hw) continue; const yc=yt+D*Math.sin(el); const yb=Math.min(VB.sz.y*.15,30)+4; lim=Math.min(lim,yb*(1-t)+yc*t-4); } return lim; };
      const city=(list)=>{ const by={p:[],g:[],n:[]}; list=list.map(b=>{ if(b[12]) return b; const lim=vcap(b[0],b[1],b[2],b[3],b[4]); if(lim>=b[4]) return b; if(lim<5) return null; const c=b.slice(); c[4]=lim; return c; }).filter(Boolean); list.forEach(b=>(by[b[7]||'p']||by.p).push(b)); const out=[];
        for(const k of ['p','g','n']){ const L=by[k]; if(!L.length) continue; let nv=0; for(const b of L) nv+=(b[8]!==undefined&&b[8]!==null&&b[9])?60:30; const P=new Float32Array(nv*3), N=new Float32Array(nv*3), U=new Float32Array(nv*2), C=new Float32Array(nv*3); let o=0; const c=new TT.Color(), rc=new TT.Color(); const CW=12, CH=k==='g'?15:13.6;
          let cr=0,cg=0,cb=0; const V=(px,py,pz,nx,ny,nz,u,v)=>{ const i3=o*3, i2=o*2; P[i3]=px; P[i3+1]=py; P[i3+2]=pz; N[i3]=nx; N[i3+1]=ny; N[i3+2]=nz; U[i2]=u; U[i2+1]=v; C[i3]=cr; C[i3+1]=cg; C[i3+2]=cb; o++; };
          for(const b of L){ const [x,z,w,d,h,hex,ry,kk,rh,rH,rI,by]=b; const Y0=by||0, yb=by?Y0-6:0; c.set(hex).convertSRGBToLinear(); const cs=Math.cos(ry||0), sn=Math.sin(ry||0); const hw=w/2, hd=d/2;
            const XA=lx=>lx*cs, ZA=lx=>-lx*sn; const px=(lx,lz)=>x+lx*cs+lz*sn, pz=(lx,lz)=>z-lx*sn+lz*cs;
            const SD=[[-hw,hd,hw,hd,0,1,.95],[hw,hd,hw,-hd,1,0,.86],[hw,-hd,-hw,-hd,0,-1,.9],[-hw,-hd,-hw,hd,-1,0,.86]]; const u0=((x*.37+z*.11)%1+1)%1;
            for(const [ax,az,bx,bz,nx0,nz0,sh] of SD){ const L2=Math.hypot(bx-ax,bz-az); cr=c.r*sh; cg=c.g*sh; cb=c.b*sh; const nx=nx0*cs+nz0*sn, nz=-nx0*sn+nz0*cs; const Ax=px(ax,az), Az=pz(ax,az), Bx=px(bx,bz), Bz=pz(bx,bz); const u1=u0+L2/CW, v1=h/CH, yt=h+Y0;
              V(Ax,yb,Az,nx,0,nz,u0,0); V(Bx,yb,Bz,nx,0,nz,u1,0); V(Bx,yt,Bz,nx,0,nz,u1,v1); V(Ax,yb,Az,nx,0,nz,u0,0); V(Bx,yt,Bz,nx,0,nz,u1,v1); V(Ax,yt,Az,nx,0,nz,u0,v1); }
            const yt=h+Y0;
            if(rh!==undefined&&rh!==null&&rH){ rc.set(rh).convertSRGBToLinear(); const ins=Math.max(.2,Math.min(rI||rH,Math.min(hw,hd)-.2)); const q=[[-hw,hd],[hw,hd],[hw,-hd],[-hw,-hd]], qi=[[-hw+ins,hd-ins],[hw-ins,hd-ins],[hw-ins,-hd+ins],[-hw+ins,-hd+ins]]; const sl=Math.hypot(ins,rH);
              for(let i=0;i<4;i++){ const j=(i+1)%4; const nn=SD[i]; const nx=(nn[4]*cs+nn[5]*sn)*rH/sl, nz=(-nn[4]*sn+nn[5]*cs)*rH/sl, ny=ins/sl; const sh=[1,.85,.78,.88][i]; cr=rc.r*sh; cg=rc.g*sh; cb=rc.b*sh;
                const Ax=px(q[i][0],q[i][1]), Az=pz(q[i][0],q[i][1]), Bx=px(q[j][0],q[j][1]), Bz=pz(q[j][0],q[j][1]), Cx=px(qi[j][0],qi[j][1]), Cz=pz(qi[j][0],qi[j][1]), Dx=px(qi[i][0],qi[i][1]), Dz=pz(qi[i][0],qi[i][1]);
                V(Ax,yt,Az,nx,ny,nz,.02,.02); V(Bx,yt,Bz,nx,ny,nz,.02,.02); V(Cx,yt+rH,Cz,nx,ny,nz,.02,.02); V(Ax,yt,Az,nx,ny,nz,.02,.02); V(Cx,yt+rH,Cz,nx,ny,nz,.02,.02); V(Dx,yt+rH,Dz,nx,ny,nz,.02,.02); }
              cr=rc.r; cg=rc.g; cb=rc.b; const p0=[px(qi[0][0],qi[0][1]),pz(qi[0][0],qi[0][1])], p1=[px(qi[1][0],qi[1][1]),pz(qi[1][0],qi[1][1])], p2=[px(qi[2][0],qi[2][1]),pz(qi[2][0],qi[2][1])], p3=[px(qi[3][0],qi[3][1]),pz(qi[3][0],qi[3][1])];
              V(p0[0],yt+rH,p0[1],0,1,0,.02,.02); V(p1[0],yt+rH,p1[1],0,1,0,.02,.02); V(p2[0],yt+rH,p2[1],0,1,0,.02,.02); V(p0[0],yt+rH,p0[1],0,1,0,.02,.02); V(p2[0],yt+rH,p2[1],0,1,0,.02,.02); V(p3[0],yt+rH,p3[1],0,1,0,.02,.02); }
            else { const f=k==='n'?1.02:.8; cr=c.r*f; cg=c.g*f; cb=c.b*f; const p0=[px(-hw,hd),pz(-hw,hd)], p1=[px(hw,hd),pz(hw,hd)], p2=[px(hw,-hd),pz(hw,-hd)], p3=[px(-hw,-hd),pz(-hw,-hd)]; V(p0[0],yt,p0[1],0,1,0,.02,.02); V(p1[0],yt,p1[1],0,1,0,.02,.02); V(p2[0],yt,p2[1],0,1,0,.02,.02); V(p0[0],yt,p0[1],0,1,0,.02,.02); V(p2[0],yt,p2[1],0,1,0,.02,.02); V(p3[0],yt,p3[1],0,1,0,.02,.02); } }
          const g=new TT.BufferGeometry(); g.setAttribute('position',new TT.BufferAttribute(P.subarray(0,o*3),3)); g.setAttribute('normal',new TT.BufferAttribute(N.subarray(0,o*3),3)); g.setAttribute('uv',new TT.BufferAttribute(U.subarray(0,o*2),2)); g.setAttribute('color',new TT.BufferAttribute(C.subarray(0,o*3),3));
          const tx=k==='n'?null:winTex(k); const m=new TT.Mesh(g,new TT.MeshStandardMaterial({vertexColors:true,map:tx,roughness:k==='g'?.45:.9,metalness:k==='g'?.1:0})); m.receiveShadow=true; m.castShadow=false; K.life.add(m); out.push(m); } return out; };
      // 흩뿌리기 도우미: 사각 격자 블록(가로 간격 sx·sz, 도로 폭 rw) — ok(x,z)가 false면 생략, f(x,z)→[w,d,h,hex,kind,roofHex,roofH,inset] 
      const grid=(x0,x1,z0,z1,sx,sz,rw,ok,f,ry)=>{ const L=[]; const cs=Math.cos(ry||0), sn=Math.sin(ry||0); for(let a=x0;a<x1;a+=sx) for(let b=z0;b<z1;b+=sz){ const x=a*cs+b*sn, z=-a*sn+b*cs; if(ok&&!ok(x,z)) continue; const q=f(x,z,sx-rw,sz-rw); if(!q) continue; L.push([x,z,q[0],q[1],q[2],q[3],ry||0,q[4],q[5],q[6],q[7]]); } return L; };
      // 도시 고리: o={r0,r1,step,keep(x,z)→bool, h(r)→높이, pal:[색…], gp:유리 비율, tall:[확률,최소,폭], ry, roof:[색,높이,들임] or null, fill:비율}
      const pads=(PD,ry)=>{ if(!PD.length) return; const P=new Float32Array(PD.length*18), C=new Float32Array(PD.length*18), N=new Float32Array(PD.length*18); const c=new TT.Color(); const cs=Math.cos(ry), sn=Math.sin(ry); const PV=['#aaa498','#b4aea2','#a39e94','#bbb5a9','#aea99f'], PK=['#6f8d4d','#7b9858','#66844a']; PD.forEach(([x,z,hw,y,park],i)=>{ c.set(park?PK[i%3]:PV[(i*7)%5]).convertSRGBToLinear(); const Y=y+.09; const q=[[-hw,hw],[hw,hw],[hw,-hw],[-hw,hw],[hw,-hw],[-hw,-hw]]; q.forEach((v,k)=>{ const o=i*18+k*3; P[o]=x+v[0]*cs+v[1]*sn; P[o+1]=Y; P[o+2]=z-v[0]*sn+v[1]*cs; N[o+1]=1; C[o]=c.r; C[o+1]=c.g; C[o+2]=c.b; }); }); const g=new TT.BufferGeometry(); g.setAttribute('position',new TT.BufferAttribute(P,3)); g.setAttribute('normal',new TT.BufferAttribute(N,3)); g.setAttribute('color',new TT.BufferAttribute(C,3)); const m=new TT.Mesh(g,new TT.MeshStandardMaterial({vertexColors:true,roughness:.95})); m.receiveShadow=true; K.life.add(m); }; // v18i: 블록 보도·필지 판 — 사이 바닥이 길로 읽히게
      const ring=(o)=>{ const L=[], PDs=[]; const st=o.step||50, cs=Math.cos(o.ry||0), sn=Math.sin(o.ry||0); for(let a=-o.r1;a<o.r1;a+=st) for(let b=-o.r1;b<o.r1;b+=st){ const x0=a+(E.r()-.5)*st*.25, z0=b+(E.r()-.5)*st*.25; const x=(o.cx||0)+x0*cs+z0*sn, z=(o.cz||0)-x0*sn+z0*cs; const r=Math.hypot(x0,z0); if(r<o.r0||r>o.r1) continue; if(o.keep&&!o.keep(x,z,r)) continue; if(o.clr&&x>-o.clr*.12&&z>-o.clr*.12&&Math.hypot(x,z)<o.clr) continue; if(o.pads!==false){ const px=(o.cx||0)+a*cs+b*sn, pz=(o.cz||0)-a*sn+b*cs; PDs.push([px,pz,st*.41,o.hy?o.hy(px,pz):0,E.r()<.12]); } if(E.r()>(o.fill||.65)) continue;
          const tall=o.tall&&E.r()<o.tall[0]; const gl=tall||E.r()<(o.gp||0); const w=st*(.45+E.r()*.35), d=st*(.45+E.r()*.35); const h=tall?o.tall[1]+E.r()*o.tall[2]:o.h(r,x,z); const pal=gl?(o.gpal||['#b7c5cf','#a3b4c0','#c3cdd4']):o.pal; const rf=!gl&&o.roof?o.roof:null; L.push([x,z,w,d,h,pal[Math.floor(E.r()*pal.length)],o.ry||0,gl?'g':(o.kind||'p'),rf?rf[0]:null,rf?rf[1]:0,rf?rf[2]:0,o.hy?o.hy(x,z):0]); } const out=city(L); pads(PDs,o.ry||0); return out; };
      // 맨해튼 격자: x 방향 블록 길이 bx(애비뉴 간격), z 방향 by(스트리트 간격), 블록마다 남북 두 줄로 필지를 나눔 — o={x0,x1,z0,z1,bx,bz,aw,sw,skip(x,z,w,d)→bool, h(x,z)→높이, pal, gpal, gp}
      const manh=(o)=>{ const L=[]; const bx=o.bx||260, bz=o.bz||80, aw=o.aw||30, sw=o.sw||18; for(let X=o.x0;X<o.x1;X+=bx) for(let Z=o.z0;Z<o.z1;Z+=bz){ const W0=bx-aw, D0=bz-sw; for(const row of [-1,1]){ let x=X-W0/2; while(x<X+W0/2-4){ const w=Math.min(X+W0/2-x,10+E.r()*E.r()*45); const cx=x+w/2, cz=Z+row*D0/4, d=D0/2-(E.r()<.3?E.r()*8:0); x+=w; if(o.skip&&o.skip(cx,cz,w,d)) continue; const h=o.h(cx,cz); if(h<=0) continue; const gl=h>110&&E.r()<(o.gp===undefined?.5:o.gp); const pal=gl?(o.gpal||['#a9b8c3','#9aabb7','#bcc6cc']):(o.pal||['#cbbfa8','#b9a993','#a38f7a','#d8d0c0','#9c8f84','#c4b49c']); L.push([cx,cz+(row>0?-(D0/2-d)/2:(D0/2-d)/2),w-.6,d,h,pal[Math.floor(E.r()*pal.length)],0,gl?'g':'p']); } } } return city(L); };
      // 뷰어의 일반 대지(잔디판·포장판·길·차선)를 이 모형이 떠 있는 동안만 숨김 — site 자식의 visible을 getter로 바꿔(life가 보일 때 false) 첫 프레임·썸네일에서도 적용, 'site' 단계처럼 life가 꺼지면 원래대로 보이고, 다른 모형으로 바뀌면(표식이 life에서 빠지면) 자동으로 원상
      const own=()=>{ const root=K.bldg.parent; if(!root) return; const site=root.children[0]; if(!site||site===K.bldg||site===K.life||!site.isGroup) return; const mk=new TT.Object3D(); K.life.add(mk); const on=()=>mk.parent===K.life&&!!K.life.parent&&K.life.visible;
        const hide=o=>{ try{ Object.defineProperty(o,'visible',{configurable:true,get(){ return !on(); },set(v){}}); }catch(e){} }; site.children.forEach(hide); const add0=site.add; site.add=function(...a){ if(mk.parent===K.life&&K.life.parent) a.forEach(hide); return add0.apply(this,a); }; };
      return {sky,lplane,lpoly,solid,WATER,city,grid,ring,manh,own}; })();
    // 지형(격자 좌표 직접 지정): XS·ZS 정렬된 좌표 배열, hf(x,z) 높이, cf(x,z,h,ny)→[r,g,b] sRGB, skip(x,z)→true면 그 칸 비움 — K.life(그림자 안 던짐)
    const TERR=(XS,ZS,hf,cf,skip)=>{ const TT=K.T; XS=[...new Set(XS.map(v=>+v.toFixed(3)))].sort((a,b)=>a-b); ZS=[...new Set(ZS.map(v=>+v.toFixed(3)))].sort((a,b)=>a-b); const W=XS.length, H=ZS.length, n=W*H; const Y=new Float32Array(n), P=new Float32Array(n*3), N=new Float32Array(n*3), C=new Float32Array(n*3); const lc=v=>v<.04045?v*.0773993808:Math.pow(v*.9478672986+.0521327014,2.4);
      for(let j=0;j<H;j++) for(let i=0;i<W;i++){ const k=j*W+i; Y[k]=hf(XS[i],ZS[j]); P[k*3]=XS[i]; P[k*3+1]=Y[k]; P[k*3+2]=ZS[j]; }
      for(let j=0;j<H;j++) for(let i=0;i<W;i++){ const k=j*W+i, i0=Math.max(0,i-1), i1=Math.min(W-1,i+1), j0=Math.max(0,j-1), j1=Math.min(H-1,j+1); const hx=(Y[j*W+i1]-Y[j*W+i0])/(XS[i1]-XS[i0]), hz=(Y[j1*W+i]-Y[j0*W+i])/(ZS[j1]-ZS[j0]); const L=Math.sqrt(hx*hx+1+hz*hz); N[k*3]=-hx/L; N[k*3+1]=1/L; N[k*3+2]=-hz/L; const c=cf(XS[i],ZS[j],Y[k],1/L); C[k*3]=lc(c[0]); C[k*3+1]=lc(c[1]); C[k*3+2]=lc(c[2]); }
      const I=[]; for(let j=0;j<H-1;j++) for(let i=0;i<W-1;i++){ if(skip&&skip((XS[i]+XS[i+1])/2,(ZS[j]+ZS[j+1])/2)) continue; const a=j*W+i, b=a+1, c=a+W, d=c+1; I.push(a,c,b,b,c,d); }
      const g=new TT.BufferGeometry(); g.setAttribute('position',new TT.BufferAttribute(P,3)); g.setAttribute('normal',new TT.BufferAttribute(N,3)); g.setAttribute('color',new TT.BufferAttribute(C,3)); g.setIndex(I); g.computeBoundingSphere(); const m=new TT.Mesh(g,new TT.MeshStandardMaterial({vertexColors:true,roughness:1})); m.receiveShadow=true; m.castShadow=false; K.life.add(m); return m; };
    const RNG=(a,b,st,ex)=>{ const L=[]; for(let v=a;v<=b+1e-6;v+=st) L.push(v); return L.concat(ex||[]); };
    // 눈높이 시선 확보: 카메라 방위 az 쪽 쐐기(건물 반폭 wb + 거리×.5) 안의 나무·소품을 빼는 판정 — true면 둬도 됨
    const VIEWCLEAR=(az,wb,az2,tmax)=>(x,z)=>{ tmax=tmax||Math.max(90,wb*7); for(const a of [az].concat(az2===undefined||az2===null?[]:[az2])){ const c=Math.cos(a), s=Math.sin(a); const t=x*c+z*s, l=Math.abs(-x*s+z*c); if(t>0&&t<tmax&&l<wb+t*.5) return false; } return true; };
    // ---- G3 공용: 아치 벽 · 가로수 줄 · 원형 배치 ----
    const archG=(w,h,t,ow,oh,pointed)=>{ const sh=new T.Shape(); sh.moveTo(-w/2,0); sh.lineTo(w/2,0); sh.lineTo(w/2,h); sh.lineTo(-w/2,h); sh.lineTo(-w/2,0); if(ow>0&&oh>0){ const hp=new T.Path(), r=ow/2, sp=Math.max(.01,oh-(pointed?ow*.87:r)); hp.moveTo(-r,0); hp.lineTo(-r,sp); if(pointed){ hp.quadraticCurveTo(-r,sp+ow*.6,0,oh); hp.quadraticCurveTo(r,sp+ow*.6,r,sp); } else hp.absarc(0,sp,r,Math.PI,0,true); hp.lineTo(r,0); hp.lineTo(-r,0); sh.holes.push(hp); } const g=new T.ExtrudeGeometry(sh,{depth:t,bevelEnabled:false,curveSegments:14}); g.translate(0,0,-t/2); return g; };
    const archWall=(x,y,z,w,h,t,ow,oh,mat,ry,pointed)=>{ const g=archG(w,h,t,ow,oh,pointed); if(ry) g.rotateY(ry); g.translate(x,y,z); return merge([g],mat); };
    const TREES=[]; const treeLine=(x0,z0,x1,z1,step,s,kd)=>{ const L=Math.hypot(x1-x0,z1-z0), n=Math.max(1,Math.floor(L/step)); for(let i=0;i<=n;i++){ const t=i/n; TREES.push([x0+(x1-x0)*t,0,z0+(z1-z0)*t,s||7,kd===undefined?1:kd,E.r(),.9+E.r()*.25]); } };
    const flushTrees=(o)=>{ if(TREES.length) E.forest(TREES.splice(0),o||{cast:true}); };
    // 상자 묶음(같은 재질 병합) — list: [x,y,z,w,h,d,ry]
    const boxes=(list,mat,cast)=>merge(list.map(b=>bx(b[0],b[1],b[2],b[3],b[4],b[5],b[6]||0)),mat,cast);
    // 두 점을 잇는 막대 조각(케이블·가새) — 정사각 단면 r×r
    const segG=(a,b,r)=>{ const dx=b[0]-a[0], dy=b[1]-a[1], dz=b[2]-a[2], L=Math.hypot(dx,dy,dz)||1e-3; const g=new T.BoxGeometry(r,L,r); g.translate(0,L/2,0); const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(dx/L,dy/L,dz/L)); const m4=new T.Matrix4().makeRotationFromQuaternion(q); (g.applyMatrix4||g.applyMatrix).call(g,m4); g.translate(a[0],a[1],a[2]); return g; };
    const polyG=(pts,r)=>{ const gs=[]; for(let i=0;i<pts.length-1;i++) gs.push(segG(pts[i],pts[i+1],r)); return gs; };
    // 회전체 돔(오지브·달걀형) — prof: [[r,y],...] 아래→위
    const latheM=(x,y,z,prof,mat,seg)=>{ const g=new T.LatheGeometry(prof.map(p=>new T.Vector2(Math.max(.01,p[0]),p[1])),seg||32); g.translate(x,y,z); return merge([g],mat); };
    const ovoid=(r,h,n)=>{ const P=[]; n=n||14; for(let i=0;i<=n;i++){ const t=i/n; P.push([r*Math.sin(Math.acos(t))*(1-.12*t*t),h*t]); } return P; };
    K.life.children.slice().forEach(o=>{ o.traverse(q=>{ if(q.isMesh&&[K.M.leaf1,K.M.leaf2,K.M.leaf3,K.M.trunk].includes(q.material)) q.visible=false; }); }); // 렌더러 기본 나무(원점) 숨김
    // ---- G14 A 공용: 지오메트리 합치기(인스턴스용, 위치·법선·UV 유지) ----
    const mergeG2=gs=>{ const G=gs.map(g=>g.index?g.toNonIndexed():g); let n=0; for(const g of G){ if(!g.attributes.normal) g.computeVertexNormals(); n+=g.attributes.position.count; } const P=new Float32Array(n*3), N=new Float32Array(n*3), U=new Float32Array(n*2); let o=0; for(const g of G){ P.set(g.attributes.position.array,o*3); N.set(g.attributes.normal.array,o*3); if(g.attributes.uv) U.set(g.attributes.uv.array,o*2); o+=g.attributes.position.count; } const g=new T.BufferGeometry(); g.setAttribute('position',new T.BufferAttribute(P,3)); g.setAttribute('normal',new T.BufferAttribute(N,3)); g.setAttribute('uv',new T.BufferAttribute(U,2)); return g; };
    const gab=(x,y,z,w,d,h,alongX)=>{ const sh=new T.Shape(); sh.moveTo(-w/2,0); sh.lineTo(0,h); sh.lineTo(w/2,0); sh.lineTo(-w/2,0); const g=new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false}); g.translate(0,0,-d/2); if(alongX) g.rotateY(Math.PI/2); g.translate(x,y,z); const uv=g.attributes.uv; for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)/4,uv.getY(i)/4); return g; };
    // 외쪽 지붕(한쪽으로 기운 판): x0..x1 × z0..z1, 높은 쪽 y1(z = zHi 쪽), 낮은 쪽 y0
    const lean=(x0,x1,zHi,zLo,y1,y0)=>{ const g=new T.BufferGeometry(); const P=[x0,y1,zHi, x1,y1,zHi, x1,y0,zLo, x0,y1,zHi, x1,y0,zLo, x0,y0,zLo]; const s=zLo>zHi?1:-1; const Pp=new Float32Array(P); g.setAttribute('position',new T.BufferAttribute(Pp,3)); const U=[]; for(let i=0;i<6;i++){ U.push(Pp[i*3]/4,Math.hypot(Pp[i*3+2]-zHi,Pp[i*3+1]-y1)/4); } g.setAttribute('uv',new T.BufferAttribute(new Float32Array(U),2)); g.computeVertexNormals(); if(g.attributes.normal.getY(0)<0){ const n=g.attributes.normal; for(let i=0;i<n.count;i++) n.setXYZ(i,-n.getX(i),-n.getY(i),-n.getZ(i)); const pa=g.attributes.position.array; for(const [a,b] of [[1,2],[4,5]]) for(let k=0;k<3;k++){ const t=pa[a*3+k]; pa[a*3+k]=pa[b*3+k]; pa[b*3+k]=t; } } g.computeVertexNormals(); return g; };
    // ---- G15 A 공용: 정면 칸 질감 상자 · 잘린 사각뿔(맨사드·모임지붕) · 양파 돔 ----
    // 칸 질감: 한 장 = 칸 하나(폭 bw) × 층 하나(높이 sh). o={wall,trim,glass,arch,ped,pil,base,ww,wh,wy}
    const facTex=(key,o)=>E.tex(key,256,(g,N,rr)=>{ g.fillStyle=o.wall; g.fillRect(0,0,N,N); for(let i=0;i<1500;i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.05)':'rgba(0,0,0,.05)'; g.fillRect(rr()*N,rr()*N,2,2); }
      if(o.base){ g.fillStyle='rgba(0,0,0,.16)'; for(let y=N/6;y<N;y+=N/6) g.fillRect(0,y,N,3); }
      if(o.pil){ g.fillStyle=o.trim; g.fillRect(0,0,N*.07,N); g.fillRect(N*.93,0,N*.07,N); }
      if(o.band!==false){ g.fillStyle=o.trim; g.fillRect(0,0,N,N*.05); }
      const ww=(o.ww===undefined?.4:o.ww)*N, wh=(o.wh||.52)*N, wx=(N-ww)/2, wy=(o.wy||.26)*N;
      if(ww>0){ g.fillStyle=o.trim; g.fillRect(wx-N*.04,wy-N*.04,ww+N*.08,wh+N*.1); if(o.arch){ g.beginPath(); g.arc(N/2,wy,ww/2+N*.04,Math.PI,0); g.fill(); }
        g.fillStyle=o.glass; g.fillRect(wx,wy,ww,wh); if(o.arch){ g.beginPath(); g.arc(N/2,wy,ww/2,Math.PI,0); g.fill(); }
        g.fillStyle=o.trim; g.fillRect(N/2-2,wy-(o.arch?ww/2:0),4,wh+(o.arch?ww/2:0)); for(let k=1;k<4;k++) g.fillRect(wx,wy+wh*k/4,ww,3);
        if(o.ped){ g.fillStyle=o.trim; g.beginPath(); g.moveTo(wx-N*.07,wy-N*.06); g.lineTo(N/2,wy-N*.17); g.lineTo(wx+ww+N*.07,wy-N*.06); g.closePath(); g.fill(); }
        g.fillStyle=o.trim; g.fillRect(wx-N*.06,wy+wh+N*.02,ww+N*.12,N*.035); } });
    // 칸 질감 상자: 옆면 u = 길이/bw, v = 높이/sh (윗면·밑면은 질감 한 점)
    const fbox=(x,y,z,w,h,d,bw,sh,ry)=>{ const g=new T.BoxGeometry(w,h,d); const uv=g.attributes.uv; const dims=[[d,h],[d,h],[0,0],[0,0],[w,h],[w,h]]; for(let f=0;f<6;f++) for(let i=0;i<4;i++){ const k=f*4+i; if(f===2||f===3){ uv.setXY(k,.02,.95); continue; } uv.setXY(k,uv.getX(k)*dims[f][0]/bw,uv.getY(k)*dims[f][1]/sh); } if(ry) g.rotateY(ry); g.translate(x,y+h/2,z); return g; };
    // 잘린 사각뿔(밑 w×d, 높이 h, 위는 사방 ins 들임; ins≥min/2면 용마루)
    const frust=(x,y,z,w,d,h,ins,tm,ry)=>{ const hw=w/2, hd=d/2; const tx=Math.max(.02,hw-ins), tz=Math.max(.02,hd-ins); const B=[[-hw,0,hd],[hw,0,hd],[hw,0,-hd],[-hw,0,-hd]], U=[[-tx,h,tz],[tx,h,tz],[tx,h,-tz],[-tx,h,-tz]]; const gs=[]; for(let i=0;i<4;i++){ const j=(i+1)%4; gs.push(facetG([B[i],B[j],U[j],U[i]],tm||4)); } gs.push(facetG([U[0],U[1],U[2],U[3]],tm||4)); const g=merge0(gs); if(ry) g.rotateY(ry); g.translate(x,y,z); return g; };
    const merge0=gs=>{ const G=gs.map(g=>g.index?g.toNonIndexed():g); let n=0; for(const g of G){ if(!g.attributes.normal) g.computeVertexNormals(); n+=g.attributes.position.count; } const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2); let o=0; for(const g of G){ P.set(g.attributes.position.array,o*3); N.set(g.attributes.normal.array,o*3); if(g.attributes.uv) U.set(g.attributes.uv.array,o*2); o+=g.attributes.position.count; } const g=new T.BufferGeometry(); g.setAttribute('position',new T.BufferAttribute(P,3)); g.setAttribute('normal',new T.BufferAttribute(N,3)); g.setAttribute('uv',new T.BufferAttribute(U,2)); return g; };
    // 맨사드 지붕: 아래 가파른 단(h1, 들임 i1) + 위 완만한 단(h2, 나머지)
    const mans=(x,y,z,w,d,h1,i1,h2,ry)=>[frust(x,y,z,w,d,h1,i1,4,ry),frust(x,y+h1,z,w-2*i1,d-2*i1,h2,Math.min(w,d)/2-i1,4,ry)];
    // 양파 돔 프로필(밑 반지름 r, 높이 h; 목 → 부푼 배 → 뾰족 끝)
    const onionP=(r,h)=>{ const P=[[r*.55,0],[r*.6,h*.06]]; for(let i=0;i<=12;i++){ const t=i/12; const a=t*Math.PI; const rr=r*(.6+.4*Math.sin(Math.min(1,t*1.5)*Math.PI*.5))*(t<.55?1:Math.cos((t-.55)/.45*Math.PI*.5)); P.push([Math.max(.02,rr),h*(.08+.78*t)]); } P.push([.02,h]); return P; };
    const onionG=(r,h,seg)=>{ const g=new T.LatheGeometry(onionP(r,h).map(p=>new T.Vector2(p[0],p[1])),seg||12); g.computeVertexNormals(); return g; };
    K.layer(0);

    try{
    const WM='#f1efe6', GN='#2f5a48', GN2='#3f6d58';
    const grain=(g,N,rr,n)=>{ for(let i=0;i<(n||1500);i++){ g.fillStyle=rr()<.5?'rgba(255,255,255,.06)':'rgba(90,80,60,.05)'; g.fillRect(rr()*N,rr()*N,2,2); } };
    const stripeV=(g,x,y,w,h,n)=>{ for(let i=0;i<n;i++){ g.fillStyle=i%2?WM:GN; g.fillRect(x,y+i*h/n,w,h/n); } }; // 가로 줄무늬 벽기둥
    const archStr=(g,cx,cy,r,th,n,pointed)=>{ for(let i=0;i<n;i++){ g.fillStyle=i%2?WM:GN; g.beginPath(); const a0=Math.PI+i*Math.PI/n, a1=Math.PI+(i+1)*Math.PI/n; g.arc(cx,cy,r+th,a0,a1); g.arc(cx,cy,r,a1,a0,true); g.closePath(); g.fill(); } };
    // 아래층 정면(32 × 15 m)
    const lowT=E.tex('smn_low',1024,(g,N,rr)=>{ g.fillStyle=WM; g.fillRect(0,0,N,N); grain(g,N,rr,5000); const X=v=>v/32*N, Y=v=>N-v/15*N;
      g.fillStyle=GN; g.fillRect(0,Y(15),N,N*.012); g.fillRect(0,Y(14.1),N,N*.01); g.fillRect(0,Y(1.6),N,N*.012); // 띠
      stripeV(g,0,Y(15),X(1.8),N,26); stripeV(g,N-X(1.8),Y(15),X(1.8),N,26);
      // 양쪽 칸: 위 둥근 블라인드 아치(녹·흰 테) · 아래 뾰족 아치 무덤 벽감(아벨리)
      for(const [a,b] of [[2.2,9.6],[22.4,29.8]]){ const n=3, w=(b-a)/n; for(let i=0;i<n;i++){ const cx=X(a+w*(i+.5)), r=X(w*.36); g.fillStyle='#e4e1d6'; g.fillRect(cx-r,Y(12.6),2*r,Y(7.4)-Y(12.6)); archStr(g,cx,Y(12.6),r,X(.35),9); g.fillStyle=GN; g.fillRect(cx-r-X(.35),Y(12.6),X(.35),Y(7.4)-Y(12.6)); g.fillRect(cx+r,Y(12.6),X(.35),Y(7.4)-Y(12.6));
          // 아벨리(뾰족 아치 벽감)
          const rp=X(w*.32); g.fillStyle='#d9d4c6'; g.beginPath(); g.moveTo(cx-rp,Y(1.8)); g.lineTo(cx-rp,Y(4.6)); g.quadraticCurveTo(cx-rp,Y(6.3),cx,Y(6.6)); g.quadraticCurveTo(cx+rp,Y(6.3),cx+rp,Y(4.6)); g.lineTo(cx+rp,Y(1.8)); g.closePath(); g.fill(); g.strokeStyle=GN; g.lineWidth=X(.28); g.stroke(); g.fillStyle=GN2; g.fillRect(cx-rp*.6,Y(3.4),rp*1.2,X(.25)); } }
      // 가운데 칸: 알베르티 정문(둥근 아치, 녹·흰 테) + 위 네모 무늬
      { const cx=N/2, r=X(2.4); g.fillStyle='#2b2620'; g.fillRect(cx-X(1.9),Y(7.8),X(3.8),Y(1.6)-Y(7.8)); g.fillStyle=WM; g.fillRect(cx-r-X(.6),Y(8),X(.6),Y(1.6)-Y(8)); g.fillRect(cx+r,Y(8),X(.6),Y(1.6)-Y(8)); archStr(g,cx,Y(8),r,X(.6),13); g.fillStyle='#2b2620'; g.beginPath(); g.arc(cx,Y(8),X(1.9),Math.PI,0); g.fill();
        for(const sx of [-1,1]) for(let k=0;k<2;k++){ const x=cx+sx*X(3.8+k*1.6); g.strokeStyle=GN; g.lineWidth=4; g.strokeRect(x-X(.6),Y(12.5),X(1.2),X(1.2)); g.beginPath(); g.arc(x,Y(12.5)+X(.6),X(.42),0,7); g.stroke(); } }
      // 기둥 받침 자리 그림자
      g.fillStyle='rgba(0,0,0,.08)'; for(const x of [9.9,22.1]) g.fillRect(X(x)-X(.9),Y(14.1),X(1.8),Y(0)-Y(14.1)); });
    // 중간 띠(32 × 3 m): 네모 안 원 무늬
    const attT=E.tex('smn_att',512,(g,N,rr)=>{ g.fillStyle=WM; g.fillRect(0,0,N,N); grain(g,N,rr,1200); g.fillStyle=GN; g.fillRect(0,0,N,N*.08); g.fillRect(0,N*.92,N,N*.08); const n=16, w=N/n; for(let i=0;i<n;i++){ const cx=w*(i+.5); g.fillStyle=GN; g.fillRect(cx-w*.42,N*.18,w*.84,N*.64); g.fillStyle=WM; g.fillRect(cx-w*.34,N*.24,w*.68,N*.52); g.fillStyle=GN2; g.beginPath(); g.arc(cx,N/2,w*.26,0,7); g.fill(); g.fillStyle=WM; g.beginPath(); g.arc(cx,N/2,w*.15,0,7); g.fill(); } });
    // 위층(15 × 10 m): 줄무늬 벽기둥 넷 · 둥근 창 · 네모 무늬
    const upT=E.tex('smn_up',512,(g,N,rr)=>{ g.fillStyle=WM; g.fillRect(0,0,N,N); grain(g,N,rr,2000); const X=v=>v/15*N, Y=v=>N-v/10*N;
      for(const x of [0,3.4,11.6-.0,15-1.4]) stripeV(g,X(x),0,X(1.4),N,20);
      g.fillStyle=GN; g.fillRect(0,0,N,N*.05); g.fillRect(0,N*.95,N,N*.05);
      { const cx=N/2, cy=Y(5.6); g.fillStyle=GN; g.beginPath(); g.arc(cx,cy,X(2.1),0,7); g.fill(); g.fillStyle=WM; g.beginPath(); g.arc(cx,cy,X(1.75),0,7); g.fill(); for(let k=0;k<24;k++){ g.fillStyle=k%2?GN:WM; g.beginPath(); g.arc(cx,cy,X(1.7),k/24*6.283,(k+1)/24*6.283); g.arc(cx,cy,X(1.35),(k+1)/24*6.283,k/24*6.283,true); g.fill(); } g.fillStyle='#2a3038'; g.beginPath(); g.arc(cx,cy,X(1.3),0,7); g.fill(); }
      for(const x of [2.35,12.65]) for(const y of [2.2,6.6]){ g.strokeStyle=GN; g.lineWidth=5; g.strokeRect(X(x)-X(.7),Y(y)-X(.7),X(1.4),X(1.4)); } });
    // 박공(17 × 4.5): 해 문장
    const pedT=E.tex('smn_ped',512,(g,N,rr)=>{ g.fillStyle=WM; g.fillRect(0,0,N,N); grain(g,N,rr,800); g.fillStyle=GN; g.fillRect(0,N*.9,N,N*.1); const cx=N/2, cy=N*.55; g.fillStyle='#c9a441'; for(let k=0;k<16;k++){ const a=k/16*6.283; g.beginPath(); g.moveTo(cx+Math.cos(a)*N*.05,cy+Math.sin(a)*N*.16); g.lineTo(cx+Math.cos(a+.2)*N*.12,cy+Math.sin(a+.2)*N*.38); g.lineTo(cx+Math.cos(a-.2)*N*.12,cy+Math.sin(a-.2)*N*.38); g.fill(); } g.fillStyle='#d8b450'; g.beginPath(); g.ellipse(cx,cy,N*.055,N*.19,0,0,7); g.fill(); });
    // 소용돌이(7.5 × 7): 흰 바탕 + 큰 녹색 원 무늬
    const volT=E.tex('smn_vol',512,(g,N,rr)=>{ g.fillStyle=WM; g.fillRect(0,0,N,N); grain(g,N,rr,800); const cx=N*.38, cy=N*.72; for(const [r,c] of [[.27,GN],[.23,WM],[.2,GN2],[.13,WM],[.09,GN],[.04,WM]]){ g.fillStyle=c; g.beginPath(); g.arc(cx,cy,N*r,0,7); g.fill(); } g.strokeStyle=GN; g.lineWidth=10; g.beginPath(); g.moveTo(0,N*.99); g.lineTo(N,N*.99); g.stroke(); });
    const mk=(t,hex)=>tmat(mtex(t,1,1),hex,{roughness:.55});
    const LOW=mk(lowT,0xf1efe6), ATT=mk(attT,0xf1efe6), UPm=mk(upT,0xf1efe6), PED=mk(pedT,0xf1efe6), VOL=mk(volT,0xf1efe6);
    const WMm=K.col(0xf1efe6,{roughness:.55}), GNm=K.col(0x2f5a48,{roughness:.45}), STN=K.col(0xcbbd9f,{roughness:.92}), ROOF=K.col(0x8e4d33,{roughness:.85}), DK=K.col(0x2d2a26,{roughness:.8});
    // 앞면만 질감(0..1) 주는 상자: 옆·위는 흰 대리석
    const fbx=(x,y,z,w,h,d,m)=>{ const g=new T.BoxGeometry(w,h,d); g.translate(x,y+h/2,z); return put(new T.Mesh(g,[WMm,WMm,WMm,WMm,m,WMm])); };
    // ---- 정면 ----
    const FZ=0; fbx(0,0,FZ-.75,32,15,1.5,LOW); fbx(0,15,FZ-.55,32,3,1.1,ATT); fbx(0,18,FZ-1.2,15,10,1.2,UPm);
    // 코니스(아래층 위 · 위층 위)
    merge([bx(0,14.9,FZ+.15,32.6,.5,.7),bx(0,17.9,FZ+.0,32.8,.35,.6),bx(0,27.8,FZ-.5,16,.5,1.2)],WMm);
    // 기둥 넷(녹색 사문석 몸 + 흰 주두·받침) — 높은 받침 위
    { const C=[], Wc=[]; for(const x of [-15.2,-6.1,6.1,15.2]){ const ax=x===-15.2||x===15.2; if(ax) continue; } for(const x of [-6.1,6.1,-14,14].slice(0,2)){ } for(const x of [-6.1,6.1,-14.2,14.2]){ Wc.push(bx(x,0,FZ+.55,1.9,1.6,1.9)); C.push(new T.CylinderGeometry(.5,.55,11.2,14).translate(x,1.6+5.6,FZ+.5)); Wc.push(bx(x,12.8,FZ+.5,1.4,.9,1.4)); }
      merge(C,GNm); merge(Wc,WMm); }
    // 박공(삼각 압출) + 위 테두리
    { const sh=new T.Shape(); sh.moveTo(-8.2,0); sh.lineTo(8.2,0); sh.lineTo(0,4.4); sh.lineTo(-8.2,0); const g=new T.ExtrudeGeometry(sh,{depth:1.2,bevelEnabled:false}); const p=g.attributes.position, uv=g.attributes.uv; for(let i=0;i<p.count;i++) uv.setXY(i,(p.getX(i)+8.2)/16.4,p.getY(i)/4.4); g.translate(0,28.3,FZ-1.4); merge([g],PED);
      merge([segG([-8.6,28.3,FZ-.1],[0,32.9,FZ-.1],.5),segG([8.6,28.3,FZ-.1],[0,32.9,FZ-.1],.5)],WMm); }
    // 소용돌이 둘
    for(const s of [-1,1]){ const sh=new T.Shape(); const pts=[[0,0],[7.6,0]]; sh.moveTo(0,0); sh.lineTo(7.6,0); sh.absarc(6.1,1.5,1.5,0,Math.PI*.95,false); sh.quadraticCurveTo(2.6,2.9,.2,7.2); sh.lineTo(0,7.2); sh.lineTo(0,0);
      const g=new T.ExtrudeGeometry(sh,{depth:1.0,bevelEnabled:false,curveSegments:16}); const p=g.attributes.position, uv=g.attributes.uv; for(let i=0;i<p.count;i++) uv.setXY(i,p.getX(i)/7.6,p.getY(i)/7.2); if(s<0){ g.scale(-1,1,1); } g.translate(s*7.5,18,FZ-1.2); merge([g],VOL);
    }
    // 정면 꼭대기·모서리 장식(구 · 십자)
    merge([new T.SphereGeometry(.45,10,8).translate(0,33.4,FZ-.7),new T.SphereGeometry(.45,10,8).translate(-15.5,18.5,FZ-.5),new T.SphereGeometry(.45,10,8).translate(15.5,18.5,FZ-.5)],WMm);
    // ---- 성당 몸: 신랑(14 m) · 측랑(7 m) · 트랜셉트 · 제단부 ----
    const Bd=[], Rf=[], Wn=[]; const L=84;
    Bd.push(bx(0,0,-L/2-1.5,14,24,L-3)); Rf.push(gab(0,24,-L/2-1.5,14.6,L-3,5.2,false));
    for(const s of [-1,1]){ Bd.push(bx(s*10.5,0,-L/2-1.5,7,15,L-3)); Rf.push(lean(s>0?7:-14,s>0?14:-7,0,0,0,0)); }
    // 측랑 외쪽 지붕(간단히 기운 판)
    Rf.pop(); Rf.pop(); for(const s of [-1,1]){ const g=new T.BufferGeometry(); const x0=s*7, x1=s*14.4, z0=-1.5, z1=-L; const P=[x0,19.5,z0, x1,15,z0, x1,15,z1, x0,19.5,z0, x1,15,z1, x0,19.5,z1]; if(s<0){ for(const [a,b] of [[1,2],[4,5]]) for(let k=0;k<3;k++){ const t=P[a*3+k]; P[a*3+k]=P[b*3+k]; P[b*3+k]=t; } } g.setAttribute('position',new T.Float32BufferAttribute(P,3)); g.setAttribute('uv',new T.Float32BufferAttribute(new Array(12).fill(0),2)); g.computeVertexNormals(); Rf.push(g); Bd.push(bx(s*10.5,15,-L/2-1.5,7,.01,L-3)); }
    // 트랜셉트(동서로 길게) + 제단부
    Bd.push(bx(0,0,-L-8,56,22,16)); Rf.push(gab(0,22,-L-8,56.6,16.6,5,true)); Bd.push(bx(0,0,-L-22,14,20,12)); Rf.push(gab(0,20,-L-22,14.6,12,4.6,false)); for(const x of [-21,-10.5,10.5,21]) Bd.push(bx(x,0,-L-20,8,12,8)); for(const x of [-21,-10.5,10.5,21]) Rf.push(gab(x,12,-L-20,8.4,8.4,2.4,false));
    // 옆벽 고딕 창(어두운 좁은 창)
    for(let i=0;i<6;i++){ const z=-8-i*12.5; for(const s of [-1,1]){ Wn.push(bx(s*7.02,16,z,.1,6,1.6)); Wn.push(bx(s*14.02,5,z,.1,7,1.4)); } }
    merge(Bd,STN); merge(Rf,ROOF); merge(Wn,DK,false);
    // 정면 뒤 흰 벽(신랑 박공면이 정면 위로 안 보이게)
    // ---- 종탑(서쪽 트랜셉트 남서 모서리): 네 층 몸 + 종루 + 뾰족 지붕 ----
    { const tx=-24.5, tz=-L+.5, S=7; const B=[]; B.push(bx(tx,0,tz,S,54,S)); for(const y of [22,34,46]) B.push(bx(tx,y,tz,S+.5,.6,S+.5)); B.push(bx(tx,54,tz,S+1,1,S+1)); merge(B,K.col(0xb9a27b,{roughness:.92}));
      const Wt=[]; for(const y of [26,38,48]) for(const s of [-1,1]){ Wt.push(bx(tx-1.2,y,tz+s*(S/2+.02),1,4.2-(y>45?0:1),.1)); Wt.push(bx(tx+1.2,y,tz+s*(S/2+.02),1,4.2-(y>45?0:1),.1)); Wt.push(bx(tx+s*(S/2+.02),y,tz-1.2,.1,4.2-(y>45?0:1),1)); Wt.push(bx(tx+s*(S/2+.02),y,tz+1.2,.1,4.2-(y>45?0:1),1)); } merge(Wt,DK,false);
      const sp=new T.ConeGeometry(S*.72,14,4,1); sp.rotateY(Math.PI/4); sp.translate(tx,55+7,tz); merge([sp],K.col(0x8f7e62,{roughness:.9})); merge([new T.SphereGeometry(.35,8,6).translate(tx,69.3,tz),bx(tx,69.5,tz,.15,1.6,.15)],K.col(0x9a8a60,{metalness:.5,roughness:.5}),false);
      for(const [ox,oz] of [[-1,-1],[1,-1],[-1,1],[1,1]]) merge([new T.ConeGeometry(.5,3,4).translate(tx+ox*3.3,56.5,tz+oz*3.3)],WMm,false); }
    // ---- 아벨리 담(동쪽, 뾰족 아치 벽감 줄) ----
    { const avT=E.tex('smn_av',256,(g,N,rr)=>{ g.fillStyle='#e9e5d8'; g.fillRect(0,0,N,N); grain(g,N,rr,600); const cx=N/2; g.fillStyle='#cfc9b8'; g.beginPath(); g.moveTo(cx-N*.3,N); g.lineTo(cx-N*.3,N*.45); g.quadraticCurveTo(cx-N*.3,N*.18,cx,N*.12); g.quadraticCurveTo(cx+N*.3,N*.18,cx+N*.3,N*.45); g.lineTo(cx+N*.3,N); g.fill(); g.strokeStyle=GN; g.lineWidth=12; g.stroke(); g.fillStyle=GN; g.fillRect(0,0,N,N*.06); });
      const g=fbox(17,0,-34,1.2,5.5,66,4.2,5.5); merge([g],tmat(mtex(avT,1,1),0xe9e5d8,{roughness:.8})); merge([bx(17,5.5,-34,1.6,.5,66.4)],WMm); }
    // ---- 녹색 회랑(서쪽): 아치 회랑 네 변 + 안마당 잔디 ----
    { const cx=-38, cz=-44, S=38, Hc=7; const A=[]; for(const [x,z,w,d,ry] of [[cx,cz+S/2,S,4,0],[cx,cz-S/2,S,4,0],[cx+S/2,cz,S,4,Math.PI/2],[cx-S/2,cz,S,4,Math.PI/2]]){ for(let i=0;i<5;i++){ const off=-S/2+S*(i+.5)/5; const g=archG(S/5,Hc-2,.8,S/5-1.6,Hc-3,false); g.rotateY(ry); const dx=ry?0:off, dz=ry?off:0; g.translate(x+dx,0,z+dz); A.push(g); } A.push(bx(x,Hc-2,z,ry?4:S,2.2,ry?S:4)); }
      merge(A,K.col(0xe3dccb,{roughness:.9})); merge([frust(cx,Hc+.2,cz+S/2,S+4,5,1.6,2.5,4),frust(cx,Hc+.2,cz-S/2,S+4,5,1.6,2.5,4),frust(cx+S/2,Hc+.2,cz,5,S+4,1.6,2.5,4),frust(cx-S/2,Hc+.2,cz,5,S+4,1.6,2.5,4)],ROOF);
      merge([bx(cx,0,cz,S-5,.05,S-5)],K.col(0x6f8d4d,{roughness:.95}),false);
      { const cv=fbox(cx-2,0,cz+S/2+5,S+6,11,8,4,11); merge([cv],tmat(mtex(E.tex('smn_cv',256,(g,N,rr)=>{ g.fillStyle='#e6dcc6'; g.fillRect(0,0,N,N); grain(g,N,rr,800); g.fillStyle='#3a342c'; g.fillRect(N*.38,N*.22,N*.24,N*.22); g.fillRect(N*.38,N*.62,N*.24,N*.22); g.fillStyle='#b9ae96'; g.fillRect(0,N*.93,N,N*.07); }),1,1),0xe6dcc6,{roughness:.9})); merge([frust(cx-2,11,cz+S/2+5,S+7,9,2,4.5,4)],ROOF); } merge([bx(-14.8,0,-44,1.4,8,S)],STN); }
    // ---- 광장: 포장 · 잔디 두 판 · 오벨리스크 둘(거북 받침) ----
    { const pv=tmat(mtex(E.tex('smn_pv',256,(g,N,rr)=>{ g.fillStyle='#8f897e'; g.fillRect(0,0,N,N); for(let j=0;j<8;j++) for(let i=0;i<4;i++){ const t=.85+rr()*.25; g.fillStyle=`rgb(${Math.round(160*t)},${Math.round(154*t)},${Math.round(144*t)})`; g.fillRect(i*64+(j%2)*32+1,j*32+1,62,30); } }),1,1),0xa29c91,{roughness:.95});
      const pg=new T.PlaneGeometry(110,118); pg.rotateX(-Math.PI/2); const p=pg.attributes.position, uv=pg.attributes.uv; for(let i=0;i<p.count;i++) uv.setXY(i,p.getX(i)/4,p.getZ(i)/4); pg.translate(0,.03,59); merge([pg],pv,false);
      merge([bx(-26,0,62,34,.08,40),bx(26,0,62,34,.08,40)],K.col(0x6f8f4f,{roughness:.95}),false);
      const Ob=[], Tr=[]; for(const s of [-1,1]){ const x=s*26, z=62; Ob.push(bx(x,0,z,2.6,2,2.6)); Ob.push(new T.CylinderGeometry(0,.7,1,4).rotateY(Math.PI/4).translate(x,14.5,z)); const og=new T.CylinderGeometry(.45,.75,10.5,4); og.rotateY(Math.PI/4); og.translate(x,3.2+5.25,z); Ob.push(og); for(const [ox,oz] of [[-1,-1],[1,-1],[-1,1],[1,1]]) Tr.push(new T.SphereGeometry(.42,8,6).scale(1,.5,1.2).translate(x+ox*.75,2.1,z+oz*.75)); }
      merge(Ob,K.col(0xcfc4ae,{roughness:.85})); merge(Tr,K.col(0x5d4a2e,{metalness:.5,roughness:.5}));
      merge([bx(0,0,1.6,32,.35,1.6),bx(0,0,2.8,32,.18,1.2)],STN,false);
    }
    // ---- 맥락 ----
    LIFE(()=>{
      W.lplane(W.solid(0x918b80),0,-.02,10,240,300);
      // 산 파올로 회랑(광장 남쪽, 북쪽을 봄): 아치 아홉 + 위층
      { const g=[]; for(let i=0;i<9;i++){ const a=archG(5.6,7,1,4,6,false); a.translate(-22.4+i*5.6,0,121); g.push(a); } g.push(bx(0,7,124,52,6,8)); g.push(bx(0,0,126,52,7,4)); merge(g,K.col(0xe2d7bf,{roughness:.9}),false); merge([frust(0,13,124,53,9,1.8,4.5,4)],ROOF,false); }
      // 두오모(동남동 멀리)
      { const DX=520, DZ=160; merge([new T.CylinderGeometry(24,24,20,8).translate(DX,40,DZ),bx(DX-70,0,DZ,120,40,42),bx(DX+10,0,DZ,40,34,90)],K.col(0xe6e0d0,{roughness:.9}),false);
        const P=[]; for(let i=0;i<=14;i++){ const t=i/14; P.push([23*Math.cos(t*Math.PI/2*.92)*(1-.05*t),36*Math.sin(t*Math.PI/2)]); } const dg=new T.LatheGeometry(P.map(p=>new T.Vector2(Math.max(.5,p[0]),p[1])),8); dg.rotateY(Math.PI/8); dg.translate(DX,60,DZ); merge([dg],ROOF,false); merge([new T.CylinderGeometry(3,3.6,10,8).translate(DX,101,DZ)],K.col(0xeeeae0),false); }
      // 도시 — 성당·광장·회랑 자리 비움
      W.ring({r0:50,r1:600,step:17,fill:.97,keep:(x,z)=>!(x>-62&&x<62&&z>-118&&z<135)&&!(Math.hypot(x-520,z-160)<90),h:()=>11+E.r()*8,pal:['#d9ad73','#cfa06a','#e3c18f','#c8925f','#dcc7a2'],roof:['#a35a3b',2.6,4],kind:'p'});
      const TR=[]; for(let z=10;z<110;z+=12){ TR.push([-52,0,z,8,0,E.r(),.9]); TR.push([52,0,z,8,0,E.r(),.9]); } E.forest(TR,{cast:true});
    });

    W.own(); KEEP_PEOPLE();
    }catch(e){ console.error('BSIGA novella',e.message,e.stack&&e.stack.slice(0,300)); }
  }});
