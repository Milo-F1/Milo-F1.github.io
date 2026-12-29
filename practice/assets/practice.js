/* ============================================================
   AI 刷题台 · 通用题库 / PDF·Word 上传 / 模考 / 错题 / 云同步
   学习版：localStorage practice_v1 + study_data.payload.practice
   工作版：localStorage practice_work_v1 + study_data.payload.practiceWork
   ============================================================ */
(function () {
  "use strict";
  window.__practice = true;

  var MODE = window.PRACTICE_MODE === "work" ? "work" : "study";
  var KEY = MODE === "work" ? "practice_work_v1" : "practice_v1";
  var CLOUD_KEY = MODE === "work" ? "practiceWork" : "practice";
  var BUILTIN_ID = MODE === "work" ? "work-starter" : "pp2";
  var SB_URL = "https://zrjgbkdhtrnidzgyzkiv.supabase.co";
  var SB_KEY = "sb_publishable_TJHNTfap3rSp0E8SLvmdqA_sx3FeRYm";
  var EXAM_FN = SB_URL + "/functions/v1/generate-study";
  var PDFJS = "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js";
  var MAMMOTH = "https://cdn.jsdelivr.net/npm/mammoth@1.8.0/mammoth.browser.min.js";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(t) {
    return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function toast(msg) {
    var el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove("show"); }, 2600);
  }
  function fmtBytes(n) {
    return n > 1048576 ? (n / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(n / 1024)) + " KB";
  }

  /* ---------- 内置题库（学习版 PP2 / 工作版职场示例） ---------- */
  function builtinPack() {
    if (MODE === "work") {
      var wd = window.WORK_DATA || { subjects: [], passages: {}, questions: [], revision: {} };
      return {
        id: BUILTIN_ID,
        title: wd.title || "职场基础 · 工作版示例",
        description: wd.description || "",
        examMins: wd.examMins || 30,
        source: wd.source || "内置示例",
        builtin: true,
        subjects: wd.subjects || [],
        revision: wd.revision || {},
        passages: wd.passages || {},
        questions: wd.questions || []
      };
    }
    var d = window.PP2_DATA || { syllabus: [], passages: {}, bank: [], revision: {} };
    return {
      id: "pp2",
      title: "PP2 · G9 十科",
      description: "十科考点、259 条中英对照复习笔记、137 道练习（含校内 Pack 原题）",
      examMins: 60,
      source: "内置题库",
      builtin: true,
      subjects: d.syllabus.map(function (s) {
        return {
          key: s.key, zh: s.zh, en: s.en, code: s.code, color: s.color,
          exam: s.exam || { zh: "", en: "" }, points: s.points || []
        };
      }),
      revision: d.revision || {},
      passages: d.passages || {},
      questions: d.bank || []
    };
  }

  /* ---------- 状态 ---------- */
  function load() {
    var base = {
      packs: [builtinPack()], done: {}, wrong: {}, exams: [],
      lang: "zh", activePack: BUILTIN_ID, updatedAt: 0
    };
    try {
      var o = JSON.parse(localStorage.getItem(KEY) || "{}");
      if (!o || !Array.isArray(o.packs)) return base;
      var packs = o.packs.filter(function (p) { return p && p.id && Array.isArray(p.subjects); });
      if (!packs.some(function (p) { return p.id === BUILTIN_ID; })) packs.unshift(builtinPack());
      return {
        packs: packs,
        done: o.done || {}, wrong: o.wrong || {}, exams: Array.isArray(o.exams) ? o.exams : [],
        lang: ["zh", "both", "en"].indexOf(o.lang) >= 0 ? o.lang : "zh",
        activePack: o.activePack || BUILTIN_ID,
        updatedAt: Number(o.updatedAt) || 0
      };
    } catch (e) { return base; }
  }
  var P = load();
  var S = {
    pack: P.activePack, sub: null, tab: "syllabus",
    order: [], idx: 0, picked: null, exam: null, view: "main",
    aiFile: null, aiText: "", aiResult: null, aiTitle: ""
  };
  var sb = null, sbUser = null, syncState = "local", pushTimer = null;
  var clockTimer = null, uploadBusy = false;
  var MAX_PACKS = 30;

  function pack() {
    for (var i = 0; i < P.packs.length; i++) if (P.packs[i].id === S.pack) return P.packs[i];
    return P.packs[0] || builtinPack();
  }
  function subj(key) {
    var subs = pack().subjects || [];
    for (var i = 0; i < subs.length; i++) if (subs[i].key === key) return subs[i];
    return null;
  }
  function byId(id) {
    var qs = pack().questions || [];
    for (var i = 0; i < qs.length; i++) if (qs[i].id === id) return qs[i];
    return null;
  }
  function itemsOf(key) { return (pack().questions || []).filter(function (q) { return q.s === key; }); }
  function doneCount(key) { return itemsOf(key).filter(function (q) { return P.done[q.id]; }).length; }
  function wrongCount(key) { return itemsOf(key).filter(function (q) { return P.wrong[q.id]; }).length; }

  function save(push) {
    P.activePack = S.pack;
    P.updatedAt = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { toast("本地存储失败：空间可能已满，请到「管理」删除部分题库，或登录使用云同步"); }
    if (push !== false) {
      clearTimeout(pushTimer);
      pushTimer = setTimeout(pushCloud, 700);
    }
  }

  /* ---------- 云同步（与 study_data 看板共存，互不覆盖） ---------- */
  function paintSync() {
    var el = $("#syncPill");
    if (!el) return;
    el.className = "sync-pill" + (syncState === "syncing" ? " syncing" : syncState === "error" ? " error" : "");
    var label = syncState === "local" ? "本地保存" :
      syncState === "syncing" ? "同步中…" :
      syncState === "synced" ? "已云同步" : "同步失败（已存本地）";
    $("span", el).textContent = label;
  }
  async function pullCloud() {
    if (!sb || !sbUser) return;
    syncState = "syncing"; paintSync();
    try {
      var r = await sb.from("study_data").select("payload").eq("user_id", sbUser.id).maybeSingle();
      if (r.error) throw r.error;
      var remote = r.data && r.data.payload;
      var rk = remote && remote[CLOUD_KEY];
      if (rk && rk.data) {
        var rp = rk.data;
        if (Number(rk.updatedAt || 0) > Number(P.updatedAt || 0)) {
          var packs = (rp.packs || []).filter(function (p) { return p && p.id && Array.isArray(p.subjects); });
          if (!packs.some(function (p) { return p.id === BUILTIN_ID; })) packs.unshift(builtinPack());
          P.packs = packs;
          P.done = rp.done || {};
          P.wrong = rp.wrong || {};
          P.exams = rp.exams || [];
          P.lang = rp.lang || P.lang;
          P.activePack = rp.activePack || BUILTIN_ID;
          P.updatedAt = Number(rk.updatedAt) || Date.now();
          S.pack = P.activePack;
          S.sub = null; S.order = []; S.exam = null;
          try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {}
          render();
          toast("已从云端恢复刷题进度");
        }
      }
      syncState = "synced";
    } catch (e) {
      console.warn(e);
      syncState = "error";
    }
    paintSync();
  }
  async function pushCloud() {
    if (!sb || !sbUser) return;
    syncState = "syncing"; paintSync();
    try {
      var r0 = await sb.from("study_data").select("payload").eq("user_id", sbUser.id).maybeSingle();
      if (r0.error) throw r0.error;
      var base = (r0.data && r0.data.payload) || {};
      var merged = Object.assign({}, base, {});
      merged[CLOUD_KEY] = { updatedAt: Date.now(), data: P };
      var r = await sb.from("study_data").upsert({
        user_id: sbUser.id, payload: merged, updated_at: new Date().toISOString()
      }, { onConflict: "user_id" });
      if (r.error) throw r.error;
      syncState = "synced";
    } catch (e) {
      console.warn(e);
      syncState = "error";
    }
    paintSync();
  }
  function initCloud() {
    var tries = 0;
    var iv = setInterval(function () {
      if (!window.supabase) {
        if (++tries > 60) clearInterval(iv);
        return;
      }
      clearInterval(iv);
      try {
        sb = window.supabase.createClient(SB_URL, SB_KEY);
        sb.auth.getUser().then(function (r) {
          sbUser = (r && r.data && r.data.user) || null;
          if (sbUser) pullCloud(); else { syncState = "local"; paintSync(); }
        }).catch(function () {});
        sb.auth.onAuthStateChange(function (ev, sess) {
          sbUser = (sess && sess.user) || null;
          if (sbUser && (ev === "SIGNED_IN" || ev === "TOKEN_REFRESHED")) pullCloud();
          if (!sbUser) { syncState = "local"; paintSync(); }
        });
      } catch (e) { console.warn(e); }
    }, 100);
  }

  /* ---------- 双语渲染（工作版复用引擎，替换学习与考试用语） ---------- */
  var WORK_TEXT = {
    "上传复习材料 · AI 生成题库": "上传工作文档 · AI 生成题库",
    "不限学科 / 考试": "不限行业 / 岗位",
    "怎么用 · 三步出题库": "怎么用 · 三步出题库",
    "拖入 PDF / Word(.docx) / TXT / Markdown，或直接粘贴课本、笔记文字（40 字～6 万字）。": "拖入 SOP / 培训手册 / 业务制度 / 项目资料（PDF · Word · TXT · MD），或直接粘贴文字（40 字～6 万字）。",
    "填好题库名称和题量，约等 20–60 秒；AI 会整理出主题考点、复习笔记、选择题 / 填空题 / 简答题和解析。": "填好题库名称和题量，约等 20–60 秒；AI 会整理出业务要点、工作清单、情景选择题 / 填空题 / 案例题和解析。",
    "点「保存为我的题库」，顶部题库条就能切过去，照常刷题、模考、记错题。": "点「保存为我的题库」，顶部题库条就能切过去，照常练习、测评、记错题。",
    "扫描版 PDF / 图片没有文字层，读不出来；请用可复制文字的 PDF，或直接粘贴文字。": "扫描版 PDF / 图片没有文字层，读不出来；请用可复制文字的 PDF，或直接粘贴文字。",
    "材料只用于本次生成，不会公开；但请勿上传试卷原题、他人隐私等不该外传的内容。": "文档只用于本次生成，不会公开；但请勿上传涉密合同、客户个人信息或未公开资料。",
    "结果由 AI 整理，可能有疏漏；重要考点请对照课本 / 老师讲义核对。": "结果由 AI 整理，可能有疏漏；重要制度与流程请对照公司文件或业务负责人核对。",
    "资料很长时建议按章节拆开，一次生成一份题库效果更好。": "资料很长时建议按模块 / 部门拆开，一次生成一份题库效果更好。",
    "或直接粘贴材料文本（可选）": "或直接粘贴文档文本（可选）",
    "粘贴课本段落、笔记、公式、题目…": "粘贴制度条款、SOP 步骤、培训讲义、业务案例…",
    "例如：历史期中复习": "例如：新员工入职 SOP / 销售话术考核",
    "按你上传的材料整理的考点、复习笔记与练习题。切换「双语」可同时看中英文。": "按你上传的工作文档整理的要点、工作笔记与情景练习。切换「双语」可同时看中英文。",
    "题库总览": "题库总览",
    "最近模考": "最近测评",
    "考点": "要点",
    "考点清单": "要点清单",
    "复习资料": "工作笔记",
    "模考": "测评",
    "开始模考": "开始测评",
    "这一主题还没有复习资料。上传材料后 AI 会自动整理。": "这一模块还没有工作笔记。上传文档后 AI 会自动整理。",
    "这个主题还没有练习题，去上传材料生成吧。": "这个模块还没有练习题，去上传文档生成吧。",
    "按计时模考，过程中不给对错反馈，交卷后统一判分；错题自动进错题本。": "按计时测评，过程中不给对错反馈，交卷后统一判分；错题自动进错题本。",
    "再考一次": "再测一次",
    "去上传材料生成吧": "去上传文档生成吧",
    "＋ 上传材料生成": "＋ 上传文档生成",
    "我的复习题库": "我的工作题库",
    "我的复习材料": "我的工作文档",
    "请输入至少 40 字的材料": "请输入至少 40 字的文档内容",
    "请先上传材料或粘贴至少 40 字的文本。": "请先上传文档或粘贴至少 40 字的文本。",
    "提取到的文字太少，请换一份可复制文字的文件，或直接粘贴文本。": "提取到的文字太少，请换一份可复制文字的文档，或直接粘贴文本。",
    "提取到的文字太少，请检查文件内容": "提取到的文字太少，请检查文档内容",
    "材料过长，请控制在 60000 字以内": "文档过长，请控制在 60000 字以内",
    "一份题库": "一份题库"
  };
  function workText(s) {
    if (MODE !== "work" || !s) return s;
    return WORK_TEXT[s] || s;
  }
  function L(zh, en) {
    zh = workText(zh);
    en = workText(en);
    if (P.lang === "en") return esc(en || zh || "");
    var s = esc(zh || en || "");
    if (P.lang === "both" && en && en !== zh) s += '<div class="en" lang="en">' + esc(en) + "</div>";
    return s;
  }
  function Lblock(obj, field, cls) {
    var zh = obj && obj.zh ? obj.zh[field] : "";
    var en = obj && obj.en ? obj.en[field] : "";
    return '<div class="' + (cls || "") + '">' + L(zh, en) + "</div>";
  }
  function Llist(obj, field) {
    var zh = (obj && obj.zh && obj.zh[field]) || [];
    var en = (obj && obj.en && obj.en[field]) || [];
    var arr = P.lang === "en" ? (en.length ? en : zh) : (zh.length ? zh : en);
    var h = '<ol class="rubric">' + arr.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol>";
    if (P.lang === "both" && en.length && zh.length && en.join("|") !== zh.join("|")) {
      h += '<ol class="rubric en" lang="en">' + en.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol>";
    }
    return h;
  }
  function Ltext(obj, cls) {
    if (!obj) return "";
    var zh = obj.zh || "", en = obj.en || "";
    return '<div class="' + (cls || "") + '">' + L(zh, en) + "</div>";
  }
  function norm(s) {
    return String(s == null ? "" : s).toLowerCase()
      .replace(/[，。；;、]/g, "").replace(/\s+/g, "")
      .replace(/[−–—]/g, "-").replace(/×/g, "*").replace(/²/g, "2").replace(/³/g, "3");
  }
  function checkInput(q, val) {
    var nv = norm(val);
    if (!nv) return false;
    var ans = q.ans || [];
    if (ans.some(function (a) { return norm(a) === nv; })) return true;
    var num = parseFloat(nv.replace(/[^0-9.\-]/g, ""));
    if (!isNaN(num)) {
      return ans.some(function (a) {
        var an = parseFloat(norm(a).replace(/[^0-9.\-]/g, ""));
        return !isNaN(an) && Math.abs(an - num) < 1e-6;
      });
    }
    return false;
  }

  /* ---------- 渲染入口 ---------- */
  function render() {
    $$("#langbox button").forEach(function (b) {
      b.classList.toggle("on", b.dataset.lang === P.lang);
    });
    paintSync();
    renderPackChips();
    renderSide();
    if (S.view === "ai") return renderAI();
    if (!S.sub) return renderHome();
    renderSubject();
  }

  function renderPackChips() {
    $("#packChips").innerHTML = P.packs.map(function (p) {
      var cnt = (p.questions || []).length;
      return '<div class="pack-chip' + (p.id === S.pack ? " on" : "") + '" data-pack="' + esc(p.id) + '">' +
        esc(p.title) + '<span class="cnt">' + cnt + " 题</span></div>";
    }).join("");
    $$("#packChips [data-pack]").forEach(function (el) {
      el.onclick = function () {
        stopClock();
        S.pack = el.dataset.pack; S.sub = null; S.tab = "syllabus";
        S.order = []; S.idx = 0; S.exam = null; S.view = "main";
        save(); render();
      };
    });
    var chips = $("#packChips");
    if (chips) chips.scrollLeft = 0;
    syncPackBar(); setTimeout(syncPackBar, 80);
  }

  /* 题库条：题库变多时左右滑动（箭头 / 滚轮 / 触屏），并自动把当前题库滚进视野 */
  function syncPackBar() {
    var chips = $("#packChips");
    if (!chips) return;
    var bar = chips.parentElement;
    var more = chips.scrollWidth > chips.clientWidth + 4;
    if (bar) bar.classList.toggle("has-more", more);
    var prev = $("#packPrev"), next = $("#packNext");
    if (prev) prev.disabled = chips.scrollLeft <= 2;
    if (next) next.disabled = chips.scrollLeft + chips.clientWidth >= chips.scrollWidth - 2;
    var active = chips.querySelector(".pack-chip.on");
    if (active && more) {
      var ar = active.getBoundingClientRect(), cr = chips.getBoundingClientRect();
      if (ar.left < cr.left) chips.scrollLeft -= (cr.left - ar.left) + 14;
      else if (ar.right > cr.right) chips.scrollLeft += (ar.right - cr.right) + 14;
    }
  }
  (function bindPackBar() {
    var chips = $("#packChips"), prev = $("#packPrev"), next = $("#packNext");
    if (!chips) return;
    var step = function () { return Math.max(160, Math.round(chips.clientWidth * 0.7)); };
    if (prev) prev.onclick = function () { chips.scrollBy({ left: -step(), behavior: "smooth" }); };
    if (next) next.onclick = function () { chips.scrollBy({ left: step(), behavior: "smooth" }); };
    chips.addEventListener("scroll", syncPackBar, { passive: true });
    window.addEventListener("load", syncPackBar);
    chips.addEventListener("wheel", function (e) {
      if (chips.scrollWidth <= chips.clientWidth) return;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        chips.scrollLeft += e.deltaY;
      }
    }, { passive: false });
    window.addEventListener("resize", syncPackBar);
  })();

  /* 题库管理：重命名 / 删除（内置 PP2 不可删），最多保存 MAX_PACKS 个 */
  function openManage() {
    var rows = P.packs.map(function (p) {
      var builtin = p.id === BUILTIN_ID;
      return '<div class="pack-row">' +
        '<input type="text" data-ptitle="' + esc(p.id) + '" value="' + esc(p.title) + '"' + (builtin ? " disabled" : "") + ">" +
        '<span class="cnt">' + (p.questions || []).length + " " + L("题", "q") + "</span>" +
        (builtin
          ? '<span class="chip">' + L("内置", "Built-in") + "</span>"
          : '<button type="button" class="btn btn-xs btn-danger" data-pdel="' + esc(p.id) + '">' + L("删除", "Delete") + "</button>") +
        "</div>";
    }).join("");
    openModal('<h3>' + L("管理题库", "Manage packs") + "</h3>" +
      '<p class="small muted" style="margin:0 0 12px">' +
      L("共 " + P.packs.length + " / " + MAX_PACKS + " 个题库。题库多了可在顶部题库条用箭头或滚轮左右滑动；改名后点空白处即保存。",
        P.packs.length + " of " + MAX_PACKS + " packs. Use the arrows or scroll wheel on the pack bar when it gets long; edits save when you click away.") +
      "</p>" + rows +
      '<div class="row" style="margin-top:16px"><button type="button" class="btn btn-primary" id="mgClose">' + L("完成", "Done") + "</button></div>");
    $("#mgClose").onclick = function () { closeModal(); render(); };
    $$("#modal [data-ptitle]").forEach(function (inp) {
      inp.onchange = function () {
        var id = inp.dataset.ptitle, v = inp.value.trim();
        var p = P.packs.filter(function (x) { return x.id === id; })[0];
        if (!p) return;
        p.title = v || p.title;
        inp.value = p.title;
        save(); renderPackChips();
      };
    });
    $$("#modal [data-pdel]").forEach(function (b) {
      b.onclick = function () {
        var id = b.dataset.pdel;
        var p = P.packs.filter(function (x) { return x.id === id; })[0];
        if (!p) return;
        if (!confirm(L("删除题库「" + p.title + "」？里面的做题记录会一起移除。", "Delete pack “" + p.title + "”? Its practice history will be removed too."))) return;
        P.packs = P.packs.filter(function (x) { return x.id !== id; });
        (p.questions || []).forEach(function (q) { delete P.done[q.id]; delete P.wrong[q.id]; });
        if (S.pack === id) { S.pack = P.packs[0].id; S.sub = null; S.view = "main"; S.exam = null; stopClock(); }
        save(); render(); openManage();
        toast(L("已删除题库", "Pack deleted"));
      };
    });
  }

  function renderSide() {
    var p = pack();
    var h = '<div class="p-navitem home' + (!S.sub && S.view === "main" ? " on" : "") + '" data-home="1">📊 总体进度</div>';
    (p.subjects || []).forEach(function (s) {
      var tot = itemsOf(s.key).length, d = doneCount(s.key), w = wrongCount(s.key);
      h += '<div class="p-navitem' + (S.sub === s.key && S.view === "main" ? " on" : "") + '" data-sub="' + esc(s.key) + '">' +
        '<span class="dot" style="background:' + esc(s.color || "#FF6F9C") + '"></span>' +
        "<span>" + esc(P.lang === "en" ? (s.en || s.zh) : (s.zh || s.en)) + "</span>" +
        '<span class="p">' + d + "/" + tot + (w ? " ·" + w : "") + "</span></div>";
    });
    $("#sideList").innerHTML = h;
    $$("#sideList [data-home]").forEach(function (el) {
      el.onclick = function () { S.view = "main"; S.sub = null; stopClock(); S.exam = null; render(); };
    });
    $$("#sideList [data-sub]").forEach(function (el) {
      el.onclick = function () {
        stopClock();
        S.view = "main"; S.sub = el.dataset.sub; S.tab = "syllabus";
        S.order = []; S.idx = 0; S.picked = null; S.exam = null; render();
      };
    });
  }

  function renderHome() {
    var p = pack();
    var all = p.questions || [];
    var dn = all.filter(function (q) { return P.done[q.id]; }).length;
    var wg = all.filter(function (q) { return P.wrong[q.id]; }).length;
    var h = '<div class="card"><div class="examline">' +
      L(p.description || "按你上传的材料整理的考点、复习笔记与练习题。切换「双语」可同时看中英文。",
        "Subjects, notes and questions generated from your material. Switch to 双语 for bilingual view.") +
      "</div></div>";
    h += '<div class="card"><div class="h2"><span>' +
      L("题库总览", "Pack overview") + '</span><em>' + esc(p.title) + " · " + esc(p.source || "") + "</em></div>" +
      '<div class="row" style="gap:12px;margin-bottom:14px">' +
      '<span class="chip">📚 ' + (p.subjects || []).length + " " + L("个主题", "topics") + "</span>" +
      '<span class="chip">✏️ ' + all.length + " " + L("道题", "questions") + "</span>" +
      '<span class="chip">✅ ' + dn + " " + L("已做", "done") + "</span>" +
      '<span class="chip">💗 ' + wg + " " + L("错题", "to review") + "</span></div>" +
      '<div class="grid">';
    (p.subjects || []).forEach(function (s) {
      var tot = itemsOf(s.key).length, d = doneCount(s.key), w = wrongCount(s.key);
      var pct = tot ? Math.round(d * 100 / tot) : 0;
      h += '<div class="tile" data-go="' + esc(s.key) + '">' +
        '<div class="nm"><span class="dot" style="background:' + esc(s.color || "#FF6F9C") + '"></span>' +
        esc(P.lang === "en" ? (s.en || s.zh) : (s.zh || s.en)) + "</div>" +
        '<div class="cd">' + esc(s.code || "") + "</div>" +
        '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
        '<div class="st">' + d + " / " + tot + " " + L("已做", "done") +
        (w ? ' · <span style="color:var(--bad)">' + w + " " + L("错题", "wrong") + "</span>" : "") + "</div></div>";
    });
    h += "</div></div>";

    var recs = P.exams.filter(function (r) { return r.pack === S.pack; }).slice(0, 5);
    if (recs.length) {
      h += '<div class="card"><div class="h2">' + L("最近模考", "Recent exams") + "</div>";
      recs.forEach(function (r) {
        h += '<div class="pt"><div class="tx"><b>' + r.pct + "%</b> · " + r.score + "/" + r.total +
          ' <span class="muted tiny">· ' + esc(r.at) + " · " + esc(r.used) + "</span></div></div>";
      });
      h += "</div>";
    }
    $("#view").innerHTML = h;
    $$("#view [data-go]").forEach(function (el) {
      el.onclick = function () {
        S.sub = el.dataset.go; S.tab = "syllabus"; S.order = []; S.idx = 0; render();
      };
    });
  }

  function renderSubject() {
    var s = subj(S.sub);
    if (!s) return renderHome();
    var tot = itemsOf(s.key).length, d = doneCount(s.key), w = wrongCount(s.key);
    var tabs = [["syllabus", "考点", "Syllabus"], ["rev", "复习资料", "Revision"],
      ["practice", "练习", "Practice"], ["exam", "模考", "Exam"],
      ["wrong", "错题" + (w ? " (" + w + ")" : ""), "Mistakes" + (w ? " (" + w + ")" : "")]];
    var h = '<div class="tabs">' + tabs.map(function (t) {
      return '<div data-tab="' + t[0] + '" class="' + (S.tab === t[0] ? "on" : "") + '">' +
        esc(workText(P.lang === "en" ? t[2] : t[1])) + "</div>";
    }).join("") + "</div>";

    if (S.tab === "syllabus") {
      h += '<div class="card"><div class="examline">' + Ltext(s.exam) + "</div></div>";
      h += '<div class="card"><div class="h2">' + L("考点清单", "Key points") +
        '<em>' + esc(s.code || "") + "</em></div>";
      (s.points || []).forEach(function (p, i) {
        h += '<div class="pt"><div class="n">' + (i + 1) + '</div><div class="tx">' +
          Ltext(typeof p === "string" ? { zh: p, en: p } : p) + "</div></div>";
      });
      h += '<div class="row" style="margin-top:16px"><button class="btn btn-primary" data-start="1">' +
        L("开始练习 →", "Start practice →") + '</button><span class="kbd">' +
        L("已做 " + d + " / " + tot + " 题", d + " / " + tot + " done") + "</span></div></div>";
    } else if (S.tab === "rev") {
      var secs = (pack().revision || {})[s.key] || [];
      if (!secs.length) h += '<div class="card"><div class="empty"><div class="big">📝</div>' +
        L("这一主题还没有复习资料。上传材料后 AI 会自动整理。", "No revision notes for this topic yet.") + "</div></div>";
      secs.forEach(function (sec, i) {
        h += '<div class="card"><div class="revh"><span class="idx">' + (i + 1) + "</span>" +
          Ltext(sec.h || {}) + "</div>";
        (sec.items || []).forEach(function (it, j) {
          h += '<div class="pt"><div class="n">' + (j + 1) + '</div><div class="tx">' +
            Ltext(typeof it === "string" ? { zh: it, en: it } : it) + "</div></div>";
        });
        h += "</div>";
      });
    } else if (S.tab === "practice") {
      var list = itemsOf(s.key);
      if (!S.order.length || S.orderSub !== S.pack + "/" + s.key) {
        S.order = list.map(function (q) { return q.id; });
        S.orderSub = S.pack + "/" + s.key;
      }
      var q = byId(S.order[S.idx]);
      h += q ? renderQuestion(q, S.idx, S.order.length)
        : '<div class="card"><div class="empty"><div class="big">✨</div>' +
          L("这个主题还没有练习题，去上传材料生成吧。", "No questions yet — generate some from your material.") +
          '</div><div class="row" style="justify-content:center"><button class="btn btn-primary" data-g ai>' + workText("＋ 上传材料生成") + '</button></div></div>';
    } else if (S.tab === "wrong") {
      var ws = itemsOf(s.key).filter(function (q) { return P.wrong[q.id]; });
      h += ws.length
        ? ws.map(function (q) {
          return '<div class="wrong-item" data-redo="' + esc(q.id) + '"><span class="tag">' +
            esc(q.type === "mcq" ? L("选择", "MCQ") : q.type === "input" ? L("填空", "Short") : L("写作", "Writing")) +
            '</span><div class="t" style="margin-top:8px">' + Lblock(q, "q") + "</div></div>";
        }).join("")
        : '<div class="card"><div class="empty"><div class="big">🎉</div>' +
          L("还没有错题，继续练。", "Nothing to review yet.") + "</div></div>";
    } else if (S.tab === "exam") {
      h += S.exam && S.exam.sub === s.key && S.exam.running ? examRunHTML()
        : S.exam && S.exam.sub === s.key && S.exam.result ? examResultHTML()
        : examSetupHTML(s);
    }
    $("#view").innerHTML = h;
    bindSubject(s);
  }

  /* ---------- 题目 ---------- */
  function renderQuestion(q, i, n) {
    var isDone = !!P.done[q.id];
    var typeZh = q.type === "mcq" ? "选择题" : q.type === "input" ? "填空题" : "写作题";
    var typeEn = q.type === "mcq" ? "Multiple choice" : q.type === "input" ? "Short answer" : "Writing";
    var h = '<div class="card"><div class="qhead">' +
      '<span class="tag">' + (P.lang === "en" ? typeEn : typeZh) + "</span>" +
      (q.src ? '<span class="tag src">' + esc(q.src) + "</span>" : "") +
      "<span>" + (i + 1) + " / " + n + "</span>" +
      (isDone ? '<span class="tag done">' + L("已做", "done") + "</span>" : "") +
      '<span class="kbd" style="margin-left:auto">' + L("回车提交 · Ctrl+Enter 下一题", "Enter submit · Ctrl+Enter next") + "</span></div>";
    var pg = q.p && pack().passages && pack().passages[q.p];
    if (pg) {
      var pgZh = pg.zh || pg.en, pgEn = pg.en || pg.zh;
      h += '<div class="passage"><b>' + esc(pgEn.title || pgZh.title || "Reading") + "</b>";
      (P.lang === "en" ? pgEn.body : pgZh.body).forEach(function (t) { h += "<p>" + esc(t) + "</p>"; });
      if (P.lang === "both" && pgZh.body !== pgEn.body) {
        h += '<p class="en">' + esc((pgZh.body || []).join(" ")) + "</p>";
      }
      h += "</div>";
    }
    h += '<div class="qtext">' + Lblock(q, "q") + "</div>";
    if (q.type === "mcq") {
      var oZh = (q.zh && q.zh.o) || (q.en && q.en.o) || [];
      var oEn = (q.en && q.en.o) || oZh;
      var keys = ["A", "B", "C", "D", "E"];
      h += '<div id="opts">' + oZh.map(function (t, k) {
        var txt = P.lang === "en" ? (oEn[k] || t) : t;
        var extra = P.lang === "both" && oEn[k] && oEn[k] !== t ? '<div class="en">' + esc(oEn[k]) + "</div>" : "";
        return '<div class="opt" data-opt="' + k + '"><span class="k">' + keys[k] + "</span><span>" +
          esc(txt) + extra + "</span></div>";
      }).join("") + "</div>";
    } else if (q.type === "input") {
      h += '<input type="text" id="ans" placeholder="' + L("输入答案", "Type your answer") + '">' +
        '<div class="wc">' + L("注意单位与拼写", "Units and spelling matter") + "</div>";
    } else {
      var lim = (q.min || 0) + "–" + (q.max || 0);
      h += '<textarea id="ans" placeholder="' + L("在这里作答…", "Write here…") + '"></textarea>' +
        '<div class="wc" id="wc">0 / ' + lim + " " + L("词", "words") + "</div>";
    }
    h += '<div class="row" style="margin-top:16px">' +
      '<button class="btn btn-primary" id="submit">' + L("提交", "Submit") + "</button>" +
      '<button class="btn" id="showmodel">' + L("看答案 / 要点", "Model answer") + "</button>" +
      '<button class="btn" id="prev"' + (i === 0 ? " disabled" : "") + ">" + L("上一题", "Prev") + "</button>" +
      '<button class="btn" id="next"' + (i === n - 1 ? " disabled" : "") + ">" + L("下一题", "Next") + "</button>" +
      '</div><div class="fb" id="fb"></div></div>';
    return h;
  }

  function bindQuestion(q) {
    var fb = $("#fb");
    function verdict(right) {
      if (right) { P.done[q.id] = true; delete P.wrong[q.id]; }
      else P.wrong[q.id] = true;
      save(); renderSide();
      fb.className = "fb show " + (right ? "ok" : "bad");
      var head = right ? L("✅ 答对了", "✅ Correct") : L("💗 答错了，已加入错题本", "💗 Not quite — added to Mistakes");
      var extra = "";
      if (q.type === "input" && !right) extra = '<div style="margin-top:6px">' + L("参考答案：", "Accepted: ") +
        "<b>" + esc((q.ans || [])[0] || "") + "</b></div>";
      fb.innerHTML = '<div class="hd">' + head + "</div>" + Lblock(q, "e") + extra + Llist(q, "rubric");
      if (q.type === "input" && right) { var el2 = $("#ans"); if (el2) el2.disabled = true; }
    }
    function submit() {
      if (q.type === "mcq") {
        if (S.picked == null) return;
        var right = Number(S.picked) === Number(q.a);
        $$("#opts [data-opt]").forEach(function (el) {
          var k = Number(el.dataset.opt);
          el.classList.remove("sel");
          if (k === Number(q.a)) el.classList.add("ok");
          else if (k === Number(S.picked)) el.classList.add("bad");
          else el.classList.add("dim");
        });
        verdict(right);
      } else {
        var el = $("#ans"); if (!el) return;
        var val = el.value.trim();
        if (!val) return;
        if (q.type === "input") verdict(checkInput(q, val));
        else {
          P.done[q.id] = true; save(); renderSide();
          fb.className = "fb show ok";
          fb.innerHTML = '<div class="hd">' + L("已记录，请对照要点自查", "Saved — check against the key points") +
            "</div>" + Lblock(q, "e") + Llist(q, "rubric");
        }
      }
    }
    var b = $("#submit"); if (b) b.onclick = submit;
    var sm = $("#showmodel");
    if (sm) sm.onclick = function () {
      fb.className = "fb show ok";
      fb.innerHTML = '<div class="hd">' + L("参考答案 / 要点", "Model answer / key points") +
        "</div>" + Lblock(q, "e") + Llist(q, "rubric");
    };
    var pv = $("#prev"); if (pv) pv.onclick = function () { if (S.idx > 0) { S.idx--; S.picked = null; render(); } };
    var nx = $("#next"); if (nx) nx.onclick = function () { if (S.idx < S.order.length - 1) { S.idx++; S.picked = null; render(); } };
    $$("#opts [data-opt]").forEach(function (el) {
      el.onclick = function () {
        S.picked = el.dataset.opt;
        $$("#opts [data-opt]").forEach(function (x) { x.classList.remove("sel"); });
        el.classList.add("sel");
      };
    });
    var inp = $("#ans");
    if (inp) {
      inp.oninput = function () {
        if (q.type === "write" && $("#wc")) {
          var n = inp.value.trim() ? inp.value.trim().split(/\s+/).length : 0;
          var lim = (q.min || 0) + "–" + (q.max || 0);
          $("#wc").textContent = n + " / " + lim + " " + (P.lang === "en" ? "words" : "词");
          $("#wc").className = "wc" + (n > (q.max || 9999) ? " over" : "");
        }
      };
      if (q.type === "input") inp.onkeydown = function (e) { if (e.key === "Enter") { e.preventDefault(); submit(); } };
    }
  }

  /* ---------- 模考 ---------- */
  function stopClock() { if (clockTimer) { clearInterval(clockTimer); clockTimer = null; } }
  function fmtClock(sec) {
    sec = Math.max(0, sec);
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }
  function examSetupHTML(s) {
    var tot = itemsOf(s.key).length;
    var mins = pack().examMins || 45;
    var h = '<div class="card"><div class="examline">' +
      L("按计时模考，过程中不给对错反馈，交卷后统一判分；错题自动进错题本。",
        "Timed exam with no feedback until submission. Wrong answers go to Mistakes.") + "</div></div>";
    h += '<div class="card"><div class="row">' +
      '<label class="small muted">' + L("时长", "Time") + '</label>' +
      '<select id="exmin">' + [mins, Math.round(mins * 0.75), Math.round(mins * 1.5)].filter(function (v, i, a) {
        return v > 0 && a.indexOf(v) === i;
      }).map(function (v) { return '<option value="' + v + '">' + v + " " + L("分钟", "min") + "</option>"; }).join("") + "</select>" +
      '<label class="small muted">' + L("题量", "Questions") + '</label>' +
      '<select id="excount">' + [tot, Math.min(15, tot), Math.min(8, tot)].filter(function (v, i, a) {
        return v > 0 && a.indexOf(v) === i;
      }).map(function (v) { return '<option value="' + v + '">' + v + "</option>"; }).join("") + "</select>" +
      '<button class="btn btn-primary" id="exstart">' + L("开始模考", "Start") + "</button></div></div>";
    return h;
  }
  function examRunHTML() {
    var ex = S.exam;
    var q = byId(ex.ids[ex.i]);
    var left = Math.round((ex.endAt - Date.now()) / 1000);
    var h = '<div class="card soft"><div class="qjump">' + ex.ids.map(function (id, k) {
      var a = ex.ans[id];
      var done = a !== null && a !== undefined && String(a).trim() !== "";
      return '<b data-jump="' + k + '" class="' + (k === ex.i ? "cur" : done ? "answered" : "") + '">' + (k + 1) + "</b>";
    }).join("") + '</div></div>';
    h += '<div class="card"><div class="qhead"><span class="tag">' +
      (q.type === "mcq" ? L("选择", "MCQ") : q.type === "input" ? L("填空", "Short") : L("写作", "Writing")) +
      "</span><span>" + (ex.i + 1) + " / " + ex.ids.length + "</span>" +
      '<span class="clock' + (left < 300 ? " warn" : "") + '" id="clock" style="margin-left:auto">' + fmtClock(left) + "</span></div>";
    h += '<div class="qtext">' + Lblock(q, "q") + "</div>";
    var cur = ex.ans[q.id];
    if (q.type === "mcq") {
      var oZh = (q.zh && q.zh.o) || (q.en && q.en.o) || [];
      var oEn = (q.en && q.en.o) || oZh;
      var keys = ["A", "B", "C", "D", "E"];
      h += oZh.map(function (t, k) {
        var txt = P.lang === "en" ? (oEn[k] || t) : t;
        return '<div class="opt' + (String(cur) === String(k) ? " sel" : "") + '" data-xopt="' + k +
          '"><span class="k">' + keys[k] + "</span><span>" + esc(txt) + "</span></div>";
      }).join("");
    } else if (q.type === "input") {
      h += '<input type="text" id="xans" value="' + esc(cur || "") + '" placeholder="' + L("输入答案", "Type your answer") + '">';
    } else {
      h += '<textarea id="xans" placeholder="' + L("在这里作答…", "Write here…") + '">' + esc(cur || "") + "</textarea>";
    }
    h += '<div class="row" style="margin-top:16px">' +
      '<button class="btn" id="xprev"' + (ex.i === 0 ? " disabled" : "") + ">" + L("上一题", "Prev") + "</button>" +
      '<button class="btn" id="xnext"' + (ex.i === ex.ids.length - 1 ? " disabled" : "") + ">" + L("下一题", "Next") + "</button>" +
      '<button class="btn btn-danger" id="xsubmit" style="margin-left:auto">' + L("交卷", "Hand in") + "</button></div></div>";
    return h;
  }
  function examResultHTML() {
    var r = S.exam.result;
    var h = '<div class="card"><div class="row" style="gap:14px">' +
      '<div class="score-big">' + r.pct + "%</div>" +
      '<div><div class="muted">' + L("客观题", "Objective") + " " + r.score + " / " + r.total +
      (r.pending ? "（" + r.pending + " " + L("道写作题待自评", "writing to self-check") + "）" : "") + "</div>" +
      '<div class="muted tiny">' + esc(r.used) + " / " + r.mins + " " + L("分钟", "min") + "</div></div></div></div>";
    if (r.wrong.length) {
      h += '<div class="card"><div class="h2">' + L("错题（已进错题本）", "Wrong answers") + "</div>";
      r.wrong.forEach(function (id) {
        var q = byId(id); if (!q) return;
        h += '<div class="pt"><div class="tx"><div>' + esc(String((q.zh && q.zh.q) || (q.en && q.en.q) || "").split("\n")[0].slice(0, 90)) +
          '</div><div class="tiny" style="color:var(--ok);margin-top:4px">' + L("答案：", "Answer: ") +
          esc(q.type === "mcq" ? String.fromCharCode(65 + Number(q.a)) : ((q.ans || [])[0] || "")) + "</div></div></div>";
      });
      h += "</div>";
    }
    h += '<div class="row"><button class="btn btn-primary" id="exagain">' + L("再考一次", "Retake") + "</button>" +
      '<button class="btn" id="exwrong">' + L("去错题本", "Go to Mistakes") + "</button>" +
      '<button class="btn" id="expractice">' + L("逐题看解析", "Review answers") + "</button></div>";
    return h;
  }
  function submitExam(auto) {
    var ex = S.exam; if (!ex || !ex.running) return;
    stopClock();
    var score = 0, total = 0, pending = 0, wrong = [];
    ex.ids.forEach(function (id) {
      var q = byId(id), a = ex.ans[id];
      if (!q || q.type === "write") { pending++; return; }
      total++;
      var ok = q.type === "mcq" ? Number(a) === Number(q.a) : (a != null && String(a).trim() !== "" && checkInput(q, a));
      if (ok) { P.done[q.id] = true; delete P.wrong[q.id]; }
      else { wrong.push(id); P.wrong[q.id] = true; }
      if (ok) score++;
    });
    var usedSec = Math.max(0, ex.mins * 60 - Math.round((ex.endAt - Date.now()) / 1000));
    var used = Math.floor(usedSec / 60) + "′" + (usedSec % 60) + "″";
    var pct = total ? Math.round(score * 100 / total) : 0;
    ex.running = false;
    ex.result = { score: score, total: total, pct: pct, pending: pending, wrong: wrong, used: used, mins: ex.mins };
    var d = new Date();
    P.exams.unshift({
      pack: S.pack, sub: ex.sub,
      at: (d.getMonth() + 1) + "/" + d.getDate() + " " + ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2),
      score: score, total: total, pct: pct, used: used, mins: ex.mins
    });
    P.exams = P.exams.slice(0, 40);
    save(); render();
  }
  function bindExam() {
    var ex = S.exam;
    var st = $("#exstart");
    if (st) st.onclick = function () {
      var mins = Number($("#exmin").value) || pack().examMins || 45;
      var cnt = Number($("#excount").value) || itemsOf(S.sub).length;
      var ids = itemsOf(S.sub).map(function (q) { return q.id; });
      if (cnt < ids.length) {
        var fresh = ids.filter(function (id) { return !P.done[id]; });
        var rest = ids.filter(function (id) { return P.done[id]; });
        ids = fresh.concat(rest).slice(0, cnt);
      }
      S.exam = { sub: S.sub, ids: ids, ans: {}, i: 0, endAt: Date.now() + mins * 60000, mins: mins, running: true, result: null };
      render();
    };
    if (ex && ex.running) {
      ex.ids.forEach(function (id) { if (ex.ans[id] === undefined) ex.ans[id] = null; });
      $$("[data-jump]").forEach(function (el) {
        el.onclick = function () { ex.i = Number(el.dataset.jump); render(); };
      });
      $$("[data-xopt]").forEach(function (el) {
        el.onclick = function () {
          ex.ans[ex.ids[ex.i]] = el.dataset.xopt;
          $$("[data-xopt]").forEach(function (x) { x.classList.remove("sel"); });
          el.classList.add("sel");
        };
      });
      var xi = $("#xans");
      if (xi) xi.oninput = function () { ex.ans[ex.ids[ex.i]] = xi.value; };
      var xp = $("#xprev"); if (xp) xp.onclick = function () { if (ex.i > 0) { ex.i--; render(); } };
      var xn = $("#xnext"); if (xn) xn.onclick = function () { if (ex.i < ex.ids.length - 1) { ex.i++; render(); } };
      var xs = $("#xsubmit");
      if (xs) xs.onclick = function () {
        var un = ex.ids.filter(function (id) { var a = ex.ans[id]; return a == null || String(a).trim() === ""; }).length;
        if (confirm(L("确定交卷？" + (un ? "（还有 " + un + " 题未答）" : ""),
          "Hand in?" + (un ? " (" + un + " unanswered)" : "")))) submitExam();
      };
      stopClock();
      clockTimer = setInterval(function () {
        if (!S.exam || !S.exam.running) { stopClock(); return; }
        var left = Math.round((S.exam.endAt - Date.now()) / 1000);
        var c = $("#clock");
        if (c) { c.textContent = fmtClock(left); c.classList.toggle("warn", left < 300); }
        if (left <= 0) { stopClock(); submitExam(true); }
      }, 1000);
    }
    var again = $("#exagain"); if (again) again.onclick = function () { S.exam = null; render(); };
    var ew = $("#exwrong"); if (ew) ew.onclick = function () { S.exam = null; S.tab = "wrong"; render(); };
    var ep = $("#expractice"); if (ep) ep.onclick = function () {
      var first = (S.exam && S.exam.result && S.exam.result.wrong[0]) || null;
      S.exam = null; S.tab = "practice"; S.order = first ? [first] : []; S.orderSub = S.pack + "/" + S.sub; S.idx = 0; render();
    };
  }

  function bindSubject(s) {
    $$("#view [data-tab]").forEach(function (el) {
      el.onclick = function () {
        if (S.tab === "exam" && S.exam && S.exam.running) return;
        stopClock();
        S.tab = el.dataset.tab; S.order = []; S.idx = 0; S.picked = null;
        if (S.tab !== "exam" && S.exam && !S.exam.running) S.exam = null;
        render();
      };
    });
    var st = $("#view [data-start]");
    if (st) st.onclick = function () { S.tab = "practice"; S.order = []; S.idx = 0; render(); };
    $$("#view [data-redo]").forEach(function (el) {
      el.onclick = function () {
        S.tab = "practice"; S.order = [el.dataset.redo]; S.orderSub = S.pack + "/" + s.key; S.idx = 0; S.picked = null; render();
      };
    });
    var gai = $("#view [data-g='ai']");
    if (gai) gai.onclick = function () { S.view = "ai"; render(); };
    if (S.tab === "practice") {
      var q = byId(S.order[S.idx]);
      if (q) bindQuestion(q);
    }
    if (S.tab === "exam") bindExam();
  }

  /* ---------- AI 上传与生成 ---------- */
  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      if (document.querySelector('script[data-src="' + src + '"]')) return resolve();
      var s = document.createElement("script");
      s.src = src; s.async = true; s.dataset.src = src;
      s.onload = resolve;
      s.onerror = function () { reject(new Error("解析库加载失败，请检查网络")); };
      document.head.appendChild(s);
    });
  }
  async function extractFile(file) {
    var name = (file.name || "").toLowerCase();
    if (/\.pdf$/.test(name)) {
      if (file.size > 15 * 1048576) throw new Error("PDF 不能超过 15 MB");
      await loadScript(PDFJS);
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js";
      var buf = await file.arrayBuffer();
      var doc = await window.pdfjsLib.getDocument({ data: buf }).promise;
      var pages = Math.min(doc.numPages, 30), out = [];
      for (var i = 1; i <= pages; i++) {
        var page = await doc.getPage(i);
        var tc = await page.getTextContent();
        out.push(tc.items.map(function (x) { return x.str || ""; }).join(" "));
      }
      return out.join("\n\n");
    }
    if (/\.docx$/.test(name)) {
      if (file.size > 10 * 1048576) throw new Error("Word 文档不能超过 10 MB");
      await loadScript(MAMMOTH);
      var r = await window.mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
      return r.value || "";
    }
    if (/\.(txt|md)$/.test(name)) {
      if (file.size > 1024 * 1024) throw new Error("文本不能超过 1 MB");
      return await file.text();
    }
    throw new Error("支持 PDF / DOCX / TXT / MD，旧版 .doc 请先另存为 .docx");
  }

  function renderAI() {
    var f = S.aiFile;
    var h = '<div class="card"><div class="h2">' + L("上传复习材料 · AI 生成题库", "Upload material · AI generation") +
      '<em>' + L("不限学科 / 考试", "Any subject") + "</em></div>" +
      '<div class="guide">' +
      '<div class="guide-col">' +
      '<div class="guide-t">🍬 ' + L("怎么用 · 三步出题库", "How it works · 3 steps") + "</div>" +
      '<ol class="guide-steps">' +
      "<li><b>" + L("传材料", "Upload") + "：</b>" + L("拖入 PDF / Word(.docx) / TXT / Markdown，或直接粘贴课本、笔记文字（40 字～6 万字）。", "Drop a PDF / Word(.docx) / TXT / Markdown file, or paste your notes (40–60,000 chars).") + "</li>" +
      "<li><b>" + L("点 AI 生成", "Generate") + "：</b>" + L("填好题库名称和题量，约等 20–60 秒；AI 会整理出主题考点、复习笔记、选择题 / 填空题 / 简答题和解析。", "Set a title and question count, wait 20–60s; AI writes topics, notes and questions with explanations.") + "</li>" +
      "<li><b>" + L("存为题库", "Save") + "：</b>" + L("点「保存为我的题库」，顶部题库条就能切过去，照常刷题、模考、记错题。", "Click “Save as pack”, then switch to it from the pack bar to practise or take a mock exam.") + "</li>" +
      "</ol></div>" +
      '<div class="guide-col notes">' +
      '<div class="guide-t">⚠️ ' + L("注意事项", "Please note") + "</div>" +
      '<ul class="guide-list">' +
      "<li>" + L("扫描版 PDF / 图片没有文字层，读不出来；请用可复制文字的 PDF，或直接粘贴文字。", "Scanned PDFs and images have no text layer — use a text-based PDF or paste the text instead.") + "</li>" +
      "<li>" + L("材料只用于本次生成，不会公开；但请勿上传试卷原题、他人隐私等不该外传的内容。", "Your material is only used for this generation and is never published, but don’t upload private or copyrighted exam papers.") + "</li>" +
      "<li>" + L("结果由 AI 整理，可能有疏漏；重要考点请对照课本 / 老师讲义核对。", "AI output may contain mistakes — double-check key points against your textbook or teacher’s notes.") + "</li>" +
      "<li>" + L("免费模型偶尔排队限流，提示「调用过于频繁」时等几秒再点一次即可。", "The free model sometimes rate-limits — if it says too many requests, wait a few seconds and retry.") + "</li>" +
      "<li>" + L("未登录只存在本机浏览器；登录后自动同步云端，换设备也能接着刷。", "Without signing in, packs stay in this browser; sign in to sync them across devices.") + "</li>" +
      "<li>" + L("资料很长时建议按章节拆开，一次生成一份题库效果更好。", "For long material, generate one pack per chapter — quality is better.") + "</li>" +
      "</ul></div></div>" +
      '<div class="drop" id="drop"><div class="ico">📄</div><h3>' +
      L("把材料拖到这里，或点击选择文件", "Drop your file here or click to choose") + "</h3><p>" +
      L("材料只用于本次生成；保存后的题库随账号云同步", "Material is used for this generation only") + "</p>" +
      '<div class="formats"><span class="chip">PDF</span><span class="chip">DOCX</span><span class="chip">TXT</span><span class="chip">MD</span></div></div>' +
      '<input type="file" id="fileInput" accept=".pdf,.docx,.txt,.md" hidden>';
    if (f) {
      h += '<div class="file-card"><span style="font-size:24px">' + (/\.pdf$/i.test(f.name) ? "📕" : "📘") +
        '</span><div style="flex:1;min-width:0"><div class="nm">' + esc(f.name) + '</div>' +
        '<div class="sz">' + fmtBytes(f.size) + (S.aiText ? " · 已提取 " + S.aiText.length + " 字" : " · 解析中…") + "</div></div>" +
        '<button class="btn btn-xs" id="clearFile">' + L("移除", "Remove") + "</button></div>";
    }
    h += '<div style="margin-top:14px"><label class="small muted" style="font-weight:800;display:block;margin-bottom:6px">' +
      L("或直接粘贴材料文本（可选）", "Or paste text directly (optional)") + '</label>' +
      '<textarea id="aiText" style="min-height:110px" placeholder="' +
      L("粘贴课本段落、笔记、公式、题目…", "Paste notes, textbook passages, formulas…") + '">' + esc(S.aiText) + "</textarea></div>";
    h += '<div class="gen-opt"><label>' + L("题库名称", "Pack title") + '</label>' +
      '<input type="text" id="aiTitle" style="width:auto;flex:1;min-width:180px" value="' + esc(S.aiTitle) + '" placeholder="' +
      L("例如：历史期中复习", "e.g. Midterm revision") + '">' +
      '<label>' + L("题量", "Questions") + '</label><select id="aiCount">' +
      [8, 12, 16, 20].map(function (n) { return '<option value="' + n + '"' + (n === 12 ? " selected" : "") + ">" + n + "</option>"; }).join("") +
      '</select><button class="btn btn-primary" id="btnGen"' + (uploadBusy ? " disabled" : "") + ">✨ " +
      L("AI 生成", "Generate") + "</button></div>";
    h += '<div class="gen-steps" id="genSteps">' +
      ["📄 " + L("解析文件", "Parse"), "🧠 " + L("提炼考点", "Topics"), "✏️ " + L("生成题目", "Questions"), "💾 " + L("保存题库", "Save")].map(function (t, i) {
        return "<div" + (uploadBusy && i === 0 ? ' class="on"' : "") + ">" + t + "</div>";
      }).join("") + '</div><div class="prog"><i id="genProg" style="width:' + (uploadBusy ? "20%" : "0") + '"></i></div>' +
      '<div class="gen-note" id="genNote"></div></div>';

    if (S.aiResult) {
      var p = S.aiResult;
      h += '<div class="card"><div class="h2">' + L("生成结果预览", "Preview") + "</div>" +
        '<div class="row" style="gap:9px;margin-bottom:14px">' +
        '<span class="chip">📚 ' + (p.subjects || []).length + " " + L("个主题", "topics") + "</span>" +
        '<span class="chip">📝 ' + Object.keys(p.revision || {}).reduce(function (a, k) { return a + (p.revision[k] || []).length; }, 0) + " " + L("节笔记", "sections") + "</span>" +
        '<span class="chip">✏️ ' + (p.questions || []).length + " " + L("道题", "questions") + "</span></div>" +
        '<div class="row"><button class="btn btn-primary" id="btnSavePack">💾 ' + L("保存为我的题库", "Save as pack") + "</button>" +
        '<button class="btn" id="btnDiscard">' + L("丢弃", "Discard") + "</button></div></div>";
    }
    $("#view").innerHTML = h;
    bindAI();
  }

  function setStep(idx, note, isErr) {
    $$("#genSteps div").forEach(function (el, i) {
      el.className = i < idx ? "done" : i === idx ? "on" : "";
    });
    var pr = $("#genProg"); if (pr) pr.style.width = ((idx + 1) * 25) + "%";
    var nt = $("#genNote"); if (nt) { nt.textContent = note || ""; nt.className = "gen-note" + (isErr ? " err" : ""); }
  }

  function bindAI() {
    var drop = $("#drop"), input = $("#fileInput");
    if (drop) {
      drop.onclick = function () { input.click(); };
      drop.ondragover = function (e) { e.preventDefault(); drop.classList.add("drag"); };
      drop.ondragleave = function () { drop.classList.remove("drag"); };
      drop.ondrop = function (e) {
        e.preventDefault(); drop.classList.remove("drag");
        if (e.dataTransfer.files && e.dataTransfer.files[0]) pickFile(e.dataTransfer.files[0]);
      };
    }
    if (input) input.onchange = function () { if (input.files && input.files[0]) pickFile(input.files[0]); };
    var clr = $("#clearFile");
    if (clr) clr.onclick = function () { S.aiFile = null; S.aiText = ""; renderAI(); };
    var ta = $("#aiText");
    if (ta) ta.oninput = function () { S.aiText = ta.value; };
    var ti = $("#aiTitle");
    if (ti) ti.oninput = function () { S.aiTitle = ti.value; };
    var gen = $("#btnGen");
    if (gen) gen.onclick = generateAI;
    var saveBtn = $("#btnSavePack");
    if (saveBtn) saveBtn.onclick = function () {
      if (!S.aiResult) return;
      if (P.packs.length >= MAX_PACKS) {
        toast(L("最多保存 " + MAX_PACKS + " 个题库，请先在「管理」里删掉不用的", "Up to " + MAX_PACKS + " packs — delete some in Manage first"));
        return;
      }
      var p = S.aiResult;
      p.title = ($("#aiTitle") && $("#aiTitle").value.trim()) || p.title || "我的复习题库";
      p.source = "AI 生成";
      P.packs.push(p);
      S.pack = p.id; S.sub = null; S.view = "main"; S.tab = "syllabus"; S.aiResult = null; S.aiText = ""; S.aiFile = null;
      save(); render();
      toast("题库已保存" + (sbUser ? "并同步到云端" : "到本地"));
    };
    var dis = $("#btnDiscard");
    if (dis) dis.onclick = function () { S.aiResult = null; renderAI(); };
  }

  async function pickFile(file) {
    S.aiFile = file; S.aiText = ""; S.aiTitle = file.name.replace(/\.[^.]+$/, "");
    renderAI();
    try {
      var text = await extractFile(file);
      S.aiText = text.replace(/\s{3,}/g, "\n\n").trim();
      if (!$("#aiText")) return;
      $("#aiText").value = S.aiText;
      var card = $(".file-card .sz");
      if (card) card.textContent = fmtBytes(file.size) + " · 已提取 " + S.aiText.length + " 字";
      if (S.aiText.length < 40) setStep(0, L("提取到的文字太少，请换一份可复制文字的文件，或直接粘贴文本。", "Too little text extracted — try another file or paste text."), true);
    } catch (e) {
      S.aiFile = null;
      renderAI();
      setStep(0, e.message || String(e), true);
    }
  }

  async function generateAI() {
    if (uploadBusy) return;
    var text = ($("#aiText") && $("#aiText").value.trim()) || S.aiText || "";
    var title = ($("#aiTitle") && $("#aiTitle").value.trim()) || S.aiTitle || "我的复习材料";
    S.aiText = text; S.aiTitle = title;
    if (text.length < 40) return setStep(0, L("请先上传材料或粘贴至少 40 字的文本。", "Upload a file or paste at least 40 characters."), true);
    uploadBusy = true; S.aiResult = null;
    var btn = $("#btnGen"); if (btn) { btn.disabled = true; btn.textContent = "⏳ " + L("生成中…", "Generating…"); }
    setStep(1, L("正在提炼考点并命题，通常需要 10–30 秒…", "Generating topics and questions, about 10–30s…"));
    try {
      var res = await fetch(EXAM_FN, {
        method: "POST",
        headers: { apikey: SB_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ text: text.slice(0, 60000), title: title, lang: P.lang, mode: MODE, count: Number($("#aiCount") && $("#aiCount").value) || 12 })
      });
      var data = {};
      try { data = await res.json(); } catch (e) {}
      if (!res.ok || !data.ok) {
        if (res.status === 404) throw new Error(L("后台 AI 函数尚未部署：请先在 Supabase 控制台部署 generate-study 并配置 LLM_API_KEY。", "AI function is not deployed yet."));
        throw new Error(data.error || ("HTTP " + res.status));
      }
      setStep(2, L("正在整理题库结构…", "Organizing pack…"));
      S.aiResult = data.pack;
      setStep(3, L("生成完成，检查后点「保存为我的题库」即可使用。", "Done! Review and save your pack."));
      toast("✨ " + L("生成完成", "Generation complete"));
    } catch (e) {
      var msg = (e && e.message) || String(e);
      if (/频繁|429|限流|rate.limit/i.test(msg)) {
        msg = L("上游免费模型正在限流（429），请等 10–20 秒再点「生成」重试。若反复出现，可在 Supabase 把 LLM_MODEL 改为更稳定的 glm-4-flash，或 deploy 新版函数自动降级。", "The free model is rate-limited (429). Wait 10–20s and retry.");
      }
      setStep(1, msg, true);
    } finally {
      uploadBusy = false;
      renderAI();
    }
  }

  /* ---------- 导入 / 导出 ---------- */
  function openModal(html) {
    $("#modal").innerHTML = html;
    $("#modalWrap").classList.add("open");
  }
  function closeModal() { $("#modalWrap").classList.remove("open"); }
  $("#modalWrap").addEventListener("click", function (e) { if (e.target === this) closeModal(); });

  $("#btnNew").onclick = function () { S.view = "ai"; render(); };
  var mgBtn = $("#btnManage");
  if (mgBtn) mgBtn.onclick = openManage;
  $("#btnExport").onclick = function () {
    var blob = new Blob([JSON.stringify({ packs: P.packs, done: P.done, wrong: P.wrong, exams: P.exams }, null, 2)],
      { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "milo-practice-backup.json";
    a.click();
    URL.revokeObjectURL(a.href);
    toast("已导出题库备份");
  };
  $("#btnImport").onclick = function () {
    openModal('<h3>' + L("导入题库 JSON", "Import pack JSON") + '</h3>' +
      '<p class="small muted">' + L("支持本页导出的备份，或单个题库对象。", "Supports a backup file or a single pack object.") + "</p>" +
      '<input type="file" id="impFile" accept=".json">' +
      '<div class="row" style="margin-top:16px"><button class="btn" id="impCancel">' + L("取消", "Cancel") + "</button></div>");
    $("#impCancel").onclick = closeModal;
    $("#impFile").onchange = function (e) {
      var f = e.target.files[0]; if (!f) return;
      f.text().then(function (txt) {
        var o = JSON.parse(txt);
        var packs = Array.isArray(o.packs) ? o.packs : (o.subjects ? [o] : []);
        if (!packs.length) throw new Error("JSON 中没有有效题库");
        if (P.packs.length + packs.length > MAX_PACKS) throw new Error(L("题库最多 " + MAX_PACKS + " 个，请先在「管理」里删掉一些", "Up to " + MAX_PACKS + " packs — delete some first"));
        packs.forEach(function (p) {
          if (!p.id || !Array.isArray(p.subjects)) throw new Error("题库格式不正确");
          if (P.packs.some(function (x) { return x.id === p.id; })) p.id = p.id + "_" + Date.now().toString(36);
          P.packs.push(p);
        });
        if (o.done) Object.assign(P.done, o.done);
        if (o.wrong) Object.assign(P.wrong, o.wrong);
        S.pack = packs[0].id; S.sub = null; S.view = "main";
        save(); render(); closeModal(); toast("已导入 " + packs.length + " 个题库");
      }).catch(function (err) { toast("导入失败：" + err.message); });
    };
  };
  $$("#langbox button").forEach(function (b) {
    b.onclick = function () { P.lang = b.dataset.lang; save(); render(); };
  });
  document.onkeydown = function (e) {
    if (e.key === "Escape") closeModal();
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && S.view === "main" && S.tab === "practice") {
      var nx = $("#next"); if (nx && !nx.disabled) nx.click();
    }
  };

  render();
  initCloud();
})();
