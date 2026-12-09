/* Lucide icons v0.468.0 — https://github.com/lucide-icons/lucide
ISC License

Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

*/
/* Nebula-aligned UI overlay. Flow, focus IDs, existing layout and data stay in index.html. */
(() => {
  const PICTOGRAMS = {"settings":["0 0 24 24","<path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" />"],"screen":["0 0 24 24","<rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\" /> <line x1=\"8\" x2=\"16\" y1=\"21\" y2=\"21\" /> <line x1=\"12\" x2=\"12\" y1=\"17\" y2=\"21\" />"],"help":["0 0 24 24","<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\" /> <path d=\"M12 17h.01\" />"],"search":["0 0 24 24","<circle cx=\"11\" cy=\"11\" r=\"8\" /> <path d=\"m21 21-4.3-4.3\" />"],"home":["0 0 24 24","<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />"],"tv":["0 0 24 24","<path d=\"M10 7.75a.75.75 0 0 1 1.142-.638l3.664 2.249a.75.75 0 0 1 0 1.278l-3.664 2.25a.75.75 0 0 1-1.142-.64z\" /> <path d=\"M7 21h10\" /> <rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\" />"],"kid":["0 0 24 24","<path d=\"M9 12h.01\" /> <path d=\"M15 12h.01\" /> <path d=\"M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5\" /> <path d=\"M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1\" />"],"user":["0 0 24 24","<path d=\"M18 20a6 6 0 0 0-12 0\" /> <circle cx=\"12\" cy=\"10\" r=\"4\" /> <circle cx=\"12\" cy=\"12\" r=\"10\" />"],"group":["0 0 24 24","<path d=\"M18 21a8 8 0 0 0-16 0\" /> <circle cx=\"10\" cy=\"8\" r=\"5\" /> <path d=\"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3\" />"],"right":["0 0 24 24","<path d=\"m9 18 6-6-6-6\" />"],"left":["0 0 24 24","<path d=\"m15 18-6-6 6-6\" />"],"plus":["0 0 24 24","<path d=\"M5 12h14\" /> <path d=\"M12 5v14\" />"],"gift":["0 0 24 24","<rect x=\"3\" y=\"8\" width=\"18\" height=\"4\" rx=\"1\" /> <path d=\"M12 8v13\" /> <path d=\"M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7\" /> <path d=\"M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5\" />"],"swap":["0 0 24 24","<path d=\"m2 9 3-3 3 3\" /> <path d=\"M13 18H7a2 2 0 0 1-2-2V6\" /> <path d=\"m22 15-3 3-3-3\" /> <path d=\"M11 6h6a2 2 0 0 1 2 2v10\" />"],"bookmark":["0 0 24 24","<path d=\"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z\" />"],"wallet":["0 0 24 24","<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /> <path d=\"M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2\" /> <path d=\"M3 11h3c.8 0 1.6.3 2.1.9l1.1.9c1.6 1.6 4.1 1.6 5.7 0l1.1-.9c.5-.5 1.3-.9 2.1-.9H21\" />"],"history":["0 0 24 24","<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /> <path d=\"M3 3v5h5\" /> <path d=\"M12 7v5l4 2\" />"],"code":["0 0 24 24","<path d=\"M3 7V5a2 2 0 0 1 2-2h2\" /> <path d=\"M17 3h2a2 2 0 0 1 2 2v2\" /> <path d=\"M21 17v2a2 2 0 0 1-2 2h-2\" /> <path d=\"M7 21H5a2 2 0 0 1-2-2v-2\" /> <path d=\"M7 12h10\" />"],"award":["0 0 24 24","<path d=\"M2 9a3 3 0 1 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 1 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z\" /> <path d=\"M9 9h.01\" /> <path d=\"m15 9-6 6\" /> <path d=\"M15 15h.01\" />"],"diamond":["0 0 24 24","<path d=\"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z\" /> <path d=\"M5 21h14\" />"],"close":["0 0 24 24","<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />"],"check":["0 0 24 24","<path d=\"M20 6 9 17l-5-5\" />"],"login":["0 0 24 24","<path d=\"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4\" /> <polyline points=\"10 17 15 12 10 7\" /> <line x1=\"15\" x2=\"3\" y1=\"12\" y2=\"12\" />"],"qr":["0 0 24 24","<rect width=\"5\" height=\"5\" x=\"3\" y=\"3\" rx=\"1\" /> <rect width=\"5\" height=\"5\" x=\"16\" y=\"3\" rx=\"1\" /> <rect width=\"5\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\" /> <path d=\"M21 16h-3a2 2 0 0 0-2 2v3\" /> <path d=\"M21 21v.01\" /> <path d=\"M12 7v3a2 2 0 0 1-2 2H7\" /> <path d=\"M3 12h.01\" /> <path d=\"M12 3h.01\" /> <path d=\"M12 16v.01\" /> <path d=\"M16 12h1\" /> <path d=\"M21 12v.01\" /> <path d=\"M12 21v-1\" />"],"phone":["0 0 24 24","<rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\" /> <path d=\"M12 18h.01\" />"],"restart":["0 0 24 24","<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /> <path d=\"M3 3v5h5\" />"],"back":["0 0 24 24","<path d=\"M9 14 4 9l5-5\" /> <path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11\" />"],"up":["0 0 24 24","<path d=\"m18 15-6-6-6 6\" />"],"down":["0 0 24 24","<path d=\"m6 9 6 6 6-6\" />"],"invoice":["0 0 24 24","<path d=\"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z\" /> <path d=\"M14 8H8\" /> <path d=\"M16 12H8\" /> <path d=\"M13 16H8\" />"],"email":["0 0 24 24","<rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\" /> <path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\" />"],"exit":["0 0 24 24","<path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\" /> <polyline points=\"16 17 21 12 16 7\" /> <line x1=\"21\" x2=\"9\" y1=\"12\" y2=\"12\" />"],"star":["0 0 24 24","<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\" />"],"info":["0 0 24 24","<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 16v-4\" /> <path d=\"M12 8h.01\" />"],"bell":["0 0 24 24","<path d=\"M10.268 21a2 2 0 0 0 3.464 0\" /> <path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\" />"],"fullscreen":["0 0 24 24","<path d=\"M8 3H5a2 2 0 0 0-2 2v3\" /> <path d=\"M21 8V5a2 2 0 0 0-2-2h-3\" /> <path d=\"M3 16v3a2 2 0 0 0 2 2h3\" /> <path d=\"M16 21h3a2 2 0 0 0 2-2v-3\" />"],"zap":["0 0 24 24","<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\" />"],"sparkles":["0 0 24 24","<path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\" /> <path d=\"M20 3v4\" /> <path d=\"M22 5h-4\" /> <path d=\"M4 17v2\" /> <path d=\"M5 18H3\" />"],"card":["0 0 24 24","<rect width=\"20\" height=\"14\" x=\"2\" y=\"5\" rx=\"2\" /> <line x1=\"2\" x2=\"22\" y1=\"10\" y2=\"10\" />"]};
  const KIT = {};
  const root = document.documentElement;
  const modeKey = 'ivi-ui-version-v1';
  const query = new URLSearchParams(location.search).get('ui');
  const storage = () => { try { return localStorage.getItem(modeKey); } catch { return null; } };
  const pick = v => ['legacy','nebula','profile-menu','profile-pages'].includes(v) ? v : null;
  let mode = pick(query) || pick(storage()) || 'legacy';
  function syncRoot(){root.dataset.uiVersion=['profile-menu','profile-pages'].includes(mode)?'nebula':mode;root.dataset.profilePages=String(mode==='profile-pages');root.dataset.profileNav=mode==='profile-menu'?'replace':'rail';}
  syncRoot();

  const pairs = {};
  const legacySvg = (key, cls, markup, stroke = '1.85') =>
    '<svg class="' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + stroke + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    (PICTOGRAMS[key] ? '<g data-ivi-legacy>'+markup+'</g>'+ glyph(key) : markup) + '</svg>';
  function glyph(key) {
    const orig = KIT[key], ready = pairs[key];
    if (ready) return ready;
    const art = orig || PICTOGRAMS[key];
    if (!art) return '';
    const directional = orig && ['left','right','up','down'].includes(key);
    const frame = directional ? ' x="21%" y="21%" width="58%" height="58%"' : ' x="0" y="0" width="100%" height="100%"';
    return pairs[key] = '<svg data-ivi-next=""'+frame+' viewBox="' + art[0]+'" fill="'+(orig?'currentColor':'none')+'" stroke="'+(orig?'none':'currentColor')+'" stroke-width="'+(orig?'0':'2')+'" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true">'+art[1]+'</svg>';
  }
  function enrich(svg,key){
    if (!svg || !PICTOGRAMS[key] || svg.querySelector('[data-ivi-next]')) return;
    const original = document.createElementNS('http://www.w3.org/2000/svg','g');
    original.setAttribute('data-ivi-legacy','');
    original.append(...Array.from(svg.childNodes));
    svg.append(original);
    svg.insertAdjacentHTML('beforeend',glyph(key));
  }
  function init() {
    const bar = document.querySelector('#version-pick');
    if (!bar) return;
    const controls = Array.from(bar.querySelectorAll('[data-ui-pick]'));
    const sync = () => controls.forEach(x => x.setAttribute('aria-pressed',String(x.dataset.uiPick === mode)));
    controls.forEach(x => x.addEventListener('click',e => {
      mode = x.dataset.uiPick;
      syncRoot();
      try { localStorage.setItem(modeKey,mode); } catch {}
      sync();
      window.dispatchEvent(new Event('ivi-ui-version-change'));
      const tv=document.querySelector('#tv');
      if(e.detail&&tv&&!tv.hidden)tv.querySelector('[data-focus]')?.focus({preventScroll:true});
    }));
    sync();
    bar.hidden = false;
    const iconActions = [['[data-remote="ArrowUp"]','up'],['[data-remote="ArrowDown"]','down'],['[data-remote="ArrowLeft"]','left'],['[data-remote="ArrowRight"]','right'],['[data-remote="Escape"]','back'],['#restart','restart'],['#full','fullscreen'],['#scenario','down']];
    for (const [q,k] of iconActions) enrich(document.querySelector(q+' svg'),k);
    const dynamic=[['.auth-back>svg','back'],['.invite-summary>svg','check'],['svg.share-plus','plus'],['.web-home-promo>svg','zap']];
    const scan=node=>{
      if(node.nodeType!==1||node.namespaceURI==='http://www.w3.org/2000/svg')return;
      for(const [selector,key] of dynamic){
        if(node.matches(selector))enrich(node,key);
        for(const icon of node.querySelectorAll(selector))enrich(icon,key);
      }
    };
    const screen=document.querySelector('#viewport');
    scan(screen);
    new MutationObserver(list=>{
      for (const m of list)for(const n of m.addedNodes)scan(n);
    }).observe(screen,{subtree:true,childList:true});
  }
  // Platforms share the pattern catalogue, not geometry or keyboard states.
  const groups = [
    ['button',/\b(?:pill|web-primary|web-chip|auth-continue|gup-cta|gup-connect|invite-submit)\b/],
    ['cell',/\b(?:menu-line|person|account-switch)\b/],
    ['tile',/\b(?:profile-item|web-quick)\b/],
    ['nav',/\b(?:nav|profile-tab|identity)\b/],
    ['period',/\bgup-period\b/]
  ];
  const rowIcon = {
    'subscriptions-all':'diamond','device-connect':'qr','share-profile':'gift','children-profile':'kid',
    'family-profile':'group','settings-recommend':'sparkles','settings-alerts':'bell','promo-code':'award',
    'profile-balance':'wallet','payment-methods':'card','receipts':'invoice','profile-settings':'settings',
    'help-signin':'help','profile-about':'info','profile-exit':'exit','plan-amediateka':'tv','plan-start':'tv',
  };
  window.iviNebula = { leading(id){
    const k=rowIcon[id];return k?'<span class="nb-leading" aria-hidden="true"><svg class="icon" viewBox="0 0 24 24">'+glyph(k)+'</svg></span>':'';
  }, icon:legacySvg, mark(c) { const g=groups.find(([,re])=>re.test(c));return g?' data-nb="'+g[0]+'"':''; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init,{once:true}); else init();
})();
