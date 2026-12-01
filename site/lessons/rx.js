// Lesson: Restructuring. Status "draft": written by Claude, to be reviewed; change to "reviewed" once checked.
// Fields: method (sections { section } and labelled blocks { kind, title?, text, note?, numbered? }, in the order of Lessons.ORDER), example (question, working steps, answer), source (a list of { text, optional url }), widget (interactive "Try it").
Lessons.add("rx", {
  "status": "draft",
  "summary": [
    "Value is shared by priority, and the class where it runs out (the fulcrum) usually swaps its debt for most of the new equity.",
    "Out of court, waivers, amend-and-extends, buybacks and exchange offers buy time, but they bind only the creditors who agree.",
    "In a US Chapter 11 case the business keeps trading under a stay while creditors vote on a plan by class; the court can impose it on a class that votes no.",
    "In the UK, schemes and restructuring plans bind dissenting creditors through class votes; a plan can even override a whole class if it's no worse off."
  ],
  "method": [
    {"section": "1. Who gets paid first", "added": "2026-12-01"},
    {"kind": "idea", "text": "When a company can't pay its debts, its value is shared out by priority: secured lenders first, up to the value of their collateral, then unsecured creditors, then subordinated debt, and shareholders last. Each class must be paid in full before the next gets anything: the absolute priority rule."},
    {"kind": "formula", "title": "Recovery of a class", "text": "Recovery = {{value left after senior classes // the class's claim}}", "note": "Capped at 100%. Value = what the restructured business is worth (its enterprise value), after the costs of the process."},
    {"kind": "how", "title": "Finding the fulcrum", "text": "Line the claims up by rank, then take each one off the value in turn.\nThe class where the value runs out, so it's only partly repaid, is the fulcrum security.\nClasses above it are covered in full; classes below it are out of the money."},
    {"kind": "read", "title": "What each class ends up with", "text": "Above the fulcrum: repaid, or left in place on their old terms.\nThe fulcrum: swaps its claim for most of the new equity, because its recovery now depends on how the business does next.\nBelow it: little or nothing, though they may get a small stake or warrants so they don't fight the plan.\nDistressed investors: buy the fulcrum cheaply to end up owning the company, a loan-to-own strategy."},
    {"kind": "example", "text": "A company is worth US$600m. It owes US$400m of secured loans and US$300m of unsecured bonds.\nSecured: 400 ÷ 400 = 100%, leaving 600 − 400 = US$200m.\nUnsecured: 200 ÷ 300 = 67%, so the bonds are the fulcrum and would take most of the equity.\nShareholders: nothing is left, so they're wiped out."},
    {"kind": "watch", "text": "The fulcrum depends on the valuation, so each side argues for the value that suits it. Senior lenders push for a low one, to take more of the equity themselves; junior creditors push for a high one, to stay in the money. In the example, at US$750m the bonds would be repaid in full and US$50m would be left for the shareholders."},
    {"check": "rx-why-01"},
    {"section": "2. Buying time out of court", "added": "2026-12-01"},
    {"kind": "idea", "text": "Trouble usually shows first as cash running short or a broken covenant. Before going to court, a company tries to fix its debts by agreement: quicker and cheaper, but binding only on the creditors who sign."},
    {"kind": "how", "title": "First steps", "text": "Cash forecast: a rolling 13-week forecast of cash in and out, week by week, showing when cash runs out and which levers buy time.\nCovenant breach: an event of default. Lenders could demand repayment, but usually waive the breach or reset the covenant in return for a fee and a higher margin.\nStandstill: lenders agree not to enforce for a set period while a deal is negotiated."},
    {"kind": "how", "title": "Fixing the debt", "text": "Amend-and-extend: lenders push out maturities in return for a higher margin or a fee.\nBuyback below par: the company buys its bonds in the market for less than face value, retiring debt at a discount.\nExchange offer: holders swap their bonds for new ones, often secured or longer-dated but with a lower face value.\nDebt-for-equity swap: creditors exchange their claims for shares, cutting the debt and diluting or wiping out the shareholders."},
    {"kind": "read", "title": "When creditors turn on each other", "text": "Uptier: a majority of lenders uses its voting rights to swap into new debt that ranks ahead of the lenders left out.\nDrop-down: valuable assets move to a subsidiary outside the lenders' security, where they back new debt.\nBoth exploit loose loan documents to favour one group of creditors over another, so they often end in court."},
    {"kind": "example", "text": "A company has US$400m of unsecured bonds due next year that it can't refinance. It offers new secured bonds due in five years, at 75 per 100 of face value.\nHolders of 85% accept: US$340m of old bonds becomes 340 × 0.75 = US$255m of new bonds.\nThe other US$60m stays as it is, so debt falls from US$400m to 255 + 60 = US$315m, and next year's maturity drops from US$400m to US$60m."},
    {"kind": "watch", "text": "Holdouts are the weak point: anyone who doesn't accept keeps the old terms, and if the company then repays them in full and on time, holding out paid off. So exchanges come with exit consents, where accepting holders vote to strip the covenants from the old bonds, and a minimum take-up below which the deal doesn't go ahead. If too many still refuse, the company turns to a court process that can bind them."},
    {"kind": "practice", "text": "Courts have started to push back on aggressive deals: in Serta Simmons (2024), a US appeals court ruled that an uptier breached the company's loan agreement."},
    {"check": "rx-why-02"},
    {"section": "3. Chapter 11 in the US", "added": "2026-12-01"},
    {"kind": "idea", "text": "Chapter 11 of the US Bankruptcy Code keeps the business running while a plan restructures its debts; Chapter 7 liquidates it, with a trustee selling the assets. Restructuring makes sense only when the business is worth more running than sold off."},
    {"kind": "formula", "title": "Liquidation value", "text": "Liquidation value = each asset × its expected recovery − wind-down costs", "note": "The best-interests test: every creditor who votes against a plan must get at least what it would in a Chapter 7 liquidation."},
    {"kind": "how", "title": "From filing to emergence", "numbered": true, "text": "Filing: the automatic stay stops creditors enforcing claims, seizing collateral or suing.\nFirst days: management stays in charge as debtor in possession, and the court approves debtor-in-possession (DIP) financing: new money that ranks ahead of existing claims.\nDuring the case: the company can reject costly contracts and leases, and sell assets in a Section 363 sale, free of liens, where secured lenders can credit bid the debt they're owed instead of cash.\nVote: creditors vote by class; a class accepts with two-thirds of the amount and more than half the number of claims voting.\nConfirmation: the court checks that the plan passes the best-interests test and is feasible (unlikely to be followed by another restructuring). A class that votes no can be crammed down, as long as the absolute priority rule is respected for it."},
    {"kind": "read", "title": "Speeding it up", "text": "Restructuring support agreement (RSA): key creditors sign up to back a plan before the filing.\nPre-packaged case: the votes are collected before the filing too, so the case can take weeks rather than many months."},
    {"kind": "example", "text": "In a liquidation, a retailer's cash of US$20m would be worth 100%, receivables of US$100m 80%, stock of US$150m 50% and stores and equipment of US$200m 25%. Wind-down costs are US$25m.\nLiquidation value = 20 + 80 + 75 + 50 − 25 = US$200m.\nSecured lenders owed US$150m are paid in full, leaving US$50m for US$250m of unsecured claims: 20%.\nThe plan offers unsecured creditors 30%, so it passes the best-interests test, even for those who vote against it."},
    {"kind": "watch", "text": "Payments made just before the filing can be reversed. A payment to an unsecured creditor in the 90 days before filing (one year for an insider) can be clawed back as a preference and shared among all creditors, unless it was made in the ordinary course of business."},
    {"check": "rx-16"},
    {"section": "4. UK and Europe: schemes and restructuring plans", "added": "2026-12-01"},
    {"kind": "idea", "text": "In England, two court procedures under the Companies Act 2006 can bind creditors who vote against a deal: the scheme of arrangement (Part 26) and the restructuring plan (Part 26A, added in 2020 for companies in financial difficulty). Creditors vote in classes of people with similar rights, then the court decides whether to sanction the deal."},
    {"kind": "formula", "title": "Voting thresholds: schemes and plans", "text": "Scheme: in every class, a majority in number of those voting, holding at least 75% of the value voting\nRestructuring plan: at least 75% of the value voting in a class, with no headcount test", "note": "Once sanctioned, the deal binds every creditor in the class, including those who voted against it or didn't vote."},
    {"kind": "how", "title": "Cross-class cram-down", "text": "A restructuring plan, unlike a scheme, can bind a whole class that votes against it if two conditions are met:\nNo worse off: no one in that class is worse off than in the relevant alternative, whatever would most likely happen if the plan failed, often an administration.\nA class in the money approves: at least one class that would be paid, or has a genuine economic interest, in that alternative voted for the plan."},
    {"kind": "read", "title": "Administration and pre-packs", "text": "Administration: an insolvency practitioner takes control, creditors can't enforce, and the business or its assets are usually sold.\nPre-pack: the sale is agreed before the administrator is appointed and completed straight after, which keeps customers and staff. Since 2021, a sale to connected parties, such as the old managers, needs creditor approval or an independent evaluator's report."},
    {"kind": "read", "title": "UK versus US", "text": "Benchmark: the US best-interests test compares each creditor with a Chapter 7 liquidation; the UK compares the dissenting class with the relevant alternative, which can be a sale of the business as a going concern rather than a break-up.\nRanking: a US cram-down must follow the absolute priority rule. The UK has no fixed rule like it."},
    {"kind": "example", "text": "Under a plan, unsecured creditors get 12% of their claims; in the relevant alternative, an administration, they'd get 5%. They vote 60% in favour by value, short of 75%. The secured lenders, repaid in full in that administration, vote 90% in favour.\nNo worse off: 12% beats 5%. A class in the money approved. Both conditions hold, so the court can bind the unsecured creditors despite their no vote."},
    {"kind": "watch", "text": "Meeting both conditions doesn't guarantee sanction. With no fixed ranking rule, the court checks how fairly the plan shares out the value it creates: in Adler (2024), the Court of Appeal set aside a plan that treated noteholders of equal rank differently. Creditors who'd share equally in the relevant alternative should normally share equally under the plan, unless there's a good reason not to."},
    {"kind": "practice", "text": "London: Virgin Atlantic used the first restructuring plan in 2020, and Thames Water's 2025 plan was sanctioned over the objections of junior creditors, then upheld on appeal.\nEurope: the EU Restructuring Directive (2019/1023) brought in similar plans, with classes and cross-class cram-down: Germany's 2021 restructuring law, France's accelerated safeguard, reformed in 2021, and Italy's crisis code, in force since 2022."},
    {"check": "rx-why-03"}
  ],
  "example": {
    "question": "A restructured company is worth US$700m. It owes US$400m of senior secured loans, US$500m of senior unsecured notes and US$150m of subordinated notes. What does each class recover?",
    "working": [
      "Secured: repaid in full, US$400m; US$300m is left",
      "Unsecured: US$300m of US$500m = 60% recovery",
      "Subordinated: nothing left, so 0%"
    ],
    "answer": "100%, 60% and 0%. The unsecured notes are the fulcrum security and would likely take the equity."
  },
  "source": [
    { "text": "United States Courts: Chapter 11, Bankruptcy Basics", "url": "https://www.uscourts.gov/services-forms/bankruptcy/bankruptcy-basics/chapter-11-bankruptcy-basics" },
    { "text": "United States Courts: Chapter 7, Bankruptcy Basics", "url": "https://www.uscourts.gov/services-forms/bankruptcy/bankruptcy-basics/chapter-7-bankruptcy-basics" },
    { "text": "US Court of Appeals for the Fifth Circuit: the Serta Simmons uptier judgment (2024)", "url": "https://www.ca5.uscourts.gov/opinions/pub/23/23-20181-CV0.pdf" },
    { "text": "Companies Act 2006, Part 26: schemes of arrangement (legislation.gov.uk)", "url": "https://www.legislation.gov.uk/ukpga/2006/46/part/26" },
    { "text": "Companies Act 2006, Part 26A: restructuring plans and cross-class cram-down (legislation.gov.uk)", "url": "https://www.legislation.gov.uk/ukpga/2006/46/part/26A" },
    { "text": "The 2021 regulations on pre-pack sales to connected parties (legislation.gov.uk)", "url": "https://www.legislation.gov.uk/uksi/2021/427/contents" },
    { "text": "Court of Appeal of England and Wales: the Adler restructuring plan judgment (2024)", "url": "https://caselaw.nationalarchives.gov.uk/ewca/civ/2024/24" },
    { "text": "Court of Appeal of England and Wales: the Thames Water restructuring plan judgment (2025)", "url": "https://caselaw.nationalarchives.gov.uk/ewca/civ/2025/475" },
    { "text": "EU Restructuring Directive 2019/1023 (eur-lex.europa.eu)", "url": "https://eur-lex.europa.eu/eli/dir/2019/1023/oj" }
  ],
  "widget": {
    "type": "recovery",
    "values": {
      "ev": 700,
      "sec": 400,
      "uns": 500,
      "sub": 150
    }
  }
});
