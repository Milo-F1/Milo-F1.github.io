/* click to open, click outside to close */
(function () {
  "use strict";
  document.addEventListener("click", function (e) {
    var trigger = e.target.closest(".menu-trigger");
    var items = document.querySelectorAll(".menu-item");
    if (trigger) {
      var item = trigger.parentElement;
      var wasOpen = item.classList.contains("open");
      Array.prototype.forEach.call(items, function (i) { i.classList.remove("open"); });
      if (!wasOpen) item.classList.add("open");
      e.stopPropagation();
      return;
    }
    if (!e.target.closest(".mega")) {
      Array.prototype.forEach.call(items, function (i) { i.classList.remove("open"); });
    }
  });
})();
