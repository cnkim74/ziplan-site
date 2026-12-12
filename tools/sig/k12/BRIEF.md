# K12 — 한국 정교 모형 12차 (Q39, 2026-12-13)

기본 규칙은 `tools/sig/k6/BRIEF.md`를 그대로 따른다(1~5절 전부 먼저 읽어라). 경로만 k6 → k12로 바꿔 읽어라:
- 작업 폴더 `/home/claude/work/k12/<팀>/`, 패치 `/home/claude/work/k12/<팀>.js`, 보고서 `/home/claude/work/k12/<팀>_report.md`
- 렌더: `/home/claude/work/render.sh /home/claude/work/k12/<팀>.js <ids> thumb,eye,aerial,jiteye,jitaerial /home/claude/work/k12/<팀>/out/r1-` (출력 prefix는 반드시 절대 경로)
- 서버 8861(저장소 루트)은 이미 떠 있음. 끄거나 새로 띄우지 말 것. `pkill -f` 금지. 브라우저는 render.sh로만(동시 2개 세마포어 — 세 팀이 나눠 쓰므로 기다릴 수 있음). 컨테이너 메모리 7GB.
- 참고할 최신 항목·요령: K11·K10·K9 보고서 `tools/sig/k11/*_report.md`, `tools/sig/k10/*_report.md`, `tools/sig/k9/*_report.md`(헬퍼 사본 만드는 gen.js 방식 등)를 먼저 읽어라. 한옥·문루는 `chokseongnu`·`sungnyemun`·`heunginjimun`·`deokhwiru`·`gwanghallu`, 사당·정전은 `jongmyo`·`munmyo`·`jeonjuhyanggyo`, 근대 석조는 `seokjojeon`·`oldsnu`·`chungnamhall`·`seoullib`, 탑·고층은 `nseoultower`·`busantower`·`neatt`·`lotte`·`63bldg`, 긴 옥상정원은 `seoullo`·`someseoul` 참고(`grep -n "^ <id>:{dims" crit.html`).
- **이번 12채는 아틀라스 BLD에 방금 새로 넣은 항목**이다(사진 없음). `grep -n '\["<id>"' /home/claude/ziplan-site/crit.html`로 내가 넣은 이름·설계자·연도·도시·단어·한 줄을 보고, 출처로 확인해 틀리거나 '미상'인 것(설계자 등)은 보고서 첫머리 "BLD 고칠 것" 표에 [id, 필드, 지금 값, 고칠 값, 출처]로 적어라. 한 줄 설명도 사실과 다르면 고칠 문장을 제안. BLD는 내가 고친다(crit.html 직접 수정 금지).
- 팀당 4채, 시간 예산 약 2시간. 어설픈 모형은 넣지 말고 완성한 것만 패치에(못 한 것은 보고서에 이유).
- 렌더러가 SIGB.build 전에 원점에 기본 나무 한 그루를 K.life에 넣는다 — 원점이 마당·광장·건물 안이면 build 첫머리에서 숨길 것.
- `for(const [x,z,w,d] of [[…d…]])`처럼 반복 변수와 같은 이름을 배열 식에 쓰면 TDZ 오류 — pgBuild가 경고로 삼켜 뒤 코드만 빠지니 조심.
- 헬퍼 사본 첫 줄(`const T=K.T; const put=…`)이 빠지면 build가 조용히 실패해 빈 화면 — 렌더로 꼭 확인.
- 항목은 앞 공백 1칸으로 시작(` id:{dims…`) — 다른 도구가 `^ id:{` 패턴을 쓴다.
- 썸네일 카메라 거리는 r×1.3+14 — 높은 탑은 thumb 힌트 r를 높이의 약 0.6~0.8배로.
- 공공 조형물(동상·조각)은 형태를 베끼지 말고 단순한 받침·덩어리로만. 상표·간판 글자 넣지 말 것.
- 크기 맞추기: 실루엣·칸 수·층수·재료 색·대표 요소가 사진을 본 사람이 "그 건물이다" 할 수준. 주변은 간단히.

## 팀 배정
- A (전통): `gyeonggijeon` 전주 경기전(홍살문·외삼문·내삼문·정전·월대, 대숲 — 어진박물관·전주사고는 덩어리로만 가능) · `pungnammun` 전주 풍남문(옹성·홍예·2층 문루, 둘레 교차로) · `gwandeokjeong` 제주 관덕정(정면 5칸 단층 큰 팔작, 깊은 처마, 제주목 관아 앞마당) · `dongmyo` 서울 동관왕묘(정전 工자형 평면·벽돌 벽, 외삼문·내삼문, 동묘 앞 시장 골목은 간단히)
- B (근대): `dongnimmun` 독립문(화강석 홍예문, 높이·폭 실측값, 옛 영은문 주초 2개, 서대문독립공원) · `koreauniv` 고려대 본관(화강석 고딕, 가운데 시계탑, 앞 잔디 광장) · `underwood` 연세대 언더우드관(석조 고딕 3층, 가운데 탑, 좌우 스팀슨관·아펜젤러관 위치는 덩어리로만) · `myeongdongtheater` 명동예술극장(옛 명치좌, 모서리 둥근 정면·탑부, 2009 재개관 외관)
- C (현대·고층): `hanbittower` 대전 엑스포 한빛탑(93 m, 엑스포 다리·갑천은 간단히) · `gyeongjutower` 경주타워(높이 82 m, 유리 벽 속에 황룡사 9층 목탑 형상을 비운 음각 — 설계자 이타미 준 표기 근거 확인) · `sejonggov` 정부세종청사(용 모양으로 이어진 저층 동과 옥상정원 3.6 km — 전체 다 짓기 어렵다면 대표 구간(예: 1~2단계 구간)만, 어느 구간인지 dims·desc에 분명히) · `tradetower` 무역센터 트레이드타워(228 m, 54/55층 확인, 코엑스는 덩어리로만)
