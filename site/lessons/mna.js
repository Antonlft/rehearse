// Lesson: M&A process & documents. Status "reviewed": written by Claude, checked by the site owner on 2026-11-30.
// Fields: method (sections { section } and labelled blocks { kind, title?, text, note? }, in the order of Lessons.ORDER), example (question, working steps, answer), source (text, optional url), widget (interactive "Try it"), widgets (optional extra ones).
Lessons.add("mna", {
  "status": "reviewed",
  "newQuestions": "2026-11-24",
  "summary": [
    "A deal is accretive if the buyer's earnings per share (EPS) rise: compare the earnings bought with what it costs to pay for them.",
    "In an all-share deal, buying a company on a lower price-to-earnings ratio than your own is accretive, but accretion doesn't prove value is created.",
    "After the deal, goodwill = price paid − fair value of the net identifiable assets.",
    "A sale releases information in stages (teaser, information memorandum, data room) and ends in a share purchase agreement: final price, warranties and conditions."
  ],
  "method": [
    {"section": "1. Will the deal add to earnings per share?"},
    {"kind": "idea", "text": "Accretion/dilution asks whether the buyer's earnings per share (EPS) go up or down after a deal: compare the earnings it buys with what it costs to pay for them."},
    {"kind": "formula", "title": "Earnings yield, the inverse of price/earnings (P/E)", "text": "Earnings yield = {{1 // P/E}} = {{EPS // share price}}", "note": "Paying in shares costs the buyer its own earnings yield; paying in cash or new debt costs the after-tax interest. What the buyer gets is the target's earnings yield at the price paid."},
    {"kind": "read", "text": "So an all-stock deal adds to EPS when the buyer's P/E is higher than the P/E it pays. Synergies make a deal more accretive; amortisation of written-up intangibles and deal costs make it less so."},
    {"kind": "example", "text": "A buyer whose shares trade at 20 times earnings pays for a target at 12.5 times earnings, entirely in new shares.\nEach share it issues costs it earnings of 1 ÷ 20 = 5% of the price, and it buys earnings of 1 ÷ 12.5 = 8%: EPS rises, so the deal is accretive."},
    {"kind": "watch", "text": "Accretion isn't the same as value creation: a buyer can overpay and still report higher EPS."},
    {"check": "mna-why-01"},
    {"section": "2. If it's dilutive: the synergies needed"},
    {"kind": "formula", "title": "Synergies needed to break even", "text": "Combined net income = buyer's + target's net income − after-tax interest on new debt − after-tax interest lost on cash used\nEPS after = {{combined net income // shares after the deal}}\nPre-tax synergies needed = {{(EPS before − EPS after) × shares after the deal // 1 − tax rate}}", "note": "Synergies are taxed like any other profit, so the after-tax gap is divided by (1 − tax rate) to find the pre-tax amount."},
    {"kind": "how", "text": "The answer is a breakeven: set it against the synergies the buyer expects.\nCompare: well below the expected synergies, the deal adds to EPS once they arrive; above them, it never will on these terms.\nTiming: synergies build up over two or three years, and one-off integration costs come first, so EPS often dips in year 1 even in a sound deal.\nCredibility: cost synergies are trusted more than revenue synergies, so check how much of the plan rests on selling more."},
    {"kind": "example", "text": "EPS falls from US$2.00 to US$1.80 with 150m shares after the deal, at a 25% tax rate.\nAfter-tax gap = 0.20 × 150 = US$30m.\nPre-tax synergies needed = 30 ÷ 0.75 = US$40m."},
    {"check": "mna-16"},
    {"section": "3. Paying in shares: the exchange ratio"},
    {"kind": "formula", "title": "Exchange ratio and ownership", "text": "Exchange ratio = {{offer price per target share // buyer's share price}}\nTarget holders' stake = {{new shares // buyer's existing shares + new shares}}"},
    {"kind": "how", "text": "A fixed ratio fixes the number of shares, so the target's holders bear the risk of the buyer's price falling. A floating ratio fixes the value and moves that risk to the buyer. A collar shares it."},
    {"kind": "example", "text": "The offer is US$30 a target share and the buyer's shares trade at US$60: exchange ratio = 30 ÷ 60 = 0.5.\nThe target's 40m shares become 20m new buyer shares."},
    {"check": "mna-21"},
    {"section": "4. After completion: goodwill"},
    {"kind": "formula", "title": "Goodwill", "text": "Goodwill = price paid − fair value of net identifiable assets", "note": "Net identifiable assets = the target's assets at fair value (including newly recognised intangibles) − its liabilities, including the deferred tax liability on the write-ups."},
    {"kind": "how", "text": "The purchase price allocation restates the target's assets and liabilities at fair value, including intangibles such as brands and customer relationships. It follows IFRS 3 under International Financial Reporting Standards (IFRS), or in the US topic 805 of the Accounting Standards Codification (ASC 805). Where the tax base doesn't change, as in most share deals, the write-ups create a deferred tax liability, which adds to goodwill."},
    {"kind": "read", "text": "Goodwill isn't amortised, only tested for impairment, but written-up assets are depreciated or amortised, which lowers future EPS. That links back to step 1."},
    {"kind": "example", "text": "Paying US$700m for book net assets of US$370m, with US$120m of write-ups at a 25% tax rate: deferred tax liability US$30m, net assets at fair value US$460m, goodwill US$240m."},
    {"check": "mna-29"},
    {"section": "5. Running a sale: the documents"},
    {"kind": "idea", "text": "A sale releases information in stages, so the seller keeps buyers competing while protecting confidential data."},
    {"kind": "how", "text": "Teaser: a short, anonymous profile sent to a wide list of buyers.\nConfidentiality agreement: also called a non-disclosure agreement (NDA), signed before any detail is shared.\nInformation memorandum: the full marketing document (business, market, historical financials, business plan), sent after the NDA and before indicative (non-binding) offers.\nProcess letter: the rules of each round: the deadline, what an offer must contain (price, financing, conditions, approvals) and the next steps.\nSecond round: the shortlisted buyers get the data room, a management presentation and time for due diligence (financial, tax, legal, commercial), before binding offers."},
    {"kind": "example", "text": "The bank sends a two-page teaser to 60 possible buyers. 25 sign a confidentiality agreement and receive the information memorandum, 8 send indicative bids, and 3 get the data room and management meetings before final bids."},
    {"kind": "watch", "text": "Don't mix up the pitch book and the information memorandum.\nThe pitch book is the bank's presentation to win the mandate.\nThe information memorandum markets the company to buyers once the bank is hired."},
    {"check": "mna-33"},
    {"section": "6. Signing and completion: the purchase agreement", "added": "2026-11-30"},
    {"kind": "idea", "text": "Once a bidder wins, it usually gets a few weeks of exclusivity to agree the share purchase agreement (SPA): the contract that sets the final price, what the seller promises and what must happen before the shares change hands."},
    {"kind": "formula", "title": "Equity price from the headline price", "text": "Equity price = headline price (cash-free, debt-free) − debt + cash + (working capital − peg)", "note": "The peg is the normal level of working capital the headline price assumes."},
    {"kind": "how", "title": "The price", "text": "Completion accounts: the price is adjusted after completion for the actual debt, cash and working capital on the completion date.\nLocked box: the price is fixed from a past balance sheet, and the seller promises that no value (dividends, fees) has leaked out since.\nEarn-out: part of the price is paid later, only if the business hits agreed targets; it bridges a gap between the two sides' views of value.\nEscrow: part of the price is held back for a period, so the buyer has a ready source of payment for claims."},
    {"kind": "how", "title": "Protection and conditions", "text": "Warranties: the seller's statements of fact about the business; the disclosure letter lists the exceptions, and warranty and indemnity (W&I) insurance can cover breaches.\nConditions: approvals that must come before completion, such as merger control, which is why signing and completion are often months apart.\nMaterial adverse change (MAC): lets the buyer walk away if the target suffers a serious, lasting setback before completion.\nDeal protection: a no-shop stops the target seeking rival offers; a break fee compensates a bidder if the deal fails for set reasons."},
    {"kind": "example", "text": "A buyer agrees a headline price of US$600m, cash-free and debt-free, with a working capital peg of US$60m.\nAt completion the target has US$150m of debt, US$40m of cash and US$52m of working capital.\nEquity price = 600 − 150 + 40 + (52 − 60) = US$482m."},
    {"kind": "watch", "text": "Warranties aren't a guarantee of value. Claims are limited by caps, thresholds and what was disclosed, so a known risk is better handled with a specific indemnity or a lower price."},
    {"check": "mna-05"},
    {"section": "7. Public deals and separations", "added": "2026-11-30"},
    {"kind": "idea", "text": "Buying a listed company adds its own vocabulary: how the offer reaches shareholders, how a board can resist it, and how the market prices the chance it completes. Groups also shrink by separating businesses."},
    {"kind": "how", "title": "Public takeovers", "text": "Hostile bid: an offer made straight to shareholders, without the target board's support.\nTender offer: the bidder buys shares directly from shareholders, and each decides whether to sell. A merger is approved instead by a shareholder vote that binds everyone.\nDefences: some are built in before any bid (a staggered board, dual-class shares, a poison pill that dilutes a bidder past a set stake); others come after one, such as a white knight, a friendlier buyer. Under the UK Takeover Code, a board can't frustrate a bid without shareholder approval.\nMerger arbitrage: after a cash offer, the target's shares trade a little below the offer price. The spread pays for the risk that the deal fails and for the wait."},
    {"kind": "how", "title": "Separations", "text": "Spin-off: the parent gives a unit's shares to its own shareholders; no cash is raised.\nEquity carve-out: the parent sells a minority stake in a unit through an initial public offering (IPO), raising cash and keeping control.\nDivestiture: the business is sold outright to a buyer."},
    {"kind": "example", "text": "A cash offer of US$40 a share is announced, and the target's shares trade at US$38.\nThe spread is 2 ÷ 38 ≈ 5.3%. If completion is expected in six months, that's about 11% a year for taking the risk that the deal fails."},
    {"check": "mna-20"}
  ],
  "example": {
    "question": "A buyer trading at 18x earnings buys a target at 12x earnings, paying half in new shares and half with debt costing 5% after tax. Does the deal add to EPS?",
    "working": [
      "Earnings bought: 1 ÷ 12 = 8.33% of the price",
      "Cost: 50% × (1 ÷ 18) + 50% × 5% = 2.78% + 2.50% = 5.28%",
      "8.33% is more than 5.28%"
    ],
    "answer": "Yes, it's accretive: every US$100 paid buys US$8.33 of earnings for a cost of about US$5.28."
  },
  "source": [
    { "text": "Joshua Rosenbaum & Joshua Pearl, Investment Banking: Valuation, LBOs, M&A, and IPOs (Wiley): the sell-side and buy-side M&A chapters", "url": "https://www.wiley.com/en-us/Investment+Banking%3A+Valuation%2C+LBOs%2C+M%26A%2C+and+IPOs%2C+3rd+Edition-p-9781119706182" },
    { "text": "IFRS Foundation: IFRS 3 Business Combinations (the purchase price allocation and goodwill)", "url": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-3-business-combinations/" },
    { "text": "The Takeover Panel: the UK Takeover Code", "url": "https://www.thetakeoverpanel.org.uk/the-code" },
    { "text": "US Securities and Exchange Commission, Investor.gov: tender offer", "url": "https://www.investor.gov/introduction-investing/investing-basics/glossary/tender-offer" }
  ],
  "widget": {
    "type": "accretion",
    "values": {
      "acqPE": 18,
      "tgtPE": 12,
      "stock": 0.5,
      "kd": 0.05
    }
  },
  "widgets": [
    { "type": "goodwill", "values": { "price": 700, "book": 370, "writeUp": 120, "t": 0.25 } }
  ]
});
