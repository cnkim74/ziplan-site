# K17 — 한국 정교 모형 17차 (Q54, 2026-12-28)

기본 규칙은 `tools/sig/k6/BRIEF.md`를 그대로 따른다(1~5절 전부 먼저 읽어라). 경로만 k6 → k17로 바꿔 읽어라:
- 작업 폴더 `/home/claude/work/k17/<팀>/`, 패치 `/home/claude/work/k17/<팀>.js`, 보고서 `/home/claude/work/k17/<팀>_report.md`
- 렌더: `/home/claude/work/render.sh /home/claude/work/k17/<팀>.js <ids> thumb,eye,aerial,jiteye,jitaerial /home/claude/work/k17/<팀>/out/r1-` (출력 prefix는 반드시 절대 경로)
- 서버 8861(저장소 루트)은 이미 떠 있음. 끄거나 새로 띄우지 말 것. `pkill -f` 금지. 브라우저는 render.sh로만(동시 2개 세마포어 — 세 팀이 나눠 쓰므로 기다릴 수 있음). 컨테이너 메모리 7GB, CPU 2개 — 렌더는 한 번에 2~4채씩.
- 직전 회차 브리프 `tools/sig/k12~k16/BRIEF.md`의 주의 사항을 모두 지켜라: 원점 기본 나무 숨기기, TDZ(`for(const [x,z,w,d] of [[…d…]])` 금지), 헬퍼 사본 첫 줄(`const T=K.T; …`) 빠뜨리지 않기, 항목은 앞 공백 1칸(` id:{dims…`), thumb 힌트(높은 탑은 r를 높이의 0.6~0.8배), 공공 조형물·간판 글자·브랜드 로고 금지, `geometry.applyQuaternion` 대신 `applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(q))`, `K.M.people` 없음(쓰지 말 것).
- 최신 보고서 `tools/sig/k16/*_report.md`를 먼저 읽고 같은 방식(parts + kit.js + gen.js로 src 생성)으로 만들면 빠르다. 키트는 crit.html의 기존 항목 build에서 떼어 와라(예: A는 `paldalmun`/`baegyangsa`/`gyeongpodae`/`jukseoru`, B는 `jungnimdong`/`mokpodongcheok`/`baekjehospital`/`daegujeil`, C는 `urbanhive`/`lgtwin`/`anyangpavilion`/`jangchung`).
- **이번 12채는 아틀라스 BLD에 방금 새로 넣은 항목**이다(사진 없음, 값은 기억으로 넣은 임시값 — 설계자 '미상'이 많음). `grep -n '\["<id>"' /home/claude/ziplan-site/crit.html`로 확인하고, 출처로 검증해 틀리거나 '미상'인 것(이름·설계자·연도·한 줄·단어)은 보고서 첫머리 "BLD 고칠 것" 표에 [id, 필드, 지금 값, 고칠 값, 출처]로 적어라. BLD는 내가 고친다(crit.html 직접 수정 금지). 연도 문자열에 '세기'는 쓰지 말 것. 단어는 BLD에 이미 쓰이는 단어만.
- 팀당 4채, 시간 예산 약 2시간. 어설픈 모형은 넣지 말고 완성한 것만 패치에(못 한 것은 보고서에 이유). 자료가 너무 없어 형태를 알 수 없으면 그 채는 빼고 보고서에 적어라.
- 건물 정면(주 입구 또는 가장 알려진 면)이 +z. eye 힌트로 사람 눈높이에서 그 건물이라고 알아볼 시점을. 넓게 퍼진 모형은 thumb 힌트.

## 팀 배정
- A (전통): `jeonjugaeksa` 전주 객사 풍패지관(주관 + 좌우 익헌, 주관 맞배·익헌 팔작? — 칸수·지붕·창건 연도(1471 설 확인)·국보/보물 지정 확인, 지금 동익헌·서익헌 복원 상태, 도심 객사길 쪽) · `unmunsa` 청도 운문사(대웅보전(보물)·만세루·처진소나무(천연기념물)·넓은 마당·호거산 — 핵심 마당 구간만) · `chilgung` 서울 칠궁(육상궁 등 사당들이 담으로 나뉜 작은 일곽, 냉천정·자연 — 배치 확인, 청와대 옆) · `museom` 영주 무섬마을(내성천 물돌이·모래톱·외나무다리·ㅁ자 고택 몇 채·초가 — 마을 핵심 부분, 분위기 재현이면 보고서에 명시)
- B (근대): `dongguksa` 군산 동국사(1913? 일본식 사찰 대웅전 — 가파른 팔작 지붕·외벽 창 많음, 뒤 대나무 숲, 국가등록문화유산) · `simpson` 이화여고 심슨기념관(1915, 붉은 벽돌 2층+지하? — 정면 구성 확인, 지금 이화박물관) · `ganggyeonghanil` 강경 구 한일은행 강경지점(1913? 붉은 벽돌 — 정면·층수 확인, 지금 강경역사관) · `cheorwonparty` 철원 노동당사(1946, 3층 철근콘크리트+벽돌 폐허 — 총탄 자국, 뒤가 무너진 상태 확인)
- C (현대): `jayucenter` 자유센터(1964 김수근 — 앞으로 치켜든 큰 콘크리트 처마 지붕·기둥, 남산, 옆 타워호텔은 배경 덩어리) · `bukseoulmoa` 서울시립 북서울미술관(2013 — 설계자 확인, 공원 경사에 묻힌 낮은 덩어리·긴 수평 지붕) · `sangsangmadang` KT&G 상상마당 홍대(2007 — 설계자 확인(배대용? 확인), 정면 노출 콘크리트 띠가 가로지르는 모서리 건물) · `bexco` 부산 벡스코(2001 제1전시장 — 설계자·지붕 형태 확인, 2012 제2전시장·오디토리움은 배경 덩어리로)
