const BSIG_PATCH={
 wurzburgres:{dims:"1720년 5월 22일 머릿돌 · 1744년 무렵 몸체 완성, 실내 장식은 1780년 무렵까지 · 발타자르 노이만 설계(루카스 폰 힐데브란트·막시밀리안 폰 벨슈 참여, 로베르 드 코트·제르맹 보프랑 자문) · 쇤보른 가문 영주 주교의 궁전 · 정원 쪽 정면 길이 약 167 m · 서쪽 명예의 안뜰(쿠르 도뇌르)을 세 면이 감싼 ㄷ자 몸체 + 남·북 블록마다 안뜰 둘 · 대계단 위 기둥 없는 볼트(약 18 × 30 m)와 티에폴로 천장화(약 600 ㎡ 넘음, 1752~1753) · 궁정 교회 1743 봉헌 · 1945년 3월 16일 공습으로 대부분 불탐 → 1987년 복원 마무리 · 1981 유네스코 세계유산",desc:"뷔르츠부르크 레지덴츠는 독일 뷔르츠부르크의 영주 주교들이 살던 바로크 궁전이에요. 1720년 쇤보른 가문의 영주 주교가 머릿돌을 놓았고, 젊은 건축가 발타자르 노이만이 빈과 파리의 건축가들과 의견을 나누며 거의 한 세대 만에 지었어요. 서쪽 광장을 향해 세 면이 감싼 '명예의 안뜰'이 열리고, 가운데 본관 앞으로 기둥과 조각을 얹은 돌출부가 손님을 맞아요. 안으로 들어서면 기둥 하나 없이 넓게 걸린 대계단 볼트 위에 티에폴로가 네 대륙을 그린 거대한 천장화가 펼쳐져요. 동쪽 정원 쪽에는 길이 약 167 m의 긴 정면 한가운데 타원형 정원 홀이 둥글게 내밀어 궁정 정원으로 이어져요. 1945년 공습으로 대부분 불탔지만 계단 볼트와 천장화는 살아남았고, 오랜 복원 끝에 1981년 세계유산이 되었어요.",feats:["서쪽 레지덴츠 광장을 향해 세 면이 감싼 '명예의 안뜰'과 가운데 돌출부","정원 쪽 길이 약 167 m 정면 한가운데 둥글게 내민 타원형 정원 홀","기둥 없이 걸린 대계단 볼트와 티에폴로의 네 대륙 천장화(600 ㎡ 넘음)","남·북 블록마다 안뜰 둘 — 위에서 보면 안뜰 다섯 개가 박힌 큰 몸체","남서쪽 모서리 안에 숨은 궁정 교회와 동·남쪽의 궁정 정원"],see:["레지덴츠 광장 프랑코니아 분수 옆에서 본 명예의 안뜰과 본관 돌출부","대계단을 올라가며 올려다본 티에폴로 천장화","궁정 정원 쪽에서 본 긴 동쪽 정면과 타원형 정원 홀"],plan:{"w":172,"d":110,"walls":[[-32,-46,64,42],[-83.5,-46,18,92],[-50,-46,18,92],[-65.5,-46,15.5,18],[-65.5,-7,15.5,14],[-65.5,28,15.5,18],[65.5,-46,18,92],[32,-46,18,92],[50,-46,15.5,18],[50,-7,15.5,14],[50,28,15.5,18]],"circles":[[0,-50,9]],"notes":[[0,21,"명예의 안뜰"],[0,-25,"본관 · 대계단"],[0,-56,"정원 홀"],[-58,-17,"안뜰"],[-58,17,"안뜰"],[58,-17,"안뜰"],[58,17,"안뜰"],[74,40,"궁정 교회"],[0,70,"레지덴츠 광장 →"]]},sec:{"h":28,"d":92,"court":1},eye:{az:1.36,el:.07,dist:.66,cy:12,cx:0,cz:26},thumb:{c:[0,4],y:13,r:150,az:1.28,el:.3},build(K){
// 출처: 바이에른 궁정·정원·호수 관리청 「Residenz Würzburg — Building history: chronological table」(1720.5.22 머릿돌·북쪽 블록 1729 완성, 남쪽 블록 1730~, 명예의 안뜰 정면 1732/33, 대계단 1737, 정원 정면 1740, 궁정 교회 1743 봉헌, 볼트 1742~43, 티에폴로 1751~1753, 노이만 1753 사망, 1821 안뜰 철문 철거, 1894 프랑코니아 분수, 1945.3.16 공습, 1981 세계유산, 1987 복원 마무리), 같은 기관 「Residence / Overview」(노이만 총괄, 힐데브란트·벨슈·드 코트·보프랑), machupicchu.org 「Würzburg Residence」(정원 정면 약 167 m, 계단 볼트 약 18 × 30 m, 천장화 600 ㎡ 넘음, 궁정 정원 약 8 ha)
// 추정: 전체 깊이(동서) 92 m, 날개 깊이 18 m, 안뜰 크기·위치, 명예의 안뜰 폭 64 m·깊이 50 m, 층 높이(기단 6 · 본층 7.5 · 위층 6 m)와 처마 약 21 m, 맨사드 지붕 높이·물매, 돌출부·정원 홀 크기, 칸 폭 4.3 m, 지붕 색(회색 슬레이트), 궁정 교회 위치(남서쪽 모서리 안 — 겉으로 드러나지 않게 처리), 광장·정원·주변 도시 배치
// 좌표: +z = 서(명예의 안뜰·레지덴츠 광장), -z = 동(궁정 정원), -x = 북, +x = 남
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
    const WALL='#d8c29b', TRIM='#ece0c6', GL='#39404a';
    const M1=tmat(facTex('wz_base',{wall:'#cdb48a',trim:'#e2d3b2',glass:GL,base:1,ww:.36,wh:.46,wy:.3,band:false}),0xd2bb93,{roughness:.9});
    const M2=tmat(facTex('wz_main',{wall:WALL,trim:TRIM,glass:GL,ped:1,pil:1,ww:.4,wh:.56,wy:.24}),0xd8c29b,{roughness:.9});
    const M3=tmat(facTex('wz_up',{wall:WALL,trim:TRIM,glass:GL,pil:1,ww:.38,wh:.46,wy:.3}),0xd8c29b,{roughness:.9});
    const STONE=K.col(0xe6d8bb,{roughness:.85}), ROOF=K.col(0x5d636b,{roughness:.7}), DARK=K.col(0x2b2e33,{roughness:.6}), GOLD=K.col(0xc9a24a,{roughness:.4,metalness:.5});
    const BW=4.3, H1=6, H2=7.5, H3=6, EV=H1+H2+H3; // 처마 19.5
    const B1=[],B2=[],B3=[],RF=[],CR=[];
    // 사각 덩어리 → 세 층 칸 질감 + 처마 돌림띠 + 맨사드 지붕
    const mass=(x0,x1,z0,z1,o)=>{ o=o||{}; const w=x1-x0, d=z1-z0, cx=(x0+x1)/2, cz=(z0+z1)/2, up=o.up||0;
      B1.push(fbox(cx,0,cz,w,H1,d,BW,H1)); B2.push(fbox(cx,H1,cz,w,H2,d,BW,H2)); B3.push(fbox(cx,H1+H2,cz,w,H3+up,d,BW,H3+up));
      CR.push(bx(cx,EV+up,cz,w+.9,1.1,d+.9)); if(o.roof!==false) RF.push(...mans(cx,EV+up+1.1,cz,w+.4,d+.4,o.h1||5,o.i1||1.6,o.h2||2.6)); };
    // 본관(정원 쪽 긴 블록) + 남북 블록(안뜰 둘씩)
    mass(-32,32,-46,-4,{h1:6,h2:3});
    for(const s of [-1,1]){ const X=(a,b)=>s<0?[-b,-a]:[a,b];
      mass(...X(65.5,83.5),-46,46); mass(...X(32,50),-46,46);
      mass(...X(50,65.5),-46,-28,{roof:true}); mass(...X(50,65.5),-7,7); mass(...X(50,65.5),28,46);
      // 명예의 안뜰 쪽 날개 끝 돌출 파빌리온(박공)
      mass(...X(31.5,50.5),44,48,{up:1.4,roof:false}); RF.push(...mans(s*41,EV+2.5,46,19.4,4.4,4,1.4,1.6));
      // 바깥 모서리 돌출부
      mass(...X(70,83.9),40,46.6,{roof:false}); mass(...X(70,83.9),-46.6,-40,{roof:false}); }
    // 명예의 안뜰 쪽 가운데 돌출부(기둥·다락·조각) — z -4 → +2
    mass(-16,16,-4,2.2,{up:3.2,h1:6.5,h2:3.6});
    { const COL=[]; for(const x of [-13.5,-9,-4.5,4.5,9,13.5]){ const c=new T.CylinderGeometry(.48,.55,H2+H3-1,12); c.translate(x,H1+(H2+H3-1)/2,2.9); COL.push(c); const p=bx(x,H1-.4,2.9,1.4,.4,1.4); COL.push(p); }
      merge(COL,STONE); merge([bx(0,EV+4.3,2.6,24,3.2,.8)],STONE); // 다락 띠
      // 가운데 곡선 박공 + 문장
      const sh=new T.Shape(); sh.moveTo(-9,0); sh.quadraticCurveTo(-6,3.6,0,4.4); sh.quadraticCurveTo(6,3.6,9,0); sh.lineTo(-9,0); const pg=new T.ExtrudeGeometry(sh,{depth:1,bevelEnabled:false}); pg.translate(0,EV+7.5,2.2); merge([pg],STONE);
      merge([bx(0,EV+8.2,3.3,3.2,2.6,.3)],GOLD,false);
      // 정문 아치 셋(어두운 문)
      merge([-5,0,5].map(x=>bx(x,0,2.28,2.8,4.4,.1)),DARK,false); }
    // 정원 쪽 타원형 정원 홀(동쪽으로 내밂) + 둥근 지붕
    { const r=9.5; const c=new T.CylinderGeometry(r,r,H1+H2,28,1,false,Math.PI/2,Math.PI); c.scale(1.35,1,1); c.translate(0,(H1+H2)/2,-46); const uv=c.attributes.uv; for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*Math.PI*r*1.15/BW,uv.getY(i)*(H1+H2)/H2); merge([c],M2);
      const c2=new T.CylinderGeometry(r,r,H3,28,1,false,Math.PI/2,Math.PI); c2.scale(1.35,1,1); c2.translate(0,H1+H2+H3/2,-46); const u2=c2.attributes.uv; for(let i=0;i<u2.count;i++) u2.setXY(i,u2.getX(i)*Math.PI*r*1.15/BW,u2.getY(i)); merge([c2],M3);
      const cr=new T.CylinderGeometry(r+.5,r+.5,1.1,28,1,false,Math.PI/2,Math.PI); cr.scale(1.33,1,1); cr.translate(0,EV+.55,-46); merge([cr],STONE);
      const dm=new T.SphereGeometry(r+.2,28,10,Math.PI/2,Math.PI,0,Math.PI/2); dm.scale(1.33,.62,1); dm.translate(0,EV+1.1,-46); merge([dm],ROOF);
      const COL=[]; for(let k=0;k<7;k++){ const a=Math.PI/2+Math.PI*(k+.5)/7; COL.push(new T.CylinderGeometry(.42,.48,H2,10).translate(Math.cos(a)*(r+.5)*1.35,H1+H2/2,-46-Math.sin(a)*(r+.5))); } merge(COL,STONE); }
    merge(B1,M1); merge(B2,M2); merge(B3,M3); merge(CR,STONE); merge(RF,ROOF);
    // 지붕창(도머) + 지붕 위 조각·화병(가운데 부분 난간)
    { const DM=[], ST=[]; for(const [x0,x1,z,ry] of [[-30,30,-3.5,0],[-30,30,-45.5,Math.PI],[-82,-35,45.5,0],[35,82,45.5,0],[-82,82,-45.5,Math.PI]]){ for(let x=x0+3;x<x1-2;x+=8.6){ if(Math.abs(x)<10&&z>0) continue; DM.push(bx(x,EV+2.2,z+(ry?-1:1)*1.4,1.6,1.8,1.2)); } }
      merge(DM,K.col(0xe9dfc8,{roughness:.8}));
      for(let x=-15;x<=15;x+=3.75) ST.push([x,EV+1.1,2.4,0,1,1,1]); for(const s of [-1,1]) for(const x of [33,37,41,45,49]) ST.push([s*x,EV+2.5,48.2,0,1,1,1]);
      const sg=new T.CylinderGeometry(.28,.38,1.6,8); sg.translate(0,.8,0); const hd=new T.SphereGeometry(.32,8,6); hd.translate(0,1.85,0); inst(merge0([sg,hd]),STONE,ST); }
    // 안뜰 바닥(자갈) — 명예의 안뜰
    merge([bx(0,0,21,63.8,.06,49.6)],K.col(0xa79c86,{roughness:.95}),false);
    // ---- 맥락: 레지덴츠 광장 · 프랑코니아 분수 · 궁정 정원 · 주변 도시 ----
    LIFE(()=>{
      W.lplane(W.solid(0xb3aa98),0,-.02,0,560,560);
      const PAV=E.mat(null,0xbdb4a2,6); W.lplane(E.BAK,0,.01,105,260,110); W.lplane(W.solid(0x9a958c),0,.008,60,300,12);
      // 프랑코니아 분수(1894)
      merge([new T.CylinderGeometry(4.6,5,.8,24).translate(0,.4,92)],K.col(0xb8ad97,{roughness:.9}),false); merge([new T.CylinderGeometry(4.2,4.2,.1,24).translate(0,.78,92)],W.WATER,false); merge([new T.CylinderGeometry(.8,1.1,3.6,10).translate(0,.8+1.8,92),new T.CylinderGeometry(.35,.35,2,8).translate(0,5.4,92)],K.col(0x8a8a7e,{roughness:.6,metalness:.3}));
      // 궁정 정원(동·남): 잔디 판 + 길 + 나무 줄
      const GR=W.solid(0x7f9a55), PATH=W.solid(0xd2c6a8);
      W.lplane(GR,0,.02,-110,240,110); W.lplane(GR,150,.02,-20,90,190); W.lplane(PATH,0,.03,-62,170,6); W.lplane(PATH,0,.03,-110,6,100); W.lplane(PATH,0,.03,-130,150,5);
      for(const [x,z] of [[-40,-95],[40,-95],[-40,-130],[40,-130]]) W.lplane(W.solid(0x6a8a47),x,.035,z,36,22);
      treeLine(-110,-70,-110,-160,9,9,0); treeLine(110,-70,110,-160,9,9,0); treeLine(-100,-165,100,-165,9,9,0); treeLine(115,40,185,40,9,9,0); treeLine(185,-100,185,60,9,9,0); flushTrees({cast:false});
      // 주변 도시(붉은 기와 지붕)
      W.ring({r0:170,r1:640,step:40,fill:.7,keep:(x,z)=>!(x>-150&&x<210&&z>-175&&z<175)&&!(x<-130&&x>-260&&z>-40&&z<40&&false),h:()=>9+E.r()*6,pal:['#e2d6bf','#d8c7a5','#e9e1cf','#cdbb9a','#d6c9b5'],roof:['#9a4f37',5,5]});
    });
    W.own(); KEEP_PEOPLE();
  }},
 melkabbey:{dims:"1702 교회 머릿돌 · 1736년 무렵 교회와 수도원 대부분 완성(1738 화재로 지붕·탑 다시 지음, 교회 1746 봉헌) · 야코프 프란타우어 설계(죽은 뒤 조카 요제프 문겐아스트가 마무리) · 베네딕토회 수도원 · 바위 언덕 위 동서 주축 약 320 m · 남쪽 날개 240 m 넘음(1층 '황제의 복도' 196 m) · 고위 성직자 안뜰(프렐라텐호프) 약 84 × 42 m 사다리꼴 · 교회 드럼 돔 높이 64 m · 서쪽 끝 쌍탑 교회 정면 앞에 대리석 홀 동·도서관 동과 둘을 잇는 테라스(알타네) · 2000 '바하우 문화경관'으로 유네스코 세계유산",desc:"멜크 수도원은 오스트리아 바하우 계곡 입구, 도나우강을 내려다보는 바위 언덕 위에 선 베네딕토회 수도원이에요. 11세기부터 수도원이 있던 자리를 건축가 야코프 프란타우어가 1702년부터 30여 년에 걸쳐 거대한 바로크 수도원으로 다시 지었어요. 동쪽 문에서 서쪽 끝까지 약 320 m를 하나의 축으로 꿰어, 문 안뜰과 넓은 고위 성직자 안뜰을 지나면 노란 벽에 흰 띠를 두른 교회가 나타나요. 교회 서쪽 정면은 양파 모양 투구를 쓴 쌍탑 사이로 솟아 있고, 그 뒤로 높이 64 m의 초록 돔이 언덕 전체의 중심을 잡아요. 교회 앞에는 대리석 홀 동과 도서관 동이 양팔처럼 뻗고, 그 끝을 활처럼 휜 테라스가 이어 강과 마을을 내려다보는 전망대가 돼요. 남쪽으로는 길이 240 m가 넘는 긴 날개가 이어져 그 안에 196 m짜리 '황제의 복도'가 있어요.",feats:["도나우강 위 바위 언덕을 따라 동서 약 320 m로 이어진 노란 몸체","양파 투구를 쓴 쌍탑 사이의 교회 서쪽 정면과 높이 64 m 초록 돔","교회 앞 대리석 홀 동·도서관 동을 활처럼 이은 서쪽 테라스(알타네)","약 84 × 42 m 사다리꼴 고위 성직자 안뜰과 동쪽 문 안뜰","길이 240 m가 넘는 남쪽 날개 — 안에 196 m '황제의 복도'"],see:["도나우강 건너편이나 강 위 배에서 올려다본 쌍탑·돔과 테라스","서쪽 테라스에서 내려다본 도나우강과 멜크 마을","고위 성직자 안뜰 한가운데에서 본 교회 돔"],plan:{"w":110,"d":330,"walls":[[-50,-40,16,140],[34,-150,16,250],[-50,-40,100,16],[-50,56,100,10],[-13,66,26,50],[-46,100,16,52],[30,100,16,52],[-40,-150,16,110],[-40,-163,90,13]],"circles":[[0,76,9]],"notes":[[0,18,"고위 성직자 안뜰"],[0,90,"교회 · 돔"],[0,134,"교회 앞뜰"],[0,160,"테라스(알타네)"],[-38,126,"도서관"],[38,126,"대리석 홀"],[5,-95,"문 안뜰"],[5,-170,"동쪽 정문"],[42,-60,"남쪽 날개(황제의 복도)"]]},sec:{"h":64,"d":60,"dome":1},eye:{az:1.98,el:.05,dist:.62,cy:8,cx:-10,cz:100},thumb:{c:[0,80],y:22,r:165,az:1.95,el:.27},build(K){
// 출처: austria-forum.org 「Stift Melk」(남쪽 날개 240 m 넘음, 주축 320 m, 황제의 복도 196 m, 프렐라텐호프 84 × 42 m 사다리꼴, 교회 드럼 돔 64 m, 1702 교회 머릿돌, 1736 무렵 대부분 완성, 1738 화재로 지붕·탑, 1746 교회 봉헌, 동쪽 두 보루 사이 정문, 서쪽 정면 쌍탑, 알타네가 대리석 홀과 도서관을 이음·강 쪽 전망), ancient-history-sites.com 「Melk Abbey」(면적 약 17,500 ㎡ 등 같은 수치)
// 추정: 날개 깊이 16 m, 처마 약 19 m(4층), 교회 폭 26 m·길이 50 m, 쌍탑 높이(몸 41 m + 투구, 꼭대기 약 60 m), 돔 드럼 반지름 9 m, 대리석 홀·도서관 동 크기, 테라스 곡선·높이 10 m, 북쪽 날개·동쪽 건물 배치(개념), 바위 언덕 높이 약 50 m(도나우 수면 기준)·지형, 지붕 색(붉은 갈색 기와)·투구 색(녹청 구리), 마을 배치
// 좌표: +z = 서(교회 정면·테라스·강 쪽 전망), -z = 동(정문), -x = 북(도나우강), +x = 남(마을·공원)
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
    const YEL='#dcae4c', WH='#f3eee2', GL='#3a3c40';
    const M1=tmat(facTex('mk_base',{wall:'#d3a446',trim:WH,glass:GL,base:1,ww:.34,wh:.46,wy:.3,band:false}),0xd8aa48,{roughness:.9});
    const M2=tmat(facTex('mk_up',{wall:YEL,trim:WH,glass:GL,pil:1,ww:.36,wh:.5,wy:.26}),0xdcae4c,{roughness:.9});
    const M2a=tmat(facTex('mk_arch',{wall:YEL,trim:WH,glass:GL,pil:1,arch:1,ww:.42,wh:.5,wy:.3}),0xdcae4c,{roughness:.9});
    const WHT=K.col(0xf1ece0,{roughness:.85}), ROOF=K.col(0x7a4636,{roughness:.8}), COP=K.col(0x5f9c85,{roughness:.55,metalness:.25}), GOLD=K.col(0xd2a640,{roughness:.35,metalness:.6}), DARK=K.col(0x2a2a2c,{roughness:.7});
    const BW=3.6, H1=5, HU=4.6, NU=3, EV=H1+HU*NU; // 처마 18.8
    const B1=[],BU=[],BA=[],RF=[],CR=[];
    const mass=(x0,x1,z0,z1,o)=>{ o=o||{}; const w=x1-x0, d=z1-z0, cx=(x0+x1)/2, cz=(z0+z1)/2, up=o.up||0;
      B1.push(fbox(cx,0,cz,w,H1,d,BW,H1)); (o.arch?BA:BU).push(fbox(cx,H1,cz,w,HU*NU+up,d,BW,HU)); CR.push(bx(cx,EV+up,cz,w+.8,.9,d+.8));
      if(o.roof!==false){ const rh=o.rh||Math.min(w,d)*.36; RF.push(frust(cx,EV+up+.9,cz,w+.3,d+.3,rh,Math.min(w,d)/2,4)); } };
    // 남쪽 긴 날개 · 북쪽 날개 · 안뜰 동쪽 가로 날개 · 교회 뒤 가로 날개
    mass(34,50,-150,100); mass(-50,-34,-40,100); mass(-34,34,-40,-24); mass(-34,34,56,66,{up:2});
    // 남쪽 날개 가운데·끝 돌출부(박공 없이 지붕 조금 높게)
    mass(48,51.5,-20,6,{up:2.4,roof:false}); RF.push(frust(49.7,EV+3.3,-7,3.6,26,2,1.8,4));
    // 문 안뜰: 북쪽 낮은 동 + 동쪽 정문 동
    { const L1=[],L2=[]; L1.push(fbox(-32,0,-95,16,H1,110,BW,H1),fbox(5,0,-156.5,90,H1,13,BW,H1)); L2.push(fbox(-32,H1,-95,16,HU*2,110,BW,HU),fbox(5,H1,-156.5,90,HU*2,13,BW,HU)); merge(L1,M1); merge(L2,M2);
      CR.push(bx(-32,H1+HU*2,-95,16.8,.8,110.8),bx(5,H1+HU*2,-156.5,90.8,.8,13.8)); RF.push(frust(-32,H1+HU*2+.8,-95,16.3,110.3,5.5,8,4),frust(5,H1+HU*2+.8,-156.5,90.3,13.3,4.8,6.6,4));
      // 정문(가운데 높은 문동) + 두 보루(둥근 탑)
      merge([bx(5,0,-163.1,14,16,1.4)],WHT); merge([bx(5,0,-163.85,4.4,6,.1)],DARK,false); RF.push(frust(5,16,-162.4,14.4,3,2.6,1.4,4));
      const BAS=[]; for(const x of [-30,40]){ BAS.push(new T.CylinderGeometry(6,6.6,12,20).translate(x,6,-162)); } merge(BAS,M1); for(const x of [-30,40]) RF.push(new T.ConeGeometry(6.6,4.5,20).translate(x,14.25,-162)); }
    // ---- 교회: 신랑 · 트랜셉트 · 드럼과 돔 · 서쪽 쌍탑 정면 ----
    const CZ0=66, CZ1=112; mass(-13,13,CZ0,CZ1,{arch:1,up:4,rh:8});
    mass(-18,18,70,84,{arch:1,up:4,rh:7});
    { const dz=77, r=9; const D=[]; const dr=new T.CylinderGeometry(r,r,10,28); dr.translate(0,EV+4+.9+5,dz); const uv=dr.attributes.uv; for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*2*Math.PI*r/5,uv.getY(i)*10/HU*.9); merge([dr],M2a);
      merge([new T.CylinderGeometry(r+.6,r+.6,1,28).translate(0,EV+4.9+10.5,dz)],WHT);
      const dp=[]; for(let i=0;i<=14;i++){ const a=i/14*Math.PI/2; dp.push(new T.Vector2(Math.max(.4,(r+.3)*Math.cos(a)),Math.sin(a)*13)); } const dm=new T.LatheGeometry(dp,28); dm.translate(0,EV+16,dz); merge([dm],COP);
      // 랜턴 + 꼭대기 십자(돔 꼭대기 약 64 m)
      const ln=[new T.CylinderGeometry(1.7,1.9,5,12).translate(0,EV+29+2.5,dz)]; merge(ln,WHT); latheM(0,EV+34,dz,onionP(2.2,6.5),COP,14); merge([bx(0,EV+40.5,dz,.25,3.2,.25),bx(0,EV+42.3,dz,1.3,.22,.22),new T.SphereGeometry(.55,10,8).translate(0,EV+40.8,dz)],GOLD,false); }
    // 서쪽 정면: 가운데 몸(곡선 박공·큰 창) + 양옆 탑(몸 41 m → 투구)
    { const FZ=CZ1; const TW=8.5, TX=12.5;
      for(const s of [-1,1]){ const x=s*TX; B1.push(fbox(x,0,FZ-2,TW,H1,TW+4,BW,H1)); BA.push(fbox(x,H1,FZ-2,TW,36,TW+4,TW/2.2,HU*1.25));
        merge([bx(x,41,FZ-2,TW+.9,1,TW+4.9)],WHT);
        // 탑 종실(조금 좁게) + 시계 + 두 단 양파 투구
        BA.push(fbox(x,42,FZ-2,TW-1.6,6,TW+2.4,TW/2.2,6)); merge([new T.CircleGeometry(1.3,16).translate(x,45,FZ-2+(TW+2.4)/2+.06)],WHT,false);
        latheM(x,48,FZ-2,onionP(4.6,7),COP,16); merge([new T.CylinderGeometry(1.2,1.6,2.6,12).translate(x,55.8,FZ-2)],COP); latheM(x,57,FZ-2,onionP(1.7,3.6),COP,12);
        merge([bx(x,60.4,FZ-2,.2,2.4,.2),bx(x,61.8,FZ-2,1.1,.2,.2),new T.SphereGeometry(.45,8,6).translate(x,60.6,FZ-2)],GOLD,false); }
      // 가운데 몸: 탑 사이, 높이 30 + 곡선 박공
      BA.push(fbox(0,H1,FZ+.5,TX*2-TW,25,2,4,HU*1.25)); B1.push(fbox(0,0,FZ+.5,TX*2-TW,H1,2,4,H1));
      const sh=new T.Shape(); const hw=(TX*2-TW)/2+.4; sh.moveTo(-hw,0); sh.lineTo(-hw,2); sh.quadraticCurveTo(-hw*.4,2.5,-hw*.35,5.5); sh.quadraticCurveTo(0,8.5,hw*.35,5.5); sh.quadraticCurveTo(hw*.4,2.5,hw,2); sh.lineTo(hw,0); sh.lineTo(-hw,0); const pg=new T.ExtrudeGeometry(sh,{depth:2.4,bevelEnabled:false}); pg.translate(0,H1+25,FZ-.7); merge([pg],K.col(0xdcae4c,{roughness:.9}));
      merge([bx(0,H1+25,FZ+1.55,hw*2,.7,.4)],WHT,false); merge([bx(0,0,FZ+1.56,3.4,5.6,.1)],DARK,false);
      // 정면 큰 기둥 넷(흰색)
      const PC=[]; for(const x of [-3.6,-1.6,1.6,3.6]) PC.push(new T.CylinderGeometry(.42,.48,18,10).translate(x,H1+9,FZ+1.8)); merge(PC,WHT);
      // 박공 위 조각(사도·천사 — 흰 기둥으로 단순화) + 십자
      inst(new T.CylinderGeometry(.35,.42,2.2,8).translate(0,1.1,0),WHT,[[-3.3,H1+25.7,FZ+1.3],[3.3,H1+25.7,FZ+1.3],[0,H1+30.7,FZ+.5]]); merge([bx(0,H1+32.9,FZ+.5,.25,2.6,.25),bx(0,H1+34.3,FZ+.5,1.4,.22,.22)],GOLD,false); }
    // ---- 교회 앞: 도서관 동(북) · 대리석 홀 동(남) · 활 모양 테라스(알타네) ----
    mass(-46,-30,100,152,{up:2}); mass(30,46,100,152,{up:2});
    // 두 동 서쪽 끝 돌출부(테라스 쪽, 박공 대신 높은 지붕)
    for(const s of [-1,1]){ mass(...(s<0?[-47,-29]:[29,47]),148,153.5,{up:3.4,roof:false}); RF.push(frust(s*38,EV+4.3,150.75,18.4,5.8,3.2,2.8,4)); }
    { const R=38, CZ=126.8; const AR=[], TOP=[], BAL=[]; const n=14; for(let k=0;k<n;k++){ const a0=-Math.PI*.29+(k/n)*Math.PI*.58, a1=-Math.PI*.29+((k+1)/n)*Math.PI*.58, am=(a0+a1)/2; const x=Math.sin(am)*R, z=CZ+Math.cos(am)*R; const L=2*R*Math.sin((a1-a0)/2)+.05;
        const big=k===6||k===7; const g=archG(L,10,3,big?L*.9:L*.55,big?7.8:5.4,false); g.rotateY(am); g.translate(x,0,z); AR.push(g);
        TOP.push(bx(x,10,z,L+.2,.6,3.6,am)); for(const t of [-.35,0,.35]) BAL.push([x+Math.cos(am)*t*L,10.6,z-Math.sin(am)*t*L,0,1,1,1]); }
      merge(AR,K.col(0xd9a948,{roughness:.9})); merge(TOP,WHT); inst(new T.CylinderGeometry(.22,.22,1.1,6).translate(0,.55,0),WHT,BAL,false);
      // 테라스 바닥 · 교회 앞뜰
      merge([bx(0,0,134,56,.05,40)],K.col(0xbdb3a0,{roughness:.95}),false); }
    // 고위 성직자 안뜰 바닥 + 분수
    merge([bx(0,0,16,67.6,.05,79.6)],K.col(0xc9c0ae,{roughness:.95}),false); merge([new T.CylinderGeometry(3,3.2,.7,20).translate(0,0,16)],WHT);
    merge(B1,M1); merge(BU,M2); merge(BA,M2a); merge(CR,WHT); merge(RF,ROOF);
    // 지붕창
    { const DM=[]; for(let z=-145;z<96;z+=7.2) DM.push(bx(50.2,EV+1.4,z,1.2,1.5,1.4)); for(let z=-36;z<96;z+=7.2) DM.push(bx(-50.2,EV+1.4,z,1.2,1.5,1.4)); merge(DM,WHT); }
    // ---- 맥락: 바위 언덕 · 도나우강(북·서) · 멜크 마을(남·동 아래) · 숲 ----
    LIFE(()=>{
      const sd=(x,z)=>{ const dx=Math.max(-62-x,x-62,0), dz=Math.max(-178-z,z-176,0); return Math.hypot(dx,dz); };
      const hf=(x,z)=>{ const d=sd(x,z); if(d<=0) return -.05; const north=E.ss((-x-40)/60)+E.ss((z-160)/40)*.9; const steep=Math.min(1,north); const deep=-(64*steep+14*(1-steep)); const t=E.ss(d/(steep>.5?55:90)); return deep*t+E.fbm(x*.03,z*.03,3)*5*t-.05; };
      const TR=E.terrain(-900,900,-900,900,110,110,hf,(x,z,h,ny)=>{ if(h>-.2) return [.5,.53,.4]; return E.mcol(x,z,h+60,ny,{low:8,lowc:[.56,.62,.4],cliff:.9}); });
      W.lplane(W.WATER,0,-54,0,1800,1800);
      // 강가 낮은 땅·마을(남·동)
      W.ring({r0:200,r1:700,step:40,fill:.7,keep:(x,z)=>sd(x,z)>40&&hf(x,z)>-50&&(x>40||z<-160),h:()=>9+E.r()*6,hy:(x,z)=>hf(x,z),pal:['#efe6d2','#e7d6ae','#f1ecdf','#e3cfa3'],roof:['#8c4a35',4,4]});
      const L=E.scatter(-700,700,-700,700,13,TR.h,(x,z,h)=>sd(x,z)>18&&h>-50&&h<-6,(x,z,h)=>8+E.r()*5,(x,z,h)=>E.r()<.3?2:0); E.forest(L.filter(t=>VIEWCLEAR(1.98,70,null,360)(t[0],t[2]-100)),{cast:false});
      // 남쪽 공원 나무 몇 그루
      for(const [x,z] of [[66,-30],[70,0],[68,40],[72,-80]]) TREES.push([x,0,z,9,0,E.r(),1]); flushTrees({cast:true});
    });
    W.own(); KEEP_PEOPLE();
  }},
 santiagocath:{dims:"1075 공사 시작(알폰소 6세, 디에고 펠라에스 주교) · 1211 봉헌(알폰소 9세) · 영광의 문(포르티코 다 글로리아) 1188 마테오 장인 완성 · 오브라도이루 바로크 정면 1738~1750 무렵 페르난도 데 카사스 노보아(1740 무렵 완성으로 적은 자료도 있음) · 라틴 십자 로마네스크 순례 성당 · 길이 97 m · 안쪽 높이 22 m · 서쪽 두 종탑 각 75~80 m(자료마다 다름) · 시계탑(베렝겔라) 약 75 m · 주로 화강암 · 광장 넷: 오브라도이루(서)·프라테리아스(남)·킨타나(동)·아사바체리아(북) · 1985 구시가지 유네스코 세계유산",desc:"산티아고 데 콤포스텔라 대성당은 스페인 갈리시아에 있는, 사도 성 야고보의 무덤 위에 세운 대성당이에요. 유럽 곳곳에서 걸어오는 '산티아고 순례길'이 모두 이곳에서 끝나요. 1075년에 시작한 로마네스크 성당은 순례자들이 제단 둘레를 돌 수 있도록 측랑과 회랑을 길게 두른 라틴 십자 평면이고, 1211년에 봉헌되었어요. 18세기에 건축가 페르난도 데 카사스 노보아가 서쪽에 화강암 바로크 정면 '오브라도이루'를 덧세워, 높이 70 m가 넘는 두 종탑과 큰 유리창이 넓은 오브라도이루 광장을 내려다봐요. 정면 앞 두 갈래 큰 계단을 오르면 그 뒤에 마테오 장인이 1188년에 완성한 조각 현관 '영광의 문'이 숨어 있어요. 동쪽 킨타나 광장 모퉁이에는 시계탑이 서고, 교차부 위 팔각 탑 아래에서는 큰 향로 '보타푸메이로'가 성당 안을 가로질러 흔들려요.",feats:["오브라도이루 광장을 내려다보는 화강암 바로크 정면과 두 종탑(75~80 m)","정면 앞 두 갈래 큰 계단과 그 뒤에 숨은 1188년 '영광의 문'","순례자가 제단 둘레를 도는 측랑·회랑이 딸린 라틴 십자 로마네스크 몸체(길이 97 m)","교차부 위 팔각 탑(보타푸메이로 도르래)과 계단처럼 쌓은 화강암 지붕","킨타나·프라테리아스 광장 모퉁이의 시계탑(베렝겔라)과 남쪽 회랑"],see:["오브라도이루 광장 한가운데(라호이 궁 앞)에서 본 서쪽 정면 전체","프라테리아스 계단에서 본 남쪽 로마네스크 정면과 시계탑","킨타나 광장 위쪽 계단에서 본 동쪽 '성스러운 문'과 탑들"],plan:{"w":110,"d":120,"walls":[[-12,-40,24,88],[-33,-22,66,14],[-21,46,42,7],[-45,22,23,28],[13,2,35,40],[26,-30,8,8]],"circles":[[0,-15,6],[0,-44,12]],"notes":[[0,10,"신랑"],[0,-15,"교차부 · 팔각 탑"],[0,-48,"제단 · 회랑"],[0,57,"큰 계단"],[0,80,"오브라도이루 광장"],[30,22,"회랑"],[-33,36,"헬미레스 궁"],[30,-34,"시계탑"]]},sec:{"h":76,"d":97},eye:{az:1.42,el:.08,dist:1.3,cy:32,cx:0,cz:30},thumb:{c:[0,8],y:22,r:150,az:1.3,el:.28},build(K){
// 출처: Wikiwand 「Cathedral of Compostela」(1075 시작·1211 봉헌·1122 마지막 돌 기록·영광의 문 1188 마테오·오브라도이루 정면 카사스 노보아 1740 무렵 완성(북쪽 탑 설계 1738)·길이 97 m·안 높이 22 m·종탑 75~80 m·시계탑 약 75 m·주로 화강암·네 광장 이름과 방향·교차부 돔 15세기 고딕으로 교체), santiagoturismo.com 대성당 안내(외부 순서)
// 추정: 신랑+측랑 폭 24 m, 트랜셉트 길이 66 m·폭 14 m, 벽·지붕 높이(신랑 처마 약 24 m, 측랑 약 17 m), 정면 폭 42 m·가운데 몸 높이, 탑 단 나눔(몸 → 두 단 → 랜턴)·높이 76 m, 교차부 팔각 탑 반지름 6 m·높이, 제단 반원 반지름 12 m, 광장과 성당 바닥 높이 차 약 4.5 m(계단), 헬미레스 궁·회랑·시계탑 위치와 크기, 광장 둘레 건물(라호이 궁·레예스 카톨리코스 숙소·산 헤로니모)의 크기·위치, 구시가지 배치
// 좌표: +z = 서(오브라도이루 정면·광장), -z = 동(킨타나), -x = 북(아사바체리아·헬미레스 궁), +x = 남(프라테리아스·회랑)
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
    const GT=E.tex('sc_gran',256,(g,N,rr)=>{ g.fillStyle='#8f8672'; g.fillRect(0,0,N,N); let y=0; while(y<N){ const h=18+Math.floor(rr()*12); let x=-rr()*40; while(x<N){ const w=30+rr()*40, t=.86+rr()*.24; const lich=rr()<.25; g.fillStyle=lich?`rgb(${Math.round(150*t)},${Math.round(146*t)},${Math.round(112*t)})`:`rgb(${Math.round(176*t)},${Math.round(166*t)},${Math.round(142*t)})`; g.fillRect(x+1,y+1,w-2,h-2); x+=w; } y+=h; } for(let i=0;i<2500;i++){ g.fillStyle=rr()<.5?'rgba(40,40,30,.12)':'rgba(255,250,230,.08)'; g.fillRect(rr()*N,rr()*N,2,2); } });
    const GR=tmat(mtex(GT,1,1),0xb0a68e,{roughness:.95,tint:0xd8d2c2});
    const FT=facTex('sc_fac',{wall:'#988f78',trim:'#b3aa92',glass:'#2c3034',pil:1,arch:1,ww:.16,wh:.36,wy:.36});
    const GF=tmat(FT,0x988f78,{roughness:.95,tint:0xd0cab9});
    const GB=tmat(facTex('sc_bel',{wall:'#988f78',trim:'#b3aa92',glass:'#1e2124',pil:1,arch:1,ww:.5,wh:.46,wy:.36}),0x988f78,{roughness:.95,tint:0xd0cab9});
    const GP=tmat(facTex('sc_pil',{wall:'#988f78',trim:'#b3aa92',glass:'#2c3034',pil:1,ww:0}),0x988f78,{roughness:.95,tint:0xd0cab9});
    const FB=[], FP=[];
    const RG=K.col(0x5f5c55,{roughness:.9}), DK=K.col(0x26282b,{roughness:.6}), GLs=K.col(0x3c4248,{roughness:.3,metalness:.2}), TILE=K.col(0x9a5b42,{roughness:.85});
    const P=4.5; // 성당 바닥(광장보다 높음)
    const W0=[], RF=[], FA=[];
    // 신랑(가운데 높게) + 측랑·트리뷴(낮게, 외쪽 지붕) — 계단처럼 쌓은 화강암 지붕
    W0.push(bx(0,0,3,11,P+20,86,0,3)); RF.push(gab(0,P+20,3,11.6,86.4,3.6,0));
    for(const s of [-1,1]){ W0.push(bx(s*8.75,0,3,6.5,P+13,86,0,3)); RF.push(lean(-46,40,s*5.5,s*12.2,P+15.6,P+13).rotateY(Math.PI/2)); }
    // 트랜셉트
    W0.push(bx(0,0,-15,66,P+20,11,0,3)); RF.push(gab(0,P+20,-15,11.6,66.4,3.6,1)); for(const s of [-1,1]) W0.push(bx(s*22,0,-15,22,P+13,16,0,3));
    // 제단 반원 + 회랑(낮은 반원) + 방사 예배당
    { const ap=new T.CylinderGeometry(6.5,6.5,P+19,20,1,false,Math.PI/2,Math.PI); ap.translate(0,(P+19)/2,-40); W0.push(ap); const ar=new T.ConeGeometry(6.9,3.4,20,1,false,Math.PI/2,Math.PI); ar.translate(0,P+19+1.7,-40); RF.push(ar);
      const am=new T.CylinderGeometry(11.5,11.5,P+12,24,1,false,Math.PI/2,Math.PI); am.translate(0,(P+12)/2,-40); W0.push(am); const amr=new T.CylinderGeometry(7,12,3,24,1,false,Math.PI/2,Math.PI); amr.translate(0,P+12+1.5,-40); RF.push(amr);
      for(let k=0;k<5;k++){ const a=Math.PI*(k+.5)/5; const x=Math.cos(a)*12.5, z=-40-Math.sin(a)*12.5; const c=new T.CylinderGeometry(3,3,P+8,12); c.translate(x,(P+8)/2,z); W0.push(c); const r=new T.ConeGeometry(3.3,2.2,12); r.translate(x,P+9.1,z); RF.push(r); } }
    // 교차부 팔각 탑(15세기) + 랜턴
    { const d=new T.CylinderGeometry(6.4,6.4,11,8); d.rotateY(Math.PI/8); d.translate(0,P+20+5.5,-15); W0.push(d); const r=new T.ConeGeometry(6.8,6,8); r.rotateY(Math.PI/8); r.translate(0,P+31+3,-15); RF.push(r); W0.push(new T.CylinderGeometry(1.6,1.8,3.4,8).translate(0,P+37.7,-15)); RF.push(new T.ConeGeometry(1.9,2.8,8).translate(0,P+40.8,-15)); }
    // 남쪽 회랑(16세기, 네 날개 + 안뜰) · 북쪽 헬미레스 궁
    { const C=[[13,48,0,7],[13,48,35,42],[13,20,0,42],[41,48,0,42]]; for(const [x0,x1,z0,z1] of C) W0.push(bx((x0+x1)/2,0,(z0+z1)/2,x1-x0,P+14,z1-z0,0,3)); RF.push(frust(30.5,P+14,21,35.4,42.4,4.2,7,4));
      merge([bx(30.5,P-.02,21,21,.06,28)],K.col(0x8f9a6a,{roughness:.95}),false);
      // 남쪽 회랑 모서리 보물 탑(추정 위치)
      W0.push(bx(16,0,44.5,8,P+24,7,0,3)); RF.push(new T.ConeGeometry(5.6,6,4).rotateY(Math.PI/4).translate(16,P+27,44.5)); }
    { W0.push(bx(-33,0,36,23,P+12,28,0,3)); const tr=frust(-33,P+12,36,23.4,28.4,4,11.7,4); merge([tr],TILE); }
    // 시계탑(베렝겔라) — 사각 몸 → 팔각 단 → 랜턴·작은 돔, 약 75 m
    { const tx=30, tz=-30; W0.push(bx(tx,0,tz,9,P+34,9,0,3)); FA.push(fbox(tx,P+34,tz,8,10,8,4,5)); const o1=new T.CylinderGeometry(3.8,4.3,11,8); o1.rotateY(Math.PI/8); o1.translate(tx,P+44+5.5,tz); W0.push(o1);
      W0.push(new T.CylinderGeometry(2.6,3,7,8).rotateY(Math.PI/8).translate(tx,P+55+3.5,tz)); RF.push(new T.SphereGeometry(2.8,12,8,0,Math.PI*2,0,Math.PI/2).translate(tx,P+62,tz)); W0.push(new T.CylinderGeometry(.9,1.1,4,8).translate(tx,P+64.6,tz)); RF.push(new T.ConeGeometry(1.2,4.4,8).translate(tx,P+68.8,tz)); merge([bx(tx,P+71,tz,.2,2.2,.2)],K.col(0x2c2c2c),false); }
    // ---- 오브라도이루 정면(1738~1750): 가운데 몸 + 두 종탑 ----
    { const FZ=49.5, TX=14, TW=11.5;
      for(const s of [-1,1]){ const x=s*TX; FP.push(fbox(x,0,FZ,TW,P+30,7,TW/3,6)); W0.push(bx(x,P+30,FZ,TW+1,1.2,8)); FB.push(fbox(x,P+31.2,FZ,TW-2,14,5.5,(TW-2)/2,14)); W0.push(bx(x,P+45.2,FZ,TW-1,1,6.5));
        FB.push(fbox(x,P+46.2,FZ,TW-4.4,10,4,TW-4.4,10));
        for(const [ox,oz,yy] of [[-1,-1,P+45.2],[1,-1,P+45.2],[-1,1,P+45.2],[1,1,P+45.2]]) RF.push(new T.ConeGeometry(.4,2.4,4).translate(x+ox*(TW/2-1),yy+2.2,FZ+oz*3)); for(const [ox,oz] of [[-1,-1],[1,-1],[-1,1],[1,1]]) RF.push(new T.ConeGeometry(.3,1.8,4).translate(x+ox*(TW/2-2),P+57.1+.9,FZ+oz*2.2)); W0.push(bx(x,P+56.2,FZ,TW-3.6,.9,4.8));
        const o=new T.CylinderGeometry(2.2,2.6,6,8); o.rotateY(Math.PI/8); o.translate(x,P+57.1+3,FZ); W0.push(o); RF.push(new T.SphereGeometry(2.5,12,8,0,Math.PI*2,0,Math.PI/2).translate(x,P+63.1,FZ)); W0.push(new T.CylinderGeometry(.8,1,3.4,8).translate(x,P+65.6,FZ)); RF.push(new T.ConeGeometry(1,4,8).translate(x,P+69.3,FZ)); merge([bx(x,P+71.3,FZ,.2,2.4,.2),bx(x,P+72.5,FZ,1.2,.18,.18)],K.col(0x2c2c2c),false);
        // 모서리 작은 오벨리스크(꽃병 대신)
        for(const ox of [-1,1]) RF.push(new T.ConeGeometry(.45,2.2,4).translate(x+ox*(TW/2-.6),P+31.2+1.1,FZ+3.4)); }
      // 가운데 몸: 계단식 박공, 큰 유리창 두 단, 꼭대기 성 야고보 상
      const CW=TX*2-TW; FA.push(fbox(0,0,FZ+.8,CW,P+26,5.6,CW/2,6.5)); W0.push(bx(0,P+26,FZ+.8,CW+.6,1,6.2)); FA.push(fbox(0,P+27,FZ+.5,CW-4,9,4.4,(CW-4)/2,9)); W0.push(bx(0,P+36,FZ+.5,CW-3.4,.9,5));
      const sh=new T.Shape(); sh.moveTo(-5,0); sh.quadraticCurveTo(-4.6,3.2,-1.6,4.4); sh.lineTo(0,6); sh.lineTo(1.6,4.4); sh.quadraticCurveTo(4.6,3.2,5,0); sh.lineTo(-5,0); const pg=new T.ExtrudeGeometry(sh,{depth:3.6,bevelEnabled:false}); pg.translate(0,P+36.9,FZ-1.3); W0.push(pg);
      merge([new T.CylinderGeometry(.55,.7,2.6,8).translate(0,P+43.2,FZ+.6)],GR);
      // 큰 유리창(영광의 문을 비추는 창) — 아래·위 두 단
      merge([bx(0,P+8,FZ+3.66,6.4,15,.12),bx(0,P+28,FZ+2.76,5,7,.12)],GLs,false); merge([bx(0,P+15.5,FZ+3.74,6.6,.4,.1),bx(-1.6,P+8,FZ+3.74,.3,15,.1),bx(1.6,P+8,FZ+3.74,.3,15,.1)],GR,false);
      // 기둥 짝(가운데 몸)
      const PC=[]; for(const x of [-5.6,-4.4,4.4,5.6]) PC.push(new T.CylinderGeometry(.42,.48,P+21,10).translate(x,(P+21)/2+2,FZ+4)); merge(PC,GR);
      merge([bx(0,P-.1,FZ+3.7,3.2,5.2,.1)],DK,false);
      // ---- 큰 계단(두 갈래) + 앞 단 — 광장(y 0) → 성당 바닥(y P) ----
      const ST=[]; for(let i=0;i<10;i++){ const h=P*(1-i/10); for(const s of [-1,1]) ST.push(bx(s*9.5,0,FZ+5+1+i*.9,7,h,.9)); } ST.push(bx(0,0,FZ+5.5,26,P,3)); ST.push(bx(0,0,FZ+8,6,P,3.6)); merge(ST,GR);
      merge([bx(0,P-.6,FZ+8.6,6.2,.6,4.8)],GR); }
    merge(W0,GR); merge(RF,RG); merge(FA,GF); merge(FB,GB); merge(FP,GP);
    // ---- 맥락: 오브라도이루 광장 · 라호이 궁 · 레예스 카톨리코스 숙소 · 산 헤로니모 · 구시가지 ----
    LIFE(()=>{
      W.lplane(W.solid(0xa29a88),0,-.02,0,700,700);
      W.lplane(E.BAK,0,.01,112,150,104);
            // 라호이 궁(서쪽 맞은편, 긴 신고전 정면)
      const RX=facTex('sc_rax',{wall:'#b5ab92',trim:'#cfc6ae',glass:'#30353b',pil:1,ww:.42,wh:.5,wy:.3}); const RXm=tmat(RX,0xb5ab92,{roughness:.95,tint:0xdad4c4});
      merge([fbox(0,0,172,96,18,14,4.8,6)],RXm); merge([frust(0,18,172,96.4,14.4,3.6,7.2,4)],TILE); merge([bx(0,18,165.2,24,3,.8),new T.ExtrudeGeometry((()=>{const s=new T.Shape(); s.moveTo(-12,0); s.lineTo(0,4); s.lineTo(12,0); s.lineTo(-12,0); return s;})(),{depth:.8,bevelEnabled:false}).translate(0,21,164.8)],GR);
      const CL=[]; for(let x=-10;x<=10;x+=4) CL.push(new T.CylinderGeometry(.5,.55,12,10).translate(x,6+6,165.4)); merge(CL,GR);
      // 레예스 카톨리코스 숙소(북쪽, 안뜰 넷 — 바깥 몸만)
      merge([fbox(-90,0,110,44,15,84,4.5,5)],RXm); merge([frust(-90,15,110,44.4,84.4,4,9,4)],TILE); merge([bx(-67.7,0,110,.8,9,9)],GR,false);
      // 산 헤로니모(남쪽)
      merge([fbox(82,0,118,30,13,44,4.5,4.5)],RXm); merge([frust(82,13,118,30.4,44.4,3.6,15,4)],TILE);
      // 구시가지(화강암·주황 기와)
      W.ring({r0:130,r1:600,step:30,fill:.85,keep:(x,z)=>!(x>-120&&x<110&&z>-75&&z<190)&&!(x>-70&&x<70&&z>-90&&z<-50),h:()=>8+E.r()*6,pal:['#a39b86','#b3ab97','#958d79','#c7c0ae','#aca38d'],roof:['#b0684a',3.5,4],kind:'n'});
      // 킨타나 광장(동) 포장 + 프라테리아스(남)
      W.lplane(E.BAK,0,.012,-70,90,34); W.lplane(E.BAK,40,.012,-20,30,28);
    });
    W.own(); KEEP_PEOPLE();
  }},
 kizhipogost:{dims:"키지섬 남쪽, 호수 수면보다 약 4 m 높은 언덕 · 변모 교회(여름 교회, 난방 없음) 1714년 6월 6일 제단 봉헌 — 돔 22개, 높이 약 37 m, 바닥 둘레 약 20 × 29 m · 팔각 몸 + 네 방향 2단 날개(동쪽 오각형 제단부) + 위로 작아지는 팔각 둘 · 전구 교회(겨울 교회) 1694 처음 → 1764년 지금의 돔 9개 모습, 높이 약 27 m, 약 28 × 8 m · 종탑 1862(1874·1900 고침), 높이 약 30 m, 바닥 6 × 6 m · 둘레 돌 기단 위 나무 울타리 약 300 m(1950년대 다시 지음), 동쪽 정문 폭 14.4 m · 주로 스코틀랜드 소나무 통나무(지름 약 30 cm), 돔은 사시나무 비늘 판 · 1990 유네스코 세계유산 · 변모 교회 대수리 1999~2014",desc:"키지 포고스트는 러시아 북서쪽 카렐리야의 오네가 호수에 떠 있는 키지섬에 있는 나무 교회 마을이에요. 둥근 울타리 안에 여름에 쓰는 변모 교회, 겨울에 쓰는 전구 교회, 그리고 종탑이 나란히 서 있어요. 1714년에 지은 변모 교회는 팔각 통나무 몸 위에 크기가 다른 양파 돔 22개를 피라미드처럼 겹겹이 얹어, 높이 약 37 m로 북유럽에서 가장 높은 나무 건물 가운데 하나예요. 돔마다 은빛으로 바랜 사시나무 비늘 판을 덮어, 햇빛과 날씨에 따라 은색에서 금색까지 빛깔이 달라져요. 옆의 전구 교회는 가운데 큰 돔을 작은 돔 여덟 개가 둘러싼 아홉 돔 지붕이고, 1862년에 다시 지은 종탑이 두 교회 사이에 서요. 통나무를 깎아 끼워 맞춰 지었고, 지붕 판을 고정하는 데만 못을 썼어요.",feats:["팔각 통나무 몸 위에 피라미드처럼 겹겹이 얹은 양파 돔 22개(높이 약 37 m)","햇빛에 따라 은빛·금빛으로 바뀌는 사시나무 비늘 판 돔","네 방향 2단 날개마다 얹은 '보치카'(용골 모양 박공 지붕)","가운데 큰 돔을 여덟 돔이 둘러싼 전구 교회의 아홉 돔 지붕","두 교회 사이의 팔각 종탑과 돌 기단 위 나무 울타리"],see:["호수 쪽 선착장에서 걸어 들어가며 본 두 교회와 종탑의 실루엣","울타리 동쪽 정문 앞에서 본 전구 교회와 그 뒤 변모 교회","해 질 녘 섬 남쪽 풀밭에서 본 은빛·금빛으로 물든 돔들"],plan:{"w":110,"d":66,"walls":[[-38,-5,9,10],[-31,-3.5,22,7],[-23.5,-11,7,22],[8,-6.5,13,9],[21,-6.5,10,9],[31,-5,3.5,6],[-1,-19,6,6]],"circles":[[-20,0,5.6],[26,-2,4.6]],"lines":[[[-52,-34],[56,-34],[56,28],[-52,28],[-52,-34]]],"notes":[[-20,10,"변모 교회(22돔)"],[24,6,"전구 교회(9돔)"],[2,-24,"종탑"],[60,-2,"정문"],[0,24,"울타리"]]},sec:{"h":37,"d":29},eye:{az:1.42,el:.06,dist:.82,cy:12,cx:0,cz:-2},thumb:{c:[0,-2],y:13,r:64,az:1.38,el:.2},build(K){
// 출처: Wikipedia 영문 「Kizhi Pogost」(호수보다 약 4 m 높은 언덕, 변모 교회 돔 22개·약 37 m·둘레 20 × 29 m·팔각 몸 + 네 방향 2단 날개(동쪽 오각형 제단)·위에 작은 팔각 둘·돔은 사시나무·식당부 세 경사 지붕·1714.6.6 제단, 전구 교회 돔 9개(가운데 큰 돔 + 둘레 여덟)·약 27 m·28 × 8 m·1694 → 1720~1749 → 1764, 종탑 약 30 m·6 × 6 m·사각 바탕 위 팔각·종실·팔각 천막 지붕·1862(1874·1900), 울타리 약 300 m·돌 기단·정문 동쪽 폭 14.4 m 높이 2.25 m·북서쪽 모서리 작은 탑, 소나무 통나무 약 30 cm·3~5 m, 지붕 판 못 약 18만 개, 1990 세계유산, 1999~2014 복원), UNESCO WHC 544
// 추정: 두 교회·종탑의 서로 간 위치(호수 쪽에서 나란히 보이게 동서로 배치, 종탑은 사이 북쪽), 팔각 반지름(5.6·3.9·2.6 m)과 단 높이, 날개 폭 7 m·단 높이(9·12.5 m), 보치카 크기, 돔 크기(꼭대기 돔 반지름 2.6 m), 22돔 배분(날개 8 + 첫 팔각 위 8 + 둘째 팔각 위 4 + 꼭대기 1 + 제단부 1), 식당부·현관 크기, 전구 교회 사각 몸 위 팔각·아홉 돔 배치, 종탑 단 높이, 울타리 사각형 근사(실제는 둥글게 휜 다각형), 섬 지형·호수 수면
// 좌표: +z = 남(호수 쪽 선착장에서 바라보는 쪽), +x = 동(제단·정문), -x = 서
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
    const LOGT=E.tex('kz_log',256,(g,N,rr)=>{ g.fillStyle='#4e4236'; g.fillRect(0,0,N,N); const n=10; for(let j=0;j<n;j++){ const y=j*N/n; const t=.85+rr()*.3; const grd=g.createLinearGradient(0,y,0,y+N/n); grd.addColorStop(0,`rgb(${Math.round(92*t)},${Math.round(78*t)},${Math.round(63*t)})`); grd.addColorStop(.5,`rgb(${Math.round(124*t)},${Math.round(108*t)},${Math.round(88*t)})`); grd.addColorStop(1,`rgb(${Math.round(78*t)},${Math.round(66*t)},${Math.round(54*t)})`); g.fillStyle=grd; g.fillRect(0,y+1,N,N/n-2); } for(let i=0;i<1200;i++){ g.fillStyle='rgba(30,25,20,.15)'; g.fillRect(rr()*N,rr()*N,6+rr()*14,1); } });
    const LOG=tmat(mtex(LOGT,1,1),0x7a6753,{roughness:.95,tint:0xc4bfb6});
    const SCT=E.tex('kz_scale',256,(g,N,rr)=>{ g.fillStyle='#8a8880'; g.fillRect(0,0,N,N); const rw=N/8, rh=N/8; for(let j=-1;j<9;j++) for(let i=-1;i<9;i++){ const x=i*rw+(j%2?rw/2:0), y=j*rh; const t=.82+rr()*.3; g.fillStyle=`rgb(${Math.round(186*t)},${Math.round(182*t)},${Math.round(170*t)})`; g.beginPath(); g.moveTo(x+1,y); g.lineTo(x+rw-1,y); g.lineTo(x+rw-1,y+rh*.55); g.quadraticCurveTo(x+rw/2,y+rh*1.25,x+1,y+rh*.55); g.closePath(); g.fill(); g.strokeStyle='rgba(60,58,52,.5)'; g.lineWidth=1.5; g.stroke(); } });
    const ASP=tmat(mtex(SCT,6,3),0xb3b0a7,{roughness:.6,metalness:.15,tint:0xd9d6cf});
    const PLK=tmat(mtex(E.tex('kz_plank',128,(g,N,rr)=>{ g.fillStyle='#5f5446'; g.fillRect(0,0,N,N); for(let i=0;i<8;i++){ const t=.85+rr()*.3; g.fillStyle=`rgb(${Math.round(120*t)},${Math.round(110*t)},${Math.round(96*t)})`; g.fillRect(i*N/8+1,0,N/8-2,N); } }),1,1),0x8a7d6b,{roughness:.9,tint:0xd2cbc0});
    const CRS=K.col(0x3d3934,{roughness:.6,metalness:.3}), STONE=K.col(0x8b877e,{roughness:.95}), WIN=K.col(0x2b2a28,{roughness:.6});
    const oct=(cx,y,cz,R,h)=>{ const g=new T.CylinderGeometry(R,R,h,8,1); g.rotateY(Math.PI/8); g.translate(cx,y+h/2,cz); const uv=g.attributes.uv; const per=8*2*R*Math.sin(Math.PI/8); for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*per/3,uv.getY(i)*h/3); return g; };
    const octRoof=(cx,y,cz,R,h)=>{ const g=new T.ConeGeometry(R,h,8,1); g.rotateY(Math.PI/8); g.translate(cx,y+h/2,cz); return g; };
    // 보치카(용골 모양 박공): 밑 폭 w, 높이 h, 깊이 d — 바깥 방향 a(라디안, xz 평면), 중심 (x,y,z)
    const bochG=(w,h,d)=>{ const s=new T.Shape(); s.moveTo(-w/2,0); s.bezierCurveTo(-w/2*1.2,h*.5,-w*.06,h*.72,0,h); s.bezierCurveTo(w*.06,h*.72,w/2*1.2,h*.5,w/2,0); s.lineTo(-w/2,0); const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:8}); g.translate(0,0,-d/2); const uv=g.attributes.uv; for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)/2,uv.getY(i)/2); return g; };
    const boch=(x,y,z,w,h,d,a)=>{ const g=bochG(w,h,d); g.rotateY(Math.PI/2-a); g.translate(x,y,z); return g; };
    const LG=[], RFp=[], BO=[], DOM=[];
    // 돔 하나: 목(드럼) + 양파 + 십자 — DOM에 [x,y,z,r,h]
    const dome=(x,y,z,r,h)=>DOM.push([x,y,z,r,h]);
    // ================= 변모 교회 =================
    { const cx=-20, cz=0, R1=5.6, A1=R1*Math.cos(Math.PI/8);
      LG.push(oct(cx,0,cz,R1,17));
      // 네 방향 2단 날개 + 보치카·돔 (8)
      for(let k=0;k<4;k++){ const a=k*Math.PI/2, ca=Math.cos(a), sa=Math.sin(a); const along=(r)=>[cx+ca*r,cz+sa*r]; const ry=-a;
        const [ix,iz]=along((A1+8.5)/2); const g1=new T.BoxGeometry(8.5-A1+.4,12.5,7); g1.rotateY(ry); g1.translate(ix,6.25,iz); LG.push(g1);
        const [ox,oz]=along(9.75); const g2=new T.BoxGeometry(2.5,9,7); g2.rotateY(ry); g2.translate(ox,4.5,oz); LG.push(g2);
        BO.push(boch(...[ox,9,oz].map((v,i)=>v),7.2,3.4,2.7,a)); BO.push(boch(ix,12.5,iz,7.2,3.8,8.5-A1+.6,a));
        dome(ox,9+3.4,oz,1.05,2.6); dome(ix+ca*.2,12.5+3.8,iz+sa*.2,1.2,2.9); }
      // 동쪽 오각형 제단부 + 돔(1)
      { const g=new T.CylinderGeometry(3.6,3.6,7,5,1,false,-Math.PI/2,Math.PI); g.translate(cx+11,3.5,cz); LG.push(g); BO.push(boch(cx+12.2,7,cz,6,2.6,2.6,0)); dome(cx+12.6,9.6,cz,.85,2.2); }
      // 서쪽 식당부(세 경사 지붕) + 현관
      LG.push(bx(cx-14.5,0,cz,8,6,10,0,3)); RFp.push(frust(cx-14.5,6,cz,8.6,10.6,3.2,4.2,3)); LG.push(bx(cx-20,0,cz,3.4,3.6,6,0,3)); RFp.push(gab(cx-20,3.6,cz,6.6,3.8,1.8,1));
      // 첫 팔각 위: 여덟 면마다 보치카 + 돔(8)
      for(let k=0;k<8;k++){ const a=k*Math.PI/4, ca=Math.cos(a), sa=Math.sin(a); BO.push(boch(cx+ca*(A1-1),17,cz+sa*(A1-1),4.3,3.6,2.4,a)); dome(cx+ca*(A1-.8),17+3.6,cz+sa*(A1-.8),1.1,2.7); }
      RFp.push(octRoof(cx,17,cz,R1+.1,1.2));
      // 둘째 팔각 + 네 방향 보치카·돔(4)
      const R2=3.9, A2=R2*Math.cos(Math.PI/8); LG.push(oct(cx,17,cz,R2,6.4));
      for(let k=0;k<4;k++){ const a=k*Math.PI/2+Math.PI/4, ca=Math.cos(a), sa=Math.sin(a); BO.push(boch(cx+ca*(A2-.7),23.4,cz+sa*(A2-.7),3,2.8,1.6,a)); dome(cx+ca*(A2-.6),23.4+2.8,cz+sa*(A2-.6),.95,2.4); }
      RFp.push(octRoof(cx,23.4,cz,R2+.1,.9));
      // 셋째 팔각 + 꼭대기 큰 돔(1)
      LG.push(oct(cx,23.4,cz,2.5,3.4)); RFp.push(octRoof(cx,26.8,cz,2.7,.6)); dome(cx,27.2,cz,2.5,6.4);
      // 창(작고 어둡게)
      const WN=[]; for(let k=0;k<4;k++){ const a=k*Math.PI/2; for(const y of [3,6.5]) WN.push(bx(cx+Math.cos(a)*11.02,y,cz+Math.sin(a)*11.02,Math.abs(Math.sin(a))>.5?1:.1,1.2,Math.abs(Math.sin(a))>.5?.1:1)); } merge(WN,WIN,false); }
    // ================= 전구 교회 =================
    { const cx=26, cz=-2;
      LG.push(bx(14.5,0,cz,13,6,9,0,3)); RFp.push(gab(14.5,6,cz,9.6,13.4,4.8,1)); LG.push(bx(6.5,0,cz,3,3.6,5.5,0,3)); RFp.push(gab(6.5,3.6,cz,6,3.4,1.6,1));
      LG.push(bx(cx,0,cz,10,10,9,0,3)); RFp.push(frust(cx,10,cz,10.8,9.8,1.2,2.4,3));
      const R=4.3; LG.push(oct(cx,10.6,cz,R,5)); RFp.push(octRoof(cx,15.6,cz,R+.6,1.6));
      // 아홉 돔: 가운데 드럼 + 큰 돔 · 둘레 여덟
      LG.push(oct(cx,16.4,cz,1.7,2.6)); dome(cx,19,cz,2.1,5.2);
      for(let k=0;k<8;k++){ const a=k*Math.PI/4+Math.PI/8; const x=cx+Math.cos(a)*3.3, z=cz+Math.sin(a)*3.3; LG.push(new T.CylinderGeometry(.6,.6,1.6,8).translate(x,16.4,z)); dome(x,17.2,z,.95,2.4); }
      // 동쪽 오각 제단부
      const g=new T.CylinderGeometry(3.4,3.4,6.5,5,1,false,-Math.PI/2,Math.PI); g.translate(cx+5,3.25,cz); LG.push(g); RFp.push(new T.ConeGeometry(3.7,2.4,5,1,false,-Math.PI/2,Math.PI).translate(cx+5,6.5+1.2,cz)); }
    // ================= 종탑 =================
    { const cx=2, cz=-16; LG.push(bx(cx,0,cz,6,11,6,0,3)); RFp.push(frust(cx,11,cz,6.8,6.8,.8,1.2,3)); LG.push(oct(cx,11.6,cz,3.2,2.6));
      const PO=[]; for(let k=0;k<8;k++){ const a=k*Math.PI/4+Math.PI/8; PO.push(new T.CylinderGeometry(.18,.2,4,6).translate(cx+Math.cos(a)*2.9,14.2+2,cz+Math.sin(a)*2.9)); } merge(PO,LOG);
      RFp.push(octRoof(cx,18.2,cz,3.9,7.8)); LG.push(new T.CylinderGeometry(.45,.5,1.2,8).translate(cx,26.2,cz)); dome(cx,26.8,cz,.75,1.9); }
    merge(LG,LOG); merge(RFp,PLK); merge(BO,ASP);
    // 돔(인스턴스) + 목 + 십자
    { const og=onionG(1,1,14); const it=[], nk=[], cr=[]; for(const [x,y,z,r,h] of DOM){ it.push([x,y+r*.28,z,0,r,h,r]); nk.push([x,y,z,0,r*.62,r*.32,r*.62]); cr.push([x,y+r*.28+h,z,0,Math.max(.6,r*.55),Math.max(.6,r*.55),Math.max(.6,r*.55)]); }
      inst(og,ASP,it); inst(new T.CylinderGeometry(1,1,1,10).translate(0,.5,0),ASP,nk);
      const cg=merge0([new T.BoxGeometry(.12,2.4,.12).translate(0,1.2,0),new T.BoxGeometry(1,.12,.12).translate(0,1.7,0),new T.BoxGeometry(.7,.1,.1).translate(0,1.2,0).rotateZ(.25)]); inst(cg,CRS,cr,false); }
    // 울타리: 돌 기단 + 통나무 벽 + 작은 지붕 (동쪽 정문 14.4 m)
    { const X0=-52, X1=56, Z0=-34, Z1=28; const segs=[[X0,Z0,X1,Z0],[X0,Z1,X1,Z1],[X0,Z0,X0,Z1],[X1,Z0,X1,-9.2],[X1,5.2,X1,Z1]]; const SB=[], FW=[], FR=[];
      for(const [a,b,c,d] of segs){ const L=Math.hypot(c-a,d-b), mx=(a+c)/2, mz=(b+d)/2, ry=Math.atan2(-(d-b),c-a); SB.push(bx(mx,0,mz,L+.8,.8,1.1,ry)); FW.push(bx(mx,.8,mz,L+.4,1.8,.45,ry,3)); FR.push(gab(0,2.6,0,1.3,L+.6,.55,1).rotateY(ry).translate(mx,0,mz)); }
      merge(SB,STONE); merge(FW,LOG); merge(FR,PLK);
      // 정문 지붕(넓은 문) + 북서쪽 모서리 작은 탑
      merge([bx(X1,0,-9.2,.8,3.1,.8),bx(X1,0,5.2,.8,3.1,.8)],LOG); merge([gab(X1,3.1,-2,2,15.6,1,0)],PLK); merge([bx(X0,0,Z0,3.4,5.2,3.4,0,3)],LOG); merge([frust(X0,5.2,Z0,4.2,4.2,3.2,2.1,3)],PLK); merge([bx(X0,8.4,Z0,.12,1.6,.12)],CRS,false); }
    // 안쪽 길(판석)
    merge([bx(18,.02,-2,76,.04,3.2)],K.col(0xb4ab98,{roughness:.95}),false);
    // ---- 맥락: 키지섬 풀밭 언덕 · 오네가 호수 · 먼 숲 기슭 ----
    LIFE(()=>{
      const isl=(x,z)=>{ const e=Math.hypot(x/240,(z+60)/420); return e; };
      const hf=(x,z)=>{ const e=isl(x,z); return 4.2*(1-E.ss((e-.25)/.75))-1.2*E.ss((e-.95)/.2)+E.fbm(x*.02,z*.02,2)*1.2*E.ss((e-.12)/.2)*(1-E.ss(e))-4.2-.02; };
      E.terrain(-700,700,-900,700,90,100,hf,(x,z,h,ny)=>{ const n=E.fbm(x*.03,z*.03,2); return h<-3.9?[.55,.53,.45]:[.4+.08*n,.52+.07*n,.27+.05*n]; });
      W.lplane(W.WATER,0,-4.3,0,3200,3200);
      // 먼 기슭 숲(호수 건너 북·동)
      const L=[]; for(let i=0;i<900;i++){ const a=E.r()*Math.PI*2, r=900+E.r()*350; const x=Math.cos(a)*r, z=Math.sin(a)*r; if(z>200) continue; L.push([x,-4.4,z,10+E.r()*6,2,E.r(),.8]); } E.forest(L,{cast:false});
      // 섬 위 띄엄띄엄 나무·통나무 집 몇 채(추정 위치)
      for(const [x,z] of [[-95,-70],[-110,-40],[90,-80],[120,-30],[-70,80],[60,90]]) TREES.push([x,hf(x,z),z,8+E.r()*4,E.r()<.5?0:2,E.r(),1]); flushTrees({cast:true});
      const HS=[]; for(const [x,z,ry] of [[-140,-120,.2],[150,-140,-.3],[-160,40,.5]]){ const y=hf(x,z); HS.push(bx(x,y-.5,z,7,5,6,ry,3)); merge([gab(0,0,0,6.6,7.4,2.6,1).rotateY(ry).translate(x,y+4.5,z)],PLK); } merge(HS,LOG);
    });
    W.own(); KEEP_PEOPLE();
  }},
};
