# K13 — 한국 정교 모형 13차 (Q42, 2026-12-16)

기본 규칙은 `tools/sig/k6/BRIEF.md`를 그대로 따른다(1~5절 전부 먼저 읽어라). 경로만 k6 → k13으로 바꿔 읽어라:
- 작업 폴더 `/home/claude/work/k13/<팀>/`, 패치 `/home/claude/work/k13/<팀>.js`, 보고서 `/home/claude/work/k13/<팀>_report.md`
- 렌더: `/home/claude/work/render.sh /home/claude/work/k13/<팀>.js <ids> thumb,eye,aerial,jiteye,jitaerial /home/claude/work/k13/<팀>/out/r1-` (출력 prefix는 반드시 절대 경로)
- 서버 8861(저장소 루트)은 이미 떠 있음. 끄거나 새로 띄우지 말 것. `pkill -f` 금지. 브라우저는 render.sh로만(동시 2개 세마포어 — 세 팀이 나눠 쓰므로 기다릴 수 있음). 컨테이너 메모리 7GB.
- 직전 회차 브리프 `tools/sig/k12/BRIEF.md`의 주의 사항(원점 기본 나무 숨기기, TDZ, 헬퍼 사본 첫 줄, 앞 공백 1칸, thumb 힌트, 조형물·간판 금지)을 모두 지켜라. 최신 보고서 `tools/sig/k12/*_report.md`, `tools/sig/k11/*_report.md`를 먼저 읽고 같은 방식(parts/head·body + kit + gen.js)으로 만들면 빠르다.
- 참고 항목(`grep -n "^ <id>:{dims" crit.html`): 한옥 큰 전각·객사 → `gwandeokjeong`·`gyeonggijeon`·`dongmyo`·`chokseongnu`·`yeongnamnu`·`geunjeongjeon` / 탑·석조 → `gameunsa`·`cheomseong`·`mireuksa` / 근대 → `seokjojeon`·`dongnimmun`·`koreauniv`·`jungmyeongjeon` / 돔·경기장 → `gocheok`·`olympicstadium`·`seoulwcs` / 고층 → `tradetower`·`neatt`·`haeundaeipark`·`lotte`·`63bldg`·`nseoultower`·`busantower`.
- **이번 12채는 아틀라스 BLD에 방금 새로 넣은 항목**이다(사진 없음, 값은 내가 기억으로 넣은 임시값). `grep -n '\["<id>"' /home/claude/ziplan-site/crit.html`로 확인하고, 출처로 검증해 틀리거나 '미상'인 것(설계자·연도·한 줄·단어)은 보고서 첫머리 "BLD 고칠 것" 표에 [id, 필드, 지금 값, 고칠 값, 출처]로 적어라. BLD는 내가 고친다(crit.html 직접 수정 금지).
- 팀당 4채, 시간 예산 약 2시간. 어설픈 모형은 넣지 말고 완성한 것만 패치에(못 한 것은 보고서에 이유).
- 건물 정면(주 입구 또는 가장 알려진 면)이 +z. eye 힌트로 사람 눈높이에서 그 건물이라고 알아볼 시점을.

## 팀 배정
- A (전통 객사·탑): `jinnamgwan` 여수 진남관(정면 15칸·측면 5칸 단층 팔작, 기둥 68개, 높은 기단, 2015~ 해체 보수 뒤 모습 기준 — 보수 완료 시점 확인, 언덕 위·여수 앞바다 방향) · `sebyeonggwan` 통영 세병관(정면 9칸·측면 5칸 단층 팔작, 벽 없이 트인 마루, 통제영 지과문·망일루 등은 덩어리로, 언덕 아래 통영항) · `tapgol` 탑골공원과 원각사지 십층석탑(대리석 10층탑 약 12 m를 유리 보호각 안에, 팔각정, 삼일문, 공원 담·나무, 둘레 종로 도시는 간단히 — 보호각 형태 확인) · `imyeonggwan` 강릉 임영관 삼문(객사문, 정면 3칸 맞배 주심포·배흘림, 뒤로 복원된 임영관 전대청·동대청 등은 덩어리로, 강릉 도심)
- B (근대·현대 공공): `folkmuseum` 국립민속박물관(옛 국립중앙박물관, 법주사 팔상전을 본뜬 5층 목탑형 탑·불국사 청운교/백운교·금산사 미륵전 등 전통 건축 요소를 콘크리트로 — 실제 조합 확인, 경복궁 동북쪽 마당) · `kspodome` KSPO DOME 올림픽 체조경기장(케이블 돔 지름·높이 확인, 2018 리모델링 외관, 올림픽공원) · `ujeong` 우정총국(정면 5칸·측면 3칸 팔작 한옥 — 실제 칸수 확인, 조계사 옆) · `dondeokjeon` 덕수궁 돈덕전(2023 재건 모습, 2층 서양식·아치·탑, 석조전 뒤 배치)
- C (고층): `lct` 해운대 엘시티(랜드마크타워 411.6 m 101층 + 주거동 2개 85층, 해변·동백섬 쪽은 간단히, 설계자 확인) · `parkone` 파크원(타워1 333 m 69층·타워2 256 m 53층, 붉은 메가 프레임, 현대백화점·호텔 동, RSHP 설계·국내 협력 확인) · `ifcseoul` IFC 서울(오피스 세 동 + 콘래드 호텔, 유리 지붕 몰 입구, 층수·높이 확인) · `daegu83` 대구 83타워(옛 우방타워, 202 m 전망 탑, 두류공원 언덕·이월드 — 설계자 확인)
