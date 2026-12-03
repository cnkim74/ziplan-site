# K9 — 한국 정교 모형 9차 (Q30, 2026-12-04)

기본 규칙은 `tools/sig/k6/BRIEF.md`를 그대로 따른다. 경로만 k6 → k9로 바꿔 읽어라:
- 작업 폴더 `/home/claude/work/k9/<팀>/`, 패치 `/home/claude/work/k9/<팀>.js`, 보고서 `/home/claude/work/k9/<팀>_report.md`
- 렌더: `/home/claude/work/render.sh /home/claude/work/k9/<팀>.js <ids> thumb,eye,aerial,jiteye,jitaerial /home/claude/work/k9/<팀>/out/r1-` (출력 prefix는 반드시 절대 경로)
- 서버 8861(저장소 루트)은 이미 떠 있음. 끄거나 새로 띄우지 말 것. `pkill -f` 금지. 브라우저는 render.sh로만(동시 2개 세마포어 — 세 팀이 나눠 쓰므로 기다릴 수 있음).
- 참고할 최신 항목: K8(`jemulpoclub`·`sweetshouse`·`chusahall`·`kimokgil`·`jinjumuseum`·`lgartscenter`·`seosomun`·`writingmuseum`·`f1963`), K7(`sema`·`bumingwan`·`kukje`·`chimgyeru`·`gakyeonsa`) — 보고서 `tools/sig/k8/{A,B,C}_report.md`, `tools/sig/k7/*_report.md`의 요령을 먼저 읽어라.
- 팀당 4채, 시간 예산 약 2시간. 어설픈 모형은 넣지 말고 완성한 것만 패치에.
- 모든 건물은 BLD에 이미 있다(`grep -n '\["<id>"' crit.html`). 연도·설계자가 출처와 다르면 보고서에 적어라.
- 렌더러가 SIGB.build 전에 원점에 기본 나무 한 그루를 K.life에 넣는다 — 원점이 마당·건물 안이면 build 첫머리에서 숨길 것.
- `for(const [x,z,w,d] of [[…d…]])`처럼 반복 변수와 같은 이름을 배열 식에 쓰면 TDZ 오류 — pgBuild가 경고로 삼켜 뒤 코드만 빠지니 조심.
- 항목은 앞 공백 1칸으로 시작(` id:{dims…`) — 다른 도구가 `^ id:{` 패턴을 쓴다.
- 크기 맞추기: 건물 실루엣·층수·재료 색·대표 요소가 사진을 본 사람이 "그 건물이다" 할 수준. 주변은 간단히.
