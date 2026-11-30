// Lesson: Corporate finance. Status "draft": written by Claude, to be reviewed; change to "reviewed" once checked.
// Fields: method (sections { section } and labelled blocks { kind, title?, text, note? }, in the order of Lessons.ORDER), example (question, working steps, answer), source (text, optional url), widget (interactive "Try it").
Lessons.add("cf", {
  "status": "draft",
  "newQuestions": "2026-11-24",
  "summary": [
    "The weighted average cost of capital (WACC) is the return a company must earn for all its investors; the cost of equity comes from beta.",
    "Debt is cheaper than equity and its interest saves tax, but too much brings distress costs: that trade-off sets how much a company borrows.",
    "Paying cash out as a dividend or a buyback doesn't change shareholders' wealth on its own; tax, signals and flexibility separate the two.",
    "A project adds value only if its net present value (NPV) at the cost of capital is positive; the internal rate of return and payback can mislead."
  ],
  "method": [
    {"section": "1. The cost of capital (WACC)", "added": "2026-11-30"},
    {"kind": "idea", "text": "The weighted average cost of capital (WACC) is the return a company must earn for all its investors, lenders and shareholders together. It's the discount rate for unlevered free cash flow, and the hurdle any new investment has to clear."},
    {"kind": "formula", "title": "WACC", "text": "WACC = {{E // V}} × cost of equity + {{D // V}} × cost of debt × (1 − tax rate)\nV = E + D", "note": "E = market value of equity (share price × shares); D = market value of debt. The cost of debt is the yield the company would pay on new debt today, not the coupon on its old debt."},
    {"kind": "read", "text": "Debt is cheaper than equity: lenders are paid first, and interest is tax-deductible, so the cost of debt is taken after tax.\nThe weights use market values, not book values, because each investor's required return applies to what their stake is worth today."},
    {"kind": "example", "text": "Equity is 70% of the company's value, at a cost of 10.6%; debt is 30%, at 6% before a 25% tax rate.\nWACC = 70% × 10.6% + 30% × 6% × 0.75 = 7.42% + 1.35% ≈ 8.8%."},
    {"kind": "practice", "text": "A company whose return on invested capital (ROIC) stays above its WACC creates value with every dollar it reinvests; one earning less destroys value as it grows."},
    {"check": "cf-01"},
    {"section": "2. The cost of equity and beta", "added": "2026-11-30"},
    {"kind": "idea", "text": "Shareholders are paid last, so they want the highest return. The capital asset pricing model (CAPM) prices that return from a single measure of risk: beta."},
    {"kind": "formula", "title": "Capital asset pricing model (CAPM)", "text": "Cost of equity = risk-free rate + β × (expected market return − risk-free rate)\nEquity risk premium (ERP) = expected market return − risk-free rate", "note": "The equity risk premium is typically about 4–6% a year in the US. β (beta) measures how much the share moves with the market: 1.0 moves in line, 1.5 moves 50% more."},
    {"kind": "formula", "title": "Unlevering and relevering beta", "text": "Unlevered β = {{levered β // 1 + (1 − tax rate) × D/E}}\nRelevered β = unlevered β × (1 + (1 − tax rate) × D/E)", "note": "D/E = debt ÷ equity at market values: the peer's own when unlevering, your target when relevering."},
    {"kind": "how", "text": "Only market risk is paid: company-specific risk, such as a failed product launch, cancels out in a diversified portfolio, so investors aren't paid to bear it. Beta measures the part that can't be diversified away.\nBusiness risk sets the unlevered (asset) beta: cyclical sales and high fixed costs raise it.\nDebt adds financial risk on top: interest is fixed, so every swing in profit lands on the shareholders, and the levered beta rises."},
    {"kind": "example", "text": "Peers have an average levered beta of 1.1 at a D/E of 0.5, with a 25% tax rate: unlevered β = 1.1 ÷ (1 + 0.75 × 0.5) = 0.80.\nAt your target D/E of 0.25: relevered β = 0.80 × (1 + 0.75 × 0.25) = 0.95.\nWith a 4% risk-free rate and a 5.5% premium: cost of equity = 4% + 0.95 × 5.5% ≈ 9.2%."},
    {"kind": "watch", "text": "One company's raw beta is noisy, and it reflects that company's own debt. Averaging several peers' unlevered betas gives a steadier measure of business risk, and you relever at the debt the company will carry, not necessarily today's."},
    {"check": "cf-why-02"},
    {"section": "3. Capital structure: how much debt?", "added": "2026-11-30"},
    {"kind": "idea", "text": "Debt is cheaper and saves tax, but each extra dollar raises the risk of financial distress. The theories below explain where companies end up."},
    {"kind": "formula", "title": "Debt and value", "text": "Value with debt = value without debt + value of the tax shield − cost of financial distress\nValue of the tax shield (permanent debt) = tax rate × D", "note": "Permanent debt saves tax rate × interest every year; discounted at the cost of debt, that stream is worth tax rate × D."},
    {"kind": "read", "title": "Three theories", "text": "Modigliani–Miller: with no taxes or frictions, financing doesn't change value. Cheaper debt is offset by riskier, dearer equity, so WACC stays the same.\nTrade-off: the tax shield is weighed against expected distress costs (lost customers, fire sales, advisers' fees), which gives an optimal level of debt.\nPecking order: managers know more than investors, so they use retained cash first, then debt, and issue shares last, since an issue can signal the shares are overpriced."},
    {"kind": "example", "text": "A company has US$400m of permanent debt and a 25% tax rate: its tax shield is worth 25% × 400 = US$100m.\nBorrowing another US$200m would add US$50m of tax shield but raise expected distress costs by US$70m, so the extra debt would destroy US$20m of value."},
    {"kind": "watch", "text": "How much debt a company can carry depends on its business. With mostly fixed costs, a small fall in sales hits profit hard: with revenue of US$200m, fixed costs of US$120m and variable costs of 25% of revenue, EBIT is US$30m, and a 10% fall in revenue halves it to US$15m. Add a large interest bill to that and distress comes quickly."},
    {"check": "cf-10"},
    {"section": "4. Payout: dividends and buybacks", "added": "2026-11-30"},
    {"kind": "idea", "text": "Cash a company can't invest above its cost of capital belongs back with its shareholders. In perfect markets, how it's paid out doesn't change their wealth; in practice, tax, signals and flexibility decide."},
    {"kind": "how", "text": "Dividend: every shareholder gets cash, and the share price falls by about the dividend.\nBuyback: shareholders who sell get cash; those who stay each own a bigger slice of a smaller company."},
    {"kind": "read", "title": "What separates them", "text": "Tax: dividends are taxed for every holder, buybacks only for those who sell, and often at a lower rate.\nSignals: a dividend cut is read as bad news, so companies keep dividends steady and use buybacks for cash that may not recur.\nFlexibility: a buyback can be slowed or stopped quietly; a dividend is hard to cut."},
    {"kind": "example", "text": "A company worth US$2,400m has 80m shares at US$30 and returns US$240m. You own 1,000 shares.\nDividend: US$3 a share, so the price falls to US$27: 27,000 + 3,000 = US$30,000 in total.\nBuyback: 8m shares are bought at US$30; the company is worth US$2,160m over 72m shares, still US$30 each: your 1,000 shares are worth US$30,000."},
    {"kind": "watch", "text": "A buyback lifts earnings per share when the cash it uses earned little, but that alone isn't value: the company now holds less cash, so its earnings are riskier and its price-to-earnings multiple falls to match. Buying back above fair value hands value from the holders who stay to those who sell."},
    {"check": "cf-07"},
    {"section": "5. Judging investments: NPV, IRR and payback", "added": "2026-11-30"},
    {"kind": "idea", "text": "A project adds value if its cash flows, discounted at the cost of capital, are worth more than it costs. Other measures are shortcuts, and each can mislead."},
    {"kind": "formula", "title": "Net present value (NPV) and internal rate of return (IRR)", "text": "NPV = − cost + the sum, over every year t, of {{cash flow in year t // (1 + r)^t}}\nIRR = the rate r at which NPV = 0", "note": "Cash flow = the project's free cash flow; r = the WACC, or a rate that fits the project's own risk."},
    {"kind": "how", "text": "NPV: accept if it's positive; between projects that exclude each other, take the higher NPV.\nIRR: accept if it's above the cost of capital. Easy to compare, but it ignores the size of the project and can mislead when cash flows change sign more than once.\nPayback: the years until the cash flows repay the cost. Simple, but it ignores the time value of money and everything after payback; discounted payback fixes only the first problem."},
    {"kind": "example", "text": "A project costs US$100m and brings in US$30m a year for 5 years. At a 10% WACC, NPV = 30 × 3.791 − 100 = US$13.7m, so it adds value.\nIts IRR is about 15.2%, above the 10% cost of capital, and its payback is 100 ÷ 30 = 3.3 years."},
    {"kind": "watch", "text": "A high IRR isn't a large gain. Project A costs US$10m with an NPV of US$5m and an IRR of 40%; project B costs US$200m with an NPV of US$30m and an IRR of 18%. If only one can go ahead, B adds six times as much value."},
    {"kind": "practice", "text": "Working capital is part of the investment. The cash conversion cycle (days inventory + days receivables − days payables) measures how long cash stays tied up; a project that lengthens it needs more cash up front, which counts against its NPV."},
    {"check": "cf-09"}
  ],
  "example": {
    "question": "A company is 65% equity and 35% debt at market value. Its cost of equity is 12%, its pre-tax cost of debt 7% and its tax rate 21%. What is its WACC?",
    "working": [
      "Equity part: 65% × 12% = 7.80%",
      "Debt part: 35% × 7% × (1 − 21%) = 1.94%",
      "WACC = 7.80% + 1.94% = 9.74%"
    ],
    "answer": "About 9.7%."
  },
  "source": [
    { "text": "Aswath Damodaran (New York University's Stern School of Business): cost of capital data by industry", "url": "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/wacc.html" },
    { "text": "Aswath Damodaran: lecture notes on capital structure and dividend policy", "url": "https://pages.stern.nyu.edu/~adamodar/pdfiles/cfovhds/cfpacket2spr24.pdf" },
    { "text": "Franco Modigliani and Merton Miller (1958), The Cost of Capital, Corporation Finance and the Theory of Investment, American Economic Review", "url": "https://www.jstor.org/stable/1809766" },
    { "text": "Stewart Myers (1984), The Capital Structure Puzzle (National Bureau of Economic Research working paper)", "url": "https://www.nber.org/papers/w1393" },
    { "text": "Jonathan Berk and Peter DeMarzo, Corporate Finance (Pearson)" }
  ],
  "widget": {
    "type": "wacc",
    "values": {
      "we": 0.65,
      "ke": 0.12,
      "kd": 0.07,
      "t": 0.21
    }
  }
});
