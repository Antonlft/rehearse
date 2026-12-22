// Lesson: Property finance & rates. Status "draft": written by Claude, to be reviewed; change to "reviewed" once checked.
// Fields: method (sections { section } and labelled blocks { kind, title?, text, note? }, in the order of Lessons.ORDER), example (question, working steps, answer), source (text, optional url), widget (interactive "Try it").
Lessons.add("pf", {
  "status": "draft",
  "summary": [
    "Lenders size a loan with several tests (LTV, interest cover, debt service cover, debt yield) and lend the lowest result.",
    "The income tests use net operating income (NOI): rent less the owner's own costs, before financing.",
    "Leverage helps only while the property yields more than the debt costs.",
    "Higher rates hit twice: they shrink the loan the interest cover test allows, and they push yields up and values down."
  ],
  "method": [
    {"section": "Sizing a loan: four tests", "added": "2026-12-18"},
    {"kind": "idea", "text": "Property lenders size a loan using several tests and lend the lowest result: loan-to-value (LTV), interest cover ratio (ICR), debt service cover ratio (DSCR) and debt yield.\nThe income tests use net operating income (NOI): rent less the owner's operating costs."},
    {"kind": "formula", "title": "Debt ratios", "text": "LTV = {{loan // property value}}\nICR = {{NOI // annual interest}}\nDSCR = {{NOI // annual interest + principal repayments}}\nDebt yield = {{NOI // loan}}"},
    {"kind": "read", "text": "LTV caps the loan against the property's value; ICR and DSCR check that income covers the payments; debt yield shows the lender's return on income if it had to take the property. When valuation yields are low, LTV alone would let loans grow large against income, so the debt yield often binds."},
    {"kind": "example", "text": "A property worth US$100m earns NOI of US$6m, and debt costs 6%.\n60% LTV allows US$60m. Interest cover of 1.75x allows interest of 6 ÷ 1.75 = US$3.43m, so a loan of about US$57m. The lender offers the lower: about US$57m."},
    {"check": "pf-14"},

    {"section": "Leverage: positive and negative", "added": "2026-12-18"},
    {"kind": "idea", "text": "Debt lifts the return on equity only while the property earns more than the debt costs."},
    {"kind": "formula", "title": "Cash-on-cash return", "text": "Cash-on-cash return = {{NOI − interest // equity}}"},
    {"kind": "read", "text": "Leverage is positive when the property's yield is above the cost of debt, and negative when it's below: borrowing then lowers the return on equity."},
    {"kind": "example", "text": "A US$50m property bought at a 5% yield earns NOI of US$2.5m. A 60% loan (US$30m) at 6% costs US$1.8m a year, and the equity is US$20m.\nCash-on-cash = (2.5 − 1.8) ÷ 20 = 3.5%, below the 5% the property earns unlevered: negative leverage."},
    {"kind": "watch", "text": "Debt also magnifies changes in value. At 50% LTV, a 10% fall in the property's value cuts the equity by 20%, and the LTV rises to about 56%."},
    {"check": "pf-why-01"},

    {"section": "Floating rates, swaps and caps", "added": "2026-12-18"},
    {"kind": "idea", "text": "Many property loans float, especially in Europe: their rate moves with a benchmark. Borrowers fix or limit that cost with a swap or a cap."},
    {"kind": "formula", "title": "All-in rate", "text": "Floating: all-in rate = benchmark + margin\nSwapped: all-in rate = fixed swap rate + margin"},
    {"kind": "how", "text": "In a swap, the borrower pays a fixed rate and receives the floating benchmark, which cancels the benchmark on the loan. A cap pays out when the benchmark rises above a set strike, so the cost can't go above a ceiling. Lenders often require a cap to protect interest cover."},
    {"kind": "read", "text": "A swap has a value of its own. If rates have risen since it was signed, paying the old fixed rate is a bargain, and breaking it produces a gain; if rates have fallen, breaking it costs money."},
    {"kind": "example", "text": "A loan at the benchmark + 2.0% is swapped at a fixed 3.5%: the all-in rate is 5.5%, whatever the benchmark does.\nWith a cap at 5% instead, if the benchmark reaches 6%, the cap pays 1%, so the cost stops at 5% + 2.0% = 7.0%."},
    {"kind": "practice", "text": "The benchmarks are the Secured Overnight Financing Rate (SOFR) in the US and the Sterling Overnight Index Average (SONIA) in the United Kingdom."},
    {"check": "pf-06"},

    {"section": "Rising rates, covenants and refinancing", "added": "2026-12-18"},
    {"kind": "idea", "text": "Higher rates hit property twice: they cut interest cover, and they push yields up and values down."},
    {"kind": "how", "text": "Loans carry covenants, such as a maximum LTV and a minimum ICR. If a test is breached, the borrower usually has cure rights: within a set period it can pay down part of the loan, deposit cash or add security. At maturity, a lower value means a smaller new loan, and the owner has to fund the gap."},
    {"kind": "example", "text": "A property with NOI of US$4.5m has a US$50m floating-rate loan. At 5% all-in, interest is US$2.5m and the ICR is 1.8x; at 7%, interest is US$3.5m and the ICR falls to about 1.3x.\nAt maturity, the value has fallen from US$90m to US$75m. New lenders offer 60% LTV, or US$45m, so the owner must find US$5m to repay the old loan."},
    {"kind": "practice", "text": "Hotel loans come at lower LTVs and higher margins than loans on let property, because hotel income resets every night and swings with the economy."},
    {"check": "pf-why-02"}
  ],
  "example": {
    "question": "A property worth US$80m earns NOI of US$4.8m. The lender allows 65% LTV, a minimum ICR of 1.6x and a minimum 8% debt yield, at a 6.5% interest rate. What's the maximum loan?",
    "working": [
      "LTV test: 65% × 80 = US$52.0m",
      "ICR test: 4.8 ÷ 1.6 = US$3.0m of interest; ÷ 6.5% = US$46.2m",
      "Debt yield test: 4.8 ÷ 8% = US$60.0m",
      "The lowest is US$46.2m, so the ICR test binds"
    ],
    "answer": "US$46.2m (about 58% LTV): at today's rates it's the income, not the value, that limits the loan."
  },
  "source": {
    "text": "Bank of England, SONIA interest rate benchmark (and the Federal Reserve Bank of New York for SOFR); Brueggeman & Fisher, Real Estate Finance and Investments (McGraw-Hill)",
    "url": "https://www.bankofengland.co.uk/markets/sonia-benchmark"
  },
  "widget": {
    "type": "maxLoan",
    "values": {
      "value": 80,
      "noi": 4.8,
      "rate": 0.065,
      "ltv": 0.65,
      "icr": 1.6,
      "dy": 0.08
    }
  }
});
