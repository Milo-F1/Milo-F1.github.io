/* ============================================================
   Guided tour — the pet introduces the site
   ============================================================ */
(function () {
  "use strict";
  if (!window.Mochi) return;

  var KEY = "mochi_tour_done_v1";

  var STEPS = [
    { sel: null, text: "Hi! I'm Mochi. Want a quick tour of the site?" },
    { sel: "#projects", text: "This is what I've been building — small tools for studying." },
    { sel: ".card.feature", text: "Start here: a focus timer, photo notes for mistakes, and simple stats." },
    { sel: ".card[data-tour='pet']", text: "Or make your own pet. It follows you around every page." },
    { sel: "#about", text: "A short bit about who's making these." },
    { sel: "#contact", text: "Ideas, bugs, anything — email works best." },
    { sel: null, text: "That's it. Have fun!" }
  ];

  var css = [
    "#tourSpot{position:absolute;z-index:9997;border:2px solid #06c;border-radius:16px;",
    "pointer-events:none;opacity:0;transition:all .32s cubic-bezier(.4,0,.2,1);",
    "box-shadow:0 0 0 6px rgba(0,102,204,.12)}",
    "#tourSpot.on{opacity:1}",
    "#tourCard{position:absolute;z-index:9999;width:300px;max-width:calc(100vw - 32px);",
    "background:#fff;border:1px solid #e8e8ed;border-radius:16px;padding:16px 18px;",
    "box-shadow:0 18px 44px rgba(20,30,60,.16);opacity:0;transform:translateY(6px);",
    "transition:opacity .22s ease,transform .22s ease;",
    "font:15px/1.55 -apple-system,BlinkMacSystemFont,'PingFang SC',sans-serif;color:#1d1d1f}",
    "#tourCard.on{opacity:1;transform:translateY(0)}",
    "#tourCard p{margin:0 0 14px}",
    "#tourCard .trow{display:flex;align-items:center;gap:10px}",
    "#tourCard .tstep{font-size:12px;color:#86868b;margin-right:auto}",
    "#tourCard button{font:inherit;border-radius:999px;cursor:pointer;border:1px solid transparent;padding:8px 16px;font-size:13.5px;font-weight:600}",
    "#tourNext{background:#06c;color:#fff}",
    "#tourNext:hover{background:#0055aa}",
    "#tourSkip{background:transparent;color:#6e6e73;padding:8px 10px}",
    "#tourSkip:hover{color:#1d1d1f}",
    "@media (max-width:520px){#tourCard{width:calc(100vw - 32px)}}"
  ].join("\n");

  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var spot = document.createElement("div");
  spot.id = "tourSpot";
  var card = document.createElement("div");
  card.id = "tourCard";
  card.innerHTML =
    '<p id="tourText"></p>' +
    '<div class="trow">' +
      '<span class="tstep" id="tourStep"></span>' +
      '<button id="tourSkip" type="button">Skip</button>' +
      '<button id="tourNext" type="button">Next</button>' +
    '</div>';

  var i = 0, running = false;
  var textEl, stepEl, nextBtn, skipBtn;

  function mount() {
    document.body.appendChild(spot);
    document.body.appendChild(card);
    textEl = document.getElementById("tourText");
    stepEl = document.getElementById("tourStep");
    nextBtn = document.getElementById("tourNext");
    skipBtn = document.getElementById("tourSkip");
    nextBtn.addEventListener("click", function () { go(i + 1); });
    skipBtn.addEventListener("click", finish);

    if (!localStorage.getItem(KEY)) {
      setTimeout(function () { start(); }, 1400);
    }
  }

  function start() {
    i = 0;
    running = true;
    go(0);
  }

  function go(n) {
    if (!running) return;
    if (n >= STEPS.length) return finish();

    i = n;
    var st = STEPS[i];
    var target = st.sel ? document.querySelector(st.sel) : null;

    textEl.textContent = st.text;
    stepEl.textContent = (i + 1) + " / " + STEPS.length;
    nextBtn.textContent = i === STEPS.length - 1 ? "Done" : "Next";

    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(function () { place(target); }, 380);
    } else {
      spot.classList.remove("on");
      // slightly below centre
      var cx = window.innerWidth / 2 - 150;
      var cy = window.innerHeight / 2 - 40;
      card.style.left = Math.max(16, cx) + "px";
      card.style.top = cy + "px";
      card.classList.add("on");
      if (i === 0) window.Mochi.walkTo(window.innerWidth / 2);
      else window.Mochi.walkTo(window.innerWidth / 2);
      window.Mochi.say(st.text, 4200);
    }
  }

  function place(target) {
    var r = target.getBoundingClientRect();
    var sx = window.scrollX, sy = window.scrollY;

    spot.style.left = (r.left + sx - 6) + "px";
    spot.style.top = (r.top + sy - 6) + "px";
    spot.style.width = (r.width + 12) + "px";
    spot.style.height = (r.height + 12) + "px";
    spot.classList.add("on");

    var below = r.bottom + 14;
    var cardTop = below;
    if (below + 160 > window.innerHeight) {
      cardTop = Math.max(12, r.top - 170);
    }
    var left = Math.min(
      Math.max(16, r.left),
      window.innerWidth - 316
    );
    card.style.left = left + "px";
    card.style.top = (cardTop + sy) + "px";
    card.classList.add("on");

    window.Mochi.walkTo(r.left + r.width / 2);
    window.Mochi.say(window.Mochi && STEPS[i] ? STEPS[i].text : "", 4200);
  }

  function finish() {
    running = false;
    spot.classList.remove("on");
    card.classList.remove("on");
    try { localStorage.setItem(KEY, "1"); } catch (e) {}
  }

  window.MochiTour = { start: start, skip: finish };

  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);
})();
