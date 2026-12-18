/* Clay Pop 交互层：按钮点击回弹 + 首页 Mochi 黏土展示注入 */
(function () {
  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  ready(function () {
    // 1) 按钮点击弹一下
    document.addEventListener("click", function (e) {
      var b = e.target.closest(".btn,.px-btn,.btn-primary,.btn-ghost,.btn-quiet");
      if (!b) return;
      b.classList.remove("pop");
      void b.offsetWidth;
      b.classList.add("pop");
      setTimeout(function () { b.classList.remove("pop"); }, 460);
    });

    // 2) 仅首页 hero 注入 Mochi 黏土展示卡（用原来的 mochi.png，不重画形象）
    //    .scene-inner 是首页专有结构，避免在其他工具页误插入
    var scene = document.querySelector(".scene-inner");
    if (scene && !document.querySelector(".clay-mochi")) {
      // 让 hero 变成左右分栏：包一层 clay-hero
      scene.classList.add("clay-hero");
      var wrap = document.createElement("div");
      wrap.className = "clay-hero-text";
      while (scene.firstChild) wrap.appendChild(scene.firstChild);

      var pet = document.createElement("div");
      pet.className = "clay-mochi";
      pet.title = "戳一下 Mochi";
      pet.innerHTML = '<img src="assets/mochi.png" alt="Mochi">';

      var stage = document.createElement("div");
      stage.className = "clay-mochi-stage";
      stage.appendChild(pet);

      scene.appendChild(wrap);
      scene.appendChild(stage);

      pet.addEventListener("click", function () {
        pet.classList.remove("pop");
        void pet.offsetWidth;
        pet.classList.add("pop");
        setTimeout(function () { pet.classList.remove("pop"); }, 640);
      });
    }
  });

  // 3) 注入 hero 分栏所需的内联样式（避免改动原文件大量 CSS）
  var css = document.createElement("style");
  css.textContent =
    ".scene-inner.clay-hero,.hero.clay-hero{display:flex!important;align-items:center;justify-content:space-between;gap:36px;" +
    "max-width:1060px;margin:0 auto;padding:0 24px}" +
    ".clay-hero-text{flex:1 1 auto;min-width:0;max-width:620px}" +
    ".clay-mochi-stage{flex:0 0 auto;display:flex;align-items:center;justify-content:center;z-index:3}" +
    "@media(max-width:900px){.scene-inner.clay-hero,.hero.clay-hero{flex-direction:column;align-items:flex-start}" +
    ".clay-mochi-stage{margin:26px auto 0}.clay-mochi{width:170px;height:170px}}";
  document.head.appendChild(css);
})();
