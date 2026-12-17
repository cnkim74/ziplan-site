const BSIG_PATCH={
 galleriamilano:{dims:"1860 설계 공모(주세페 멘고니 당선) · 1865년 3월 7일 착공 · 1867년 9월 15일 개관 · 1877년 12월 완공 · 라틴 십자 평면 — 긴 길 196 m · 짧은 길 105.5 m · 두 길이 만나는 가운데 팔각 광장 · 철과 유리 지붕 · 팔각 유리 돔 높이 47 m · 지름 36 m · 두오모 광장과 스칼라 광장을 이음 · 바닥 모자이크(사보이 가문 문장과 로마·피렌체·토리노·밀라노 상징)",desc:"갈레리아 비토리오 에마누엘레 2세는 밀라노 두오모 광장과 스칼라 광장 사이를 잇는, 유리 지붕을 덮은 거리예요. 주세페 멘고니가 1860년 공모에서 당선되어 1865년에 공사를 시작했고, 1877년 완공 바로 전날 멘고니가 공사 중이던 개선문에서 떨어져 숨졌어요. 긴 길과 짧은 길이 라틴 십자 모양으로 만나고, 그 한가운데 팔각 광장 위에는 높이 47 m의 유리 돔이 떠 있어요. 길 양쪽은 가게와 카페가 들어선 다섯 층 높이의 화려한 건물 벽이고, 그 위를 철골과 유리로 만든 둥근 지붕이 덮어서 비가 와도 걸을 수 있는 '밀라노의 거실'이 되었어요. 두오모 광장 쪽 입구는 커다란 개선문 모양이라, 광장에서 보면 도시의 문처럼 보여요.",feats:["라틴 십자 모양으로 만나는 두 길 — 긴 길 196 m, 짧은 길 105.5 m","가운데 팔각 광장 위 높이 47 m 유리 돔","철골과 유리로 만든 둥근 지붕이 길 전체를 덮음","두오모 광장 쪽 개선문 모양의 큰 입구","팔각 광장 바닥 모자이크와 돔 아래 네 대륙 모자이크 반달벽"],see:["두오모 광장에서 올려다본 개선문 입구","팔각 광장 한가운데에서 올려다본 유리 돔","스칼라 광장 쪽 입구에서 내다본 긴 유리 길"],plan:{"w":110,"d":210,"walls":[[-35,-98,27.75,80],[7.25,-98,27.75,80],[-35,18,27.75,68],[7.25,18,27.75,68],[-52.75,-35,34.75,27.75],[18,-35,34.75,27.75],[-52.75,7.25,34.75,27.75],[18,7.25,34.75,27.75],[-95,86,170,20]],"notes":[[0,0,"팔각 광장 · 돔"],[0,-60,"긴 길 → 스칼라 광장(북)"],[0,96,"개선문 입구"],[0,128,"두오모 광장(남)"],[38,0,"짧은 길"]]},sec:{"h":47,"d":105,"dome":1},eye:{az:1.72,el:.05,dist:.56,cy:18,cx:10,cz:96},thumb:{c:[6,30],y:22,r:150,az:1.2,el:.42},build(K){
// 출처: A View on Cities 「Galleria Vittorio Emanuele II」(멘고니 1860 공모, 1865.3.7 착공, 1867.9.15 개관, 1877.12 완공·멘고니 개선문 추락, 긴 길 196 m·짧은 길 105.5 m, 돔 높이 47 m·폭 36 m, 라틴 십자·팔각 광장, 다섯 층 건물, 철과 유리 지붕, 1911 반달벽 모자이크 네 대륙, 바닥 모자이크 사보이 문장·로마·피렌체·토리노·밀라노)
// 출처: italia.it 「Vittorio Emanuele II Gallery」·Lombardia Beni Culturali LMD80-00142(두오모 광장과 스칼라 광장 연결)
// 추정: 길 폭 14.5 m(팔각 한 변과 같게), 벽 처마 높이 25 m, 유리 볼트 반원(꼭대기 약 32 m), 팔각 광장 맞닿는 벽 = 정팔각(평행 변 사이 36 m), 날개 건물 깊이 약 28 m, 두오모 광장 쪽 건물(팔라초 세텐트리오날레) 깊이 20 m·높이 30 m·길이, 개선문 폭 32 m·높이 38 m·아치 14.5 × 27 m, 스칼라·옆길 입구 아치 크기, 두오모 위치·크기(길이 157 m·폭 92 m·첨탑 108 m는 널리 알려진 값으로 배경만), 비토리오 에마누엘레 2세 기마상 위치
// 좌표: +z = 남(두오모 광장·개선문), -z = 북(스칼라 광장), +x = 동(두오모 쪽)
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
    const A=7.25, HC=25, OC=18, ZS=86, ZN=-98, XE=52.75, DB=35;
    // 벽 질감: 한 칸 6 m × 25 m — 아래 아치 가게 · 메자닌 · 피아노 노빌레(발코니·박공) · 위층 · 다락 · 처마
    const FT=E.tex('gvm_fac',256,(g,N)=>{ const H=N*2; const cv=g.canvas; cv.height=H; const py=m=>H-m/25*H, px=m=>m/6*N;
      g.fillStyle='#e2d2b2'; g.fillRect(0,0,N,H);
      g.fillStyle='#cdb991'; g.fillRect(0,0,px(.55),H); g.fillRect(N-px(.55),0,px(.55),H); // 벽기둥
      g.fillStyle='#d6c39e'; for(const m of [7.2,9.6,15.2,19.6]) g.fillRect(0,py(m+.35),N,py(m)-py(m+.35)); // 층 띠
      g.fillStyle='#f0e6d0'; g.fillRect(0,py(25),N,py(23.4)-py(25)); g.fillStyle='#b9a37c'; g.fillRect(0,py(23.4),N,3);
      // 가게 아치(어두운 유리 + 금빛 틀)
      g.fillStyle='#8a6d3b'; g.beginPath(); g.moveTo(px(.9),py(0)); g.lineTo(px(.9),py(4.6)); g.arc(px(3),py(4.6),px(2.1),Math.PI,0); g.lineTo(px(5.1),py(0)); g.fill();
      g.fillStyle='#2f3337'; g.beginPath(); g.moveTo(px(1.1),py(0)); g.lineTo(px(1.1),py(4.6)); g.arc(px(3),py(4.6),px(1.9),Math.PI,0); g.lineTo(px(4.9),py(0)); g.fill();
      g.fillStyle='#6b5a3a'; g.fillRect(px(1.1),py(3.6),px(3.8),3); g.fillStyle='#c79a3e'; g.fillRect(px(1.4),py(3.4),px(3.2),py(3)-py(3.4)); // 간판
      const win=(x,y0,w,h,ped)=>{ g.fillStyle='#bba680'; g.fillRect(px(x-.25),py(y0+h+.25),px(w+.5),py(y0-.1)-py(y0+h+.25)); g.fillStyle='#3a3d40'; g.fillRect(px(x),py(y0+h),px(w),py(y0)-py(y0+h)); g.fillStyle='#d9c9a8'; g.fillRect(px(x+w/2-.06),py(y0+h),2,py(y0)-py(y0+h)); if(ped){ g.fillStyle='#cdb991'; g.beginPath(); g.moveTo(px(x-.4),py(y0+h+.35)); g.lineTo(px(x+w/2),py(y0+h+1.1)); g.lineTo(px(x+w+.4),py(y0+h+.35)); g.fill(); } };
      win(2.2,7.6,1.6,1.4); win(2,10.2,2,3.7,1); g.fillStyle='#9a8763'; g.fillRect(px(1.5),py(10.2),px(3),4); // 발코니
      win(2.1,15.9,1.8,2.8); win(2.3,20.2,1.4,1.9);
      g.fillStyle='#c9b48a'; for(const xx of [.8,5.2]) g.fillRect(px(xx-.2),py(22.6),px(.4),py(19.8)-py(22.6)); // 다락 기둥 조각
    });
    const FM=new T.MeshStandardMaterial({map:FT,color:0xffffff,roughness:.85,side:T.DoubleSide}); if(FT) FT.wrapS=T.RepeatWrapping;
    const wq=(a,b,y0,h,tw,G)=>{ const L=Math.hypot(b[0]-a[0],b[1]-a[1]); const u=L/tw; const P=[a[0],y0,a[1], b[0],y0,b[1], b[0],y0+h,b[1], a[0],y0,a[1], b[0],y0+h,b[1], a[0],y0+h,a[1]]; const U=[0,0,u,0,u,1,0,0,u,1,0,1]; const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(P,3)); g.setAttribute('uv',new T.Float32BufferAttribute(U,2)); g.computeVertexNormals(); G.push(g); };
    const capG=(pts,y)=>{ const sh=new T.Shape(); pts.forEach(([x,z],i)=>i?sh.lineTo(x,-z):sh.moveTo(x,-z)); const g=new T.ShapeGeometry(sh); g.rotateX(-Math.PI/2); g.translate(0,y,0); return g; };
    const ROOF=K.col(0x6b6e70,{roughness:.8,side:T.DoubleSide}), ROOF2=K.col(0x8b8f92,{roughness:.7}), CREAM=K.col(0xe6d8bb,{roughness:.8}), STONE=K.col(0xd8cbb0,{roughness:.85}), IRON=K.col(0x3c4147,{roughness:.5,metalness:.5});
    const GLASS=new T.MeshStandardMaterial({color:0xcfe0e8,roughness:.08,metalness:.35,transparent:true,opacity:.38,side:T.DoubleSide,depthWrite:false}); GLASS.color.convertSRGBToLinear();
    K.layer(0);
    // ---- 네 덩어리 건물(L자, 팔각 모서리 깎음)
    { const WG=[], CG=[];
      for(const sx of [1,-1]) for(const sz of [1,-1]){ const ze=sz>0?ZS:ZN; const raw=[[A,OC],[A,Math.abs(ze)],[DB,Math.abs(ze)],[DB,DB],[XE,DB],[XE,A],[OC,A]]; const pts=raw.map(([x,z])=>[sx*x,sz*z]);
        for(let i=0;i<pts.length;i++) wq(pts[i],pts[(i+1)%pts.length],0,HC,6,WG);
        CG.push(capG(pts,HC)); }
      merge(WG,FM); merge(CG,ROOF);
      // 처마 돌림띠(길 쪽)
      const CB=[]; for(const s of [1,-1]){ CB.push(bx(s*(A+.35),HC-.6,(ZS+OC)/2,.7,.6,ZS-OC)); CB.push(bx(s*(A+.35),HC-.6,(ZN-OC)/2,.7,.6,-ZN-OC)); CB.push(bx((XE+OC)/2,HC-.6,s*(A+.35),XE-OC,.6,.7)); CB.push(bx(-(XE+OC)/2,HC-.6,s*(A+.35),XE-OC,.6,.7)); } merge(CB,STONE); }
    // 지붕 위 낮은 다락 지붕(회색, 길 쪽에서 물러남)
    { const R=[]; for(const sx of [1,-1]) for(const sz of [1,-1]){ const ze=sz>0?ZS:ZN; R.push(bx(sx*(A+DB)/2+sx*1.5,HC,sz*(Math.abs(ze)+OC)/2,DB-A-5,2.6,Math.abs(ze)-OC-4)); R.push(bx(sx*(DB+XE)/2,HC,sz*(DB+A)/2+sz*1.5,XE-DB-2,2.6,DB-A-5)); } merge(R,ROOF2); }
    // ---- 유리 볼트(반원) + 철골 아치 리브
    const vault=(len,cx,cz,alongX)=>{ const g=new T.CylinderGeometry(A,A,len,20,1,true,Math.PI/2,Math.PI); g.rotateX(Math.PI/2); if(alongX) g.rotateY(Math.PI/2); g.translate(cx,HC,cz); return g; };
    merge([vault(ZS-OC,0,(ZS+OC)/2),vault(-ZN-OC,0,(ZN-OC)/2),vault(XE-OC,(XE+OC)/2,0,1),vault(XE-OC,-(XE+OC)/2,0,1)],GLASS,false);
    { const rg=new T.TorusGeometry(A,.12,4,20,Math.PI); const IT=[]; for(let z=OC+1.5;z<ZS;z+=3) IT.push([0,HC,z]); for(let z=-OC-1.5;z>ZN;z-=3) IT.push([0,HC,z]); for(let x=OC+1.5;x<XE;x+=3){ IT.push([x,HC,0,Math.PI/2]); IT.push([-x,HC,0,Math.PI/2]); } inst(rg,IRON,IT,false);
      const L=[]; for(const a of [Math.PI/4,Math.PI/2,Math.PI*3/4]){ const c=Math.cos(a)*A, y=HC+Math.sin(a)*A; L.push(segG([c,y,OC],[c,y,ZS],.16),segG([c,y,-OC],[c,y,ZN],.16),segG([OC,y,c],[XE,y,c],.16),segG([-OC,y,c],[-XE,y,c],.16)); } merge(L,IRON,false); }
    // ---- 팔각 돔(유리, 8면) — 드럼 띠 25→29, 돔 29→47
    { const R0=OC/Math.cos(Math.PI/8); const drum=new T.CylinderGeometry(R0,R0,4,8,1,true); drum.rotateY(Math.PI/8); drum.translate(0,HC+2,0); merge([drum],CREAM);
      const prof=[]; for(let i=0;i<=12;i++){ const t=i/12; prof.push(new T.Vector2(Math.max(.6,R0*Math.cos(t*Math.PI/2)*(1-.08*t)),HC+4+15.5*Math.sin(t*Math.PI/2))); } const dg=new T.LatheGeometry(prof,8); dg.rotateY(Math.PI/8); merge([dg],GLASS,false);
      const RB=[]; for(let k=0;k<8;k++){ const a=Math.PI/8+k*Math.PI/4; let prev=null; for(const v of prof){ const p=[Math.sin(a)*v.x,v.y,Math.cos(a)*v.x]; if(prev) RB.push(segG(prev,p,.28)); prev=p; } } merge(RB,IRON,false);
      // 위 왕관(작은 고리 + 꼭지)
      merge([(()=>{ const g=new T.CylinderGeometry(1.6,1.9,1.6,8); g.translate(0,HC+4+15.5+.2,0); return g; })()],IRON); }
    // ---- 바닥: 길 대리석 + 팔각 모자이크
    { const FL=E.tex('gvm_flr',256,(g,N)=>{ g.fillStyle='#d7d0c2'; g.fillRect(0,0,N,N); g.strokeStyle='#9c8d73'; g.lineWidth=3; g.strokeRect(10,10,N-20,N-20); g.fillStyle='#cfc6b4'; g.fillRect(40,40,N-80,N-80); g.strokeStyle='#a89474'; g.lineWidth=2; g.strokeRect(40,40,N-80,N-80); });
      const FLM=tmat(mtex(FL,1,1),0xd7d0c2,{roughness:.5});
      const fg=(x,z,w,d)=>{ const g=new T.PlaneGeometry(w,d); g.rotateX(-Math.PI/2); g.translate(x,.03,z); const p=g.attributes.position,uv=g.attributes.uv; for(let i=0;i<p.count;i++) uv.setXY(i,p.getX(i)/14.5,-p.getZ(i)/14.5); return g; };
      merge([fg(0,(ZS+OC)/2,2*A,ZS-OC),fg(0,(ZN-OC)/2,2*A,-ZN-OC),fg((XE+OC)/2,0,XE-OC,2*A),fg(-(XE+OC)/2,0,XE-OC,2*A)],FLM,false);
      const OM=E.tex('gvm_oct',512,(g,N)=>{ g.fillStyle='#d4c8b3'; g.fillRect(0,0,N,N); g.translate(N/2,N/2); for(const [r,c] of [[240,'#7d3a2f'],[226,'#d9cdb6'],[170,'#2f4f6e'],[156,'#e0d6c2'],[60,'#a32a2a'],[44,'#e8e2d6']]){ g.fillStyle=c; g.beginPath(); for(let k=0;k<8;k++){ const a=Math.PI/8+k*Math.PI/4; g.lineTo(Math.sin(a)*r,Math.cos(a)*r); } g.fill(); } g.fillStyle='#a32a2a'; g.fillRect(-8,-36,16,72); g.fillRect(-36,-8,72,16); for(let k=0;k<4;k++){ const a=k*Math.PI/2+Math.PI/4; g.fillStyle=['#6d5a3a','#c9b16a','#2f4f6e','#7a6a4a'][k]; g.beginPath(); g.arc(Math.cos(a)*112,Math.sin(a)*112,22,0,7); g.fill(); } });
      const og=new T.CircleGeometry(OC/Math.cos(Math.PI/8),8); og.rotateX(-Math.PI/2); og.rotateY(Math.PI/8); og.translate(0,.04,0); merge([og],tmat(OM,0xd4c8b3,{roughness:.5}),false); }
    // ---- 두오모 광장 쪽 건물(팔라초 세텐트리오날레) + 개선문
    { const G=[]; const PZ0=ZS, PZ1=ZS+20, PH=30; const box4=(x0,x1,z0,z1,y0,h)=>{ wq([x0,z1],[x1,z1],y0,h,6,G); wq([x1,z0],[x0,z0],y0,h,6,G); wq([x0,z0],[x0,z1],y0,h,6,G); wq([x1,z1],[x1,z0],y0,h,6,G); };
      box4(-95,-A,PZ0,PZ1,0,PH); box4(A,75,PZ0,PZ1,0,PH); merge(G,FM);
      merge([capG([[-95,PZ0],[-A,PZ0],[-A,PZ1],[-95,PZ1]],PH),capG([[A,PZ0],[75,PZ0],[75,PZ1],[A,PZ1]],PH)],ROOF);
      merge([bx(0,27.5,(PZ0+PZ1)/2,2*A,PH-27.5,PZ1-PZ0)],CREAM);
      // 개선문 정면(폭 32·높이 38, 아치 14.5 × 27) + 기둥 4 + 다락 + 문장
      merge([(()=>{ const g=archG(32,38,3.5,2*A,27); g.translate(0,0,PZ1+1.75); return g; })(),(()=>{ const g=archG(2*A+.2,27.6,PZ1-PZ0,2*A-1.6,26.2); g.translate(0,0,(PZ0+PZ1)/2); return g; })()],K.col(0xeadcc0,{roughness:.8}));
      const CO=[]; for(const x of [-13.5,-9.5,9.5,13.5]){ const c=new T.CylinderGeometry(.8,.85,22,14); c.translate(x,3+11,PZ1+4); CO.push(c); CO.push(bx(x,0,PZ1+4,2.2,3,2.2)); } CO.push(bx(0,25,PZ1+3.9,32,1.4,1.6)); CO.push(bx(0,34.5,PZ1+3.6,24,3.5,.6)); merge(CO,STONE);
      merge([bx(0,30.5,PZ1+3.7,7,3.2,.4)],K.col(0xb48a3c,{roughness:.4,metalness:.5})); merge([bx(-12.5,38,PZ1+2,2.4,3.4,1.6),bx(12.5,38,PZ1+2,2.4,3.4,1.6),bx(0,38,PZ1+2,4,2.6,1.6)],K.col(0xcfc4ad,{roughness:.8}));
      // 광장 쪽 1층 아케이드(어두운 띠)
      merge([bx(-51,0,PZ1+.08,86,6.5,.15),bx(41,0,PZ1+.08,66,6.5,.15)],K.col(0x4a4846,{roughness:.9}),false); }
    // ---- 스칼라 쪽·옆길 입구 아치
    merge([(()=>{ const g=archG(26,HC+3,2.4,2*A,22); g.translate(0,0,ZN-1.2); return g; })(),(()=>{ const g=archG(22,HC+2,2.4,2*A,20); g.rotateY(Math.PI/2); g.translate(XE+1.2,0,0); return g; })(),(()=>{ const g=archG(22,HC+2,2.4,2*A,20); g.rotateY(Math.PI/2); g.translate(-XE-1.2,0,0); return g; })()],K.col(0xeadcc0,{roughness:.8}));
    // ---- 주변: 두오모 광장·두오모·스칼라 광장·시가
    LIFE(()=>{
      const PV=W.solid(0xb8b2a6), PV2=W.solid(0xa29c90), AS=W.solid(0x6a6b6c);
      W.lplane(PV,0,-.02,0,2600,2600);
      { const pc=K.cur; K.cur=K.life;
        // 광장 바닥 줄무늬(밝은 띠)
        W.lplane(W.solid(0xc9c3b6),-10,.01,170,260,120);
        // 비토리오 에마누엘레 2세 기마상(받침 + 덩어리)
        merge([bx(-45,0,182,9,5.5,6),bx(-45,5.5,182,6,3.2,2.2)],K.col(0x9a948a,{roughness:.8})); merge([bx(-45,8.7,182,5,3.6,1.6)],K.col(0x3b3a36,{roughness:.6,metalness:.3}));
        // 두오모(흰 대리석) — 정면 서쪽(x=110), 길이 157 · 폭 92 · 첨탑 108(배경 개략)
        const DM=K.col(0xece5d8,{roughness:.75}), DR=K.col(0xcfc7b8,{roughness:.7});
        const DX=110, DZ=176; merge([bx(DX+78,0,DZ,157,30,66),bx(DX+78,0,DZ,157,22,92),bx(DX+100,0,DZ,30,30,92),bx(DX+78,30,DZ,157,12,18)],DM);
        { const g=new T.CylinderGeometry(.01,9.5,6,4,1); g.rotateY(Math.PI/4); g.scale(1,1,1.05); g.translate(0,0,0); }
        merge([(()=>{ const sh=new T.Shape(); sh.moveTo(-46,0); sh.lineTo(46,0); sh.lineTo(46,24); sh.lineTo(33,24); sh.lineTo(33,34); sh.lineTo(9,34); sh.lineTo(0,56); sh.lineTo(-9,34); sh.lineTo(-33,34); sh.lineTo(-33,24); sh.lineTo(-46,24); sh.lineTo(-46,0); const g=new T.ExtrudeGeometry(sh,{depth:2,bevelEnabled:false}); g.rotateY(-Math.PI/2); g.translate(DX,0,DZ); return g; })()],DM);
        const SP=[]; for(let x=DX+4;x<DX+156;x+=7.5) for(const z of [DZ-46,DZ-33,DZ-9,DZ+9,DZ+33,DZ+46]) SP.push([x,(Math.abs(z-DZ)>30?22:30)+(Math.abs(z-DZ)<10?12:0),z,0,1,1,1]); for(const z of [DZ-46,DZ-33,DZ-20,DZ-9,DZ+9,DZ+20,DZ+33,DZ+46]) SP.push([DX,Math.abs(z-DZ)>40?24:34,z,0,1.3,1.3,1.3]);
        { const sg=new T.ConeGeometry(.9,9,6); sg.translate(0,4.5,0); inst(sg,DM,SP,false); }
        { const g=new T.CylinderGeometry(5,9,22,8); g.translate(DX+100,42+11,DZ); const s=new T.ConeGeometry(4,44,8); s.translate(DX+100,64+22,DZ); merge([g,s],DM); merge([bx(DX+100,107,DZ,1.2,2.5,1.2)],K.col(0xd8b04a,{roughness:.3,metalness:.7})); }
        // 광장 남쪽 건물(팔라초 메리디오날레) · 서쪽
        merge([bx(-20,0,262,170,28,22),bx(-120,0,190,22,26,120)],K.col(0xd9c7a6,{roughness:.85}));
        // 스칼라 광장(북) 작은 공원 · 극장(덩어리)
        W.lplane(W.solid(0x7f965c),0,.012,-150,60,40); merge([bx(-10,0,-215,60,24,70)],K.col(0xe0d3b8,{roughness:.85}));
        for(const [x,z] of [[-22,-140],[-8,-162],[10,-140],[22,-160],[0,-150]]) TREES.push([x,0,z,9,0,E.r(),1]);
        K.cur=pc; }
      W.ring({r0:120,r1:900,step:48,h:()=>20+E.r()*9,pal:['#d9c39f','#c9a982','#e1d3b8','#c48e6a','#bfae92'],gp:.12,roof:['#8d5a44',2.5,3],kind:'p',keep:(x,z)=>!(Math.abs(x)<70&&z>-120&&z<120)&&!(x>-140&&x<290&&z>110&&z<280)&&!(x>-60&&x<60&&z<-110&&z>-260)});
      flushTrees({cast:true});
    });
    W.own(); KEEP_PEOPLE();
  }},
 sangiorgiomag:{dims:"1566 착공(설계 안드레아 팔라디오, 1565 모형) · 1575 둘레 벽과 돔 드럼 · 1576 돔 완성 · 1591 성가대석 · 정면 1607~1611(팔라디오 안을 따라 시모네 소렐라 시공, 빈첸초 스카모치 자문) · 라틴 십자 3랑 · 신랑은 배럴 볼트 · 크로싱 위 드럼과 돔 · 정면은 이스트리아 흰 돌, 몸체는 붉은 벽돌 · 종탑(1791 재건, 베네데토 부라티) 높이 약 63~75 m(자료마다 다름) · 산마르코 광장 맞은편 섬",desc:"산조르조 마조레 성당은 베네치아 산마르코 광장 맞은편, 석호 위 작은 섬에 선 베네딕토회 수도원 성당이에요. 안드레아 팔라디오가 1565년에 모형을 만들고 이듬해 공사를 시작했고, 흰 정면은 그가 죽은 뒤 1607~1611년에 그의 설계대로 세워졌어요. 정면은 고대 신전 정면 두 개를 겹쳐 놓은 모양이에요 — 높은 받침 위 커다란 기둥 네 개와 삼각 박공이 가운데 신랑을, 낮고 넓은 박공 반쪽과 벽기둥이 양옆 측랑을 나타내요. 정면 뒤로는 붉은 벽돌 몸체와 드럼 위 돔이 솟고, 뒤쪽에는 뾰족한 첨탑의 종탑이 서 있어요. 물 건너 산마르코에서 보면 흰 정면과 돔, 종탑이 석호 위에 떠 있는 것처럼 보여서 베네치아에서 가장 유명한 풍경 가운데 하나가 되었어요.",feats:["고대 신전 정면 두 개를 겹친 흰 정면 — 높은 받침 위 큰 기둥 넷과 삼각 박공","양옆 측랑을 나타내는 낮은 박공 반쪽과 벽기둥","붉은 벽돌 몸체와 크로싱 위 드럼·돔","뒤쪽에 선 종탑과 뾰족한 첨탑(꼭대기 천사상)","옆에 이어진 수도원 건물과 팔라디오 회랑 — 지금은 조르조 치니 재단"],see:["산마르코 광장 물가에서 석호 건너 본 정면·돔·종탑","성당 앞 광장에서 올려다본 큰 기둥과 박공","종탑 위 전망대에서 내려다본 베네치아 본섬"],plan:{"w":70,"d":100,"walls":[[-15,0,30,40],[-28,-8,56,16],[-11,-48,22,48]],"circles":[[0,0,7.5]],"notes":[[0,24,"신랑"],[0,0,"돔"],[0,-36,"수도사 성가대석"],[-21,-42,"종탑"],[0,52,"정면 · 성당 앞 광장"],[50,-20,"수도원 회랑"]]},sec:{"h":47,"d":90,"dome":1},eye:{az:1.42,el:.05,dist:.95,cy:18,cx:6,cz:8},thumb:{c:[12,-4],y:18,r:125,az:1.3,el:.17},build(K){
// 출처: ancient-history-sites.com 「Church of San Giorgio Maggiore」(1565.11~1566.3 모형, 1566 착공, 1575 벽·드럼, 1576 돔, 1591 성가대석, 정면 1607~1611 시모네 소렐라·스카모치 자문, 1643 롱게나 계단·앞마당, 종탑 1467 → 1774 붕괴 → 1791 부라티, 75 m·이스트리아 돌·원뿔 첨탑, 정면 흰 대리석·몸체 붉은 벽돌, 높은 받침 위 콤포지트 기둥 4·박공·측랑 반 박공, 신랑 배럴 볼트, 팔라디오 회랑·사이프러스 회랑)
// 출처: archiweb.cz 「Basilica di San Giorgio Maggiore」(3랑 라틴 십자·트랜셉트, 배럴 볼트, 정면 이스트리아 대리석, 정면이 산마르코를 바라봄) · visit-venice-italy.com(종탑 63 m, 1791.12.24 완공, 벽돌+이스트리아 돌, 꼭대기 천사) · Lancaster Univ. Ruskin 주석(1564 의뢰·1566 착공·1610 정면)
// 추정: 종탑 높이(자료 63 m·75 m가 갈려 모형은 약 70 m), 정면 폭 34 m·높이(박공 꼭대기 약 30 m), 신랑·측랑 폭과 높이, 트랜셉트 반원 끝, 크로싱 돔 드럼 지름 15 m·돔 꼭대기 약 47 m(랜턴 포함), 성가대석 길이, 종탑 위치(성가대석 왼쪽 뒤), 수도원 건물·회랑 위치와 크기, 섬 윤곽, 작은 항구와 등대 둘, 멀리 산마르코 종탑·두칼레 궁전 위치
// 좌표: +z = 정면(북서, 산마르코 쪽 석호), -x = 종탑·작은 항구 쪽, +x = 수도원 쪽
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
    const ST=K.col(0xf1ede4,{roughness:.6}), ST2=K.col(0xe2ddd2,{roughness:.65}), BR=K.col(0xb0654b,{roughness:.9}), BR2=K.col(0xc27c60,{roughness:.9}), LEAD=K.col(0x8c9093,{roughness:.55,metalness:.3}), TILE=K.col(0xa95c43,{roughness:.85}), GRN=K.col(0x6f9a86,{roughness:.6,metalness:.2}), DOOR=K.col(0x3a3128,{roughness:.8});
    const gab=(x,y,z,w,d,h,alongX)=>{ const sh=new T.Shape(); sh.moveTo(-w/2,0); sh.lineTo(0,h); sh.lineTo(w/2,0); sh.lineTo(-w/2,0); const g=new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false}); g.translate(0,0,-d/2); if(alongX) g.rotateY(Math.PI/2); g.translate(x,y,z); return g; };
    const FZ=40; // 정면 선
    K.layer(0);
    // ---- 몸체(붉은 벽돌): 측랑 · 신랑 · 트랜셉트 · 사제석 · 성가대석
    { merge([bx(0,0,20,32,14,40,0),bx(0,0,20,14,24,40),bx(0,0,0,48,24,16),bx(0,0,-14,16,22,14),bx(0,0,-34,18,18,26)],BR);
      // 트랜셉트 반원 끝 · 성가대석 반원 끝
      const ap=(x,z,r,h,ry)=>{ const g=new T.CylinderGeometry(r,r,h,20,1,false,0,Math.PI); g.rotateY(ry); g.translate(x,h/2,z); return g; };
      merge([ap(24,0,8,20,0),ap(-24,0,8,20,Math.PI),ap(0,-47,9,16,Math.PI/2)],BR2);
      // 지붕
      merge([gab(0,24,20,14.4,40,5,0),gab(0,24,0,16.4,48,5.5,1),gab(0,22,-14,16.4,14,4.5),gab(0,18,-34,18.4,26,4.5),gab(-11.5,14,20,9.4,40,3,0),gab(11.5,14,20,9.4,40,3,0)],TILE);
      { const hs=(x,z,r,h,y,ry)=>{ const g=new T.SphereGeometry(r,16,6,0,Math.PI,0,Math.PI/2); g.scale(1,h/r,1); g.rotateY(ry); g.translate(x,y,z); return g; }; merge([hs(24,0,8.2,4,20,0),hs(-24,0,8.2,4,20,Math.PI),hs(0,-47,9.2,4,16,Math.PI/2)],TILE); }
      // 처마 흰 띠
      merge([bx(0,13.6,20,32.4,.5,40.2),bx(0,23.6,20,14.4,.5,40.2),bx(0,23.6,0,48.4,.5,16.4)],ST2,false); }
    // ---- 크로싱: 정사각 받침 → 원통 드럼(창) → 반구 돔(납) → 랜턴
    { const DR=7.6, DY=29;
      merge([bx(0,24,0,17,DY-24-1,17)],BR);
      const dt=E.tex('sgm_drum',256,(g,N)=>{ g.fillStyle='#ece6da'; g.fillRect(0,0,N,N); for(let i=0;i<4;i++){ const x=i*N/4; g.fillStyle='#d8d0c2'; g.fillRect(x,0,N/24,N); g.fillStyle='#4a4f55'; g.beginPath(); g.moveTo(x+N/10,N*.85); g.lineTo(x+N/10,N*.38); g.arc(x+N/8,N*.38,N/40,Math.PI,0); g.lineTo(x+N*.15,N*.85); g.fill(); } });
      const dg=new T.CylinderGeometry(DR,DR,6.5,32,1,true); dg.translate(0,DY-1+3.25,0); merge([dg],tmat(mtex(dt,4,1),0xece6da,{roughness:.7,side:T.DoubleSide}));
      merge([(()=>{ const g=new T.CylinderGeometry(DR+.5,DR+.5,.7,32); g.translate(0,DY+5.4,0); return g; })()],ST2);
      const pr=[]; for(let i=0;i<=12;i++){ const a=i/12*Math.PI/2; pr.push([DR*Math.cos(a)*1.02,DY+6+DR*.95*Math.sin(a)]); } latheM(0,0,0,pr,LEAD,32);
      merge([(()=>{ const g=new T.CylinderGeometry(1.5,1.6,3.2,12); g.translate(0,DY+6+DR*.95+1.4,0); return g; })()],ST);
      { const g=new T.SphereGeometry(1.7,12,8,0,Math.PI*2,0,Math.PI/2); g.translate(0,DY+6+DR*.95+4.4,0); const c=new T.ConeGeometry(.35,2.2,6); c.translate(0,DY+6+DR*.95+6.8,0); merge([g,c],LEAD); }
    }
    // ---- 흰 정면(이스트리아 돌): 낮은 넓은 정면(반 박공·벽기둥) + 높은 신전 정면(받침·기둥 4·박공)
    { const F=[];
      F.push(bx(0,0,FZ+.6,34,15,1.2)); // 아래 넓은 벽
      F.push(bx(0,15,FZ+.8,34,1.6,1.6)); // 낮은 엔타블러처
      // 반 박공(양옆) — 가운데 쪽으로 오르는 삼각형
      for(const s of [1,-1]){ const sh=new T.Shape(); sh.moveTo(0,0); sh.lineTo(s*10,0); sh.lineTo(0,3.6); sh.lineTo(0,0); const g=new T.ExtrudeGeometry(sh,{depth:1.4,bevelEnabled:false}); g.translate(0,0,-.7); g.translate(s*7,16.6,FZ+.8); F.push(g); }
      F.push(bx(0,0,FZ+1.1,16,26,1.4)); // 신랑 정면 벽
      F.push(bx(0,22.6,FZ+2.4,17.4,2.4,2)); // 큰 엔타블러처
      F.push(gab(0,25,FZ+2.4,17.8,2,5.2)); // 큰 박공
      merge(F,ST);
      // 벽기둥(옆 정면) · 큰 기둥 4(받침 위) · 박공 위 조각상
      const C=[]; for(const x of [-16.4,-10.4,10.4,16.4]) C.push(bx(x,0,FZ+1.3,1.1,15,.5));
      for(const x of [-6.2,-2.2,2.2,6.2]){ C.push(bx(x,0,FZ+3,2.4,4.2,2.4)); const c=new T.CylinderGeometry(.82,.92,17.4,16); c.translate(x,4.2+8.7,FZ+3); C.push(c); C.push(bx(x,21.6,FZ+3,2.1,1,2.1)); }
      merge(C,ST2);
      const SS=[]; for(const [x,y,z] of [[0,30.3,FZ+2.4],[-8.6,25,FZ+2.6],[8.6,25,FZ+2.6],[-16.6,16.7,FZ+1.6],[16.6,16.7,FZ+1.6],[-4.2,3,FZ+1.9],[4.2,3,FZ+1.9]]) SS.push(bx(x,y,z,.9,2.4,.7)); merge(SS,K.col(0xd9d3c6,{roughness:.6}));
      merge([bx(0,0,FZ+1.85,3.6,7,.2)],DOOR,false); merge([bx(0,7.2,FZ+1.9,4.6,.8,.3),gab(0,8,FZ+1.9,5,.4,1.2)],ST2);
      // 정면 앞 넓은 계단(롱게나 1643)
      merge([bx(0,0,FZ+5.5,22,.3,5),bx(0,.3,FZ+4.6,20,.3,3.2),bx(0,.6,FZ+3.9,18,.3,1.6)],ST2,false); }
    // ---- 종탑(벽돌 + 이스트리아 돌 종실 + 원뿔 첨탑 + 천사) — 성가대석 왼쪽 뒤
    { const TX=-17, TZ=-40, TW=7.4;
      merge([bx(TX,0,TZ,TW,46,TW)],K.col(0xc98d74,{roughness:.88}));
      const LS=[]; for(const y of [12,24,36]) LS.push(bx(TX,y,TZ,TW+.3,.4,TW+.3)); merge(LS,ST2,false);
      // 종실: 모서리 기둥 + 아치 창(어두운 안)
      merge([bx(TX,46,TZ,TW-.6,7,TW-.6)],K.col(0x3d3a36,{roughness:.9}));
      const BC=[]; for(const sx of [1,-1]) for(const sz of [1,-1]) BC.push(bx(TX+sx*(TW/2-.6),46,TZ+sz*(TW/2-.6),1.2,7,1.2)); for(const s of [1,-1]){ BC.push(bx(TX,46,TZ+s*(TW/2-.6),.6,7,1.2)); BC.push(bx(TX+s*(TW/2-.6),46,TZ,1.2,7,.6)); } BC.push(bx(TX,53,TZ,TW+.6,1.4,TW+.6)); BC.push(bx(TX,54.4,TZ,TW-1,2.4,TW-1)); merge(BC,ST);
      { const c=new T.ConeGeometry(2.9,11,8); c.translate(TX,56.8+5.5,TZ); merge([c],GRN); merge([bx(TX,67.6,TZ,.5,2.4,.5)],K.col(0xc9a24a,{roughness:.3,metalness:.7})); } }
    // ---- 수도원(+x): 롱게나 물가 동 · 팔라디오 회랑 · 사이프러스 회랑 · 도서관 동
    { const MW=K.col(0xd9c3a6,{roughness:.9}), MW2=K.col(0xcfae8e,{roughness:.9});
      // [x,z,w,d,h] — 물가 동(롱게나 정면) · 사이프러스 회랑 · 팔라디오 회랑 날개
      const WG=[[62,24,62,14,14.5],[30,-8,8,52,14],[86,-8,8,52,14],[58,-35,64,8,14],[58,19,64,8,14],[30,-61,8,46,13],[86,-61,8,46,13],[58,-86,64,8,13],[22,-30,10,10,16]];
      merge(WG.map(w=>bx(w[0],0,w[1],w[2],w[4],w[3])),MW);
      merge(WG.map(w=>w[2]>w[3]?gab(w[0],w[4],w[1],w[3]+.6,w[2]+.4,2.8,1):gab(w[0],w[4],w[1],w[2]+.6,w[3]+.4,2.8,0)),TILE);
      // 물가 동 정면 창 띠(흰 돌 테)
      const WT=E.tex('sgm_win',128,(g,N)=>{ g.fillStyle='#d9c3a6'; g.fillRect(0,0,N,N); g.fillStyle='#f0ebe2'; g.fillRect(N*.3,N*.15,N*.4,N*.62); g.fillStyle='#4a4743'; g.fillRect(N*.36,N*.2,N*.28,N*.52); });
      { const g=new T.PlaneGeometry(60,13); g.translate(62,7.4,31.06); const uv=g.attributes.uv; for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*15,uv.getY(i)*4); merge([g],tmat(mtex(WT,1,1),0xd9c3a6),false); }
      // 회랑 안 아케이드(흰 기둥)
      const AR=[]; for(const [cx,cz] of [[58,-8],[58,-60]]) for(let k=-3;k<=3;k++){ AR.push(bx(cx+k*7,0,cz+(cz>-30?-22:-20),.6,5,.6)); AR.push(bx(cx+k*7,0,cz+(cz>-30?21:20),.6,5,.6)); } merge(AR,ST2);
      // 마당: 잔디(사이프러스 회랑) · 포장(팔라디오 회랑)
      merge([bx(58,0,-8,50,.04,46)],W.solid(0x7a9457),false); merge([bx(58,0,-61,50,.04,42)],K.col(0xcfc7b8,{roughness:.9}),false);
      for(const [x,z] of [[45,-14],[52,4],[66,-18],[72,0],[60,-6],[48,-24]]) TREES.push([x,0,z,13,2,E.r(),.45]); }
    // ---- 섬·석호·맥락
    LIFE(()=>{
      const LAND=W.solid(0xbdb5a6), QUAY=W.solid(0xe8e2d7), GR=W.solid(0x7f975c);
      W.lplane(W.WATER,0,-.6,0,5000,5000);
      W.lpoly(LAND,[[-75,72],[120,72],[150,40],[150,-140],[100,-190],[-10,-190],[-70,-150],[-75,-60],[-45,-60],[-45,-20],[-75,-20]],.02);
      W.lpoly(QUAY,[[-30,72],[30,72],[30,46],[-30,46]],.06);
      W.lpoly(GR,[[-60,-100],[20,-100],[60,-150],[30,-180],[-40,-170]],.05);
      { const pc=K.cur; K.cur=K.life;
        merge([bx(0,-1,72.5,240,1.1,1),bx(150.5,-1,-50,1,1.1,180)],K.col(0xe8e2d7,{roughness:.8}),false);
        // 작은 항구 입구 등대 둘
        merge([bx(-73,0,-18,2.4,9,2.4),bx(-73,0,-62,2.4,9,2.4)],K.col(0xeeeae2,{roughness:.6})); merge([bx(-73,9,-18,1.6,1.5,1.6),bx(-73,9,-62,1.6,1.5,1.6)],K.col(0x9a5d3c,{roughness:.6}));
        // 멀리 산마르코(북, 약 400 m 넘어): 종탑 98.6 m · 두칼레 궁전 · 가로 건물 줄
        merge([bx(-20,0,470,12,62,12)],K.col(0xb46a4f,{roughness:.9})); merge([bx(-20,62,470,12,12,12)],K.col(0xe9e4da,{roughness:.8})); { const c=new T.ConeGeometry(7.5,24,4); c.rotateY(Math.PI/4); c.translate(-20,86,470); merge([c],GRN); }
        merge([bx(45,0,455,70,25,75)],K.col(0xe9d6cc,{roughness:.8}));
        K.cur=pc; }
      W.city([[-300,520,500,60,18,'#d9c1a0',0,'p','#a5644a',2,3],[300,520,500,60,20,'#e0cbb0',0,'p','#a5644a',2,3],[0,560,200,30,22,'#d6b896',0,'p','#a5644a',2,3],[-520,-40,700,90,16,'#d8bfa0',.2,'p','#a5644a',2,3]]);
      for(let i=0;i<14;i++){ const x=-40+E.r()*150, z=-180+E.r()*80; TREES.push([x,0,z,8+E.r()*5,0,E.r(),1]); }
      flushTrees({cast:true});
    });
    W.own(); KEEP_PEOPLE();
  }},
 helsinkicathedral:{dims:"1818 첫 설계(카를 루드비그 엥겔) · 1830 착공 · 1840 엥겔 사망 뒤 에른스트 로르만이 이어 지음 · 1852년 2월 15일 봉헌(성 니콜라스 교회) · 1917 '큰 교회', 1959 헬싱키 대성당으로 이름 바뀜 · 그리스 십자 평면 · 네 면마다 코린트 기둥 여섯 개 위 박공 · 가운데 큰 녹색 돔 + 로르만이 더한 작은 돔 넷 · 지붕 박공 위 12사도 아연 조각상(1845~1847 베를린 주조, 1849 무렵 설치) · 원로원 광장 쪽 폭 60 m 계단 · 계단 양옆 작은 동(서쪽 종탑 동, 동쪽 예배당) · 가운데 돔 꼭대기 해발 80 m 넘음",desc:"헬싱키 대성당은 원로원 광장 북쪽 언덕 위에 선 하얀 루터교 대성당이에요. 독일 출신 건축가 카를 루드비그 엥겔이 도시의 새 중심 광장을 설계하면서 그 꼭대기에 놓을 교회로 그렸고, 1830년에 공사를 시작해 엥겔이 세상을 떠난 뒤 1852년에 완성되었어요. 평면은 네 팔의 길이가 같은 그리스 십자이고, 네 면마다 코린트식 기둥 여섯 개가 받친 신전 같은 박공 현관이 있어요. 가운데에는 기둥을 둘러 세운 높은 드럼 위에 녹색 돔이 솟아 있고, 엥겔의 뒤를 이은 에른스트 로르만이 모서리에 작은 돔 넷과 박공 위 12사도 조각상을 더했어요. 광장에서 폭 60 m의 넓은 계단을 올려다보면 흰 벽과 녹색 돔이 하늘을 배경으로 또렷하게 떠올라 헬싱키를 대표하는 풍경이 돼요.",feats:["네 팔이 같은 그리스 십자 평면과 네 면의 코린트식 여섯 기둥 박공 현관","기둥을 둘러 세운 드럼 위 녹색 큰 돔과 꼭대기 랜턴","로르만이 더한 모서리의 작은 녹색 돔 넷","박공 꼭대기와 모서리에 선 12사도 아연 조각상","원로원 광장에서 오르는 폭 60 m 계단과 양옆 작은 동"],see:["원로원 광장 한가운데(알렉산드르 2세 동상 옆)에서 올려다본 계단과 정면","계단 꼭대기에서 내려다본 원로원 광장과 엥겔의 건물들","항구 쪽에서 본 도시 위로 솟은 녹색 돔"],plan:{"w":80,"d":120,"walls":[[-13,-30,26,60],[-30,-13,60,26]],"circles":[[0,0,10.5],[14.5,14.5,3.4],[-14.5,14.5,3.4],[14.5,-14.5,3.4],[-14.5,-14.5,3.4]],"notes":[[0,0,"큰 돔"],[0,40,"남쪽 현관"],[0,60,"폭 60 m 계단"],[-38,60,"종탑 동"],[38,60,"예배당 동"],[0,95,"원로원 광장"]]},sec:{"h":62,"d":72,"dome":1},eye:{az:1.47,el:.07,dist:1.25,cy:22,cx:0,cz:24},thumb:{c:[0,14],y:24,r:112,az:1.38,el:.2},build(K){
// 출처: 헬싱키 대성당 공식(helsingintuomiokirkko.fi 「History of the Cathedral」: 1818 첫 도면, 그리스 십자, 박공을 받치는 코린트 기둥 여섯, 기둥에 맞춘 벽기둥, 네 박공 위 12사도 아연 조각상, 서쪽 동 = 시계탑·꼭대기 종, 동쪽 동 = 예배당, 엥겔 사후 로르만의 모서리 탑 넷, 니콜라이 1세가 명한 폭 60 m 계단, 가운데 돔 해발 80 m 넘음, 1852 봉헌, 1959 개칭)
// 출처: finnisharchitecture.fi 「Helsinki Cathedral」(1818 설계·1830 착공·1852 완공, 옛 위병소 자리에 큰 계단, 정문은 우니오닌카투 쪽, 로르만의 작은 돔 넷) · ermakvagus.com(옅은 회색 세 톤으로 칠한 흰 벽, 1845~1847 베를린 주조·1849 설치, 1852.2.15 봉헌) · sacred-destinations(녹색 돔, 1998 무렵 보수)
// 추정: 전체 크기(십자 팔 끝까지 약 60 m + 현관 6 m), 팔 폭 26 m, 처마 19 m, 박공 높이, 기둥 높이 12 m, 드럼 지름 약 21 m·기둥 수 24, 큰 돔 꼭대기 지면에서 약 60 m(위키백과 62 m 값은 열어 확인 못 함), 작은 돔 위치·크기, 테라스 높이 8 m·계단 길이, 양옆 동 크기, 원로원 광장 크기와 둘레 건물(정부 청사·대학 본관) 위치·색, 지붕 색
// 좌표: +z = 남(원로원 광장·계단), +x = 동(정부 청사·예배당 동), -x = 서(대학 본관·종탑 동)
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
    const PY=8, HW=13, AL=30, CH=19;
    const WH=K.col(0xf3f1ea,{roughness:.75}), WH2=K.col(0xe4e2db,{roughness:.7}), GRN=K.col(0x5f927c,{roughness:.55,metalness:.25}), RF=K.col(0xa9b0b2,{roughness:.6,metalness:.2}), GRA=K.col(0x8f8b85,{roughness:.85}), GRA2=K.col(0x9e9a93,{roughness:.8}), ZN=K.col(0x5d6163,{roughness:.5,metalness:.4}), GOLD=K.col(0xd4b04a,{roughness:.3,metalness:.7}), DK=K.col(0x2f3236,{roughness:.6});
    const wq=(a,b,y0,h,tw,G)=>{ const L=Math.hypot(b[0]-a[0],b[1]-a[1]); const u=L/tw; const P=[a[0],y0,a[1], b[0],y0,b[1], b[0],y0+h,b[1], a[0],y0,a[1], b[0],y0+h,b[1], a[0],y0+h,a[1]]; const U=[0,0,u,0,u,1,0,0,u,1,0,1]; const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(P,3)); g.setAttribute('uv',new T.Float32BufferAttribute(U,2)); g.computeVertexNormals(); G.push(g); };
    const gab=(x,y,z,w,d,h,alongX)=>{ const sh=new T.Shape(); sh.moveTo(-w/2,0); sh.lineTo(0,h); sh.lineTo(w/2,0); sh.lineTo(-w/2,0); const g=new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false}); g.translate(0,0,-d/2); if(alongX) g.rotateY(Math.PI/2); g.translate(x,y,z); return g; };
    // 벽 질감: 4.33 m 칸 × 19 m — 벽기둥 · 박공 머리 창 · 아래 작은 창
    const WT=E.tex('hel_wall',256,(g,N)=>{ const H=N*2; g.canvas.height=H; const py=m=>H-m/CH*H, px=m=>m/4.33*N; g.fillStyle='#f4f2ec'; g.fillRect(0,0,N,H); g.fillStyle='#e3e1da'; g.fillRect(0,0,px(.6),H); g.fillRect(N-px(.6),0,px(.6),H); g.fillStyle='#e8e6df'; g.fillRect(0,py(1.6),N,py(0)-py(1.6)); g.fillRect(0,py(CH),N,py(CH-1.6)-py(CH));
      g.fillStyle='#d9d7d0'; g.fillRect(px(1.25),py(13.6),px(1.83),py(7.4)-py(13.6)); g.fillStyle='#4b525a'; g.fillRect(px(1.45),py(13.3),px(1.43),py(7.7)-py(13.3)); g.fillStyle='#e0ded7'; g.fillRect(px(2.15),py(13.3),2,py(7.7)-py(13.3));
      g.fillStyle='#dcdad3'; g.beginPath(); g.moveTo(px(1.1),py(13.9)); g.lineTo(px(2.17),py(14.8)); g.lineTo(px(3.23),py(13.9)); g.fill(); g.fillStyle='#565d64'; g.fillRect(px(1.65),py(5.6),px(1),py(3.4)-py(5.6)); });
    const WM=new T.MeshStandardMaterial({map:WT,color:0xffffff,roughness:.75,side:T.DoubleSide});
    K.layer(0);
    // ---- 테라스 단(화강석) + 폭 60 m 계단 + 옆 옹벽
    merge([bx(0,0,-4,110,PY,108)],GRA);
    { const S=[]; const n=34, L=18; for(let i=0;i<n;i++) S.push(bx(0,0,50+L-(i+.5)*L/n,60,(i+1)*PY/n,L/n+.02)); merge(S,GRA2,false);
      merge([bx(-30.8,0,59,1.6,PY+1,18),bx(30.8,0,59,1.6,PY+1,18)],GRA); }
    // 테라스 위 바닥(옅은 판석)
    merge([bx(0,PY,-4,108,.04,106)],K.col(0xb9b4aa,{roughness:.9}),false);
    // ---- 십자 몸체: 벽 질감 + 처마 돌림띠 + 기단
    const CR=[[-HW,AL],[HW,AL],[HW,HW],[AL,HW],[AL,-HW],[HW,-HW],[HW,-AL],[-HW,-AL],[-HW,-HW],[-AL,-HW],[-AL,HW],[-HW,HW]];
    { const G=[]; for(let i=0;i<CR.length;i++) wq(CR[i],CR[(i+1)%CR.length],PY,CH,4.33,G); merge(G,WM);
      const cap=new T.Shape(); CR.forEach(([x,z],i)=>i?cap.lineTo(x,-z):cap.moveTo(x,-z)); const cg=new T.ShapeGeometry(cap); cg.rotateX(-Math.PI/2); cg.translate(0,PY+CH,0); merge([cg],WH2,false);
      const CB=[]; for(let i=0;i<CR.length;i++){ const a=CR[i], b=CR[(i+1)%CR.length]; const L=Math.hypot(b[0]-a[0],b[1]-a[1]); const mx=(a[0]+b[0])/2, mz=(a[1]+b[1])/2; const nx=(b[1]-a[1])/L, nz=-(b[0]-a[0])/L; const along=Math.abs(b[0]-a[0])>.1; CB.push(bx(mx+nx*.35,PY+CH-1.3,mz+nz*.35,along?L+1.4:.9,1.3,along?.9:L+1.4)); CB.push(bx(mx+nx*.25,PY,mz+nz*.25,along?L+1:.7,1.4,along?.7:L+1)); } merge(CB,WH2); }
    // ---- 팔 지붕(낮은 박공, 현관 앞까지) + 박공 벽
    { const PH=4.6, FR=AL+6.5; merge([gab(0,PY+CH,0,2*HW+1.2,2*FR,PH,0),gab(0,PY+CH,0,2*HW+1.2,2*FR,PH,1)],RF);
      const P=[]; for(const [ax,az,ry] of [[0,FR,0],[0,-FR,0],[FR,0,1],[-FR,0,1]]){ const g=gab(ax,PY+CH,az,2*HW+1.6,.8,PH+.3,ry); P.push(g); } merge(P,WH);
      // ---- 현관 넷: 계단 기단 + 코린트 기둥 6 + 엔타블러처
      const C=[], B=[], STT=[]; for(const [dx,dz] of [[0,1],[0,-1],[1,0],[-1,0]]){ const fx=(t,o)=>dz?t:dx*o, fz=(t,o)=>dz?dz*o:t;
        B.push(bx(fx(0,AL+3.4),PY,fz(0,AL+3.4),dz?24:6.8,1.2,dz?6.8:24)); // 기단
        B.push(bx(fx(0,AL+3.2),PY+CH-2.4,fz(0,AL+3.2),dz?24:6.4,2.4,dz?6.4:24)); // 엔타블러처
        for(let k=0;k<6;k++){ const t=-10+k*4; const c=new T.CylinderGeometry(.62,.72,CH-3.6,14); c.translate(fx(t,AL+5.3),PY+1.2+(CH-3.6)/2,fz(t,AL+5.3)); C.push(c); C.push(bx(fx(t,AL+5.3),PY+CH-3.6,fz(t,AL+5.3),1.7,1.2,1.7)); }
        // 사도상 셋(꼭대기·양 모서리)
        for(const [t,y] of [[0,PY+CH+PH+.3],[-HW,PY+CH+.2],[HW,PY+CH+.2]]) STT.push([fx(t,AL+6.2),y,fz(t,AL+6.2)]); }
      merge(C,WH); merge(B,WH2);
      const sg=new T.CylinderGeometry(.45,.55,2.8,8); sg.translate(0,1.4,0); const hd=new T.SphereGeometry(.42,8,6); hd.translate(0,3.1,0); const bs=new T.BoxGeometry(1.1,.6,1.1); bs.translate(0,.3,0);
      const sgm=new T.BufferGeometry(); { const a=[sg,hd,bs].map(g=>g.index?g.toNonIndexed():g); let n=0; a.forEach(g=>n+=g.attributes.position.count); const P2=new Float32Array(n*3), N2=new Float32Array(n*3); let o=0; a.forEach(g=>{ g.computeVertexNormals(); P2.set(g.attributes.position.array,o*3); N2.set(g.attributes.normal.array,o*3); o+=g.attributes.position.count; }); sgm.setAttribute('position',new T.BufferAttribute(P2,3)); sgm.setAttribute('normal',new T.BufferAttribute(N2,3)); }
      inst(sgm,ZN,STT.map(p=>[p[0],p[1],p[2]]));
      // 현관 문(남·서·동)
      merge([bx(0,PY+1.2,AL+.08,3.4,6.5,.2),bx(AL+.08,PY+1.2,0,.2,6.5,3.4),bx(-AL-.08,PY+1.2,0,.2,6.5,3.4)],DK,false); }
    // ---- 가운데: 네모 받침 → 기둥 두른 드럼 → 다락 → 녹색 큰 돔 → 랜턴 → 작은 돔 → 십자가
    { const Y0=PY+CH+4.6, DR=9, CR2=10.6, DH=10;
      merge([(()=>{ const g=new T.CylinderGeometry(11.6,11.6,1.6,32); g.translate(0,Y0-.4,0); return g; })(),(()=>{ const g=new T.CylinderGeometry(DR,DR,DH,32); g.translate(0,Y0+DH/2,0); return g; })(),(()=>{ const g=new T.CylinderGeometry(CR2+.8,CR2+.8,1.6,32); g.translate(0,Y0+DH+.8,0); return g; })(),(()=>{ const g=new T.CylinderGeometry(DR+.6,DR+.6,3,32); g.translate(0,Y0+DH+1.6+1.5,0); return g; })()],WH);
      // 드럼 창(어두운 띠 사이)
      { const dt=E.tex('hel_drum',256,(g,N)=>{ g.fillStyle='#f2f0ea'; g.fillRect(0,0,N,N); for(let i=0;i<3;i++){ g.fillStyle='#4b525a'; g.fillRect(i*N/3+N/9,N*.2,N/9,N*.6); } }); const g=new T.CylinderGeometry(DR+.03,DR+.03,DH*.9,32,1,true); g.translate(0,Y0+DH*.47,0); merge([g],tmat(mtex(dt,8,1),0xf2f0ea,{roughness:.75}),false); }
      const CC=[]; for(let k=0;k<24;k++){ const a=k/24*Math.PI*2; const c=new T.CylinderGeometry(.42,.48,DH,10); c.translate(Math.cos(a)*CR2,Y0+DH/2,Math.sin(a)*CR2); CC.push(c); } merge(CC,WH);
      const Y1=Y0+DH+4.6; const pr=[]; for(let i=0;i<=14;i++){ const a=i/14*Math.PI/2; pr.push([Math.max(.4,(DR+.3)*Math.cos(a)),Y1+DR*1.12*Math.sin(a)]); } latheM(0,0,0,pr,GRN,40);
      // 돔 리브(옅은 띠)
      { const RB=[]; for(let k=0;k<16;k++){ const a=k/16*Math.PI*2; let prev=null; for(const [r,y] of pr){ if(r<1.6) break; const p=[Math.cos(a)*(r+.05),y,Math.sin(a)*(r+.05)]; if(prev) RB.push(segG(prev,p,.22)); prev=p; } } merge(RB,K.col(0x7ba895,{roughness:.5,metalness:.2}),false); }
      const Y2=Y1+DR*1.12; merge([(()=>{ const g=new T.CylinderGeometry(2.1,2.1,4.2,16); g.translate(0,Y2+1.9,0); return g; })()],WH);
      { const LC=[]; for(let k=0;k<8;k++){ const a=k/8*Math.PI*2; const c=new T.CylinderGeometry(.18,.2,3.6,6); c.translate(Math.cos(a)*2.5,Y2+.2+1.8,Math.sin(a)*2.5); LC.push(c); } LC.push(bx(0,Y2+3.9,0,5.8,.6,5.8)); merge(LC,WH); }
      latheM(0,0,0,[[2.9,Y2+4.5],[2.6,Y2+5.6],[1.8,Y2+6.6],[.5,Y2+7.2],[.05,Y2+7.3]],GRN,20);
      merge([bx(0,Y2+7.2,0,.4,3,.4),bx(0,Y2+9.1,0,1.6,.35,.35)],GOLD); }
    // ---- 모서리 작은 돔 넷(로르만) — 기둥 두른 드럼 + 녹색 돔 + 작은 랜턴
    { const W2=[], C2=[]; const Y0=PY+CH, PTS=[[1,1],[1,-1],[-1,1],[-1,-1]].map(([a,b])=>[a*14.6,b*14.6]);
      for(const [x,z] of PTS){ const c=new T.CylinderGeometry(3.4,3.6,8.5,20); c.translate(x,Y0+4.25,z); W2.push(c); W2.push((()=>{ const g=new T.CylinderGeometry(4.2,4.2,.8,20); g.translate(x,Y0+8.9,z); return g; })()); for(let k=0;k<8;k++){ const a=k/8*Math.PI*2; const q=new T.CylinderGeometry(.22,.25,6.5,6); q.translate(x+Math.cos(a)*3.9,Y0+2+3.25,z+Math.sin(a)*3.9); C2.push(q); }
        latheM(x,0,z,[[3.7,Y0+9.3],[3.4,Y0+10.8],[2.6,Y0+12.2],[1.2,Y0+13.1],[.05,Y0+13.4]],GRN,24); W2.push((()=>{ const g=new T.CylinderGeometry(.6,.7,1.8,10); g.translate(x,Y0+14.1,z); return g; })()); }
      merge(W2,WH); merge(C2,WH); { const G2=[]; for(const [x,z] of PTS) G2.push(bx(x,PY+CH+15,z,.25,1.6,.25)); merge(G2,GOLD,false); } }
    // ---- 계단 양옆 작은 동(서: 종·시계탑 동, 동: 예배당) — 광장 높이
    { const PV=[]; for(const s of [-1,1]) PV.push(bx(s*40,0,60,14,10.5,14)); merge(PV,WH); merge([gab(-40,10.5,60,15,15,2.2,0),gab(40,10.5,60,15,15,2.2,0)],RF);
      merge([bx(-40,12.4,60,5.2,5,5.2)],WH); latheM(-40,0,60,[[3.1,17.4],[2.6,18.6],[1.2,19.5],[.05,19.8]],GRN,16);
      merge([bx(-40,13.6,62.65,2.2,2.2,.15)],K.col(0x2d3a4a,{roughness:.5}),false);
      const PW=E.tex('hel_pav',128,(g,N)=>{ g.fillStyle='#f3f1ea'; g.fillRect(0,0,N,N); g.fillStyle='#4b525a'; g.fillRect(N*.32,N*.2,N*.36,N*.5); g.fillStyle='#e2e0d9'; g.fillRect(0,N*.82,N,N*.06); });
      { const P=[]; for(const s of [-1,1]){ const g=new T.PlaneGeometry(14,10.5); g.translate(s*40,5.25,67.06); const uv=g.attributes.uv; for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*3,uv.getY(i)*2); P.push(g); } merge(P,tmat(mtex(PW,1,1),0xf3f1ea),false); } }
    // ---- 원로원 광장·둘레 건물·도시
    LIFE(()=>{
      const SQ=W.solid(0x9f9a91), SQ2=W.solid(0xaaa59b), UP=W.solid(0xb3aea4), AS=W.solid(0x6a6b6c);
      // 테라스 높이 땅(북쪽·옆) — 단 구멍 비우고
      W.lplane(UP,0,PY-.05,-400,1400,692); W.lplane(UP,-380,PY-.05,0,650,108); W.lplane(UP,380,PY-.05,0,650,108);
      W.lplane(SQ,0,-.02,48+600,1400,1200);
      { const pc=K.cur; K.cur=K.life; merge([bx(-131,0,50,202,PY,1.6),bx(131,0,50,202,PY,1.6)],K.col(0x8a867f,{roughness:.9}),false);
        // 광장 판석 줄(엥겔 광장 돌 무늬 느낌)
        const LN=[]; for(let z=74;z<170;z+=8) LN.push(bx(0,0,z,170,.03,.35)); merge(LN,SQ2,false);
        // 알렉산드르 2세 동상(받침 + 인물)
        merge([bx(0,0,118,8,4.5,8),bx(0,4.5,118,3.6,2.4,3.6)],K.col(0x8f8a82,{roughness:.8})); merge([bx(0,6.9,118,1.6,4.2,1.4)],K.col(0x3b3d3a,{roughness:.5,metalness:.4}));
        // 정부 청사(동) · 대학 본관(서) · 남쪽 줄(세데르홀름 집 등) — 엥겔 신고전
        const GV=K.col(0xe7dcc2,{roughness:.85}), UN=K.col(0xe9e1cc,{roughness:.85}), SB=K.col(0xd9c8a6,{roughness:.85});
        merge([bx(110,0,118,40,18,110)],GV); merge([bx(-110,0,118,40,18,110)],UN); merge([bx(-40,0,190,90,15,30),bx(60,0,190,90,14,30)],SB);
        const PT=[]; for(const s of [1,-1]){ PT.push(bx(s*89.6,0,118,1.2,15,24)); for(let k=0;k<6;k++){ const c=new T.CylinderGeometry(.6,.6,13,10); c.translate(s*88.4,6.5,108+k*4); PT.push(c); } } merge(PT,K.col(0xf3efe4,{roughness:.8}));
        merge([gab(110,18,118,41,111,3,0),gab(-110,18,118,41,111,3,0)],K.col(0x5d6a6e,{roughness:.7}));
        K.cur=pc; }
      W.ring({r0:200,r1:900,step:50,h:()=>18+E.r()*8,pal:['#e3d6bc','#d6c2a0','#c9b593','#ece4d3','#b9a585'],gp:.12,roof:['#5d6566',2,3],kind:'p',hy:(x,z)=>z<50?PY:0,keep:(x,z)=>!(z>40&&z<230&&Math.abs(x)<150)&&!(Math.abs(x)<130&&Math.abs(z)<120)});
      for(let i=0;i<30;i++){ const x=(E.r()-.5)*240, z=-60-E.r()*60; if(Math.abs(x)<56&&z>-60) continue; TREES.push([x,PY,z,10+E.r()*4,0,E.r(),1]); }
      flushTrees({cast:true});
    });
    W.own(); KEEP_PEOPLE();
  }},
 escorialmad:{dims:"1563 착공 · 1584 완공(도서관 1592) · 펠리페 2세 발주 · 후안 바우티스타 데 톨레도가 격자 평면을 잡고(1567 사망) 후안 데 에레라가 완성 · 약 207 × 161 m 직사각 격자 평면 · 안마당 열여섯 남짓(큰 안마당 11 + 작은 서비스 마당) · 네 모서리 사각 탑과 뾰족한 슬레이트 첨탑 · 가운데 바실리카(정사각 안의 그리스 십자, 큰 기둥 넷 위 드럼과 돔 — 랜턴 십자가까지 약 92 m) · 바실리카 정면 양옆 종탑 둘 · 시에라 데 과다라마의 회색 화강암 · 가파른 슬레이트 지붕 · 남쪽 정면 창 253개 · 1984 유네스코 세계유산",desc:"엘 에스코리알은 스페인 왕 펠리페 2세가 마드리드 북서쪽 과다라마 산자락에 지은 거대한 왕실 수도원이자 궁전이에요. 아버지 카를 5세의 무덤을 모시려고 시작해 수도원·성당·궁전·학교·도서관을 한데 묶었고, 1563년부터 21년 만인 1584년에 완성했어요. 후안 바우티스타 데 톨레도가 격자처럼 반듯한 평면을 짰고, 그가 죽은 뒤 후안 데 에레라가 장식을 거의 없앤 엄격한 고전 양식으로 마무리해서 '에레라 양식'이라는 이름까지 생겼어요. 가로 약 207 m, 세로 약 161 m의 회색 화강암 사각형 안에 크고 작은 안마당이 바둑판처럼 놓이고, 네 모서리에는 뾰족한 슬레이트 첨탑을 얹은 사각 탑이 서 있어요. 한가운데 '왕들의 안마당' 끝에는 두 종탑 사이로 바실리카 정면이 서고, 그 뒤로 높이 약 92 m의 큰 돔이 건물 전체를 내려다봐요.",feats:["약 207 × 161 m 회색 화강암 사각형 안 바둑판 같은 안마당들","네 모서리의 사각 탑과 뾰족한 슬레이트 첨탑","가운데 바실리카의 드럼과 큰 돔(랜턴 십자가까지 약 92 m)","'왕들의 안마당' 끝, 두 종탑 사이 바실리카 정면 — 유대 왕 조각상 여섯","장식을 덜어 낸 '에레라 양식' — 끝없이 반복되는 같은 크기 창과 가파른 슬레이트 지붕"],see:["서쪽 광장(론하)에서 본 긴 정면과 가운데 정문","남쪽 '수도사의 정원' 테라스에서 본 창 253개의 남쪽 정면","산 위 '펠리페 2세의 의자'에서 내려다본 건물 전체와 돔"],plan:{"w":220,"d":210,"walls":[[-103.5,-80.5,207,12],[-103.5,68.5,207,12],[-103.5,-80.5,12,161],[91.5,-80.5,12,161],[-27,-42,54,68],[-25,-110,50,30]],"circles":[[0,-8,10.5]],"notes":[[0,49,"왕들의 안마당"],[0,-8,"바실리카 · 돔"],[65,-45,"복음사가의 안마당"],[-65,20,"학교"],[65,20,"수도원"],[-65,-45,"궁전"],[0,-100,"왕의 거처"],[0,95,"서쪽 정문 · 론하"]]},sec:{"h":92,"d":161,"court":1},eye:{az:1.2,el:.08,dist:1.08,cy:22,cx:0,cz:0},thumb:{c:[0,-6],y:22,r:180,az:1.12,el:.32},build(K){
// 출처: studiomatrx.org 「El Escorial」(약 207 × 161 m 직사각 격자, 안마당 약 16, 1563–1584, 정사각 안 그리스 십자 바실리카·큰 기둥 넷·드럼 위 돔 랜턴 십자가까지 약 92 m, 바실리카 정면 양옆 종탑, 모서리 사각 탑 슬레이트 첨탑, 가파른 슬레이트 지붕, 과다라마 회색 화강암, 왕들의 안마당·유대 왕 조각 여섯, 도서관 약 54 m)
// 출처: Smarthistory 「El Escorial, Spain」(1563 착공·1584 완공, 도서관 1592, 톨레도의 격자 평면·1567 사망, 에레라 완성, 네 층, 큰 안마당 11 + 작은 서비스 마당 3, 모서리 큰 사각 탑, 서쪽 정면 → 왕들의 안마당, 성 라우렌시오 조각·왕실 문장) · Universitat de València 「Escorial」(알페드레테·베세릴 화강암, 두 물매 슬레이트 지붕, 남쪽 정면 창 253개, 가운데 = 현관·도서관·왕들의 안마당·성당·왕의 거처 / 왼쪽 = 학교·궁전 / 오른쪽 = 수도원, 바실리카 정면 양옆 돔 얹은 탑, 북·서쪽 L자 회랑) · Catholic Encyclopedia 「Escorial」(서쪽 정면 약 744 ft·높이 약 72 ft, 탑 약 200 ft, 복음사가 안마당 166 ft 정사각) · Structurae(1563–1584, 에레라·톨레도)
// 추정: 날개 깊이 12 m·처마 21 m, 모서리 탑 15 m 각·높이(몸 36 m + 첨탑, 꼭대기 약 56 m — Catholic Encyclopedia의 약 61 m와 차이), 안쪽 날개 위치(학교·궁전·수도원 마당 나눔), 왕들의 안마당 크기, 바실리카 몸 54 × 68 m·높이, 종탑 높이 약 72 m, 드럼 지름 21 m, 돔·랜턴 비율, 왕의 거처('손잡이') 50 × 30 m·높이, 정원 테라스·론하·카사스 데 오피시오스 위치, 산(아반토스) 위치·높이
// 좌표: +z = 서(정문·론하), -z = 동(왕의 거처), +x = 남(수도원·복음사가 안마당·수도사의 정원), -x = 북(학교·궁전·마을)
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
    const XW=103.5, ZW=80.5, D=12, H=21;
    const GR=E.tex('esc_win',128,(g,N)=>{ g.fillStyle='#a9a59c'; g.fillRect(0,0,N,N); for(let i=0;i<900;i++){ g.fillStyle=Math.random()<.5?'rgba(255,255,255,.07)':'rgba(30,30,30,.07)'; g.fillRect(Math.random()*N,Math.random()*N,2,2); } g.fillStyle='#bdb9b0'; g.fillRect(N*.34,N*.3,N*.32,N*.4); g.fillStyle='#34373b'; g.fillRect(N*.38,N*.34,N*.24,N*.32); g.fillStyle='#8f8b83'; g.fillRect(0,N*.94,N,N*.06); });
    const GM=tmat(mtex(GR,1,1),0xa9a59c,{roughness:.9});
    const GRA=K.col(0xa7a39a,{roughness:.9}), GRA2=K.col(0xb8b4ab,{roughness:.85}), SL=K.col(0x4b5058,{roughness:.6,metalness:.15}), SL2=K.col(0x3f444c,{roughness:.6,metalness:.2}), GOLD=K.col(0xc9a44a,{roughness:.35,metalness:.7}), DK=K.col(0x2c2e31,{roughness:.8});
    const gab=(x,y,z,w,d,h,alongX)=>{ const sh=new T.Shape(); sh.moveTo(-w/2,0); sh.lineTo(0,h); sh.lineTo(w/2,0); sh.lineTo(-w/2,0); const g=new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false}); g.translate(0,0,-d/2); if(alongX) g.rotateY(Math.PI/2); g.translate(x,y,z); return g; };
    // 날개 [x,z,w,d,h] → 창 질감 상자 + 처마 띠 + 슬레이트 박공
    const WINGS=[]; const wing=(x,z,w,d,h)=>WINGS.push([x,z,w,d,h||H]);
    // 바깥 고리
    wing(0,ZW-D/2,2*XW,D); wing(0,-ZW+D/2,2*XW,D); wing(XW-D/2,0,D,2*ZW-2*D); wing(-XW+D/2,0,D,2*ZW-2*D);
    // 가운데 띠 경계(왕들의 안마당·바실리카 양옆) x = ±27
    wing(27+4,24,8,2*ZW-2*D-48,H-2); wing(-27-4,24,8,2*ZW-2*D-48,H-2);
    // 북(학교·궁전) · 남(수도원) 안쪽 날개
    for(const s of [1,-1]){ wing(s*65,35,8,67,H-3); wing(s*67,-10,73,8,H-2); wing(s*67,36,73,8,H-3); }
    wing(-67,-45,73,8,H-4); wing(-65,-56,8,30,H-4);
    // 왕들의 안마당 앞 현관 날개 · 바실리카 뒤 궁전 날개
    wing(0,ZW-D-5,54,10,H+1); wing(0,-60,54,8,H-3); wing(-19,-56,8,30,H-3); wing(19,-56,8,30,H-3);
    // 왕의 거처('손잡이') — 동쪽으로 내민 낮은 동
    wing(0,-ZW-14,50,28,14);
    K.layer(0);
    merge(WINGS.map(w=>bx(w[0],0,w[1],w[2],w[4],w[3],0,3.5)),GM);
    merge(WINGS.map(w=>bx(w[0],w[4]-.8,w[1],w[2]+.8,.8,w[3]+.8)),GRA2);
    merge(WINGS.map(w=>w[2]>=w[3]?gab(w[0],w[4],w[1],w[3]+.8,w[2]+.2,Math.min(7,w[3]*.55),1):gab(w[0],w[4],w[1],w[2]+.8,w[3]+.2,Math.min(7,w[2]*.55),0)),SL);
    // 지붕 굴뚝·채광창 줄(슬레이트 위 작은 상자)
    { const DM=[]; for(let x=-XW+18;x<XW-12;x+=9){ DM.push(bx(x,H+1.2,ZW-D/2+3.3,1.4,1.6,1.2)); DM.push(bx(x,H+1.2,-ZW+D/2-3.3,1.4,1.6,1.2)); } merge(DM,SL2,false); }
    // ---- 모서리 탑 넷: 몸 36 m(창) + 처마 + 슬레이트 피라미드 + 바늘 첨탑 + 공·십자
    { const TW=15, TB=36, TP=[]; const TS=[], TN=[], TG=[];
      for(const sx of [1,-1]) for(const sz of [1,-1]){ const x=sx*(XW-TW/2+1.5), z=sz*(ZW-TW/2+1.5); TP.push(bx(x,0,z,TW,TB,TW,0,3.5)); TS.push(bx(x,TB-.9,z,TW+1,.9,TW+1));
        { const c=new T.ConeGeometry(TW*.72,12,4); c.rotateY(Math.PI/4); c.translate(x,TB+6,z); TN.push(c); }
        { const c=new T.ConeGeometry(.9,8,8); c.translate(x,TB+12+3,z); TN.push(c); }
        { const b=new T.SphereGeometry(.9,10,8); b.translate(x,TB+19.4,z); TG.push(b); TG.push(bx(x,TB+20.2,z,.22,1.8,.22)); } }
      merge(TP,GM); merge(TS,GRA2); merge(TN,SL); merge(TG,GOLD,false); }
    // ---- 서쪽 정문 정면(가운데 높은 현관: 도리스·이오니아 반기둥 두 층 + 박공 + 성 라우렌시오)
    { const FZ=ZW+.4; const P=[]; P.push(bx(0,0,FZ+.6,34,27,2)); P.push(gab(0,27,FZ+.6,34,2,6,0));
      for(const x of [-13,-7,7,13]){ const c=new T.CylinderGeometry(.75,.8,13,12); c.translate(x,6.5,FZ+1.9); P.push(c); const c2=new T.CylinderGeometry(.6,.65,10,12); c2.translate(x,13.6+5,FZ+1.9); P.push(c2); } P.push(bx(0,13,FZ+1.9,32,1.2,1.4)); P.push(bx(0,23.6,FZ+1.9,32,1.2,1.4));
      merge(P,GRA2); merge([bx(0,0,FZ+1.65,5,9,.3),bx(0,15.5,FZ+1.65,3,5,.3)],DK,false); merge([bx(0,24.8,FZ+1.8,2.6,2.6,.3)],GOLD,false);
      // 옆 정문 둘(학교·수도원 쪽)
      merge([bx(-60,0,FZ+.3,12,15,1),bx(60,0,FZ+.3,12,15,1),gab(-60,15,FZ+.3,12,1,2.5,0),gab(60,15,FZ+.3,12,1,2.5,0)],GRA2); merge([bx(-60,0,FZ+.85,3.6,6,.2),bx(60,0,FZ+.85,3.6,6,.2)],DK,false); }
    // ---- 왕들의 안마당 바닥 · 다른 안마당 바닥
    { const CY=[[0,49,46,37,0xb2aea5],[65,-45,63,57,0x7c8f5a],[-65,-27,63,27,0xb2aea5],[-65,-68,63,15,0xb2aea5]]; for(const [x,z,w,d,c] of CY) merge([bx(x,0,z,w,.05,d)],K.col(c,{roughness:.95}),false);
      const SC=[]; for(const s of [1,-1]) for(const [x,z] of [[46,52],[84,52],[46,13],[84,13]]) SC.push(bx(s*x,0,z,30,.05,30)); merge(SC,K.col(0xb6b2a9,{roughness:.95}),false);
      // 복음사가의 안마당: 회랑 아케이드 두 층(안쪽 벽) · 가운데 템플레테 · 네 연못 · 회양목 화단
      const cx=65, cz=-45; const AR=[]; for(const [x0,z0,w,d] of [[cx,cz+26,57,1],[cx,cz-26,57,1],[cx+26.5,cz,1,52],[cx-26.5,cz,1,52]]) AR.push(bx(x0,0,z0,w,H-3,d,0,3.5)); merge(AR,tmat(mtex(E.tex('esc_arc',128,(g,N)=>{ g.fillStyle='#b8b4ab'; g.fillRect(0,0,N,N); g.fillStyle='#3a3c3f'; for(const y of [.08,.55]){ g.beginPath(); g.moveTo(N*.2,N*(y+.4)); g.lineTo(N*.2,N*(y+.15)); g.arc(N*.5,N*(y+.15),N*.3,Math.PI,0); g.lineTo(N*.8,N*(y+.4)); g.fill(); } }),1,1),0xb8b4ab,{roughness:.85}));
      merge([bx(cx,0,cz,9,7,9)],GRA2); latheM(cx,0,cz,[[5.4,7],[4.8,8.6],[3.2,10],[.6,10.8],[.05,10.9]],SL,8);
      const BH=[]; for(const sx of [1,-1]) for(const sz of [1,-1]) BH.push(bx(cx+sx*13,0,cz+sz*13,15,.7,15)); merge(BH,K.col(0x4d6a3e,{roughness:.9}),false);
      for(const sx of [1,-1]) for(const sz of [1,-1]) merge([bx(cx+sx*6,0,cz+sz*6,3,.4,3)],K.col(0x5b8a96,{roughness:.2}),false); }
    // ---- 바실리카: 정사각 몸 + 그리스 십자 지붕 + 정면(박공·왕 조각 여섯) + 종탑 둘(돔 얹음) + 드럼·돔·랜턴
    { const BZ0=-42, BZ1=26, BW=27, BH=30; merge([bx(0,0,(BZ0+BZ1)/2,2*BW,BH,BZ1-BZ0,0,3.5)],GM);
      merge([gab(0,BH,(BZ0+BZ1)/2-4,22,BZ1-BZ0-4,7,0),gab(0,BH,-8,22,2*BW+.4,7,1)],SL);
      merge([bx(-BW+6,BH,BZ1-6,12,.6,12),bx(BW-6,BH,BZ1-6,12,.6,12),bx(-BW+6,BH,BZ0+6,12,.6,12),bx(BW-6,BH,BZ0+6,12,.6,12)],GRA2,false);
      // 정면(왕들의 안마당 쪽, z = BZ1)
      const F=[]; F.push(bx(0,0,BZ1+.8,30,34,1.6)); F.push(gab(0,34,BZ1+.8,30,1.6,6,0)); for(const x of [-10,-4,4,10]){ const c=new T.CylinderGeometry(.9,.95,18,12); c.translate(x,9,BZ1+2.2); F.push(c); } F.push(bx(0,18,BZ1+2.1,28,1.4,1.4)); merge(F,GRA2);
      { const KG=[]; for(let k=0;k<6;k++) KG.push(bx(-12.5+k*5,19.4,BZ1+2,1.4,3.2,1)); merge(KG,K.col(0xcfc9bd,{roughness:.7})); }
      merge([bx(0,0,BZ1+1.7,4.4,9,.3),bx(-8,0,BZ1+1.7,3,7,.3),bx(8,0,BZ1+1.7,3,7,.3)],DK,false);
      // 종탑 둘 — 몸 + 종실 + 작은 돔 + 랜턴 + 바늘
      for(const s of [1,-1]){ const x=s*20.5, z=BZ1-4; merge([bx(x,0,z,11,48,11,0,3.5)],GM); merge([bx(x,47.2,z,12,1,12)],GRA2); merge([bx(x,48.2,z,9.6,7,9.6,0,3.5)],tmat(mtex(E.tex('esc_bel',128,(g,N)=>{ g.fillStyle='#b8b4ab'; g.fillRect(0,0,N,N); g.fillStyle='#2e3033'; g.beginPath(); g.moveTo(N*.25,N); g.lineTo(N*.25,N*.42); g.arc(N*.5,N*.42,N*.25,Math.PI,0); g.lineTo(N*.75,N); g.fill(); }),1,1),0xb8b4ab,{roughness:.85})); const BC=[]; for(const sx of [1,-1]) for(const sz of [1,-1]) BC.push(bx(x+sx*4.3,48.2,z+sz*4.3,1.4,7,1.4)); BC.push(bx(x,55.2,z,11,1,11)); merge(BC,GRA2);
        latheM(x,0,z,[[5,56.2],[4.6,58.6],[3.4,60.6],[1.4,61.8],[.05,62]],SL,16); merge([(()=>{ const g=new T.CylinderGeometry(1.1,1.2,3,8); g.translate(x,63.4,z); return g; })()],GRA2); merge([(()=>{ const c=new T.ConeGeometry(.9,6,8); c.translate(x,68,z); return c; })()],SL); merge([(()=>{ const b=new T.SphereGeometry(.6,8,6); b.translate(x,71.4,z); return b; })()],GOLD,false); }
      // 크로싱: 네모 받침 → 원통 드럼(창·벽기둥) → 돔(회색 돌) → 랜턴 → 바늘 → 공·십자(약 92 m)
      const DR=10.5, DY0=BH+4, DY1=DY0+19; merge([bx(0,BH,-8,24,4.5,24,0,3.5)],GM);
      { const dt=E.tex('esc_drum',256,(g,N)=>{ g.fillStyle='#aaa69d'; g.fillRect(0,0,N,N); for(let i=0;i<4;i++){ const x=i*N/4; g.fillStyle='#bcb8af'; g.fillRect(x,0,N/18,N); g.fillStyle='#2f3236'; g.beginPath(); g.moveTo(x+N*.09,N*.8); g.lineTo(x+N*.09,N*.4); g.arc(x+N*.14,N*.4,N*.05,Math.PI,0); g.lineTo(x+N*.19,N*.8); g.fill(); } g.fillStyle='#bcb8af'; g.fillRect(0,0,N,N*.08); });
        const g=new T.CylinderGeometry(DR,DR,DY1-DY0,32); g.translate(0,(DY0+DY1)/2,0); g.translate(0,0,-8); merge([g],tmat(mtex(dt,4,1),0xaaa69d,{roughness:.85})); }
      merge([(()=>{ const g=new T.CylinderGeometry(DR+.7,DR+.7,1.2,32); g.translate(0,DY1,-8); return g; })()],GRA2);
      { const pr=[]; for(let i=0;i<=14;i++){ const a=i/14*Math.PI/2; pr.push([Math.max(.4,(DR+.2)*Math.cos(a)),DY1+.6+DR*1.05*Math.sin(a)]); } latheM(0,0,-8,pr,K.col(0x9a968e,{roughness:.8}),36);
        const RB=[]; for(let k=0;k<12;k++){ const a=k/12*Math.PI*2; let prev=null; for(const [r,y] of pr){ if(r<1.8) break; const p=[Math.cos(a)*(r+.06),y,-8+Math.sin(a)*(r+.06)]; if(prev) RB.push(segG(prev,p,.35)); prev=p; } } merge(RB,GRA2,false); }
      const LY=DY1+.6+DR*1.05; merge([(()=>{ const g=new T.CylinderGeometry(2.6,2.8,9,12); g.translate(0,LY+4,-8); return g; })()],GRA2);
      latheM(0,0,-8,[[3.2,LY+8.5],[2.9,LY+9.8],[1.8,LY+11],[.4,LY+11.6],[.05,LY+11.7]],SL,16);
      merge([(()=>{ const c=new T.ConeGeometry(.8,10,8); c.translate(0,LY+16.4,-8); return c; })()],SL);
      merge([(()=>{ const b=new T.SphereGeometry(1,10,8); b.translate(0,LY+22.2,-8); return b; })(),bx(0,LY+23,-8,.3,2.6,.3),bx(0,LY+24.6,-8,1.4,.3,.3)],GOLD,false); }
    // ---- 론하(서·북 포장 광장) · 수도사의 정원(남 테라스) · 산·마을
    LIFE(()=>{
      const PV=W.solid(0xbab5aa), PV2=W.solid(0xa9a499), DRY=W.solid(0x9c9a78);
      // 지형(먼 산: 아반토스 쪽 서북서, 구멍 = 건물 주변 평지)
      const hf=(x,z)=>{ const r=Math.hypot(x+60,z-120); const far=E.ss((r-520)/500); return E.peaks(x,z,[[-650,820,720,620,520,1.25],[250,980,620,480,380,1.3],[-1100,150,600,700,420,1.3],[900,600,500,420,260,1.4]])*far+far*E.fbm(x*.004,z*.004,3)*60; };
      const TR=E.terrain(-2200,2200,-2200,2200,110,110,hf,(x,z,h,ny)=>E.mcol(x,z,h,ny,{low:20,lowc:[.56,.57,.43],rock:.4,rockH:320,cliff:.3}),[-230,240,-260,260]);
      W.lplane(DRY,5,-.02,0,470,520);
      { const pc=K.cur; K.cur=K.life;
        merge([bx(-20,0,ZW+32,250,.04,60),bx(-XW-32,0,10,60,.04,190)],K.col(0xbcb7ac,{roughness:.95}),false);
        merge([bx(-20,0,ZW+62,250,1.2,.8),bx(-XW-62,0,10,.8,1.2,190)],GRA2,false);
        // 카사스 데 오피시오스(북쪽 론하 건너 긴 회색 동 둘)
        merge([bx(-XW-78,0,40,22,13,70,0,3.5),bx(-XW-78,0,-50,22,13,80,0,3.5)],GM); merge([gab(-XW-78,13,40,22.6,70.2,5.5,0),gab(-XW-78,13,-50,22.6,80.2,5.5,0)],SL);
        // 수도사의 정원: 남쪽 테라스 회양목 화단 + 연못 + 옹벽
        const GT=E.tex('esc_gdn',256,(g,N)=>{ g.fillStyle='#c4bdae'; g.fillRect(0,0,N,N); g.fillStyle='#4f6a43'; for(let i=0;i<4;i++) for(let j=0;j<4;j++){ const x=i*N/4+6, y=j*N/4+6, w=N/4-12; g.fillRect(x,y,w,w); g.fillStyle='#c4bdae'; g.beginPath(); g.arc(x+w/2,y+w/2,w*.18,0,7); g.fill(); g.fillStyle='#4f6a43'; } });
        { const g=new T.PlaneGeometry(56,180); g.rotateX(-Math.PI/2); g.translate(XW+30,.04,-5); const uv=g.attributes.uv; for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*4,uv.getY(i)*12.8); merge([g],tmat(mtex(GT,1,1),0xb9b1a0,{roughness:.95,side:T.DoubleSide}),false); }
        merge([bx(XW+59,0,-5,1.2,1.3,182)],GRA2,false); merge([bx(XW+30,.05,-110,30,.06,18)],K.col(0x5b8a96,{roughness:.2}),false);
        K.cur=pc; }
      // 마을 산로렌소(북·북서)
      W.ring({r0:220,r1:720,step:44,h:()=>10+E.r()*7,pal:['#d8cdb7','#c9bba1','#e2d8c4','#bfae92'],gp:0,roof:['#8f5844',3,3],kind:'p',hy:(x,z)=>TR.h(x,z),keep:(x,z)=>x<-200&&z>-300&&z<500});
      // 숲(산 비탈) — 소나무·참나무
      const L=E.scatter(-1500,1200,-900,1600,24,TR.h,(x,z,h)=>h>18&&h<420&&!(x<-200&&Math.hypot(x+100,z-100)<720),(x,z,h)=>9+E.r()*4,(x,z,h)=>h>150?2:1);
      E.forest(L,{cast:false});
      for(let i=0;i<40;i++){ const x=XW+80+E.r()*120, z=-200+E.r()*360; TREES.push([x,TR.h(x,z),z,9+E.r()*4,0,E.r(),1]); }
      flushTrees({cast:true});
    });
    W.own(); KEEP_PEOPLE();
  }},
};
