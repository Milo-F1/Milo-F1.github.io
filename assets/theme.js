/* Milo site — optional dark theme.
   Drop-in: include <script src="/assets/theme.js"></script> before </body>.
   Adds a floating toggle, remembers the choice, and applies a dark overrides layer. */
(function () {
  var KEY = 'milo-theme';
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  var mode = saved || (prefersDark ? 'dark' : 'light');

  var css = [
    'html[data-theme="dark"]{color-scheme:dark}',
    'html[data-theme="dark"] :root{--ink:#ececf0;--muted:#a1a1aa;--surface:#1c1e24;--line:#30333d;--blue:#6aa9ff;--blue-dark:#4d8ae0}',
    'html[data-theme="dark"] body{background:#111318!important;color:#ececf0}',
    'html[data-theme="dark"] .nav{background:rgba(17,19,24,.86)!important;border-color:#30333d!important}',
    'html[data-theme="dark"] .nav-links a{color:#a1a1aa}',
    'html[data-theme="dark"] .nav-links a:hover{color:#fff}',
    'html[data-theme="dark"] .brand{color:#ececf0}',
    'html[data-theme="dark"] .band,html[data-theme="dark"] section{background:transparent!important}',
    'html[data-theme="dark"] .card,html[data-theme="dark"] .mock,html[data-theme="dark"] .howto,' +
      'html[data-theme="dark"] .facts,html[data-theme="dark"] .about-side,html[data-theme="dark"] .now',
    '{background:#1c1e24!important;border-color:#30333d!important}',
    'html[data-theme="dark"] .card:hover{border-color:#454a58;box-shadow:0 16px 40px rgba(0,0,0,.35)}',
    'html[data-theme="dark"] .card p,html[data-theme="dark"] .about p,html[data-theme="dark"] .sec-head p,' +
      'html[data-theme="dark"] .hero .lead,html[data-theme="dark"] .lead{color:#a1a1aa}',
    'html[data-theme="dark"] .hero h1,html[data-theme="dark"] .sec-head h2,' +
      'html[data-theme="dark"] h1,html[data-theme="dark"] h2,html[data-theme="dark"] h3{color:#ececf0}',
    'html[data-theme="dark"] .btn-quiet{background:#242730;color:#ececf0}',
    'html[data-theme="dark"] .btn-quiet:hover{background:#2e323d}',
    'html[data-theme="dark"] .btn-ghost{color:#6aa9ff;border-color:rgba(106,169,255,.4)}',
    'html[data-theme="dark"] .card .tags span{background:#242730;color:#c4c4cc;border-color:#30333d}',
    'html[data-theme="dark"] .card .ico{background:#1b2b45;color:#6aa9ff}',
    'html[data-theme="dark"] footer{color:#8a8a93;border-color:#30333d}',
    'html[data-theme="dark"] .notice{background:#2a2216;border-color:#5a4321;color:#f0c987}',
    'html[data-theme="dark"] .topic-tag,html[data-theme="dark"] .pill{background:#242730;color:#c4c4cc}',
    '.theme-toggle{position:fixed;right:18px;bottom:18px;z-index:9999;width:42px;height:42px;' +
      'border-radius:50%;border:1px solid #d7d9e0;background:#fff;color:#1d1d1f;cursor:pointer;' +
      'display:grid;place-items:center;box-shadow:0 6px 18px rgba(0,0,0,.12);' +
      'font:18px/1 system-ui,sans-serif;transition:transform .15s,background .15s}',
    '.theme-toggle:hover{transform:translateY(-2px)}',
    '.theme-toggle:active{transform:scale(.94)}',
    'html[data-theme="dark"] .theme-toggle{background:#242730;color:#ececf0;border-color:#454a58}'
  ].join('\n');

  var style = document.createElement('style');
  style.id = 'milo-theme-style';
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);

  function apply() {
    root.setAttribute('data-theme', mode);
    if (btn) btn.textContent = mode === 'dark' ? '\u2600' : '\u263D';
    if (btn) btn.setAttribute('aria-label', mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  }

  var btn = document.createElement('button');
  btn.className = 'theme-toggle';
  btn.type = 'button';
  btn.addEventListener('click', function () {
    mode = mode === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(KEY, mode); } catch (e) {}
    apply();
  });

  function mount() {
    if (!document.body) return;
    document.body.appendChild(btn);
    apply();
  }
  if (document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount);
})();
