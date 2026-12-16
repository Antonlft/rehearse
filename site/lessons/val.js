// Lesson: Valuation. Status "reviewed": written by Claude, checked by the site owner on 2026-11-30.
// Fields: method (sections { section } and labelled blocks { kind, title?, text, note? }, in the order of Lessons.ORDER), example (question, working steps, answer), source (text, optional url), widget (interactive "Try it"), widgets (optional extra ones).
Lessons.add("val", {
  "status": "reviewed",
  "newQuestions": "2026-11-24",
  "summary": [
    "Enterprise value (EV) is the whole business's value to all investors; equity value is what's left for shareholders after debt and other claims.",
    "Match each multiple to the right value: EV with figures before interest, such as operating profit; equity value with figures after interest, such as net income.",
    "Value per share uses diluted shares: in-the-money options add only the shares their exercise cash can't buy back.",
    "Cross-check a discounted cash flow (DCF): its terminal value should imply a multiple close to similar companies' multiples."
  ],
  "method": [
    {"section": "From enterprise value to equity value"},
    {"kind": "idea", "text": "Enterprise value (EV) is the value of the operating business to all capital providers; equity value is the part that belongs to shareholders.\nTo go from one to the other, deduct the claims of others, such as debt and non-controlling interests (NCI), and add back cash and non-operating assets."},
    {"kind": "formula", "title": "Enterprise value to equity value", "text": "Equity value = EV − debt + cash − preferred shares − NCI − pension deficit + associates\nPension deficit after tax = (obligation − plan assets) × (1 − tax rate)\nValue per share = {{equity value // diluted shares}}", "note": "NCI = the part of subsidiaries owned by outsiders. Associates = minority stakes (usually 20–50%) the company holds in other businesses, which EV leaves out; other non-operating assets are added the same way."},
    {"kind": "read", "text": "Defined-benefit plan: the employer promises the pension, so a shortfall is debt-like.\nDefined-contribution plan: the employer only pays contributions, already in operating costs, so nothing is deducted."},
    {"kind": "example", "text": "A defined-benefit pension: obligation US$500m, plan assets US$380m, tax 25%. Deficit = 500 − 380 = US$120m; after tax = 120 × (1 − 25%) = US$90m, deducted like debt."},
    {"check": "val-why-01"},
    {"section": "Matching value, earnings and cash flows", "added": "2026-11-30"},
    {"kind": "idea", "text": "Every measure belongs to someone. Figures before interest belong to all capital providers and go with EV; figures after interest belong to shareholders and go with equity value.\nThe same rule pairs each cash flow with its discount rate."},
    {"kind": "formula", "title": "Multiples and net debt", "text": "EV multiple = {{EV // revenue, EBITDA or EBIT}}\nP/E = {{share price // EPS}} = {{equity value // net income}}\nNet debt = debt − cash", "note": "EPS = earnings per share."},
    {"kind": "formula", "title": "Free cash flow to the firm (FCFF) and to equity (FCFE)", "text": "FCFF = EBIT × (1 − tax rate) + depreciation and amortisation − capex − increase in working capital\nFCFE = FCFF − interest × (1 − tax rate) + net borrowing\nFCFE = net income + depreciation and amortisation − capex − increase in working capital + net borrowing", "note": "Net borrowing = new debt raised − debt repaid. Discount FCFF at the weighted average cost of capital (WACC) to get EV; discount FCFE at the cost of equity to get equity value."},
    {"kind": "how", "text": "EV multiples: use measures before interest, such as revenue, EBITDA (earnings before interest, tax, depreciation and amortisation) or EBIT (earnings before interest and tax).\nEquity multiples: use measures after interest, such as net income, so the price/earnings ratio (P/E).\nDiscounted cash flow (DCF): FCFF, also called unlevered free cash flow, discounted at the WACC gives EV. Bridge it to equity value, then divide by the diluted share count."},
    {"kind": "example", "text": "EBIT is US$100m, tax 25%, depreciation and amortisation US$20m, capex US$30m, and working capital rises by US$5m.\nFCFF = 100 × 75% + 20 − 30 − 5 = US$60m, discounted at the WACC.\nWith interest of US$10m and net borrowing of US$5m, FCFE = 60 − 10 × 75% + 5 = US$57.5m, discounted at the cost of equity."},
    {"kind": "watch", "text": "Don't mix the pairs. FCFE is already after interest and debt repayments, so discounting it at the WACC, or deducting net debt from the result, counts the debt twice. EV ÷ net income is the same mistake with multiples."},
    {"check": "val-26"},
    {"section": "Diluted shares"},
    {"kind": "formula", "title": "Treasury stock method", "text": "Net new shares = options − {{options × exercise price // share price}}", "note": "The treasury stock method, for in-the-money options."},
    {"kind": "how", "text": "Diluted shares add every claim that will become a share. In-the-money options are assumed exercised, and the proceeds buy back shares at the current price, so only the difference is new. Out-of-the-money options add nothing, restricted stock units (RSUs) add one share each, and an in-the-money convertible adds its shares and stops counting as debt."},
    {"kind": "example", "text": "10m options at US$25 with shares at US$40 bring in US$250m, which buys back 6.25m shares: 3.75m net new shares."},
    {"check": "val-19"},
    {"section": "Cross-checks"},
    {"kind": "formula", "title": "Gordon growth terminal value", "text": "Terminal value = {{final-year FCF × (1 + g) // WACC − g}}\nImplied exit multiple = {{terminal value // final-year EBITDA}}\nEV = present value of each year's FCF + present value of the terminal value", "note": "FCF = unlevered free cash flow; g = long-run growth, below the WACC. The terminal value is discounted from the final year, like that year's cash flow."},
    {"kind": "formula", "title": "Price/earnings-to-growth (PEG) ratio", "text": "PEG = {{P/E // expected EPS growth in %}}", "note": "Growth goes in as a number of percentage points: 15% growth means dividing by 15."},
    {"kind": "example", "text": "A DCF gives a terminal value of US$2,000m on final-year EBITDA of US$100m: an implied exit multiple of 20x.\nIf similar companies trade at 9–11x, the growth rate or WACC is probably too aggressive."},
    {"kind": "watch", "text": "The terminal value is often most of a DCF's value, so check what it implies. An exit multiple far from peers' multiples means the growth rate or WACC is out of line."},
    {"kind": "practice", "text": "Calendarise: restate peers' figures to the same 12 months before comparing multiples.\nPEG: below about 1.0 is often read as cheap for the growth, above as expensive.\nCapital-heavy businesses: compare EV/(EBITDA − capex) or EV/EBIT, since EBITDA ignores the investment needed.\nPrivate companies: apply a discount for lack of marketability, often 20–30%."},
    {"check": "val-25"},
    {"section": "Reading sensitivity tables"},
    {"kind": "idea", "text": "A sensitivity table shows how the answer changes when two inputs move at once: one down the rows, one across the columns, with the base case in the middle."},
    {"kind": "how", "text": "Read across a row to see the effect of the column input alone; read down a column for the row input.\nCompare like with like: a 0.5-point step and a 1-point step aren't comparable.\nFind the breakeven: the cells where the answer crosses a target (for example a 20% IRR) show how much room a deal has."},
    {"kind": "read", "text": "If values change faster towards one corner, the answer is non-linear in that direction.\nIn a DCF, value climbs steeply as WACC approaches the growth rate; in an LBO, each extra turn of entry multiple costs less IRR as the price rises."},
    {"kind": "example", "text": "Base case: free cash flow of US$60m, WACC 8% and growth 2%, so value = 60 ÷ 6% = US$1,000m.\nWACC up half a point: to 8.5%, the gap widens to 6.5% and value falls to US$923m (−77).\nWACC down half a point: to 7.5%, the gap narrows to 5.5% and value rises to US$1,091m (+91).\nSame-size steps, but value rises more than it falls, because the gap is what you divide by. Growth up half a point gives the same US$1,091m: only the gap between WACC and growth counts."},
    {"kind": "watch", "text": "Check the base-case cell matches the model, and that the ranges are realistic.\nExample: with 2% growth, EV = FCF ÷ (WACC − g) doubles when WACC falls from 6% to 4%, so a table running WACC down to 3% shows absurd values."},
    {"kind": "practice", "text": "Describe the table before quoting numbers: what's on each axis, where the base case is, and which input moves the answer most."},
    {"check": "val-39"},
    {"section": "Choosing the method", "added": "2026-11-24"},
    {"kind": "idea", "text": "No single method fits every company. Use the one whose inputs you can trust for this business, then cross-check it with another."},
    {"kind": "formula", "title": "Dividend discount model (Gordon growth)", "text": "Value per share = {{next year's dividend // cost of equity − growth}}", "note": "The dividend discount model (DDM) with steady growth. Dividends go to shareholders, so discount them at the cost of equity, never the WACC."},
    {"kind": "how", "text": "Steady, predictable cash flows:\n• A DCF, cross-checked with trading multiples.\nLoss-making but growing fast:\n• Revenue multiples against peers growing at a similar rate, or multiples of profit a few years out, with a long-horizon DCF as a check.\nNo revenue yet:\n• Recent funding rounds, deals for similar start-ups, and a target exit value discounted back at a high required return.\nBanks and steady dividend payers:\n• A DDM, plus price to tangible book value for banks.\nFailing, or worth more broken up:\n• A liquidation value, as a floor."},
    {"kind": "example", "text": "A steady dividend payer will pay US$1.50 a share next year, growing 2% a year, and its cost of equity is 8%.\nValue per share = 1.50 ÷ (8% − 2%) = US$25.00."},
    {"kind": "watch", "text": "Shareholders' equity on the balance sheet isn't a valuation: it records past costs and leaves out the brands and know-how a company built itself. A company that borrowed to buy back shares can even have negative book equity and a healthy share price."},
    {"check": "val-42"},
    {"section": "Tech and recurring-revenue (SaaS) companies", "added": "2026-11-24"},
    {"kind": "idea", "text": "Software sold as a subscription (software as a service, SaaS) earns revenue that repeats every year its customers stay. Its value depends on how much recurring revenue it has, how well it keeps and grows its customers, and what it costs to win new ones."},
    {"kind": "formula", "title": "Retention", "text": "Net revenue retention (NRR) = {{starting ARR + upsells − downgrades − departures // starting ARR}}\nARR = MRR × 12\nChurn rate = {{customers (or revenue) lost in the year // customers (or revenue) at the start}}", "note": "Annual recurring revenue (ARR) is the yearly value of the subscriptions in force; MRR = monthly recurring revenue. New customers are left out of NRR."},
    {"kind": "formula", "title": "Unit economics", "text": "Customer acquisition cost (CAC) = {{sales and marketing spend // new customers won}}\nCAC payback (months) = {{CAC // monthly revenue per customer × gross margin}}\nCustomer lifetime value (CLV) = {{annual revenue per customer × gross margin // annual churn rate}}", "note": "CAC is repaid from gross profit, after the costs of serving the customer. A CLV of about 3x the CAC or more is usually judged healthy."},
    {"kind": "formula", "title": "Rule of 40", "text": "Revenue growth % + profit margin % ≥ 40%", "note": "The profit margin is the EBITDA or free cash flow margin."},
    {"kind": "how", "text": "Read the measures together: growth is worth more when part of it comes from existing customers (NRR above 100%) and when new customers pay back their CAC quickly.\nValuation: while EBITDA is small or negative, value is set with multiples of EV to ARR or to revenue, taken from peers with similar growth and retention, cross-checked with a long-horizon DCF."},
    {"kind": "example", "text": "A company starts the year with US$100m of ARR. Its customers add US$15m through upsells and cut US$3m, customers paying US$7m leave, and new customers add US$25m.\nNRR = (100 + 15 − 3 − 7) ÷ 100 = 105%. ARR ends at US$130m: 30% growth, of which 5 points came from existing customers.\nIt spent US$20m winning 400 customers, so CAC = US$50,000. Each pays US$5,000 a month at an 80% gross margin, so payback = 50,000 ÷ 4,000 = 12.5 months."},
    {"kind": "watch", "text": "Check what's inside ARR: one-off set-up fees, consulting and hardware don't recur and shouldn't be there.\nUnder IFRS 15, revenue is earned as the service is delivered, so a year paid upfront first sits as a contract liability (deferred revenue). In a growing company, bookings and billings run ahead of revenue.\nLifetime value rests on the churn assumption: losing 20% of revenue a year means customers last about five years, not ten."},
    {"check": "val-52"},

    {"section": "Growth needs reinvestment", "added": "2026-12-16"},
    {"kind": "idea", "text": "A company can't grow for free: to grow its profit, it has to reinvest part of it."},
    {"kind": "formula", "title": "Reinvestment rate", "text": "Reinvestment rate = {{growth rate // return on new capital}}\nFree cash flow = after-tax operating profit × (1 − reinvestment rate)"},
    {"kind": "read", "text": "The higher the return on new capital, the less needs reinvesting for the same growth, so more is left as cash. Growth adds value only when the return on new capital beats the cost of capital."},
    {"kind": "example", "text": "Growth of 3% at a 12% return on new capital needs 3% ÷ 12% = 25% of after-tax operating profit reinvested. With US$100m of profit, free cash flow is US$75m."},
    {"kind": "watch", "text": "A terminal value that assumes growth while capex only matches depreciation assumes growth for free, and overstates value."},
    {"check": "val-67"}
  ],
  "example": {
    "question": "A business is worth US$1,500m (EV). It has debt of US$450m, cash of US$120m, non-controlling interests of US$70m, a stake in an associate worth US$30m and 100m diluted shares. What is it worth per share?",
    "working": [
      "Net debt = 450 − 120 = US$330m",
      "Equity value = 1,500 − 330 − 70 + 30 = US$1,130m",
      "Per share = 1,130 ÷ 100 = US$11.30"
    ],
    "answer": "US$11.30 per share."
  },
  "source": [
    { "text": "Koller, Goedhart & Wessels (McKinsey & Company), Valuation: Measuring and Managing the Value of Companies" },
    { "text": "Aswath Damodaran's valuation notes, New York University's Stern School of Business (NYU Stern)", "url": "https://pages.stern.nyu.edu/~adamodar/" },
    { "text": "IFRS Foundation: IFRS 15 Revenue from Contracts with Customers", "url": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/" },
    { "text": "Andreessen Horowitz (a16z): 16 Startup Metrics (ARR, churn, CAC, lifetime value, bookings and revenue)", "url": "https://a16z.com/16-startup-metrics/" },
    { "text": "Brad Feld: The Rule of 40% for a Healthy SaaS Company", "url": "https://feld.com/archives/2015/02/rule-40-healthy-saas-company/" }
  ],
  "widget": {
    "type": "evBridge",
    "values": {
      "ev": 1500,
      "debt": 450,
      "cash": 120,
      "nci": 70,
      "pref": 0,
      "assoc": 30
    }
  },
  "widgets": [
    { "type": "dilutedShares", "values": { "price": 40, "strike": 25, "opts": 10, "basic": 200 } }
  ]
});
