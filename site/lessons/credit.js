// Lesson: Credit & debt. Status "reviewed": written by Claude, checked by the site owner on 2026-11-30.
// Fields: method (sections { section } and labelled blocks { kind, title?, text, note? }, in the order of Lessons.ORDER), example (question, working steps, answer), source (text, optional url), widget (interactive "Try it"), widgets (optional extra ones).
Lessons.add("credit", {
  "status": "reviewed",
  "newQuestions": "2026-11-26",
  "summary": [
    "A bond's price is the present value of its coupons and principal, so when yields rise, prices fall; duration measures by how much.",
    "Yield to maturity counts the coupons and the move back to par; the spread over government bonds is what investors earn for credit risk.",
    "A buyout's debt runs from cheap, secured bank loans to costlier junior debt, each priced for its rank and how much it would recover.",
    "Loan agreements protect lenders with security, covenants and early-repayment triggers; an intercreditor agreement sets which lenders are paid, and can act, first."
  ],
  "method": [
    {"section": "Bond prices"},
    {"kind": "idea", "text": "A bond's price is the present value of its coupons and principal, discounted at the market yield. When yields rise, prices fall, and vice versa."},
    {"kind": "formula", "title": "Bond price", "text": "Price = {{coupon // 1 + y}} + {{coupon // (1 + y)^2}} + … + {{coupon + 100 // (1 + y)^n}}", "note": "Per 100 of face value. y = the market yield; n = years to maturity."},
    {"kind": "read", "text": "A bond trades at par when its yield equals its coupon, below par (at a discount) when the yield is higher than the coupon, and above par (at a premium) when it's lower."},
    {"kind": "example", "text": "A 5-year bond with a 5% coupon is worth 100 (par) when yields are 5%.\nIf yields rise to 6%, its price falls to about 95.8: its coupons are now below what investors require, so it sells at a discount."},
    {"check": "cr-05"},
    {"section": "Duration and convexity"},
    {"kind": "formula", "title": "Price change from duration", "text": "% price change ≈ − modified duration × change in yield", "note": "Modified duration is in years; the change in yield is in percentage points."},
    {"kind": "how", "text": "Longer maturities and lower coupons mean higher duration. The price–yield line curves (convexity), so prices rise more when yields fall than they drop when yields rise by the same amount."},
    {"kind": "example", "text": "A bond priced at 104 has a modified duration of 6.2. If yields rise by 0.75 points, its price falls by about 6.2 × 0.75% = 4.65%, to about 104 × (1 − 0.0465) = 99.2.\nIf yields fall by 0.75 points instead, it gains slightly more than 4.65%: that extra is convexity."},
    {"check": "cr-06"},
    {"section": "Measuring a bond's yield"},
    {"kind": "formula", "title": "Current yield", "text": "Current yield = {{annual coupon // price}}"},
    {"kind": "how", "text": "Current yield: the coupon as a % of the price, ignoring the move to 100.\nYield to maturity (YTM): the full return if held to maturity, including the gain or loss as the price moves to 100.\nYield to call: the same, assuming the issuer repays early at the call price on the call date.\nYield to worst: the lowest of these, which is what's quoted for callable bonds."},
    {"kind": "example", "text": "An 8% bond at 108 with eight years left, callable in three years at 102: current yield 7.41%, yield to maturity 6.68%, yield to call 5.66%, so its yield to worst is 5.66%."},
    {"check": "cr-21"},
    {"section": "Credit risk: ratios, ratings and spreads", "added": "2026-11-30"},
    {"kind": "idea", "text": "Lenders ask two questions: how likely is the company to default, and how much would they get back if it did? Ratios and ratings measure the first; the debt's rank and security decide the second. The spread is the price of both."},
    {"kind": "formula", "title": "Credit ratios", "text": "Net leverage = {{net debt // EBITDA}}\nInterest cover = {{EBITDA // interest}}", "note": "Some use EBIT for interest cover. Fixed charge cover also counts scheduled repayments (and often rent) as charges, usually after capex and cash taxes; each loan agreement sets its own definition."},
    {"kind": "formula", "title": "Pricing the risk", "text": "Credit spread = bond yield − government bond yield\nExpected loss ≈ chance of default × (1 − recovery rate)", "note": "Both per year, against a government bond of the same maturity. The spread must cover the expected loss, plus a premium for uncertainty and for being harder to sell."},
    {"kind": "read", "text": "Investment grade: BBB− or above at S&P and Fitch, Baa3 or above at Moody's. Below that is high yield, which many funds can't hold.\nFallen angel: a bond cut from investment grade to high yield, often hit by forced selling. The reverse is a rising star.\nRecovery: follows rank. Secured loans usually recover the most, then senior unsecured bonds, then subordinated debt; shareholders usually get nothing."},
    {"kind": "example", "text": "EBITDA is US$120m, debt US$510m and cash US$60m: net leverage = (510 − 60) ÷ 120 = 3.75x. Interest of US$40m gives interest cover of 120 ÷ 40 = 3.0x.\nIf its bonds have a 4% chance of default a year and would recover 40%, the expected loss is 4% × 60% = 2.4% a year, so the spread must be well above 2.4 points."},
    {"kind": "watch", "text": "Ratios in a loan agreement use its own definitions. Its EBITDA often adds back expected synergies and one-off costs, so covenant leverage can be well below the leverage you'd work out from the accounts."},
    {"check": "cr-why-02"},
    {"section": "The debt menu: types of debt in a buyout", "added": "2026-11-30"},
    {"kind": "idea", "text": "A buyout is financed with layers of debt. The higher a layer ranks and the better its security, the cheaper it is; the junior layers cost more, but ask for fewer repayments and lighter covenants."},
    {"kind": "how", "title": "Senior loans", "text": "Revolving credit facility (revolver): drawn, repaid and redrawn for working capital. Interest on what's drawn, a commitment fee on the rest.\nTerm loan A: kept by banks and repaid in instalments over five or six years.\nTerm loan B: sold to institutional investors such as CLOs; repays about 1% a year and the rest at maturity, at a slightly higher margin.\nDelayed draw term loan: committed now and drawn later, typically for bolt-on acquisitions.\nAsset-based loan (ABL): sized on receivables and inventory rather than EBITDA; suits asset-heavy businesses."},
    {"kind": "how", "title": "Junior and private debt", "text": "Second lien: secured on the same assets as the senior loans, but paid only after them, at a higher margin.\nMezzanine: subordinated, with interest partly in cash and partly added to the debt (payment in kind, PIK), often with warrants for equity upside.\nPIK notes: all the interest is added to the debt; a toggle lets the issuer choose cash or PIK each period.\nUnitranche: one loan from a direct lender (a private credit fund) replacing senior and junior debt, at one blended rate, agreed privately and quickly."},
    {"kind": "example", "text": "A sponsor buys a company with EBITDA of US$100m for 10x, US$1,000m. It pays with a US$400m term loan B at SOFR + 3.5%, US$150m of high-yield bonds at 8% and US$450m of equity, and keeps a US$75m revolver undrawn.\nSenior leverage is 400 ÷ 100 = 4.0x, total leverage (400 + 150) ÷ 100 = 5.5x, and equity is 45% of the price."},
    {"kind": "watch", "text": "The cheapest debt isn't always the best fit. A term loan A's heavy repayments drain the cash a growth plan needs, and a maintenance covenant can bite in a bad year, so sponsors often pay a higher margin for covenant-lite or unitranche terms."},
    {"kind": "practice", "text": "Loans vs bonds:\n• Leveraged loans are usually secured, float at SOFR (the Secured Overnight Financing Rate) plus a margin, and can be repaid early at or near par.\n• High-yield bonds usually pay a fixed coupon, are often unsecured, and have a non-call period followed by call premiums.\nBridge loan: banks commit the money at signing, so the seller knows it's there; the buyer refinances it with bonds or loans before completion.\nStaple financing: a debt package arranged by the seller's adviser and offered to every bidder, setting a floor for leverage.\nConvertible bonds: rare in buyouts; listed companies use them to pay a lower coupon, as investors also get the option to turn them into shares."},
    {"check": "cr-16"},
    {"section": "Inside a leveraged loan agreement", "added": "2026-11-26"},
    {"kind": "idea", "text": "A loan agreement is the lenders' protection between now and repayment. The loan is secured on the shares, bank accounts and key assets of the main companies, which also guarantee it. The agreement says when lenders must be repaid early, what the borrower must keep doing, what counts as a default and what lenders can then do."},
    {"kind": "formula", "title": "Covenant headroom", "text": "EBITDA headroom = 1 − {{current leverage // covenant level}}\nEquity needed to cure = net debt − covenant level × EBITDA", "note": "Leverage = net debt ÷ EBITDA. Headroom is how far EBITDA can fall, with debt unchanged, before the covenant is breached. The cure here assumes the new equity repays debt."},
    {"kind": "how", "title": "Repaying early", "text": "Mandatory: part of each year's excess cash flow (often 50%, less as leverage falls), asset-sale proceeds not reinvested, and the whole loan on a change of control.\nVoluntary: allowed at any time, but repricing in the first six months often costs 1% (a 101 soft call)."},
    {"kind": "how", "title": "Covenants and defaults", "text": "Covenants: in maintenance loans, leverage is tested every quarter, set with 25–35% headroom to the plan.\nEquity cure: the sponsor can fix a breach with new equity, a limited number of times.\nEvents of default: non-payment, an uncured breach, a default on other debt (cross-default) or insolvency. Lenders can then demand repayment at once (acceleration) and enforce their security.\nAmendments: most need a majority of lenders; cutting the margin or the amount, or delaying repayment, needs every lender affected."},
    {"kind": "example", "text": "Net debt is US$400m and EBITDA US$100m: leverage 4.0x against a 5.0x covenant. Headroom = 1 − 4.0 ÷ 5.0 = 20%: EBITDA can fall to US$80m before a breach.\nIf EBITDA falls to US$75m, leverage is 5.3x. To cure, net debt must fall to 5.0 × 75 = US$375m, so the sponsor puts in US$25m."},
    {"kind": "watch", "text": "A breach isn't the end. Most are fixed by a waiver or an amendment, usually for a fee, a higher margin or some debt repaid, because lenders rarely want to take over the company. What a breach gives them is leverage in that negotiation."},
    {"check": "cr-37"},
    {"section": "The intercreditor agreement", "added": "2026-11-26"},
    {"kind": "idea", "text": "When a company has several layers of debt, the intercreditor agreement sets the rules between the lenders: who is paid first, who can enforce and when, and what juniors must hand over if they're paid out of turn. Ranking can be structural (debt borrowed higher up the group is paid only from what the subsidiaries have left) or contractual (lenders to the same company agree an order)."},
    {"kind": "how", "title": "Who is paid first from an enforcement sale", "numbered": true, "text": "Costs of enforcing and the agents' fees.\nSuper senior debt, if any, such as the revolving credit facility and hedging.\nSenior term loans.\nSecond-lien loans or mezzanine debt.\nShareholder loans, then the shareholders."},
    {"kind": "how", "title": "What junior lenders give up after a default", "numbered": true, "text": "Payment blockage: payments to junior lenders stop, often for a limited period each year.\nStandstill: juniors can't enforce for a set period, often three to five months, so senior lenders act first.\nTurnover: anything a junior lender receives out of turn goes to the senior lenders.\nRelease: in a distressed sale run by the senior lenders, the junior debt and its security are released, so the buyer takes the company clean."},
    {"kind": "example", "text": "After a default, the senior lenders sell the company for US$350m. Enforcement costs are US$10m, senior debt US$300m, second-lien debt US$100m and shareholder loans US$50m.\nCosts take 10, senior lenders are repaid in full (300), and the second-lien lenders get the remaining 40: 40 cents per dollar. Shareholder loans get nothing."},
    {"kind": "watch", "text": "Junior lenders aren't powerless. Payment blockage and standstill periods end, so a long dispute hands them a voice, and they can often buy out the senior debt at par to take control of the process."},
    {"check": "cr-45"}
  ],
  "example": {
    "question": "A three-year bond pays a 4% annual coupon and the market yield is 5%. What is its price per 100?",
    "working": [
      "Coupons: 4 ÷ 1.05 + 4 ÷ 1.05² + 4 ÷ 1.05³ = 3.81 + 3.63 + 3.46 = 10.89",
      "Principal: 100 ÷ 1.05³ = 86.38",
      "Price = 10.89 + 86.38 = 97.28"
    ],
    "answer": "97.28: below par, because the yield (5%) is above the coupon (4%)."
  },
  "source": [
    { "text": "Investor.gov (the US Securities and Exchange Commission, SEC): bonds", "url": "https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds" },
    { "text": "Investor.gov: credit ratings", "url": "https://www.investor.gov/introduction-investing/investing-basics/glossary/credit-rating" },
    { "text": "Frank Fabozzi, Bond Markets, Analysis, and Strategies (Pearson)" },
    { "text": "PitchBook: leveraged loan glossary", "url": "https://pitchbook.com/blog/leveraged-loan-glossary" },
    { "text": "Loan Market Association: recommended leveraged loan documents, including the intercreditor agreement", "url": "https://www.lma.eu.com/documents-guidelines/documents/category/leveraged" }
  ],
  "widget": {
    "type": "bondPrice",
    "values": {
      "c": 0.04,
      "n": 3,
      "y": 0.05
    }
  },
  "widgets": [
    { "type": "yieldToWorst", "values": { "price": 108, "c": 0.08, "n": 8, "callYr": 3, "callPx": 102 } }
  ]
});
