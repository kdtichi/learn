(function () {
  "use strict";

  var C = window.TS_CONTENT;
  var LESSONS = C.LESSONS, GLOSSARY = C.GLOSSARY, BROKERS = C.BROKERS, GUIDES = C.GUIDES;
  var REVIEWED = "Reviewed November 2026";

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function find(list, id) { return list.filter(function (x) { return x.id === id; })[0]; }
  var CHECK = '<svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------- Progress (stored only in this browser) ---------- */
  var PKEY = "ts-progress";
  var progress = (function () {
    try { var p = JSON.parse(localStorage.getItem(PKEY) || "null"); if (p && Array.isArray(p.done)) return p; } catch (e) { /* ignore */ }
    return { done: [], last: null };
  })();
  function saveProgress() { try { localStorage.setItem(PKEY, JSON.stringify(progress)); } catch (e) { /* storage blocked */ } }
  function isDone(id) { return progress.done.indexOf(id) !== -1; }
  function markDone(id) { if (!isDone(id)) { progress.done.push(id); saveProgress(); renderProgressUI(); } }
  function doneCount() { return LESSONS.filter(function (l) { return isDone(l.id); }).length; }

  /* ---------- Cards ---------- */
  function lessonCard(l, i) {
    var d = isDone(l.id);
    return '<a class="card' + (d ? ' done' : '') + '" href="#lesson-' + l.id + '"><span class="num">Lesson ' + (i + 1) + '</span><h3>' + esc(l.title) +
      '</h3><p>' + esc(l.summary) + '</p><div class="card-foot"><span class="meta">' + l.level + ' · ' + l.mins + ' min</span>' +
      (d ? '<span class="done-chip">' + CHECK + ' Completed</span>' : '<span class="more">Start →</span>') + '</div></a>';
  }
  function brokerCard(b) {
    return '<a class="card" href="#broker-' + b.id + '"><div class="monogram">' + b.mono + '</div><h3>' + esc(b.name) +
      '</h3><p>' + esc(b.blurb) + '</p><div class="card-foot"><span class="chip">' + esc(b.cat) + '</span><span class="more">Overview →</span></div></a>';
  }
  /* Cover art and step diagrams come from assets/guide-art.js (generated). */
  var ART = window.GUIDE_ART || {};
  function guideCover(g, cls) {
    var a = ART[g.id];
    return a ? a.cover.replace("{cls}", cls) : "";
  }
  function guideSteps(g) {
    var a = ART[g.id];
    return '<ol class="step-list">' + g.steps.map(function (s, i) {
      var fig = a && a.steps[i] ? '<figure class="fig">' + a.steps[i].svg + '<figcaption>' + esc(a.steps[i].caption) + '</figcaption></figure>' : "";
      return '<li><div><p>' + esc(s) + '</p></div>' + fig + '</li>';
    }).join("") + '</ol>';
  }
  function guideCard(g) {
    return '<a class="card" href="#guide-' + g.id + '">' + guideCover(g, "card-cover") + '<span class="meta">Example: ' + esc(g.broker) + ' · ' + g.mins + ' min read</span><h3>' +
      esc(g.title) + '</h3><p>' + esc(g.summary) + '</p><span class="more">Read guide →</span></a>';
  }

  function renderProgressUI() {
    $("#home-lessons").innerHTML = LESSONS.map(lessonCard).join("");
    $("#lesson-list").innerHTML = LESSONS.map(lessonCard).join("");
    var n = doneCount(), total = LESSONS.length, pct = Math.round(n / total * 100);
    $("#course-progress").innerHTML = '<strong>' + n + ' of ' + total + ' lessons complete</strong><div class="track" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + n + '" aria-label="Course progress"><span style="width:' + pct + '%"></span></div>' +
      (n ? '<button type="button" class="linkish" id="reset-progress">Reset progress</button>' : '<span class="meta">Progress is saved only in this browser.</span>');
    var next = LESSONS.filter(function (l) { return !isDone(l.id); })[0];
    var cont = $("#continue");
    if (n > 0 && next) {
      var idx = LESSONS.indexOf(next);
      cont.innerHTML = '<span class="ring" style="--p:' + pct + '"><b>' + pct + '%</b></span><div><small>Continue the course</small><a href="#lesson-' + next.id + '">Lesson ' + (idx + 1) + ': ' + esc(next.title) + ' →</a></div>';
      cont.hidden = false;
    } else if (n === total) {
      cont.innerHTML = '<span class="ring" style="--p:100"><b>' + CHECK + '</b></span><div><small>Course complete</small><a href="#glossary">Review key terms in the glossary →</a></div>';
      cont.hidden = false;
    } else cont.hidden = true;
  }
  document.addEventListener("click", function (e) {
    if (e.target.id === "reset-progress") { progress = { done: [], last: null }; saveProgress(); renderProgressUI(); }
  });

  renderProgressUI();
  $("#home-guides").innerHTML = GUIDES.slice(0, 3).map(guideCard).join("");
  $("#guide-list").innerHTML = GUIDES.map(guideCard).join("");
  $("#safety-table").innerHTML = BROKERS.map(function (b) {
    return '<tr><td>' + esc(b.name) + '</td><td>' + esc(b.contact) + '</td></tr>';
  }).join("");

  /* ---------- Broker filters ---------- */
  var cats = ["All"].concat(BROKERS.map(function (b) { return b.cat; }).filter(function (c, i, a) { return a.indexOf(c) === i; }));
  var filterBox = $("#broker-filters");
  filterBox.innerHTML = cats.map(function (c, i) { return '<button type="button" aria-pressed="' + (i === 0) + '" class="' + (i === 0 ? "active" : "") + '" data-cat="' + c + '">' + c + "</button>"; }).join("");
  function renderBrokers(cat) {
    $("#broker-list").innerHTML = BROKERS.filter(function (b) { return cat === "All" || b.cat === cat; }).map(brokerCard).join("");
  }
  renderBrokers("All");
  filterBox.addEventListener("click", function (e) {
    var btn = e.target.closest("button"); if (!btn) return;
    $all("button", filterBox).forEach(function (x) { var on = x === btn; x.classList.toggle("active", on); x.setAttribute("aria-pressed", String(on)); });
    renderBrokers(btn.dataset.cat);
  });

  /* ---------- Glossary ---------- */
  var gList = $("#glossary-list"), seen = {};
  gList.innerHTML = GLOSSARY.map(function (t) {
    var letter = t[0].charAt(0).toUpperCase(), first = !seen[letter];
    seen[letter] = true;
    return '<div class="term"' + (first ? ' id="g-' + letter + '"' : '') + ' data-text="' + esc((t[0] + " " + t[1]).toLowerCase()) + '"><dt>' + esc(t[0]) + '</dt><dd>' + esc(t[1]) + '</dd></div>';
  }).join("");
  $("#glossary-az").innerHTML = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(function (L) {
    return '<button type="button" data-letter="' + L + '"' + (seen[L] ? '' : ' disabled aria-hidden="true"') + '>' + L + '</button>';
  }).join("");
  $("#glossary-az").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-letter]"); if (!b) return;
    var s = $("#glossary-search"); if (s.value) { s.value = ""; filterGlossary(""); }
    var t = document.getElementById("g-" + b.dataset.letter); if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  function filterGlossary(q) {
    q = q.trim().toLowerCase(); var shown = 0;
    $all(".term", gList).forEach(function (el) { var ok = !q || el.dataset.text.indexOf(q) !== -1; el.hidden = !ok; if (ok) shown++; });
    $("#glossary-empty").hidden = shown > 0;
  }
  $("#glossary-search").addEventListener("input", function () { filterGlossary(this.value); });

  /* ---------- Detail renderers ---------- */
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

  function renderLesson(l) {
    var i = LESSONS.indexOf(l), prev = LESSONS[i - 1], next = LESSONS[i + 1];
    var quiz = l.quiz.map(function (q, qi) {
      return '<fieldset class="q" data-correct="' + q.c + '"><legend>' + (qi + 1) + '. ' + esc(q.q) + '</legend>' +
        q.a.map(function (a, ai) { return '<label><input type="radio" name="q' + qi + '" value="' + ai + '"> ' + esc(a) + '</label>'; }).join("") +
        '<p class="q-result" aria-live="polite"></p></fieldset>';
    }).join("");
    var body = l.body.replace(/<h2>(.*?)<\/h2>/g, function (m, t) { return '<h2 id="s-' + slug(t.replace(/<[^>]+>|&amp;/g, "")) + '">' + t + '</h2>'; });
    var sections = [];
    body.replace(/<h2 id="([^"]+)">(.*?)<\/h2>/g, function (m, id, t) { sections.push([id, t]); });
    sections.push(["s-key-takeaways", "Key takeaways"], ["s-quiz", "Check your understanding"]);
    var n = doneCount();
    return '<a class="back" href="#lessons">← All lessons</a>' +
      '<div class="layout-side"><article class="prose">' +
      '<div class="lesson-meta"><span class="meta">Lesson ' + (i + 1) + ' of ' + LESSONS.length + ' · ' + l.level + ' · ' + l.mins + ' min read · ' + REVIEWED + '</span>' +
      '<button type="button" class="copy-btn" data-copy-link>Copy link</button></div>' +
      '<h1 tabindex="-1">' + esc(l.title) + '</h1><p class="lead">' + esc(l.summary) + '</p>' + body +
      '<div class="takeaways"><h2 id="s-key-takeaways">Key takeaways</h2><ul>' + l.takeaways.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("") + '</ul></div>' +
      '<h2 id="s-quiz">Check your understanding</h2><div class="quiz">' + quiz + '</div>' +
      '<div class="quiz-score" id="quiz-score" hidden><p id="quiz-score-text"></p><button type="button" class="btn btn-ghost btn-sm" id="quiz-retry">Try again</button></div>' +
      '<p class="meta">Educational content only. Not investment, tax, or legal advice.</p>' +
      '<div class="pager">' + (prev ? '<a class="btn btn-ghost" href="#lesson-' + prev.id + '">← ' + esc(prev.title) + '</a>' : '<span></span>') +
      (next ? '<a class="btn btn-primary" href="#lesson-' + next.id + '">Next: ' + esc(next.title) + ' →</a>' : '<a class="btn btn-primary" href="#glossary">Finished. Review the glossary →</a>') + '</div>' +
      '</article><aside class="side card">' +
      '<div class="side-block"><h3>On this page</h3><nav class="toc" aria-label="Lesson sections">' +
      sections.map(function (s) { return '<button type="button" data-scroll="' + s[0] + '">' + s[1] + '</button>'; }).join("") + '</nav></div>' +
      '<div class="side-block"><h3>Course</h3><p class="meta" style="margin:0">' + n + ' of ' + LESSONS.length + ' complete</p>' +
      '<div class="mini-track"><span style="width:' + Math.round(n / LESSONS.length * 100) + '%"></span></div><nav class="toc" aria-label="All lessons">' +
      LESSONS.map(function (x, xi) { return '<a href="#lesson-' + x.id + '"' + (x === l ? ' aria-current="page"' : '') + (isDone(x.id) ? ' class="is-done"' : '') + '>' + (xi + 1) + '. ' + esc(x.title) + '</a>'; }).join("") +
      '</nav></div></aside></div>';
  }

  function renderBroker(b) {
    var guides = GUIDES.filter(function (g) { return g.broker === b.name; });
    return '<a class="back" href="#brokers">← All broker overviews</a>' +
      '<div class="layout-side"><article class="prose">' +
      '<div class="monogram">' + b.mono + '</div><h1 tabindex="-1">' + esc(b.name) + ': an overview</h1>' +
      '<p class="meta">' + esc(b.cat) + ' · ' + REVIEWED + '</p><p class="lead">' + esc(b.blurb) + '</p>' +
      '<h2>Who it is often chosen by</h2><p>' + esc(b.suits) + ' Whether it fits you depends on your own needs.</p>' +
      '<h2>Key facts</h2><div class="table-wrap"><table><tbody>' +
      b.facts.map(function (f) { return '<tr><th scope="row">' + esc(f[0]) + '</th><td>' + esc(f[1]) + '</td></tr>'; }).join("") +
      '</tbody></table></div><p class="meta" style="margin-top:8px">Fees and features change. Confirm on ' + esc(b.name) + '\'s own website.</p>' +
      '<h2>Contacting ' + esc(b.name) + '</h2><div class="callout"><p>' + esc(b.contact) + ' Tutored Spot is not affiliated with ' + esc(b.name) + ' and cannot help with accounts.</p></div>' +
      (guides.length ? '<h2>Related guides</h2><div class="grid">' + guides.map(guideCard).join("") + '</div>' : '') +
      '<p class="meta">Not a recommendation. Tutored Spot receives no payment from ' + esc(b.name) + '.</p>' +
      '</article><aside class="side card"><h3>Before choosing a broker</h3><p>Check its registration on FINRA BrokerCheck and compare costs.</p>' +
      '<a class="more" href="#lesson-fees">Lesson: investing costs →</a><a class="more" href="#safety" style="margin-top:8px">Investor safety →</a></aside></div>';
  }

  function renderGuide(g) {
    var b = BROKERS.filter(function (x) { return x.name === g.broker; })[0];
    return '<a class="back" href="#guides">← All guides</a>' +
      '<div class="layout-side"><article class="prose">' +
      '<span class="meta">Example: ' + esc(g.broker) + ' · ' + g.mins + ' min read · ' + REVIEWED + '</span>' +
      '<h1 tabindex="-1">' + esc(g.title) + '</h1><p class="lead">' + esc(g.summary) + '</p>' +
      guideCover(g, "cover") + '<h2>How it works, step by step</h2>' + guideSteps(g) +
      '<div class="callout"><p>Screens and menu names differ between brokers and change with app updates. Use your broker\'s own help pages for exact steps.</p></div>' +
      '<p class="meta">Educational explainer only. Not a recommendation to buy or sell any security.</p>' +
      '</article><aside class="side card"><h3>Related</h3><a class="more" href="#broker-' + b.id + '">' + esc(b.name) + ' overview →</a>' +
      '<a class="more" href="#lessons" style="margin-top:8px">All lessons →</a></aside></div>';
  }

  /* ---------- In-page scroll (keeps the hash route intact) ---------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-scroll]"); if (!a) return;
    e.preventDefault();
    var t = document.getElementById(a.dataset.scroll);
    if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* ---------- Quiz ---------- */
  function updateScore() {
    var qs = $all("#lesson-detail .q"); if (!qs.length) return;
    var answered = qs.filter(function (q) { return q.querySelector("input:checked"); });
    var right = qs.filter(function (q) { return q.classList.contains("is-right"); }).length;
    var box = $("#quiz-score");
    if (answered.length < qs.length) { box.hidden = true; return; }
    $("#quiz-score-text").textContent = "You got " + right + " of " + qs.length + (right === qs.length ? ". Lesson complete." : ". Review the lesson and try again, or carry on.");
    box.hidden = false;
    var m = location.hash.match(/^#lesson-(.+)$/); if (m) markDone(m[1]);
    var cur = $('#lesson-detail .toc a[aria-current="page"]'); if (cur) cur.classList.add("is-done");
  }
  document.addEventListener("change", function (e) {
    var input = e.target; if (!input.matches(".q input[type=radio]")) return;
    var fs = input.closest(".q"), ok = String(input.value) === fs.dataset.correct;
    var right = fs.querySelectorAll("label")[+fs.dataset.correct].textContent.trim();
    fs.classList.toggle("is-right", ok); fs.classList.toggle("is-wrong", !ok);
    fs.querySelector(".q-result").textContent = ok ? "That's right." : "Not quite. It's " + right + ".";
    updateScore();
  });
  document.addEventListener("click", function (e) {
    if (e.target.id !== "quiz-retry") return;
    $all("#lesson-detail .q").forEach(function (q) { q.classList.remove("is-right", "is-wrong"); q.querySelector(".q-result").textContent = ""; $all("input", q).forEach(function (i) { i.checked = false; }); });
    $("#quiz-score").hidden = true;
    var first = $("#lesson-detail .q input"); if (first) first.focus();
  });

  /* ---------- Copy lesson link ---------- */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-copy-link]"); if (!btn) return;
    var url = location.href;
    function done(msg) { btn.textContent = msg; setTimeout(function () { btn.textContent = "Copy link"; }, 1800); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { done("Link copied"); }, function () { done("Copy from the address bar"); });
    } else done("Copy from the address bar");
  });

  /* ---------- Calculator sliders ---------- */
  $all("input[data-sync]").forEach(function (range) {
    var box = document.getElementById(range.dataset.sync);
    range.addEventListener("input", function () { box.value = range.value; calc(); });
    box.addEventListener("input", function () { if (box.value !== "") range.value = box.value; });
  });

  /* ---------- Calculator ---------- */
  var money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  function num(id, max) { var v = parseFloat($(id).value); if (!isFinite(v) || v < 0) v = 0; return max ? Math.min(v, max) : v; }
  function calc() {
    var P = num("#c-initial"), M = num("#c-monthly"), r = num("#c-rate", 20) / 100 / 12, years = Math.max(1, Math.round(num("#c-years", 60)));
    var bal = P, contrib = P, rows = [];
    for (var m = 1; m <= years * 12; m++) {
      bal = bal * (1 + r) + M; contrib += M;
      if (m % 12 === 0) { var y = m / 12; if (y === 1 || y % 5 === 0 || y === years) rows.push([y, contrib, bal]); }
    }
    var growth = Math.max(0, bal - contrib);
    $("#r-contrib").textContent = money.format(contrib);
    $("#r-growth").textContent = money.format(growth);
    $("#r-total").textContent = money.format(bal);
    var pc = bal > 0 ? (contrib / bal) * 100 : 100;
    $("#bar-contrib").style.width = pc + "%"; $("#bar-growth").style.width = (100 - pc) + "%";
    $("#calc-table").innerHTML = rows.map(function (rw) { return "<tr><td>" + rw[0] + "</td><td>" + money.format(rw[1]) + "</td><td>" + money.format(rw[2]) + "</td></tr>"; }).join("");
  }
  $("#calc-form").addEventListener("input", calc);
  $("#calc-form").addEventListener("submit", function (e) { e.preventDefault(); });
  calc();

  /* ---------- Search ---------- */
  var INDEX = [].concat(
    LESSONS.map(function (l, i) { return { kind: "Lesson", title: l.title, sub: "Lesson " + (i + 1) + " · " + l.summary, href: "#lesson-" + l.id, text: (l.title + " " + l.summary + " " + l.body.replace(/<[^>]+>/g, " ")).toLowerCase() }; }),
    GUIDES.map(function (g) { return { kind: "Guide", title: g.title, sub: g.summary, href: "#guide-" + g.id, text: (g.title + " " + g.summary + " " + g.steps.join(" ")).toLowerCase() }; }),
    BROKERS.map(function (b) { return { kind: "Broker", title: b.name, sub: b.blurb, href: "#broker-" + b.id, text: (b.name + " " + b.blurb + " " + b.cat).toLowerCase() }; }),
    GLOSSARY.map(function (t) { return { kind: "Term", title: t[0], sub: t[1], href: "#glossary", term: t[0], text: (t[0] + " " + t[1]).toLowerCase() }; }),
    [["Investor safety", "Spot scams and contact your broker safely", "#safety"], ["Compound growth calculator", "See how contributions and compounding add up", "#calculator"], ["About Tutored Spot", "Who we are and our editorial standards", "#about"]]
      .map(function (p) { return { kind: "Page", title: p[0], sub: p[1], href: p[2], text: (p[0] + " " + p[1]).toLowerCase() }; })
  );
  var sModal = $("#search-modal"), sInput = $("#search-input"), sList = $("#search-results"), sResults = [], sSel = 0, lastFocus = null;
  function score(item, words) {
    var s = 0, title = item.title.toLowerCase();
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      if (item.text.indexOf(w) === -1) return 0;
      s += title.indexOf(w) === 0 ? 10 : title.indexOf(w) !== -1 ? 6 : 1;
    }
    return s + (item.kind === "Lesson" ? 1 : 0);
  }
  function runSearch() {
    var q = sInput.value.trim().toLowerCase();
    if (!q) {
      sResults = LESSONS.slice(0, 5).map(function (l, i) { return INDEX[i]; });
    } else {
      var words = q.split(/\s+/);
      sResults = INDEX.map(function (it) { return { it: it, s: score(it, words) }; }).filter(function (x) { return x.s > 0; })
        .sort(function (a, b) { return b.s - a.s; }).slice(0, 8).map(function (x) { return x.it; });
    }
    sSel = 0;
    sList.innerHTML = sResults.length ? sResults.map(function (r, i) {
      return '<li role="option" id="sr-' + i + '" aria-selected="' + (i === 0) + '"><a href="' + r.href + '" data-i="' + i + '"><span class="kind">' + r.kind + '</span><span class="r-title">' + esc(r.title) + '</span><span class="r-sub">' + esc(r.sub) + '</span></a></li>';
    }).join("") : '<li class="empty">Nothing found for “' + esc(sInput.value) + '”. Try a simpler word, like “IRA” or “fees”.</li>';
    sInput.setAttribute("aria-activedescendant", sResults.length ? "sr-0" : "");
  }
  function select(i) {
    if (!sResults.length) return;
    sSel = (i + sResults.length) % sResults.length;
    $all("li[role=option]", sList).forEach(function (li, k) { li.setAttribute("aria-selected", String(k === sSel)); });
    var cur = $("#sr-" + sSel); if (cur) cur.scrollIntoView({ block: "nearest" });
    sInput.setAttribute("aria-activedescendant", "sr-" + sSel);
  }
  function openSearch() { lastFocus = document.activeElement; sModal.hidden = false; sInput.value = ""; runSearch(); sInput.focus(); }
  function closeSearch() { sModal.hidden = true; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  function go(r) {
    closeSearch();
    if (r.term) { location.hash = "#glossary"; setTimeout(function () { var gs = $("#glossary-search"); gs.value = r.term; filterGlossary(r.term); }, 30); }
    else location.hash = r.href;
  }
  $("#search-btn").addEventListener("click", openSearch);
  $("#search-close").addEventListener("click", closeSearch);
  sModal.addEventListener("click", function (e) { if (e.target === sModal) closeSearch(); });
  sInput.addEventListener("input", runSearch);
  sInput.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { e.preventDefault(); select(sSel + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); select(sSel - 1); }
    else if (e.key === "Enter") { e.preventDefault(); if (sResults[sSel]) go(sResults[sSel]); }
  });
  sList.addEventListener("click", function (e) { var a = e.target.closest("a[data-i]"); if (!a) return; e.preventDefault(); go(sResults[+a.dataset.i]); });
  document.addEventListener("keydown", function (e) {
    var typing = /input|textarea|select/i.test((e.target.tagName || "")) || e.target.isContentEditable;
    if ((e.key === "/" && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) { e.preventDefault(); if (sModal.hidden) openSearch(); else sInput.focus(); }
    else if (e.key === "Escape") {
      if (!sModal.hidden) closeSearch();
      else if ($("#nav-links").classList.contains("open")) toggleMenu(false);
    }
  });

  /* ---------- Reading progress + back to top ---------- */
  var bar = $("#read-bar"), toTop = $("#to-top"), readingView = false, ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = readingView && h > 0 ? Math.min(100, y / h * 100) + "%" : "0";
    toTop.hidden = y < 700;
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); var h = $('.view:not([hidden]) h1'); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); } });

  /* ---------- Menu ---------- */
  function toggleMenu(open) {
    var nav = $("#nav-links");
    open = typeof open === "boolean" ? open : !nav.classList.contains("open");
    nav.classList.toggle("open", open);
    $("#menu-btn").setAttribute("aria-expanded", String(open));
    $("#menu-btn").textContent = open ? "Close" : "Menu";
  }
  $("#menu-btn").addEventListener("click", function () { toggleMenu(); });
  document.addEventListener("click", function (e) {
    if ($("#nav-links").classList.contains("open") && !e.target.closest(".nav")) toggleMenu(false);
  });

  /* ---------- Router ---------- */
  var NAV_FOR = { lesson: "lessons", broker: "brokers", guide: "guides" };
  var TITLES = { lessons: "Lessons", guides: "Guides", brokers: "Broker overviews", glossary: "Glossary", calculator: "Compound growth calculator", safety: "Investor safety", about: "About" };
  var firstRoute = true;
  function route() {
    var hash = (location.hash || "#home").slice(1), view = hash, item = null, m;
    if ((m = hash.match(/^(lesson|broker|guide)-(.+)$/))) {
      view = m[1];
      item = find(view === "lesson" ? LESSONS : view === "broker" ? BROKERS : GUIDES, m[2]);
      if (!item) view = NAV_FOR[view];
      else $("#" + view + "-detail").innerHTML = (view === "lesson" ? renderLesson : view === "broker" ? renderBroker : renderGuide)(item);
      if (item && view === "lesson") { progress.last = item.id; saveProgress(); }
    }
    if (!$('[data-view="' + view + '"]')) view = "home";
    $all(".view").forEach(function (v) { v.hidden = v.dataset.view !== view; });
    var navKey = NAV_FOR[view] || view;
    $all(".nav-links a").forEach(function (a) {
      if (a.getAttribute("href") === "#" + navKey) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    toggleMenu(false);
    readingView = view === "lesson" || view === "guide";
    window.scrollTo(0, 0);
    onScroll();
    var t = item ? (item.title || item.name) : TITLES[view];
    document.title = view === "home" ? "Tutored Spot" : t + " · Tutored Spot";
    if (!firstRoute) {
      var h1 = $('[data-view="' + view + '"] h1');
      if (h1) { h1.setAttribute("tabindex", "-1"); h1.focus({ preventScroll: true }); }
    }
    firstRoute = false;
  }
  window.addEventListener("hashchange", route);
  route();
})();
