/* shows the signed-in account in the nav instead of "Sign in" */
(function () {
  "use strict";
  if (window.__authNav) return;
  window.__authNav = true;

  var SB_URL = "https://zrjgbkdhtrnidzgyzkiv.supabase.co";
  var SB_KEY = "sb_publishable_TJHNTfap3rSp0E8SLvmdqA_sx3FeRYm";
  var base = (document.currentScript && document.currentScript.src || "").replace(/auth-nav\.js.*$/, "");

  function paint(user) {
    var link = document.querySelector(".account-nav-link");
    if (!link) return;
    if (!user) return;
    var name = (user.email || "account").split("@")[0];
    link.textContent = name;
    link.href = base + "account/";
    link.title = user.email;
    link.setAttribute("data-signed-in", "1");
  }

  function boot() {
    var tries = 0;
    var iv = setInterval(function () {
      if (!window.supabase) { if (++tries > 60) clearInterval(iv); return; }
      clearInterval(iv);
      try {
        var sb = window.supabase.createClient(SB_URL, SB_KEY);
        sb.auth.getSession().then(function (r) {
          var s = r && r.data ? r.data.session : null;
          if (s && s.user) paint(s.user);
        }, function () {});
        sb.auth.onAuthStateChange(function (_e, s) {
          if (s && s.user) paint(s.user);
        });
      } catch (e) {}
    }, 200);

    if (!window.supabase) {
      var sc = document.createElement("script");
      sc.src = base + "supabase.js";
      document.head.appendChild(sc);
    }
  }
  boot();
})();
