/* Tutored Spot content: lessons, glossary, broker overviews, guides.
   Voice: a patient friend who happens to know this stuff. Plain words, short sentences,
   real-life examples. Examples with names or numbers are hypothetical. */
window.TS_CONTENT = (function () {
  "use strict";

  function note(kind, label, html) {
    return '<div class="note note-' + kind + '"><strong>' + label + '</strong><p>' + html + '</p></div>';
  }

  var LESSONS = [
    {
      id: "first-account", title: "Opening your first brokerage account", mins: 10, level: "Beginner",
      summary: "Pick the right kind of account, know what you'll be asked, and get money in without surprises.",
      body:
        '<p>Opening a brokerage account feels like a big step, but it takes about as long as signing up for a streaming service. The part worth slowing down for is choosing the right <em>type</em> of account, because that decides how your money gets taxed later.</p>' +
        '<h2>So what is a brokerage account?</h2>' +
        '<p>Think of it as a bank account for investments. Instead of just holding cash, it can hold stocks, funds, and bonds. The company that runs it, the broker, places your trades and keeps your investments safe. U.S. brokers are overseen by the SEC and FINRA.</p>' +
        '<h2>Choosing an account type</h2>' +
        '<p>Here\'s the key idea: the account type is the <em>container</em>, not what\'s inside it. You can buy the same fund in any of these. What changes is when, and whether, you pay tax.</p>' +
        '<div class="table-wrap"><table><thead><tr><th>Account</th><th>How tax works</th><th>2026 limit</th><th>Taking money out</th></tr></thead><tbody>' +
        '<tr><td>Individual (taxable)</td><td>You pay tax on dividends and on profits when you sell</td><td>No limit</td><td>Any time</td></tr>' +
        '<tr><td>Roth IRA</td><td>Pay tax now, then qualified withdrawals in retirement are tax-free</td><td>$7,500 ($8,600 if 50+)</td><td>Earnings are locked until 59½, with exceptions</td></tr>' +
        '<tr><td>Traditional IRA</td><td>May lower your tax bill now; you pay tax when you withdraw</td><td>$7,500 ($8,600 if 50+)</td><td>Usually a 10% penalty before 59½</td></tr>' +
        '</tbody></table></div>' +
        '<p class="meta">IRS limits for 2026. Roth contributions and IRA deductions also have income limits.</p>' +
        note('example', 'Say you\'re 25', 'You have $3,000 you won\'t touch until retirement. Putting it in a Roth IRA means any growth over the next 40 years can come out tax-free. Money you might need for a car next year is better off in a regular taxable account, where you can take it out any time.') +
        '<h2>What they\'ll ask you, and why</h2>' +
        '<p>Expect questions about your name, address, date of birth, Social Security number, job, and investing experience. It can feel nosy, but federal "know your customer" rules require it. It\'s how brokers prevent fraud and money laundering.</p>' +
        note('tip', 'Stay safe', 'Only type this information into the broker\'s own app or website. Get there by typing the address yourself or downloading the official app, not by tapping a link in a text or ad.') +
        '<h2>Getting money in</h2>' +
        '<ul><li><strong>Bank transfer (ACH):</strong> free at most brokers. Takes 1 to 3 business days.</li>' +
        '<li><strong>Wire transfer:</strong> often arrives the same day, but your bank may charge a fee.</li>' +
        '<li><strong>Transfer from another broker (ACATS):</strong> moves investments you already own, usually in 5 to 7 business days.</li></ul>' +
        note('mistake', 'Common mistake', 'Depositing money into an IRA and forgetting to invest it. Cash sitting in the account doesn\'t grow much. Depositing and buying are two separate steps.'),
      takeaways: ["The account type is the container. It changes your taxes, not what you can buy.", "For 2026, Roth and traditional IRAs share one $7,500 limit if you're under 50.", "Only enter personal details inside the broker's official app or site."],
      quiz: [
        { q: "Which account lets you take qualified withdrawals out tax-free in retirement?", a: ["Individual taxable", "Roth IRA", "Traditional IRA"], c: 1 },
        { q: "You're moving investments from one broker to another. Roughly how long should you expect?", a: ["Same day", "1 to 3 business days", "5 to 7 business days"], c: 2 }
      ]
    },
    {
      id: "first-trade", title: "Placing your first trade", mins: 9, level: "Beginner",
      summary: "What every box on an order screen means, and how to make sure you pay the price you expect.",
      body:
        '<p>The first time you see an order screen, it can look like a cockpit. The good news: there are only five things to decide, and once you know them, every broker\'s screen makes sense.</p>' +
        '<h2>The five parts of an order</h2>' +
        '<ul><li><strong>Symbol:</strong> the short code for what you\'re buying, like VTI. Double-check it. Similar codes can belong to very different companies.</li>' +
        '<li><strong>Action:</strong> buy or sell.</li>' +
        '<li><strong>Order type:</strong> how you want the price handled (more on this below).</li>' +
        '<li><strong>Quantity:</strong> a number of shares, or at many brokers a dollar amount.</li>' +
        '<li><strong>Time in force:</strong> how long the order should wait to be filled.</li></ul>' +
        '<h2>Market or limit: speed versus price</h2>' +
        '<p>This is the choice that matters most.</p>' +
        '<ul><li><strong>Market order:</strong> "Buy it now at whatever the going price is." It almost always fills right away, but in a fast-moving market the price can shift between when you tap and when it fills.</li>' +
        '<li><strong>Limit order:</strong> "Buy it only if the price is $X or lower." You control the price, but if it never gets there, nothing happens.</li>' +
        '<li><strong>Stop order:</strong> sits quietly until the price hits a level you choose, then turns into a market order. Often used to limit losses.</li>' +
        '<li><strong>Stop-limit order:</strong> like a stop, but turns into a limit order, so it might not fill if prices drop quickly.</li></ul>' +
        note('example', 'Example', 'A fund is trading around $281.50. You place a limit order to buy 2 shares at $281.40. If the price dips to $281.40 or lower during the day, your order fills and you pay at most $562.80. If it doesn\'t dip, the order expires at the close and you\'ve spent nothing.') +
        '<h2>How long your order waits</h2>' +
        '<p>A <strong>day</strong> order is cancelled automatically at the 4:00 p.m. Eastern close if it hasn\'t filled. A <strong>good-til-canceled (GTC)</strong> order keeps waiting until it fills or you cancel it, up to a limit your broker sets, often 60 to 180 days.</p>' +
        note('mistake', 'Common mistake', 'Forgetting about an old GTC order. Weeks later it fills when you no longer want it. Check your open orders every so often.') +
        '<h2>After you hit buy</h2>' +
        '<p>U.S. stock and ETF trades "settle", meaning the money and shares officially change hands, one business day later. That\'s called T+1. You\'ll get a confirmation right away and a statement for any month you trade.</p>',
      takeaways: ["Market orders put speed first. Limit orders put price first.", "Day orders expire at the close. GTC orders keep waiting.", "U.S. stock trades settle one business day later (T+1)."],
      quiz: [
        { q: "You don't want to pay more than $50 a share, no matter what. Which order type fits?", a: ["Market order", "Limit order", "Stop order"], c: 1 },
        { q: "When does a U.S. stock trade settle?", a: ["The same day (T+0)", "One business day later (T+1)", "Three business days later (T+3)"], c: 1 }
      ]
    },
    {
      id: "asset-types", title: "Stocks, bonds, ETFs and mutual funds", mins: 11, level: "Beginner",
      summary: "What you actually own with each one, in plain English, and how they behave differently.",
      body:
        '<p>Most investing comes down to a handful of building blocks. Once you know what each one <em>is</em>, the jargon stops being scary.</p>' +
        '<h2>Stocks: owning a slice of a company</h2>' +
        '<p>Buy a share and you own a tiny piece of that company. If the company grows and earns more, your slice can become worth more, and some companies share profits as dividends. But if the company struggles, the price can fall a long way, and companies can fail.</p>' +
        '<h2>Bonds: lending your money</h2>' +
        '<p>A bond is an IOU. You lend money to a government or company, it pays you interest, and it gives your money back on a set date. Bonds are usually steadier than stocks, with one quirk worth remembering: when interest rates go up, existing bonds lose value, because new bonds pay more.</p>' +
        note('example', 'Why rates matter', 'You own a bond paying 3%. Then rates rise and new bonds pay 5%. Nobody wants your 3% bond at full price anymore, so its price drops until it\'s a fair deal again.') +
        '<h2>Mutual funds: a basket, priced once a day</h2>' +
        '<p>A mutual fund pools money from lots of people and buys many investments at once. You get instant variety. The catch: you buy and sell at one price, called the NAV, worked out after the market closes each day.</p>' +
        '<h2>ETFs: a basket that trades like a stock</h2>' +
        '<p>ETFs are also baskets, but they trade throughout the day like a single stock. Many simply copy an index, such as the S&amp;P 500, which makes them a popular, low-cost way to own a big chunk of the market.</p>' +
        '<div class="table-wrap"><table><thead><tr><th></th><th>Stock</th><th>Bond</th><th>Mutual fund</th><th>ETF</th></tr></thead><tbody>' +
        '<tr><td>What you own</td><td>Part of one company</td><td>A loan</td><td>Part of a basket</td><td>Part of a basket</td></tr>' +
        '<tr><td>When it trades</td><td>All day</td><td>Through dealers</td><td>Once a day</td><td>All day</td></tr>' +
        '<tr><td>Built-in variety</td><td>No</td><td>No</td><td>Yes</td><td>Yes</td></tr>' +
        '</tbody></table></div>',
      takeaways: ["Stocks mean ownership. Bonds mean lending.", "When interest rates rise, existing bond prices usually fall.", "Mutual funds price once a day. ETFs trade all day long."],
      quiz: [
        { q: "Interest rates go up. What usually happens to the price of bonds you already own?", a: ["It rises", "It falls", "It stays the same"], c: 1 },
        { q: "Which one can you buy at 11 a.m. at that moment's price?", a: ["A mutual fund", "An ETF", "Both"], c: 1 }
      ]
    },
    {
      id: "reading-quote", title: "How to read a stock quote", mins: 7, level: "Beginner",
      summary: "Bid, ask, spread, volume, market cap and P/E, explained one line at a time.",
      body:
        '<p>A stock quote packs a lot into a small box. Let\'s go through a made-up one line by line, so the next real one you see reads like a sentence.</p>' +
        '<h2>Our example quote</h2>' +
        '<div class="ticket" aria-label="Sample stock quote"><div><span>Symbol</span><strong>XMPL (made up)</strong></div><div><span>Last</span><strong>$48.20</strong></div><div><span>Bid × size</span><strong>$48.18 × 300</strong></div><div><span>Ask × size</span><strong>$48.22 × 500</strong></div><div><span>Volume</span><strong>2,914,400</strong></div><div><span>Market cap</span><strong>$12.1B</strong></div><div><span>P/E (TTM)</span><strong>18.4</strong></div></div>' +
        '<h2>Bid, ask and spread</h2>' +
        '<p>The <strong>bid</strong> ($48.18) is the most anyone is offering to pay right now. The <strong>ask</strong> ($48.22) is the least anyone is willing to sell for. The gap, here 4 cents, is the <strong>spread</strong>.</p>' +
        '<p>If you place a market order to buy, you\'ll usually pay close to the ask. Sell, and you\'ll get close to the bid. So the spread is a small, hidden cost every time you trade.</p>' +
        note('tip', 'Rule of thumb', 'Popular stocks and big ETFs usually have spreads of a penny or two. A wide spread is a sign that trading that investment can cost more than it looks.') +
        '<h2>Volume</h2>' +
        '<p>How many shares have changed hands today. Lots of volume usually means it\'s easy to buy and sell at a fair price.</p>' +
        '<h2>Market cap</h2>' +
        '<p>The company\'s total value on the stock market: share price times the number of shares. Roughly, over $10 billion is "large-cap", $2 to $10 billion is "mid-cap", and under $2 billion is "small-cap". XMPL, at $12.1 billion, is large-cap.</p>' +
        '<h2>P/E ratio</h2>' +
        '<p>Price divided by the last year\'s earnings per share. A P/E of 18.4 means investors are paying $18.40 for every $1 the company earned. It\'s useful for comparing similar companies, but on its own it doesn\'t tell you whether a stock is a bargain.</p>',
      takeaways: ["You buy near the ask and sell near the bid. The spread is a quiet cost.", "Market cap = share price × number of shares.", "P/E compares price with earnings. It's a starting point, not a verdict."],
      quiz: [
        { q: "In the example quote, what is the spread?", a: ["$0.02", "$0.04", "$0.40"], c: 1 },
        { q: "A company worth $12.1 billion is usually called…", a: ["Small-cap", "Mid-cap", "Large-cap"], c: 2 }
      ]
    },
    {
      id: "fees", title: "Understanding investing costs", mins: 8, level: "Beginner",
      summary: "The fees that come out of your returns, where to find them, and why tiny percentages add up.",
      body:
        '<p>Fees are the one part of investing you can actually control. They look tiny, often less than 1%, but they\'re taken every single year, and over decades that adds up to real money.</p>' +
        '<h2>The costs to look for</h2><ul>' +
        '<li><strong>Expense ratio:</strong> what a fund charges each year to run, as a percentage of what you have in it. You never see a bill; it\'s quietly taken out of the fund\'s returns.</li>' +
        '<li><strong>Commission:</strong> a fee per trade. Most big U.S. brokers now charge $0 for online stock and ETF trades.</li>' +
        '<li><strong>Spread:</strong> the small gap between the buying and selling price (see lesson 4).</li>' +
        '<li><strong>Account fees:</strong> things like moving your account elsewhere, paper statements, or wires.</li>' +
        '<li><strong>Sales loads:</strong> some mutual funds take a cut when you buy or sell.</li></ul>' +
        '<h2>How small fees grow</h2>' +
        '<p>Here\'s $10,000 invested once and left alone for 30 years, growing at a steady 6% a year before fees:</p>' +
        '<div class="table-wrap"><table><thead><tr><th>Yearly fee</th><th>Cost in year one</th><th>Growth lost over 30 years*</th></tr></thead><tbody>' +
        '<tr><td>0.03%</td><td>$3</td><td>≈ $490</td></tr><tr><td>0.50%</td><td>$50</td><td>≈ $7,600</td></tr><tr><td>1.00%</td><td>$100</td><td>≈ $14,200</td></tr>' +
        '</tbody></table></div>' +
        '<p class="meta">*Hypothetical, compared with the same investment with no fee. Real returns aren\'t steady. This is an illustration, not a forecast.</p>' +
        note('example', 'Put another way', 'A 1% fee doesn\'t sound like much. But in this example it costs more than the $10,000 you started with.') +
        '<h2>Where to find the fees</h2>' +
        '<p>Every fund lists its expense ratio and any sales loads in its prospectus and fact sheet. Search the fund\'s name plus "expense ratio". Brokers publish their fees in a fee schedule on their website.</p>',
      takeaways: ["Fund fees are charged every year, whether the fund goes up or down.", "Over decades, a 1% fee can cost far more than it sounds.", "Check the fund's prospectus and the broker's fee schedule before you buy."],
      quiz: [
        { q: "How much does a 0.50% expense ratio cost in a year on $10,000?", a: ["$5", "$50", "$500"], c: 1 },
        { q: "Where can you find a fund's expense ratio?", a: ["In its prospectus", "On your tax return", "In the stock quote"], c: 0 }
      ]
    },
    {
      id: "diversification", title: "Risk, diversification and time horizon", mins: 9, level: "Intermediate",
      summary: "Why spreading your money out matters, and how your timeline should shape your choices.",
      body:
        '<p>Every investment carries some risk. The goal isn\'t to avoid risk altogether. It\'s to take the kind you understand, in amounts you can live with.</p>' +
        '<h2>The main kinds of risk</h2><ul>' +
        '<li><strong>Market risk:</strong> the whole market drops, and almost everything drops with it.</li>' +
        '<li><strong>Company risk:</strong> one company has a bad year, or a bad decade.</li>' +
        '<li><strong>Interest-rate risk:</strong> rising rates push bond prices down.</li>' +
        '<li><strong>Inflation risk:</strong> your money grows more slowly than prices rise, so it buys less over time.</li></ul>' +
        '<h2>Don\'t put all your eggs in one basket</h2>' +
        '<p>Diversification just means owning lots of different things. If one company stumbles, it\'s a small part of what you own. A broad index fund can hold hundreds or thousands of companies in a single purchase.</p>' +
        note('tip', 'Worth knowing', 'Diversification softens the blow when one company fails, but it can\'t protect you when the whole market falls. That\'s where time comes in.') +
        '<h2>Your mix: stocks, bonds and cash</h2>' +
        '<p>Your asset allocation is how your money is split. Over long periods, stocks have historically grown the most but swing the most. Bonds and cash are calmer but tend to grow less.</p>' +
        '<h2>Why your timeline matters</h2>' +
        '<p>Money you\'ll need in the next few years doesn\'t have time to recover from a bad drop. Money for a goal 30 years away does. That\'s why many people hold more stocks when a goal is far off and gradually move toward steadier investments as it gets closer.</p>' +
        note('example', 'Two goals, two approaches', 'Saving for a house deposit in two years? A sudden 20% drop could wreck the plan, so steadier options make sense. Saving for retirement in 35 years? You have time to ride out several downturns.') +
        '<h2>Rebalancing</h2>' +
        '<p>Over time, whatever grows fastest becomes a bigger share of your money than you planned. Rebalancing means nudging things back to your target mix, often once a year.</p>',
      takeaways: ["Owning many different investments limits the damage from any one of them.", "Diversification can't stop the whole market from falling.", "The further away your goal, the more ups and downs you can usually ride out."],
      quiz: [
        { q: "Which kind of risk can diversification NOT remove?", a: ["Company risk", "Market risk", "Neither can be reduced"], c: 1 },
        { q: "What does rebalancing mean?", a: ["Selling everything when prices fall", "Moving back to your target mix", "Switching to a new broker"], c: 1 }
      ]
    },
    {
      id: "retirement", title: "Retirement accounts: IRAs and 401(k)s", mins: 10, level: "Intermediate",
      summary: "How workplace and personal retirement accounts work, why the employer match matters, and the 2026 limits.",
      body:
        '<p>Retirement accounts are the government\'s way of saying: "Save for later, and we\'ll give you a tax break." They come in two main flavors, ones through your job and ones you open yourself.</p>' +
        '<h2>Through your job: the 401(k)</h2>' +
        '<p>A 401(k) (or 403(b) at many nonprofits) takes money straight from your paycheck before you ever see it. Depending on your plan, that can be before tax (traditional) or after tax (Roth).</p>' +
        '<h2>The employer match</h2>' +
        '<p>Many employers add money when you contribute. A common formula is 50 cents for every dollar you put in, up to 6% of your salary.</p>' +
        note('example', 'What that looks like', 'You earn $60,000 and contribute 6%, which is $3,600 a year. Your employer adds 50% of that: $1,800. That\'s $1,800 of pay you only get by contributing.') +
        '<p>That\'s why contributing at least enough to get the full match is commonly described as the first step in retirement saving.</p>' +
        '<h2>2026 contribution limits</h2>' +
        '<div class="table-wrap"><table><thead><tr><th>Account</th><th>Under 50</th><th>Extra if 50+</th></tr></thead><tbody>' +
        '<tr><td>401(k), 403(b), most 457 plans</td><td>$24,500</td><td>+$8,000</td></tr>' +
        '<tr><td>Traditional and Roth IRA (combined)</td><td>$7,500</td><td>+$1,100</td></tr>' +
        '</tbody></table></div><p class="meta">IRS limits for 2026. People aged 60 to 63 may be able to add more to a 401(k). Check irs.gov for the details.</p>' +
        note('tip', 'Good news', 'The 401(k) and IRA limits are separate, so you can contribute to both in the same year.') +
        '<h2>Vesting: when the match becomes yours</h2>' +
        '<p>Money you put in is always yours. Your employer\'s contributions may "vest" over a few years, meaning you only keep them after you\'ve worked there long enough. Your plan documents spell out the schedule.</p>' +
        '<h2>Changing jobs</h2>' +
        '<p>When you leave, you can usually leave your 401(k) where it is, move it to your new employer\'s plan, or roll it into an IRA. Ask for a direct rollover, where the money goes straight from one account to the other, so no tax is withheld along the way.</p>',
      takeaways: ["Your 401(k) and IRA have separate limits, so you can use both.", "An employer match is part of your pay.", "Your own contributions are always yours. The match may take time to vest."],
      quiz: [
        { q: "What's the 2026 401(k) limit for an employee under 50?", a: ["$7,500", "$24,500", "$70,000"], c: 1 },
        { q: "Which money in a 401(k) is always 100% yours, from day one?", a: ["The employer match", "Your own contributions", "Neither"], c: 1 }
      ]
    },
    {
      id: "taxes", title: "Investment taxes basics", mins: 8, level: "Intermediate",
      summary: "When you owe tax on investments, why holding longer can help, and the forms that show up each February.",
      body:
        '<p>Nobody gets excited about taxes, but a few simple rules can make a real difference to what you keep. These apply to regular taxable accounts. Retirement accounts follow their own rules (see lesson 7).</p>' +
        '<h2>Capital gains: tax on profits</h2>' +
        '<p>Sell something for more than you paid, and the profit is a capital gain. How it\'s taxed depends on how long you held it:</p>' +
        '<ul><li><strong>One year or less:</strong> a short-term gain, taxed like your regular income.</li>' +
        '<li><strong>More than one year:</strong> a long-term gain, taxed at lower rates of 0%, 15%, or 20%, depending on your income.</li></ul>' +
        note('example', 'Same profit, different tax', 'You make a $1,000 profit. If you sell after 11 months, it\'s taxed at your income rate, say 22%: $220. Wait until after 12 months and it may be taxed at 15%: $150.') +
        '<h2>Dividends</h2>' +
        '<p>"Qualified" dividends, which covers most from U.S. companies held long enough, get the lower long-term rates. Others are taxed like regular income.</p>' +
        '<h2>Losses can help</h2>' +
        '<p>Losses cancel out gains. If your losses are bigger than your gains, up to $3,000 a year can reduce your other taxable income, and the rest carries forward to future years.</p>' +
        '<h2>The wash-sale rule</h2>' +
        '<p>If you sell at a loss and buy the same, or a nearly identical, investment within 30 days before or after, you can\'t claim that loss yet. It gets added to the cost of the new shares instead.</p>' +
        note('mistake', 'Common mistake', 'Selling a fund at a loss to save tax, then buying it straight back the next week. That triggers the wash-sale rule.') +
        '<h2>Forms to expect</h2>' +
        '<p>By mid-February your broker sends 1099 forms: 1099-B for sales, 1099-DIV for dividends, and 1099-INT for interest. Retirement accounts usually don\'t produce these unless you take money out.</p>',
      takeaways: ["Holding more than a year usually means a lower tax rate on profits.", "Up to $3,000 of net losses can lower your taxable income each year.", "Buying the same investment back within 30 days of a loss triggers the wash-sale rule."],
      quiz: [
        { q: "How long do you need to hold an investment for the profit to count as long-term?", a: ["Six months", "Exactly one year", "More than one year"], c: 2 },
        { q: "The wash-sale window covers how many days on each side of the sale?", a: ["7", "30", "90"], c: 1 }
      ]
    }
  ];

  var GLOSSARY = [
    ["ACATS", "The system U.S. brokers use to move your account from one firm to another. Short for Automated Customer Account Transfer Service."],
    ["Asset allocation", "How your money is split between stocks, bonds, cash, and anything else. For example, 70% stocks and 30% bonds."],
    ["Ask", "The lowest price anyone is currently willing to sell for. When you buy, you usually pay close to this."],
    ["Bear market", "When a broad market index falls 20% or more from its recent high."],
    ["Bid", "The highest price anyone is currently offering to pay. When you sell, you usually get close to this."],
    ["Bond", "An IOU. You lend money to a government or company, it pays you interest, and it returns your money on a set date."],
    ["Brokerage account", "An account for holding investments, run by a broker who places your trades."],
    ["Bull market", "A long stretch of rising prices, often 20% or more up from a low."],
    ["Capital gain", "The profit when you sell something for more than you paid for it."],
    ["Cost basis", "What you paid for an investment. It's used to work out your gain or loss when you sell."],
    ["Diversification", "Owning lots of different investments so one bad apple can't spoil everything."],
    ["Dividend", "A share of a company's profits paid out to its shareholders, often every quarter."],
    ["Dollar-cost averaging", "Investing the same amount on a regular schedule, like $200 every month, whatever the price."],
    ["ETF", "Exchange-traded fund. A basket of investments that trades throughout the day like a single stock."],
    ["Expense ratio", "What a fund charges each year to run, as a percentage of your investment. 0.10% means $10 a year per $10,000."],
    ["FINRA", "The organization that oversees U.S. brokers. Its free BrokerCheck tool lets you look up any broker's record."],
    ["Fractional share", "Part of a share. It lets you invest by dollar amount, such as $25 of a $400 stock."],
    ["Index fund", "A fund that copies a market index, like the S&P 500, instead of trying to pick winners."],
    ["IRA", "Individual retirement account. A personal account with tax benefits, in traditional and Roth versions."],
    ["Limit order", "An order that only fills at your chosen price or better."],
    ["Liquidity", "How quickly you can sell something without having to drop the price much."],
    ["Margin", "Borrowing money from your broker to invest. It magnifies gains and losses alike."],
    ["Market capitalization", "A company's total stock-market value: share price times number of shares."],
    ["Market order", "An order to buy or sell right away at whatever the current price is."],
    ["Mutual fund", "A basket of investments that you buy or sell once a day, at a price set after the market closes."],
    ["NAV", "Net asset value. A mutual fund's price per share, worked out once a day."],
    ["P/E ratio", "Share price divided by a year's earnings per share. A quick way to compare how pricey similar stocks are."],
    ["Portfolio", "Everything you've invested in, taken together."],
    ["Rebalancing", "Nudging your investments back to your planned mix after some have grown faster than others."],
    ["Roth IRA", "An IRA you fund with money you've already paid tax on. Qualified withdrawals in retirement are tax-free."],
    ["SEC", "The U.S. Securities and Exchange Commission, the federal agency that oversees investment markets."],
    ["Settlement", "When a trade becomes official and money and shares actually swap. For U.S. stocks, one business day later."],
    ["SIPC", "Protects your investments up to $500,000 if your broker goes out of business. It does not cover market losses."],
    ["Spread", "The gap between the bid and ask prices. A small, built-in cost of trading."],
    ["Stock", "A share of ownership in a company."],
    ["Stop order", "An order that waits until the price hits a level you set, then becomes a market order."],
    ["Time in force", "How long your order stays open: just today (day) or until you cancel it (GTC)."],
    ["Vesting", "The schedule for when your employer's retirement contributions become fully yours."],
    ["Volatility", "How much and how fast a price jumps around. More volatility means a bumpier ride."],
    ["Wash sale", "Selling at a loss, then buying the same thing back within 30 days. The tax loss gets postponed."]
  ];

  var BROKERS = [
    { id: "robinhood", name: "Robinhood", mono: "RH", cat: "App-first",
      blurb: "A phone-first app known for its simple design and commission-free trades.",
      suits: "People who are just starting out and want something simple on their phone, including the ability to buy fractional shares.",
      facts: [["Account minimum", "$0"], ["Online stock & ETF commissions", "$0"], ["Fractional shares", "Yes"], ["IRAs", "Traditional and Roth"]],
      contact: "Contact options are listed inside the Robinhood app under Help." },
    { id: "schwab", name: "Charles Schwab", mono: "CS", cat: "Full-service",
      blurb: "A large, long-established broker with branches, research, and the thinkorswim trading platform.",
      suits: "People who like being able to walk into a branch or call someone, and who want lots of research tools.",
      facts: [["Account minimum", "$0"], ["Online stock & ETF commissions", "$0"], ["Fractional shares", "S&P 500 stocks"], ["Branches", "Yes, nationwide"]],
      contact: "Contact options are listed on Schwab's official website and on your account statements." },
    { id: "fidelity", name: "Fidelity", mono: "FI", cat: "Full-service",
      blurb: "A big broker with a wide range of accounts, some index funds with no expense ratio, and retirement planning tools.",
      suits: "Long-term and retirement savers who care about low costs and want lots of choice in one place.",
      facts: [["Account minimum", "$0"], ["Online stock & ETF commissions", "$0"], ["Fractional shares", "Yes"], ["Branches", "Yes, investor centers"]],
      contact: "Contact options are listed on Fidelity's official website and on your account statements." },
    { id: "etrade", name: "E*TRADE", mono: "ET", cat: "Active trading",
      blurb: "Morgan Stanley's online broker, with one app for everyday investing and another for more active trading.",
      suits: "People who trade more often or want detailed options tools, but still want an approachable app.",
      facts: [["Account minimum", "$0"], ["Online stock & ETF commissions", "$0"], ["Platforms", "Web, mobile, Power E*TRADE"], ["IRAs", "Yes"]],
      contact: "Contact options are listed on E*TRADE's official website and in its app." },
    { id: "vanguard", name: "Vanguard", mono: "VG", cat: "Long-term",
      blurb: "Owned by its funds' investors, and best known for popularizing low-cost index funds.",
      suits: "Buy-and-hold investors who mainly want index funds and don't plan to trade much.",
      facts: [["Account minimum", "$0 (some funds have minimums)"], ["Vanguard ETF commissions", "$0"], ["Fractional shares", "Vanguard ETFs"], ["Focus", "Index investing"]],
      contact: "Contact options are listed on Vanguard's official website after signing in." },
    { id: "ibkr", name: "Interactive Brokers", mono: "IB", cat: "Active trading",
      blurb: "A global broker with low borrowing costs and access to stock markets in many countries.",
      suits: "Experienced traders, and people who want to invest in markets outside the U.S.",
      facts: [["Account minimum", "$0"], ["Plans", "IBKR Lite and Pro"], ["Fractional shares", "Yes"], ["Markets", "150+ worldwide"]],
      contact: "Contact options are listed on Interactive Brokers' official website." },
    { id: "webull", name: "Webull", mono: "WB", cat: "App-first",
      blurb: "An app with detailed charts, extended trading hours, and a practice account that uses pretend money.",
      suits: "Hands-on beginners who like charts and want to practice before using real money.",
      facts: [["Account minimum", "$0"], ["Online stock & ETF commissions", "$0"], ["Paper trading", "Yes"], ["IRAs", "Traditional, Roth, rollover"]],
      contact: "Contact options are listed inside the Webull app's help center." }
  ];

  var GUIDES = [
    { id: "roth-contribution", broker: "Robinhood", mins: 6, title: "How a Roth IRA contribution works in a broker app",
      summary: "Which tax year to pick, why depositing isn't the same as investing, and the April deadline.",
      steps: ["Retirement accounts usually live in their own section of the app, often called Retirement or Accounts. You'll open the IRA there.", "When you deposit, the app asks which tax year the money counts for. Between January 1 and the April tax deadline, you can pick either last year or this year.", "Your deposit arrives as cash. It doesn't start investing until you place a buy order from inside the IRA.", "Watch the yearly limit. Putting in too much can lead to a 6% penalty each year until it's fixed."] },
    { id: "limit-order-ticket", broker: "Charles Schwab", mins: 5, title: "Reading a limit order screen, field by field",
      summary: "What each box on a typical order screen means, so your order fills the way you expect.",
      steps: ["Symbol: check the ticker and the company name that appears next to it. Similar tickers can be very different companies.", "Action: Buy or Sell. Options use different wording, like Buy to Open.", "Order type: choose Limit and type the most you're willing to pay (or the least you'll accept when selling).", "Timing: Day cancels at the close; GTC keeps the order open longer.", "Review screen: read the estimated cost before you press submit. It's your last chance to catch a typo."] },
    { id: "ach-transfers", broker: "Fidelity", mins: 4, title: "How bank transfers into a brokerage account work",
      summary: "Linking your bank, why your deposit says 'pending', and when you can actually invest it.",
      steps: ["You link your bank either by signing in to it through a secure verification screen, or by confirming two tiny test deposits.", "Bank transfers usually take 1 to 3 business days to land.", "Some brokers let you invest part of a pending deposit straight away, but won't let you withdraw it until it fully clears.", "The account's activity or history page shows exactly where each transfer is."] },
    { id: "acats-explained", broker: "E*TRADE", mins: 7, title: "How moving your account to another broker works",
      summary: "What ACATS is, what has to match, and why some investments can't come with you.",
      steps: ["You start the transfer at the broker you're moving to, not the one you're leaving.", "Your name and account type must match on both sides. An IRA can only move to an IRA.", "Some investments, like a broker's own mutual funds or some crypto, may not transfer and might need to be sold first.", "Most transfers take about 5 to 7 business days. Your old broker may charge a fee for leaving."] },
    { id: "automatic-investing", broker: "Vanguard", mins: 5, title: "How automatic investing works",
      summary: "Setting up regular purchases so investing happens without you having to remember.",
      steps: ["Automatic investing buys a set dollar amount of a fund you choose, on a schedule, like $200 on the 1st of every month.", "This is called dollar-cost averaging. When prices are low, your $200 buys more shares; when they're high, it buys fewer.", "Make sure your linked bank account has enough in it on purchase day, or you could face a returned-payment fee.", "You can pause or change the schedule whenever you like."] },
    { id: "paper-trading", broker: "Webull", mins: 4, title: "Paper trading: practicing with pretend money",
      summary: "How a practice account helps you learn, and what it can't teach you.",
      steps: ["Paper trading gives you a pretend balance, so no real money is at risk.", "It's great for learning how order types work and finding your way around an app.", "Pretend trades can fill more easily than real ones, especially big orders, so results can look better than reality.", "It can't prepare you for how it feels to lose real money, which is what tests most people's decisions."] }
  ];

  return { LESSONS: LESSONS, GLOSSARY: GLOSSARY, BROKERS: BROKERS, GUIDES: GUIDES };
})();
