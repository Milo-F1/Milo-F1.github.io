/* ============================================================
   Milo 全站中文切换 · assets/i18n.js
   与刷题台 langbox 同款体验：导航栏「中文 | EN」胶囊开关，
   选择存 localStorage，全站所有页面共享。
   机制：词典精确匹配文本节点 / placeholder / title / alt /
   aria-label / 按钮 value；MutationObserver 覆盖 JS 动态渲染；
   切回 EN 时逐节点还原原文。
   ============================================================ */
(function () {
  "use strict";
  if (window.__miloI18n) return;
  window.__miloI18n = true;

  var STORE_KEY = "milo_lang";
  var lang = "en";
  try { lang = localStorage.getItem(STORE_KEY) === "zh" ? "zh" : "en"; } catch (e) {}

  /* 资源基址：从本脚本 src 推导，线上 / 本地 file:// 都可用 */
  var assetsBase = "/assets/";
  try {
    var me = document.currentScript;
    if (me && me.src) assetsBase = me.src.replace(/i18n\.js(\?.*)?$/, "");
  } catch (e) {}

  /* 路径 → 页面词典 key */
  var path = location.pathname.replace(/\/+$/, "") || "/";
  var PAGE_KEY = (function () {
    var m = {
      "/": "home", "/index.html": "home",
      "/about.html": "about", "/timeline.html": "timeline",
      "/terms.html": "terms", "/privacy.html": "privacy",
      "/study": "study", "/chat": "chat", "/chat/test": "chat-test",
      "/games": "games", "/games/doubi": "games-doubi",
      "/game": "game", "/game/play.html": "game-play",
      "/skate": "skate",
      "/market": "market", "/market/deal.html": "market-deal",
      "/market/3d": "market-3d", "/market/agreement": "market-agreement",
      "/sites": "sites", "/plant": "plant", "/work": "work",
      "/timer": "redirect", "/stats": "redirect", "/mistakes": "redirect",
      "/desktop": "desktop", "/guide": "guide",
      "/account": "account", "/login": "login", "/auth": "auth",
      "/admin": "admin", "/cursor": "cursor"
    };
    if (m[path]) return m[path];
    if (/^\/sites\/[^/]+$/.test(path)) return "site-mirror";
    if (/^\/practice(\/|$)/.test(path)) return "practice-chrome";
    return null;
  })();
  /* 刷题台自带三语开关：这里只翻译站点导航，不碰刷题内容 */
  var chromeOnly = PAGE_KEY === "practice-chrome";

  /* ---------- 核心词典：全站导航 / 页脚 / 通用 ---------- */
  var CORE = {
    "Study": "学习", "Work": "工作", "Play": "玩耍", "Mochi": "Mochi",
    "Dashboard": "学习看板", "Focus timer": "专注计时", "Mistakes": "错题本",
    "Progress": "进度图表", "Work dashboard": "工作看板",
    "Games": "小游戏", "Plant": "养植物", "Cursor particles": "光标粒子",
    "Download": "下载桌宠", "Chat": "聊天", "Sites": "精品网站",
    "Market": "二手市场", "Practice": "刷题台", "Timeline": "建站手记",
    "About us": "关于我们", "About": "关于", "Contact": "联系",
    "Sign in": "登录", "Sign out": "退出登录", "Account": "账户",
    "Terms": "使用条款", "Privacy": "隐私政策", "Tour": "站点引导",
    "made by Milo & Mochi ♡": "由 Milo & Mochi 用心制作 ♡",
    "Milooooooooos Website": "Milooooooooos 小站",
    "Skip": "跳过", "Next": "下一步", "Done": "完成",
    "Open": "打开", "Close": "关闭", "Cancel": "取消", "Save": "保存",
    "Delete": "删除", "Edit": "编辑", "Back": "返回", "Search": "搜索",
    "Loading…": "加载中…", "Loading...": "加载中...",
    "Send": "发送", "Submit": "提交", "Confirm": "确认",
    "Yes": "是", "No": "否", "OK": "好的",
    "Home": "首页", "More": "更多", "New": "新建",
    "Guide": "指南", "Download Mochi": "下载 Mochi",
    "指南 Guide": "指南",
    "Redirecting to": "正在跳转到",
    "Focus timer · Milooooooooos": "专注计时 · Milooooooooos 小站",
    "Progress · Milooooooooos": "进度图表 · Milooooooooos 小站",
    "Mistakes · Milooooooooos": "错题本 · Milooooooooos 小站",
    "Admin": "后台管理"
  };

  var DICT = {};           /* 归一化英文 → 中文 */
  var ZH_VALUES = {};      /* 所有中文值集合，防循环 */
  var RULES = [];          /* 正则规则 [regex, replacement] */
  var dictReady = false;

  function norm(s) { return String(s == null ? "" : s).replace(/\s+/g, " ").trim(); }

  function mergeDict(obj) {
    if (!obj) return;
    Object.keys(obj).forEach(function (k) {
      var key = norm(k), v = obj[k];
      if (!key || typeof v !== "string" || !v || v === key) return;
      DICT[key] = v;
      ZH_VALUES[norm(v)] = 1;
    });
  }

  function lookup(text) {
    var key = norm(text);
    if (!key || ZH_VALUES[key]) return null;
    if (DICT[key]) return DICT[key];
    for (var i = 0; i < RULES.length; i++) {
      var r = RULES[i];
      if (r[0].test(key)) return key.replace(r[0], r[1]);
    }
    return null;
  }

  /* ---------- 还原记录 ---------- */
  var origTexts = [];   /* [node, original] */
  var origAttrs = [];   /* [el, attr, original] */
  var origTitle = null;

  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, PRE: 1, CODE: 1, IFRAME: 1 };

  function skipEl(el) {
    if (!el || el.nodeType !== 1) return false;
    if (SKIP_TAGS[el.tagName] || SKIP_TAGS[String(el.tagName).toUpperCase()]) return true;
    /* 纯图形 SVG（无文本）跳过，避免像素猫每帧重绘触发无谓遍历 */
    if (String(el.tagName).toLowerCase() === "svg" && !el.querySelector("text")) return true;
    if (el.hasAttribute && (el.hasAttribute("data-i18n-skip") || el.isContentEditable)) return true;
    return false;
  }

  function translateText(node) {
    var v = node.nodeValue;
    var zh = lookup(v);
    if (!zh) return;
    var lead = (v.match(/^\s*/) || [""])[0];
    var tail = (v.match(/\s*$/) || [""])[0];
    origTexts.push([node, v]);
    node.nodeValue = lead + zh + tail;
  }

  var ATTRS = ["placeholder", "title", "alt", "aria-label"];

  function translateAttrs(el) {
    if (skipEl(el)) return;
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      if (!el.hasAttribute(a)) continue;
      var v = el.getAttribute(a);
      var zh = lookup(v);
      if (zh) { origAttrs.push([el, a, v]); el.setAttribute(a, zh); }
    }
    if (el.tagName === "INPUT") {
      var t = (el.getAttribute("type") || "").toLowerCase();
      if (t === "button" || t === "submit") {
        var vv = el.getAttribute("value");
        var z2 = lookup(vv);
        if (z2) { origAttrs.push([el, "value", vv]); el.setAttribute("value", z2); }
      }
    }
  }

  function applyTo(root) {
    if (!root) return;
    if (root.nodeType === 3) { translateText(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9) return;
    if (skipEl(root)) return;
    translateAttrs(root);
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: function (n) {
        if (n.nodeType === 1) return skipEl(n) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
        var p = n.parentNode;
        while (p && p.nodeType === 1) { if (skipEl(p)) return NodeFilter.FILTER_REJECT; p = p.parentNode; }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n;
    while ((n = walker.nextNode())) {
      if (n.nodeType === 3) translateText(n);
      else translateAttrs(n);
    }
  }

  function translateTitle() {
    var t = document.title;
    var zh = lookup(t);
    if (zh) { if (origTitle == null) origTitle = t; document.title = zh; }
  }

  function applyAll() {
    if (chromeOnly) {
      var hd = document.querySelector(".site-header");
      if (hd) applyTo(hd);
      return;
    }
    applyTo(document.body);
    translateTitle();
    document.documentElement.lang = "zh-CN";
  }

  function restoreAll() {
    origTexts.forEach(function (p) { try { p[0].nodeValue = p[1]; } catch (e) {} });
    origAttrs.forEach(function (p) { try { p[1] === "value" ? p[0].setAttribute("value", p[2]) : p[0].setAttribute(p[1], p[2]); } catch (e) {} });
    origTexts = []; origAttrs = [];
    if (origTitle != null) { document.title = origTitle; origTitle = null; }
    if (!chromeOnly) document.documentElement.lang = "en";
  }

  /* ---------- 动态内容 ---------- */
  var mo = new MutationObserver(function (muts) {
    if (lang !== "zh" || !dictReady) return;
    for (var i = 0; i < muts.length; i++) {
      var m = muts[i];
      if (m.type === "childList") {
        for (var j = 0; j < m.addedNodes.length; j++) applyTo(m.addedNodes[j]);
        if (m.target && m.target.tagName === "TITLE") translateTitle();
      } else if (m.type === "characterData") {
        if (m.target.tagName === "TITLE") translateTitle();
        else translateText(m.target);
      } else if (m.type === "attributes") {
        translateAttrs(m.target);
      }
    }
  });

  function watch() {
    var root = chromeOnly ? document.querySelector(".site-header") : document.body;
    if (!root) return;
    mo.observe(root, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS.concat(["value"])
    });
    if (!chromeOnly) {
      var t = document.querySelector("title");
      if (t) mo.observe(t, { childList: true, characterData: true, subtree: true });
    }
  }

  /* ---------- 导航栏开关 ---------- */
  function injectCss() {
    if (document.getElementById("miloI18nCss")) return;
    var st = document.createElement("style");
    st.id = "miloI18nCss";
    st.textContent =
      ".milo-langbox{display:inline-flex;gap:3px;background:var(--surface,#FFF8FA);border-radius:999px;padding:3px;" +
      "box-shadow:inset 3px 3px 7px var(--shd,rgba(198,122,150,.35)),inset -3px -3px 7px var(--shl,#fff);" +
      "margin-left:6px;flex-shrink:0;align-items:center}" +
      ".milo-langbox button{border:0;background:transparent;color:var(--body,#6E4D5E);font:inherit;font-size:12px;" +
      "font-weight:800;padding:5px 11px;border-radius:999px;cursor:pointer;line-height:1.2;transition:background .15s,color .15s}" +
      ".milo-langbox button.on{background:var(--brand,#FF6F9C);color:#fff;box-shadow:0 2px 0 var(--d1,#D64E7C)}" +
      "@media(max-width:760px){.milo-langbox{margin-left:0}}";
    document.head.appendChild(st);
  }

  function injectToggle() {
    if (PAGE_KEY === "practice-chrome") return; /* 刷题台自带三语开关 */
    var nav = document.querySelector(".nav-links") || document.querySelector(".navigation") || document.querySelector(".site-header");
    if (!nav || nav.querySelector(".milo-langbox")) return;
    injectCss();
    var box = document.createElement("div");
    box.className = "milo-langbox";
    box.setAttribute("data-i18n-skip", "1");
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", "语言切换 Language");
    box.innerHTML = '<button type="button" data-l="zh">中文</button><button type="button" data-l="en">EN</button>';
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      setLang(b.getAttribute("data-l"));
    });
    nav.appendChild(box);
    paintToggle();
  }

  function paintToggle() {
    var box = document.querySelector(".milo-langbox");
    if (!box) return;
    box.querySelectorAll("button").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-l") === lang);
    });
  }

  function setLang(l) {
    l = l === "zh" ? "zh" : "en";
    if (l === lang) return;
    lang = l;
    try { localStorage.setItem(STORE_KEY, l); } catch (e) {}
    paintToggle();
    if (l === "zh") { if (dictReady) applyAll(); }
    else restoreAll();
  }

  /* ---------- 原生对话框（alert / confirm / prompt）翻译 ---------- */
  if (!chromeOnly) {
    var nAlert = window.alert, nConfirm = window.confirm, nPrompt = window.prompt;
    function trMsg(m) { m = String(m == null ? "" : m); return (lang === "zh" && dictReady) ? (lookup(m) || m) : m; }
    window.alert = function (m) { return nAlert.call(window, trMsg(m)); };
    window.confirm = function (m) { return nConfirm.call(window, trMsg(m)); };
    window.prompt = function (m, d) { return nPrompt.call(window, trMsg(m), d); };
  }

  /* ---------- 词典加载 ---------- */
  function loadDict(cb) {
    mergeDict(CORE);
    if (!PAGE_KEY || chromeOnly) { dictReady = true; cb(); return; }
    var s = document.createElement("script");
    s.src = assetsBase + "i18n/" + PAGE_KEY + ".js?v=1.7.64";
    s.onload = function () {
      var reg = window.__i18n || {};
      mergeDict(reg[PAGE_KEY]);
      var rr = (window.__i18nRules || {})[PAGE_KEY];
      if (rr) rr.forEach(function (r) { RULES.push([new RegExp(r[0]), r[1]]); });
      dictReady = true; cb();
    };
    s.onerror = function () { dictReady = true; cb(); };
    document.head.appendChild(s);
  }

  function boot() {
    injectToggle();
    loadDict(function () {
      if (lang === "zh") applyAll();
      watch();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  window.MiloI18n = {
    get lang() { return lang; },
    set: setLang,
    t: function (s) { return lookup(s) || s; }
  };
})();