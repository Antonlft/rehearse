// Lesson: Accounting & statements. Status "reviewed": written by Claude, checked by the site owner on 2026-11-29.
// Fields: method (sections { section } and labelled blocks { kind, title?, text, note? }, in the order of Lessons.ORDER), example (question, working steps, answer), source (text, optional url), widget (interactive "Try it").
Lessons.add("acc", {
  "status": "reviewed",
  "newQuestions": "2026-11-24",
  "summary": [
    "The three statements link up: net income starts the cash flow statement, and closing cash and retained earnings carry into the balance sheet.",
    "When depreciation rises, profit falls but cash rises by depreciation × the tax rate, because the extra charge saves tax.",
    "Deferred tax appears when the accounts and the tax rules disagree on timing. It moves tax between years; it doesn't remove it.",
    "How a stake is accounted for depends on control: control means full consolidation, significant influence means the equity method."
  ],
  "method": [
    {"section": "How the statements link"},
    {"kind": "idea", "text": "The three statements are linked: net income from the income statement starts the cash flow statement, and closing cash and retained earnings carry into the balance sheet."},
    {"kind": "formula", "title": "Operating cash flow (indirect method)", "text": "Operating cash flow = net income + depreciation and other non-cash costs − increase in working capital\nWorking capital = receivables + inventory − payables"},
    {"kind": "how", "text": "Non-cash items such as depreciation are added back and working capital changes adjusted to reach operating cash flow. Closing cash goes to the balance sheet, and net income flows into retained earnings within equity.\nShare issue: cash and equity rise by the amount raised. The nominal value goes to share capital, the rest of the price to share premium (US: additional paid-in capital)."},
    {"kind": "example", "text": "Net income of US$50m, depreciation of US$20m and US$10m more inventory: operating cash flow = 50 + 20 − 10 = US$60m.\nRetained earnings rise by the US$50m of net income (less any dividend), and closing cash carries to the balance sheet."},
    {"check": "acc-03"},
    {"section": "The depreciation test"},
    {"kind": "formula", "title": "Cash effect of depreciation", "text": "Change in cash = depreciation × tax rate", "note": "Net income falls by depreciation × (1 − tax rate)."},
    {"kind": "how", "text": "Under International Financial Reporting Standards (IFRS), depreciation spreads an asset's cost over its useful life (IAS 16, the International Accounting Standard on property, plant and equipment); it isn't a cash payment. Higher depreciation lowers profit and tax, so cash rises by the tax saved, property, plant and equipment (PP&E) falls by the depreciation, and equity falls by the after-tax amount."},
    {"kind": "read", "text": "The balance sheet still balances: assets fall by the depreciation less the tax saved, and equity falls by the same after-tax amount."},
    {"kind": "example", "text": "Depreciation rises by US$10m and the tax rate is 25%.\nIncome statement: pre-tax profit falls by US$10m, and net income by US$7.5m.\nCash flow: net income −7.5, plus the US$10m added back, so cash rises by US$2.5m, the tax saved."},
    {"check": "acc-07"},
    {"section": "Deferred tax"},
    {"kind": "how", "text": "Deferred tax (IAS 12) appears when the accounts and the tax return recognise the same item in different years. If tax depreciation runs ahead of book depreciation, the company pays less tax now and more later: a deferred tax liability."},
    {"kind": "example", "text": "An asset costs US$100m. The accounts depreciate it by US$20m a year; the tax rules allow US$50m in year 1.\nYear 1: taxable profit is US$30m lower than in the accounts, so at 25% the company pays US$7.5m less tax now and records a US$7.5m deferred tax liability, which unwinds as the tax allowances run out."},
    {"kind": "watch", "text": "Tax losses carried forward, called net operating losses (NOLs) in the US, create a deferred tax asset only if future taxable profit to use them is probable. Deferred taxes move tax between years; they don't remove it."},
    {"check": "acc-18"},
    {"section": "Groups: consolidation and the equity method"},
    {"kind": "idea", "text": "How a stake is accounted for depends on control, not on the share of profits.\nControl: full consolidation. Significant influence or joint control: the equity method."},
    {"kind": "how", "text": "Control: power over the company, usually more than 50% of the votes (IFRS 10). Votes and other rights count, not the share of profits.\nSignificant influence: presumed from 20% of the votes, unless shown otherwise (IAS 28), for example through a seat on the board.\nJoint control: key decisions need every partner's agreement, as in a 50/50 joint venture (IFRS 11).\nFull consolidation: add 100% of the subsidiary's revenue, costs, assets and debt, then show the part owned by outside shareholders as a non-controlling interest (NCI).\nEquity method: one line for the stake in non-current assets, and one line for the share of net income, usually below operating profit."},
    {"kind": "example", "text": "A parent owns 60% of a subsidiary that earns US$40m: it consolidates all US$40m and shows US$16m of it as belonging to non-controlling interests.\nWith a 30% stake and significant influence instead, it books one line: its share of the profit, US$12m."},
    {"kind": "practice", "text": "Interviewers often ask for the method at 60%, 30% and a 50/50 joint venture.\nName the test first (control, significant influence, joint control), then the method."},
    {"check": "acc-16"},
    {"section": "Returns and value creation"},
    {"kind": "idea", "text": "Returns tell a second story: debt can lift the return on equity (ROE) without the business creating any value.\nValue is created only when the after-tax return on capital beats the weighted average cost of capital (WACC), the return lenders and shareholders require together."},
    {"kind": "formula", "title": "Return on equity and leverage", "text": "ROCE = {{EBIT // book equity + net debt}}\nROE = {{net income // book equity}}\nROE = (1 − tax rate) × [ROCE + (ROCE − interest rate) × {{net debt // book equity}}]", "note": "ROCE (return on capital employed) is a pre-tax measure; capital employed is also often measured as total assets less current liabilities. ROE is after tax, so the formula takes tax off at the end."},
    {"kind": "formula", "title": "Economic value added (EVA)", "text": "EVA = after-tax operating profit − WACC × capital employed\nAfter-tax operating profit = EBIT × (1 − tax rate)", "note": "A positive EVA means the business earns more than its capital costs. WACC is an after-tax rate, so it's set against profit after tax."},
    {"kind": "read", "text": "ROCE above the interest rate: debt lifts ROE, because each borrowed dollar earns more than it costs.\nPositive EVA: the business earns more than its capital costs, so it creates value.\nNegative working capital: in a subscription business, customers pay upfront and fund growth."},
    {"kind": "example", "text": "ROCE is 10%, debt costs 6% before tax and the tax rate is 25%.\nLower debt: net debt is 0.5x equity, so ROE = 75% × (10% + 4% × 0.5) = 9.0%.\nHigher debt: net debt is 1.5x equity, so ROE = 75% × (10% + 4% × 1.5) = 12.0%."},
    {"kind": "watch", "text": "A higher ROE isn't proof of value creation. In the example, ROE rises from 9% to 12% only because there's more debt. Shareholders now carry more risk and require a higher return, so the shares aren't necessarily worth more."},
    {"check": "acc-30"},

    {"section": "Leases under IFRS 16", "added": "2026-12-16"},
    {"kind": "idea", "text": "Under IFRS 16, a company that rents its shops or offices shows the leases on its balance sheet: a right-of-use asset and a lease liability."},
    {"kind": "how", "text": "Rent no longer appears as an operating cost. It's replaced by depreciation of the asset and interest on the liability, both below EBITDA. So EBITDA rises, and net debt rises by the lease liability."},
    {"kind": "read", "text": "Compare like with like. Under US GAAP, operating lease costs stay in operating costs, so EBITDA stays lower. Either put leases in both companies' net debt and use EBITDA before rent, or leave them out of both."},
    {"kind": "example", "text": "A retailer pays US$10m of rent a year on leases worth US$80m. Under IFRS 16, EBITDA rises by US$10m and net debt by US$80m. The cash it pays doesn't change."},
    {"check": "acc-11"},

    {"section": "Goodwill", "added": "2026-12-16"},
    {"kind": "idea", "text": "When a buyer pays more than the fair value of a target's net assets, the excess is recorded as goodwill: what it paid for the brand, the staff, the customers and the expected synergies."},
    {"kind": "formula", "title": "Goodwill", "text": "Goodwill = price paid − fair value of the net assets acquired"},
    {"kind": "how", "text": "Under IFRS, goodwill isn't amortised. It's tested for impairment at least once a year, and written down if the business is worth less than its book value."},
    {"kind": "example", "text": "A buyer pays US$600m for a company whose net assets are worth US$450m at fair value: goodwill is US$150m.\nIf the business later disappoints and goodwill is written down by US$50m, net income falls by US$50m, but no cash leaves the company."},
    {"kind": "watch", "text": "An impairment says the price paid was too high. It doesn't change future cash flows, so it says little about today's value."},
    {"check": "acc-10"},

    {"section": "Deferred revenue", "added": "2026-12-16"},
    {"kind": "idea", "text": "When customers pay before the service is delivered, the cash arrives now but the revenue is earned later."},
    {"kind": "how", "text": "The payment is recorded as deferred revenue, a liability: the company owes the service. Each month, part of it moves into revenue as the service is delivered."},
    {"kind": "read", "text": "A growing subscription business collects cash ahead of revenue. Its working capital can be negative, which here is a strength, not a warning."},
    {"kind": "example", "text": "A customer pays US$12,000 on 1 October for a year's subscription. At 31 December the company has earned US$3,000 of revenue, and US$9,000 sits as deferred revenue."},
    {"check": "acc-35"}
  ],
  "example": {
    "question": "Depreciation rises by US$20 and the tax rate is 25%. What happens to net income, cash, PP&E and equity?",
    "working": [
      "Income statement: pre-tax profit −20, tax −5, net income −15",
      "Cash flow: net income −15, add back depreciation +20, so cash +5",
      "Balance sheet: cash +5 and PP&E −20, so assets −15; equity (retained earnings) −15"
    ],
    "answer": "Net income −US$15, cash +US$5, PP&E −US$20, equity −US$15: both sides of the balance sheet fall by 15."
  },
  "source": [
    { "text": "IFRS Foundation: IAS 16 Property, Plant and Equipment", "url": "https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/" },
    { "text": "IFRS Foundation: IAS 7 Statement of Cash Flows", "url": "https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/" },
    { "text": "IFRS Foundation: IAS 12 Income Taxes", "url": "https://www.ifrs.org/issued-standards/list-of-standards/ias-12-income-taxes/" },
    { "text": "IFRS Foundation: IFRS 10 Consolidated Financial Statements", "url": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-10-consolidated-financial-statements/" },
    { "text": "IFRS Foundation: IFRS 11 Joint Arrangements", "url": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-11-joint-arrangements/" },
    { "text": "IFRS Foundation: IAS 28 Investments in Associates and Joint Ventures", "url": "https://www.ifrs.org/issued-standards/list-of-standards/ias-28-investments-in-associates-and-joint-ventures/" }
  ],
  "widget": {
    "type": "depreciation",
    "values": {
      "d": 20,
      "t": 0.25
    }
  }
});
