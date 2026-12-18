# K14 — 한국 정교 모형 14차 (Q45, 2026-12-19)

기본 규칙은 `tools/sig/k6/BRIEF.md`를 그대로 따른다(1~5절 전부 먼저 읽어라). 경로만 k6 → k14로 바꿔 읽어라:
- 작업 폴더 `/home/claude/work/k14/<팀>/`, 패치 `/home/claude/work/k14/<팀>.js`, 보고서 `/home/claude/work/k14/<팀>_report.md`
- 렌더: `/home/claude/work/render.sh /home/claude/work/k14/<팀>.js <ids> thumb,eye,aerial,jiteye,jitaerial /home/claude/work/k14/<팀>/out/r1-` (출력 prefix는 반드시 절대 경로)
- 서버 8861(저장소 루트)은 이미 떠 있음. 끄거나 새로 띄우지 말 것. `pkill -f` 금지. 브라우저는 render.sh로만(동시 2개 세마포어 — 세 팀이 나눠 쓰므로 기다릴 수 있음). 컨테이너 메모리 7GB.
- 직전 회차 브리프 `tools/sig/k12/BRIEF.md`·`tools/sig/k13/BRIEF.md`의 주의 사항을 모두 지켜라: 원점 기본 나무 숨기기, TDZ(`for(const [x,z,w,d] of [[…d…]])` 금지), 헬퍼 사본 첫 줄(`const T=K.T; …`) 빠뜨리지 않기, 항목은 앞 공백 1칸(` id:{dims…`), thumb 힌트(높은 탑은 r를 높이의 0.6~0.8배), 공공 조형물·간판 글자 금지, `geometry.applyQuaternion` 대신 `applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(q))`.
- 최신 보고서 `tools/sig/k13/*_report.md`, `tools/sig/k12/*_report.md`를 먼저 읽고 같은 방식(parts/head·body + kit + gen.js로 src 생성)으로 만들면 빠르다.
- 참고 항목(`grep -n "^ <id>:{dims" crit.html`로 시작 줄 찾기): 누각·문루 → `chokseongnu`·`yeongnamnu`·`gwanghallu`·`deokhwiru`·`pungnammun`·`heunginjimun`·`sungnyemun` / 목탑형·사찰 → `beopjusa`·`hwaeomsa`·`jinnamgwan` / 근대 → `seokjojeon`·`jungmyeongjeon`·`dondeokjeon`·`yakhyeon`·`gyesan`·`jeondong`·`oldsnu`·`seoullib` / 고층·오피스 → `tradetower`·`parkone`·`ifcseoul`·`neatt`·`samil`(있으면)·`kyobo` / 곡면 → `ddp`·`someseoul`.
- **이번 12채는 아틀라스 BLD에 방금 새로 넣은 항목**이다(사진 없음, 값은 기억으로 넣은 임시값). `grep -n '\["<id>"' /home/claude/ziplan-site/crit.html`로 확인하고, 출처로 검증해 틀리거나 '미상'인 것(설계자·연도·한 줄·단어)은 보고서 첫머리 "BLD 고칠 것" 표에 [id, 필드, 지금 값, 고칠 값, 출처]로 적어라. BLD는 내가 고친다(crit.html 직접 수정 금지).
- 팀당 4채, 시간 예산 약 2시간. 어설픈 모형은 넣지 말고 완성한 것만 패치에(못 한 것은 보고서에 이유).
- 건물 정면(주 입구 또는 가장 알려진 면)이 +z. eye 힌트로 사람 눈높이에서 그 건물이라고 알아볼 시점을.

## 팀 배정
- A (전통 누각·문): `jukseoru` 삼척 죽서루(오십천 절벽 자연 암반 위, 길이가 다른 기둥 17개 — 그중 일부는 바위 위에 바로 섬, 정면 7칸·측면 2칸 팔작(익공), 2023 국보 승격 확인, 오십천 강물·절벽은 간단히) · `ssangbongsa` 화순 쌍봉사 대웅전(정면·측면 1칸 3층 목탑형 전각, 1984 화재 소실 → 1986 복원, 사찰 마당·주변 숲) · `hanbyeokru` 제천 청풍 한벽루(본루 정면 4칸·측면 3칸 팔작 누각 + 오른쪽에 계단식 맞배 익랑, 1983 충주댐으로 청풍문화재단지에 옮김, 청풍호 쪽) · `changuimun` 서울 창의문(홍예 하나 석축 위 정면 3칸·측면 2칸 우진각 문루, 1741 문루 재건, 양옆 한양도성 성벽 일부, 북악·인왕 사이 고개)
- B (근대): `jeonggwanheon` 덕수궁 정관헌(1900, 앞·옆 베란다 기둥·난간(서양식 철 난간·장식), 안쪽 붉은 벽돌 벽, 지붕 형식 확인, 석조전 북쪽 언덕) · `gongseri` 아산 공세리성당(1922, 붉은 벽돌 고딕 + 종탑, 언덕·큰 나무들, 설계자 드비즈 신부 확인) · `salvationarmy` 구세군 중앙회관(1928, 정동, 붉은 벽돌 2층 + 흰 기둥 포티코, 지금 정동1928 아트센터 — 설계자 확인) · `yongsanhospital` 구 용산철도병원(1928 본관, 붉은 벽돌·스크래치 타일, 가운데 현관 탑부, 2022 용산역사박물관 개관 — 설계자 확인)
- C (현대): `seoulsquare` 서울스퀘어(옛 대우센터빌딩, 1977, 23층 큰 판상형, 2009 리모델링 뒤 정면 LED 미디어 캔버스 — 설계자·층수·크기 확인, 서울역 맞은편) · `kyobogwang` 교보생명빌딩 광화문(1980, 시저 펠리 설계 확인, 짙은 갈색 수평 띠, 22층 안팎 — 층수 확인, 광화문 네거리 모서리) · `bifc` 부산국제금융센터 BIFC(2014, 63층 289 m — 확인, 설계자 확인, 문현 금융단지) · `tribowl` 인천 트라이볼(2010 송도, 수면 위 뒤집은 그릇 3개 — 설계자 확인, 송도 센트럴파크 쪽 물)
