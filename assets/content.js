/* Tutored Spot content: lessons, glossary, broker overviews, guides. */
window.TS_CONTENT = (function () {
  "use strict";

  var LESSONS = [
    {
      id: "first-account", title: "Opening your first brokerage account", mins: 10, level: "Beginner",
      summary: "Choose an account type, understand what information brokers ask for, and learn how money gets in.",
      body:
        '<h2>What a brokerage account is</h2>' +
        '<p>A brokerage account holds investments such as stocks, bonds, and funds. A broker-dealer, regulated by the SEC and FINRA, executes your trades and keeps your assets in custody.</p>' +
        '<h2>Account types</h2>' +
        '<p>The account type decides how your money is taxed. You can hold the same investments in any of them.</p>' +
        '<div class="table-wrap"><table><thead><tr><th>Account</th><th>Tax treatment</th><th>2026 limit</th><th>Withdrawals</th></tr></thead><tbody>' +
        '<tr><td>Individual (taxable)</td><td>Dividends and realized gains taxed each year</td><td>No limit</td><td>Any time</td></tr>' +
        '<tr><td>Roth IRA</td><td>After-tax contributions; qualified withdrawals tax-free</td><td>$7,500 ($8,600 age 50+)</td><td>Earnings restricted before 59½</td></tr>' +
        '<tr><td>Traditional IRA</td><td>Contributions may be deductible; withdrawals taxed</td><td>$7,500 ($8,600 age 50+)</td><td>10% penalty before 59½ in most cases</td></tr>' +
        '</tbody></table></div>' +
        '<p class="meta">IRS limits for 2026. Income limits apply to Roth contributions and IRA deductions.</p>' +
        '<h2>What brokers ask for, and why</h2>' +
        '<p>Federal "know your customer" rules require brokers to collect your legal name, address, date of birth, Social Security number, employment details, and some questions about your experience and goals. Enter this only in the broker\'s own app or website, reached by typing the address yourself.</p>' +
        '<h2>Ways to fund an account</h2>' +
        '<ul><li><strong>ACH bank transfer:</strong> usually free, 1 to 3 business days.</li>' +
        '<li><strong>Wire transfer:</strong> often same day, may carry a bank fee.</li>' +
        '<li><strong>ACATS transfer:</strong> moves existing holdings from another broker, typically 5 to 7 business days.</li></ul>',
      takeaways: ["Account type affects taxes, not what you can buy.", "Roth and traditional IRAs share one $7,500 limit for 2026 (under age 50).", "Only give personal details inside the broker's own app or site."],
      quiz: [
        { q: "Which account lets qualified withdrawals come out tax-free?", a: ["Individual taxable", "Roth IRA", "Traditional IRA"], c: 1 },
        { q: "Roughly how long does an ACATS transfer usually take?", a: ["Same day", "1 to 3 business days", "5 to 7 business days"], c: 2 }
      ]
    },
    {
      id: "first-trade", title: "Placing your first trade", mins: 9, level: "Beginner",
      summary: "The five parts of an order ticket, how market and limit orders differ, and what happens after you click buy.",
      body:
        '<h2>Anatomy of an order ticket</h2>' +
        '<p>Every order has five parts: the <strong>symbol</strong>, the <strong>action</strong> (buy or sell), the <strong>order type</strong>, the <strong>quantity</strong> (shares or dollars), and the <strong>time in force</strong>.</p>' +
        '<h2>Order types</h2>' +
        '<ul><li><strong>Market order:</strong> fills right away at the best available price. The final price can differ from the last quote, especially in fast markets.</li>' +
        '<li><strong>Limit order:</strong> fills only at your price or better. It controls price but may not fill.</li>' +
        '<li><strong>Stop order:</strong> turns into a market order once a trigger price is reached.</li>' +
        '<li><strong>Stop-limit order:</strong> turns into a limit order at the trigger, so it may not fill in a fast drop.</li></ul>' +
        '<h2>Time in force</h2>' +
        '<p>A <strong>day</strong> order expires at the 4:00 p.m. ET close if unfilled. A <strong>good-til-canceled (GTC)</strong> order stays open until it fills or you cancel it, up to a broker-set limit, often 60 to 180 days.</p>' +
        '<h2>After the trade</h2>' +
        '<p>U.S. stock and ETF trades settle one business day after the trade date (T+1). Your broker sends a trade confirmation and, for any month with activity, a statement.</p>',
      takeaways: ["Market orders prioritize speed; limit orders prioritize price.", "Day orders expire at the close; GTC orders stay open longer.", "U.S. stock trades settle T+1."],
      quiz: [
        { q: "Which order guarantees you won't pay more than a set price?", a: ["Market order", "Limit order", "Stop order"], c: 1 },
        { q: "When does a U.S. stock trade settle?", a: ["Same day (T+0)", "One business day later (T+1)", "Three business days later (T+3)"], c: 1 }
      ]
    },
    {
      id: "asset-types", title: "Stocks, bonds, ETFs and mutual funds", mins: 11, level: "Beginner",
      summary: "What you actually own with each investment type and how they differ in risk, cost, and trading.",
      body:
        '<h2>Stocks</h2><p>A share of stock is partial ownership of a company. Shareholders may receive dividends and benefit if the company grows, but prices can fall sharply and a company can fail.</p>' +
        '<h2>Bonds</h2><p>A bond is a loan to a government or company that pays interest and returns the principal at maturity. Bond prices move opposite to interest rates: when rates rise, existing bond prices usually fall.</p>' +
        '<h2>Mutual funds</h2><p>A mutual fund pools money from many investors to buy a portfolio. You buy and sell at the net asset value (NAV), calculated once a day after the market closes.</p>' +
        '<h2>Exchange-traded funds (ETFs)</h2><p>ETFs also hold a portfolio but trade on an exchange throughout the day like a stock. Many track an index, such as the S&amp;P 500.</p>' +
        '<div class="table-wrap"><table><thead><tr><th></th><th>Stock</th><th>Bond</th><th>Mutual fund</th><th>ETF</th></tr></thead><tbody>' +
        '<tr><td>You own</td><td>Part of one company</td><td>A loan</td><td>Shares of a pooled portfolio</td><td>Shares of a pooled portfolio</td></tr>' +
        '<tr><td>Trades</td><td>All day</td><td>Over the counter</td><td>Once a day at NAV</td><td>All day</td></tr>' +
        '<tr><td>Built-in diversification</td><td>No</td><td>No</td><td>Yes</td><td>Yes</td></tr>' +
        '</tbody></table></div>',
      takeaways: ["Stocks are ownership; bonds are loans.", "Bond prices generally fall when interest rates rise.", "Mutual funds price once a day; ETFs trade all day."],
      quiz: [
        { q: "If interest rates rise, existing bond prices usually…", a: ["Rise", "Fall", "Stay the same"], c: 1 },
        { q: "Which trades throughout the day on an exchange?", a: ["Mutual fund", "ETF", "Both"], c: 1 }
      ]
    },
    {
      id: "reading-quote", title: "How to read a stock quote", mins: 7, level: "Beginner",
      summary: "Bid, ask, spread, volume, market cap and P/E ratio, explained with a worked example.",
      body:
        '<h2>A sample quote</h2>' +
        '<div class="ticket" aria-label="Sample stock quote"><div><span>Symbol</span><strong>XMPL (example)</strong></div><div><span>Last</span><strong>$48.20</strong></div><div><span>Bid × size</span><strong>$48.18 × 300</strong></div><div><span>Ask × size</span><strong>$48.22 × 500</strong></div><div><span>Volume</span><strong>2,914,400</strong></div><div><span>Market cap</span><strong>$12.1B</strong></div><div><span>P/E (TTM)</span><strong>18.4</strong></div></div>' +
        '<p class="meta">Fictional company used for teaching.</p>' +
        '<h2>Bid, ask and spread</h2><p>The <strong>bid</strong> is the highest price a buyer is offering; the <strong>ask</strong> is the lowest price a seller will accept. The gap is the <strong>spread</strong>, here $0.04. A market buy order usually fills near the ask; a market sell near the bid.</p>' +
        '<h2>Volume</h2><p>Shares traded today. Higher volume usually means tighter spreads and easier trading.</p>' +
        '<h2>Market capitalization</h2><p>Share price times shares outstanding. Large-cap generally means over $10 billion, mid-cap $2 to $10 billion, small-cap under $2 billion.</p>' +
        '<h2>P/E ratio</h2><p>Price divided by the last twelve months of earnings per share. A P/E of 18.4 means investors pay $18.40 for each $1 of annual earnings. It is a starting point for comparison, not a verdict on value.</p>',
      takeaways: ["Buy near the ask, sell near the bid; the spread is a hidden cost.", "Market cap = price × shares outstanding.", "P/E compares price with earnings; it is not a buy or sell signal."],
      quiz: [
        { q: "In the sample quote, what is the spread?", a: ["$0.02", "$0.04", "$0.40"], c: 1 },
        { q: "A company worth $12.1 billion is usually called…", a: ["Small-cap", "Mid-cap", "Large-cap"], c: 2 }
      ]
    },
    {
      id: "fees", title: "Understanding investing costs", mins: 8, level: "Beginner",
      summary: "Expense ratios, commissions, spreads and account fees, and why small percentages add up.",
      body:
        '<h2>Types of costs</h2><ul>' +
        '<li><strong>Expense ratio:</strong> a fund\'s yearly operating cost as a percentage of your investment, taken out of the fund\'s returns.</li>' +
        '<li><strong>Commission:</strong> a fee per trade. Most large U.S. brokers now charge $0 for online stock and ETF trades.</li>' +
        '<li><strong>Bid-ask spread:</strong> the gap between buying and selling prices.</li>' +
        '<li><strong>Account fees:</strong> transfer-out, paper statement, wire, or inactivity fees, depending on the broker.</li>' +
        '<li><strong>Sales loads:</strong> some mutual funds charge a percentage when you buy (front-end) or sell (back-end).</li></ul>' +
        '<h2>Why small percentages matter</h2>' +
        '<div class="table-wrap"><table><thead><tr><th>Expense ratio</th><th>Yearly cost on $10,000</th><th>Growth lost over 30 years*</th></tr></thead><tbody>' +
        '<tr><td>0.03%</td><td>$3</td><td>≈ $490</td></tr><tr><td>0.50%</td><td>$50</td><td>≈ $7,600</td></tr><tr><td>1.00%</td><td>$100</td><td>≈ $14,200</td></tr>' +
        '</tbody></table></div>' +
        '<p class="meta">*Hypothetical: $10,000 invested once, 6% yearly growth before fees, compared with the same investment with no fee. Illustration only, not a projection.</p>' +
        '<h2>Where to find costs</h2><p>A fund\'s expense ratio and loads are in its prospectus and fact sheet. A broker\'s fees are in its published fee schedule.</p>',
      takeaways: ["Expense ratios are charged every year, whether the fund gains or loses.", "A 1% fee can cost far more than it sounds over decades.", "Check the fund prospectus and the broker's fee schedule."],
      quiz: [
        { q: "What does a 0.50% expense ratio cost per year on $10,000?", a: ["$5", "$50", "$500"], c: 1 },
        { q: "Where is a fund's expense ratio disclosed?", a: ["Its prospectus", "Your tax return", "The stock quote"], c: 0 }
      ]
    },
    {
      id: "diversification", title: "Risk, diversification and time horizon", mins: 9, level: "Intermediate",
      summary: "Why spreading money across investments reduces risk, and how your timeline shapes your choices.",
      body:
        '<h2>Types of risk</h2><ul><li><strong>Market risk:</strong> the whole market falls.</li><li><strong>Company risk:</strong> one company does badly.</li><li><strong>Interest-rate risk:</strong> rising rates push bond prices down.</li><li><strong>Inflation risk:</strong> returns fail to keep up with rising prices.</li></ul>' +
        '<h2>Diversification</h2><p>Holding many different investments reduces the damage any single one can do. A broad index fund may hold hundreds or thousands of companies. Diversification lowers company risk but cannot remove market risk.</p>' +
        '<h2>Asset allocation</h2><p>Allocation is the mix of stocks, bonds, and cash. Stocks have historically grown more over long periods but with larger swings; bonds and cash are steadier with lower expected growth.</p>' +
        '<h2>Time horizon</h2><p>Money needed within a few years is more exposed to a badly timed drop. Money for goals decades away has more time to recover from downturns. Many people shift toward steadier assets as a goal approaches.</p>' +
        '<h2>Rebalancing</h2><p>Over time, gains in one asset shift your mix. Rebalancing means trading back to your target allocation, often once a year.</p>',
      takeaways: ["Diversification reduces company risk, not market risk.", "Your time horizon should shape how much short-term volatility you can accept.", "Rebalancing keeps your mix on target."],
      quiz: [
        { q: "Which risk can diversification NOT remove?", a: ["Company risk", "Market risk", "Neither can be reduced"], c: 1 },
        { q: "What is rebalancing?", a: ["Selling everything in a downturn", "Trading back to a target mix", "Switching brokers"], c: 1 }
      ]
    },
    {
      id: "retirement", title: "Retirement accounts: IRAs and 401(k)s", mins: 10, level: "Intermediate",
      summary: "How workplace and individual retirement accounts work, employer matches, and 2026 contribution limits.",
      body:
        '<h2>Workplace plans</h2><p>A 401(k) (or 403(b) for nonprofits) is offered through an employer. Contributions come straight from your paycheck, either pre-tax (traditional) or after-tax (Roth), if the plan offers both.</p>' +
        '<h2>Employer match</h2><p>Many employers match part of your contribution, such as 50% of the first 6% of salary. Contributing at least enough to get the full match is commonly described as the first step in retirement saving, because the match is part of your pay.</p>' +
        '<h2>2026 contribution limits</h2>' +
        '<div class="table-wrap"><table><thead><tr><th>Account</th><th>Under 50</th><th>Catch-up (50+)</th></tr></thead><tbody>' +
        '<tr><td>401(k), 403(b), most 457 plans</td><td>$24,500</td><td>+$8,000</td></tr>' +
        '<tr><td>Traditional and Roth IRA (combined)</td><td>$7,500</td><td>+$1,100</td></tr>' +
        '</tbody></table></div><p class="meta">Source: IRS 2026 limits. Workers aged 60 to 63 may have a higher 401(k) catch-up. Confirm at irs.gov.</p>' +
        '<h2>Vesting</h2><p>Your own contributions are always yours. Employer contributions may "vest" over several years, meaning you keep them only after a set period of service.</p>' +
        '<h2>Rollovers</h2><p>When you leave a job you can usually leave the 401(k), move it to a new employer\'s plan, or roll it into an IRA. A direct rollover avoids tax withholding.</p>',
      takeaways: ["A 401(k) and an IRA have separate contribution limits.", "An employer match is part of your compensation.", "Employer money may need to vest before it is fully yours."],
      quiz: [
        { q: "What is the 2026 401(k) employee limit for someone under 50?", a: ["$7,500", "$24,500", "$70,000"], c: 1 },
        { q: "Which money is always 100% yours in a 401(k)?", a: ["Employer match", "Your own contributions", "Neither"], c: 1 }
      ]
    },
    {
      id: "taxes", title: "Investment taxes basics", mins: 8, level: "Intermediate",
      summary: "Capital gains, dividends, the wash-sale rule, and the tax forms your broker sends each year.",
      body:
        '<h2>Capital gains</h2><p>When you sell an investment for more than you paid, the profit is a capital gain. In a taxable account, gains on investments held <strong>one year or less</strong> are short-term and taxed as ordinary income. Gains on investments held <strong>more than one year</strong> are long-term and taxed at lower rates of 0%, 15%, or 20% depending on income.</p>' +
        '<h2>Dividends</h2><p>Qualified dividends are taxed at long-term capital gains rates; non-qualified (ordinary) dividends are taxed as income.</p>' +
        '<h2>Capital losses</h2><p>Losses offset gains. If losses exceed gains, up to $3,000 a year can offset ordinary income, with the rest carried forward.</p>' +
        '<h2>The wash-sale rule</h2><p>If you sell at a loss and buy the same or a substantially identical investment within 30 days before or after the sale, the loss is disallowed for now and added to the cost basis of the new shares.</p>' +
        '<h2>Forms to expect</h2><p>Brokers send Form 1099-B (sales), 1099-DIV (dividends), and 1099-INT (interest), usually by mid-February. Retirement accounts generally do not generate these forms unless you take a distribution.</p>',
      takeaways: ["Holding more than one year usually means a lower tax rate on gains.", "Up to $3,000 of net losses can offset income each year.", "Rebuying within 30 days can trigger the wash-sale rule."],
      quiz: [
        { q: "How long must you hold for a gain to count as long-term?", a: ["Six months", "Exactly one year", "More than one year"], c: 2 },
        { q: "The wash-sale window covers how many days on each side of the sale?", a: ["7", "30", "90"], c: 1 }
      ]
    }
  ];

  var GLOSSARY = [
    ["ACATS", "Automated Customer Account Transfer Service: the system U.S. brokers use to move accounts between firms."],
    ["Asset allocation", "How a portfolio is divided among stocks, bonds, cash, and other assets."],
    ["Ask", "The lowest price a seller is willing to accept for a security."],
    ["Bear market", "A decline of 20% or more from a recent high in a broad market index."],
    ["Bid", "The highest price a buyer is willing to pay for a security."],
    ["Bond", "A loan to a government or company that pays interest and returns principal at maturity."],
    ["Brokerage account", "An account at a broker-dealer used to buy, sell, and hold investments."],
    ["Bull market", "A sustained rise in a broad market index, often 20% or more from a low."],
    ["Capital gain", "Profit from selling an investment for more than its cost basis."],
    ["Cost basis", "What you paid for an investment, including certain costs, used to calculate gains and losses."],
    ["Diversification", "Spreading money across many investments to reduce the impact of any one."],
    ["Dividend", "A payment a company makes to shareholders, usually from profits."],
    ["Dollar-cost averaging", "Investing a fixed amount on a regular schedule regardless of price."],
    ["ETF", "Exchange-traded fund: a pooled portfolio that trades on an exchange like a stock."],
    ["Expense ratio", "A fund's annual operating cost as a percentage of assets."],
    ["FINRA", "Financial Industry Regulatory Authority: the self-regulatory organization that oversees U.S. broker-dealers. BrokerCheck is its free lookup tool."],
    ["Fractional share", "Less than one full share, bought by dollar amount."],
    ["Index fund", "A fund that tracks a market index, such as the S&P 500, rather than picking investments."],
    ["IRA", "Individual retirement account with tax advantages; traditional or Roth."],
    ["Limit order", "An order to buy or sell only at a set price or better."],
    ["Liquidity", "How quickly an asset can be sold without a big price change."],
    ["Margin", "Borrowing from a broker to buy securities, which magnifies both gains and losses."],
    ["Market capitalization", "Share price multiplied by shares outstanding."],
    ["Market order", "An order to buy or sell immediately at the best available price."],
    ["Mutual fund", "A pooled portfolio bought and sold once a day at its net asset value."],
    ["NAV", "Net asset value: a fund's assets minus liabilities, divided by shares outstanding."],
    ["P/E ratio", "Share price divided by earnings per share over the last twelve months."],
    ["Portfolio", "All the investments a person holds."],
    ["Rebalancing", "Buying and selling to return a portfolio to its target allocation."],
    ["Roth IRA", "An IRA funded with after-tax money; qualified withdrawals are tax-free."],
    ["SEC", "U.S. Securities and Exchange Commission: the federal regulator of securities markets."],
    ["Settlement", "When a trade is finalized and cash and securities change hands; T+1 for U.S. stocks."],
    ["SIPC", "Securities Investor Protection Corporation: protects customers up to $500,000 if a member broker fails. Does not cover market losses."],
    ["Spread", "The difference between the bid and ask prices."],
    ["Stock", "A share of ownership in a company."],
    ["Stop order", "An order that becomes a market order once a trigger price is reached."],
    ["Time in force", "How long an order stays active, such as day or good-til-canceled."],
    ["Vesting", "The schedule by which employer retirement contributions become fully yours."],
    ["Volatility", "How much and how quickly an investment's price moves up and down."],
    ["Wash sale", "Selling at a loss and rebuying a substantially identical security within 30 days, which defers the loss."]
  ];

  var BROKERS = [
    { id: "robinhood", name: "Robinhood", mono: "RH", cat: "App-first",
      blurb: "Mobile-first app with commission-free stock, ETF, and options trades.",
      suits: "Often chosen by new investors who want a simple phone app and fractional shares.",
      facts: [["Account minimum", "$0"], ["Online stock & ETF commissions", "$0"], ["Fractional shares", "Yes"], ["IRAs", "Traditional and Roth"]],
      contact: "Contact options are listed inside the Robinhood app under Help." },
    { id: "schwab", name: "Charles Schwab", mono: "CS", cat: "Full-service",
      blurb: "Large full-service broker with branches, research, and the thinkorswim platform.",
      suits: "Often chosen by investors who want branch access and in-depth research.",
      facts: [["Account minimum", "$0"], ["Online stock & ETF commissions", "$0"], ["Fractional shares", "S&P 500 stocks"], ["Branches", "Yes, nationwide"]],
      contact: "Contact options are listed on Schwab's official website and on your account statements." },
    { id: "fidelity", name: "Fidelity", mono: "FI", cat: "Full-service",
      blurb: "Broad lineup of accounts, zero-expense-ratio index funds, and retirement planning tools.",
      suits: "Often chosen by long-term and retirement savers who want low costs and wide choice.",
      facts: [["Account minimum", "$0"], ["Online stock & ETF commissions", "$0"], ["Fractional shares", "Yes"], ["Branches", "Yes, investor centers"]],
      contact: "Contact options are listed on Fidelity's official website and on your account statements." },
    { id: "etrade", name: "E*TRADE", mono: "ET", cat: "Active trading",
      blurb: "Morgan Stanley's online broker with platforms for both casual and active traders.",
      suits: "Often chosen by investors who want a capable trading app with options tools.",
      facts: [["Account minimum", "$0"], ["Online stock & ETF commissions", "$0"], ["Platforms", "Web, mobile, Power E*TRADE"], ["IRAs", "Yes"]],
      contact: "Contact options are listed on E*TRADE's official website and in its app." },
    { id: "vanguard", name: "Vanguard", mono: "VG", cat: "Long-term",
      blurb: "Investor-owned firm known for low-cost index mutual funds and ETFs.",
      suits: "Often chosen by buy-and-hold investors focused on index funds.",
      facts: [["Account minimum", "$0 (some funds have minimums)"], ["Vanguard ETF commissions", "$0"], ["Fractional shares", "Vanguard ETFs"], ["Focus", "Index investing"]],
      contact: "Contact options are listed on Vanguard's official website after signing in." },
    { id: "ibkr", name: "Interactive Brokers", mono: "IB", cat: "Active trading",
      blurb: "Global broker with low margin rates and access to markets in many countries.",
      suits: "Often chosen by experienced traders or investors who need international markets.",
      facts: [["Account minimum", "$0"], ["Plans", "IBKR Lite and Pro"], ["Fractional shares", "Yes"], ["Markets", "150+ worldwide"]],
      contact: "Contact options are listed on Interactive Brokers' official website." },
    { id: "webull", name: "Webull", mono: "WB", cat: "App-first",
      blurb: "App with detailed charts, extended-hours trading, and a paper-trading simulator.",
      suits: "Often chosen by hands-on beginners who want charts and a practice account.",
      facts: [["Account minimum", "$0"], ["Online stock & ETF commissions", "$0"], ["Paper trading", "Yes"], ["IRAs", "Traditional, Roth, rollover"]],
      contact: "Contact options are listed inside the Webull app's help center." }
  ];

  var GUIDES = [
    { id: "roth-contribution", broker: "Robinhood", mins: 6, title: "How a Roth IRA contribution works in a broker app",
      summary: "What the contribution year means, why deposits and investments are separate steps, and the April deadline.",
      steps: ["Retirement accounts are usually opened from a separate Retirement or Accounts section of the app.", "When depositing, the app asks which tax year the contribution counts toward. Between January 1 and the April tax deadline, you can choose either year.", "A deposit lands as cash. It is not invested until you place a buy order inside the IRA itself.", "Contributions above the yearly limit can incur a 6% excise tax each year until corrected."] },
    { id: "limit-order-ticket", broker: "Charles Schwab", mins: 5, title: "Reading a limit order ticket field by field",
      summary: "What each field on a typical web trade ticket means, so an order fills the way you expect.",
      steps: ["Symbol: confirm the exact ticker and company name before continuing.", "Action: Buy, Sell, or for options Buy to Open, Sell to Close.", "Order type: Limit means you set the maximum you will pay (or minimum you will accept).", "Timing: Day expires at the close; GTC stays open longer.", "The review screen shows an estimated cost. Read it before submitting."] },
    { id: "ach-transfers", broker: "Fidelity", mins: 4, title: "How ACH transfers into a brokerage account work",
      summary: "Linking a bank, why deposits show as pending, and when money is available to invest.",
      steps: ["A bank is linked by signing in through a verification service or by confirming two small test deposits.", "ACH transfers usually take 1 to 3 business days to complete.", "Some brokers let you trade part of a pending deposit right away, but may limit withdrawals until it clears.", "The account's activity or history page shows each transfer's status."] },
    { id: "acats-explained", broker: "E*TRADE", mins: 7, title: "How account transfers between brokers work",
      summary: "What ACATS is, what needs to match between accounts, and why some holdings can't move.",
      steps: ["The transfer is started by the receiving broker, not the one you are leaving.", "Account owner names and account types must match on both sides.", "Proprietary mutual funds and some crypto holdings may not transfer and might need to be sold first.", "Most transfers finish in about 5 to 7 business days. The old broker may charge a transfer-out fee."] },
    { id: "automatic-investing", broker: "Vanguard", mins: 5, title: "How automatic investing works",
      summary: "Recurring purchases, dollar-cost averaging, and what to check when you set a schedule.",
      steps: ["Automatic investing buys a fixed dollar amount of a chosen fund on a set schedule.", "Buying the same amount regularly is called dollar-cost averaging: you buy more shares when prices are lower and fewer when higher.", "Check that the linked bank has enough money on the purchase date to avoid returned-payment fees.", "Schedules can be paused or changed at any time."] },
    { id: "paper-trading", broker: "Webull", mins: 4, title: "What paper trading is and how to use it",
      summary: "Practice orders with simulated money, and the limits of what a simulator can teach.",
      steps: ["Paper trading uses a simulated balance, so no real money is at risk.", "It is useful for learning order types and how a platform works.", "Simulated fills can be more favorable than real ones, especially for large or illiquid orders.", "It cannot reproduce the emotions of real gains and losses, which shape real decisions."] }
  ];

  return { LESSONS: LESSONS, GLOSSARY: GLOSSARY, BROKERS: BROKERS, GUIDES: GUIDES };
})();
