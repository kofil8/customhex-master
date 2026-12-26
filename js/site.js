"use strict";
document.querySelectorAll("form").forEach(function (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var required = form.querySelectorAll("[required]");
    for (var i = 0; i < required.length; i++) {
      if (!required[i].checkValidity()) {
        required[i].reportValidity();
        return;
      }
    }
    var notice = form.querySelector(".site-form-notice");
    if (!notice) {
      notice = document.createElement("div");
      notice.className = "site-form-notice";
      notice.setAttribute("role", "status");
      notice.style.marginTop = "12px";
      notice.style.fontWeight = "600";
      form.appendChild(notice);
    }
    notice.textContent = "Thank you. Your message has been received.";
    form.reset();
  });
});

document.querySelectorAll("a[href='#']").forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();
  });
});

function removeWebflowBadge() {
  document.querySelectorAll("a.site-badge-disabled, .site-badge-disabled").forEach(function (badge) {
    badge.remove();
  });
  document.querySelectorAll('a[href*="webflow.com"]').forEach(function (link) {
    link.remove();
  });
}
removeWebflowBadge();
new MutationObserver(removeWebflowBadge).observe(document.documentElement, {
  childList: true,
  subtree: true
});
