// Lesson: ECM & DCM. Status "draft": written by Claude, to be reviewed; change to "reviewed" once checked.
// Fields: method (sections { section } and labelled blocks { kind, title?, text, note?, numbered? }, in the order of Lessons.ORDER), example (question, working steps, answer), source (a list of { text, optional url }), widget (interactive "Try it").
Lessons.add("cm", {
  "status": "draft",
  "summary": [
    "In an initial public offering (IPO), banks set the price from investors' orders, then steady trading with a greenshoe while insiders are locked up.",
    "Once listed, a company can raise more equity overnight from institutions, or through a rights issue that lets every holder avoid dilution.",
    "A convertible bond pays a lower coupon for the right to swap into shares, so it trades like debt or like equity depending on the share price.",
    "Bonds are priced as a spread over government yields: strong demand tightens it, and terms differ for investment-grade and high-yield issuers."
  ],
  "method": [
    {"section": "1. Going public: the IPO", "added": "2026-12-01"},
    {"kind": "idea", "text": "In an initial public offering (IPO), a company sells shares to the public for the first time and lists them on a stock exchange. Equity capital markets (ECM) bankers underwrite the deal, set the price from investors' orders and support trading after listing."},
    {"kind": "how", "title": "From mandate to first trade", "numbered": true, "text": "Preparation: the company appoints banks and lawyers, prepares audited accounts and the prospectus, and the regulator reviews it.\nPrice range: the banks' analysts publish research, and early feedback from investors sets a price range.\nRoadshow and bookbuilding: management meets investors, who place orders at different prices.\nPricing and allocation: the banks set the price from the order book and choose which investors get shares.\nFirst trading: the greenshoe lets the banks sell about 15% more shares than planned and buy them back in the market if the price falls. Insiders are held by a lock-up, often 90 to 180 days."},
    {"kind": "read", "title": "What investors look at", "text": "Primary or secondary: primary shares are new and raise money for the company; secondary shares are sold by existing holders, who cash out.\nCornerstone investors: commit before launch to buy a set amount, which gives the deal credibility.\nFree float: the share of stock that can trade freely, which drives liquidity and a company's weight in an index."},
    {"kind": "read", "title": "Other routes to a listing", "text": "Direct listing: existing shares start trading without a bookbuild or underwriters, so usually no new money is raised.\nSPAC: a special purpose acquisition company lists first, holding investors' cash in trust, then merges with a private company, which becomes listed.\nDual-class shares: founders keep high-vote shares and sell low-vote ones, so they raise money without losing control."},
    {"kind": "example", "text": "A company sells 40m shares at US$20: 30m new (primary) and 10m from its founders (secondary).\nThe company raises 30m × 20 = US$600m; the founders receive 10m × 20 = US$200m.\nOn the first day the shares close at US$25, so on its new shares the company left (25 − 20) × 30m = US$150m on the table."},
    {"kind": "watch", "text": "A big first-day jump isn't a win for the issuer: the proceeds were fixed at pricing, so the jump is value it gave away. Banks still aim for a modest rise, because a deal that trades below its offer price hurts the company's name with investors when it next needs money."},
    {"check": "ec-01"},
    {"section": "2. Raising more equity once listed", "added": "2026-12-01"},
    {"kind": "idea", "text": "A listed company can sell new shares again (a follow-on), and large holders such as funds can sell down their stakes. The choice is between speed and reach: an overnight sale to a few institutions, or a longer offer open to every shareholder."},
    {"kind": "formula", "title": "Theoretical ex-rights price (TERP)", "text": "TERP = {{N × old price + subscription price // N + 1}}\nValue of one right = TERP − subscription price", "note": "For 1 new share offered for every N held."},
    {"kind": "how", "title": "The ways to do it", "text": "Accelerated bookbuild (ABB): a block of shares is sold to institutions overnight, at a discount to the last price.\nPlacing: new shares are sold to selected investors; in the US, a private investment in public equity (PIPE) works the same way.\nRights issue: new shares are offered to every holder in proportion to their stake, at a discount, so nobody has to be diluted.\nShelf registration: in the US, shares are registered in advance, so they can be sold quickly at any time over the next three years."},
    {"kind": "read", "title": "Who carries the risk", "text": "Firm commitment: the banks buy the shares and resell them, so unsold shares are their problem.\nBest efforts: the banks only try to sell, and the issuer keeps the risk.\nBought deal: a bank buys a whole block at a fixed price before it has any orders, then resells it, often overnight."},
    {"kind": "example", "text": "Shares trade at US$15, and the company offers 1 new share for every 4 held, at US$10.\nTERP = (4 × 15 + 10) ÷ 5 = US$14, so each right to a new share is worth 14 − 10 = US$4.\nA holder of 400 shares had 400 × 15 = US$6,000. Afterwards the shares are worth 400 × 14 = US$5,600 and the rights to 100 new shares 100 × 4 = US$400: still US$6,000."},
    {"kind": "watch", "text": "The discount doesn't hurt holders who use or sell their rights, since the value moves into the rights. But a large issue still tells the market the company needed cash, so share prices often fall when an issue is announced, before any new shares exist."},
    {"check": "cm-why-01"},
    {"section": "3. Convertible bonds", "added": "2026-12-01"},
    {"kind": "idea", "text": "A convertible bond can be swapped for a set number of shares. Investors accept a lower coupon in return for that option; the company borrows cheaply and issues shares only if its price rises."},
    {"kind": "formula", "title": "Conversion ratio and premium", "text": "Conversion ratio = {{face value // conversion price}}\nConversion premium = {{conversion price // share price at issue}} − 1", "note": "The premium is often 20–40%: the shares have to rise that much before converting pays."},
    {"kind": "how", "title": "How its price behaves", "text": "Shares well below the conversion price: the option is nearly worthless, so the bond trades like ordinary debt.\nShares near the conversion price: it moves partly with the shares and partly with interest rates.\nShares well above it: converting is almost certain, so the bond rises and falls with the shares."},
    {"kind": "example", "text": "A company's shares trade at US$40. It issues US$1,000 convertibles with a conversion price of US$50, a 25% premium: each converts into 1,000 ÷ 50 = 20 shares.\nIf the shares reach US$70, converting gives 20 × 70 = US$1,400, so the bond trades near that.\nIf they fall to US$30, converting gives only US$600, so holders keep the bond and are repaid US$1,000 at maturity."},
    {"kind": "watch", "text": "Cheap debt isn't free. The lower coupon pays for an option on the company's shares: if the price rises, existing shareholders are diluted when the bonds convert; if it doesn't, the company must repay the debt in cash, often just when that's hardest."},
    {"check": "cm-why-02"},
    {"section": "4. Issuing bonds", "added": "2026-12-01"},
    {"kind": "idea", "text": "Debt capital markets (DCM) bankers help companies and governments borrow from investors by issuing bonds. A new bond is priced as a spread over government bond yields, which depends on the issuer's credit and on demand for the deal."},
    {"kind": "formula", "title": "Bond price", "text": "Price = the sum, over every year t, of {{cash flow in year t // (1 + yield)^t}}", "note": "Cash flow = the coupon, plus the 100 of face value in the final year. A bond prices at par when its yield equals its coupon, and below par when its yield is higher."},
    {"kind": "how", "title": "A bond deal in a day", "numbered": true, "text": "Mandate: the issuer picks its banks and prepares the documents.\nAnnouncement: the deal opens with initial price thoughts, a spread over government bonds.\nBook: investors place orders over a few hours.\nPricing: strong demand lets the banks tighten the spread before setting the final terms.\nAllocation and settlement: the bonds go to investors and settle a few days later."},
    {"kind": "read", "title": "Pricing and calls", "text": "New issue concession: a new bond pays a few basis points more than the issuer's existing bonds, to draw investors in.\nInvestment grade: usually callable only at a price that compensates investors in full, so early repayment is rare.\nHigh yield: usually can't be called for the first few years, then can be repaid at a premium that steps down to par."},
    {"kind": "read", "title": "Formats", "text": "Eurobond: a bond sold internationally, outside the home market of its currency, such as a US-dollar bond sold in London.\nMedium-term note (MTN) programme: one set of documents that lets a frequent issuer sell new bonds quickly.\nGreen bond: its proceeds fund eligible projects. Sustainability-linked bond: its coupon steps up if the issuer misses agreed targets."},
    {"kind": "example", "text": "An issuer's existing five-year bonds yield 120 basis points over government bonds. The banks open its new five-year deal at about 140 basis points: a 20 basis point concession.\nOrders reach US$4bn for a US$1bn bond, so the banks tighten to 125 basis points. That saves the issuer 0.15% × US$1bn = US$1.5m of interest a year."},
    {"kind": "watch", "text": "Tightening too far can backfire. Investors squeezed on price may sell once the bond trades, pushing it below the issue price, and they remember it at the next deal. As with an IPO, banks aim for a small gain in the first days."},
    {"check": "cm-07"},
    {"section": "5. Before an IPO: venture rounds", "added": "2026-12-01"},
    {"kind": "idea", "text": "Before listing, young companies raise money in private rounds. Each round is priced on a valuation agreed with the investors, who usually take preferred shares with extra protections."},
    {"kind": "formula", "title": "Pre-money, post-money and stake", "text": "Post-money = pre-money + new money\nInvestor's stake = {{new money // post-money}}", "note": "Pre-money = what the company is worth before the new money comes in."},
    {"kind": "how", "title": "What preferred shares add", "text": "Liquidation preference: on a sale, a 1x non-participating preference pays the larger of the money invested or the investor's share of the proceeds.\nParticipating preferred: takes its money back first, then also shares in what's left.\nAnti-dilution: if a later round is priced lower (a down round), the investor's conversion price is cut. Full ratchet cuts it all the way; broad-based weighted average, the norm, only partly."},
    {"kind": "example", "text": "An investor puts in US$9m at a US$21m pre-money valuation: post-money is US$30m, and it owns 9 ÷ 30 = 30%.\nIf the company is sold for US$20m, its 30% share would be US$6m, so it takes its US$9m preference.\nAt a US$50m sale, its share is US$15m, so it converts instead."},
    {"kind": "watch", "text": "An option pool created inside the pre-money valuation dilutes only the existing holders, not the new investor. A headline US$21m pre-money that includes a US$3m pool is really worth US$18m to the founders."},
    {"check": "cm-15"}
  ],
  "example": {
    "question": "A share trades at US$12. The company offers 1 new share for every 3 held, at US$8. What are the TERP and the value of each right?",
    "working": [
      "TERP = (3 × 12 + 8) ÷ 4 = 44 ÷ 4 = US$11.00",
      "Right to one new share = 11.00 − 8.00 = US$3.00",
      "Per existing share: 3.00 ÷ 3 = US$1.00"
    ],
    "answer": "TERP US$11.00; each right to a new share is worth US$3.00 (US$1.00 per existing share)."
  },
  "source": [
    { "text": "Investor.gov (US Securities and Exchange Commission): initial public offerings", "url": "https://www.investor.gov/introduction-investing/investing-basics/glossary/initial-public-offering-ipo" },
    { "text": "Investor.gov: direct listings", "url": "https://www.investor.gov/introduction-investing/investing-basics/glossary/direct-listing" },
    { "text": "Investor.gov: rights offerings", "url": "https://www.investor.gov/introduction-investing/investing-basics/glossary/rights-offering" },
    { "text": "Investor.gov: convertible securities", "url": "https://www.investor.gov/introduction-investing/investing-basics/glossary/convertible-securities" },
    { "text": "Investor.gov: bonds", "url": "https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds" },
    { "text": "International Capital Market Association: Green Bond Principles", "url": "https://www.icmagroup.org/sustainable-finance/the-principles-guidelines-and-handbooks/green-bond-principles-gbp/" },
    { "text": "International Capital Market Association: Sustainability-Linked Bond Principles", "url": "https://www.icmagroup.org/sustainable-finance/the-principles-guidelines-and-handbooks/sustainability-linked-bond-principles-slbp/" }
  ],
  "widget": {
    "type": "terp",
    "values": {
      "p": 12,
      "k": 3,
      "s": 8
    }
  }
});
