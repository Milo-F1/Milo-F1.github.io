/* lighthouse: fixed beam that lights the copy, lamp glow, no mouse tracking */
(function () {
  "use strict";
  if (window.__lh) return;
  window.__lh = true;

  var ANGLE = -6;           /* fixed direction: to the right */

  var css = `
  #lhRig{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden}

  /* --- beam: three widening cones, brightness falls off radially --- */
  .lhBeamWrap{position:absolute;left:0;top:0;transform-origin:0 50%;will-change:transform}
  .lhBeam{position:absolute;left:0;mix-blend-mode:screen;pointer-events:none}
  .lhBeamWrap.left .lhBeam{opacity:.62}
  .lhBeam.far{top:-13vh;width:62vw;height:26vh;
    background:radial-gradient(ellipse 100% 50% at 0% 50%, rgba(255,240,190,.40) 0%, rgba(255,232,160,.18) 26%, rgba(255,226,140,.04) 62%, rgba(255,226,140,0) 100%);
    clip-path:polygon(0 50%, 100% 0%, 100% 100%);filter:blur(9px)}
  .lhBeam.mid{top:-5.4vh;width:32vw;height:10.8vh;
    background:radial-gradient(ellipse 100% 50% at 0% 50%, rgba(255,248,210,.92) 0%, rgba(255,238,175,.4) 28%, rgba(255,232,160,.08) 64%, rgba(255,232,160,0) 100%);
    clip-path:polygon(0 50%, 100% 4%, 100% 96%);filter:blur(1.8px)}
  .lhBeam.core{top:-1.8vh;width:15vw;height:3.6vh;
    background:radial-gradient(ellipse 100% 50% at 0% 50%, rgba(255,255,248,1) 0%, rgba(255,252,225,.75) 30%, rgba(255,246,205,.14) 70%, rgba(255,246,205,0) 100%);
    clip-path:polygon(0 50%, 100% 30%, 100% 70%);filter:blur(.5px)}

  /* --- lamp --- */
  #lhLamp{position:absolute;width:130px;height:130px;margin:-65px 0 0 -65px;pointer-events:none;mix-blend-mode:screen}
  #lhLamp .core{position:absolute;left:50%;top:50%;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;
    background:#fffdf2;box-shadow:0 0 18px 8px rgba(255,246,200,.95),0 0 50px 24px rgba(255,226,140,.5);
    animation:lhCore 2.8s ease-in-out infinite}
  #lhLamp .halo{position:absolute;inset:0;border-radius:50%;
    background:radial-gradient(circle, rgba(255,246,205,.5) 0%, rgba(255,232,150,.16) 34%, rgba(255,220,120,0) 68%);
    animation:lhHalo 4.6s ease-in-out infinite}
  @keyframes lhCore{0%,100%{transform:scale(1);opacity:.95}50%{transform:scale(1.16);opacity:1}}
  @keyframes lhHalo{0%,100%{opacity:.7;transform:scale(1)}50%{opacity:1;transform:scale(1.08)}}

  /* --- page shading: lit wedge follows the fixed beam --- */
  #lhShade{display:none!important}
  #lhWarm{display:none!important}

  body[data-userbg="1"] #lhShade,
  body[data-userbg="1"] #lhWarm{display:none}
  `;
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var rig = document.createElement("div");
  rig.id = "lhRig";
  rig.innerHTML =
    '<div class="lhBeamWrap right"><i class="lhBeam far"></i><i class="lhBeam mid"></i><i class="lhBeam core"></i></div>' +
    '<div class="lhBeamWrap left"><i class="lhBeam far"></i><i class="lhBeam mid"></i><i class="lhBeam core"></i></div>' +
    '<div id="lhLamp"><span class="halo"></span><span class="core"></span></div>';
  document.body.appendChild(rig);

  var shade = document.createElement("div"); shade.id = "lhShade";
  var warm = document.createElement("div"); warm.id = "lhWarm";
  document.body.appendChild(shade);
  document.body.appendChild(warm);

  var wraps = document.querySelectorAll(".lhBeamWrap");
  var lamp = document.getElementById("lhLamp");

  function beacon() {
    return { x: Math.round(window.innerWidth * 0.7375), y: Math.round(window.innerHeight * 0.29) };
  }

  function place() {
    var b = beacon();
    wraps.forEach(function (w) { w.style.left = b.x + "px"; w.style.top = b.y + "px"; });
    lamp.style.left = b.x + "px";
    lamp.style.top = b.y + "px";

    wraps.forEach(function (w) {
      w.style.transform = "rotate(" + (w.classList.contains("left") ? ANGLE + 180 : ANGLE) + "deg)";
    });

    shade.style.background =
      "conic-gradient(from " + (ANGLE - 16) + "deg at " + b.x + "px " + b.y + "px, " +
      "rgba(4,9,18,0) 0deg, rgba(4,9,18,0) 32deg, rgba(4,9,18,.12) 40deg, " +
      "rgba(4,9,18,.34) 52deg, rgba(4,9,18,.46) 360deg)";

    warm.style.background =
      "conic-gradient(from " + (ANGLE - 16) + "deg at " + b.x + "px " + b.y + "px, " +
      "rgba(255,232,170,.38) 0deg, rgba(255,232,170,.16) 32deg, rgba(255,226,150,0) 54deg, rgba(255,226,150,0) 360deg)";
  }

  window.addEventListener("resize", place);
  place();
})();
