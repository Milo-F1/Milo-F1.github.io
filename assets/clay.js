/* Clay Pop 交互层：按钮点击回弹 + 首页 Mochi（桌宠 App 同款像素猫，会走路/转头/眨眼） */
(function () {
  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  /* ===== 以下像素猫来自 desktop-pet/sprites.js（Mochi 猫，橙色），原样复刻 ===== */
// 复刻 desktop-pet/sprites.js 的 Mochi 猫像素画（带转头 / 眨眼）
var LEGS = {
  wide:  ["...ob....bo.....", "...oo....oo....."],
  mid:   ["....ob..bo......", "....oo..oo......"],
  close: [".....obbo.......", ".....oooo......."],
  lift:  ["...ob....ob.....", "...oo....oo....."],
  sit:   ["..obb......bbo..", "..ooo......ooo.."],
  sit2:  ["..ob........bo..", "..oo........oo.."]
};
var CAT = {
  body: [
    "................",
    "...o........o...",
    "..obo......obo..",
    "..obboooooobbo..",
    "..obbsbbbbsbbo..",
    "..obweebbeewbo..",
    "..obeeeebbeeeo..",
    "..obbbbbbbbbbo..",
    "..obrbbbbrrbbo..",
    "..obbbbbbbbbbo..",
    "...obbbbbbbbo...",
    "....obbbbbbo...."
  ],
  legs: ["wide","mid","close","mid","lift","mid"]
};
var BASE = "#F5A25D";
function shade(hex, amt){var h=hex.replace("#","");var n=parseInt(h,16);var r=Math.max(0,Math.min(255,(n>>16)+amt));var g=Math.max(0,Math.min(255,((n>>8)&255)+amt));var b=Math.max(0,Math.min(255,(n&255)+amt));return "#"+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);}
var PAL = {o:"#2b2318",b:BASE,l:shade(BASE,30),d:shade(BASE,-50),e:"#1a1712",w:"#ffffff",r:"#ff9db0",s:shade(BASE,-26)};
function pad16(r){r=String(r);return r.length>=16?r.slice(0,16):r+"................".slice(0,16-r.length);}
function frameRows(frame){
  var f=frame%6; var bob=(f===1||f===3||f===5)?1:0; var rows=[];
  for(var i=0;i<bob;i++) rows.push("................");
  CAT.body.slice(0,12-bob).forEach(r=>rows.push(pad16(r)));
  var legKey=CAT.legs[f]||"mid";
  rows.push(pad16(LEGS[legKey][0])); rows.push(pad16(LEGS[legKey][1]));
  return rows;
}
// 转头：头（第 1–8 行）平移 ±1 格，眼睛再平移 ±1 格
function shiftEyes(rows, dx, hide){
  if(!dx && !hide) return rows;
  var out=rows.map(r=>r.split(""));
  // 1) 头部整体平移
  if(dx){
    for(var y=1;y<=8;y++){
      if(!out[y]) continue;
      var src=rows[y], nr=new Array(16).fill(".");
      for(var x=0;x<16;x++){ var c=src[x]; if(!c||c===".") continue; var nx=x+dx; if(nx>=0&&nx<16) nr[nx]=c; }
      out[y]=nr;
    }
  }
  // 2) 眼睛（e / w）再平移一格；眨眼时隐藏
  for(var y of [5,6]){
    if(!out[y]) continue;
    var r=out[y], cur=r.slice();
    var idx=[]; for(var i=0;i<16;i++) if(cur[i]==="e"||cur[i]==="w") idx.push(i);
    if(!idx.length) continue;
    for(var i of idx) r[i]="b";
    if(hide) continue;
    for(var i of idx){ var nx=i+dx; if(nx>=1&&nx<15) r[nx]=cur[i]; }
  }
  return out.map(r=>r.join(""));
}
function svgString(opts){
  var {frame=0,lookX=0,blink=false} = opts||{};
  var rows=frameRows(frame);
  rows=shiftEyes(rows, lookX, blink);
  function at(x,y){ if(y<0||y>=rows.length) return "."; if(x<0||x>=16) return "."; return rows[y][x]||"."; }
  var rects="";
  for(var y=0;y<rows.length;y++) for(var x=0;x<16;x++){
    var ch=rows[y][x]; if(!ch||ch===".") continue;
    var fill=PAL[ch]; if(!fill) continue;
    if(ch==="b"){ if(at(x,y+1)===".") fill=PAL.d; else if(at(x,y-1)===".") fill=PAL.l; }
    rects+='<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+fill+'"/>';
  }
  // 尾巴
  var wag=(frame%2===0)?0:1, tx=13+wag;
  rects+='<rect x="'+tx+'" y="8" width="1" height="4" fill="'+PAL.b+'"/>';
  rects+='<rect x="'+(tx+1)+'" y="7" width="1" height="2" fill="'+PAL.b+'"/>';
  rects+='<rect x="'+(tx+1)+'" y="7" width="1" height="1" fill="'+PAL.d+'"/>';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -4 16 20" shape-rendering="crispEdges" class="mochi-svg">'+rects+'</svg>';
}


  /* ===== 像素猫结束 ===== */

  function wireMochi(pet) {
    if (!pet || pet.__mochiWired) return;
    pet.__mochiWired = true;

    var lookX = 0, lastMove = 0, frame = 0, blinking = false, queued = false;

    function render() {
      queued = false;
      pet.innerHTML = svgString({ frame: frame, lookX: Math.round(lookX), blink: blinking });
    }
    function queueRender() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(render);
    }

    // 走路动画（4 帧循环）
    setInterval(function () {
      if (document.hidden) return;
      frame = (frame + 1) % 6;
      queueRender();
    }, 150);

    function onMove(e) {
      var r = pet.getBoundingClientRect();
      if (!r.width) return;
      lastMove = Date.now();
      var dx = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth * 0.42);
      var n = dx < -0.25 ? -1 : dx > 0.25 ? 1 : 0;
      if (n !== lookX) { lookX = n; queueRender(); }
    }
    window.addEventListener("pointermove", onMove, { passive: true });

    // 眨眼
    (function loopBlink() {
      setTimeout(function () {
        if (!document.hidden) {
          blinking = true; queueRender();
          setTimeout(function () { blinking = false; queueRender(); }, 130);
        }
        loopBlink();
      }, 2200 + Math.random() * 2600);
    })();

    // 鼠标长时间不动时自己左右看
    setInterval(function () {
      if (document.hidden) return;
      if (Date.now() - lastMove < 2600) return;
      var n = Math.sin(Date.now() / 1500) > 0.3 ? 1 : Math.sin(Date.now() / 1500) < -0.3 ? -1 : 0;
      if (n !== lookX) { lookX = n; queueRender(); }
    }, 220);

    pet.addEventListener("click", function () {
      pet.classList.remove("pop");
      void pet.offsetWidth;
      pet.classList.add("pop");
      setTimeout(function () { pet.classList.remove("pop"); }, 640);
    });

    render();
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
    ".mochi-svg{width:82%;height:96%;display:block;overflow:visible}" +
    ".mochi-svg rect{transition:none}";
  document.head.appendChild(css);
})();
