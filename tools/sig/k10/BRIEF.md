# K10 — 한국 정교 모형 10차 (Q33, 2026-12-07)

기본 규칙은 `tools/sig/k6/BRIEF.md`를 그대로 따른다(1~5절 전부 먼저 읽어라). 경로만 k6 → k10으로 바꿔 읽어라:
- 작업 폴더 `/home/claude/work/k10/<팀>/`, 패치 `/home/claude/work/k10/<팀>.js`, 보고서 `/home/claude/work/k10/<팀>_report.md`
- 렌더: `/home/claude/work/render.sh /home/claude/work/k10/<팀>.js <ids> thumb,eye,aerial,jiteye,jitaerial /home/claude/work/k10/<팀>/out/r1-` (출력 prefix는 반드시 절대 경로)
- 서버 8861(저장소 루트)은 이미 떠 있음. 끄거나 새로 띄우지 말 것. `pkill -f` 금지. 브라우저는 render.sh로만(동시 2개 세마포어 — 세 팀이 나눠 쓰므로 기다릴 수 있음). 컨테이너 메모리 7GB.
- 참고할 최신 항목: K9(`deokhwiru`·`yeongneung`·`seohuijae`·`oiltank`·`craftmuseum`·`daegugansong`·`photomuseum`·`seoseoulmoa`), K8(`jemulpoclub`·`chusahall`·`lgartscenter`·`writingmuseum`), K7(`chimgyeru`·`gakyeonsa`) — 보고서 `tools/sig/k9/{A,B,C}_report.md`, `tools/sig/k8/*_report.md`의 요령(헬퍼 사본 만드는 gen.js 방식 등)을 먼저 읽어라.
- 팀당 4채, 시간 예산 약 2시간. 어설픈 모형은 넣지 말고 완성한 것만 패치에(못 한 것은 보고서에 이유).
- 모든 건물은 BLD에 이미 있다(`grep -n '\["<id>"' crit.html`). 연도·설계자가 출처와 다르면 보고서에 적어라.
- 렌더러가 SIGB.build 전에 원점에 기본 나무 한 그루를 K.life에 넣는다 — 원점이 마당·건물 안이면 build 첫머리에서 숨길 것.
- `for(const [x,z,w,d] of [[…d…]])`처럼 반복 변수와 같은 이름을 배열 식에 쓰면 TDZ 오류 — pgBuild가 경고로 삼켜 뒤 코드만 빠지니 조심.
- 항목은 앞 공백 1칸으로 시작(` id:{dims…`) — 다른 도구가 `^ id:{` 패턴을 쓴다.
- 크기 맞추기: 건물 실루엣·층수·재료 색·대표 요소가 사진을 본 사람이 "그 건물이다" 할 수준. 주변은 간단히.

## 팀 배정
- A (전통 사찰·마을): `daeheungsa` 대흥사(두륜산, 금당천 남북 원 구획) · `jikjisa` 직지사(황악산) · `ssanggyesa` 쌍계사(지리산 계곡, 계단식 가람) · `hangae` 성주 한개마을(영취산 아래 고택·흙돌담)
- B (현대 문화 시설): `hyundaicard` 현대카드 디자인 라이브러리(가회동) · `hangeulmuseum` 국립한글박물관(용산 박물관 단지) · `motorstudio` 현대 모터스튜디오 고양(델루간 마이슬) · `suncheonmiracle` 순천 기적의도서관(정기용)
- C (도시 구조물·고층): `haeundaeipark` 해운대 아이파크(리베스킨트 돛 3동) · `neatt` 동북아무역타워(송도, 305 m) · `daegustadium` 대구스타디움(지붕 막구조) · `yeongdobr` 영도대교(도개교, 1934 / 2013 복원)
