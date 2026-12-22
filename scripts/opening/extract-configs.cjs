// STATIC analysis only (no code from the downloaded bundle is executed).
// Parses ChungDoi chunk with acorn, converts object/array/literal AST nodes into plain JSON,
// resolving identifiers / member refs against module-level literal declarations.
const fs = require('fs');
const acorn = require('acorn');
const R = (process.env.CHUNGDOI_RECOVERY || 'D:/chungdoi-recovery') + '/shared/js/';
const big = fs.readFileSync(R + 'df8c0822_84387-51ec0acfcdeff9a2.js', 'utf8');
const eng = fs.readFileSync(R + '78bde2dc_20479-9756fecc8dc49a6e.js', 'utf8');

const varMod = {};
for (const m of eng.matchAll(/([A-Za-z_$][\w$]*)=r\((\d+)\)/g)) varMod[m[1]] = m[2];
const reg = {};
const e6 = eng.slice(eng.indexOf('e6={'), eng.indexOf('e7={'));
for (const m of e6.matchAll(/([A-Za-z0-9_]+):([A-Za-z_$][\w$]*)\.(Cc|C)\b/g)) reg[m[1]] = { v: m[2], mod: varMod[m[2]] };
const aliases = {};
for (const m of eng.slice(eng.indexOf('e7={')).matchAll(/([A-Za-z0-9_]+):"([a-z0-9_]+)"/g)) aliases[m[1]] = m[2];

const ast = acorn.parse(big, { ecmaVersion: 'latest' });
let modObj;
(function walk(n) {
  if (modObj || !n || typeof n.type !== 'string') return;
  if (n.type === 'ObjectExpression' && n.properties.length > 50 && n.properties.every((p) => p.key && p.key.type === 'Literal')) { modObj = n; return; }
  for (const k in n) { const c = n[k]; if (Array.isArray(c)) c.forEach(walk); else if (c && typeof c.type === 'string') walk(c); }
})(ast);
const mods = {};
for (const p of modObj.properties) mods[String(p.key.value)] = p.value;

function toJson(n, env, depth = 0) {
  if (!n || depth > 12) return undefined;
  switch (n.type) {
    case 'Literal': return n.value;
    case 'TemplateLiteral': {
      if (n.expressions.length === 0) return n.quasis[0].value.cooked;
      let out = n.quasis[0].value.cooked;
      for (let i = 0; i < n.expressions.length; i++) {
        const v = toJson(n.expressions[i], env, depth + 1);
        if (typeof v !== 'string' && typeof v !== 'number') return `<tpl:${big.slice(n.start, n.end)}>`;
        out += v + n.quasis[i + 1].value.cooked;
      }
      return out;
    }
    case 'UnaryExpression': {
      const v = toJson(n.argument, env, depth + 1);
      if (n.operator === '-' && typeof v === 'number') return -v;
      if (n.operator === '!' && typeof v === 'number') return !v;
      return `<expr:${big.slice(n.start, n.end)}>`;
    }
    case 'ArrayExpression': return n.elements.map((e) => toJson(e, env, depth + 1));
    case 'CallExpression': {
      // chỉ chấp nhận [..].join("sep") với mọi phần tử đã giải được
      if (n.callee.type === 'MemberExpression' && !n.callee.computed && n.callee.property.name === 'join' && n.callee.object.type === 'ArrayExpression' && n.arguments.length === 1) {
        const arr = toJson(n.callee.object, env, depth + 1);
        const sep = toJson(n.arguments[0], env, depth + 1);
        if (Array.isArray(arr) && typeof sep === 'string' && arr.every((x) => typeof x === 'string' || typeof x === 'number')) return arr.join(sep);
      }
      return '<expr:' + big.slice(n.start, Math.min(n.end, n.start + 80)) + '>';
    }
    case 'ObjectExpression': {
      const o = {};
      for (const p of n.properties) {
        if (p.type === 'SpreadElement') { o['...'] = `<spread:${big.slice(p.argument.start, p.argument.end)}>`; continue; }
        const k = p.key.type === 'Identifier' && !p.computed ? p.key.name : p.key.value;
        o[k] = toJson(p.value, env, depth + 1);
      }
      return o;
    }
    case 'Identifier': return n.name in env ? env[n.name] : `<id:${n.name}>`;
    case 'MemberExpression': {
      const o = toJson(n.object, env, depth + 1);
      const k = n.computed ? toJson(n.property, env, depth + 1) : n.property.name;
      if (o && typeof o === 'object' && k in o) return o[k];
      return `<member:${big.slice(n.start, n.end)}>`;
    }
    default: return `<expr:${big.slice(n.start, Math.min(n.end, n.start + 80))}>`;
  }
}

function cover(id) {
  const fn = mods[id];
  if (!fn || !fn.body.body) return { err: 'module missing' };
  const body = fn.body.body;
  let ccVar = null;
  for (const st of body) {
    if (st.type === 'ExpressionStatement' && st.expression.type === 'CallExpression') {
      const c = st.expression;
      if (c.callee.type === 'MemberExpression' && c.callee.property.name === 'd' && c.arguments[1]?.type === 'ObjectExpression')
        for (const pr of c.arguments[1].properties) if (pr.key.name === 'Cc' || pr.key.name === 'C') ccVar = pr.value.body.name;
    }
  }
  if (!ccVar) return { err: 'no Cc export' };
  const env = {};
  let target;
  for (const st of body) {
    if (st.type !== 'VariableDeclaration') continue;
    for (const d of st.declarations) {
      if (d.id.type !== 'Identifier' || !d.init) continue;
      if (d.id.name === ccVar) { target = d.init; break; }
      if (d.init.type === 'ObjectExpression' || d.init.type === 'ArrayExpression' || d.init.type === 'Literal' || d.init.type === 'TemplateLiteral') env[d.id.name] = toJson(d.init, env);
    }
    if (target) break;
  }
  if (!target) return { err: 'Cc init not found', ccVar };
  return { cfg: toJson(target, env) };
}

const result = {};
for (const [snake, r] of Object.entries(reg)) result[snake] = { mod: r.mod, ...(r.mod ? cover(r.mod) : { err: 'no module id' }) };
fs.writeFileSync(process.argv[2], JSON.stringify({ aliases, result }, null, 1));
console.error('registry keys:', Object.keys(reg).length, 'ok:', Object.values(result).filter((x) => x.cfg).length, 'fail:', Object.entries(result).filter(([, x]) => !x.cfg).map(([k, x]) => k + ':' + x.err).join(', '));
