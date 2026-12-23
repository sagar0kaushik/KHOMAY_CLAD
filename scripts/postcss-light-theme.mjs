// Builds the light theme: each neutral (black/white/grey) colour rule gets a mirrored copy.
// Brand colours are left alone. Anything inside .on-media (text over photos) stays as designed.
const flip = (r, g, b) => {
  if (Math.max(r, g, b) - Math.min(r, g, b) > 18) return null;
  const v = Math.round(246 - ((r + g + b) / 3) * (226 / 255));
  // Light values get a cream tint; dark ones stay near neutral.
  const warm = v / 246;
  return [Math.round(v + 3 * warm), Math.round(v - 2 * warm), Math.round(v - 17 * warm)];
};
const convert = value => value
  .replace(/#([0-9a-f]{6}|[0-9a-f]{3})\b/gi, (m, h) => {
    const full = h.length === 3 ? [...h].map(c => c + c).join('') : h;
    const out = flip(...[0, 2, 4].map(i => parseInt(full.slice(i, i + 2), 16)));
    return out ? '#' + out.map(n => n.toString(16).padStart(2, '0')).join('') : m;
  })
  .replace(/(rgba?\(\s*)(\d+)([\s,]+)(\d+)([\s,]+)(\d+)/g, (m, a, r, s1, g, s2, b) => {
    const out = flip(+r, +g, +b);
    return out ? a + out[0] + s1 + out[1] + s2 + out[2] : m;
  });
const themed = sel => {
  if (/^(html|:root)/.test(sel)) return sel.replace(/^(html|:root)/, 'html:where([data-theme=light])');
  const at = sel.indexOf('::');
  const head = at < 0 ? sel : sel.slice(0, at), tail = at < 0 ? '' : sel.slice(at);
  return `:where(html[data-theme=light]) ${head}:where(:not(.on-media, .on-media *))${tail}`;
};
export default () => ({
  postcssPlugin: 'light-theme',
  OnceExit(root) {
    const rules = [];
    root.walkRules(r => { if (!/keyframes/.test(r.parent.name || '') && !r.selector.includes('data-theme')) rules.push(r); });
    for (const rule of rules) {
      const changed = rule.nodes.filter(d => d.type === 'decl' && /color|background|border|shadow|gradient|fill|stroke/.test(d.prop) && convert(d.value) !== d.value);
      if (!changed.length) continue;
      const copy = rule.clone({ selectors: rule.selectors.map(themed), nodes: [] });
      changed.forEach(d => copy.append(d.clone({ value: convert(d.value) })));
      rule.after(copy);
    }
  },
});
export const postcss = true;
