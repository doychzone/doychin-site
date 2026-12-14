/* Site map component. Vanilla JS, no dependencies.
   Usage:  <div data-site-map data-current="auto"></div>  plus sites.js, site-map.css, site-map.js
   data-current   a site id from sites.js, or "auto" (default) to match location.hostname
   data-mode      "block" (default, footer) or "menu" (button that opens a panel)
   data-title / data-kicker   optional text overrides                                         */
(function () {
  "use strict";
  var UMBRELLA = '<svg class="sm-mark" viewBox="0 0 90 40" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M26 13Q45 1 64 13"/><path d="M45 5V34Q45 38 49 38"/><circle cx="45" cy="1.2" r="2.3" fill="currentColor" stroke="none"/></svg>';

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }

  function detect(sites) {
    var host = (location.hostname || "").toLowerCase();
    for (var i = 0; i < sites.length; i++) {
      var h = sites[i].hosts || [];
      for (var j = 0; j < h.length; j++) if (h[j] === host) return sites[i].id;
    }
    return "";
  }

  function nameHtml(s) {
    if (s.mark === "umbrella") {
      var parts = s.name.split(" ");
      return esc(parts[0]) + UMBRELLA + esc(parts.slice(1).join(" "));
    }
    return esc(s.name);
  }

  function nodeHtml(s, isCurrent) {
    var tag = isCurrent || s.status !== "soon" ? "a" : "div";
    var attrs = ' class="sm-node" data-site="' + esc(s.id) + '"';
    if (s.status) attrs += ' data-status="' + esc(s.status) + '"';
    if (tag === "a") attrs += ' href="' + esc(s.url) + '"';
    if (isCurrent) attrs += ' aria-current="page"';
    var top = "";
    if (isCurrent) top += '<span class="sm-here"><i aria-hidden="true"></i>You are here</span>';
    if (s.status && s.status !== "live" && !(isCurrent && s.status === "soon")) {
      var label = s.statusLabel || (s.status === "soon" ? "Opening soon" : "Paused");
      top += '<span class="sm-status">' + esc(label) + "</span>";
    }
    var h = "<" + tag + attrs + ">";
    if (top) h += '<span class="sm-top">' + top + "</span>";
    h += '<span class="sm-name">' + nameHtml(s) + "</span>";
    h += '<span class="sm-host">' + esc(s.host) + "</span>";
    h += '<span class="sm-purpose">' + esc(s.purpose) + "</span>";
    if (isCurrent && s.motto) h += '<span class="sm-motto">' + esc(s.motto) + "</span>";
    if (s.items && s.items.length) {
      h += '<span class="sm-items" role="list">';
      for (var i = 0; i < s.items.length; i++) {
        var it = s.items[i];
        h += '<span role="listitem" class="sm-chip">' + esc(typeof it === "string" ? it : it.label) + "</span>";
      }
      h += "</span>";
    }
    return h + "</" + tag + ">";
  }

  function build(el, cfg) {
    var sites = cfg.sites.filter(function (s) { return s.show !== false; });
    var cur = el.getAttribute("data-current") || "auto";
    if (cur === "auto") cur = detect(sites);
    var title = el.getAttribute("data-title") || cfg.title;
    var kicker = el.getAttribute("data-kicker") || cfg.kicker;
    var mode = el.getAttribute("data-mode") || "block";
    var out = '<nav class="sm" aria-label="All sites by Doychin Karshovski">';
    out += '<div class="sm-head"><p class="sm-kicker">' + esc(kicker) + '</p><p class="sm-title">' + esc(title) + "</p></div>";
    out += '<ol class="sm-map">';
    cfg.roles.forEach(function (r) {
      var list = sites.filter(function (s) { return s.role === r.id; });
      if (!list.length) return;
      var has = list.some(function (s) { return s.id === cur; });
      out += '<li class="sm-group" data-role="' + esc(r.id) + '"' + (has ? " data-has-current" : "") + ">";
      out += '<div class="sm-rolebar"><span class="sm-dot" aria-hidden="true"></span><p class="sm-role">' + esc(r.label) + "</p></div>";
      out += '<ul class="sm-nodes">';
      list.forEach(function (s) { out += "<li>" + nodeHtml(s, s.id === cur) + "</li>"; });
      out += "</ul></li>";
    });
    out += "</ol></nav>";
    if (mode === "menu") {
      el.innerHTML = '<details class="sm-menu"><summary>' + esc(el.getAttribute("data-label") || "All sites") + '</summary><div class="sm-panel">' + out + "</div></details>";
      var d = el.querySelector("details");
      d.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && d.open) { d.open = false; d.querySelector("summary").focus(); }
      });
    } else {
      el.innerHTML = out;
    }
    el.setAttribute("data-site-map-ready", cur || "none");
  }

  function init(root) {
    var cfg = window.SITE_MAP;
    if (!cfg) return;
    var els = (root || document).querySelectorAll("[data-site-map]");
    for (var i = 0; i < els.length; i++) build(els[i], cfg);
  }

  window.SiteMap = { init: init };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { init(); });
  else init();
})();
