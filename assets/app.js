(function () {
  "use strict";

  var REVIEWED = "Reviewed November 2026";

  var BROKERS = [
    { id: "robinhood", name: "Robinhood", mono: "RH", cat: "App-first",
      blurb: "Mobile-first app with commission-free stock, ETF, and options trades.",
      suits: "New investors who want a simple phone app and fractional shares.",
      facts: [["Account minimum", "$0"], ["Stock & ETF commissions", "$0"], ["Fractional shares", "Yes"], ["IRAs", "Traditional and Roth"]],
      support: "In the app: Account → Help. Chat and callback requests start there." },
    { id: "schwab", name: "Charles Schwab", mono: "CS", cat: "Full-service",
      blurb: "Large full-service broker with branches, research, and the thinkorswim platform.",
      suits: "Investors who want phone and branch support plus in-depth research.",
      facts: [["Account minimum", "$0"], ["Stock & ETF commissions", "$0 online"], ["Fractional shares", "S&P 500 stocks (Stock Slices)"], ["Branches", "Yes, nationwide"]],
      support: "Type schwab.com yourself, then use Contact Us. The phone number is also on your statement." },
    { id: "fidelity", name: "Fidelity", mono: "FI", cat: "Full-service",
      blurb: "Broad lineup of accounts, zero-fee index funds, and strong retirement tools.",
      suits: "Long-term and retirement savers who want low costs and wide choice.",
      facts: [["Account minimum", "$0"], ["Stock & ETF commissions", "$0 online"], ["Fractional shares", "Yes"], ["Branches", "Yes, investor centers"]],
      support: "Type fidelity.com yourself, then use Customer Service. Numbers also appear on statements." },
    { id: "etrade", name: "E*TRADE", mono: "ET", cat: "Active trading",
      blurb: "Morgan Stanley's online broker with two platforms for casual and active traders.",
      suits: "Investors who want a capable trading app with options tools.",
      facts: [["Account minimum", "$0"], ["Stock & ETF commissions", "$0 online"], ["Platforms", "Web, Power E*TRADE"], ["IRAs", "Yes"]],
      support: "Type etrade.com yourself, or in the app open Menu → Customer Service." },
    { id: "vanguard", name: "Vanguard", mono: "VG", cat: "Long-term",
      blurb: "Investor-owned firm known for low-cost index funds and ETFs.",
      suits: "Buy-and-hold investors focused on index funds.",
      facts: [["Account minimum", "$0 (some funds have minimums)"], ["Vanguard ETF commissions", "$0"], ["Fractional shares", "Vanguard ETFs only"], ["Focus", "Index investing"]],
      support: "Type investor.vanguard.com yourself, then use Contact us after signing in." },
    { id: "ibkr", name: "Interactive Brokers", mono: "IB", cat: "Active trading",
      blurb: "Global broker with very low margin rates and access to 150+ markets.",
      suits: "Experienced and active traders, or anyone who needs international markets.",
      facts: [["Account minimum", "$0"], ["Plans", "IBKR Lite and Pro"], ["Fractional shares", "Yes"], ["Markets", "150+ worldwide"]],
      support: "Type interactivebrokers.com yourself, then use Help → Contact Us or the secure message center." },
    { id: "webull", name: "Webull", mono: "WB", cat: "App-first",
      blurb: "App with detailed charts, extended-hours trading, and paper trading.",
      suits: "Hands-on beginners who want charts and a practice account.",
      facts: [["Account minimum", "$0"], ["Stock & ETF commissions", "$0"], ["Paper trading", "Yes"], ["IRAs", "Traditional, Roth, rollover"]],
      support: "In the app: Menu → Help Center → Contact Us." }
  ];

  var GUIDES = [
    { id: "robinhood-first-roth", broker: "Robinhood", mins: 6, title: "Open a Roth IRA and make your first contribution",
      summary: "Where the retirement tab lives, how the contribution year works, and what to do before April 15.",
      steps: ["Open the app, tap the account icon, and choose Retirement.", "Pick Roth IRA and confirm your eligibility questions.", "Link your bank and enter a contribution amount. Check the tax year shown before confirming.", "Once the deposit clears, buy a fund or ETF from the Roth account, not your individual account."] },
    { id: "schwab-limit-order", broker: "Charles Schwab", mins: 5, title: "Place a limit order on Schwab's website",
      summary: "Walk through the trade ticket field by field so your order fills the way you expect.",
      steps: ["Sign in at the Schwab site you typed in, then open Trade → Stocks & ETFs.", "Enter the symbol and choose Buy.", "Set Order type to Limit and type your maximum price.", "Choose Day or GTC for timing, review the estimate, and submit."] },
    { id: "fidelity-ach", broker: "Fidelity", mins: 4, title: "Link a bank and move money in by ACH",
      summary: "Set up electronic funds transfer, see when money is available to trade, and avoid holds.",
      steps: ["Go to Transfer and choose Link a bank.", "Verify the bank with your bank login or two small test deposits.", "Start a transfer into your brokerage account.", "Check the Activity page for the available-to-trade date."] },
    { id: "etrade-acats", broker: "E*TRADE", mins: 7, title: "Transfer an account from another broker",
      summary: "How ACATS transfers work, what to have ready, and why some holdings can't move.",
      steps: ["Get a recent statement from your old broker; the name and account type must match.", "Start a full or partial transfer from E*TRADE's transfer page.", "Note any mutual funds or crypto that may need to be sold first.", "Expect about 5 to 7 business days; watch both accounts until it completes."] },
    { id: "vanguard-autoinvest", broker: "Vanguard", mins: 5, title: "Set up automatic investing in an index fund",
      summary: "Schedule recurring purchases so you invest on the same day each month.",
      steps: ["Sign in and open the account you want to fund.", "Choose Automatic investing and pick the fund.", "Set the amount, frequency, and the linked bank.", "Review the first purchase date and confirm."] },
    { id: "webull-paper", broker: "Webull", mins: 4, title: "Practice with paper trading before using real money",
      summary: "Turn on the simulated account and test orders without risk.",
      steps: ["Open the Menu and choose Paper Trading.", "Reset the simulated balance if you want a fresh start.", "Place market and limit orders and watch how they fill.", "Compare results, then switch back to your real account when ready."] }
  ];

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function brokerCard(b) {
    return '<a class="card" href="#broker-' + b.id + '"><div class="monogram">' + b.mono + '</div><h3>' + esc(b.name) +
      '</h3><p>' + esc(b.blurb) + '</p><span class="chip">' + esc(b.cat) + '</span></a>';
  }
  function guideCard(g) {
    return '<a class="card" href="#guide-' + g.id + '"><span class="meta">' + esc(g.broker) + ' · ' + g.mins + ' min read</span><h3>' +
      esc(g.title) + '</h3><p>' + esc(g.summary) + '</p><span class="more">Read guide →</span></a>';
  }

  // Static lists
  $("#home-brokers").innerHTML = BROKERS.slice(0, 4).map(brokerCard).join("");
  $("#home-guides").innerHTML = GUIDES.slice(0, 3).map(guideCard).join("");
  $("#guide-list").innerHTML = GUIDES.map(guideCard).join("");
  $("#support-table").innerHTML = BROKERS.map(function (b) {
    return '<tr><td><a href="#broker-' + b.id + '">' + esc(b.name) + '</a></td><td>' + esc(b.support) + '</td></tr>';
  }).join("");
  $("#f-broker").insertAdjacentHTML("beforeend", BROKERS.map(function (b) { return "<option>" + esc(b.name) + "</option>"; }).join("") + "<option>Other</option>");

  // Broker filters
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

  function renderBroker(b) {
    var guides = GUIDES.filter(function (g) { return g.broker === b.name; });
    return '<a class="back" href="#brokers">← All brokers</a>' +
      '<div class="layout-side"><article class="prose">' +
      '<div class="monogram">' + b.mono + '</div><h1>' + esc(b.name) + ' guide</h1>' +
      '<p class="meta">' + esc(b.cat) + ' · ' + REVIEWED + '</p><p>' + esc(b.blurb) + '</p>' +
      '<h2>Who it tends to suit</h2><p>' + esc(b.suits) + '</p>' +
      '<h2>Key facts</h2><div class="table-wrap"><table><tbody>' +
      b.facts.map(function (f) { return '<tr><th scope="row">' + esc(f[0]) + '</th><td>' + esc(f[1]) + '</td></tr>'; }).join("") +
      '</tbody></table></div><p class="meta" style="margin-top:8px">Fees and features change. Confirm on the broker\'s own website before opening an account.</p>' +
      '<h2>How to contact ' + esc(b.name) + '</h2><div class="callout"><p>' + esc(b.support) + ' Tutored Spot is not affiliated with ' + esc(b.name) + ' and cannot help with your account.</p></div>' +
      (guides.length ? '<h2>Guides for ' + esc(b.name) + '</h2><div class="grid">' + guides.map(guideCard).join("") + '</div>' : '') +
      '</article><aside class="side card"><h3>Questions about ' + esc(b.name) + '?</h3><p>A tutor can explain any step. We never need your login.</p>' +
      '<button class="btn btn-primary btn-sm" data-open-help data-broker="' + esc(b.name) + '">Ask a tutor</button></aside></div>';
  }

  function renderGuide(g) {
    var b = BROKERS.filter(function (x) { return x.name === g.broker; })[0];
    return '<a class="back" href="#guides">← All guides</a>' +
      '<div class="layout-side"><article class="prose">' +
      '<span class="meta">' + esc(g.broker) + ' · ' + g.mins + ' min read · ' + REVIEWED + '</span>' +
      '<h1>' + esc(g.title) + '</h1><p>' + esc(g.summary) + '</p>' +
      '<h2>Steps</h2><ol>' + g.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join("") + '</ol>' +
      '<div class="callout"><p>Menu names can change after app updates. If a step doesn\'t match what you see, use the broker\'s in-app help search.</p></div>' +
      '<p class="meta">Educational walkthrough only. Not a recommendation to buy or sell any security.</p>' +
      '</article><aside class="side card"><h3>About ' + esc(g.broker) + '</h3><p>' + esc(b.blurb) + '</p>' +
      '<a class="btn btn-ghost btn-sm" href="#broker-' + b.id + '">Broker guide</a></aside></div>';
  }

  // Router
  var NAV_FOR = { broker: "brokers", guide: "guides" };
  function route() {
    var hash = (location.hash || "#home").slice(1);
    var view = hash, param = null;
    if (hash.indexOf("broker-") === 0) { view = "broker"; param = hash.slice(7); }
    else if (hash.indexOf("guide-") === 0) { view = "guide"; param = hash.slice(6); }

    if (view === "broker") {
      var b = BROKERS.filter(function (x) { return x.id === param; })[0];
      if (!b) view = "brokers"; else $("#broker-detail").innerHTML = renderBroker(b);
    }
    if (view === "guide") {
      var g = GUIDES.filter(function (x) { return x.id === param; })[0];
      if (!g) view = "guides"; else $("#guide-detail").innerHTML = renderGuide(g);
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
    var titles = { home: "Tutored Spot", learn: "How to invest", brokers: "Broker guides", guides: "Guide library", support: "Broker support", about: "About" };
    var h1 = $('[data-view="' + view + '"] h1');
    document.title = view === "home" ? "Tutored Spot" : (titles[view] || (h1 ? h1.textContent : "")) + " · Tutored Spot";
  }
  window.addEventListener("hashchange", route);
  route();

  // In-page scroll links (lesson table of contents)
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-scroll]"); if (!a) return;
    e.preventDefault();
    var t = document.getElementById(a.dataset.scroll);
    if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // Mobile menu
  $("#menu-btn").addEventListener("click", function () {
    var open = $("#nav-links").classList.toggle("open");
    this.setAttribute("aria-expanded", String(open));
  });

  // Help modal
  var modal = $("#help-modal"), form = $("#help-form"), step = 0, LAST = 3;
  var steps = $all(".form-step", form), bars = $all(".progress span", modal);
  function showStep(n) {
    step = n;
    steps.forEach(function (s, i) { s.classList.toggle("active", i === n); });
    bars.forEach(function (b, i) { b.classList.toggle("on", i <= n); });
    $("#f-back").style.visibility = n === 0 || n === LAST ? "hidden" : "visible";
    $("#f-next").textContent = n === 2 ? "Send request" : n === LAST ? "Close" : "Next";
    $("#form-error").textContent = "";
  }
  function openHelp(broker) {
    form.reset(); showStep(0);
    if (broker) $("#f-broker").value = broker;
    modal.hidden = false; modal.classList.add("open");
    setTimeout(function () { $("#f-name").focus(); }, 30);
  }
  function closeHelp() { modal.classList.remove("open"); modal.hidden = true; }
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-open-help]");
    if (t) { e.preventDefault(); openHelp(t.dataset.broker); }
  });
  $("#help-close").addEventListener("click", closeHelp);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeHelp(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) closeHelp(); });
  $("#f-back").addEventListener("click", function () { if (step > 0) showStep(step - 1); });

  var SENSITIVE = /(password|passcode|seed phrase|recovery phrase|\b\d{3}-\d{2}-\d{4}\b|\b\d{9,}\b)/i;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (step === LAST) { closeHelp(); return; }
    var invalid = $all("[required]", steps[step]).filter(function (el) { return !el.checkValidity(); });
    if (invalid.length) { $("#form-error").textContent = "Please fill in the highlighted field to continue."; invalid[0].focus(); return; }
    if (step === 2 && SENSITIVE.test($("#f-msg").value)) {
      $("#form-error").textContent = "Your message looks like it contains a password or account number. Remove it before sending.";
      return;
    }
    if (step === 2) {
      var ref = "TS-" + Math.random().toString(36).slice(2, 8).toUpperCase();
      $("#help-ref").textContent = "Thanks, " + $("#f-name").value + ". Your reference is " + ref + ". A tutor would reply to " + $("#f-email").value + ".";
    }
    showStep(step + 1);
  });
})();
