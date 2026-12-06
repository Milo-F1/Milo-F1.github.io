/* page views only, no personal data */
(function () {
  "use strict";
  var U = "https://zrjgbkdhtrnidzgyzkiv.supabase.co";
  var K = "sb_publishable_TJHNTfap3rSp0E8SLvmdqA_sx3FeRYm";
  try {
    if (navigator.doNotTrack === "1") return;
    if (location.protocol === "file:") return;
    fetch(U + "/rest/v1/site_visits", {
      method: "POST",
      headers: {
        apikey: K,
        Authorization: "Bearer " + K,
        "Content-Type": "application/json",
        Prefer: "return=minimal"
      },
      body: JSON.stringify({ path: location.pathname })
    }).catch(function () {});
  } catch (e) {}
})();
