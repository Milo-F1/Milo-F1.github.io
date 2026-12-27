/* ============================================================
   Milo 首页 · 轻互动层（无依赖）
   按钮回弹 / Mochi 说话 / 粒子 / 滚动入场 / 进度条 / 音效开关
   ============================================================ */
(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fxOn = !reduce && localStorage.getItem("milo_home_fx") !== "0";
  var audio = null;

  function saveFx() {
    try { localStorage.setItem("milo_home_fx", fxOn ? "1" : "0"); } catch (e) {}
  }

  function boop(pitch) {
    if (!fxOn) return;
    try {
      if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === "suspended") audio.resume();
      var o = audio.createOscillator(), g = audio.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(pitch || 520, audio.currentTime);
      o.frequency.exponentialRampToValueAtTime((pitch || 520) * 1.45, audio.currentTime + 0.09);
      g.gain.setValueAtTime(0.0001, audio.currentTime);
      g.gain.exponentialRampToValueAtTime(0.055, audio.currentTime + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.14);
      o.connect(g); g.connect(audio.destination);
      o.start(); o.stop(audio.currentTime + 0.15);
    } catch (e) {}
  }

  /* 顶部阅读进度条 */
  var bar = document.getElementById("scrollProgress");
  if (bar) {
    var onScroll = function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (h > 0 ? Math.min(100, window.scrollY / h * 100) : 0) + "%";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* 滚动入场（渐进增强：只有 JS 正常运行才启用隐藏态） */
  var reveals = document.querySelectorAll(".reveal");
  if (!reduce && "IntersectionObserver" in window && reveals.length) {
    document.documentElement.classList.add("js-anim");
    var io = new IntersectionObserver(function (rows) {
      rows.forEach(function (r) {
        if (r.isIntersecting) { r.target.classList.add("in"); io.unobserve(r.target); }
      });
    }, { rootMargin: "0px 0px -40px 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
    setTimeout(function () {
      reveals.forEach(function (el) { el.classList.add("in"); });
    }, 4000);
  }

  /* Mochi 台词与飞出爱心 */
  var lines = [
    "戳一下我呀 ♡", "今天也要好好学哦！", "喵～ 我在这里 ✦",
    "要不要开个番茄钟？", "我会跟着鼠标跑～", "别熬夜呀，早点睡 ★",
    "错题本记得复习哦！", "Mochi 给你加油 ✿"
  ];
  var idx = 0, wellIdx = 0;
  var bubble = document.querySelector(".mochi-bubble");
  var say = document.querySelector(".mochi-say");
  var well = document.querySelector(".clay-mochi-well");

  function nextLine() {
    idx = (idx + 1) % lines.length;
    if (bubble) bubble.textContent = lines[idx];
    if (say) say.textContent = lines[(idx + 3) % lines.length];
  }
  function flyHearts(host) {
    if (!fxOn || reduce) return;
    var glyphs = ["♡", "✦", "★", "✿"];
    for (var i = 0; i < 3; i++) {
      var s = document.createElement("span");
      s.className = "mochi-fx";
      s.textContent = glyphs[(idx + i) % glyphs.length];
      s.style.left = (44 + i * 12) + "%";
      s.style.top = (34 + (i % 2) * 14) + "%";
      s.style.setProperty("--dx", (i - 1) * 34 + "px");
      s.style.color = ["#FF6F9C", "#FFC93C", "#5BC8BE"][i];
      (host || document.body).appendChild(s);
      setTimeout(function (n) { return function () { n.remove(); }; }(s), 950);
    }
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest(".btn,.px-btn,.cbtn");
    if (b) {
      b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
      setTimeout(function () { b.classList.remove("pop"); }, 460);
      boop(520);
    }
    var pet = e.target.closest(".clay-mochi");
    if (pet) {
      pet.classList.remove("pop"); void pet.offsetWidth; pet.classList.add("pop");
      setTimeout(function () { pet.classList.remove("pop"); }, 640);
      nextLine();
      if (well) {
        wellIdx = (wellIdx + 1) % 3;
        well.classList.toggle("w2", wellIdx === 1);
        well.classList.toggle("w3", wellIdx === 2);
      }
      flyHearts(well);
      boop(660);
    }
    var mini = e.target.closest(".mochi-mini-stage");
    if (mini) {
      mini.classList.remove("pop"); void mini.offsetWidth; mini.classList.add("pop");
      setTimeout(function () { mini.classList.remove("pop"); }, 640);
      nextLine();
      flyHearts(document.querySelector(".mochi-panel"));
      boop(700);
    }
  });

  /* 特效开关 */
  var toggle = document.getElementById("fxToggle");
  function paintToggle() {
    if (!toggle) return;
    toggle.classList.toggle("off", !fxOn);
    toggle.textContent = fxOn ? "✨" : "🔇";
    toggle.title = fxOn ? "关闭动效与音效" : "开启动效与音效";
  }
  if (toggle) {
    toggle.addEventListener("click", function () {
      fxOn = !fxOn;
      saveFx();
      paintToggle();
      if (fxOn) boop(620);
    });
  }
  paintToggle();

  /* 光标拖尾粒子（仅桌面端） */
  if (!reduce && !("ontouchstart" in window)) {
    var colors = ["#FF6F9C", "#FFC93C", "#5BC8BE", "#A78BFA"];
    var last = 0, ci = 0;
    window.addEventListener("mousemove", function (e) {
      if (!fxOn) return;
      var now = Date.now();
      if (now - last < 95) return;
      last = now;
      var d = document.createElement("span");
      d.className = "cursor-dot";
      d.style.left = (e.clientX - 5) + "px";
      d.style.top = (e.clientY - 5) + "px";
      d.style.background = colors[ci++ % colors.length];
      d.style.setProperty("--cx", ((ci % 2 ? 1 : -1) * 16) + "px");
      document.body.appendChild(d);
      setTimeout(function () { d.remove(); }, 720);
    }, { passive: true });
  }
})();
