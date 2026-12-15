/* Batista Digital Ventures - cookie banner.
 * The visitor's choice ("accepted" or "rejected") is the only thing this script stores, in localStorage under
 * bdv-cookie-consent. The banner (markup in tools/site-src/template.html) is shown until a choice exists and
 * can be reopened from any [data-consent-open] button (footer "Cookie preferences").
 * The site sets no cookies of its own and loads no optional scripts today, so nothing is gated by the choice
 * yet; the Privacy Policy (brand-media.js) says exactly that. Cloudflare Web Analytics is injected by
 * Cloudflare at the zone level and cannot be gated from here.
 */
(function () {
  var KEY = "bdv-cookie-consent";
  var banner = document.getElementById("bdv-consent");
  if (!banner) return;
  var root = document.documentElement;
  var opener = null;

  function stored() {
    try {
      var v = window.localStorage.getItem(KEY);
      return v === "accepted" || v === "rejected" ? v : null;
    } catch (_) {
      return null; // storage blocked: the choice cannot be kept, so the banner shows on every page
    }
  }
  function store(choice) {
    try { window.localStorage.setItem(KEY, choice); } catch (_) { /* blocked: nothing to keep */ }
  }
  // The banner is fixed to the bottom, so the page gets the same amount of padding while it is open and
  // nothing (footer links, forms) is left underneath it.
  function reserveSpace() {
    root.style.setProperty("--bdv-consent-h", banner.offsetHeight + "px");
  }
  function show(focus) {
    banner.hidden = false;
    root.classList.add("bdv-consent-open");
    reserveSpace();
    if (focus) banner.focus();
  }
  function hide() {
    banner.hidden = true;
    root.classList.remove("bdv-consent-open");
    root.style.removeProperty("--bdv-consent-h");
    if (opener) { opener.focus(); opener = null; }
  }

  banner.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest("[data-consent]");
    if (!btn) return;
    store(btn.getAttribute("data-consent"));
    hide();
  });
  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest("[data-consent-open]");
    if (!btn) return;
    opener = btn;
    show(true);
  });
  // Reopened to change a choice that already exists: Escape closes it and keeps that choice.
  banner.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && stored()) hide();
  });
  window.addEventListener("resize", function () { if (!banner.hidden) reserveSpace(); });

  if (!stored()) show(false);
})();
