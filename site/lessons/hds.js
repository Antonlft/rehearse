// Lesson: Hospitality & living deal structuring. Status "draft": written by Claude, to be reviewed; change to "reviewed" once checked.
// Fields: method (sections { section } and labelled blocks { kind, title?, text, note? }, in the order of Lessons.ORDER), example (question, working steps, answer), source (text, optional url), widget (interactive "Try it").
Lessons.add("hds", {
  "status": "draft",
  "summary": [
    "A sale process widens interest, then narrows it, and buyers judge a hotel on its last 12 months' trading and forward bookings.",
    "An asset deal buys the property; a share deal buys the company that owns it, with less tax to pay but its liabilities and untaxed gains included.",
    "A sale-and-leaseback raises cash at a price of rent ÷ yield, but the rent must stay affordable for the operator.",
    "Joint ventures pay the operating partner a promote above a hurdle; the capital stack runs from cheap senior debt to expensive equity."
  ],
  "method": [
    {"section": "The sale process"},
    {"kind": "idea", "text": "A sell-side process widens interest, then narrows the field."},
    {"kind": "how", "text": "An anonymous teaser, a non-disclosure agreement (NDA), an information memorandum, first-round indicative bids, then a shortlist that gets access to the virtual data room (the contracts, accounts, surveys and leases online) for due diligence, binding bids, and finally the purchase agreement."},
    {"kind": "read", "text": "Buyers look past the last audited accounts to the last 12 months' trading and the forward bookings: a hotel's earnings can change within a year, and the bookings show where they're heading."},
    {"kind": "example", "text": "Selling a hotel: a teaser goes to 80 investors, 30 sign a confidentiality agreement and get the information memorandum, 10 make first bids, 4 enter the data room, and 2 make final bids."},
    {"kind": "practice", "text": "Several hotels sold together can fetch more than the sum of their separate values, a portfolio premium: large investors pay for instant scale. When few buyers can write so big a cheque, it can turn into a discount."},
    {"check": "hds-02"},

    {"section": "Asset deal or share deal", "added": "2026-12-16"},
    {"kind": "idea", "text": "A buyer can buy the property itself (an asset deal) or the company that owns it, often a special purpose vehicle (SPV) set up to hold one property (a share deal)."},
    {"kind": "how", "text": "In the UK, an asset deal pays Stamp Duty Land Tax (SDLT) of about 5%, while a share deal pays 0.5% stamp duty on the shares. But a share deal brings the company's history with it: its liabilities, its contracts, and any gain built up because the property's tax base is below its value, which is taxed if the SPV later sells the property."},
    {"kind": "read", "text": "So the seller asks more for a share deal, and the buyer asks for a discount for the untaxed gain it inherits and covers the rest with warranties and indemnities."},
    {"kind": "example", "text": "On a US$100m hotel, about US$5m of SDLT against US$0.5m of stamp duty saves the buyer about US$4.5m. If the SPV also carries a US$20m untaxed gain, taxed at 25% on a future sale, the buyer will want part of that US$5m off the price."},
    {"kind": "watch", "text": "For a company that holds one property, the price usually starts from the agreed property value and is adjusted for the company's cash, debt and other balances on completion day (completion accounts). The alternative is a locked box: the price is fixed from a past balance sheet, with no adjustment after, and the seller promises no value leaks out (no dividends or unusual payments) until completion."},
    {"check": "hds-why-01"},

    {"section": "The operator, the brand and the staff", "added": "2026-12-16"},
    {"kind": "idea", "text": "A hotel's value depends on who runs it and on what terms, not only on its trading."},
    {"kind": "how", "text": "A long management contract that can't be ended ties any buyer to the current operator and its fees. Hotel groups that would put in their own brand are shut out, so fewer buyers compete and the price is usually lower. A hotel sold with vacant possession (no operator or brand in place) is open to every buyer."},
    {"kind": "read", "text": "In a UK asset deal of an operating hotel, the staff move to the buyer automatically, on their existing terms, under the Transfer of Undertakings (Protection of Employment) rules (TUPE). The buyer takes on their contracts and many of the liabilities attached, so employment due diligence matters."},
    {"kind": "example", "text": "Two identical hotels are for sale. One is free of any contract; the other has 15 years left on a management contract that can't be ended. Five hotel groups bid for the first; for the second, only the investors happy to keep that operator bid, and the price is lower."},
    {"check": "hds-08"},

    {"section": "Sale-and-leaseback", "added": "2026-12-16"},
    {"kind": "idea", "text": "An owner-operator sells its hotel to an investor and leases it back, raising cash while keeping the business."},
    {"kind": "formula", "title": "Rent and price", "text": "Rent = {{EBITDAR // rent cover}}\nPrice = {{rent // yield}}", "note": "EBITDAR is earnings before interest, tax, depreciation, amortisation and rent: what the operator has to pay the rent from."},
    {"kind": "read", "text": "A higher rent raises the price, but it lowers rent cover and leaves the operator less room in a bad year. Investors price that risk with a higher yield."},
    {"kind": "example", "text": "EBITDAR of US$15m and a 2.5x rent cover allow rent of US$15m ÷ 2.5 = US$6m.\nAt a 6.5% yield, the price is US$6m ÷ 6.5% ≈ US$92m."},
    {"check": "hds-13"},

    {"section": "Joint ventures and the promote", "added": "2026-12-16"},
    {"kind": "idea", "text": "In a joint venture (JV), a capital partner puts in most of the equity, and an operating partner runs the project for a share of the profit above a hurdle: the promote."},
    {"kind": "how", "text": "Profits are shared in line with the equity each partner put in until the project reaches a hurdle return, set as an internal rate of return (IRR). Above it, the operating partner's share jumps."},
    {"kind": "example", "text": "Equity is 80% from the capital partner and 20% from the operating partner, with a 10% IRR hurdle and a 40% promote.\nThe project makes US$50m of profit, US$30m of it up to the hurdle. The operating partner gets 20% × 30 + 40% × 20 = US$14m, against US$10m without the promote."},
    {"kind": "watch", "text": "The promote applies only to the profit above the hurdle, not to the whole profit."},
    {"check": "hds-why-02"},

    {"section": "Forward funding and forward purchase", "added": "2026-12-16"},
    {"kind": "idea", "text": "An investor can commit to a building, such as a student housing scheme, before it's built."},
    {"kind": "how", "text": "In forward funding, the investor buys the site and funds construction as it goes, and the developer earns a fixed profit. In a forward purchase, the investor agrees the price now but pays on completion, so the developer funds the building works itself."},
    {"kind": "read", "text": "Forward funding puts the investor's money at risk during construction, so it pays a lower price (a higher yield). A forward purchase leaves that risk with the developer, so the price is usually higher."},
    {"kind": "example", "text": "A US$60m scheme: under forward funding, the investor pays US$15m for the site now and US$45m in stages over two years of building. Under a forward purchase, it pays the agreed price when the building is complete."},
    {"check": "hds-11"},

    {"section": "The capital stack"},
    {"kind": "formula", "title": "Blended cost of the capital stack", "text": "Blended cost = senior debt % × its cost + mezzanine % × its cost + equity % × its cost", "note": "Each % is that layer's share of the total funding. 60% senior at 6%, 15% mezzanine at 11% and 25% equity at 15% gives 3.6% + 1.65% + 3.75% = 9.0%."},
    {"kind": "how", "text": "The capital stack shows who funds a deal and in what order they're repaid: senior debt (cheapest, repaid first, sized as a share of the property's value: the loan-to-value, or LTV), mezzanine, preferred equity, then common equity (most expensive, first to lose)."},
    {"kind": "example", "text": "60% senior debt at 6%, 15% mezzanine at 11% and 25% equity targeting 18%:\nblended cost = 0.60 × 6% + 0.15 × 11% + 0.25 × 18% = 3.6% + 1.65% + 4.5% = 9.75%."},
    {"check": "hds-12"}
  ],
  "example": {
    "question": "A US$100m acquisition is funded with 55% senior debt at 6%, 15% mezzanine at 11% and 30% equity targeting 15%. What are the blended cost of debt and the overall cost of capital?",
    "working": [
      "Debt: (55% × 6% + 15% × 11%) ÷ 70% = (3.30% + 1.65%) ÷ 70% = 7.07%",
      "Overall: 3.30% + 1.65% + 30% × 15% = 3.30% + 1.65% + 4.50% = 9.45%"
    ],
    "answer": "7.07% on the debt and 9.45% overall: the mezzanine takes leverage to 70%, at a cost well above the senior loan."
  },
  "source": {
    "text": "Brueggeman & Fisher, Real Estate Finance and Investments (McGraw-Hill)"
  },
  "widget": {
    "type": "capitalStack",
    "values": {
      "sen": 0.55,
      "ks": 0.06,
      "mez": 0.15,
      "km": 0.11,
      "ke": 0.15
    }
  }
});
