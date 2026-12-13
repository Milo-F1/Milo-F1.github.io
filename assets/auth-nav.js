/* shows the signed-in account in the nav instead of "Sign in" */
(function () {
  "use strict";
  if (window.__authNav) return;
  window.__authNav = true;

  var SB_URL = "https://zrjgbkdhtrnidzgyzkiv.supabase.co";
  var SB_KEY = "sb_publishable_TJHNTfap3rSp0E8SLvmdqA_sx3FeRYm";
  var base = "/assets/";

  function paint(user, profile) {
    var link = document.querySelector(".account-nav-link");
    if (!link || !user) return;
    var name = (profile && profile.display_name) || (user.email || "account").split("@")[0];
    var img = profile && profile.avatar ? '<img class="nav-ava" src="' + profile.avatar + '" alt="">' : "";
    link.innerHTML = img + "<span>" + name.replace(/[&<>]/g, "") + "</span>";
    link.href = "/account/";
    link.title = user.email;
    link.setAttribute("data-signed-in", "1");

    if (!document.getElementById("navAvaCss")) {
      var css = document.createElement("style");
      css.id = "navAvaCss";
      css.textContent = ".account-nav-link{display:inline-flex;align-items:center;gap:7px}" +
        ".nav-ava{width:22px;height:22px;border-radius:50%;object-fit:cover;display:block}";
      document.head.appendChild(css);
    }
  }

  /* footer version tag so cache issues are obvious */
  function versionTag() {
    fetch("/VERSION", { cache: "no-store" }).then(function (r) { return r.text(); }).then(function (v) {
      v = (v || "").trim();
      if (!v) return;
      var f = document.querySelector(".site-footer .wrap");
      if (!f || f.querySelector(".ver-tag")) return;
      var s = document.createElement("span");
      s.className = "ver-tag";
      s.textContent = "v" + v;
      s.style.cssText = "opacity:.45;font-size:11px";
      f.appendChild(s);
    }).catch(function () {});
  }

  function boot() {
    var tries = 0;
    var iv = setInterval(function () {
      if (!window.supabase) { if (++tries > 60) clearInterval(iv); return; }
      clearInterval(iv);
      try {
        var sb = window.supabase.createClient(SB_URL, SB_KEY);
        function load(s) {
          if (!s || !s.user) return;
          sb.from("profiles").select("display_name,avatar,bg").eq("user_id", s.user.id).maybeSingle().then(function (p) {
            var d = p && p.data ? p.data : null;
            paint(s.user, d);
            if (d && d.bg) {
              document.body.setAttribute("data-userbg", "1");
              document.body.style.setProperty("--user-bg", "url(" + d.bg + ")");
            }
          }, function () { paint(s.user, null); });
        }
        sb.auth.getSession().then(function (r) {
          var s = r && r.data ? r.data.session : null;
          if (s) load(s);
        }, function () {});
        sb.auth.onAuthStateChange(function (_e, s) { if (s) load(s); });
      } catch (e) {}
    }, 200);

    if (!window.supabase) {
      var sc = document.createElement("script");
      sc.src = base + "supabase.js";
      document.head.appendChild(sc);
    }
  }
  boot();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', versionTag); else versionTag();
})();
