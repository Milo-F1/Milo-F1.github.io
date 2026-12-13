/* lighthouse beam follows the mouse + animated water */
(function () {
  "use strict";
  if (window.__lh) return;
  window.__lh = true;

  function hasUserBg() {
    return document.body.getAttribute("data-userbg") === "1";
  }

  var css = `
  #lhRig{position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden}
  #lhBeamWrap{position:absolute;left:0;top:0;transform-origin:0 50%;will-change:transform}
  .lhBeam{position:absolute;left:0;top:-8vh;width:46vw;height:16vh;
    background:linear-gradient(90deg, rgba(255,244,200,.85) 0%, rgba(255,232,160,.40) 26%, rgba(255,226,140,.12) 58%, rgba(255,226,140,0) 100%);
    clip-path:polygon(0 50%, 100% 0%, 100% 100%);
    filter:blur(1px);
    mix-blend-mode:screen;}
  .lhBeam.back{opacity:.35;transform:scaleX(-1)}
  #lhHalo{position:absolute;width:26vmax;height:26vmax;margin:-13vmax 0 0 -13vmax;border-radius:50%;
    background:radial-gradient(circle, rgba(255,246,205,.75) 0%, rgba(255,232,150,.28) 32%, rgba(255,220,120,0) 70%);
    mix-blend-mode:screen;animation:lhPulse 3.4s ease-in-out infinite}
  @keyframes lhPulse{0%,100%{opacity:.85;transform:scale(1)}50%{opacity:1;transform:scale(1.06)}}
  #lhWater{position:fixed;left:0;right:0;bottom:0;height:18vh;pointer-events:none;z-index:0;overflow:hidden;
    background:linear-gradient(180deg, rgba(8,32,48,0) 0%, rgba(8,34,52,.55) 45%, rgba(5,20,30,.92) 100%)}
  #lhWater i{position:absolute;left:0;width:200%;height:16px;display:block;
    background-repeat:repeat-x;background-size:120px 16px;}
  #lhWater .wa{bottom:11vh;height:16px;opacity:.55;background-image:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22120%22%20height%3D%2216%22%3E%3Cpath%20d%3D%22M0%200%20L0%206%20L6%206%20L6%202%20L12%202%20L12%206%20L18%206%20L18%2010%20L24%2010%20L24%206%20L30%206%20L30%202%20L36%202%20L36%206%20L42%206%20L42%2010%20L48%2010%20L48%206%20L54%206%20L54%202%20L60%202%20L60%206%20L66%206%20L66%2010%20L72%2010%20L72%206%20L78%206%20L78%202%20L84%202%20L84%206%20L90%206%20L90%2010%20L96%2010%20L96%206%20L102%206%20L102%202%20L108%202%20L108%206%20L114%206%20L114%2010%20L120%2010%20L120%200%20Z%22%20fill%3D%22%238fe3ff%22%2F%3E%3C%2Fsvg%3E");animation:lhDrift 9s linear infinite}
  #lhWater .wb{bottom:7.4vh;height:16px;opacity:.42;background-image:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22120%22%20height%3D%2216%22%3E%3Cpath%20d%3D%22M0%200%20L0%206%20L6%206%20L6%202%20L12%202%20L12%206%20L18%206%20L18%2010%20L24%2010%20L24%206%20L30%206%20L30%202%20L36%202%20L36%206%20L42%206%20L42%2010%20L48%2010%20L48%206%20L54%206%20L54%202%20L60%202%20L60%206%20L66%206%20L66%2010%20L72%2010%20L72%206%20L78%206%20L78%202%20L84%202%20L84%206%20L90%206%20L90%2010%20L96%2010%20L96%206%20L102%206%20L102%202%20L108%202%20L108%206%20L114%206%20L114%2010%20L120%2010%20L120%200%20Z%22%20fill%3D%22%236fc6e6%22%2F%3E%3C%2Fsvg%3E");animation:lhDrift 14s linear infinite reverse}
  #lhWater .wc{bottom:3.8vh;height:16px;opacity:.32;background-image:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22120%22%20height%3D%2216%22%3E%3Cpath%20d%3D%22M0%200%20L0%206%20L6%206%20L6%202%20L12%202%20L12%206%20L18%206%20L18%2010%20L24%2010%20L24%206%20L30%206%20L30%202%20L36%202%20L36%206%20L42%206%20L42%2010%20L48%2010%20L48%206%20L54%206%20L54%202%20L60%202%20L60%206%20L66%206%20L66%2010%20L72%2010%20L72%206%20L78%206%20L78%202%20L84%202%20L84%206%20L90%206%20L90%2010%20L96%2010%20L96%206%20L102%206%20L102%202%20L108%202%20L108%206%20L114%206%20L114%2010%20L120%2010%20L120%200%20Z%22%20fill%3D%22%234fa8c8%22%2F%3E%3C%2Fsvg%3E");animation:lhDrift 20s linear infinite}
  #lhWater .wd{bottom:1vh;height:16px;opacity:.22;background-image:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22120%22%20height%3D%2216%22%3E%3Cpath%20d%3D%22M0%200%20L0%206%20L6%206%20L6%202%20L12%202%20L12%206%20L18%206%20L18%2010%20L24%2010%20L24%206%20L30%206%20L30%202%20L36%202%20L36%206%20L42%206%20L42%2010%20L48%2010%20L48%206%20L54%206%20L54%202%20L60%202%20L60%206%20L66%206%20L66%2010%20L72%2010%20L72%206%20L78%206%20L78%202%20L84%202%20L84%206%20L90%206%20L90%2010%20L96%2010%20L96%206%20L102%206%20L102%202%20L108%202%20L108%206%20L114%206%20L114%2010%20L120%2010%20L120%200%20Z%22%20fill%3D%22%232f7f96%22%2F%3E%3C%2Fsvg%3E");animation:lhDrift 26s linear infinite reverse}
  @keyframes lhDrift{from{background-position:0 0}to{background-position:-120px 0}}to{background-position:-96px 0}}
  body[data-userbg="1"] #lhWater{display:none}
  @media (max-width:720px){.lhBeam{width:80vw}#lhHalo{width:40vmax;height:40vmax;margin:-20vmax 0 0 -20vmax}}
  `;
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var rig = document.createElement("div");
  rig.id = "lhRig";
  rig.innerHTML =
    '<div id="lhHalo"></div>' +
    '<div id="lhBeamWrap"><i class="lhBeam"></i><i class="lhBeam back"></i></div>';
  document.body.appendChild(rig);

  var water = document.createElement("div");
  water.id = "lhWater";
  water.innerHTML = '<i class="wa"></i><i class="wb"></i><i class="wc"></i><i class="wd"></i>';
  document.body.appendChild(water);

  var wrap = document.getElementById("lhBeamWrap");
  var halo = document.getElementById("lhHalo");

  /* beacon position: the lighthouse sits right-of-centre in the background */
  function beacon() {
    var w = window.innerWidth, h = window.innerHeight;
    return { x: w * 0.735, y: h * 0.30 };
  }

  function place() {
    var b = beacon();
    wrap.style.left = b.x + "px";
    wrap.style.top = b.y + "px";
    halo.style.left = b.x + "px";
    halo.style.top = b.y + "px";
  }

  var tx = window.innerWidth * 0.2, ty = window.innerHeight * 0.5;
  function aim() {
    var b = beacon();
    var ang = Math.atan2(ty - b.y, tx - b.x) * 180 / Math.PI;
    wrap.style.transform = "rotate(" + ang + "deg)";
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
  place(); aim();

  /* hide when the user has their own background */
  var mo = new MutationObserver(function () {
    if (hasUserBg()) { rig.style.display = "none"; }
    else { rig.style.display = ""; }
  });
  mo.observe(document.body, { attributes: true, attributeFilter: ["data-userbg"] });
})();
