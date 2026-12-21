# K15 — 한국 정교 모형 15차 (Q48, 2026-12-22)

기본 규칙은 `tools/sig/k6/BRIEF.md`를 그대로 따른다(1~5절 전부 먼저 읽어라). 경로만 k6 → k15로 바꿔 읽어라:
- 작업 폴더 `/home/claude/work/k15/<팀>/`, 패치 `/home/claude/work/k15/<팀>.js`, 보고서 `/home/claude/work/k15/<팀>_report.md`
- 렌더: `/home/claude/work/render.sh /home/claude/work/k15/<팀>.js <ids> thumb,eye,aerial,jiteye,jitaerial /home/claude/work/k15/<팀>/out/r1-` (출력 prefix는 반드시 절대 경로)
- 서버 8861(저장소 루트)은 이미 떠 있음. 끄거나 새로 띄우지 말 것. `pkill -f` 금지. 브라우저는 render.sh로만(동시 2개 세마포어 — 세 팀이 나눠 쓰므로 기다릴 수 있음). 컨테이너 메모리 7GB.
- 직전 회차 브리프 `tools/sig/k12/BRIEF.md`·`tools/sig/k13/BRIEF.md`·`tools/sig/k14/BRIEF.md`의 주의 사항을 모두 지켜라: 원점 기본 나무 숨기기, TDZ(`for(const [x,z,w,d] of [[…d…]])` 금지), 헬퍼 사본 첫 줄(`const T=K.T; …`) 빠뜨리지 않기, 항목은 앞 공백 1칸(` id:{dims…`), thumb 힌트(높은 탑은 r를 높이의 0.6~0.8배), 공공 조형물·간판 글자 금지, `geometry.applyQuaternion` 대신 `applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(q))`, `K.M.people` 없음(쓰지 말 것).
- 최신 보고서 `tools/sig/k14/*_report.md`를 먼저 읽고 같은 방식(parts + kit.js + gen.js로 src 생성)으로 만들면 빠르다. k14 작업 폴더는 이 컨테이너에 없으니 kit는 crit.html의 기존 항목 build에서 다시 떼어 와라(예: A는 `jukseoru`/`imyeonggwan` build 앞부분 키트, B는 `gongseri`/`salvationarmy`, C는 `seoulsquare`/`bifc`/`tribowl`).
- 참고 항목(`grep -n "^ <id>:{dims" crit.html`): 누각·전각 → `jukseoru`·`hanbyeokru`·`chokseongnu`·`ssangbongsa`·`beopjusa`·`hwaeomsa` / 근대 → `gongseri`·`salvationarmy`·`yongsanhospital`·`jeonggwanheon`·`yakhyeon`·`seoullib`·`bokmuseum` / 현대 → `seoulsquare`·`kyobogwang`·`bifc`·`tribowl`·`kspodome`·`jongnotower`·`kspodome`.
- **이번 12채는 아틀라스 BLD에 방금 새로 넣은 항목**이다(사진 없음, 값은 기억으로 넣은 임시값). `grep -n '\["<id>"' /home/claude/ziplan-site/crit.html`로 확인하고, 출처로 검증해 틀리거나 '미상'인 것(이름·설계자·연도·한 줄·단어)은 보고서 첫머리 "BLD 고칠 것" 표에 [id, 필드, 지금 값, 고칠 값, 출처]로 적어라. BLD는 내가 고친다(crit.html 직접 수정 금지). 연도 문자열에 '세기'는 쓰지 말 것(파서가 세기로 읽음).
- 팀당 4채, 시간 예산 약 2시간. 어설픈 모형은 넣지 말고 완성한 것만 패치에(못 한 것은 보고서에 이유).
- 건물 정면(주 입구 또는 가장 알려진 면)이 +z. eye 힌트로 사람 눈높이에서 그 건물이라고 알아볼 시점을.

## 팀 배정
- A (전통): `gyeongpodae` 강릉 경포대(경포호 북쪽 언덕, 정면 6칸?·측면 5칸 팔작 큰 누각 — 칸수·마루 단 차이·창건/중건 연도 확인, 2019 보물, 호수·송림) · `muryangsa` 부여 무량사 극락전(겉 2층·안 통층 불전, 정면 5칸·측면 4칸 — 확인, 앞 오층석탑·석등, 만수산 숲) · `mihwangsa` 해남 미황사 대웅보전(정면 3칸·측면 3칸 다포 팔작, 단청이 바랜 나무, 뒤 달마산 바위 능선이 상징 — 중창 연도 확인, 높은 석축 위) · `silleuksa` 여주 신륵사(남한강 바위 위 정자 강월헌, 다층전탑(벽돌탑), 조사당, 극락보전 — 대표 구간만, 강물)
- B (근대): `yongsomak` 원주 용소막성당(1915, 붉은 벽돌·뾰족 종탑 — 설계자(시잘레 신부?) 확인, 언덕·느티나무) · `hirotsu` 군산 신흥동 일본식 가옥(히로쓰 가옥, 1925, 2층 목조 일본식 주택 두 동 + 정원·석등 — 이름·연도 확인) · `busanprovcap` 부산 임시수도기념관(1926 경남도지사 관사, 붉은 벽돌 2층·박공·반목조 — 확인, 피란 대통령 관저, 언덕·정원) · `shinsegae` 신세계백화점 본점 옛 건물(1930 미쓰코시 경성점, 르네상스풍 석조 외관·모서리, 지금 명품관 — 설계자 확인, 명동·한국은행 앞 광장; 2005 뒤쪽 신관은 회색 덩어리로만)
- C (현대): `jangchung` 장충체육관(1963, 김정수 — 확인, 지름 약 80 m 돔, 2015 리모델링 뒤 외관) · `poscocenter` 포스코센터(1995, 테헤란로, 높이 다른 두 동 + 가운데 아트리움 — 설계자(간삼?)·층수 확인) · `yumin` 유민미술관(옛 지니어스 로사이, 2008 안도 다다오, 섭지코지 — 진입로 돌담·물 정원·콘크리트 상자, 바다와 성산일출봉 방향; 2017 이름 바뀜 확인) · `gttower` GT타워 이스트(2011, 서초 강남대로, 층마다 물결치는 유리 띠 — 설계자(Architecten Consort)·층수·높이 확인)
