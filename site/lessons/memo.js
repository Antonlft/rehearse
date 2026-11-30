// Lesson: Information & investment memos. Status "draft": written by Claude, to be reviewed; change to "reviewed" once checked.
// Fields: method (sections { section } and labelled blocks { kind, title?, text, note? }, in the order of Lessons.ORDER), example (question, working steps, answer), source (text, optional url), widget (interactive "Try it"), widgets (optional extra ones).
Lessons.add("memo", {
  "status": "draft",
  "newQuestions": "2026-11-26",
  "summary": [
    "Two documents share the name: the bank's information memorandum (IM) sells a company to buyers; a fund's investment memo asks its investment committee (IC) to approve a deal.",
    "An IM opens with the key investment highlights, then proves each one: market, business model, customers, team, growth plan and financials. It never states a price.",
    "An investment memo puts the recommendation first, then sets management's plan against the fund's own, more cautious case, with returns, risks and how each risk is limited.",
    "Both stand or fall on evidence: every claim backed by a number, figures that match the model and due diligence, and risks stated plainly."
  ],
  "method": [
    {"section": "1. Two documents called IM"},
    {"kind": "idea", "text": "An information memorandum is written by the seller's adviser to make buyers bid. An investment memo is written by a buyer's deal team to win its own investment committee's approval. The first argues for the company; the second decides whether to back it, and at what price."},
    {"kind": "how", "text": "Information memorandum: written by the sell-side bank with the company's management, sent to buyers once they sign a non-disclosure agreement (NDA), usually 40 to 80 pages. Buyers use it to make an indicative, non-binding offer. In the US it's often called a confidential information memorandum (CIM).\nInvestment memo: written by the fund's deal team for its investment committee (IC), first before an indicative offer, then updated before the binding offer. It ends with a request: approve the deal on these terms, or pass."},
    {"kind": "example", "text": "One fact, as each document puts it:\nInformation memorandum: \"Revenue grew 18% last year, driven by strong demand for the core product.\"\nInvestment memo: \"Revenue grew 18%, but 7 points came from a small acquisition in March. Organic growth was 11%, in line with the market, and our case assumes 9%.\""},
    {"kind": "watch", "text": "Don't treat the information memorandum as fact. Its figures come from management and its job is to sell, so the buyer tests each highlight with its own due diligence, the vendor due diligence (VDD) reports and meetings with management before it goes into the investment memo."},
    {"check": "memo-01"},
    {"section": "2. Building an information memorandum"},
    {"kind": "idea", "text": "The information memorandum tells the company's equity story: why the business is worth owning and why it will keep growing. The highlights come first, and every later section proves one of them."},
    {"kind": "how", "title": "Opening", "text": "Disclaimer and contacts: confidentiality, no promise that the figures are complete, and who to call at the bank.\nExecutive summary: the company on one page, its key figures and 4 to 6 key investment highlights."},
    {"kind": "how", "title": "The business", "text": "Market: size, growth, trends, competitors and where the company sits among them.\nOffer and business model: what it sells, to whom, and how much of its revenue recurs.\nCustomers: how many, how concentrated, how long they stay, and the revenue bridge (new, kept and lost customers).\nOperations and technology: suppliers, sites, systems and what a rival would find hard to copy.\nTeam: management's track record, headcount and environmental, social and governance (ESG) commitments."},
    {"kind": "how", "title": "The numbers", "text": "Growth strategy: the levers in the business plan and how much each one adds.\nFinancials: past results, current trading, the business plan and the bridge from reported to adjusted EBITDA.\nAppendices: legal structure, the detailed plan and a quality of earnings (QoE) summary."},
    {"kind": "read", "text": "A highlight is only as strong as its proof.\nMarket leader: needs a market share and a ranking.\nRecurring revenue: needs the share of revenue under contract and how much of it customers renew.\nStrong growth: needs the growth rate and where it came from (price, volume, new customers or acquisitions)."},
    {"kind": "example", "text": "Before: \"Loyal customers.\"\nAfter: \"The top 20 customers have stayed 9 years on average, and 92% of last year's revenue came from customers already active the year before.\"\nThe customers section then shows the revenue bridge behind those two numbers."},
    {"kind": "watch", "text": "No price and no valuation: the seller wants buyers to say what the company is worth.\nOne set of numbers: the information memorandum, the business plan model and the VDD must match, or buyers stop trusting all three."},
    {"check": "memo-06"},
    {"section": "3. Building an investment memo"},
    {"kind": "idea", "text": "An investment memo answers one question for the committee: should we invest, on what terms, and what could go wrong? Every part of it supports or tests that recommendation."},
    {"kind": "how", "title": "The case for the deal", "text": "Executive summary: the deal, the price and the fund's cheque, the thesis in 3 to 5 points, the returns and the recommendation.\nCompany and market: shorter than in the information memorandum, in the fund's own view.\nValue creation plan: the levers the fund will pull (new markets, pricing, add-on acquisitions) and why it's the right owner."},
    {"kind": "how", "title": "The numbers", "text": "Financials: past results, quality of earnings, current trading, then management's case against the fund's case.\nValuation and structure: entry multiple, sources and uses of funds, who owns what, the management package and the exit route.\nReturns: multiple of invested capital (MOIC) and internal rate of return (IRR) in each case, with sensitivities."},
    {"kind": "how", "title": "The risks and the decision", "text": "Risks and mitigants: each main risk with what limits it, often with a one-page view of strengths, weaknesses, opportunities and threats (SWOT).\nDue diligence: what the financial, legal, tax, commercial and ESG work found, and what's still open.\nRecommendation: the decision asked for and the terms it depends on, with the detail in appendices."},
    {"kind": "read", "text": "Management's case is the seller's business plan. The fund's case cuts what it can't yet prove: usually slower growth, smaller margin gains or fewer acquisitions. The committee wants the deal to work in the fund's case."},
    {"kind": "example", "text": "Management plans EBITDA growth of 15% a year, including three acquisitions. The fund's case keeps 8% organic growth and only the one acquisition already under negotiation.\nThe memo shows 3.0x MOIC in management's case and 2.2x in the fund's case, and recommends the deal because 2.2x still beats the fund's 2.0x target."},
    {"kind": "watch", "text": "A risk without a mitigant isn't analysis. \"Customer concentration\" must come with what limits it: contract length, a lower multiple, or part of the price paid only if targets are met (an earn-out)."},
    {"check": "memo-why-01"},
    {"section": "4. Writing it so it convinces"},
    {"kind": "idea", "text": "Readers skim, so put the answer first and the proof after. Someone who stops after the first page should know the deal, the price, the thesis and the recommendation."},
    {"kind": "how", "text": "Lead with the conclusion, then three to five reasons, each with its evidence.\nMake each claim testable: a number, a source and a date, not an adjective.\nKeep facts, management's claims and your own view apart, and say which is which.\nUse one source of numbers: every figure ties back to the model, so a change in the model changes the document.\nShow what breaks the case: how returns move with the exit multiple and with growth, and what the downside looks like."},
    {"kind": "example", "text": "A weak memo opens: \"Founded in 1998, the company has grown into a well-known regional chain of dental clinics…\" The price is on page 9 and the recommendation on page 24.\nA strong one opens: \"We recommend bidding up to US$480m (9.6x EBITDA). In our case the deal returns 2.3x (18% a year) against a 2.0x target, built on 12 clinics already signed and a fragmented market to buy into. The main risk is dentists leaving; the top 20 are tied in for four years.\""},
    {"kind": "watch", "text": "More proof isn't always better. A memo that shows every figure hides the three that decide the deal. Keep the body to what could change the committee's mind, put the rest in appendices, and name the weakest point yourself: the committee's job is to find it, and it trusts a team that got there first."},
    {"kind": "practice", "text": "Interviewers ask \"What goes into an information memorandum?\" or \"How would you structure an investment memo?\". Give the structure in order, then say what the reader is looking for in each part."},
    {"check": "memo-23"}
  ],
  "example": {
    "question": "A fund can buy a company with US$50m of EBITDA at 10x, with debt of 5x EBITDA. Management's plan grows EBITDA 12% a year for 5 years; the fund's case uses 7%. Exit at 10x after 5 years. For simplicity, ignore fees and debt repayment. What does each case return, and what should the investment memo recommend if the fund's target is 2.0x?",
    "working": [
      "Entry: price = 10 × 50 = US$500m; debt = 5 × 50 = US$250m; fund's equity = 500 − 250 = US$250m",
      "Management's case: EBITDA in year 5 = 50 × 1.12^5 = US$88.1m; exit value = 10 × 88.1 = US$881m; equity = 881 − 250 = US$631m",
      "MOIC = 631 ÷ 250 = 2.5x; IRR = 2.5^(1/5) − 1 ≈ 20%",
      "Fund's case: EBITDA in year 5 = 50 × 1.07^5 = US$70.1m; exit value = US$701m; equity = 701 − 250 = US$451m",
      "MOIC = 451 ÷ 250 = 1.8x; IRR = 1.8^(1/5) − 1 ≈ 12.5%",
      "The fund's case misses 2.0x. Equity that would give 2.0x = 451 ÷ 2 = US$226m, so price = 226 + 250 = US$476m, about 9.5x EBITDA"
    ],
    "answer": "Management's case returns 2.5x (about 20% a year), the fund's case only 1.8x (about 12.5%). The memo should lead with the fund's case and recommend bidding no more than about 9.5x EBITDA, or show what else (debt repayment, a proven lever) closes the gap."
  },
  "source": [
    { "text": "Mergers & Inquisitions: what's in a confidential information memorandum (CIM)", "url": "https://mergersandinquisitions.com/confidential-information-memorandum/" },
    { "text": "Financial Edge: the confidential information memorandum", "url": "https://www.fe.training/free-resources/investment-banking/confidential-information-memorandum/" },
    { "text": "Euronext: information memorandum (IM)", "url": "https://www.corporatesolutions.euronext.com/glossary/information-memorandum-im" },
    { "text": "Carta: investment memos in private funds", "url": "https://carta.com/uk/en/learn/private-funds/management/portfolio-management/investment-memo/" },
    { "text": "Stanford Long-Term Investing and Addepar: investment memos and decision-making", "url": "https://longterminvesting.stanford.edu/sites/g/files/sbiybj23856/files/media/file/addepar-investment-memos-and-decision-making.pdf" },
    { "text": "Street of Walls: the private equity investment process", "url": "https://streetofwalls.com/finance-training-courses/private-equity-training/private-equity-investment-process/" }
  ]
});
