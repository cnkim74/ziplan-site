# G6 — 세계 정교 모형 6차 브리프 (ZIPLAN 아틀라스)

너는 ZIPLAN(건축 학습 사이트)의 '정교 모형'(BSIG) 몇 채를 새로 짓는 담당이다. 결과물은 **패치 파일 하나**와 **보고서 하나**. crit.html은 절대 직접 고치지 말 것(병합은 내가 한다). git 커밋·푸시도 하지 말 것.

## 1. 무엇을 만드나
저장소: `/home/claude/ziplan-site/crit.html` (18MB 한 파일 — grep·sed -n으로 필요한 부분만 읽어라. 통째로 Read 금지)
- `const BSIG={` (10551행 근처) 안의 항목 하나 = 건물 하나: `id:{dims:"…",desc:"…",feats:[…],see:[…],plan:{…},sec:{…},eye:{az,el,dist,cy},thumb?:{c:[x,z],y,r,az?,el?},build(K){ … }},`
- **참고할 기존 항목**(형식·헬퍼·품질 기준 — 반드시 하나 이상 통째로 읽고 시작): 고딕·중세 석조 → `milanduomo:`·`saintechapelle:`·`chartres:`·`stephansdom:` / 이슬람·아치 → `alhambra:`·`selimiye:`·`lotfollah:` / 근현대 → `lloyds:`·`johnsonwax:`·`leverhouse:`·`hallgrim:`·`stockholmcityhall:`(G5 최신, 환경 블록 E·W 헬퍼·`E.own()`·tidy 관례) / 곡면·격자 → `kuwaittowers:`·`grandearche:`. `grep -n "^ lloyds:{" crit.html` 식으로 시작 줄을 찾고 다음 항목 시작 줄 전까지 읽어라.
- 헬퍼 블록(E·C7·hall7·roofHF·inst·merge·tbox 등)은 **각 build 안에 복사본으로** 넣는 것이 기존 관례(건물 파일이 따로 지연 로드되므로). 필요 없는 부분은 빼도 된다.
- K 키트(`function bsigKit`, 91314행): K.T(three r128), K.M(공용 재질: glass, water, trunk, leaf2, giwa, people …), K.col(hex,opts) 재질, K.layer(i) 층 그룹, K.b 상자(x,y,z,w,h,d,mat,ry) — y는 바닥, K.c 원기둥, K.ex 압출(평면 점 [x,z] 목록), K.surf(fn(u,v)→[x,y,z,u,v]), K.roof/roofGable/roofPyr/pyr/pedim/dome/shell/blob, K.water, K.tree, K.bldg(건물 그룹), K.life(배경 그룹 — 주변 지형·숲·도시는 여기에), K.cur.
- 좌표: m 단위, +y 위, **정면(주 입구)이 +z 쪽**(eye 기본 시점이 +z에서 봄). 지면 y=0. 건물 본체는 K.layer(0..n), 주변 맥락은 K.life.
- 마지막에 기존 관례대로 `E.own()`(뷰어 기본 바닥 숨김)과 `tidy7(1)`(또는 기존 항목의 tidy)을 **환경 블록 뒤에** 부른다(tidy 뒤에 life에 더한 것은 숨겨짐).
- 성능: 메시 450개 미만, build 150ms 안쪽(소프트웨어 GL에서 썸네일 5~8초는 정상), 숲·창 등 반복은 InstancedMesh/병합.
- 텍스트(dims·desc·feats·see)는 **쉬운 한국어 존댓말**(기존 항목 말투), desc 4~6문장, feats 5개, see 3개. 실제 사실만. 확인 못 한 치수는 dims에 쓰지 말고 build 주석 `// 추정:`에. 출처는 build 첫 줄들 `// 출처: …`(문서명·기관). 학생 작품·영화 스틸·개인 이메일 금지.
- plan: `{w,d,walls:[[x,z,w,d]…],notes:[[x,z,"글"]…]}`(필요하면 free/circles/lines), sec: `{h,d, hanok:1 | steps:n | lift:n | pilotis:n | dome:1 | court:1}` — 기존 항목처럼 개략.
- eye 힌트로 정면에서 사람 눈높이 쪽이 잘 보이게. 넓게 퍼진 모형은 thumb 힌트(`thumb:{c:[x,z],y,r}`)로 썸네일이 건물에 맞게.

## 2. 사실 조사
WebSearch/WebFetch(또는 web-fetch 에이전트)로 실제 자료를 찾아 치수·층수·재료·배치·주변을 확인(위키백과 영문·현지어, 브리태니커, 유네스코 세계유산 센터, 건축가·기관 공식 자료, ArchDaily·Great Buildings, 학술 자료 등). 위키미디어가 막히면 다른 출처로. 자료가 엇갈리면 둘 다 주석에 적고 보수적으로. 연도·설계자 같은 사실은 crit.html의 `const BLD=[` 항목(이미 있는 건물 정보)과 비교해 다르면 보고서에 적어라(BLD는 내가 고친다).

## 3. 파일
- 작업 폴더: `/home/claude/work/g6/<팀>/` — 건물마다 `src/<id>.js`(내용은 `id:{…},` 한 항목 텍스트), 그리고 합친 패치 `/home/claude/work/g6/<팀>.js` = 
  ```
  const BSIG_PATCH={
  <src들을 이어 붙인 것>
  };
  ```
  (작은 node 스크립트로 이어 붙여라. `node -e "new Function(require('fs').readFileSync('<팀>.js','utf8')+';return BSIG_PATCH')()"`로 문법 확인.)
- 보고서 `/home/claude/work/g6/<팀>_report.md`: 건물별 — 출처 목록, 추정한 것, 자평(상/중상/중/중하), BLD 정보와 다른 점, 남은 한계.

## 4. 렌더로 직접 확인 (필수)
서버는 이미 떠 있다(포트 8861, 저장소 루트). 렌더는 반드시 래퍼로(브라우저 동시 2개 제한 — 기다릴 수 있음):
```
/home/claude/work/render.sh /home/claude/work/g6/<팀>.js <id1,id2> thumb,eye,aerial,jiteye,jitaerial /home/claude/work/g6/<팀>/out/r1-
```
- 출력: `<prefix><id>-thumb.jpg`(아틀라스 썸네일과 같은 렌더), `-eye.png`, `-aerial.png`(뷰어 화면), `jit*` = 깜빡임 검사(카메라를 아주 조금 돌렸을 때 바뀐 화소 수; 기존 좋은 모형은 수십~수백. 수천이면 겹친 면(같은 높이 판 두 장 등)이 있으니 1~2 cm 띄우거나 지워라), 콘솔에 err 목록(페이지 오류가 있으면 고쳐야 함).
- 결과 PNG를 Read로 **직접 보고** 형태·비율·색·정면 방향·썸네일 구도를 고쳐라. 최소 2회 반복. 한 번에 2~4채씩 렌더(한 채 약 20~40초).
- 절대 `pkill -f` 쓰지 말 것. 서버를 끄거나 새로 띄우지 말 것.

## 5. 품질 기준
- 그 건물임을 알아볼 수 있는 특징(실루엣·칸 수·지붕 형식·재료 색·창 리듬·대표 요소)을 정확히. 주변(산·물·도시 블록·마당·담)은 기존 항목 수준으로 간단히, 건물보다 튀지 않게.
- 끝나면 보고서와 패치 경로를 한 문단으로 알려 줘라(최종 메시지). 자평이 '중' 이하인 것은 이유를 적어라.

## 6. K6 추가 메모
- 직전 회차(K5) 보고서 `/home/claude/ziplan-site/tools/sig/k5/{A,B,C}_report.md`에 키트 사본·숲 성능 요령(숲 반지름 0.8~1.1 km, 간격 9~10 m)이 있다. 먼저 읽어라.
- 이번 건물들은 BLD에 이미 항목이 있다: `grep -n '\["<id>"' crit.html` 로 이름·설계자·연도·한 줄 설명을 확인.
- 시간 예산: 팀당 약 2~3시간. 7채를 모두 '중상' 이상으로 만드는 게 목표지만, 시간이 모자라면 완성한 것만 패치에 넣고 보고서에 남은 것을 적어라(어설픈 모형을 넣지 말 것).
- 컨테이너 메모리 7GB — 렌더는 반드시 render.sh로만.

## 6. 이번 차례(G6) 공통 메모
- 렌더 래퍼: `bash /home/claude/ziplan-site/tools/sig/render.sh <patch> <ids> <views> <out-prefix>` (서버 8861 이미 떠 있음, 브라우저 동시 2개 — 다른 팀과 줄을 선다).
- 시간 제한: 전체 약 2시간 안에 끝낼 것. 4채 모두 완성 못 하면 완성한 것만 패치에 넣고 보고서에 남은 것을 적어라(반쯤 된 항목은 넣지 말 것).
- 정면 +z, 건물 하나가 화면 중심. 주변 맥락(광장·도시 블록·숲·물)은 K.life에, 건물보다 튀지 않게.
- 숫자로 시작하는 id는 없음. id는 아래 지정한 것 그대로(이미 BLD에 있는 id).

## 7. G6(2/2) — Q23 (2026-11-25) 메모
- 작업 폴더는 `/home/claude/work/g6b/<팀>/`, 패치 `/home/claude/work/g6b/<팀>.js`, 보고서 `/home/claude/work/g6b/<팀>_report.md` (위 3절의 g6 경로를 g6b로 바꿔 읽을 것).
- 팀 A(유럽·중동 역사): durhamcath 더럼 대성당 · topkapi 톱카프 궁전 · umayyad 우마이야 모스크 · hephaestus 헤파이스토스 신전
- 팀 B(현대 아이콘): barbican 바비컨 센터 · louisvuitton 루이비통 재단 · kunsthaus 쿤스트하우스 그라츠 · metropol 메트로폴 파라솔
- 팀 C(일본·이스탄불): ryoanji 료안지 · sanjusangendo 산주산겐도 · galata 갈라타 탑
- Q21 팀 보고서 `tools/sig/g6/{A,B,C}_report.md`에 공용 블록(common.js)·W/E 헬퍼·시점 요령이 있다. 참고 항목으로 Q21의 `amienscath:`·`kingscollegecam:`·`crownhall:`·`biosphere:`·`mezquita:`도 쓸 수 있다.

## 8. G7 — Q26 (2026-11-28) 메모
- 작업 폴더 `/home/claude/work/g7/<팀>/`, 패치 `/home/claude/work/g7/<팀>.js`, 보고서 `/home/claude/work/g7/<팀>_report.md` (3절 g6 경로를 g7로).
- 팀 A(유럽 근대 초기): secession 빈 분리파 회관 · looshaus 로스 하우스 · einsteinturm 아인슈타인 탑 · casafascio 카사 델 파쇼
- 팀 B(고층·미국): pirelli 피렐리 타워 · velasca 토레 벨라스카 · lakeshore 레이크 쇼어 드라이브 860-880(쌍둥이 동) · rothko 로스코 예배당
- 팀 C(역사 목조·석조): borgund 보르군 스타브 교회 · kairouan 카이로우안 대모스크 · yakushiji 야쿠시지(동탑·서탑·금당) · toshodaiji 도쇼다이지(금당 중심)
- 참고 항목: Q21·Q23·Q24의 최신 항목(`amienscath`·`crownhall`·`galata`·`sanjusangendo`·`umayyad`·`barbican` 등)과 보고서 `tools/sig/g6/`·`tools/sig/g6b/`·`tools/sig/k7/`.
- 시간 예산 약 2시간. 렌더 서버 8861은 이미 떠 있음(PID 파일 /home/claude/work/srv.pid — 건드리지 말 것).

## 9. G8 — Q29 (2026-12-03) 메모
- 작업 폴더 `/home/claude/work/g8/<팀>/`, 패치 `/home/claude/work/g8/<팀>.js`, 보고서 `/home/claude/work/g8/<팀>_report.md` (3절 g6 경로를 g8로).
- 렌더: `/home/claude/work/render.sh /home/claude/work/g8/<팀>.js <ids> thumb,eye,aerial,jiteye,jitaerial /home/claude/work/g8/<팀>/out/r1-` (prefix는 절대 경로). 서버 8861(PID 파일 /home/claude/work/srv.pid)은 건드리지 말 것.
- 팀 A(고대·비잔틴·신고전): epidaurus 에피다우로스 극장 · erechtheion 에렉테이온 · sanvitaleravenna 산비탈레 성당 · altesmuseum 알테스 무제움
- 팀 B(18~20세기 초): royalcrescentbath 로열 크레센트 · stegenevieve 생트주느비에브 도서관 · moletorino 몰레 안토넬리아나 · fagusalfeld 파구스 공장
- 팀 C(현대): markthal 마르크탈 · kkl 루체른 문화컨벤션센터 · eden 이든 프로젝트 · trellicklon 트렐릭 타워
- 참고 항목: Q26·Q27 최신(`secession`·`looshaus`·`lakeshore`·`kairouan`·`yakushiji`·`lgartscenter`·`f1963`)과 보고서 `tools/sig/g7/`·`tools/sig/k8/`(공용 블록 common.js 요령·TDZ 주의).
- 주의: `for(const [x,z,w,d] of [[…d…]])`처럼 반복 변수와 같은 이름을 배열 식에 쓰면 TDZ — pgBuild가 경고로 삼켜 뒤 코드만 빠진다. 각 항목은 줄 머리 공백 1칸(` id:{dims`).
- 시간 예산 약 2시간. 완성한 것만 패치에.

## 10. G9 — Q32 (2026-12-06) 메모
- 작업 폴더 `/home/claude/work/g9/<팀>/`, 패치 `/home/claude/work/g9/<팀>.js`, 보고서 `/home/claude/work/g9/<팀>_report.md` (3절 g6 경로를 g9로).
- 렌더: `/home/claude/work/render.sh /home/claude/work/g9/<팀>.js <ids> thumb,eye,aerial,jiteye,jitaerial /home/claude/work/g9/<팀>/out/r1-` (prefix는 절대 경로). 서버 8861(PID 파일 /home/claude/work/srv.pid)은 건드리지 말 것.
- 팀 A(르네상스·바로크·고딕): innocentifi 오스페달레 델리 인노첸티 · santivo 산티보 알라 사피엔차 · reims 랭스 대성당 · karlskirchevie 카를 성당(빈)
- 팀 B(근대·미국): aegturbine AEG 터빈 공장 · guarantybuf 개런티 빌딩 · beinecke 바이네키 희귀본 도서관 · bostoncityhall 보스턴 시청
- 팀 C(현대 고층·구조): hearsttower 허스트 타워 · cocoon 모드 가쿠엔 코쿤 타워 · shukhovtower 슈호프 타워 · rochetower 로슈 타워(바젤, Bau 1)
- 참고 항목: Q29·Q30 최신(`epidaurus`·`altesmuseum`·`royalcrescentbath`·`fagusalfeld`·`moletorino`·`trellicklon`·`markthal`·`oiltank`)과 보고서 `tools/sig/g8/`·`tools/sig/k9/`, 이전 `tools/sig/g7/`.
- 주의: TDZ(같은 이름 반복 변수), 줄 머리 공백 1칸(` id:{dims`), 원점 기본 나무(렌더러가 원점에 한 그루 넣음 — 원점이 마당이면 build 첫머리에서 숨김).
- 시간 예산 약 2시간. 완성한 것만 패치에.

## 11. G10 — Q35 (2026-12-09) 메모
- 작업 폴더 `/home/claude/work/g10/<팀>/`, 패치 `/home/claude/work/g10/<팀>.js`, 보고서 `/home/claude/work/g10/<팀>_report.md` (3절 g6 경로를 g10으로).
- 렌더: `/home/claude/work/render.sh /home/claude/work/g10/<팀>.js <ids> thumb,eye,aerial,jiteye,jitaerial /home/claude/work/g10/<팀>/out/r1-` (prefix는 절대 경로). 서버 8861(PID 파일 /home/claude/work/srv.pid)은 건드리지 말 것.
- 팀 A(유럽 중세·고전): aachencath 아헨 대성당(팔각 궁정 예배당+고딕 성가대석·서쪽 탑) · speyercath 슈파이어 대성당(로마네스크 탑 4·돔 2) · banquetinglon 뱅퀴팅 하우스(화이트홀) · rijksams 레이크스 미술관(카위퍼스, 가운데 통로)
- 팀 B(근현대): coventrycath 코번트리 대성당(옛 성당 폐허 + 새 성당·톱니 측벽·첨탑) · oodi 오디 헬싱키 중앙도서관(나무 물결·3층 유리 '책 천국') · copenhill 코펜힐(경사 옥상 스키장·굴뚝) · whitney 휘트니 미술관(하이라인 옆 계단식 테라스)
- 팀 C(아시아 목조·석조): foguang 불광사 동대전(당 857, 7칸 사아정) · hikone 히코네성 천수(3층·박공 장식) · anji 안제교(오픈 스팬드럴 석조 아치 37 m) · ananda 아난다 사원(바간, 십자형 평면·시카라)
- 참고 항목: Q32·Q33 최신(`reims`·`karlskirchevie`·`beinecke`·`bostoncityhall`·`hearsttower`·`jikjisa`·`yeongdobr`·`daegustadium`)과 보고서 `tools/sig/g9/`·`tools/sig/k10/`, 이전 `tools/sig/g8/`·`tools/sig/g7/`.
- 주의: TDZ(같은 이름 반복 변수), 줄 머리 공백 1칸(` id:{dims`), 원점 기본 나무(렌더러가 원점에 한 그루 넣음 — 원점이 마당이면 build 첫머리에서 숨김), 헬퍼 사본 첫 줄(`const T=K.T; …`) 빠뜨리면 빈 화면.
- 시간 예산 약 2시간. 완성한 것만 패치에.

## 12. G11 — Q38 (2026-12-12) 메모
- 작업 폴더 `/home/claude/work/g11/<팀>/`, 패치 `/home/claude/work/g11/<팀>.js`, 보고서 `/home/claude/work/g11/<팀>_report.md` (3절 g6 경로를 g11로).
- 렌더: `/home/claude/work/render.sh /home/claude/work/g11/<팀>.js <ids> thumb,eye,aerial,jiteye,jitaerial /home/claude/work/g11/<팀>/out/r1-` (prefix는 절대 경로). 서버 8861(PID 파일 /home/claude/work/srv.pid)은 건드리지 말 것.
- 팀 A(유럽 중세·근세): stvituspraha 성 비투스 대성당(프라하성) · charlesbridge 카를교(블타바강, 교탑 2) · sanminiatofi 산미니아토 알 몬테(피렌체, 흰·녹색 대리석 정면) · jeronimos 제로니무스 수도원(리스본, 마누엘 양식 긴 남쪽 정면)
- 팀 B(근현대 거장): stockholmlib 스톡홀름 시립도서관(아스플룬드, 원통 열람실) · torontocityhall 토론토 시청(레벨, 곡면 두 탑 + 원반 의회장) · mitchapel MIT 채플(사리넨, 벽돌 원통·해자) · palazzettoroma 팔라체토 델로 스포르트(네르비, 리브 돔·Y자 버팀대)
- 팀 C(아시아): jantar 잔타르 만타르(자이푸르, 삼라트 얀트라 등 천문 기구) · nyatapola 냐타폴라 사원(박타푸르, 5층 지붕·5단 기단) · coveredbridge 내원교(호이안, 지붕 있는 다리) · matsue 마쓰에성 천수(검은 판벽·망루형)
- 참고 항목: Q35·Q36 최신(`aachencath`·`speyercath`·`banquetinglon`·`coventrycath`·`oodi`·`whitney`·`foguang`·`hikone`·`anji`·`ananda`·`gwangan`·`incheonbridge`)과 보고서 `tools/sig/g10/`·`tools/sig/k11/`, 이전 `tools/sig/g9/`.
- 주의: TDZ(같은 이름 반복 변수), 줄 머리 공백 1칸(` id:{dims`), 원점 기본 나무(렌더러가 원점에 한 그루 넣음 — 원점이 마당이면 build 첫머리에서 숨김), 헬퍼 사본 첫 줄(`const T=K.T; …`) 빠뜨리면 빈 화면.
- 시간 예산 약 2시간. 완성한 것만 패치에.

## 13. G12 — Q41 (2026-12-15) 메모
- 작업 폴더 `/home/claude/work/g12/<팀>/`, 패치 `/home/claude/work/g12/<팀>.js`, 보고서 `/home/claude/work/g12/<팀>_report.md` (3절 g6 경로를 g12로).
- 렌더: `/home/claude/work/render.sh /home/claude/work/g12/<팀>.js <ids> thumb,eye,aerial,jiteye,jitaerial /home/claude/work/g12/<팀>/out/r1-` (prefix는 절대 경로). 서버 8861(PID 파일 /home/claude/work/srv.pid)은 건드리지 말 것.
- 팀 A(유럽 근대): nng 신 국립미술관(베를린, 미스 — 8기둥 위 강철 격자 지붕 64.8 m 정사각·유리 홀·아래 기단 갤러리·조각 정원) · saynatsalo 세이나찰로 타운홀(알토 — 붉은 벽돌 ㄷ자+도서관 동, 들어 올린 잔디 마당, 높은 의회실 외쪽 지붕, 잔디 계단) · paimio 파이미오 요양원(알토 — 긴 흰 병동 바·발코니 테라스 층, 소나무 숲) · kolumba 콜룸바 미술관(줌터 — 성 콜룸바 교회 폐허 위 회색 벽돌, 구멍 벽돌 필터 벽, 성모 예배당)
- 팀 B(현대 아이콘): via57 비아 57 웨스트(BIG — 허드슨강 쪽 낮고 반대 모서리가 높은 '쿼트스크레이퍼', 안마당) · aqua 아쿠아 타워(지니 갱 — 82층, 층마다 다른 물결 발코니 판, 아래 포디엄 옥상 정원) · maxxi MAXXI(자하 하디드 — 겹쳐 흐르는 콘크리트 갤러리 띠, 천창 핀, 옛 병영 건물) · greatcourt 대영박물관 그레이트 코트(포스터 — 신고전 사각 중정 위 유리 격자 지붕, 가운데 원통 열람실, 남쪽 열주 정면)
- 팀 C(아시아): izumo 이즈모 대사(본전 1744 대사조 — 높은 기단·긴 계단·박공, 주변 배전·숲) · chandbaori 찬드 바오리(아바네리 — 13층 사각 계단 우물, 세 면 지그재그 계단, 북쪽 회랑 건물, 하르샤트 마타 사원) · taktsang 파로 탁상 사원(절벽 중턱 흰 벽·금빛 지붕 건물 무리, 절벽 높이·숲) · tokyostation 도쿄역 마루노우치 역사(1914 붉은 벽돌 335 m, 2012 복원 남·북 돔, 앞 광장·고층 빌딩)
- 참고 항목: Q38·Q39 최신(`stvituspraha`·`charlesbridge`·`stockholmlib`·`torontocityhall`·`jantar`·`nyatapola`·`matsue`·`gyeonggijeon`·`koreauniv`·`tradetower`)과 보고서 `tools/sig/g11/`·`tools/sig/k12/`, 이전 `tools/sig/g10/`.
- 주의: TDZ(같은 이름 반복 변수), 줄 머리 공백 1칸(` id:{dims`), 원점 기본 나무(렌더러가 원점에 한 그루 넣음 — 원점이 마당이면 build 첫머리에서 숨김), 헬퍼 사본 첫 줄(`const T=K.T; …`) 빠뜨리면 빈 화면, `for(const [x,z]…)` 안 변수 이름 충돌.
- 시간 예산 약 2시간. 완성한 것만 패치에.

## 14. G13 — Q44 (2026-12-18) 메모
- 작업 폴더 `/home/claude/work/g13/<팀>/`, 패치 `/home/claude/work/g13/<팀>.js`, 보고서 `/home/claude/work/g13/<팀>_report.md` (3절 g6 경로를 g13으로).
- 렌더: `/home/claude/work/render.sh /home/claude/work/g13/<팀>.js <ids> thumb,eye,aerial,jiteye,jitaerial /home/claude/work/g13/<팀>/out/r1-` (prefix는 절대 경로). 서버 8861(PID 파일 /home/claude/work/srv.pid)은 건드리지 말 것.
- 팀 A(유럽 고전·근세): galleriamilano 갈레리아 비토리오 에마누엘레 2세(밀라노, 십자 유리 아케이드·팔각 유리 돔·두오모 광장 개선문 입구) · sangiorgiomag 산조르조 마조레 성당(베네치아, 팔라디오 흰 신전 정면 두 겹·돔·종탑, 섬·석호) · helsinkicathedral 헬싱키 대성당(엥겔, 그리스 십자 흰 몸체·녹색 가운데 돔+작은 돔 4·원로원 광장 계단) · escorialmad 엘 에스코리알(격자 평면 거대 사각·모서리 탑 4·가운데 바실리카 돔·회색 화강암)
- 팀 B(유럽 현대 고층·주거): munchoslo 뭉크 미술관(오슬로, 위가 앞으로 꺾인 60 m 탑·타공 알루미늄 판) · derotterdam 데 로테르담(OMA, 세 탑이 엇갈려 쌓인 '수직 도시'·에라스뮈스 다리 옆) · 8house 8 하우스(BIG, 8자 블록·두 중정·한쪽 모서리 낮고 반대 높은 경사 지붕·자전거 경사로) · leadenhalllon 리든홀 빌딩(로저스, 경사 단면 '치즈 강판'·노란 코어 북쪽·메가 프레임)
- 팀 C(아메리카·중국): montrealolymp 몬트리올 올림픽 경기장(타이유베르, 기울어진 탑 165 m·조개 모양 경기장) · woolworthny 울워스 빌딩(길버트, 네오고딕 탑·피라미드 꼭대기·U자 저층부) · pricetower 프라이스 타워(라이트, 19층 나무 줄기 코어·구리 판·사분면 캔틸레버) · guangzhouopera 광저우 오페라 하우스(하디드, 주강 옆 두 개의 '자갈' — 큰 극장 동·작은 동, 삼각 패널 외피)
- 참고 항목: Q41·Q42 최신(`nng`·`saynatsalo`·`via57`·`aqua`·`greatcourt`·`tokyostation`·`izumo`·`lct`·`parkone`·`ifcseoul`·`kspodome`)과 보고서 `tools/sig/g12/`·`tools/sig/k13/`, 이전 `tools/sig/g11/`.
- 주의: TDZ(같은 이름 반복 변수), 줄 머리 공백 1칸(` id:{dims`), 원점 기본 나무(렌더러가 원점에 한 그루 넣음 — 원점이 마당이면 build 첫머리에서 숨김), 헬퍼 사본 첫 줄(`const T=K.T; …`) 빠뜨리면 빈 화면, `geometry.applyQuaternion`은 이 three 번들에서 조용히 실패 → `applyMatrix4(makeRotationFromQuaternion)`.
- 시간 예산 약 2시간. 완성한 것만 패치에.

## 15. G14 — Q47 (2026-12-21) 메모
- 작업 폴더 `/home/claude/work/g14/<팀>/`, 패치 `/home/claude/work/g14/<팀>.js`, 보고서 `/home/claude/work/g14/<팀>_report.md` (3절 g6 경로를 g14로).
- 렌더: `/home/claude/work/render.sh /home/claude/work/g14/<팀>.js <ids> thumb,eye,aerial,jiteye,jitaerial /home/claude/work/g14/<팀>/out/r1-` (prefix는 절대 경로). 서버 8861(PID 파일 /home/claude/work/srv.pid)은 건드리지 말 것.
- 팀 A(유럽 궁전·수도원·철골): winterpalace 겨울궁전(상트페테르부르크, 라스트렐리 — 네바강 쪽 긴 정면·청록 벽·흰 기둥 2단·지붕 위 조각, 안뜰, 궁전 광장 쪽 아치 입구) · blenheimoxf 블레넘 궁전(밴브러 — 대칭 바로크 본관·양쪽 날개 안뜰·탑 모양 지붕 장식, 앞 큰 마당·호수 다리) · crystalpalacelon 수정궁(팩스턴, 1851 하이드파크 원래 모습 — 철·유리 모듈 긴 몸체·가운데 둥근 볼트 트랜셉트, 안의 큰 나무) · thoronetabbey 르 토로네 수도원(시토회 — 낮은 석조 성당·사다리꼴 회랑·종탑, 숲 비탈)
- 팀 B(근현대 공연장·미술관): royalfestival 로열 페스티벌 홀(런던 사우스뱅크 — 1964 템스 쪽 정면 개조 뒤 모습, 흰 벽·유리 띠·구리 곡면 지붕 홀) · nationaltheatrelon 영국 국립극장(래스던 — 겹친 콘크리트 테라스 판·플라이 타워 두 개, 템스강·워털루 다리) · newmuseum 뉴뮤지엄(SANAA — 엇갈려 쌓인 상자 7개·은색 익스팬디드 메탈 외피, 바워리가 도심 블록) · milwaukee 밀워키 미술관 콰드라치 관(칼라트라바 — 움직이는 날개 '부르크 브리즈 솔레이' 날개 편 모습·유리 리셉션 홀·보행 현수교, 미시간 호수)
- 팀 C(아시아 신전·능·탑): brihadisvara 브리하디스와라 사원(탄자부르 — 약 66 m 피라미드 비마나·둥근 꼭대기돌, 난디 만다파, 고푸람 두 개, 회랑 마당) · meenakshi 미낙시 사원(마두라이 — 색칠한 고푸람 여러 개, 연꽃 연못, 담장 마당; 배치는 대표 고푸람 중심으로) · sunyatsen 중산릉(난징 — 쯔진산 비탈의 패방→능문→비정→392계단→제당, 파란 유리 기와·흰 벽, 숲) · kofukuji 고후쿠지(나라 — 오층탑 약 50 m·동금당·중금당, 나라 공원 사슴 잔디; 오층탑 2023~ 수리 중이면 원래 모습으로 짓고 주석)
- 참고 항목: Q44·Q45 최신(`galleriamilano`·`sangiorgiomag`·`helsinkicathedral`·`escorialmad`·`munchoslo`·`derotterdam`·`leadenhalllon`·`montrealolymp`·`woolworthny`·`jukseoru`·`changuimun`·`seoulsquare`)과 보고서 `tools/sig/g13/`·`tools/sig/k14/`, 이전 `tools/sig/g12/`.
- 주의: TDZ(같은 이름 반복 변수), 줄 머리 공백 1칸(` id:{dims`), 원점 기본 나무(렌더러가 원점에 한 그루 넣음 — 원점이 마당이면 build 첫머리에서 숨김), 헬퍼 사본 첫 줄(`const T=K.T; …`) 빠뜨리면 빈 화면, `geometry.applyQuaternion` 금지 → `applyMatrix4(makeRotationFromQuaternion)`, `K.M.people` 없음.
- 시간 예산 약 2시간. 완성한 것만 패치에.

## 16. G15 — Q50 (2026-12-24) 메모
- 작업 폴더 `/home/claude/work/g15/<팀>/`, 패치 `/home/claude/work/g15/<팀>.js`, 보고서 `/home/claude/work/g15/<팀>_report.md` (3절 g6 경로를 g15로).
- 렌더: `/home/claude/work/render.sh /home/claude/work/g15/<팀>.js <ids> thumb,eye,aerial,jiteye,jitaerial /home/claude/work/g15/<팀>/out/r1-` (prefix는 절대 경로). 서버 8861(PID 파일 /home/claude/work/srv.pid)은 건드리지 말 것.
- 팀 A(유럽 바로크·중세·목조): wurzburgres 뷔르츠부르크 레지덴츠(노이만 — ㄷ자 큰 궁전·명예의 안뜰 쪽 정면·가운데 파빌리온, 앞 광장) · melkabbey 멜크 수도원(프란타우어 — 도나우강 위 바위 언덕, 노란·흰 긴 몸체, 쌍탑+돔 교회, 강 쪽 테라스·두 날개) · santiagocath 산티아고 데 콤포스텔라 대성당(오브라도이로 정면의 바로크 쌍탑·가운데 높은 정면, 오브라도이로 광장, 로마네스크 몸체·교차부 탑) · kizhipogost 키지 포고스트(변모 교회 22개 양파 지붕 목조, 전구 교회 9돔, 종탑, 나무 울타리, 오네가 호수 섬 풀밭)
- 팀 B(근현대 유럽): olympiamuc 뮌헨 올림픽 경기장(베니슈·프라이 오토 — 반투명 케이블망 텐트 지붕이 경기장·홀·수영장 위로 이어짐, 돛대, 언덕·호수; 경기장 중심으로 지붕 한 덩어리 이상) · chilehaushh 칠레하우스(회거 — 뱃머리 같은 뾰족한 동쪽 모서리, 짙은 벽돌 세로 줄, 위층 셋백, 길이 건물 아래로 지남) · palaumusica 카탈루냐 음악당(도메네크 — 모서리 모자이크 기둥·조각군, 붉은 벽돌·타일, 좁은 골목 블록; 안 스테인드글라스 천창은 층 펼치기·단면으로 가능하면) · kiasmahel 키아스마(스티븐 홀 — 곡면으로 휜 아연·알루미늄 지붕 몸체와 직육면체 몸체가 엇갈림, 유리 북쪽 끝, 만네르헤이민 동상 옆 광장)
- 팀 C(아시아·중동·아메리카): kailasa 카일라사 사원(엘로라 — 바위를 위에서 깎아 낸 사원·주변 절벽 벽·다층 비마나·코끼리 기단·난디 만다파·두 기둥(드바자스탐바)) · siosepol 시오세폴(이스파한 — 33 아치 2층 벽돌 다리 약 298 m, 자얀데강, 물이 마른 때가 많음을 주석) · cadetchapel 미 공군사관학교 생도 예배당(넷시/SOM — 알루미늄 사면체 17개 첨탑 열, 사이 색유리 띠, 산 배경 대지) · bellasartes 멕시코 예술궁전(보아리·마리스칼 — 흰 대리석 몸체·주황/노란 타일 돔 겹, 알라메다 공원 앞)
- 참고 항목: Q47·Q48 최신(`winterpalace`·`blenheimoxf`·`crystalpalacelon`·`royalfestival`·`newmuseum`·`brihadisvara`·`kofukuji`·`gyeongpodae`·`jangchung`·`gttower`)과 보고서 `tools/sig/g14/`·`tools/sig/k15/`, 이전 `tools/sig/g13/`.
- 주의: TDZ(같은 이름 반복 변수), 줄 머리 공백 1칸(` id:{dims`), 원점 기본 나무(렌더러가 원점에 한 그루 넣음 — 원점이 마당이면 build 첫머리에서 숨김), 헬퍼 사본 첫 줄(`const T=K.T; …`) 빠뜨리면 빈 화면, `geometry.applyQuaternion` 금지 → `applyMatrix4(makeRotationFromQuaternion)`, `K.M.people` 없음.
- 시간 예산 약 2시간. 완성한 것만 패치에.

## 17. G16 — Q53 (2026-12-27) 메모
- 작업 폴더 `/home/claude/work/g16/<팀>/`, 패치 `/home/claude/work/g16/<팀>.js`, 보고서 `/home/claude/work/g16/<팀>_report.md` (3절 g6 경로를 g16으로).
- 렌더: `/home/claude/work/render.sh /home/claude/work/g16/<팀>.js <ids> thumb,eye,aerial,jiteye,jitaerial /home/claude/work/g16/<팀>/out/r1-` (prefix는 절대 경로). 서버 8861(PID 파일 /home/claude/work/srv.pid)은 건드리지 말 것.
- 팀 A(유럽 현대·절벽 수도원): depotboijmans 데포 보이만스(MVRDV — 지름 약 60 m 거울 유리 그릇, 위가 넓어지는 원통, 옥상 숲·전망대, 무세윰파르크) · pompidoumetz 퐁피두 메스(반 시게루 — 육각 나무 격자 큰 지붕·흰 막, 세 개의 긴 전시 튜브가 지붕을 뚫고 나옴, 가운데 첨탑 77 m) · artsciences 발렌시아 예술과학도시(칼라트라바 — 대표로 레미스페릭(눈꺼풀 모양 아이맥스 돔+물 연못) 중심, 옆에 소피아 왕비 예술궁전·과학박물관 일부를 줄여서) · meteora 메테오라 수도원(대표로 대메테오론 — 사암 기둥 바위 꼭대기 수도원, 붉은 기와 지붕, 주변 바위 기둥 몇 개)
- 팀 B(중동·아시아): futuremuseum 미래 박물관(두바이 — 스테인리스 토러스 고리·아랍 서체 창, 녹색 언덕 기단, 셰이크 자이드 로드) · galaxysoho 갤럭시 소호(하디드 — 흰 띠 둘린 둥근 동 4개·이어지는 다리, 가운데 협곡 같은 마당) · harbinopera 하얼빈 대극원(MAD — 흰 알루미늄 판 흐르는 덩어리, 습지·물, 위로 올라가는 길) · fatehpur 파테푸르 시크리(붉은 사암 — 대표로 판치 마할 5단 정자 + 디완이카스 + 마당; 불란드 다르와자는 거리상 빼도 됨)
- 팀 C(아메리카): satelite 사텔리테 탑(바라간·괴리츠 — 색이 다른 삼각 기둥 탑 5개, 가장 큰 것 52 m, 고속도로 사이 섬) · copan 코판 빌딩(니마이어 — 물결 S자 판상 38층, 수평 차양 루버 줄, 상파울루 도심) · thebroad 더 브로드(DS+R — 흰 '베일' 구멍 외피 상자, 들린 모서리 입구, 그랜드 애비뉴, 옆 디즈니 홀은 BSIG에 있으니 배경 덩어리만) · teatrocolon 콜론 극장(부에노스아이레스 — 절충주의 석조 정면·말굽 객석, 7월 9일 대로 쪽 뒷면은 생략 가능, 블록 전체)
- 참고 항목: Q50·Q51 최신(`wurzburgres`·`melkabbey`·`olympiamuc`·`chilehaushh`·`palaumusica`·`kiasmahel`·`kailasa`·`siosepol`·`cadetchapel`·`bellasartes`·`lvmaison`·`lgtwin`·`urbanhive`)과 보고서 `tools/sig/g15/`·`tools/sig/k16/`, 이전 `tools/sig/g14/`.
- 주의: TDZ(같은 이름 반복 변수), 줄 머리 공백 1칸(` id:{dims`), 원점 기본 나무(렌더러가 원점에 한 그루 넣음 — 원점이 마당이면 build 첫머리에서 숨김), 헬퍼 사본 첫 줄(`const T=K.T; …`) 빠뜨리면 빈 화면, `geometry.applyQuaternion` 금지 → `applyMatrix4(makeRotationFromQuaternion)`, `K.M.people` 없음.
- 시간 예산 약 2시간. 완성한 것만 패치에.

## 18. G17 — Q56 (2026-12-30) 메모
- 작업 폴더 `/home/claude/work/g17/<팀>/`, 패치 `/home/claude/work/g17/<팀>.js`, 보고서 `/home/claude/work/g17/<팀>_report.md` (3절 g6 경로를 g17로).
- 렌더: `/home/claude/work/render.sh /home/claude/work/g17/<팀>.js <ids> thumb,eye,aerial,jiteye,jitaerial /home/claude/work/g17/<팀>/out/r1-` (prefix는 절대 경로). 서버 8861(PID 파일 /home/claude/work/srv.pid)은 건드리지 말 것.
- 팀 A(유럽 역사): burgoscath 부르고스 대성당(서쪽 정면 쌍탑 투각 첨탑·교차부 팔각 랜턴 탑·콘데스타블레 예배당 왕관 탑, 언덕 아래 광장) · pena 페나 궁전(신트라 산꼭대기 — 노랑·빨강 원색 건물군, 시계탑·돔, 성벽·아치 문, 숲 언덕) · campidoglio 캄피돌리오 광장(미켈란젤로 — 사다리꼴 광장·타원 별 무늬 포장·가운데 기마상 받침, 세나토리오 궁·콘세르바토리 궁·누오보 궁, 코르도나타 경사 계단) · diocletian 디오클레티아누스 궁전(스플리트 — 약 215×180 m 직사각 성벽, 모서리 탑, 가운데 페리스틸·대성당(영묘)·종탑, 바다 쪽 정면 아케이드·리바 산책로, 안에 들어찬 중세 집들)
- 팀 B(근현대 유럽): bmwweltmuc BMW 벨트(쿱 힘멜블라우 — 큰 구름 지붕·이중 원뿔, 옆 BMW 본사 '네 기둥' 타워·박물관 그릇은 배경 덩어리) · mercedesmuseum 메르세데스-벤츠 박물관(UN 스튜디오 — 세잎(클로버) 평면 이중 나선, 띠창, 은색 금속) · goetheanum 괴테아눔(슈타이너 — 각진 곡면 노출 콘크리트 큰 몸체, 서쪽 정면, 언덕 위) · steinhofkirche 슈타인호프 교회(오토 바그너 — 흰 대리석 판·금빛 돔, 정면 종탑 두 개·천사상, 언덕 위 병원 단지 축)
- 팀 C(아시아·아프리카): mplus M+(헤르조그 & 드 뫼롱 — 들어 올린 가로 기단 + 세로 판 타워(T자 뒤집은 모양), 녹색 테라코타 루버, 서구룡 해변) · taichung 타이중 국립가극원(이토 도요 — 곡면 동굴 '캐티너리' 벽, 흰 상자 외곽 유리 개구부, 앞 물·정원) · nikko 닛코 도쇼구(요메이몬 흰·금 장식 문, 가라몬, 본전, 오층탑, 삼나무 숲 계단) · yamoussoukro 평화의 성모 대성당(돔·열주 — 성 베드로 대성당을 닮은 큰 돔, 둥근 열주 광장, 넓은 광장)
- 참고 항목: Q53·Q54 최신(`depotboijmans`·`pompidoumetz`·`artsciences`·`meteora`·`futuremuseum`·`galaxysoho`·`fatehpur`·`thebroad`·`teatrocolon`·`chilehaushh`·`stpeters`·`kofukuji`·`bexco`)과 보고서 `tools/sig/g16/`·`tools/sig/k17/`, 이전 `tools/sig/g15/`.
- 주의: TDZ(같은 이름 반복 변수), 줄 머리 공백 1칸(` id:{dims`), 원점 기본 나무(렌더러가 원점에 한 그루 넣음 — 원점이 마당이면 build 첫머리에서 숨김), 헬퍼 사본 첫 줄(`const T=K.T; …`) 빠뜨리면 빈 화면, `geometry.applyQuaternion` 금지 → `applyMatrix4(makeRotationFromQuaternion)`, `K.M.people` 없음.
- 시간 예산 약 2시간. 완성한 것만 패치에.

## 19. G18 — Q59 (2027-01-02) 메모
- 작업 폴더 `/home/claude/work/g18/<팀>/`, 패치 `/home/claude/work/g18/<팀>.js`, 보고서 `/home/claude/work/g18/<팀>_report.md` (3절 g6 경로를 g18로).
- 렌더: `bash /home/claude/ziplan-site/tools/sig/render.sh /home/claude/work/g18/<팀>.js <ids> thumb,eye,aerial,jiteye,jitaerial /home/claude/work/g18/<팀>/out/r1-` (prefix는 절대 경로). 서버 8861(PID 파일 /home/claude/work/srv.pid)은 건드리지 말 것.
- 팀 A(유럽 르네상스·신고전·절충): uffizi 우피치 미술관(바사리 — 아르노강으로 열린 긴 U자 두 날개, 1층 도리스 회랑 로지아, 강 쪽 아치 세 개 짧은 날개, 옆 베키오 궁·바사리 회랑 일부는 배경) · novella 산타 마리아 노벨라 성당(알베르티 흰·녹색 대리석 정면 — 소용돌이 장식 볼루트·박공, 종탑, 앞 광장) · customhousedub 더블린 세관(갠던 — 리피강 북쪽, 긴 신고전 정면·가운데 포르티코·녹청 구리 돔 탑, 강가 부두) · plazaespana 세비야 스페인 광장(아니발 곤살레스 — 반원 건물·양 끝 높은 탑 둘, 운하와 다리 넷, 타일 벤치, 마리아 루이사 공원)
- 팀 B(현대 곡면·해체): vadundee V&A 던디(쿠마 겐고 — 기울어진 콘크리트 판 띠를 겹친 두 뒤집힌 피라미드 같은 덩어리, 가운데 통로 아치, 테이 강 물가) · aquatics 런던 아쿠아틱스 센터(하디드 — 파도 같은 큰 곡면 지붕, 올림픽 공원; 2012 임시 관람석 날개는 빼고 지금 모습) · romcrystal 로열 온타리오 박물관 크리스털(리베스킨트 — 옛 석조 박물관에 박힌 각진 알루미늄·유리 결정 덩어리, 블루어 거리) · museumtomorrow 내일의 박물관(칼라트라바 — 바다로 뻗은 긴 덩어리 위 움직이는 지붕 날개, 반사 연못, 마우아 광장)
- 팀 C(중동·아시아·오세아니아): samarra 사마라 대모스크(말위야 나선 미나렛 약 52 m, 큰 벽돌 담장 직사각형·둥근 부벽, 안마당) · shrinebook 성서의 전당(흰 타일 쌍곡 돔과 마주한 검은 현무암 벽, 물 반사, 이스라엘 박물관 안) · tjibaou 장마리 치바우 문화센터(렌조 피아노 — 카누 모양 나무 '케이스' 10개, 높이 20~28 m 곡면 나무 갈빗대·루버, 곶·라군·숲) · npm 국립고궁박물원(타이베이 — 중국 궁전식 본관·녹색 유리 기와 지붕, 긴 계단과 패방, 산 배경)
- 참고 항목: Q56·Q57 최신(`burgoscath`·`campidoglio`·`diocletian`·`pena`·`bmwweltmuc`·`mercedesmuseum`·`goetheanum`·`mplus`·`taichung`·`nikko`·`yamoussoukro`·`nmmk`·`ecorium`)과 보고서 `tools/sig/g17/`·`tools/sig/k18/`, 이전 `tools/sig/g16/`.
- 주의: TDZ(같은 이름 반복 변수), 줄 머리 공백 1칸(` id:{dims`), 원점 기본 나무(렌더러가 원점에 한 그루 넣음 — 원점이 마당이면 build 첫머리에서 숨김), 헬퍼 사본 첫 줄(`const T=K.T; …`) 빠뜨리면 빈 화면, `geometry.applyQuaternion` 금지 → `applyMatrix4(makeRotationFromQuaternion)`, `K.M.people` 없음.
- 시간 예산 약 2시간. 완성한 것만 패치에.
