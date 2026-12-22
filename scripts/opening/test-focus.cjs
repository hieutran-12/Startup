// Kiểm tra inert + focus nút mở + khôi phục focus sau khi mở. node scripts/opening/test-focus.cjs  (BASE, mock-api :8000)
const fs = require('fs'); const path = require('path');
const L = require('./test-pilots.cjs');
const { chromium, OUT, PILOTS, sleep, frameOf, waitIdle } = L;
const BASE = process.env.BASE || 'http://localhost:3200';
const R = {};
const rec = (k, v) => { R[k] = v; console.log('•', k, JSON.stringify(v).slice(0, 600)); };
const state = (page) => page.evaluate(() => { const f = document.querySelector('iframe'); const d = f && f.contentDocument; const a = d && d.activeElement; return { parentActive: document.activeElement === f ? 'IFRAME' : document.activeElement && document.activeElement.tagName + '#' + (document.activeElement.id || ''), innerActive: a ? a.tagName + '.' + String(a.className).slice(0, 18) : null, innerInCover: !!(a && a.closest && a.closest('.cdo-root')), inertCount: d ? d.querySelectorAll('[inert]').length : -1 }; });
const where = (page) => page.evaluate(() => { const f = document.querySelector('iframe'); const d = f.contentDocument; const a = d.activeElement; return { parentActive: document.activeElement === f ? 'IFRAME' : document.activeElement.tagName, inner: a.tagName + '.' + String(a.className).slice(0, 20), insideContent: !!a.closest && !a.closest('.cdo-root') && a !== d.body }; });
(async () => {
  const b = await chromium.launch();
  for (const key of PILOTS) {
    const mk = async (o = {}) => { const ctx = await b.newContext({ viewport: { width: 430, height: 900 } }); const page = await ctx.newPage(); if (o.slowCss) await page.route('**/templates/styles/opening.css', async (r) => { await sleep(o.slowCss); r.continue(); }); return { ctx, page }; };
    // 1. Trạng thái idle: nút có focus, nội dung inert, cây trợ năng chỉ còn hộp thoại + nút
    {
      const { ctx, page } = await mk();
      await page.goto(`${BASE}/invitation/t-${key}`, { waitUntil: 'load' }); const fr = await waitIdle(page); await sleep(500);
      const st = await state(page);
      const inertKids = await fr.evaluate(() => [...document.body.children].map((e) => e.tagName + (e.hasAttribute('inert') ? '[inert]' : '') + (e.matches('.cdo-root') ? '(cover)' : '')));
      let aria = null; try { aria = await fr.locator('body').ariaSnapshot(); } catch (e) { aria = 'ERR ' + e.message.slice(0, 80); }
      // Tab 6 lần: focus không bao giờ vào nội dung sau bìa
      const tabs = []; for (let i = 0; i < 6; i++) { await page.keyboard.press('Tab'); tabs.push(await where(page)); }
      // phần tử thêm vào body sau khi bìa mount cũng phải inert (MutationObserver)
      const late = await fr.evaluate(async () => { const b = document.createElement('button'); b.id = 'late'; b.textContent = 'late'; document.body.append(b); await new Promise((r) => setTimeout(r, 50)); return document.getElementById('late').hasAttribute('inert'); });
      rec(key + ':1-idle', { state: st, bodyChildren: inertKids, aria, tabs: tabs.map((t) => (t.insideContent ? 'LEAK:' + t.inner : t.parentActive === 'IFRAME' ? 'cover/body' : 'out:' + t.parentActive)), lateChildInert: late, leaked: tabs.some((t) => t.insideContent) });
      // 2. Mở bằng bàn phím, kiểm tra sau khi gỡ bìa
      await page.evaluate(() => document.querySelector('iframe').contentDocument.querySelector('.cdo-btn').focus());
      await page.keyboard.press('Enter'); await sleep(2200);
      const after = await state(page);
      const t1 = []; for (let i = 0; i < 3; i++) { await page.keyboard.press('Tab'); t1.push(await where(page)); }
      const leftover = await fr.evaluate(() => ({ inert: document.querySelectorAll('[inert]').length, tabindexBody: document.body.hasAttribute('tabindex'), cover: !!document.querySelector('.cdo-root') }));
      rec(key + ':2-after-open', { after, tabAfterOpen: t1.map((t) => t.inner + (t.insideContent ? ' (nội dung)' : '') + ' / parent:' + t.parentActive), leftover });
      await ctx.close();
    }
    // 3. Không giành focus của trang cha: giữ focus ở ô nhập của trang cha trong lúc bìa chưa lên (CSS chậm 2,5 s)
    {
      const { ctx, page } = await mk({ slowCss: 2500 });
      await page.goto(`${BASE}/invitation/t-${key}`, { waitUntil: 'load' }); await sleep(600);
      await page.evaluate(() => { const i = document.createElement('input'); i.id = 'parent-in'; i.style.cssText = 'position:fixed;top:0;left:0;z-index:9'; document.body.append(i); i.focus(); });
      const fr = await waitIdle(page); await sleep(400);
      const st = await page.evaluate(() => ({ parentActive: document.activeElement.id || document.activeElement.tagName, innerActive: document.querySelector('iframe').contentDocument.activeElement.tagName }));
      await fr.evaluate(() => document.querySelector('.cdo-btn').click()); await sleep(2200);
      const st2 = await page.evaluate(() => ({ parentActive: document.activeElement.id || document.activeElement.tagName }));
      rec(key + ':3-no-focus-steal', { whileCoverIdle: st, afterOpen: st2, kept: st.parentActive === 'parent-in' && st2.parentActive === 'parent-in' });
      await ctx.close();
    }
    // 4. Khôi phục focus khi bìa bị gỡ không qua bấm mở (đổi mẫu giữa chừng): không để lại inert/tabindex ở tài liệu cũ — kiểm tra bằng mẫu mới
    {
      const { ctx, page } = await mk();
      await page.goto(`${BASE}/templateDemo/${key}`, { waitUntil: 'load' }); let fr = await waitIdle(page);
      await fr.evaluate(() => document.querySelector('.cdo-btn').click()); await sleep(400);
      await page.evaluate(() => window.next.router.push('/templateDemo/ChateauGreen')); await sleep(3500);
      fr = frameOf(page);
      rec(key + ':4-switch-away-mid-open', await fr.evaluate(() => ({ cover: !!document.querySelector('.cdo-root'), inert: document.querySelectorAll('[inert]').length, lock: document.documentElement.classList.contains('cdo-lock'), css: !!document.getElementById('cdo-css'), bodyTabindex: document.body.hasAttribute('tabindex') })));
      await ctx.close();
    }
    // 5. Edit mode (harness): không inert, không bìa — chỉ chạy khi có harness tạm (HARNESS=1)
    if (process.env.HARNESS)
    {
      const { ctx, page } = await mk();
      await page.goto(`${BASE}/zz-cdo-harness?mode=edit&key=${key}`, { waitUntil: 'load', timeout: 120000 }); await sleep(5000);
      rec(key + ':5-edit-mode', await frameOf(page).evaluate(() => ({ cover: !!document.querySelector('.cdo-root'), inert: document.querySelectorAll('[inert]').length, lock: document.documentElement.classList.contains('cdo-lock'), dataEdit: document.querySelectorAll('[data-edit]').length })));
      await ctx.close();
    }
  }
  fs.writeFileSync(path.join(OUT, 'results-phase4-focus.json'), JSON.stringify(R, null, 1));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
