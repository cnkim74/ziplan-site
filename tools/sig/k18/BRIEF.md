# K18 — 한국 정교 모형 18차 (Q57, 2026-12-31)

기본 규칙은 `tools/sig/k6/BRIEF.md`를 그대로 따른다(1~5절 전부 먼저 읽어라). 경로만 k6 → k18로 바꿔 읽어라:
- 작업 폴더 `/home/claude/work/k18/<팀>/`, 패치 `/home/claude/work/k18/<팀>.js`, 보고서 `/home/claude/work/k18/<팀>_report.md`
- 렌더: `/home/claude/work/render.sh /home/claude/work/k18/<팀>.js <ids> thumb,eye,aerial,jiteye,jitaerial /home/claude/work/k18/<팀>/out/r1-` (출력 prefix는 반드시 절대 경로)
- 서버 8861(저장소 루트)은 이미 떠 있음. 끄거나 새로 띄우지 말 것. `pkill -f` 금지. 브라우저는 render.sh로만(동시 2개 세마포어 — 세 팀이 나눠 쓰므로 기다릴 수 있음). 컨테이너 메모리 7GB, CPU 2개 — 렌더는 한 번에 2~4채씩.
- 직전 회차 브리프 `tools/sig/k12~k17/BRIEF.md`의 주의 사항을 모두 지켜라: 원점 기본 나무 숨기기, TDZ(`for(const [x,z,w,d] of [[…d…]])` 금지), 헬퍼 사본 첫 줄(`const T=K.T; …`) 빠뜨리지 않기, 항목은 앞 공백 1칸(` id:{dims…`), thumb 힌트(높은 탑은 r를 높이의 0.6~0.8배), 공공 조형물·간판 글자·브랜드 로고 금지, `geometry.applyQuaternion` 대신 `applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(q))`, `K.M.people` 없음(쓰지 말 것).
- 최신 보고서 `tools/sig/k17/*_report.md`를 먼저 읽고 같은 방식(parts + kit.js + gen.js로 src 생성)으로 만들면 빠르다. 키트는 crit.html의 기존 항목 build에서 떼어 와라(예: A는 `jeonjugaeksa`/`chilgung`/`museom`/`paldalmun`, B는 `dongguksa`/`simpson`/`ganggyeonghanil`/`jungnimdong`, C는 `bukseoulmoa`/`sangsangmadang`/`bexco`/`urbanhive`).
- **이번 12채는 아틀라스 BLD에 방금 새로 넣은 항목**이다(사진 없음, 값은 기억으로 넣은 임시값 — 설계자 '미상'이 많음). `grep -n '\["<id>"' /home/claude/ziplan-site/crit.html`로 확인하고, 출처로 검증해 틀리거나 '미상'인 것(이름·설계자·연도·한 줄·단어)은 보고서 첫머리 "BLD 고칠 것" 표에 [id, 필드, 지금 값, 고칠 값, 출처]로 적어라. BLD는 내가 고친다(crit.html 직접 수정 금지). 연도 문자열에 '세기'는 쓰지 말 것. 단어는 BLD에 이미 쓰이는 단어만.
- 팀당 4채, 시간 예산 약 2시간. 어설픈 모형은 넣지 말고 완성한 것만 패치에(못 한 것은 보고서에 이유). 자료가 너무 없어 형태를 알 수 없으면 그 채는 빼고 보고서에 적어라.
- 건물 정면(주 입구 또는 가장 알려진 면)이 +z. eye 힌트로 사람 눈높이에서 그 건물이라고 알아볼 시점을. 넓게 퍼진 모형은 thumb 힌트.

## 팀 배정
- A (전통): `maengssi` 아산 맹씨행단(工자형 고택 — 칸수·지붕 확인, 은행나무 두 그루(쌍행수)·구괴정·세덕사, 설화산 자락) · `seonbyeongguk` 보은 선병국 가옥(1919~1921? — 사랑채·안채·사당 배치, 둘레 물길(삼가천 섬), 큰 소나무 숲, 국가민속문화유산) · `sukjeongmun` 서울 숙정문(홍예 석축 + 정면 3칸 문루 우진각? 확인, 1976 복원, 북악산 성곽 능선 구간 — 성곽 앞뒤 일부) · `beopheungtap` 안동 법흥사지 칠층전탑(높이 약 17 m·기단·옆 고성 이씨 탑동 종택·임청각 쪽, 중앙선 철길 옆 — 철로는 2020 이설됐는지 확인)
- B (근대): `daegumodern` 대구근대역사관(1932 구 조선식산은행 대구지점 — 정면 구성·층수·지붕 확인, 경상감영공원 옆) · `wilsonhouse` 광주 우일선 선교사 사택(1920년대 붉은 벽돌 2층·지하? 확인, 양림동 언덕, 큰 나무) · `incheonbucheong` 인천 구 인천부청사(1933 — 지금 중구청, 2층? 정면·현관 확인, 개항장 언덕) · `seungdong` 서울 승동교회(1912 붉은 벽돌 예배당 — 정면 박공·창 확인, 인사동 골목 안 대지)
- C (현대): `ssamziegil` 쌈지길(2004 최문규 — ㅁ자 상가, 중정을 돌며 오르는 경사로 약 500 m, 4층+옥상, 인사동길 쪽 입구) · `ecorium` 국립생태원 에코리움(2013 서천 — 설계자 확인, 열대·사막·지중해·온대·극지 온실 다섯 동의 유리 돔/볼트 형태·배치 확인, 앞 연못) · `clayarch` 클레이아크 김해미술관(2006 — 설계자 김정임? 확인, 원통 건물에 도자 타일 외피(신상호), 언덕 위, 돔하우스 등 배경) · `nmmk` 국립해양박물관(2012 부산 영도 — 설계자 확인, 파도 모양 유리 지붕·4층? 확인, 바닷가, 해양대 근처)
