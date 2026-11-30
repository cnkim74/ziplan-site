// 전체 점검: node sweep_all.js <port> <outdir> [widths=1440,390,360]
// 라우트마다 pageerror·console error·가로 넘침·깨진 로컬 이미지·작은 터치 영역(폰)·첫 화면 스크린샷
// + 핵심 요소 폭 검사(D0): 작업대 방의 .wb .two 칸이 그리드 칸의 90% 이상인지, #sheet가 제 칸의 90% 이상인지,
//   주 도구(WB_MAIN)가 100×100px 이상 보이는지 — 실패하면 errors에 'layout'으로 넣는다.
//   음성 테스트: WB_BREAK=1이면 B1 버그(.wb .in{margin:0 auto})를 일부러 넣어 검사가 잡는지 본다.
const { chromium } = require('playwright');
const path = require('path');
const port = process.argv[2] || 8871;
const out = process.argv[3] || '.';
const WS = (process.argv[4] || '1440,390,360').split(',').map(Number);
const TLIB = path.join(__dirname, '../sig/three.min.js');
// 작업대 방별 주 도구(하나라도 기준을 넘으면 통과)
const WB_MAIN = { site: ['#siteBox svg', '#siteBox'], concept: ['#clV3 canvas', '#clV3', '#cCards'], drawing: ['#zBox svg', '#zBox'], model: ['#massBox svg', '#massBox'], panel: ['#sheet'] };
const ROUTES = process.env.ROUTES ? process.env.ROUTES.split(',') : ['home', 'atlas', 'travel', 'dna', 'zipcode', 'room', 'plan3d', 'flow', 'site', 'concept', 'drawing', 'model', 'panel', 'learn', 'library', 'portfolio', 'contests', 'plaza', 'studio', 'guide', 'pricing'];
(async () => {
  const br = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const rep = {};
  for (const w of WS) {
    const mob = w < 800;
    const ctx = await br.newContext({ viewport: { width: w, height: mob ? 800 : 900 }, isMobile: mob, hasTouch: mob });
    const pg = await ctx.newPage();
    let cur = 'boot'; const errs = [];
    pg.on('pageerror', e => errs.push([cur, 'pageerror', e.message.slice(0, 220)]));
    pg.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR/.test(m.text())) errs.push([cur, 'console', m.text().slice(0, 220)]); });
    pg.on('requestfailed', r => { const u = r.url(); if (u.startsWith('http://localhost') ) errs.push([cur, 'reqfail', u.slice(0, 160)]); });
    pg.on('response', r => { const u = r.url(); if (u.startsWith('http://localhost') && r.status() >= 400) errs.push([cur, 'http' + r.status(), u.slice(0, 160)]); });
    await pg.route('**/*', r => { const u = r.request().url(); if (/three(\.min)?\.js/.test(u)) return r.fulfill({ path: TLIB, contentType: 'text/javascript' }); if (/html2canvas|liquid-glass|nav-glass/.test(u)) return r.abort(); if (u.startsWith('http://localhost')) return r.continue(); return r.abort(); });
    if (process.env.WB_BREAK) await pg.addInitScript(() => document.addEventListener('DOMContentLoaded', () => { const st = document.createElement('style'); st.textContent = '.wb .in{max-width:1180px;margin:0 auto}'; document.head.appendChild(st); }));
    await pg.goto(`http://localhost:${port}/#home`, { waitUntil: 'domcontentloaded', timeout: 120000 });
    await pg.waitForTimeout(3500);
    rep[w] = {};
    for (const rt of ROUTES) {
      cur = rt;
      await pg.evaluate(r => { location.hash = r; window.scrollTo(0, 0); }, rt);
      await pg.waitForTimeout(1600);
      // 끝까지 한 번 스크롤(지연 그림 채우기)
      await pg.evaluate(async () => { const H = document.documentElement.scrollHeight; for (let y = 0; y < H; y += innerHeight * 0.9) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0, 0); });
      await pg.waitForTimeout(700);
      const st = await pg.evaluate(mob => {
        const de = document.documentElement;
        const view = document.querySelector('#view-' + location.hash.slice(1).split('?')[0]) || document.body;
        const over = de.scrollWidth > innerWidth + 1;
        // 넘치는 요소 찾기
        const wide = [];
        if (over) for (const el of view.querySelectorAll('*')) { const r = el.getBoundingClientRect(); if (r.right > innerWidth + 2 && r.width > 0 && getComputedStyle(el).position !== 'fixed') { wide.push((el.id ? '#' + el.id : '') + '.' + (el.className && el.className.baseVal === undefined ? String(el.className).split(' ').slice(0, 2).join('.') : '') + '<' + el.tagName + '> ' + Math.round(r.right)); if (wide.length > 6) break; } }
        const broken = [...view.querySelectorAll('img')].filter(i => i.complete && i.naturalWidth === 0 && i.src && i.src.startsWith(location.origin) && i.offsetParent).map(i => i.getAttribute('src').slice(0, 80)).slice(0, 5);
        let small = [];
        if (mob) for (const el of view.querySelectorAll('a[href],button,[role=button],input,select,summary')) { if (!el.offsetParent) continue; const r = el.getBoundingClientRect(); if (r.width === 0) continue; if (r.height < 30 && r.width < 30 || r.height < 24) { const t = (el.textContent || el.getAttribute('aria-label') || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 24); small.push(t + ' ' + Math.round(r.width) + 'x' + Math.round(r.height)); } }
        const noalt = [...view.querySelectorAll('img')].filter(i => i.offsetParent && !i.hasAttribute('alt')).length;
        const h1 = view.querySelectorAll('h1').length;
        return { over, wide, broken, small: small.slice(0, 8), nsmall: small.length, noalt, h1, title: document.title, H: de.scrollHeight };
      }, mob);
      if (WB_MAIN[rt]) {
        // 주 도구가 늦게 그려질 수 있어 한 번 보이게 스크롤한 뒤 잰다
        await pg.evaluate(sels => { for (const s of sels) { const e = document.querySelector('#view-' + location.hash.slice(1).split('?')[0] + ' ' + s); if (e) { e.scrollIntoView({ block: 'center' }); break; } } }, WB_MAIN[rt]);
        await pg.waitForTimeout(1500);
        st.layout = await pg.evaluate(sels => {
          const view = document.querySelector('#view-' + location.hash.slice(1).split('?')[0]);
          const bad = [], info = [];
          const px = v => v.split(' ').map(parseFloat).filter(n => !isNaN(n));
          for (const two of view.querySelectorAll('.wb .two')) {
            if (!two.offsetParent) continue;
            const cols = px(getComputedStyle(two).gridTemplateColumns);
            const kids = [...two.children].filter(k => k.offsetParent || getComputedStyle(k).position === 'sticky');
            kids.forEach((k, i) => {
              const track = cols[i % cols.length] || two.clientWidth;
              const r = k.getBoundingClientRect().width;
              info.push(Math.round(r) + '/' + Math.round(track));
              if (r < track * 0.9) bad.push('.two 칸 ' + (i + 1) + ' 폭 ' + Math.round(r) + 'px < 칸 ' + Math.round(track) + 'px의 90%');
              // 칸 안의 바로 아래 블록(예: .sheet-wrap)도 칸 폭을 채워야 한다
              for (const c of k.children) {
                const cs = getComputedStyle(c);
                if (!c.offsetParent && cs.position !== 'sticky') continue;
                if (cs.display !== 'block' || cs.float !== 'none' || /inline/.test(cs.display)) continue;
                const cw = c.getBoundingClientRect().width;
                const ks = getComputedStyle(k), inner = k.clientWidth - parseFloat(ks.paddingLeft) - parseFloat(ks.paddingRight);
                if (cw > 0 && cw < inner * 0.9) bad.push('.two 칸 ' + (i + 1) + ' 안 <' + c.tagName.toLowerCase() + (c.className ? '.' + String(c.className).split(' ')[0] : '') + '> 폭 ' + Math.round(cw) + 'px < 칸 안쪽 ' + Math.round(inner) + 'px의 90%');
              }
            });
          }
          const sh = view.querySelector('#sheet');
          if (sh) {
            const cell = sh.closest('.two > *');
            const sw = sh.getBoundingClientRect().width, cw = cell ? cell.getBoundingClientRect().width : 0;
            info.push('sheet ' + Math.round(sw) + '/' + Math.round(cw));
            if (cell && sw < cw * 0.9) bad.push('#sheet 폭 ' + Math.round(sw) + 'px < 칸 ' + Math.round(cw) + 'px의 90%');
          }
          let main = null;
          for (const s of sels) {
            const e = view.querySelector(s); if (!e) continue;
            const r = e.getBoundingClientRect(); const vis = e.offsetParent !== null || getComputedStyle(e).position === 'fixed';
            const ok = vis && r.width >= 100 && r.height >= 100;
            main = s + ' ' + Math.round(r.width) + 'x' + Math.round(r.height) + (vis ? '' : ' (숨김)');
            if (ok) { main += ' ✓'; break; }
          }
          if (!main || !/✓$/.test(main)) bad.push('주 도구 ' + (main || sels.join('|') + ' 없음') + ' — 100×100px 미만');
          info.push('main ' + main);
          return { ok: bad.length === 0, bad, info };
        }, WB_MAIN[rt]);
        if (!st.layout.ok) st.layout.bad.forEach(b => errs.push([rt, 'layout', b]));
      }
      rep[w][rt] = st;
      try { await pg.screenshot({ path: `${out}/r-${w}-${rt}.png`, timeout: 30000 }); } catch (e) {}
    }
    rep[w].errors = errs;
    await ctx.close();
  }
  await br.close();
  console.log(JSON.stringify(rep, null, 1));
  // 요약: layout 실패가 있으면 종료 코드 1
  const lay = Object.values(rep).flatMap(r => (r.errors || []).filter(e => e[1] === 'layout'));
  console.error('layout 검사: ' + (lay.length ? lay.length + '건 실패' : '통과'));
  if (lay.length) process.exitCode = 1;
})();
