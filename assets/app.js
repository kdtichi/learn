(function () {
  "use strict";

  var C = window.TS_CONTENT;
  var LESSONS = C.LESSONS, GLOSSARY = C.GLOSSARY, BROKERS = C.BROKERS, GUIDES = C.GUIDES;
  var REVIEWED = "Reviewed November 2026";

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function find(list, id) { return list.filter(function (x) { return x.id === id; })[0]; }

  /* ---------- Cards ---------- */
  function lessonCard(l, i) {
    return '<a class="card" href="#lesson-' + l.id + '"><span class="num">Lesson ' + (i + 1) + '</span><h3>' + esc(l.title) +
      '</h3><p>' + esc(l.summary) + '</p><span class="meta">' + l.level + ' · ' + l.mins + ' min</span></a>';
  }
  function brokerCard(b) {
    return '<a class="card" href="#broker-' + b.id + '"><div class="monogram">' + b.mono + '</div><h3>' + esc(b.name) +
      '</h3><p>' + esc(b.blurb) + '</p><span class="chip">' + esc(b.cat) + '</span></a>';
  }
  function guideCard(g) {
    return '<a class="card" href="#guide-' + g.id + '"><span class="meta">Example: ' + esc(g.broker) + ' · ' + g.mins + ' min read</span><h3>' +
      esc(g.title) + '</h3><p>' + esc(g.summary) + '</p><span class="more">Read guide →</span></a>';
  }

  $("#home-lessons").innerHTML = LESSONS.map(lessonCard).join("");
  $("#lesson-list").innerHTML = LESSONS.map(lessonCard).join("");
  $("#home-guides").innerHTML = GUIDES.slice(0, 3).map(guideCard).join("");
  $("#guide-list").innerHTML = GUIDES.map(guideCard).join("");
  $("#safety-table").innerHTML = BROKERS.map(function (b) {
    return '<tr><td>' + esc(b.name) + '</td><td>' + esc(b.contact) + '</td></tr>';
  }).join("");

  /* ---------- Broker filters ---------- */
  var cats = ["All"].concat(BROKERS.map(function (b) { return b.cat; }).filter(function (c, i, a) { return a.indexOf(c) === i; }));
  var filterBox = $("#broker-filters");
  filterBox.innerHTML = cats.map(function (c, i) { return '<button type="button" class="' + (i === 0 ? "active" : "") + '" data-cat="' + c + '">' + c + "</button>"; }).join("");
  function renderBrokers(cat) {
    $("#broker-list").innerHTML = BROKERS.filter(function (b) { return cat === "All" || b.cat === cat; }).map(brokerCard).join("");
  }
  renderBrokers("All");
  filterBox.addEventListener("click", function (e) {
    var btn = e.target.closest("button"); if (!btn) return;
    $all("button", filterBox).forEach(function (x) { x.classList.toggle("active", x === btn); });
    renderBrokers(btn.dataset.cat);
  });

  /* ---------- Glossary ---------- */
  var gList = $("#glossary-list");
  gList.innerHTML = GLOSSARY.map(function (t) {
    return '<div class="term" data-text="' + esc((t[0] + " " + t[1]).toLowerCase()) + '"><dt>' + esc(t[0]) + '</dt><dd>' + esc(t[1]) + '</dd></div>';
  }).join("");
  $("#glossary-search").addEventListener("input", function () {
    var q = this.value.trim().toLowerCase(), shown = 0;
    $all(".term", gList).forEach(function (el) { var ok = !q || el.dataset.text.indexOf(q) !== -1; el.hidden = !ok; if (ok) shown++; });
    $("#glossary-empty").hidden = shown > 0;
  });

  /* ---------- Detail renderers ---------- */
  function renderLesson(l) {
    var i = LESSONS.indexOf(l), prev = LESSONS[i - 1], next = LESSONS[i + 1];
    var quiz = l.quiz.map(function (q, qi) {
      return '<fieldset class="q" data-correct="' + q.c + '"><legend>' + (qi + 1) + '. ' + esc(q.q) + '</legend>' +
        q.a.map(function (a, ai) {
          return '<label><input type="radio" name="q' + qi + '" value="' + ai + '"> ' + esc(a) + '</label>';
        }).join("") + '<p class="q-result" aria-live="polite"></p></fieldset>';
    }).join("");
    return '<a class="back" href="#lessons">← All lessons</a>' +
      '<div class="layout-side"><article class="prose">' +
      '<span class="meta">Lesson ' + (i + 1) + ' of ' + LESSONS.length + ' · ' + l.level + ' · ' + l.mins + ' min · ' + REVIEWED + '</span>' +
      '<h1>' + esc(l.title) + '</h1><p class="lead">' + esc(l.summary) + '</p>' + l.body +
      '<div class="takeaways"><h2>Key takeaways</h2><ul>' + l.takeaways.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("") + '</ul></div>' +
      '<h2>Check your understanding</h2><div class="quiz">' + quiz + '</div>' +
      '<p class="meta">Educational content only. Not investment, tax, or legal advice.</p>' +
      '<div class="pager">' + (prev ? '<a class="btn btn-ghost" href="#lesson-' + prev.id + '">← ' + esc(prev.title) + '</a>' : '<span></span>') +
      (next ? '<a class="btn btn-primary" href="#lesson-' + next.id + '">Next: ' + esc(next.title) + ' →</a>' : '<a class="btn btn-primary" href="#glossary">Finished. Review the glossary →</a>') + '</div>' +
      '</article><aside class="side card"><h3>Course</h3><nav class="toc">' +
      LESSONS.map(function (x, xi) { return '<a href="#lesson-' + x.id + '"' + (x === l ? ' aria-current="page"' : '') + '>' + (xi + 1) + '. ' + esc(x.title) + '</a>'; }).join("") +
      '</nav></aside></div>';
  }

  function renderBroker(b) {
    var guides = GUIDES.filter(function (g) { return g.broker === b.name; });
    return '<a class="back" href="#brokers">← All broker overviews</a>' +
      '<div class="layout-side"><article class="prose">' +
      '<div class="monogram">' + b.mono + '</div><h1>' + esc(b.name) + ': an overview</h1>' +
      '<p class="meta">' + esc(b.cat) + ' · ' + REVIEWED + '</p><p>' + esc(b.blurb) + '</p>' +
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
      '<h1>' + esc(g.title) + '</h1><p class="lead">' + esc(g.summary) + '</p>' +
      '<h2>How it works</h2><ol>' + g.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join("") + '</ol>' +
      '<div class="callout"><p>Screens and menu names differ between brokers and change with app updates. Use your broker\'s own help pages for exact steps.</p></div>' +
      '<p class="meta">Educational explainer only. Not a recommendation to buy or sell any security.</p>' +
      '</article><aside class="side card"><h3>Related</h3><a class="more" href="#broker-' + b.id + '">' + esc(b.name) + ' overview →</a>' +
      '<a class="more" href="#lessons" style="margin-top:8px">All lessons →</a></aside></div>';
  }

  /* ---------- Quiz ---------- */
  document.addEventListener("change", function (e) {
    var input = e.target; if (!input.matches(".q input[type=radio]")) return;
    var fs = input.closest(".q"), ok = String(input.value) === fs.dataset.correct;
    var right = fs.querySelectorAll("label")[+fs.dataset.correct].textContent.trim();
    fs.classList.toggle("is-right", ok); fs.classList.toggle("is-wrong", !ok);
    fs.querySelector(".q-result").textContent = ok ? "Correct." : "Not quite. The answer is: " + right + ".";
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

  /* ---------- Router ---------- */
  var NAV_FOR = { lesson: "lessons", broker: "brokers", guide: "guides" };
  var TITLES = { lessons: "Lessons", guides: "Guides", brokers: "Broker overviews", glossary: "Glossary", calculator: "Compound growth calculator", safety: "Investor safety", about: "About" };
  function route() {
    var hash = (location.hash || "#home").slice(1), view = hash, item = null, m;
    if ((m = hash.match(/^(lesson|broker|guide)-(.+)$/))) {
      view = m[1];
      item = find(view === "lesson" ? LESSONS : view === "broker" ? BROKERS : GUIDES, m[2]);
      if (!item) view = NAV_FOR[view];
      else $("#" + view + "-detail").innerHTML = (view === "lesson" ? renderLesson : view === "broker" ? renderBroker : renderGuide)(item);
    }
    if (!$('[data-view="' + view + '"]')) view = "home";
    $all(".view").forEach(function (v) { v.hidden = v.dataset.view !== view; });
    var navKey = NAV_FOR[view] || view;
    $all(".nav-links a").forEach(function (a) {
      if (a.getAttribute("href") === "#" + navKey) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    $("#nav-links").classList.remove("open");
    $("#menu-btn").setAttribute("aria-expanded", "false");
    window.scrollTo(0, 0);
    var t = item ? (item.title || item.name) : TITLES[view];
    document.title = view === "home" ? "Tutored Spot" : t + " · Tutored Spot";
  }
  window.addEventListener("hashchange", route);
  route();

  $("#menu-btn").addEventListener("click", function () {
    var open = $("#nav-links").classList.toggle("open");
    this.setAttribute("aria-expanded", String(open));
  });
})();
