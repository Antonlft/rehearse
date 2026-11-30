// Lesson: Deal terms & protections. Status "draft": written by Claude, to be reviewed; change to "reviewed" once checked.
// Fields: method (sections { section } and labelled blocks { kind, title?, text, note?, numbered? }, in the order of Lessons.ORDER), example (question, working steps, answer), source (text, optional url), widget (interactive "Try it"), widgets (optional extra ones).
Lessons.add("terms", {
  "status": "draft",
  "newQuestions": "2026-11-26",
  "summary": [
    "In the share purchase agreement (SPA), the seller promises facts about the business (warranties); the buyer can claim if they're untrue, within agreed limits.",
    "Issues the buyer already knows about aren't covered by warranties or insurance: they need a specific indemnity or a lower price.",
    "Between signing and completion the deal waits for approvals such as merger control, and the buyer mustn't take control before clearance.",
    "Managers invest for a large share of the upside (sweet equity) but lose part of it if they leave early; the shareholders' agreement sets who decides and who can sell."
  ],
  "method": [
    {"section": "1. Protecting the buyer in the SPA"},
    {"kind": "idea", "text": "The share purchase agreement shares out the risk of what the buyer doesn't know. The seller makes promises about the business, and both sides negotiate how much the buyer can claim if they turn out to be wrong."},
    {"kind": "how", "title": "What the seller promises", "text": "Warranties: statements of fact about the business (accounts, tax, contracts, staff, disputes). If one is untrue and the business is worth less, the buyer can claim.\nFundamental warranties: the seller owns the shares and has the power to sell them.\nDisclosure letter: lists the exceptions to the warranties; anything fairly disclosed can't be claimed for.\nSpecific indemnity: repays a named issue the buyer already knows about, dollar for dollar.\nNo leakage (locked box deals): any value the seller takes out after the locked box date, such as dividends or fees, is repaid dollar for dollar."},
    {"kind": "read", "title": "Limits on warranty claims", "text": "De minimis: any single claim below this size is ignored.\nBasket: claims count only once their total passes it. A threshold (tipping) basket then pays from the first dollar; a deductible pays only the part above it.\nCap: the most the seller pays. Up to the full price for fundamental warranties; for business warranties, often 10–20% of the price in the US and traditionally 50–100% in the UK.\nTime limit: usually 12 to 36 months; longer for tax and fundamental warranties.\nSpecific indemnities and leakage sit outside these limits."},
    {"kind": "example", "text": "A buyer pays US$100m. The basket is US$1m and valid warranty claims add up to US$1.6m.\nThreshold basket: the total passed US$1m, so the buyer recovers all US$1.6m.\nDeductible: the buyer recovers only 1.6 − 1.0 = US$0.6m."},
    {"kind": "watch", "text": "When a fund sells, it usually gives only the fundamental warranties, because it wants to hand the money back to its investors. The managers give the business warranties, and the buyer takes out warranty and indemnity (W&I) insurance to pay valid claims. The policy excludes anything the buyer already knew from due diligence."},
    {"check": "terms-why-01"},
    {"section": "2. From signing to completion"},
    {"kind": "idea", "text": "When approvals are needed, signing and completion can be weeks or months apart. The agreement sets what must happen before completion, how the business is run in the meantime and who bears the risk that the deal never completes."},
    {"kind": "how", "numbered": true, "text": "Signing: both sides sign the agreement; the price is fixed (a locked box) or set by a formula (completion accounts).\nFilings: the buyer notifies the merger control authorities, plus foreign investment screening, foreign subsidies (in the EU) or sector regulators, wherever the thresholds are met.\nReview: a first phase, then an in-depth second phase only if the authority has serious doubts about competition.\nInterim period: the seller runs the business as usual; major decisions need the buyer's consent.\nConditions met or waived: before the long-stop date, after which either side can walk away.\nCompletion: the price is paid, the shares change hands, the old debt is repaid and the agreed documents are delivered."},
    {"kind": "read", "text": "Conditions precedent: in a private equity deal, usually only the approvals the law requires. Sellers resist anything else.\nFinancing condition: rarely accepted. The buyer shows it has the money instead (certain funds, with signed commitment letters).\nMaterial adverse change (MAC) condition: rare in European private equity deals, more common with US buyers.\nHell or high water: the buyer commits to do whatever the authorities ask, even selling businesses, to get clearance. It moves the regulatory risk to the buyer."},
    {"kind": "example", "text": "A fund signs to buy a company. In the European Union (EU), the first phase of merger review lasts 25 working days (35 if the buyer offers remedies), so with no serious doubts the deal can complete about five weeks after notification.\nIf a second phase opens, it adds 90 working days or more, so the long-stop date is set far enough out to leave room for it."},
    {"kind": "watch", "text": "No gun jumping: until clearance, the buyer mustn't take control, so it can't run the business or receive competitively sensitive data such as prices and customer terms, except through a clean team of advisers. EU fines can reach 10% of worldwide turnover.\nThe seller's interim covenants protect the buyer's value; they can't hand the buyer day-to-day control."},
    {"check": "terms-10"},
    {"section": "3. The management package"},
    {"kind": "idea", "text": "The fund wants managers to think like owners. They invest their own money, get a larger share of the upside than of the money they put in, and lose part of it if they leave early or the deal goes badly."},
    {"kind": "how", "text": "Institutional strip: the fund puts most of its money into loan notes or preference shares with a fixed return, and the rest into ordinary shares.\nSweet equity: managers buy only ordinary shares, at the fund's price per share, so they own far more of the ordinary shares than of the money. The ordinary shares take all the growth above the fixed return.\nRatchet: the managers' share rises if the fund's returns pass agreed hurdles; a reverse ratchet starts high and falls if they're missed.\nVesting: what a manager keeps at full value if they leave builds up over four or five years, or only at exit."},
    {"kind": "read", "text": "Leaver terms: a manager who leaves must sell their shares back.\nGood leaver: someone who leaves through illness, retirement or dismissal without cause sells the vested part at fair value.\nBad leaver: someone who resigns early or is dismissed for cause often gets the lower of what they paid and fair value."},
    {"kind": "example", "text": "Total equity is US$100m. The fund puts US$90m into preference shares with a 10% compounding return and US$8m into ordinary shares; managers put US$2m into ordinary shares. Managers hold 2% of the money but 20% of the ordinary shares.\nAfter five years the equity is worth US$250m: the preference shares take 90 × 1.1⁵ = US$144.9m and the ordinary shares 250 − 144.9 = US$105.1m.\nManagers: 20% × 105.1 = US$21.0m, about 10.5x their US$2m.\nFund: 144.9 + 84.1 = US$229.0m on US$98m, about 2.3x."},
    {"kind": "watch", "text": "The upside isn't free. In the same example, if the equity were worth US$140m at exit, less than the US$144.9m owed on the preference shares, the ordinary shares would be worth nothing: the managers lose their US$2m, while the fund gets US$140m back.\nThat real risk, with a price set at full fair value at entry, is what lets the gain be taxed as a capital gain rather than as salary."},
    {"check": "terms-19"},
    {"section": "4. The shareholders' agreement"},
    {"kind": "idea", "text": "The shareholders' agreement sets the rules between the fund, the managers and any co-investors until exit: who decides what, and who can sell shares, when and how."},
    {"kind": "how", "title": "Control", "text": "Board: the fund appoints most of the directors.\nReserved matters: key decisions (budget, acquisitions, new debt, new shares, top hires) need the fund's consent, or a minority investor's.\nInformation: investors get monthly accounts and the budget."},
    {"kind": "how", "title": "Selling shares", "text": "Lock-up and exit: managers can't sell before exit; the fund can start a sale after a set number of years, and managers must help.\nPre-emption: new shares are offered first to existing holders, in proportion to their stakes, so nobody is diluted without a choice.\nRights of first offer and first refusal: a holder who wants to sell must first ask the others for an offer, or let them match an outside one.\nTag-along: if the majority sells, the minority can join on the same terms.\nDrag-along: if the majority sells, it can force the minority to sell too, so the buyer gets 100%."},
    {"kind": "example", "text": "A fund holds 80% and managers 20%. A trade buyer offers US$300m for 100%.\nDrag-along: the fund accepts and forces the managers to sell their 20% at the same price per share, so the buyer gets the whole company.\nIf instead the buyer only wanted the fund's 80%, tag-along would let the managers sell alongside it on the same terms."},
    {"kind": "watch", "text": "Vetoes have a cost: a minority investor with a veto over the budget or the business plan can count as having joint control, which can bring it into merger control."},
    {"kind": "practice", "text": "Interviewers ask \"What protections would you want in the SPA?\" or \"How would you design the management package?\". Name the tools, then say what each one protects against and who it protects."},
    {"check": "terms-22"}
  ],
  "example": {
    "question": "A buyer pays US$200m. Business warranty claims have a US$100k de minimis, a basket of 0.5% of the price and a cap of 10% of the price. After completion it finds three breaches costing US$80k, US$1.5m and US$2.4m. A tax dispute it knew about, covered by a specific indemnity, settles at US$3.0m. How much does it recover if the basket is a threshold, and if it's a deductible?",
    "working": [
      "Limits: basket = 0.5% × 200 = US$1.0m; cap = 10% × 200 = US$20m",
      "De minimis: the US$80k claim is below US$100k, so it's dropped",
      "Warranty claims that count: 1.5 + 2.4 = US$3.9m, above the US$1.0m basket",
      "Threshold basket: the whole US$3.9m is paid. Deductible: 3.9 − 1.0 = US$2.9m",
      "Cap: both are well under US$20m, so it doesn't bite",
      "Specific indemnity: the US$3.0m tax dispute is paid in full, outside the de minimis and the basket",
      "Total: 3.9 + 3.0 = US$6.9m with a threshold; 2.9 + 3.0 = US$5.9m with a deductible"
    ],
    "answer": "US$6.9m with a threshold basket and US$5.9m with a deductible. The US$80k claim is lost to the de minimis, the deductible costs the buyer the first US$1.0m, and the known tax issue is repaid in full because it sits under a specific indemnity, not the warranties."
  },
  "source": [
    { "text": "Lewis Silkin: warranties in US and UK deals compared (caps, baskets, who gives them)", "url": "https://www.lewissilkin.com/insights/2024/04/04/us-uk-m-a-warranties" },
    { "text": "Werksmans: the locked box mechanism and leakage", "url": "https://werksmans.com/understanding-the-concept-of-the-lock-box-locked-box-mechanism-in-the-mergers-and-acquisitions-space/" },
    { "text": "European Commission: merger control procedures", "url": "https://competition-policy.ec.europa.eu/mergers/procedures_en" },
    { "text": "European Commission: the Foreign Subsidies Regulation", "url": "https://competition-policy.ec.europa.eu/foreign-subsidies-regulation/about_en" },
    { "text": "UK tax authority manual: managers' shares in private equity deals and their tax treatment", "url": "https://www.gov.uk/hmrc-internal-manuals/employment-related-securities/ersm30520" },
    { "text": "DWF: drag-along and tag-along rights", "url": "https://dwfgroup.com/ar-qa/news-and-insights/insights/2026/7/drag-along-and-tag-along-rights-balancing-exit-certainty-and-minority-protection" }
  ]
});
