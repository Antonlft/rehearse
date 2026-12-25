// Lesson: Real estate valuation. Status "draft": written by Claude, to be reviewed; change to "reviewed" once checked.
// Fields: method (sections { section } and labelled blocks { kind, title?, text, note? }, in the order of Lessons.ORDER), example (question, working steps, answer), source (text, optional url), widget (interactive "Try it"), widgets (optional extra ones).
Lessons.add("rev", {
  "status": "draft",
  "newQuestions": "2026-12-25",
  "summary": [
    "Property is valued on its net operating income: value = NOI ÷ yield, so values fall when yields rise.",
    "Price per key or per bed is a cross-check, not a valuation.",
    "Real estate investment trusts (REITs) are valued on net asset value and on funds from operations (FFO), which adds back property depreciation.",
    "A hotel is valued on earnings after fees and a furniture, fixtures and equipment (FF&E) reserve, at a higher yield than a let building."
  ],
  "method": [
    {"section": "Valuing a property"},
    {"kind": "idea", "text": "Income-producing property is valued on its net operating income (NOI): rent less the owner's non-recoverable operating costs, before financing. The rate used is called the yield; \"cap rate\" (capitalisation rate), the US term, means the same thing."},
    {"kind": "formula", "title": "Value, exit value and yield shifts", "text": "Value = {{NOI // yield}}\nExit value = {{next year's NOI // exit yield}}\nChange in value = {{old yield // new yield}} − 1", "note": "A 5% yield is a 20x multiple."},
    {"kind": "how", "text": "A discounted cash flow (DCF) valuation projects about 10 years of NOI and adds an exit value: the next year's NOI ÷ an exit yield."},
    {"kind": "read", "text": "Small yield moves cause big value changes, especially at low yields: value changes by old yield ÷ new yield − 1."},
    {"kind": "example", "text": "NOI of US$6m at a 4% yield is worth US$150m.\nIf the yield rises to 4.25%, value falls to US$6m ÷ 4.25% ≈ US$141.2m: about 6% less for a quarter-point move."},
    {"kind": "watch", "text": "Price per key, per bed or per square foot (price ÷ area: US$40m for 50,000 sq ft is US$800 per sq ft) is a cross-check against similar sales, not a valuation."},
    {"kind": "practice", "text": "Hotels are valued on EBITDA (earnings before interest, tax, depreciation and amortisation) after a reserve for furniture, fixtures and equipment (FF&E), at a higher yield because the income is operational."},
    {"check": "rev-06"},

    {"section": "Which yield? Initial, net and reversionary", "added": "2026-12-25"},
    {"kind": "idea", "text": "A yield compares a year's income with a price, so always ask which income and which price."},
    {"kind": "formula", "title": "Three property yields", "text": "Initial yield = {{current net rent // price}}\nNet initial yield = {{current net rent // price + buying costs}}\nReversionary yield = {{market rent // price}}"},
    {"kind": "how", "text": "Buying costs are transfer tax plus agents' and lawyers' fees: about 6.8% of the price for a large UK commercial building. The market rent is what the space would let for today. When it's above the current rent, the property is 'reversionary': income should rise at the next rent review or letting."},
    {"kind": "example", "text": "A property costs US$45m. Its net rent is US$2.7m a year and its market rent US$3.15m.\nInitial yield = 2.7 ÷ 45 = 6.0%, and reversionary yield = 3.15 ÷ 45 = 7.0%.\nWith 6.8% of buying costs, the buyer pays US$48.06m in all, so the net initial yield is 2.7 ÷ 48.06 = 5.6%."},
    {"kind": "watch", "text": "The higher reversionary yield is a possibility, not income: it depends on the rent really rising to the market level."},
    {"check": "rev-11"},

    {"section": "What moves a yield", "added": "2026-12-25"},
    {"kind": "idea", "text": "A yield is the price of risk and growth. Income that is safer, or expected to grow faster, earns a lower yield, so a higher price."},
    {"kind": "how", "text": "Tenant and lease: a strong tenant on a long lease lowers the yield; a weak tenant or a short lease raises it.\nOwnership: a freehold lasts for ever. Under a ground lease, the building goes back to the landowner when the lease ends, and ground rent is often due until then, so the yield is higher and lenders are more cautious."},
    {"kind": "example", "text": "Two shops each earn US$2m a year. One is let for 20 years to a large supermarket group and sells at a 5% yield: US$40m. The other has 3 years left with a small local chain and sells at 8%: US$25m."},
    {"check": "rev-why-01"},

    {"section": "The return: income, growth and the exit", "added": "2026-12-25"},
    {"kind": "idea", "text": "An investor earns the yearly income plus any change in value by the time of the sale."},
    {"kind": "formula", "title": "Return before debt", "text": "Yearly return ≈ initial yield + yearly income growth", "note": "Works when the exit yield equals the yield paid, so value grows in line with income."},
    {"kind": "read", "text": "A higher exit yield cuts the sale price and pulls the return below that sum; a lower one lifts it."},
    {"kind": "example", "text": "A property is bought at a 4.5% yield and its income grows 3% a year: the return is about 7.5%.\nIf it's sold after 10 years at 5.0% instead of 4.5%, the sale price is 10% lower and the return falls to about 6.6% a year."},
    {"kind": "practice", "text": "Valuers often set the exit yield 0.25–0.5 points above the yield paid, because the building will be older by then."},
    {"check": "rev-37"},

    {"section": "Three ways to value a building", "added": "2026-12-25"},
    {"kind": "idea", "text": "Income is the main approach for let property, but not every building earns rent."},
    {"kind": "how", "text": "Income: net rent ÷ yield, or a DCF. For anything let or run for profit.\nSales comparison: the prices of similar buildings sold recently. For houses and land, and as a cross-check elsewhere.\nCost: land value plus the cost of rebuilding, less wear. For buildings that rarely sell or earn rent."},
    {"kind": "example", "text": "A school stands on land worth US$10m, would cost US$60m to rebuild and is about 25% worn.\nCost approach: 10 + 60 − 25% × 60 = US$55m."},
    {"check": "rev-30"},

    {"section": "Valuing a hotel"},
    {"kind": "idea", "text": "A hotel is an operating business in a building: its value rests on the profit it earns from guests each night, not on a fixed rent.\nSo buyers value it on earnings after the costs an owner can't avoid, and cross-check the result per room."},
    {"kind": "formula", "title": "Income approach", "text": "Value = {{EBITDA after fees − FF&E reserve // cap rate}} − cost of the brand's required renovation\nPrice per key = {{value // rooms}}", "note": "EBITDA after fees = earnings after the operator's base and incentive fees and fixed charges such as insurance and property tax.\nFF&E reserve = usually about 4% of total revenue, set aside to replace furniture, fixtures and equipment.\nThe renovation a brand requires on a sale is a property improvement plan (PIP); the buyer pays for it, so it comes off the price."},
    {"kind": "how", "text": "Stabilise first: use the earnings the hotel makes when trading normally, not a year hit by renovation works or a recent opening.\nA 10-year discounted cash flow projects revenue per available room (RevPAR), costs and fees year by year, then adds an exit value: year-11 net earnings ÷ an exit cap rate.\nCross-check with price per key (value ÷ rooms) against recent sales of similar hotels."},
    {"kind": "read", "text": "The contract changes what's being valued.\nA hotel let on a long lease is valued on its rent: bond-like income, a lower cap rate.\nA managed or franchised hotel is valued on its trading profit: more volatile, so a higher cap rate, often 1–3 points above offices or logistics."},
    {"kind": "example", "text": "A 200-room hotel worth US$110m is US$550,000 per key.\nIf similar hotels have sold for US$350,000–400,000 a key, question the cap rate or the earnings before trusting the number."},
    {"kind": "watch", "text": "Don't capitalise earnings before the FF&E reserve: replacing rooms and equipment is a real, recurring cost.\nExample: EBITDA after fees US$10m, revenue US$30m, a 4% reserve of US$1.2m and an 8% cap rate. Value = 8.8 ÷ 8% = US$110m, not 10 ÷ 8% = US$125m."},
    {"check": "rev-33"},

    {"section": "Listed property: real estate investment trusts (REITs)"},
    {"kind": "formula", "title": "Net asset value (NAV) and funds from operations (FFO)", "text": "NAV per share = {{property value + cash − debt // shares}}\nFFO = net income + real estate depreciation − gains on property sales", "note": "Property value = NOI ÷ market cap rate. FFO is the REIT version of earnings; adjusted FFO (AFFO) also deducts recurring capex and straight-line rent."},
    {"kind": "how", "text": "US REITs must pay out at least 90% of their taxable income as dividends, so they trade on price to FFO (P/FFO) rather than price/earnings (P/E): depreciation on buildings that hold their value makes net income misleading. Analysts also watch same-store NOI growth: growth from properties owned in both periods, which leaves out what was simply bought."},
    {"kind": "read", "text": "A share price above NAV lets a REIT grow without hurting its holders: new shares sold at US$11 buy property worth US$11, when each existing share holds only US$10 of NAV, so NAV per share rises. Below NAV, issuing shares lowers it, so REITs at a discount tend to sell assets or buy back shares instead."},
    {"kind": "example", "text": "NOI of US$60m at a 6% cap rate is worth US$1,000m. With US$400m of debt, US$20m of cash and 50m shares, NAV is US$12.40 a share; at a US$10.00 share price the stock trades at a 19% discount, implying a 6.8% cap rate."},
    {"kind": "practice", "title": "Europe", "text": "Where International Financial Reporting Standards (IFRS) hold property at fair value (IAS 40, the International Accounting Standard on investment property), as in Europe, listed companies report earnings and net tangible assets (NTA) as defined by the European Public Real Estate Association (EPRA) instead of FFO."},
    {"check": "rev-22"}
  ],
  "example": {
    "question": "An office earns NOI of US$6m and is valued at a 5.0% yield. Yields move out to 5.5%. What happens to its value?",
    "working": [
      "Before: 6 ÷ 5.0% = US$120.0m",
      "After: 6 ÷ 5.5% = US$109.1m",
      "Change: 5.0 ÷ 5.5 − 1 = −9.1%"
    ],
    "answer": "It falls by about US$10.9m (−9.1%), even though the rent hasn't changed."
  },
  "source": {
    "text": "Royal Institution of Chartered Surveyors (RICS), RICS Valuation – Global Standards (the 'Red Book')",
    "url": "https://www.rics.org/profession-standards/rics-standards-and-guidance/sector-standards/valuation-standards/red-book"
  },
  "widget": {
    "type": "yieldValue",
    "values": {
      "noi": 6,
      "y": 0.05,
      "shift": 0.005
    }
  },
  "widgets": [
    { "type": "reitNav", "values": { "noi": 60, "cap": 0.06, "debt": 400, "cash": 20, "shares": 50, "price": 10 } }
  ]
});
