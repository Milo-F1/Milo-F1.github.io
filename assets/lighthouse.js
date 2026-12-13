/* lighthouse: lamp, near/far beam that follows the mouse, sea horizon shimmer */
(function () {
  "use strict";
  if (window.__lh) return;
  window.__lh = true;

  var hasUserBg = function () { return document.body.getAttribute("data-userbg") === "1"; };

  var css = `
  #lhRig{position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden}
  #lhBeamWrap{position:absolute;left:0;top:0;transform-origin:0 50%;will-change:transform}
  /* distance model: cone widens + radial falloff from the lamp */
  .lhBeam.core{position:absolute;left:0;top:-1.9vh;width:16vw;height:3.8vh;
    background:radial-gradient(ellipse 100% 50% at 0% 50%, rgba(255,255,248,1) 0%, rgba(255,252,225,.8) 30%, rgba(255,246,205,.18) 72%, rgba(255,246,205,0) 100%);
    clip-path:polygon(0 50%, 100% 22%, 100% 78%);filter:blur(.5px);mix-blend-mode:screen}
  .lhBeam.mid{position:absolute;left:0;top:-5.5vh;width:34vw;height:11vh;
    background:radial-gradient(ellipse 100% 50% at 0% 50%, rgba(255,246,200,.8) 0%, rgba(255,238,175,.42) 28%, rgba(255,232,160,.1) 66%, rgba(255,232,160,0) 100%);
    clip-path:polygon(0 50%, 100% 0%, 100% 100%);filter:blur(2px);mix-blend-mode:screen}
  .lhBeam.far{position:absolute;left:0;top:-13vh;width:64vw;height:26vh;
    background:radial-gradient(ellipse 100% 50% at 0% 50%, rgba(255,240,190,.42) 0%, rgba(255,232,160,.2) 26%, rgba(255,226,140,.05) 62%, rgba(255,226,140,0) 100%);
    clip-path:polygon(0 50%, 100% 0%, 100% 100%);filter:blur(9px);mix-blend-mode:screen}
  .lhBeam.far{position:absolute;left:0;top:-13vh;width:66vw;height:26vh;
    background:linear-gradient(90deg, rgba(255,240,190,.35) 0%, rgba(255,232,160,.16) 40%, rgba(255,226,140,.05) 75%, rgba(255,226,140,0) 100%);
    clip-path:polygon(0 50%, 100% 0%, 100% 100%);filter:blur(8px);mix-blend-mode:screen}
  /* near cone: short, bright */
  .lhBeam.near{position:absolute;left:0;top:-6vh;width:30vw;height:12vh;
    background:linear-gradient(90deg, rgba(255,252,225,.95) 0%, rgba(255,240,180,.55) 35%, rgba(255,228,140,.12) 75%, rgba(255,228,140,0) 100%);
    clip-path:polygon(0 50%, 100% 0%, 100% 100%);filter:blur(.6px);mix-blend-mode:screen}
  #lhLamp{position:absolute;width:120px;height:120px;margin:-60px 0 0 -60px;pointer-events:none;mix-blend-mode:screen}
  #lhLamp .core{position:absolute;left:50%;top:50%;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;
    background:#fffdf2;box-shadow:0 0 18px 8px rgba(255,246,200,.95),0 0 46px 22px rgba(255,226,140,.55);
    animation:lhCore 2.6s ease-in-out infinite}
  #lhLamp .halo{position:absolute;inset:0;border-radius:50%;
    background:radial-gradient(circle, rgba(255,246,205,.55) 0%, rgba(255,232,150,.18) 34%, rgba(255,220,120,0) 68%);
    animation:lhHalo 4.2s ease-in-out infinite}
  @keyframes lhCore{0%,100%{transform:scale(1);opacity:.95}50%{transform:scale(1.18);opacity:1}}
  @keyframes lhHalo{0%,100%{opacity:.75;transform:scale(1)}50%{opacity:1;transform:scale(1.1)}}

  #lhHorizon,#lhSea{display:none!important}

  /* the beam lights the page: everything is dim except the wedge */
  #lhShade{position:fixed;inset:0;z-index:60;pointer-events:none;
    background:radial-gradient(circle at 50% 50%, rgba(3,8,16,.62), rgba(3,8,16,.72));
    transition:background .08s linear}
  #lhWarm{position:fixed;inset:0;z-index:61;pointer-events:none;mix-blend-mode:soft-light;opacity:.9}
  body[data-nolight="1"] #lhShade,body[data-nolight="1"] #lhWarm{display:none}
  body[data-userbg="1"] #lhShade,body[data-userbg="1"] #lhWarm{display:none}
  `;
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var rig = document.createElement("div");
  rig.id = "lhRig";
  rig.innerHTML =
    '<div id="lhBeamWrap"><i class="lhBeam far"></i><i class="lhBeam mid"></i><i class="lhBeam core"></i></div>' +
    '<div id="lhLamp"><span class="halo"></span><span class="core"></span></div>';
  document.body.appendChild(rig);
  var shade = document.createElement("div"); shade.id = "lhShade";
  var warm  = document.createElement("div"); warm.id = "lhWarm";
  document.body.appendChild(shade); document.body.appendChild(warm);


  var wrap = document.getElementById("lhBeamWrap");
  var lamp = document.getElementById("lhLamp");

  function beacon() {
    return { x: window.innerWidth * 0.7375, y: window.innerHeight * 0.29 };
  }
  function place() {
    var b = beacon();
    wrap.style.left = b.x + "px"; wrap.style.top = b.y + "px";
    lamp.style.left = b.x + "px"; lamp.style.top = b.y + "px";
  }
  var tx = 0, ty = 0;
  function aim() {
    var b = beacon();
    wrap.style.transform = "rotate(" + (Math.atan2(ty - b.y, tx - b.x) * 180 / Math.PI) + "deg)";
  }
  var shadeEl = document.getElementById("lhShade");
  var warmEl  = document.getElementById("lhWarm");

  function paintLight() {
    var b = beacon();
    var ang = Math.atan2(ty - b.y, tx - b.x) * 180 / Math.PI;
    /* 20° 透明楔形 = 被照亮区域，其余压暗 */
    shadeEl.style.background =
      "conic-gradient(from " + (ang - 11) + "deg at " + b.x + "px " + b.y + "px, " +
      "rgba(4,9,18,0) 0deg, rgba(4,9,18,0) 26deg, " +
      "rgba(4,9,18,.28) 34deg, rgba(4,9,18,.46) 46deg, rgba(4,9,18,.52) 360deg)";
    warmEl.style.background =
      "conic-gradient(from " + (ang - 11) + "deg at " + b.x + "px " + b.y + "px, " +
      "rgba(255,226,150,.42) 0deg, rgba(255,226,150,.16) 26deg, rgba(255,226,150,0) 46deg, rgba(255,226,150,0) 360deg)";
  }

  /* fixed beam: no mouse tracking, it just lights the text */
  var FIXED_ANGLE = 168;   // degrees, pointing left-down toward the copy
  function applyFixed() {
    wrap.style.transform = "rotate(" + FIXED_ANGLE + "deg)";
    var b = beacon();
    shadeEl.style.background =
      "conic-gradient(from " + (FIXED_ANGLE - 15) + "deg at " + b.x + "px " + b.y + "px, " +
      "rgba(4,9,18,0) 0deg, rgba(4,9,18,0) 34deg, rgba(4,9,18,.22) 42deg, " +
      "rgba(4,9,18,.44) 54deg, rgba(4,9,18,.52) 360deg)";
    warmEl.style.background =
      "conic-gradient(from " + (FIXED_ANGLE - 15) + "deg at " + b.x + "px " + b.y + "px, " +
      "rgba(255,226,150,.30) 0deg, rgba(255,226,150,.14) 34deg, rgba(255,226,150,0) 56deg, rgba(255,226,150,0) 360deg)";
  }

  window.addEventListener("resize", function () { place(); applyFixed(); });
  place(); applyFixed();

  new MutationObserver(function () {
    rig.style.display = hasUserBg() ? "none" : "";
  }).observe(document.body, { attributes: true, attributeFilter: ["data-userbg"] });
})();
