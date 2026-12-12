/* site chat: public room + direct messages */
(function () {
  "use strict";
  if (window.__miloChat) return;
  window.__miloChat = true;

  var SB_URL = "https://zrjgbkdhtrnidzgyzkiv.supabase.co";
  var SB_KEY = "sb_publishable_TJHNTfap3rSp0E8SLvmdqA_sx3FeRYm";
  var base = "/assets/";

  var sb = null, me = null, myName = "", tab = "public", dm = null, people = [], timer = null, avatars = {};
  var seen = Number(localStorage.getItem("chat_seen") || 0);

  /* ---------- styles ---------- */
  var css = `
  #chatFab{position:fixed;left:16px;bottom:16px;z-index:9998;width:54px;height:54px;border-radius:50%;
    border:0;background:#0066cc;color:#fff;font-size:23px;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.28);
    display:flex;align-items:center;justify-content:center}
  #chatFab:hover{filter:brightness(1.08)}
  #chatDot{position:absolute;top:-2px;right:-2px;min-width:19px;height:19px;border-radius:10px;background:#ff3b30;
    color:#fff;font:700 11px/19px -apple-system,sans-serif;text-align:center;padding:0 5px;display:none}
  #chatPanel{position:fixed;left:16px;bottom:80px;z-index:9999;width:min(360px,calc(100vw - 32px));height:min(520px,calc(100vh - 120px));
    background:#fff;border-radius:16px;box-shadow:0 18px 48px rgba(0,0,0,.24);display:none;flex-direction:column;overflow:hidden;
    font:14px -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;color:#1d1d1f;border:1px solid #e8e8ed}
  #chatPanel.on{display:flex}
  .chat-h{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #eee;background:#fafafc}
  .chat-h b{font-size:14px}
  .chat-h .x{margin-left:auto;background:none;border:0;font-size:20px;color:#8a8a90;cursor:pointer;line-height:1}
  .chat-tabs{display:flex;gap:6px;padding:8px 12px;border-bottom:1px solid #f0f0f3}
  .chat-tabs button{border:0;background:#f2f2f6;color:#555;border-radius:9px;padding:6px 12px;font:inherit;font-size:12.5px;cursor:pointer}
  .chat-tabs button.on{background:#0066cc;color:#fff}
  .chat-body{flex:1;overflow-y:auto;padding:10px 12px;display:flex;flex-direction:column;gap:8px;background:#fbfbfd}
  .chat-m{max-width:80%;padding:7px 11px;border-radius:13px;background:#fff;border:1px solid #ececf1;font-size:13px;line-height:1.5;word-break:break-word}
  .chat-m.mine{align-self:flex-end;background:#0066cc;color:#fff;border-color:#0066cc}
  .chat-m .who{display:flex;align-items:center;gap:6px;font-size:10.5px;opacity:.75;margin-bottom:3px}
  .chat-m .av img{width:100%;height:100%;border-radius:50%;object-fit:cover}
  .chat-m .av{overflow:hidden;width:17px;height:17px;border-radius:50%;background:#e6eefb;color:#0066cc;display:inline-flex;
    align-items:center;justify-content:center;font-weight:800;font-size:9.5px;flex-shrink:0}
  .chat-m.mine .av{background:rgba(255,255,255,.22);color:#fff}
  .chat-empty{color:#9a9aa0;font-size:12.5px;text-align:center;margin:auto;line-height:1.7;padding:0 20px}
  .chat-foot{display:flex;gap:8px;padding:10px 12px;border-top:1px solid #eee;background:#fff}
  .chat-foot input{flex:1;border:1px solid #e2e2e8;border-radius:10px;padding:9px 11px;font:inherit;font-size:13px;outline:none}
  .chat-foot input:focus{border-color:#0066cc}
  .chat-foot button{border:0;background:#0066cc;color:#fff;border-radius:10px;padding:0 15px;font:inherit;font-size:13px;font-weight:600;cursor:pointer}
  .chat-ppl{padding:8px;overflow-y:auto;flex:1;background:#fbfbfd}
  .chat-p{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:10px;cursor:pointer}
  .chat-p:hover{background:#f0f4fa}
  .chat-p .av{width:28px;height:28px;border-radius:50%;background:#e6eefb;color:#0066cc;display:flex;align-items:center;
    justify-content:center;font-weight:700;font-size:12px;flex-shrink:0}
  .chat-note{font-size:11.5px;color:#9a9aa0;padding:8px 12px;border-top:1px solid #f0f0f3}
  @media (max-width:520px){#chatPanel{left:10px;right:10px;width:auto;bottom:74px}}
  `;
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- markup ---------- */
  var fab = document.createElement("button");
  fab.id = "chatFab";
  fab.setAttribute("aria-label", "Chat");
  fab.innerHTML = '💬<span id="chatDot"></span>';
  document.body.appendChild(fab);

  var panel = document.createElement("div");
  panel.id = "chatPanel";
  panel.innerHTML =
    '<div class="chat-h"><b>聊天</b><span id="chatTitle" style="font-size:11.5px;color:#8a8a90"></span>' +
    '<button class="x" id="chatClose">×</button></div>' +
    '<div class="chat-tabs"><button data-tab="public" class="on">公共</button><button data-tab="dm">私聊</button></div>' +
    '<div class="chat-body" id="chatBody"></div>' +
    '<div class="chat-foot"><input id="chatInput" placeholder="说点什么…" maxlength="800"><button id="chatSend">发送</button></div>' +
    '<div class="chat-note" id="chatNote"></div>';
  document.body.appendChild(panel);

  var body = panel.querySelector("#chatBody");
  var input = panel.querySelector("#chatInput");
  var note = panel.querySelector("#chatNote");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function time(ts) {
    var d = new Date(ts), n = new Date();
    var hm = d.getHours() + ":" + String(d.getMinutes()).padStart(2, "0");
    return d.toDateString() === n.toDateString() ? hm : (d.getMonth() + 1) + "/" + d.getDate() + " " + hm;
  }
  function dmRoom(a, b) {
    return "dm:" + [a, b].sort().join(":");
  }
  function setDot(n) {
    var d = document.getElementById("chatDot");
    d.style.display = n > 0 ? "block" : "none";
    d.textContent = n > 9 ? "9+" : String(n);
  }

  /* ---------- data ---------- */
  function loadPeople() {
    return sb.rpc("chat_people").then(function (r) {
      var all = (r && r.data ? r.data : []);
      all.forEach(function (p) { if (p.avatar) avatars[p.id] = p.avatar; });
      people = all.filter(function (p) { return p.id !== me.id; });
      return people;
    }, function () { return []; });
  }

  function renderPeople() {
    panel.querySelector("#chatTitle").textContent = "";
    body.innerHTML = "";
    var wrap = document.createElement("div");
    wrap.className = "chat-ppl";
    if (!people.length) {
      wrap.innerHTML = '<div class="chat-empty">还没有其他用户<br>等别人注册后就能私聊</div>';
    } else {
      people.forEach(function (p) {
        var row = document.createElement("div");
        row.className = "chat-p";
        row.innerHTML = '<div class="av">' + esc((p.name || "?")[0].toUpperCase()) + '</div><div>' + esc(p.name) + "</div>";
        row.addEventListener("click", function () { openDm(p); });
        wrap.appendChild(row);
      });
    }
    body.appendChild(wrap);
    input.style.display = "none";
    panel.querySelector("#chatSend").style.display = "none";
    note.textContent = "点一个人开始私聊";
  }

  function openDm(p) {
    dm = p;
    panel.querySelector("#chatTitle").textContent = "· " + p.name;
    input.style.display = "";
    panel.querySelector("#chatSend").style.display = "";
    note.textContent = "私聊 · 只有你们两个人能看到";
    input.placeholder = "对 " + p.name + " 说点…";
    refresh();
  }

  function messages(query) {
    query = query || (tab === "dm" && dm
      ? sb.from("chat_messages").select("id,sender_id,sender_name,body,created_at").eq("room", dmRoom(me.id, dm.id))
      : sb.from("chat_messages").select("id,sender_id,sender_name,body,created_at").eq("room", "public"));
    return query.order("created_at", { ascending: false }).limit(60);
  }

  function render(rows) {
    rows = (rows || []).slice().reverse();
    if (!rows.length) {
      body.innerHTML = '<div class="chat-empty">' + (tab === "dm" && dm ? "还没有消息，说第一句吧" : "公共频道还很安静") + "</div>";
      return;
    }
    body.innerHTML = rows.map(function (m) {
      var mine = m.sender_id === me.id;
      var initial = esc((m.sender_name || "?")[0].toUpperCase());
      var av = avatars[m.sender_id];
      var avHtml = av ? '<i class="av"><img src="' + av + '" alt=""></i>' : '<i class="av">' + initial + "</i>";
      return '<div class="chat-m' + (mine ? " mine" : "") + '">' +
        '<span class="who">' + avHtml +
        esc(m.sender_name) + " · " + time(m.created_at) + "</span>" +
        esc(m.body) +
        "</div>";
    }).join("");
    body.scrollTop = body.scrollHeight;
  }

  function refresh() {
    if (!sb || !me) return;
    messages().then(function (r) {
      if (r && r.data) render(r.data);
    }, function () {});
  }

  function unread() {
    if (!sb || !me) return;
    sb.from("chat_messages")
      .select("id", { count: "exact", head: true })
      .eq("recipient_id", me.id)
      .gt("created_at", new Date(seen).toISOString())
      .then(function (r) { setDot(r && r.count ? r.count : 0); }, function () {});
  }

  function send() {
    var text = input.value.trim();
    if (!text || !me) return;
    input.value = "";
    var row = {
      room: tab === "dm" && dm ? dmRoom(me.id, dm.id) : "public",
      sender_id: me.id,
      sender_name: myName,
      body: text,
      recipient_id: tab === "dm" && dm ? dm.id : null
    };
    sb.from("chat_messages").insert(row).then(function (r) {
      if (r && r.error) { alert("发送失败：\n" + (r.error.message || JSON.stringify(r.error))); note.textContent = "发送失败：" + r.error.message; return; }
      refresh();
    }, function (e) {
      var m = e && (e.message || e.error_description) ? (e.message || e.error_description) : JSON.stringify(e);
      alert("发送失败：\n" + m);
      note.textContent = "发送失败：" + m;
    });
  }

  function notSignedIn() {
    body.innerHTML = '<div class="chat-empty">登录后才能聊天<br><a href="/login/" style="color:#0066cc">去登录</a></div>';
    input.style.display = "none";
    panel.querySelector("#chatSend").style.display = "none";
    note.textContent = "";
  }

  /* ---------- events ---------- */
  fab.addEventListener("click", function () {
    panel.classList.toggle("on");
    if (panel.classList.contains("on")) {
      seen = Date.now();
      localStorage.setItem("chat_seen", String(seen));
      setDot(0);
      if (tab === "dm" && !dm) renderPeople(); else refresh();
    }
  });
  panel.querySelector("#chatClose").addEventListener("click", function () { panel.classList.remove("on"); });

  panel.querySelectorAll(".chat-tabs button").forEach(function (b) {
    b.addEventListener("click", function () {
      tab = b.dataset.tab;
      panel.querySelectorAll(".chat-tabs button").forEach(function (x) { x.classList.toggle("on", x === b); });
      dm = null;
      panel.querySelector("#chatTitle").textContent = "";
      input.style.display = "";
      panel.querySelector("#chatSend").style.display = "";
      input.placeholder = "说点什么…";
      note.textContent = "";
      if (tab === "dm") {
        loadPeople().then(renderPeople);
      } else {
        loadPeople().then(refresh, refresh);
      }
    });
  });

  panel.querySelector("#chatSend").addEventListener("click", send);
  input.addEventListener("keydown", function (e) { if (e.key === "Enter") send(); });

  /* ---------- boot ---------- */
  function boot() {
    var tries = 0;
    var iv = setInterval(function () {
      if (!window.supabase) { if (++tries > 60) clearInterval(iv); return; }
      clearInterval(iv);
      sb = window.supabase.createClient(SB_URL, SB_KEY);
      sb.auth.getSession().then(function (r) {
        var s = r && r.data ? r.data.session : null;
        if (!s) { notSignedIn(); return; }
        me = s.user;
        myName = (me.email || "user").split("@")[0];
        note.textContent = "已登录为 " + myName;
        unread();
        if (panel.classList.contains("on")) refresh();
        timer = setInterval(function () {
          if (panel.classList.contains("on")) { if (tab === "public") refresh(); else if (tab === "dm" && dm) refresh(); }
          else unread();
        }, 3000);
      }, function () { notSignedIn(); });
    }, 200);

    // load supabase-js if the page doesn't have it
    if (!window.supabase) {
      var sc = document.createElement("script");
      sc.src = base + "supabase.js";
      document.head.appendChild(sc);
    }
  }
  boot();
})();
