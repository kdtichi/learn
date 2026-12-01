#!/usr/bin/env python3
"""Builds the static crypto section pages (guides, FAQ, glossary).

Run from the repository root:  python3 tools/build_crypto.py
The generated .html files are committed; edit content here and re-run.
crypto.html (the overview) is hand-written and not generated.
"""
import html
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import diagrams  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://tutoredspot.com/"
REVIEWED = "December 2026"
CUR = ' aria-current="page"'

# --------------------------------------------------------------------------
# Shared chrome
# --------------------------------------------------------------------------

def head(title, desc, path):
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{html.escape(title)} · Tutored Spot</title>
<meta name="claude:viewport-fit-sides" content="cover">
<meta name="description" content="{html.escape(desc)}">
<link rel="canonical" href="{SITE}{path}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT,WONK@0,9..144,600..700,0..100,0..1;1,9..144,600..700,0..100,0..1&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap">
<link rel="icon" href="assets/logo.svg" type="image/svg+xml">
<meta name="theme-color" content="#4b44d6">
<link rel="stylesheet" href="assets/styles.css">
<script src="assets/theme.js"></script>
<script src="assets/consent.js"></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>

<div class="notice">
  <div class="container">
    <p>Free educational content only, not investment advice. Not affiliated with any crypto platform. Crypto is highly volatile and not SIPC or FDIC protected. <a href="disclosures.html">Read our disclosures</a></p>
  </div>
</div>

<header class="site-header">
  <div class="container nav">
    <a class="logo" href="index.html" aria-label="Tutored Spot home"><svg class="logo-mark" viewBox="0 0 40 40" aria-hidden="true"><rect class="lm-bg" width="40" height="40" rx="12"/><path class="lm-t" d="M17 9.5v16c0 3 1.8 4.5 4.6 4.5H25M11.5 16.5H24" fill="none" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/><circle class="lm-dot" cx="29.5" cy="10.5" r="4.3"/></svg><span class="logo-word">Tutored <em>Spot</em><small>Free investing lessons</small></span></a>
    <div class="nav-tools">
      <button class="icon-btn" id="theme-btn" type="button" aria-label="Switch theme">
        <svg class="i-moon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" fill="currentColor"/></svg>
        <svg class="i-sun" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></g></svg>
      </button>
      <a class="btn btn-ghost btn-sm" href="index.html">← Back to home</a>
    </div>
  </div>
</header>
"""


SUBNAV = [
    ("overview", "crypto.html", "Overview"),
    ("guides", "crypto-guides.html", "Guides"),
    ("faq", "crypto-faq.html", "FAQ"),
    ("glossary", "crypto-glossary.html", "Glossary"),
]


def subnav(active):
    items = "".join(
        f'<a href="{href}"{CUR if key == active else ""}>{label}</a>'
        for key, href, label in SUBNAV
    )
    return f"""<nav class="subnav" aria-label="Crypto section">
  <div class="container"><span class="subnav-label">Crypto</span>{items}</div>
</nav>
"""


FOOTER = """
<footer class="site-footer">
  <div class="container">
    <div class="foot-grid">
      <div>
        <a class="logo" href="index.html#home"><svg class="logo-mark" viewBox="0 0 40 40" aria-hidden="true"><rect class="lm-bg" width="40" height="40" rx="12"/><path class="lm-t" d="M17 9.5v16c0 3 1.8 4.5 4.6 4.5H25M11.5 16.5H24" fill="none" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/><circle class="lm-dot" cx="29.5" cy="10.5" r="4.3"/></svg><span class="logo-word">Tutored <em>Spot</em></span></a>
        <p style="margin-top:12px;max-width:320px">Free, independent investing lessons for U.S. beginners.</p>
      </div>
      <div><h4>Learn</h4><ul><li><a href="index.html#lessons">Lessons</a></li><li><a href="index.html#guides">Guides</a></li><li><a href="index.html#brokers">Broker overviews</a></li><li><a href="crypto.html">Crypto platforms</a></li><li><a href="crypto-guides.html">Crypto guides</a></li><li><a href="crypto-faq.html">Crypto FAQ</a></li><li><a href="index.html#glossary">Glossary</a></li><li><a href="index.html#calculator">Calculator</a></li></ul></div>
      <div><h4>Stay safe</h4><ul><li><a href="index.html#safety">Investor safety</a></li><li><a href="crypto-guide-scams.html">Spotting crypto scams</a></li><li><a href="contact.html">Contact Tutored Spot</a></li></ul></div>
      <div><h4>Company</h4><ul><li><a href="index.html#about">About</a></li><li><a href="disclosures.html">Disclosures</a></li><li><a href="privacy.html">Privacy Policy</a></li><li><a href="terms.html">Terms of Use</a></li><li><a href="cookies.html">Cookie Policy</a></li><li><a href="privacy.html#your-privacy-choices">Your Privacy Choices</a></li><li><a href="#" data-cookie-settings>Cookie settings</a></li></ul></div>
    </div>
    <div class="disclaimer">
      <p>Tutored Spot is an independent educational website. It is not a broker-dealer, investment adviser, bank, or crypto exchange, and is not affiliated with any firm mentioned. Firm names are trademarks of their owners. Content is general information, not investment, tax, or legal advice. Crypto assets are highly volatile, can lose all of their value, and are not protected by SIPC or FDIC. Past performance does not guarantee future results.</p>
      <p>Tutored Spot is operated by <span class="ph">[Company legal name]</span>, 2023, Old Faridabad, Faridabad, Haryana 120001, India · <span class="ph">[hello@tutoredspot.com]</span></p>
      <p>© 2026 Tutored Spot. All rights reserved.</p>
    </div>
  </div>
</footer>

<div class="cookie" id="cookie-banner" role="region" aria-label="Cookie choices" hidden>
  <div class="container cookie-inner">
    <p>We use essential cookies to run this site. With your permission we also use analytics and advertising cookies (including Google) to measure and personalize ads. You can change your choice at any time. See our <a href="cookies.html">Cookie Policy</a> and <a href="privacy.html">Privacy Policy</a>.</p>
    <div class="cookie-actions">
      <button class="btn btn-ghost btn-sm" id="cookie-reject">Reject non-essential</button>
      <button class="btn btn-primary btn-sm" id="cookie-accept">Accept all</button>
    </div>
  </div>
</div>
"""

# Filters any list of [data-search] items by a text box. Used by FAQ and glossary.
FILTER_JS = """
<script>
(function () {
  var input = document.getElementById("filter-input");
  var items = document.querySelectorAll("[data-search]");
  var groups = document.querySelectorAll("[data-group]");
  var empty = document.getElementById("filter-empty");
  var count = document.getElementById("filter-count");
  if (!input) return;
  function run() {
    var q = input.value.trim().toLowerCase(), shown = 0;
    items.forEach(function (el) {
      var hit = !q || el.dataset.search.indexOf(q) !== -1;
      el.hidden = !hit;
      if (hit) shown++;
      if (hit && q && el.tagName === "DETAILS") el.open = true;
    });
    groups.forEach(function (g) { g.hidden = !g.querySelector("[data-search]:not([hidden])"); });
    if (empty) empty.hidden = shown !== 0;
    if (count) count.textContent = q ? shown + " match" + (shown === 1 ? "" : "es") : "";
  }
  input.addEventListener("input", run);
  if (location.hash.length > 1) { var t = document.getElementById(location.hash.slice(1)); if (t && t.tagName === "DETAILS") t.open = true; }
})();
</script>
"""


def page(title, desc, path, active, body, extra_js=""):
    return head(title, desc, path) + subnav(active) + '\n<main id="main">\n' + body + "\n</main>\n" + FOOTER + extra_js + "</body>\n</html>\n"


def page_head(crumbs, h1, lead, meta=None):
    trail = " / ".join(f'<a href="{h}">{t}</a>' if h else t for t, h in crumbs)
    m = f'\n  <p class="meta">{meta}</p>' if meta else ""
    return f"""<div class="page-head"><div class="container">
  <div class="crumbs">{trail}</div>
  <h1>{h1}</h1>
  <p>{lead}</p>{m}
</div></div>
"""


def search_text(*parts):
    import re
    text = " ".join(parts)
    text = re.sub(r"<[^>]+>", " ", text)
    return html.escape(" ".join(html.unescape(text).lower().split()), quote=True)


def note(kind, label, text):
    return f'<div class="note note-{kind}"><strong>{label}</strong><p>{text}</p></div>'


# --------------------------------------------------------------------------
# Guides
# --------------------------------------------------------------------------

GUIDES = [
    {
        "slug": "basics",
        "title": "What you're actually buying",
        "kicker": "Bitcoin, ether, and stablecoins in plain English",
        "summary": "Bitcoin, ether, stablecoins, and \"altcoins\" are very different things. Here's what each one is, and why the difference matters before you buy.",
        "minutes": 7,
        "level": "Start here",
        "sections": [
            ("what-is-crypto", "What a cryptocurrency is", """
<p>A cryptocurrency is a digital token tracked on a <strong>blockchain</strong>: a shared record of who owns what, kept in sync by thousands of computers instead of by one bank. Nobody can quietly edit the record, and anyone can check it.</p>
<p>When you "own" crypto, what you really have is the ability to move a token on that record. That ability comes from a secret called a <strong>private key</strong>. Whoever controls the key controls the coins. That idea comes up again and again, especially in the <a href="crypto-guide-wallets.html">wallets guide</a>.</p>
"""),
            ("bitcoin", "Bitcoin (BTC)", """
<p>Bitcoin launched in 2009 and is the oldest and largest cryptocurrency. Its rules cap the supply at 21 million coins, and new coins are released on a fixed, shrinking schedule. People often describe it as "digital gold": something to hold, rather than something to build apps on.</p>
<p>You don't have to buy a whole bitcoin. Most platforms let you buy a slice worth a few dollars. The smallest unit is called a <strong>satoshi</strong> (one hundred-millionth of a bitcoin).</p>
"""),
            ("ether", "Ether (ETH) and smart-contract networks", """
<p>Ethereum is a blockchain that can run programs called <strong>smart contracts</strong>. Those programs power things like decentralized exchanges, lending apps, and NFTs. Ether is the token used to pay the network's transaction fees, often called <strong>gas</strong>.</p>
<p>Other networks such as Solana and Cardano compete in the same space. Each has its own token, its own trade-offs on speed and cost, and its own risks.</p>
"""),
            ("stablecoins", "Stablecoins", """
<p>A stablecoin is a token designed to stay at a fixed value, usually $1. The common ones (like USDC, USDT, and PayPal's PYUSD) say they hold cash and short-term U.S. Treasuries to back every token.</p>
<p>They're handy for moving money between platforms without converting back to dollars. But "stable" depends on the issuer actually holding the reserves and honoring redemptions. Stablecoins are not bank deposits and are not FDIC insured.</p>
""" + note("mistake", "Common mistake", "Assuming a stablecoin \"earning 5%\" on a platform is like a savings account. That yield comes from lending or other activities that carry real risk of loss.")),
            ("altcoins", "Altcoins and meme coins", """
<p>"Altcoin" means any coin other than bitcoin. There are thousands. Some fund real projects; many have tiny trading volume, anonymous teams, or supply concentrated in a few wallets. Meme coins are driven almost entirely by attention and can fall 90% or more in days.</p>
<p>A coin being listed on a big exchange is not an endorsement. Exchanges list coins because customers want to trade them.</p>
"""),
            ("etfs", "Owning coins vs. owning a crypto ETF", """
<p>Since 2024, U.S. investors can buy spot bitcoin and ether <strong>ETFs</strong> in an ordinary brokerage account or IRA. The fund holds the coins; you hold fund shares.</p>
<div class="table-wrap"><table>
<thead><tr><th scope="col"></th><th scope="col">Owning coins directly</th><th scope="col">Spot crypto ETF</th></tr></thead>
<tbody>
<tr><th scope="row">Where you buy</th><td>Crypto platform</td><td>Any brokerage account</td></tr>
<tr><th scope="row">Ongoing cost</th><td>None to hold (fees when you trade)</td><td>Annual expense ratio</td></tr>
<tr><th scope="row">Can send to a wallet / spend</th><td>Yes</td><td>No</td></tr>
<tr><th scope="row">Trading hours</th><td>24/7</td><td>Stock-market hours</td></tr>
<tr><th scope="row">Fits in an IRA</th><td>Only via special providers</td><td>Yes, at most brokers</td></tr>
</tbody></table></div>
"""),
        ],
        "takeaways": [
            "Owning crypto means controlling a private key that can move tokens on a blockchain.",
            "Bitcoin is mostly held as a store of value; ether pays for programs on Ethereum.",
            "Stablecoins aim for $1 but are only as good as their reserves, and aren't FDIC insured.",
            "Spot ETFs let you get price exposure inside a normal brokerage account.",
        ],
    },
    {
        "slug": "first-purchase",
        "title": "Making your first crypto purchase",
        "kicker": "From sign-up to your first $25, step by step",
        "summary": "What to expect when you open an account, verify your identity, fund it, and place a first small order, including the settings worth changing before you start.",
        "minutes": 8,
        "level": "Beginner",
        "sections": [
            ("before", "Before you open an account", """
<p>Decide two things first: how much you're willing to lose entirely, and whether you want coins you can move to your own wallet later. The first keeps the amount sensible. The second narrows which <a href="crypto.html#providers">platforms</a> fit.</p>
""" + note("tip", "Good habit", "Start with an amount small enough that a 50% drop wouldn't change your plans. You can always add more once you understand how it works.")),
            ("signup", "Sign-up and identity checks", """
<p>U.S. platforms must follow "know your customer" rules, so expect to give your legal name, address, date of birth, and Social Security number, and to upload a photo of your ID plus a selfie. Approval is often minutes, sometimes a few days.</p>
<p>Turn on two-factor authentication <em>before</em> you deposit anything. The <a href="crypto-guide-security.html">security guide</a> explains which kind to choose.</p>
"""),
            ("funding", "Putting money in", """
<ul>
<li><strong>Bank transfer (ACH):</strong> usually free, takes 1 to 5 business days, and the platform may hold withdrawals of that money for several days.</li>
<li><strong>Debit card:</strong> instant, but often carries a fee of a few percent.</li>
<li><strong>Wire transfer:</strong> fast for larger amounts; your bank may charge a fee.</li>
<li><strong>Credit card:</strong> many platforms and card issuers block it, and it may be treated as a cash advance with extra interest. Best avoided.</li>
</ul>
"""),
            ("order", "Placing the order", """
<p>The simple "Buy" button in most apps is a <strong>market order</strong>: it fills right away at the current price, plus the spread. Many platforms also offer a lower-fee "advanced" or "pro" screen where you can place a <strong>limit order</strong> that only fills at the price you choose.</p>
<div class="note note-example"><strong>Example</strong><p>You choose "Buy $25 of BTC". The review screen shows a price, a fee, and "You'll receive 0.000258 BTC". That last number is what matters: compare it across platforms to see the real cost. Example only.</p></div>
<p>Before tapping confirm, read the review screen. If you can't see the total cost, look for a "fees" or "details" link.</p>
"""),
            ("recurring", "Recurring buys", """
<p>Most platforms let you schedule a fixed dollar amount weekly or monthly. This is called <strong>dollar-cost averaging</strong>: you buy more when prices are low and less when they're high, without trying to time the market. Check the fee on each recurring purchase, since small buys can carry a minimum fee that eats a big percentage.</p>
"""),
            ("after", "After you buy", """
<ul>
<li>Note the date and amount. You'll need it for <a href="crypto-guide-taxes.html">taxes</a>.</li>
<li>Decide whether to leave the coins on the platform or move them to your own wallet.</li>
<li>Expect the balance to move a lot, day to day. That's normal for crypto.</li>
</ul>
"""),
        ],
        "takeaways": [
            "Turn on strong two-factor authentication before depositing money.",
            "Bank transfers are usually the cheapest way in; cards are fast but cost more.",
            "Judge the cost by how much crypto you receive, not the headline fee.",
            "Recurring buys remove the pressure to time the market.",
        ],
    },
    {
        "slug": "fees",
        "title": "Crypto fees, decoded",
        "kicker": "Spreads, maker/taker fees, and network fees",
        "summary": "\"Zero commission\" rarely means free. Learn the five places crypto platforms charge you, and a quick way to compare the true cost.",
        "minutes": 6,
        "level": "Beginner",
        "sections": [
            ("spread", "1. The spread", """
<p>The spread is the gap between the price you pay and the market price. It's built into the quote rather than listed as a separate line, which is how many "commission-free" apps earn money. Spreads tend to be wider on small coins and in fast-moving markets.</p>
"""),
            ("trading-fee", "2. Transaction or trading fees", """
<p>Simple "Buy" screens often charge a flat or percentage fee on top of the spread. "Pro" or "advanced" screens usually use <strong>maker/taker</strong> pricing instead:</p>
<ul>
<li><strong>Taker:</strong> your order fills immediately against existing orders (a market order). Slightly higher fee.</li>
<li><strong>Maker:</strong> your order sits on the order book waiting (a limit order). Often a lower fee.</li>
</ul>
<p>Fee rates usually drop as your 30-day trading volume rises.</p>
"""),
            ("funding-fees", "3. Deposit and card fees", """
<p>Bank transfers are typically free. Debit cards often cost a few percent. Some platforms also charge to withdraw dollars back to your bank, especially by wire.</p>
"""),
            ("network", "4. Network fees", """
<p>When you send crypto off a platform, the blockchain itself charges a fee to process the transaction (called <strong>gas</strong> on Ethereum). It varies with how busy the network is. Platforms may pass it on exactly, or charge a flat withdrawal fee that's higher.</p>
""" + note("tip", "Good habit", "Before sending, check which network the withdrawal uses. Sending USDC on a cheaper network can cost cents instead of dollars, but the receiving wallet must support that same network.")),
            ("conversion", "5. Conversion and other fees", """
<p>Swapping one coin directly for another, using a crypto debit card abroad, or staking can each carry their own charges. Staking providers commonly keep a percentage of the rewards.</p>
"""),
            ("compare", "How to compare the true cost", """
<ol>
<li>Pick a test amount, like $100.</li>
<li>On each platform, go to the final review screen without confirming.</li>
<li>Write down how much crypto you'd receive.</li>
<li>The platform giving you the most crypto for the same dollars is cheapest for that trade.</li>
</ol>
"""),
        ],
        "takeaways": [
            "Fees hide in the spread, the trade fee, funding, network fees, and conversions.",
            "Limit orders on a pro screen are often cheaper than the simple Buy button.",
            "Network fees depend on the blockchain, not just the platform.",
            "Compare the amount of crypto you'd receive for the same dollars.",
        ],
    },
    {
        "slug": "wallets",
        "title": "Wallets and self-custody",
        "kicker": "Hot vs. cold, custodial vs. non-custodial",
        "summary": "What a wallet really stores, the trade-off between convenience and control, and how to protect a recovery phrase.",
        "minutes": 8,
        "level": "Intermediate",
        "sections": [
            ("what", "What a wallet stores", """
<p>Your coins never live "inside" a wallet; they live on the blockchain. A wallet stores the <strong>private keys</strong> that let you move them. Most wallets generate those keys from a <strong>recovery phrase</strong> (also called a seed phrase) of 12 or 24 words. Anyone with those words can take everything.</p>
"""),
            ("custodial", "Custodial vs. non-custodial", """
<div class="table-wrap"><table>
<thead><tr><th scope="col"></th><th scope="col">Custodial (on a platform)</th><th scope="col">Non-custodial (self-custody)</th></tr></thead>
<tbody>
<tr><th scope="row">Who holds the keys</th><td>The company</td><td>You</td></tr>
<tr><th scope="row">Forgot your password?</th><td>Reset via support</td><td>Only your recovery phrase can help</td></tr>
<tr><th scope="row">If the company fails</th><td>Your coins may be stuck in bankruptcy</td><td>Not affected</td></tr>
<tr><th scope="row">Main risk</th><td>Company failure, account freeze</td><td>Losing or leaking your phrase</td></tr>
</tbody></table></div>
<p>The saying "not your keys, not your coins" refers to the custodial risk. But self-custody moves all of the responsibility to you, and mistakes can't be undone.</p>
"""),
            ("hot-cold", "Hot wallets and cold wallets", """
<ul>
<li><strong>Hot wallet:</strong> an app or browser extension on an internet-connected device. Convenient for small, frequent use. Exposed to malware and phishing.</li>
<li><strong>Cold (hardware) wallet:</strong> a small device that keeps keys offline and signs transactions on its own screen. Better for larger, long-term amounts. Buy only from the manufacturer directly, never second-hand.</li>
</ul>
"""),
            ("phrase", "Protecting your recovery phrase", """
<ul>
<li>Write it on paper (or stamp it in metal). Never type it into a website, email, cloud note, or photo.</li>
<li>Store it somewhere safe from fire and water, and consider a second copy in a separate location.</li>
<li>No legitimate company, support agent, or app will ever ask you for it.</li>
</ul>
""" + note("mistake", "Common mistake", "Taking a screenshot of the recovery phrase \"just for now\". Photos sync to cloud accounts, which are a common target for hackers.")),
            ("sending", "Sending crypto safely", """
<ol>
<li>Copy the address, don't retype it, and check the first and last several characters after pasting.</li>
<li>Make sure both sides use the same network (for example, Ethereum vs. a different chain).</li>
<li>For a new address, send a small test amount first.</li>
</ol>
<p>Blockchain transfers are final. There's no "dispute" button.</p>
"""),
        ],
        "takeaways": [
            "A wallet holds keys, not coins. The recovery phrase is the master key.",
            "Custodial is easier but exposes you to company failure; self-custody puts all responsibility on you.",
            "Use hot wallets for small amounts and hardware wallets for long-term holdings.",
            "Test with a small amount before any large transfer.",
        ],
    },
    {
        "slug": "security",
        "title": "Securing your crypto account",
        "kicker": "Two-factor, SIM swaps, and withdrawal locks",
        "summary": "A short checklist of settings that block the most common ways crypto accounts get drained.",
        "minutes": 5,
        "level": "Beginner",
        "sections": [
            ("2fa", "Choose the right two-factor method", """
<p>From strongest to weakest:</p>
<ol>
<li><strong>Passkeys or a hardware security key</strong> (like a YubiKey): resistant to phishing.</li>
<li><strong>Authenticator app</strong> (6-digit codes that change every 30 seconds).</li>
<li><strong>SMS text codes:</strong> better than nothing, but vulnerable to SIM-swap attacks.</li>
</ol>
"""),
            ("sim", "Protect against SIM swaps", """
<p>In a SIM swap, a criminal convinces your mobile carrier to move your number to their phone, then receives your text codes. Ask your carrier about a <strong>port-out PIN</strong> or "number lock", and remove your phone number as a recovery method on crypto accounts where you can.</p>
"""),
            ("email", "Lock down your email", """
<p>Your email can reset almost every other password. Give it a unique password and strong two-factor, and consider a separate email address used only for financial accounts.</p>
"""),
            ("settings", "Platform settings worth turning on", """
<ul>
<li><strong>Withdrawal allow-list:</strong> coins can only be sent to addresses you pre-approved, often with a waiting period for new ones.</li>
<li><strong>Login and withdrawal alerts</strong> by email or push notification.</li>
<li><strong>Device management:</strong> review and remove old sessions.</li>
<li><strong>API keys:</strong> if you don't use trading bots, don't create any.</li>
</ul>
""" + note("tip", "Good habit", "Use a password manager so every account gets a long, unique password. Reused passwords from old data breaches are a leading cause of account takeovers.")),
            ("hacked", "If you think you've been hacked", """
<ol>
<li>Contact the platform through its official app or website and ask them to lock the account.</li>
<li>Change your email password and sign out all sessions.</li>
<li>Report it at <strong>ic3.gov</strong> (FBI) and <strong>reportfraud.ftc.gov</strong>.</li>
<li>Be wary of anyone who contacts you offering to "recover" funds. See the <a href="crypto-guide-scams.html">scams guide</a>.</li>
</ol>
"""),
        ],
        "takeaways": [
            "Use passkeys, a security key, or an authenticator app instead of SMS.",
            "Secure your email and phone number: they're the keys to everything else.",
            "Turn on withdrawal allow-lists and alerts.",
            "Report incidents to the platform, the FBI's IC3, and the FTC.",
        ],
    },
    {
        "slug": "scams",
        "title": "Spotting crypto scams",
        "kicker": "The five scams that take the most money",
        "summary": "Investment, impersonation, romance, giveaway, and \"recovery\" scams follow familiar scripts. Learn the scripts and you'll recognize them.",
        "minutes": 7,
        "level": "Everyone",
        "sections": [
            ("rule", "The one rule", """
<div class="callout"><p><strong>Anyone who contacts you first and steers you toward sending crypto is almost certainly a scammer.</strong> Crypto is a favorite of fraudsters because payments are fast, global, and can't be reversed.</p></div>
"""),
            ("investment", "1. Fake investment platforms (\"pig butchering\")", """
<p>It often starts with a "wrong number" text or a friendly stranger on social media or a dating app. Over weeks they build trust, then introduce a trading site or app that shows huge profits. Small withdrawals may work at first. When you invest more, withdrawals stop and "taxes" or "fees" are demanded to release the money. The site was fake all along.</p>
"""),
            ("impersonation", "2. Impersonation and fake support", """
<p>Scammers pose as exchange support, a bank's fraud team, or a government agency. They may say your account is compromised and you need to move funds to a "safe" wallet, or ask you to share your screen or install remote-access software. Real support will never ask for your password, recovery phrase, or a transfer.</p>
""" + note("tip", "Good habit", "Hang up and contact the company yourself using the number or chat in its official app. Don't use contact details from an ad, search result, text, or DM.")),
            ("giveaway", "3. Giveaways and \"doubling\" offers", """
<p>Videos or posts using a celebrity's face (often deepfaked) promise to send back double whatever you send. Nobody gives away free crypto this way.</p>
"""),
            ("pump", "4. Pump-and-dumps and rug pulls", """
<p>Group chats hype a tiny coin so insiders can sell to latecomers at inflated prices. In a "rug pull", a project's creators vanish with investors' money. Warning signs: anonymous teams, pressure to buy "before it moons", and liquidity controlled by a few wallets.</p>
"""),
            ("recovery", "5. Recovery scams", """
<p>After a loss, victims are targeted again by "recovery agents" or fake law firms who promise to trace and return stolen crypto for an upfront fee. Law enforcement does not charge fees to recover funds.</p>
"""),
            ("red-flags", "Red flags checklist", """
<ul>
<li>Guaranteed or unusually high returns.</li>
<li>Pressure to act fast or keep it secret.</li>
<li>Requests to pay with crypto, gift cards, or wires to individuals.</li>
<li>A website or app you can't find in official app stores, or that you only reached through a link someone sent.</li>
<li>Being asked for your recovery phrase, password, or a 2FA code.</li>
</ul>
"""),
            ("report", "Where to report", """
<p>Report to <strong>ic3.gov</strong> (FBI Internet Crime Complaint Center), <strong>reportfraud.ftc.gov</strong>, and the platform the money was sent from. Include transaction IDs and wallet addresses. Reporting quickly sometimes allows funds to be frozen.</p>
"""),
        ],
        "takeaways": [
            "Unsolicited contact plus a request for crypto is the classic scam pattern.",
            "Real support never asks for passwords, recovery phrases, or transfers.",
            "Nobody doubles your crypto, and guaranteed returns don't exist.",
            "Report to IC3 and the FTC quickly, and ignore paid \"recovery\" offers.",
        ],
    },
    {
        "slug": "taxes",
        "title": "Crypto taxes for U.S. beginners",
        "kicker": "What's taxable, what isn't, and what to keep",
        "summary": "The IRS treats crypto as property. Here's which actions create a taxable event, how gains are taxed, and the records that make tax time easy.",
        "minutes": 8,
        "level": "Beginner",
        "sections": [
            ("property", "Crypto is property for tax purposes", """
<p>The IRS treats digital assets as property, like stock. That means you generally owe tax only when you <em>dispose</em> of crypto and realize a gain or loss, not while you simply hold it.</p>
"""),
            ("taxable", "Taxable vs. not taxable", """
<div class="table-wrap"><table>
<thead><tr><th scope="col">Usually taxable</th><th scope="col">Usually not taxable</th></tr></thead>
<tbody>
<tr><td>Selling crypto for dollars</td><td>Buying crypto with dollars</td></tr>
<tr><td>Swapping one coin for another</td><td>Holding crypto</td></tr>
<tr><td>Paying for goods or services with crypto</td><td>Moving crypto between your own wallets</td></tr>
<tr><td>Receiving crypto as pay, mining, or staking rewards (taxed as income)</td><td>Gifting crypto under the annual gift exclusion (the recipient takes your cost basis)</td></tr>
</tbody></table></div>
"""),
            ("gains", "How gains are taxed", """
<p>Your <strong>gain</strong> is the sale price minus your <strong>cost basis</strong> (what you paid, including fees).</p>
<ul>
<li><strong>Held one year or less:</strong> short-term gain, taxed at your ordinary income tax rate.</li>
<li><strong>Held more than one year:</strong> long-term gain, taxed at lower rates (0%, 15%, or 20% depending on income).</li>
</ul>
<p>Losses can offset gains, and up to $3,000 of net losses a year can offset ordinary income, with the rest carried forward.</p>
<div class="note note-example"><strong>Example</strong><p>You buy $1,000 of ETH in March and swap it for SOL in October, when the ETH is worth $1,400. That swap is a $400 short-term gain, even though you never touched dollars. Example only.</p></div>
"""),
            ("forms", "Forms you'll see", """
<ul>
<li><strong>Form 1040:</strong> asks every filer a yes/no question about digital-asset activity.</li>
<li><strong>Form 1099-DA:</strong> U.S. platforms report gross proceeds of sales starting with 2025 transactions, with cost basis added for many transactions from 2026.</li>
<li><strong>Form 8949 and Schedule D:</strong> where individual sales and the totals are reported.</li>
</ul>
"""),
            ("records", "Records to keep", """
<ul>
<li>Date, amount, and dollar value for every purchase, sale, swap, and reward.</li>
<li>Fees paid on each transaction.</li>
<li>Transfers between your own wallets and platforms, so they aren't mistaken for sales.</li>
</ul>
""" + note("tip", "Good habit", "Download a full transaction history (CSV) from each platform every year, even ones you've stopped using. Platforms close and data disappears.")),
            ("help", "When to get help", """
<p>Rules change and situations vary. Staking, DeFi lending, airdrops, and business use can get complicated. Check <strong>irs.gov/digital-assets</strong> for current guidance, or work with a tax professional who handles crypto.</p>
"""),
        ],
        "takeaways": [
            "Buying and holding isn't taxable; selling, swapping, and spending usually are.",
            "Hold more than a year for long-term capital gain rates.",
            "Rewards from staking or mining are taxed as income when received.",
            "Keep complete records and download histories every year.",
        ],
    },
]

GUIDE_BY_SLUG = {g["slug"]: g for g in GUIDES}

# Cover art: an AI illustration when one exists in assets/img/guides/,
# otherwise one of the drawn step diagrams. Drop a new <name>.webp into that
# folder and re-run to switch a guide to an AI cover.
COVERS = {
    "basics": ("crypto-basics", "basics/what-is-crypto", "Illustration of coins and tokens above an open book"),
    "first-purchase": ("crypto-first-purchase", "first-purchase/order", "Illustration of buying crypto on a phone"),
    "fees": ("crypto-fees", "fees/spread", "Illustration of a coin losing small slices to fees"),
    "wallets": ("crypto-wallets", "wallets/phrase", "Illustration of a hardware wallet and recovery phrase"),
    "security": ("crypto-security", "security/2fa", "Illustration of a shield protecting a phone"),
    "scams": ("crypto-scams", "scams/rule", "Illustration of a suspicious message on a hook"),
    "taxes": ("crypto-taxes", "taxes/property", "Illustration of tax forms, a calculator and coins"),
}


def cover_html(img_name, fallback_key, alt, cls):
    path = f"assets/img/guides/{img_name}.webp"
    if os.path.exists(os.path.join(ROOT, path)):
        inner = f'<img src="{path}" alt="{html.escape(alt, quote=True)}" width="1200" height="671" loading="lazy">'
    else:
        inner = diagrams.render(fallback_key)
    return f'<div class="{cls}">{inner}</div>'


def guide_cover(g, cls):
    return cover_html(*COVERS[g["slug"]], cls)


def section_html(g, sid, h, content):
    key = f'{g["slug"]}/{sid}'
    fig = diagrams.figure(key) if key in diagrams.DIAGRAMS else ""
    return f'\n<h2 id="{sid}">{h}</h2>{fig}{content}'


def guide_href(g):
    return f"crypto-guide-{g['slug']}.html"


def guide_card(g):
    return f"""<a class="card" href="{guide_href(g)}">{guide_cover(g, "card-cover")}<span class="num">{g['level']} · {g['minutes']} min</span><h3>{g['title']}</h3><p>{g['summary']}</p><span class="more">Read guide →</span></a>"""


def build_guide(i, g):
    toc = "".join(f'<a href="#{sid}">{h}</a>' for sid, h, _ in g["sections"])
    others = "".join(
        f'<a href="{guide_href(o)}"{CUR if o is g else ""}>{o["title"]}</a>' for o in GUIDES
    )
    body_sections = "".join(section_html(g, sid, h, content) for sid, h, content in g["sections"])
    takeaways = "".join(f"<li>{t}</li>" for t in g["takeaways"])
    prev = GUIDES[i - 1] if i > 0 else None
    nxt = GUIDES[i + 1] if i < len(GUIDES) - 1 else None
    pager = '<div class="pager">' + (
        f'<a class="btn btn-ghost" href="{guide_href(prev)}">← {prev["title"]}</a>' if prev else '<a class="btn btn-ghost" href="crypto-guides.html">← All guides</a>'
    ) + (
        f'<a class="btn btn-primary" href="{guide_href(nxt)}">{nxt["title"]} →</a>' if nxt else '<a class="btn btn-primary" href="crypto-faq.html">Browse the FAQ →</a>'
    ) + "</div>"

    body = page_head(
        [("Home", "index.html"), ("Crypto", "crypto.html"), ("Guides", "crypto-guides.html"), (g["title"], None)],
        g["title"],
        g["summary"],
        f'{g["level"]} · {g["minutes"]} min read · Reviewed {REVIEWED}',
    ) + f"""<section><div class="container layout-side">
<article class="prose">
{guide_cover(g, "cover")}
{body_sections}
<div class="takeaways"><h2>Key takeaways</h2><ul>{takeaways}</ul></div>
<p class="meta">This guide is general education, not investment, tax, or legal advice. Rules, fees, and product features change; confirm details with official sources.</p>
{pager}
</article>
<aside class="side">
  <div class="card"><h3>In this guide</h3><nav class="toc" aria-label="In this guide">{toc}</nav></div>
  <div class="card" style="margin-top:16px"><h3>All crypto guides</h3><nav class="toc" aria-label="All crypto guides">{others}</nav></div>
</aside>
</div></section>
"""
    return page(g["title"], g["summary"], guide_href(g), "guides", body)


def build_guides_index():
    cards = "".join(guide_card(g) for g in GUIDES)
    paths = [
        ("Brand new", ["basics", "first-purchase", "fees"]),
        ("Keeping it safe", ["security", "wallets", "scams"]),
        ("After you buy", ["taxes", "wallets"]),
    ]
    path_html = "".join(
        f'<div class="card"><span class="num">Reading path</span><h3>{name}</h3><ol class="path">'
        + "".join(f'<li><a href="{guide_href(GUIDE_BY_SLUG[s])}">{GUIDE_BY_SLUG[s]["title"]}</a></li>' for s in slugs)
        + "</ol></div>"
        for name, slugs in paths
    )
    body = page_head(
        [("Home", "index.html"), ("Crypto", "crypto.html"), ("Guides", None)],
        "Crypto guides",
        f"{len(GUIDES)} short, plain-English guides on buying, storing, securing, and paying tax on crypto. No jargon without an explanation, and nothing to sell you.",
        f"Reviewed {REVIEWED}",
    ) + f"""<section><div class="container">
  <div class="section-head"><div><span class="eyebrow">Not sure where to start?</span><h2>Pick a reading path</h2></div></div>
  <div class="grid grid-3">{path_html}</div>
</div></section>
<section class="alt"><div class="container">
  <div class="section-head"><div><span class="eyebrow">Library</span><h2>All guides</h2></div><p>Each one takes under ten minutes and makes sense on its own.</p></div>
  <div class="grid grid-3">{cards}</div>
</div></section>
<section><div class="container">
  <div class="cta-band">
    <div><h2>Have a specific question?</h2><p>The crypto FAQ answers the questions we hear most, grouped by topic and searchable.</p></div>
    <a class="btn btn-primary" href="crypto-faq.html">Open the FAQ</a>
  </div>
</div></section>
"""
    return page("Crypto guides", "Free plain-English guides to buying, storing, securing, and paying tax on crypto in the U.S.", "crypto-guides.html", "guides", body)


# --------------------------------------------------------------------------
# FAQ
# --------------------------------------------------------------------------

FAQ = [
    ("getting-started", "Getting started", [
        ("how-much", "How much money do I need to start?", "Most platforms let you buy as little as a few dollars' worth, because coins can be split into tiny fractions. Watch out for minimum fees, which can be a large percentage of very small purchases.", "first-purchase"),
        ("best-coin", "Which cryptocurrency should I buy?", "We don't make recommendations. It helps to understand what each type of coin is first: bitcoin, ether, stablecoins, and smaller altcoins carry very different risks.", "basics"),
        ("too-late", "Is it too late to get into crypto?", "Nobody can reliably predict crypto prices. Rather than asking whether it's early or late, decide how much you could afford to lose entirely and whether it fits your broader plan, ideally after an emergency fund and retirement savings.", None),
        ("whole-coin", "Do I have to buy a whole bitcoin?", "No. You can buy a fraction, such as $20 worth. The smallest unit of bitcoin is a satoshi, one hundred-millionth of a coin.", "basics"),
        ("hours", "When can I buy and sell?", "Crypto markets run 24 hours a day, 7 days a week, including holidays. Crypto ETFs, by contrast, trade only during stock-market hours.", None),
    ]),
    ("platforms-fees", "Platforms and fees", [
        ("best-platform", "Which crypto platform is the best?", "We don't rank them. The right fit depends on what you value: a familiar app, a wide coin list, low trading fees, or easy transfers to your own wallet. Our overview page describes eight well-known U.S. platforms side by side.", None),
        ("zero-fee", "If an app says \"commission-free\", is it free?", "Usually not. Commission-free apps often earn through the spread, the gap between the price you pay and the market price. Compare how much crypto you'd receive for the same dollars.", "fees"),
        ("pro-screen", "What's the \"advanced\" or \"pro\" trading screen?", "Many exchanges offer a second interface with order books and limit orders. It usually charges lower maker/taker fees than the simple Buy button, at the cost of a busier screen.", "fees"),
        ("state", "Why isn't a platform available in my state?", "Crypto platforms need state licenses (such as money-transmitter licenses or New York's BitLicense). Some don't hold them everywhere, so features or entire platforms can vary by state.", None),
        ("transfer-platform", "Can I move crypto from one platform to another?", "Usually yes, by withdrawing to the other platform's deposit address. Make sure both sides support the same coin and network, and expect a network fee. Some payment apps limit outbound transfers.", "wallets"),
    ]),
    ("safety", "Safety and protection", [
        ("insured", "Is my crypto insured like a bank account?", "No. Crypto held on a platform is not covered by FDIC or SIPC. Some platforms insure cash balances held at partner banks or carry private insurance against hacks of their own systems, but that doesn't protect you from market losses or most account takeovers.", None),
        ("exchange-fails", "What happens if a crypto platform goes bankrupt?", "Customers may become creditors in a bankruptcy, waiting months or years for partial repayment. Read the platform's user agreement on custody, and consider not keeping more on any platform than you need there.", "wallets"),
        ("scam-check", "How can I tell if an investment offer is a scam?", "Guaranteed returns, pressure to act quickly, someone who contacted you first, and requests to send crypto are the classic warning signs.", "scams"),
        ("support-asked", "Someone from \"support\" asked for my recovery phrase. What now?", "Stop contact immediately. No legitimate company ever asks for it. If you already shared it, move any remaining funds to a brand-new wallet right away and report the incident to ic3.gov and reportfraud.ftc.gov.", "security"),
        ("hacked", "My account was hacked. Can I get my crypto back?", "Contact the platform through its official app right away and report to the FBI's IC3. Recovery is often not possible because blockchain transfers are final. Be wary of anyone offering paid \"recovery\" services; they are usually scams too.", "security"),
    ]),
    ("wallets", "Wallets and storage", [
        ("need-wallet", "Do I need a separate wallet?", "No. Buying and holding on a platform works without one. A separate wallet gives you direct control and protects against platform failure, but you become fully responsible for your recovery phrase.", "wallets"),
        ("seed-lost", "What if I lose my recovery phrase?", "If the wallet still works, write down a new backup immediately, or move funds to a new wallet with a fresh phrase. If the device is lost too, the funds are generally unrecoverable. No one can reset it for you.", "wallets"),
        ("wrong-network", "I sent crypto to the wrong network or address. Can it be reversed?", "Blockchain transactions can't be reversed. If the receiving address belongs to a platform, its support team may sometimes be able to help; otherwise the funds are usually lost. Always send a small test amount first.", "wallets"),
    ]),
    ("taxes", "Taxes", [
        ("tax-buy", "Do I owe tax when I buy crypto?", "No. Buying with dollars and holding isn't a taxable event in the U.S. Tax usually comes when you sell, swap, or spend it.", "taxes"),
        ("tax-swap", "Is swapping one coin for another taxable?", "Yes, in the U.S. it's treated as selling the first coin, so it can create a gain or loss even though no dollars were involved.", "taxes"),
        ("tax-loss", "Can crypto losses lower my taxes?", "Generally yes. Realized losses offset capital gains, and up to $3,000 of net losses a year can offset ordinary income, with the rest carried forward. Check current IRS rules or ask a tax professional.", "taxes"),
        ("tax-form", "Will my platform send me a tax form?", "U.S. platforms began issuing Form 1099-DA for 2025 transactions, reporting gross proceeds, with cost basis reporting expanding from 2026. Keep your own records too, especially for transfers between platforms.", "taxes"),
    ]),
]


def build_faq():
    total = sum(len(qs) for _, _, qs in FAQ)
    jump = "".join(f'<a class="chip" href="#{gid}">{name}</a>' for gid, name, _ in FAQ)
    groups = ""
    for gid, name, qs in FAQ:
        items = ""
        for qid, q, a, link in qs:
            more = ""
            if link:
                g = GUIDE_BY_SLUG[link]
                more = f' <a href="{guide_href(g)}">Read: {g["title"]} →</a>'
            items += f'<details id="{qid}" data-search="{search_text(q, a, name)}"><summary>{q}</summary><p>{a}{more}</p></details>\n'
        groups += f'<div class="faq-group" data-group id="{gid}"><h2>{name}</h2><div class="faq">{items}</div></div>\n'
    body = page_head(
        [("Home", "index.html"), ("Crypto", "crypto.html"), ("FAQ", None)],
        "Crypto FAQ",
        f"Straight answers to {total} common questions about buying, storing, and paying tax on crypto. Search, or jump to a topic.",
        f"Reviewed {REVIEWED}",
    ) + f"""<section><div class="container">
  <div class="filter-bar">
    <label class="filter-field"><span class="sr-only">Search questions</span>
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      <input id="filter-input" type="search" placeholder="Search questions, e.g. tax, wallet, fees" autocomplete="off">
    </label>
    <span class="meta" id="filter-count" aria-live="polite"></span>
  </div>
  <div class="jump">{jump}</div>
  {groups}
  <p id="filter-empty" hidden>No questions match that search. Try a different word, or browse the <a href="crypto-guides.html">guides</a> and <a href="crypto-glossary.html">glossary</a>.</p>
</div></section>
<section class="alt"><div class="container">
  <div class="cta-band">
    <div><h2>Didn't find your question?</h2><p>Our guides go deeper on each topic. We can't give personal advice or help with individual accounts, but we welcome topic suggestions.</p></div>
    <a class="btn btn-primary" href="crypto-guides.html">Browse the guides</a>
  </div>
</div></section>
"""
    return page("Crypto FAQ", "Answers to common questions about buying crypto, platform fees, safety, wallets, and U.S. crypto taxes.", "crypto-faq.html", "faq", body, FILTER_JS)


# --------------------------------------------------------------------------
# Glossary
# --------------------------------------------------------------------------

GLOSSARY = [
    ("Address", "A string of letters and numbers that receives crypto, like an account number. Each network has its own address format."),
    ("Airdrop", "Free tokens distributed to wallet holders, often to promote a project. Usually taxable as income in the U.S., and a common scam lure."),
    ("Altcoin", "Any cryptocurrency other than bitcoin."),
    ("Blockchain", "A shared, tamper-resistant record of transactions kept in sync by many computers."),
    ("Cold wallet", "A wallet that keeps private keys offline, usually a small hardware device."),
    ("Cost basis", "What you paid for an asset, including fees. Used to calculate your gain or loss when you sell."),
    ("Custodial", "An arrangement where a company holds the private keys for you, as most exchanges do."),
    ("DeFi", "Short for decentralized finance: lending, trading, and other services run by smart contracts instead of companies."),
    ("Dollar-cost averaging", "Investing a fixed amount on a regular schedule regardless of price."),
    ("ETF", "Exchange-traded fund. Spot bitcoin and ether ETFs hold the coins and trade like stocks in a brokerage account."),
    ("Exchange", "A platform where you buy, sell, and trade crypto, such as Coinbase or Kraken."),
    ("Gas", "The fee paid to process a transaction on Ethereum and similar networks. Rises when the network is busy."),
    ("Halving", "A scheduled event, about every four years, that cuts the rate of new bitcoin issuance in half."),
    ("Hot wallet", "A wallet app or browser extension on an internet-connected device."),
    ("KYC", "Know your customer. Identity checks regulated platforms must perform before you can trade."),
    ("Limit order", "An order that only fills at the price you set or better."),
    ("Maker / taker", "Fee tiers on pro trading screens. Makers add orders to the book; takers fill existing ones and usually pay more."),
    ("Market cap", "A coin's price multiplied by the number of coins in circulation."),
    ("Market order", "An order that fills immediately at the best available price."),
    ("Meme coin", "A token driven mainly by internet attention rather than any underlying use. Extremely volatile."),
    ("Mining", "Using computing power to validate transactions on proof-of-work networks like bitcoin, earning new coins as a reward."),
    ("NFT", "Non-fungible token: a unique token often linked to digital art or collectibles."),
    ("Private key", "The secret that proves ownership of crypto and authorizes transfers. Whoever holds it controls the funds."),
    ("Proof of reserves", "A report in which a platform tries to show it holds enough assets to cover customer balances."),
    ("Recovery phrase", "Also called a seed phrase: 12 or 24 words that can restore a wallet and all its keys. Never share it."),
    ("Rug pull", "A scam in which a project's creators abandon it and take investors' money."),
    ("Satoshi", "The smallest unit of bitcoin: 0.00000001 BTC."),
    ("Self-custody", "Holding your own private keys rather than relying on a company."),
    ("SIM swap", "A fraud where a criminal takes over your phone number to intercept text-message security codes."),
    ("Smart contract", "A program that runs on a blockchain and executes automatically when conditions are met."),
    ("Spread", "The gap between the price you pay and the market price, often how commission-free apps earn money."),
    ("Stablecoin", "A token designed to hold a steady value, usually $1, backed by reserves such as cash and Treasuries."),
    ("Staking", "Locking up coins on proof-of-stake networks to help secure them, in exchange for rewards. Rewards are taxable income."),
    ("Two-factor authentication (2FA)", "A second login step beyond your password, such as an authenticator-app code or a passkey."),
    ("Volatility", "How much and how quickly a price moves. Crypto is far more volatile than most stocks."),
    ("Withdrawal allow-list", "A security setting that only permits withdrawals to addresses you've approved in advance."),
]


def build_glossary():
    letters = sorted({t[0][0].upper() for t in GLOSSARY})
    jump = "".join(f'<a class="chip" href="#letter-{l}">{l}</a>' for l in letters)
    blocks = ""
    for l in letters:
        terms = "".join(
            f'<div class="term" data-search="{search_text(t, d)}"><dt>{t}</dt><dd>{d}</dd></div>'
            for t, d in GLOSSARY if t[0].upper() == l
        )
        blocks += f'<div class="gloss-letter" data-group id="letter-{l}"><h2>{l}</h2><dl class="glossary">{terms}</dl></div>\n'
    body = page_head(
        [("Home", "index.html"), ("Crypto", "crypto.html"), ("Glossary", None)],
        "Crypto glossary",
        f"{len(GLOSSARY)} crypto terms, explained in a sentence or two. Search, or jump to a letter.",
        f"Reviewed {REVIEWED}",
    ) + f"""<section><div class="container">
  <div class="filter-bar">
    <label class="filter-field"><span class="sr-only">Search terms</span>
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      <input id="filter-input" type="search" placeholder="Search terms, e.g. gas, staking, spread" autocomplete="off">
    </label>
    <span class="meta" id="filter-count" aria-live="polite"></span>
  </div>
  <div class="jump">{jump}</div>
  {blocks}
  <p id="filter-empty" hidden>No terms match that search. Try the <a href="crypto-faq.html">FAQ</a> instead.</p>
</div></section>
"""
    return page("Crypto glossary", "Plain-English definitions of common crypto terms, from address and gas to staking and stablecoins.", "crypto-glossary.html", "glossary", body, FILTER_JS)


# --------------------------------------------------------------------------

def write(name, content):
    with open(os.path.join(ROOT, name), "w", encoding="utf-8") as f:
        f.write(content)
    print("wrote", name)


INVESTING_COVERS = {
    "roth-contribution": ("roth-contribution", "roth-contribution/0", "Illustration of opening a Roth IRA"),
    "limit-order-ticket": ("limit-order-ticket", "limit-order-ticket/2", "Illustration of an order ticket with a price slider"),
    "ach-transfers": ("ach-transfers", "ach-transfers/1", "Illustration of money traveling from a bank to a brokerage"),
    "acats-explained": ("acats-explained", "acats-explained/0", "Illustration of moving an account between brokers"),
    "automatic-investing": ("automatic-investing", "automatic-investing/1", "Illustration of regular automatic investments"),
    "paper-trading": ("paper-trading", "paper-trading/0", "Illustration of a practice trading account"),
}


def build_guide_art():
    art = {}
    for gid, (img, fallback, alt) in INVESTING_COVERS.items():
        steps = []
        i = 0
        while f"{gid}/{i}" in diagrams.DIAGRAMS:
            steps.append({"svg": diagrams.render(f"{gid}/{i}"), "caption": diagrams.DIAGRAMS[f"{gid}/{i}"][2]})
            i += 1
        art[gid] = {"cover": cover_html(img, fallback, alt, "{cls}"), "steps": steps}
    return ("/* Generated by tools/build_crypto.py from tools/diagrams.py. Do not edit by hand. */\n"
            "window.GUIDE_ART = " + json.dumps(art, ensure_ascii=False, separators=(",", ":")) + ";\n")


def main():
    write("assets/guide-art.js", build_guide_art())
    write("crypto-guides.html", build_guides_index())
    for i, g in enumerate(GUIDES):
        write(guide_href(g), build_guide(i, g))
    write("crypto-faq.html", build_faq())
    write("crypto-glossary.html", build_glossary())


if __name__ == "__main__":
    main()
