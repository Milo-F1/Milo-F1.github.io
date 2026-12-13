/* lighthouse: lamp, near/far beam that follows the mouse, sea horizon shimmer */
(function () {
  "use strict";
  if (window.__lh) return;
  window.__lh = true;

  var hasUserBg = function () { return document.body.getAttribute("data-userbg") === "1"; };

  var css = `
  #lhRig{position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden}
  #lhBeamWrap{position:absolute;left:0;top:0;transform-origin:0 50%;will-change:transform}
  /* light modelled by shape: narrow core -> widening cones */
  .lhBeam.core{position:absolute;left:0;top:-1.6vh;width:12vw;height:3.2vh;
    background:linear-gradient(90deg, rgba(255,255,245,1) 0%, rgba(255,250,220,.85) 60%, rgba(255,248,210,0) 100%);
    clip-path:polygon(0 50%, 100% 0%, 100% 100%);filter:blur(.4px);mix-blend-mode:screen;opacity:.95}
  .lhBeam.mid{position:absolute;left:0;top:-5vh;width:30vw;height:10vh;
    background:linear-gradient(90deg, rgba(255,246,200,.85) 0%, rgba(255,236,170,.45) 45%, rgba(255,230,150,.08) 85%, rgba(255,230,150,0) 100%);
    clip-path:polygon(0 50%, 100% 0%, 100% 100%);filter:blur(1.4px);mix-blend-mode:screen}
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
  var raf = null;
  document.addEventListener("mousemove", function (e) {
    if (hasUserBg()) { rig.style.display = "none"; return; }
    rig.style.display = "";
    tx = e.clientX; ty = e.clientY;
    if (raf) return;
    raf = requestAnimationFrame(function () { raf = null; aim(); });
  }, { passive: true });

  window.addEventListener("resize", function () { place(); aim(); });
  tx = window.innerWidth * 0.2; ty = window.innerHeight * 0.55;
  place(); aim();

  new MutationObserver(function () {
    rig.style.display = hasUserBg() ? "none" : "";
  }).observe(document.body, { attributes: true, attributeFilter: ["data-userbg"] });
})();
