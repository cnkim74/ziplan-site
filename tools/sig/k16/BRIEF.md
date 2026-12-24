# K16 — 한국 정교 모형 16차 (Q51, 2026-12-25)

기본 규칙은 `tools/sig/k6/BRIEF.md`를 그대로 따른다(1~5절 전부 먼저 읽어라). 경로만 k6 → k16으로 바꿔 읽어라:
- 작업 폴더 `/home/claude/work/k16/<팀>/`, 패치 `/home/claude/work/k16/<팀>.js`, 보고서 `/home/claude/work/k16/<팀>_report.md`
- 렌더: `/home/claude/work/render.sh /home/claude/work/k16/<팀>.js <ids> thumb,eye,aerial,jiteye,jitaerial /home/claude/work/k16/<팀>/out/r1-` (출력 prefix는 반드시 절대 경로)
- 서버 8861(저장소 루트)은 이미 떠 있음. 끄거나 새로 띄우지 말 것. `pkill -f` 금지. 브라우저는 render.sh로만(동시 2개 세마포어 — 세 팀이 나눠 쓰므로 기다릴 수 있음). 컨테이너 메모리 7GB, CPU 2개 — 렌더는 한 번에 2~4채씩.
- 직전 회차 브리프 `tools/sig/k12~k15/BRIEF.md`의 주의 사항을 모두 지켜라: 원점 기본 나무 숨기기, TDZ(`for(const [x,z,w,d] of [[…d…]])` 금지), 헬퍼 사본 첫 줄(`const T=K.T; …`) 빠뜨리지 않기, 항목은 앞 공백 1칸(` id:{dims…`), thumb 힌트(높은 탑은 r를 높이의 0.6~0.8배), 공공 조형물·간판 글자·브랜드 로고 금지, `geometry.applyQuaternion` 대신 `applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(q))`, `K.M.people` 없음(쓰지 말 것).
- 최신 보고서 `tools/sig/k15/*_report.md`를 먼저 읽고 같은 방식(parts + kit.js + gen.js로 src 생성)으로 만들면 빠르다. 키트는 crit.html의 기존 항목 build에서 떼어 와라(예: A는 `gyeongpodae`/`jukseoru`/`hanbyeokru`/`changuimun`, B는 `yongsomak`/`hirotsu`/`busanprovcap`/`gongseri`, C는 `gttower`/`poscocenter`/`yumin`/`jangchung`).
- 참고 항목(`grep -n "^ <id>:{dims" crit.html`): 누각·성문 → `gyeongpodae`·`jukseoru`·`changuimun`·`pungnammun`·`hwaseong`·`hanbyeokru` / 근대 → `yongsomak`·`gongseri`·`busanprovcap`·`shinsegae`·`yakhyeon`·`mokpoconsulate`·`gunsanbank` / 현대 → `gttower`·`poscocenter`·`yumin`·`jongnotower`·`kyobogwang`·`louisvuitton`(게리, 파리).
- **이번 12채는 아틀라스 BLD에 방금 새로 넣은 항목**이다(사진은 baegyangsa만, 값은 기억으로 넣은 임시값). `grep -n '\["<id>"' /home/claude/ziplan-site/crit.html`로 확인하고, 출처로 검증해 틀리거나 '미상'인 것(이름·설계자·연도·한 줄·단어)은 보고서 첫머리 "BLD 고칠 것" 표에 [id, 필드, 지금 값, 고칠 값, 출처]로 적어라. BLD는 내가 고친다(crit.html 직접 수정 금지). 연도 문자열에 '세기'는 쓰지 말 것(파서가 세기로 읽음). 단어는 BLD에 이미 쓰이는 단어만.
- 팀당 4채, 시간 예산 약 2시간. 어설픈 모형은 넣지 말고 완성한 것만 패치에(못 한 것은 보고서에 이유).
- 건물 정면(주 입구 또는 가장 알려진 면)이 +z. eye 힌트로 사람 눈높이에서 그 건물이라고 알아볼 시점을. 넓게 퍼진 모형은 thumb 힌트.

## 팀 배정
- A (전통): `paldalmun` 수원 화성 팔달문(1796, 남문 — 반원 옹성·2층 문루 우진각/중층 지붕·홍예 석축·양옆 성벽 일부; 지금은 양옆 성벽이 끊기고 로터리 가운데 — 이 현재 모습을 기준으로, 주변 도로·상가는 낮은 덩어리로) · `baegyangsa` 장성 백양사 쌍계루(두 계곡이 만나는 못가 누각, 정면 3칸·측면 2칸? 팔작 2층 — 칸수·연도 확인, 못에 비친 모습, 뒤 백학봉 흰 바위 봉우리가 상징, 돌다리) · `woljeonggyo` 경주 월정교(남천 위 지붕 덮은 다리, 2018 복원 — 길이 약 66 m·폭·교각 수·양 끝 문루 확인, 교각은 돌, 위는 단청 목조 회랑) · `saseongam` 구례 사성암(오산 절벽에 긴 기둥을 세워 붙인 약사전(유리광전) — 절벽 바위·기둥 길이 확인, 아래 섬진강 쪽 조망)
- B (근대): `jungnimdong` 춘천 죽림동 주교좌성당(1956 석조 — 설계자·재료·종탑 확인, 언덕 위) · `mokpodongcheok` 목포 구 동양척식주식회사 목포지점(1921, 2층 석조 — 정면 구성·아치 현관 확인, 지금 목포근대역사관 2관, 유달산 아래) · `baekjehospital` 부산 구 백제병원(1922, 5층 벽돌 — 1927 증축 여부·층수·용도 변천 확인, 초량 거리 모서리) · `daegujeil` 대구제일교회 옛 예배당(남성로, 1933 붉은 벽돌 + 종탑(1937?) — 연도·설계자 확인, 약전골목, 지금 역사관)
- C (현대): `urbanhive` 어반하이브(2008, 김인철 — 원형 구멍 수천 개 노출 콘크리트 외피가 구조, 17층? 확인, 강남역 사거리 모서리) · `lgtwin` LG 트윈타워(1987, 여의도 — 설계자(SOM?·창조건축?)·층수 34·높이 약 143 m 확인, 금빛 유리 두 동 + 저층부, 한강 쪽) · `lvmaison` 루이 비통 메종 서울(2019, 프랭크 게리 — 청담동 압구정로, 아래 돌 상자 + 위 유리 돛(동래학춤·수원 화성 모티브라는 설명 확인), 로고·간판 금지) · `anyangpavilion` 안양 파빌리온(2006 알바로 시자, 안양예술공원 — 곡면 흰 콘크리트 지붕 하나·삼각에 가까운 평면 확인, 계곡·숲)
