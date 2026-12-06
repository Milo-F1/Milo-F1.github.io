/* Cursor particles — drop this on any page: <script src=".../cursor/embed.js" defer></script> */
(function () {
  "use strict";
  if (window.__cursorFx) return;
  window.__cursorFx = true;
  var cv = document.createElement("canvas");
  cv.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:9999";
  document.body.appendChild(cv);
  var ctx = cv.getContext("2d");
  var DPR = Math.min(2, window.devicePixelRatio || 1);
  function size() {
    cv.width = innerWidth * DPR; cv.height = innerHeight * DPR;
    cv.style.width = innerWidth + "px"; cv.style.height = innerHeight + "px";
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  size(); addEventListener("resize", size);

  var parts = [], hue = 0;
  addEventListener("mousemove", function (e) {
    for (var i = 0; i < 3; i++) {
      hue = (hue + 6) % 360;
      parts.push({
        x: e.clientX + (Math.random() - .5) * 8,
        y: e.clientY + (Math.random() - .5) * 8,
        vx: (Math.random() - .5) * 1.2,
        vy: (Math.random() - .5) * 1.2 - .3,
        life: 1, decay: .02 + Math.random() * .015,
        r: 1.4 + Math.random() * 1.8,
        c: "hsl(" + hue + ",90%,62%)"
      });
    }
    if (parts.length > 800) parts.splice(0, parts.length - 800);
  }, { passive: true });

  (function loop() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (var i = parts.length - 1; i >= 0; i--) {
      var p = parts[i];
      p.x += p.vx; p.y += p.vy; p.vy += .008;
      p.life -= p.decay;
      if (p.life <= 0) { parts.splice(i, 1); continue; }
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (0.4 + p.life * 0.8), 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(loop);
  })();
})();
