/*
 * Cookie consent + Google Consent Mode v2.
 * Everything defaults to "denied" until the visitor accepts.
 * To add Google Ads / Analytics, set GTAG_ID below (e.g. "AW-123456789" or "G-XXXXXXX").
 */
(function () {
  "use strict";
  var GTAG_ID = ""; // e.g. "AW-123456789"
  var KEY = "ts-consent";

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("consent", "default", {
    ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
    analytics_storage: "denied", functionality_storage: "granted", security_storage: "granted",
    wait_for_update: 500
  });

  var MAX_AGE = 365 * 24 * 60 * 60 * 1000; // ask again after 12 months
  var GPC = navigator.globalPrivacyControl === true; // Global Privacy Control = opt out of ad sharing

  function read() {
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || "null");
      if (!raw || !raw.v || Date.now() - raw.t > MAX_AGE) return null;
      return raw.v;
    } catch (e) { return null; }
  }
  function save(v) { try { localStorage.setItem(KEY, JSON.stringify({ v: v, t: Date.now() })); } catch (e) { /* storage blocked */ } }
  function apply(v) {
    var a = v === "granted" ? "granted" : "denied";
    var ads = GPC ? "denied" : a;
    gtag("consent", "update", { ad_storage: ads, ad_user_data: ads, ad_personalization: ads, analytics_storage: a });
  }

  var choice = read();
  if (choice) apply(choice);
  else if (GPC) apply("denied");

  if (GTAG_ID) {
    var s = document.createElement("script");
    s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GTAG_ID);
    document.head.appendChild(s);
    gtag("js", new Date()); gtag("config", GTAG_ID);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var banner = document.getElementById("cookie-banner");
    if (!banner) return;
    function hide() { banner.hidden = true; }
    if (!choice) banner.hidden = false;
    document.getElementById("cookie-accept").addEventListener("click", function () { save("granted"); apply("granted"); hide(); });
    document.getElementById("cookie-reject").addEventListener("click", function () { save("denied"); apply("denied"); hide(); });
    document.addEventListener("click", function (e) {
      if (e.target.closest("[data-cookie-settings]")) { e.preventDefault(); banner.hidden = false; }
    });
  });
})();
