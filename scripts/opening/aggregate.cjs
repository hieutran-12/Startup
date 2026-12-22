// Tổng hợp số liệu cho PHASE4_REPORT từ phase4-results/*.json. node aggregate.cjs  -> in JSON
const fs = require('fs');
const D = process.env.OUT || 'D:/chungdoi-recovery/phase4-results';
const J = (f) => (fs.existsSync(D + '/' + f) ? JSON.parse(fs.readFileSync(D + '/' + f, 'utf8')) : null);
const q = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(p * s.length))]; };
const out = {};
for (const tag of ['dev', 'prod']) {
  const R = J(`results-${tag}.json`);
  if (!R) continue;
  const checks = {};
  const rm = [], fps = [], sc = [], names = [];
  let runs = 0, fail = 0;
  const failed = [];
  for (const [k, v] of Object.entries(R)) for (const [vn, r] of Object.entries(v)) {
    runs++;
    let bad = false;
    for (const [c, x] of Object.entries(r.checks)) { (checks[c] ||= { pass: 0, fail: 0 })[x ? 'pass' : 'fail']++; if (x === false) bad = true; }
    if (bad || r.exception) { fail++; failed.push(k + ':' + vn); }
    if (r.rec) { rm.push(r.rec.removedAt); fps.push(r.rec.fpsMedian); }
    if (r.scrollY != null) sc.push(r.scrollY);
  }
  out[tag] = { templates: Object.keys(R).length, runs, runsFailed: fail, failed, checks, removedAtMs: { min: Math.min(...rm), p50: q(rm, 0.5), p95: q(rm, 0.95), max: Math.max(...rm) }, openFpsParallel3: { min: Math.min(...fps), p50: q(fps, 0.5) }, scrollYat5s: { min: Math.min(...sc), p50: q(sc, 0.5), max: Math.max(...sc) } };
}
const c = J('cmp-chungdoi.json');
if (c) { const v = Object.values(c).map((x) => x.diffRatio).filter((x) => x != null); out.idleVsChungDoi = { n: v.length, p50: q(v, 0.5), p90: q(v, 0.9), max: Math.max(...v) }; }
const s = J('seethrough.json');
if (s) out.seeThrough = { n: Object.keys(s).length, leaking: Object.entries(s).filter(([, x]) => x.error || x.diffRatio > 0.0005).map(([k]) => k) };
const e = J('results-edit.json');
if (e) { const bad = Object.entries(e).filter(([, v]) => Object.values(v).some((x) => !x.pass)).map(([k]) => k); out.edit = { n: Object.keys(e).length, fail: bad }; }
const p = J('perf-prod.json');
if (p) {
  const f = (vn) => Object.values(p).map((x) => x[vn].fps);
  out.perfProd = { n: Object.keys(p).length, m430: { min: Math.min(...f('m430')), p50: q(f('m430'), 0.5), below30: Object.entries(p).filter(([, x]) => x.m430.fps < 30).map(([k, x]) => k + ' ' + x.m430.fps + (x.m430.cpu4x ? '/cpu4x:' + x.m430.cpu4x.fps : '')) }, d1280: { min: Math.min(...f('d1280')), p50: q(f('d1280'), 0.5), below30: Object.entries(p).filter(([, x]) => x.d1280.fps < 30).map(([k, x]) => k + ' ' + x.d1280.fps + (x.d1280.cpu4x ? '/cpu4x:' + x.d1280.cpu4x.fps : '')) }, removedAtMax: Math.max(...Object.values(p).flatMap((x) => [x.m430.removedAt, x.d1280.removedAt])) };
}
console.log(JSON.stringify(out, null, 1));
