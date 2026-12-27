/* Clay Pop 交互层：按钮点击回弹 + 首页 Mochi（像素风 · 暖色 · 会转头/眨眼） */
(function () {
  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  var MOCHI_SVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" shape-rendering=\"crispEdges\" class=\"mochi-svg\"><g class=\"m-head\"><path fill=\"#8a5a2b\" d=\"M5 2h1v1h-1zM27 2h1v1h-1zM6 3h2v1h-2zM25 3h2v1h-2zM6 4h1v1h-1zM8 4h2v1h-2zM23 4h2v1h-2zM26 4h1v1h-1zM6 5h1v1h-1zM10 5h2v1h-2zM21 5h2v1h-2zM26 5h1v1h-1zM6 6h1v1h-1zM12 6h3v1h-3zM16 6h1v1h-1zM18 6h3v1h-3zM26 6h1v1h-1zM6 7h1v1h-1zM15 7h1v1h-1zM17 7h1v1h-1zM26 7h1v1h-1zM6 8h1v1h-1zM26 8h1v1h-1zM6 9h1v1h-1zM26 9h1v1h-1zM6 10h1v1h-1zM26 10h1v1h-1zM6 11h1v1h-1zM26 11h1v1h-1zM6 12h1v1h-1zM26 12h1v1h-1zM5 13h1v1h-1zM27 13h1v1h-1zM5 14h1v1h-1zM27 14h1v1h-1zM4 15h1v1h-1zM28 15h1v1h-1zM4 16h1v1h-1zM28 16h1v1h-1zM4 17h1v1h-1zM28 17h1v1h-1zM4 18h1v1h-1zM28 18h1v1h-1zM4 19h1v1h-1zM28 19h1v1h-1zM4 20h1v1h-1zM28 20h1v1h-1zM5 21h1v1h-1zM27 21h1v1h-1zM5 22h1v1h-1zM27 22h1v1h-1zM6 23h1v1h-1zM14 23h1v1h-1zM17 23h1v1h-1zM26 23h1v1h-1zM6 24h1v1h-1zM16 24h1v1h-1zM26 24h1v1h-1zM7 25h1v1h-1zM25 25h1v1h-1zM8 26h1v1h-1zM24 26h1v1h-1zM9 27h2v1h-2zM22 27h2v1h-2zM11 28h5v1h-5zM17 28h5v1h-5zM16 29h1v1h-1z\"/><path fill=\"#ffe8b8\" d=\"M14 7h1v1h-1zM16 7h1v1h-1zM18 7h1v1h-1zM13 8h7v1h-7zM12 9h8v1h-8zM12 10h10v1h-10zM24 10h2v1h-2zM12 11h11v1h-11zM24 11h2v1h-2zM7 12h19v1h-19zM6 13h4v1h-4zM13 13h7v1h-7zM23 13h4v1h-4zM6 14h2v1h-2zM15 14h3v1h-3zM25 14h2v1h-2zM5 15h3v1h-3zM15 15h3v1h-3zM25 15h3v1h-3zM5 16h2v1h-2zM16 16h1v1h-1zM26 16h2v1h-2zM5 17h2v1h-2zM16 17h1v1h-1zM26 17h2v1h-2zM5 18h2v1h-2zM16 18h1v1h-1zM26 18h2v1h-2zM5 19h3v1h-3zM15 19h3v1h-3zM25 19h3v1h-3zM5 20h3v1h-3zM15 20h3v1h-3zM25 20h3v1h-3zM8 21h2v1h-2zM13 21h2v1h-2zM17 21h3v1h-3zM23 21h2v1h-2zM6 22h9v1h-9zM17 22h10v1h-10zM7 23h7v1h-7zM15 23h2v1h-2zM18 23h8v1h-8zM7 24h9v1h-9zM17 24h9v1h-9zM8 25h17v1h-17zM9 26h15v1h-15zM11 27h11v1h-11zM16 28h1v1h-1z\"/><path fill=\"#ffb454\" d=\"M7 4h1v1h-1zM25 4h1v1h-1zM7 5h1v1h-1zM9 5h1v1h-1zM23 5h1v1h-1zM25 5h1v1h-1zM7 6h2v1h-2zM11 6h1v1h-1zM21 6h1v1h-1zM24 6h2v1h-2zM7 7h2v1h-2zM24 7h2v1h-2zM7 8h2v1h-2zM24 8h2v1h-2zM7 9h2v1h-2zM20 9h1v1h-1zM24 9h2v1h-2zM7 10h2v1h-2zM11 10h1v1h-1zM7 11h2v1h-2zM10 11h2v1h-2z\"/><path fill=\"#ff9fb5\" d=\"M8 5h1v1h-1zM24 5h1v1h-1zM9 6h2v1h-2zM22 6h2v1h-2zM9 7h5v1h-5zM19 7h5v1h-5zM9 8h4v1h-4zM20 8h4v1h-4zM9 9h3v1h-3zM21 9h3v1h-3zM9 10h2v1h-2zM22 10h2v1h-2zM9 11h1v1h-1zM23 11h1v1h-1zM6 21h2v1h-2zM15 21h2v1h-2zM25 21h2v1h-2zM15 22h2v1h-2z\"/><g class=\"m-eye\"><path fill=\"#2f2a2c\" d=\"M10 13h3v1h-3zM20 13h3v1h-3zM8 14h7v1h-7zM18 14h7v1h-7zM8 15h1v1h-1zM11 15h4v1h-4zM18 15h1v1h-1zM21 15h4v1h-4zM7 16h2v1h-2zM11 16h5v1h-5zM17 16h2v1h-2zM21 16h5v1h-5zM7 17h9v1h-9zM17 17h9v1h-9zM7 18h9v1h-9zM17 18h9v1h-9zM8 19h7v1h-7zM18 19h7v1h-7zM8 20h7v1h-7zM18 20h7v1h-7zM10 21h3v1h-3zM20 21h3v1h-3z\"/></g><g class=\"m-pupil\"><path fill=\"#ffffff\" d=\"M9 15h2v1h-2zM19 15h2v1h-2zM9 16h2v1h-2zM19 16h2v1h-2z\"/></g><g class=\"m-closed\"><path fill=\"#2f2a2c\" d=\"M7 16h7v2h-7zM18 16h7v2h-7z\"/></g></g></svg>";

  function wireMochi(pet) {
    if (!pet || pet.__mochiWired) return;
    pet.__mochiWired = true;
    pet.innerHTML = MOCHI_SVG;

    var head  = pet.querySelector(".m-head");
    var eyes  = pet.querySelector(".m-eye");
    var pupil = pet.querySelector(".m-pupil");
    var lookX = 0, lookY = 0, lastMove = 0;

    function apply() {
      if (head)  head.setAttribute("transform",  "translate(" + (lookX * 1).toFixed(2) + "," + (lookY * 0.5).toFixed(2) + ")");
      if (eyes)  eyes.setAttribute("transform",  "translate(" + (lookX * 1).toFixed(2) + "," + (lookY * 0.4).toFixed(2) + ")");
      if (pupil) pupil.setAttribute("transform", "translate(" + (lookX * 1.5).toFixed(2) + "," + (lookY * 0.6).toFixed(2) + ")");
    }

    function onMove(e) {
      var r = pet.getBoundingClientRect();
      if (!r.width) return;
      lastMove = Date.now();
      var dx = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth * 0.42);
      var dy = (e.clientY - (r.top + r.height / 2)) / (window.innerHeight * 0.42);
      lookX = Math.max(-1, Math.min(1, dx));
      lookY = Math.max(-1, Math.min(1, dy));
      apply();
    }
    window.addEventListener("pointermove", onMove, { passive: true });

    function blink() { pet.classList.add("blink"); setTimeout(function () { pet.classList.remove("blink"); }, 140); }
    (function loopBlink() {
      setTimeout(function () { if (!document.hidden) blink(); loopBlink(); }, 2400 + Math.random() * 2600);
    })();

    (function idleLook() {
      setInterval(function () {
        if (document.hidden) return;
        if (Date.now() - lastMove < 2600) return;
        lookX = Math.sin(Date.now() / 1500) * 0.8;
        lookY = Math.sin(Date.now() / 2400) * 0.2;
        apply();
      }, 90);
    })();

    pet.addEventListener("click", function () {
      pet.classList.remove("pop");
      void pet.offsetWidth;
      pet.classList.add("pop");
      setTimeout(function () { pet.classList.remove("pop"); }, 640);
    });
  }

  ready(function () {
    document.addEventListener("click", function (e) {
      var b = e.target.closest(".btn,.px-btn,.btn-primary,.btn-ghost,.btn-quiet");
      if (!b) return;
      b.classList.remove("pop");
      void b.offsetWidth;
      b.classList.add("pop");
      setTimeout(function () { b.classList.remove("pop"); }, 460);
    });

    var scene = document.querySelector(".scene-inner");
    if (scene && !document.querySelector(".clay-mochi")) {
      scene.classList.add("clay-hero");
      var wrap = document.createElement("div");
      wrap.className = "clay-hero-text";
      while (scene.firstChild) wrap.appendChild(scene.firstChild);

      var pet = document.createElement("div");
      pet.className = "clay-mochi";
      pet.title = "戳一下 Mochi";

      var stage = document.createElement("div");
      stage.className = "clay-mochi-stage";
      stage.appendChild(pet);

      scene.appendChild(wrap);
      scene.appendChild(stage);
      wireMochi(pet);
    }
  });

  var css = document.createElement("style");
  css.textContent =
    ".scene-inner.clay-hero,.hero.clay-hero{display:flex!important;align-items:center;justify-content:space-between;gap:36px;" +
    "max-width:1060px;margin:0 auto;padding:0 24px}" +
    ".clay-hero-text{flex:1 1 auto;min-width:0;max-width:620px}" +
    ".clay-mochi-stage{flex:0 0 auto;display:flex;align-items:center;justify-content:center;z-index:3}" +
    "@media(max-width:900px){.scene-inner.clay-hero,.hero.clay-hero{flex-direction:column;align-items:flex-start}" +
    ".clay-mochi-stage{margin:26px auto 0}.clay-mochi{width:170px;height:170px}}" +
    ".mochi-svg{width:82%;height:82%;display:block;overflow:visible}" +
    ".mochi-svg .m-head,.mochi-svg .m-eye,.mochi-svg .m-pupil{transition:transform .12s ease-out}" +
    ".mochi-svg .m-closed{opacity:0}" +
    ".clay-mochi.blink .m-eye,.clay-mochi.blink .m-pupil{opacity:0}" +
    ".clay-mochi.blink .m-closed{opacity:1}";
  document.head.appendChild(css);
})();
