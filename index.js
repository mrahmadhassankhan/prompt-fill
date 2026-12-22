// Tiny prompt templates: {{name}}, {{user.name}}, {{name | default}}, {{#if x}}..{{/if}}, {{#each items}}{{this}}{{/each}}.
const get = (o, p) => p.split('.').reduce((a, k) => (a == null ? undefined : a[k]), o);
const str = (v) => (typeof v === 'object' && v !== null ? JSON.stringify(v) : String(v));
export function fill(tpl, vars = {}, { strict = true } = {}) {
  let out = tpl;
  out = out.replace(/\{\{#each\s+([\w.]+)\}\}([\s\S]*?)\{\{\/each\}\}/g, (_, p, body) => {
    const arr = get(vars, p) ?? []; return arr.map((item, i) => fill(body.replace(/\{\{this\}\}/g, '{{__this}}').replace(/\{\{@index\}\}/g, String(i + 1)), { ...vars, __this: item, ...(typeof item === 'object' ? item : {}) }, { strict })).join('');
  });
  out = out.replace(/\{\{#if\s+(!?)([\w.]+)\}\}([\s\S]*?)(?:\{\{else\}\}([\s\S]*?))?\{\{\/if\}\}/g, (_, neg, p, a, b = '') => { let v = get(vars, p); v = Array.isArray(v) ? v.length > 0 : !!v; return (neg ? !v : v) ? fill(a, vars, { strict }) : fill(b, vars, { strict }); });
  return out.replace(/\{\{\s*([\w.]+)\s*(?:\|\s*([^}]*?))?\s*\}\}/g, (_, p, d) => {
    const v = get(vars, p); if (v !== undefined && v !== null) return str(v);
    if (d !== undefined) return d.trim(); if (strict) throw new Error(`prompt-fill: missing variable "${p}"`); return '';
  });
}
export const variables = (tpl) => [...new Set([...tpl.matchAll(/\{\{\s*(?:#if\s+!?|#each\s+)?(?!\/|else|this|@|#)([\w.]+)/g)].map((m) => m[1]))];
export const template = (tpl, opts) => (vars) => fill(tpl, vars, opts);
export default fill;
