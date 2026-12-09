# K11 — 한국 정교 모형 11차 (Q36, 2026-12-10)

기본 규칙은 `tools/sig/k6/BRIEF.md`를 그대로 따른다(1~5절 전부 먼저 읽어라). 경로만 k6 → k11로 바꿔 읽어라:
- 작업 폴더 `/home/claude/work/k11/<팀>/`, 패치 `/home/claude/work/k11/<팀>.js`, 보고서 `/home/claude/work/k11/<팀>_report.md`
- 렌더: `/home/claude/work/render.sh /home/claude/work/k11/<팀>.js <ids> thumb,eye,aerial,jiteye,jitaerial /home/claude/work/k11/<팀>/out/r1-` (출력 prefix는 반드시 절대 경로)
- 서버 8861(저장소 루트)은 이미 떠 있음. 끄거나 새로 띄우지 말 것. `pkill -f` 금지. 브라우저는 render.sh로만(동시 2개 세마포어 — 세 팀이 나눠 쓰므로 기다릴 수 있음). 컨테이너 메모리 7GB.
- 참고할 최신 항목: K10(`daeheungsa`·`hangae`·`haeundaeipark`·`neatt`·`daegustadium`·`yeongdobr`), K9(`yeongneung`·`oiltank`·`nodeul`), K8(`jemulpoclub`·`writingmuseum`) — 보고서 `tools/sig/k10/{A,B,C}_report.md`, `tools/sig/k9/*_report.md`의 요령(헬퍼 사본 만드는 gen.js 방식 등)을 먼저 읽어라. 다리는 `yeongdobr`·`gwanghallu`가 아니라 세계 쪽 `harbourbridge`·`goldengate`·`brooklyn`·`millauviaduct`(id는 `grep -n "^ *\"\?[a-z0-9]*bridge\|^ millau\|^ goldengate\|^ brooklyn" crit.html`로 확인) 항목을 참고.
- 팀당 4채, 시간 예산 약 2시간. 어설픈 모형은 넣지 말고 완성한 것만 패치에(못 한 것은 보고서에 이유).
- 모든 건물은 BLD에 이미 있다(`grep -n '\["<id>"' crit.html`). 연도·설계자가 출처와 다르면 보고서에 적어라.
- 렌더러가 SIGB.build 전에 원점에 기본 나무 한 그루를 K.life에 넣는다 — 원점이 마당·광장·물길이면 build 첫머리에서 숨길 것.
- `for(const [x,z,w,d] of [[…d…]])`처럼 반복 변수와 같은 이름을 배열 식에 쓰면 TDZ 오류 — pgBuild가 경고로 삼켜 뒤 코드만 빠지니 조심.
- 헬퍼 사본 첫 줄(`const T=K.T; const put=…`)이 빠지면 build가 조용히 실패해 빈 화면 — 렌더로 꼭 확인.
- 항목은 앞 공백 1칸으로 시작(` id:{dims…`) — 다른 도구가 `^ id:{` 패턴을 쓴다.
- 이번 대상은 건물 하나가 아니라 **장소(성곽·공원·광장·물길·다리·마을·시장)**가 많다. 전체를 다 짓지 말고 **가장 알려진 한 구간**을 골라 그 구간을 정확히(예: 한양도성은 낙산 구간 + 흥인지문 방향, 청계천은 청계광장~광통교 시점부, 광안대교는 주탑 두 개가 있는 현수교 구간 + 양쪽 일부). 어느 구간인지 dims·desc에 분명히 적어라. 썸네일은 thumb 힌트로 그 구간이 크게 보이게.
- 공공 조형물(동상·조각·'스프링' 같은 작품)은 형태를 베끼지 말고 단순한 받침·덩어리로만 자리 표시(저작물 복제 금지). 상표·간판 글자 넣지 말 것.
- 크기 맞추기: 실루엣·층수·재료 색·대표 요소가 사진을 본 사람이 "그곳이다" 할 수준. 주변은 간단히.

## 팀 배정
- A (성곽·옛 장소): `seoulwall` 한양도성(낙산 구간·암문/여장) · `bukhansanseong` 북한산성(대서문 또는 대남문 일대 바위 능선) · `gwangjang` 광장시장(종로 5가 쪽 지붕 시장, 먹거리 골목 교차로) · `gamcheon` 감천문화마을(산비탈 계단식 집들, 색)
- B (공원·광장·물길): `seonyudo` 선유도공원(정수장 침전지·수로·기둥 정원·선유교) · `cheonggye` 청계천(청계광장~광통교 복원 물길, 양쪽 도로·건물 벽) · `gwsquare` 광화문광장(2022 재구조화 뒤 — 광화문 앞 육조마당·세종대로 한쪽 광장·물길, 동상은 받침 덩어리로만) · `songdo` 송도 센트럴파크(바닷물 수로·둘레 고층 숲)
- C (다리·도시): `gwangan` 광안대교(2층 현수교, 주경간 500 m, 주탑 2) · `incheonbridge` 인천대교(사장교 주경간 800 m, 주탑 238.5 m 역Y자, 긴 접속교 일부) · `pajubook` 파주출판도시(갈대샛강·습지 가장자리 낮은 건물 줄 — 분위기 재현, 특정 건물 몇 채만 개략) · `heyri` 헤이리 예술마을(구릉 사이 작은 미술관·주택 무리 — 분위기 재현). C의 뒤 두 곳은 자료가 부족하면 빼도 된다(보고서에 이유).
