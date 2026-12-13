/* lighthouse: lamp, near/far beam that follows the mouse, sea horizon shimmer */
(function () {
  "use strict";
  if (window.__lh) return;
  window.__lh = true;

  var hasUserBg = function () { return document.body.getAttribute("data-userbg") === "1"; };

  var css = `
  #lhRig{position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden}
  #lhBeamWrap{position:absolute;left:0;top:0;transform-origin:0 50%;will-change:transform}
  /* far cone: long, faint */
  .lhBeam.far{position:absolute;left:0;top:-14vh;width:78vw;height:28vh;
    background:linear-gradient(90deg, rgba(255,240,180,.30) 0%, rgba(255,232,150,.14) 30%, rgba(255,226,140,.05) 62%, rgba(255,226,140,0) 100%);
    clip-path:polygon(0 50%, 100% 0%, 100% 100%);filter:blur(3px);mix-blend-mode:screen}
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

  /* sea horizon line from the reference: bright cyan stepped line */
  #lhHorizon{position:fixed;left:0;right:0;top:65.6%;height:3px;z-index:0;pointer-events:none;
    background:linear-gradient(90deg, rgba(127,227,255,.25), rgba(127,227,255,.95) 18%, rgba(200,245,255,1) 50%, rgba(127,227,255,.95) 82%, rgba(127,227,255,.25));
    box-shadow:0 0 12px 2px rgba(127,227,255,.55);animation:lhShimmer 5.5s ease-in-out infinite}
  @keyframes lhShimmer{0%,100%{opacity:.75;transform:translateY(0)}50%{opacity:1;transform:translateY(1px)}}
  #lhSea{position:fixed;left:0;right:0;top:66%;bottom:0;z-index:0;pointer-events:none;overflow:hidden}
  #lhSea i{position:absolute;left:0;width:200%;height:6px;display:block;opacity:.16;
    background-image:repeating-linear-gradient(90deg, rgba(150,230,255,.5) 0 30px, transparent 30px 54px);
    animation:lhSeaDrift 26s linear infinite}
  #lhSea .s1{top:8%;animation-duration:34s}
  #lhSea .s2{top:26%;opacity:.12;animation-duration:46s;animation-direction:reverse}
  #lhSea .s3{top:52%;opacity:.09;animation-duration:60s}
  @keyframes lhSeaDrift{from{transform:translateX(0)}to{transform:translateX(-54px)}}
  body[data-userbg="1"] #lhHorizon,body[data-userbg="1"] #lhSea{display:none}
  `;
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var rig = document.createElement("div");
  rig.id = "lhRig";
  rig.innerHTML =
    '<div id="lhBeamWrap"><i class="lhBeam far"></i><i class="lhBeam near"></i></div>' +
    '<div id="lhLamp"><span class="halo"></span><span class="core"></span></div>';
  document.body.appendChild(rig);

  var hz = document.createElement("div"); hz.id = "lhHorizon";
  document.body.appendChild(hz);
  var sea = document.createElement("div"); sea.id = "lhSea";
  sea.innerHTML = '<i class="s1"></i><i class="s2"></i><i class="s3"></i>';
  document.body.appendChild(sea);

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
