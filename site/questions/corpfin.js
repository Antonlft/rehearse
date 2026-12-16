Bank.add("cf", [
  { id: "cf-01", lv: 2, trap: ["sign", "sign", "sign"], q: "All else equal, which of the following would increase a company's weighted average cost of capital (WACC)?",
    o: ["A higher cost of debt after a credit rating downgrade", "A fall in the company's equity beta", "A fall in the risk-free rate", "Replacing some equity with cheaper debt, at a moderate level of leverage"],
    why: "A downgrade raises the cost of debt, which feeds straight into WACC.",
    x: ["A lower beta lowers the cost of equity, so WACC falls.", "A lower risk-free rate lowers both the cost of equity and of debt.", "At moderate leverage, cheaper after-tax debt lowers WACC; it only rises once distress risk kicks in."] },
  { id: "cf-02", lv: 2, trap: ["wrong-measure", "concept", "inverted"], q: "A company's return on invested capital (ROIC) has stayed above its WACC for years. What does that tell you?",
    o: ["It creates value with the capital it invests", "It creates value, provided its ROIC also beats its cost of equity", "Its share price is likely to beat the market over time", "It would be worth more paying its cash out than reinvesting it"],
    why: "Its capital earns more than it costs, so every dollar it reinvests adds value.",
    x: ["ROIC is a return on all capital, debt and equity together, so it's compared with the blended cost of that capital: the WACC. The cost of equity is the yardstick for return on equity.", "Value creation is usually already in the price: shares beat the market only if results beat what investors expected.", "It's the reverse: while ROIC beats WACC, each dollar reinvested is worth more than a dollar paid out."] },
  { id: "cf-03", lv: 2, q: "In Modigliani–Miller's world with no taxes or frictions, how does capital structure affect firm value?",
    o: ["It has no effect: the split doesn't change total value", "More debt adds value, because debt is cheaper than equity", "Value peaks at the mix where WACC is at its lowest", "Value is highest with no debt, as there's no risk of default"],
    why: "How you split cash flows between debt and equity doesn't change their total. Taxes and distress costs are what make structure matter in practice.",
    x: ["Cheaper debt makes the equity riskier and dearer, which exactly offsets it: without taxes, WACC doesn't change.", "An optimal mix appears only once taxes and distress costs are added: that's the trade-off theory, not this world.", "Without frictions, default costs nothing extra: the assets simply pass to the lenders, so debt doesn't lower value either."] },
  { id: "cf-04", lv: 1, q: "Why is debt usually cheaper than equity?",
    o: ["Lenders rank ahead of shareholders, and interest is tax-deductible", "Lenders charge less because the central bank sets interest rates", "Lenders accept lower returns because they can't vote at meetings", "Debt can be refinanced when it falls due, so lenders face little risk"],
    why: "Contractual payments and seniority mean lenders need less return, and the tax deduction cuts the after-tax cost further.",
    x: ["The central bank sets a short-term benchmark; each company still pays a spread for its own credit risk.", "The lower return compensates for lower risk, not for the lack of a vote.", "Refinancing depends on markets and the company's health; that risk is part of why lenders charge a spread at all."] },
  { id: "cf-05", lv: 1, trap: ["sign", "concept", "sign"], q: "How does a company's levered (equity) beta change as it takes on more debt?",
    o: ["It rises, as shareholders bear more risk", "It falls, as interest is tax-deductible", "It stays the same, as the business is unchanged", "It falls, as the company's WACC falls too"],
    why: "Debt makes equity returns more volatile: βL = βU × (1 + (1 − t) × D/E).",
    x: ["The tax shield lowers the after-tax cost of debt; it doesn't make the shares less risky.", "The asset beta stays the same; the equity beta rises because the debt is paid ahead of the shareholders.", "WACC may dip at moderate debt, but the equity beta still rises: the shares carry more risk."] },
  { id: "cf-06", lv: 3, trap: ["missed-step", "wrong-measure", "double-count"], q: "When estimating a company's beta from listed peers, what's the right approach?",
    o: ["Unlever each peer's beta, average them, then relever at the target's debt", "Average the peers' levered betas directly, weighting each by its market value", "Unlever each peer's beta, average them, then relever at the peers' average debt", "Average the peers' levered betas, then relever that average at the target's debt"],
    why: "Peers have different leverage. Stripping it out isolates business risk, which you then relever for your company's debt.",
    x: ["Raw betas mix business risk with each peer's own leverage, which differs from the target's.", "Relevering puts back the debt the target's shareholders will carry, so it uses the target's debt, not the peers'.", "A levered beta already includes the peers' debt; relevering it adds the effect of debt a second time."] },
  { id: "cf-07", lv: 3, q: "A company uses spare cash that earned almost nothing to buy back 10% of its shares at a fair price. Its earnings per share rise by about 11%. Ignoring taxes and signals, what happens to the share price?",
    o: ["It stays about the same, as the earnings multiple falls", "It rises about 11%, in line with earnings per share", "It falls, since the company now holds less cash", "It rises 10%, as each share owns more of the company"],
    why: "Equity value falls by exactly the cash paid out, and the number of shares falls in proportion, so the price doesn't move. Earnings per share rise because the cash earned nothing, but the company has lost its cash buffer, so each dollar of earnings is riskier and the price-to-earnings multiple falls to match.",
    x: ["The higher earnings per share are offset by a lower multiple: the earnings are riskier once the cash buffer is gone.", "Equity value falls by the cash paid, but the number of shares falls in proportion, so the price holds.", "Each share owns more of the company, but the company is worth less by the cash it paid out."] },
  { id: "cf-08", lv: 1, q: "What is the main weakness of the payback period as an investment criterion?",
    o: ["It ignores the time value of money and cash flows after payback", "It favours large projects over smaller ones with better returns", "It requires an estimate of WACC, which is hard to pin down", "It uses accounting profit, so depreciation distorts the result"],
    why: "Payback just counts years to recover the outlay, so it can reject valuable long-term projects.",
    x: ["Payback looks only at timing, not size; ignoring scale is a weakness of the internal rate of return.", "Simple payback uses no discount rate at all.", "Payback uses cash flows, not accounting profit; that's the accounting rate of return."] },
  { id: "cf-09", lv: 2, trap: ["wrong-measure", "wrong-measure", "wrong-measure"], q: "Two mutually exclusive projects rank differently on NPV and IRR. Which should you choose?",
    o: ["The one with the higher NPV", "The one with the higher IRR", "The one with the shorter payback", "The one with the higher NPV per dollar invested"],
    why: "NPV measures the value added in money terms. IRR ignores scale and can mislead when timing differs.",
    x: ["50% on US$1m adds less value than 20% on US$100m.", "Payback ignores discounting and later cash flows.", "NPV per dollar helps only when capital is rationed; with no limit, the larger total NPV wins."] },
  { id: "cf-10", lv: 2, q: "According to the trade-off theory, how is the optimal capital structure set?",
    o: ["By weighing the tax saving on debt against the costs of financial distress", "By borrowing as much as lenders allow, to make the most of the tax shield", "By keeping debt low enough to hold an investment-grade credit rating", "By adding debt until its after-tax cost has risen to equal the cost of equity"],
    why: "Each extra unit of debt adds tax shield but raises distress costs. The optimum is where the two balance at the margin.",
    x: ["Beyond a point, distress costs outweigh the tax shield.", "A rating target is a common policy in practice, but the theory's optimum comes from weighing tax savings against distress costs.", "Debt stays cheaper than equity at almost any level; the limit comes from distress costs, not from the two costs meeting."] },
  { id: "cf-11", lv: 1, trap: ["inverted", "inverted", null], q: "What does the pecking order theory say about how companies fund themselves?",
    o: ["They prefer internal funds first, then debt, and equity last", "They prefer equity first, as it carries no fixed payments", "They prefer debt before internal funds, to keep a cash buffer", "They have no preference, as Modigliani–Miller says it doesn't matter"],
    why: "Issuing equity can signal that managers think shares are overvalued, so firms use cash first, then debt, and equity last.",
    x: ["No fixed payments is true of equity, but issuing it sends a negative signal, so it comes last.", "Internal funds come before debt.", "The theory is about a clear ranking driven by information asymmetry, not the no-tax Modigliani–Miller world."] },
  { id: "cf-12", lv: 1, trap: ["wrong-measure", "wrong-measure", "missed-step"], q: "What is the equity risk premium?",
    o: ["The extra return expected from equities above the risk-free rate", "The return expected from equities above the rate of inflation", "A single stock's expected return above the return of the market", "The market's dividend yield, as the cash return paid to investors"],
    why: "It's the reward for holding equities instead of risk-free assets, commonly assumed at around 4–6% in CAPM.",
    x: ["Return above inflation is a real return.", "That's a stock's excess return over the market.", "The dividend yield is only part of equity returns."] },
  { id: "cf-13", lv: 1, trap: ["sign", "sign", "sign"], q: "How is the cash conversion cycle calculated?",
    o: ["Days inventory + days sales outstanding − days payables outstanding", "Days inventory + days payables outstanding − days sales outstanding", "Days sales outstanding − days inventory, with payables left out", "Days payables outstanding + days sales outstanding − days inventory"],
    why: "Cash is tied up while goods sit in stock and customers pay, offset by the time taken to pay suppliers.",
    x: ["Paying suppliers later shortens the cycle, so payables are subtracted.", "Inventory days lengthen the cycle; they aren't subtracted.", "Payables shorten the cycle, so they're subtracted, and inventory days lengthen it."] },
  { id: "cf-14", lv: 3, trap: ["missed-step", "inverted", "wrong-measure"], q: "Debt D is permanent and pays interest at rate r; the tax rate is t. Discounting at the cost of debt, what is the present value of its tax shield?",
    o: ["t × D", "t × r × D", "(1 − t) × D", "t × r × D ÷ WACC"],
    why: "Each year, interest of r × D saves t × r × D in tax. As a perpetuity discounted at r, that's t × r × D ÷ r = t × D.",
    x: ["That's one year's saving. It recurs every year, so it has to be valued as a perpetuity.", "That's the debt after tax, not the tax saved on its interest.", "The saving is as safe as the interest itself, so it's discounted at the cost of debt, not the WACC."] },
  { id: "cf-15", lv: 1, trap: ["concept", "concept", "concept"], q: "Most of a company's costs are fixed. If its revenue rises 10%, what usually happens to its operating profit (EBIT)?",
    o: ["It rises by more than 10%, as fixed costs are spread over more sales", "It rises by exactly 10%, as costs and revenue move in proportion", "It rises by less than 10%, as fixed costs have to rise along with it", "It stays the same, as the extra revenue is used up by the fixed costs"],
    why: "This is operating leverage: when most costs are fixed, most of each extra dollar of revenue becomes profit. Say revenue is US$100m, fixed costs US$60m and variable costs US$20m: EBIT is US$20m. With 10% more revenue, EBIT = 110 − 60 − 22 = US$28m, up 40%. It works in reverse too, which is why high fixed costs add risk.",
    x: ["That only holds if all costs are variable.", "Fixed costs don't rise with revenue in the short run; that's what fixed means.", "The fixed costs are already paid, so only the variable costs come out of the extra revenue."] },
  { id: "cf-16", lv: 2, trap: ["concept", "wrong-measure", "inverted"], q: "In the capital asset pricing model (CAPM), why does a share's cost of equity depend on its beta rather than on how volatile it is overall?",
    o: ["Company-specific risk can be diversified away, so investors aren't paid for it", "Overall volatility can't be measured for listed shares, so beta stands in for it", "Beta is overall volatility, adjusted for the size of the company that issued it", "Investors are paid for company-specific risk, which beta captures in full"],
    why: "A share's risk has two parts. Market (systematic) risk hits all shares and can't be diversified away. Company-specific risk, such as a failed product launch, mostly cancels out across a portfolio. Investors are only paid for the risk they can't avoid, and beta measures exactly that: how much a share moves with the market.",
    x: ["Volatility is easy to measure from share prices. It just isn't what investors are rewarded for.", "Beta measures how a share moves with the market, not overall volatility: a very volatile share can have a low beta.", "It's the other way round: company-specific risk isn't rewarded, and beta leaves it out."] },
  { id: "cf-17", lv: 3, trap: ["concept", "concept", "concept"], q: "A company with little debt and no urgent need for cash announces a large share issue. Under the pecking order theory, how is its share price likely to react?",
    o: ["It tends to fall, as investors read the issue as a sign the shares are overvalued", "It tends to rise, as less leverage makes the shares less risky to hold", "It barely moves, as the new cash is worth exactly what the new shares cost", "It tends to fall, as each existing share now owns a smaller part of the company"],
    why: "Managers know more than investors. If they thought the shares were cheap, they'd use cash or debt; choosing equity when they don't need to suggests they think the price is high, so the price falls on the announcement.",
    x: ["Less leverage does lower risk, but the signal dominates on the day: managers who thought the shares were cheap would have borrowed instead.", "That's true when everyone has the same information. The pecking order starts from managers knowing more than investors.", "Owning a smaller slice of a bigger company isn't a loss in itself: new shares sold at the market price bring in their value in cash."] },
  { id: "cf-18", lv: 3, trap: ["wrong-measure", "missed-step", "missed-step"], q: "A peer has a levered beta of 1.2 at a debt-to-equity ratio of 50%. Your target has a debt-to-equity ratio of 100%. Both pay 25% tax. Using levered β = unlevered β × (1 + (1 − tax rate) × D/E), what is the target's levered beta?",
    o: ["1.53", "2.40", "1.60", "0.87"],
    why: "Unlever the peer: 1.2 ÷ (1 + 0.75 × 0.5) = 1.2 ÷ 1.375 = 0.87. Relever at the target's debt: 0.87 × (1 + 0.75 × 1.0) = 0.87 × 1.75 = 1.53.",
    x: ["Beta doesn't double when D/E doubles: only the debt part of the formula grows, while the business risk stays at 0.87.", "That leaves out tax: interest is tax-deductible, so each step uses (1 − 25%) × D/E.", "That's the peer's unlevered (asset) beta: it still has to be relevered at the target's 100% D/E."] },
  { id: "cf-19", lv: 3, trap: ["concept", "concept", "concept"], q: "Managers believe their company's shares trade about 20% above their true value. For shareholders who plan to keep their shares, which way of returning cash is better?",
    o: ["A special dividend, as a buyback would overpay the holders who sell", "A buyback, as it lifts earnings per share for the holders who remain", "Neither, as the same amount of cash leaves the company either way", "A buyback, as the smaller share count supports the share price"],
    why: "Buying back shares above their value pays sellers more than their shares are worth, and the holders who stay bear the cost. A dividend pays every holder the same, so it moves no value between them.",
    x: ["Earnings per share rise, but the company has paid too much for each share it cancelled, so the remaining shares are worth less in total.", "That holds only at a fair price. Above it, value passes from the holders who stay to those who sell.", "Fewer shares don't support the price on their own: the company is smaller by the cash it paid, and it overpaid."] },
  { id: "cf-20", lv: 3, trap: ["wrong-measure", "concept", "wrong-measure"], q: "A low-risk utility with a WACC of 6% is weighing a project in a much riskier technology business. Which discount rate should it use for the project?",
    o: ["A rate matching the project's own risk, from tech peers", "The company's 6% WACC, as the company provides the money", "The 6% WACC plus a margin of 1–2%, to be on the safe side", "Its cost of debt, if the project is paid for with a new loan"],
    why: "The discount rate reflects the risk of the cash flows being valued, not of the company that owns them. A riskier project needs a higher rate, taken from companies that do that kind of business.",
    x: ["Using the company's own WACC makes the risky project look better than it is, so the company would take on too much risk over time.", "An arbitrary margin may still be far too low; the rate should come from the risk of comparable businesses.", "How a project is paid for doesn't change how risky its cash flows are; the loan is backed by the whole company."] }
]);

// New-format questions (shown only when "new formats" is on).
Bank.addFormat("cf", [
  // Walk-through cards: answer out loud, then grade yourself against the model answer.
  { id: "cf-walk-01", lv: 2, type: "walk", q: "How do you calculate WACC, and why does each input matter?",
    points: [
      "WACC = E/V × cost of equity + D/V × cost of debt × (1 − tax rate), with market values for the weights.",
      "Cost of equity from CAPM: risk-free rate + beta × equity risk premium, with beta usually relevered from comparable companies at the target capital structure.",
      "Cost of debt: the yield the company would pay on new debt today, not the coupon on its old debt.",
      "Interest is tax-deductible, so the cost of debt is taken after tax.",
      "The weights use a target or market capital structure, because WACC applies to future cash flows."
    ],
    why: "Explain that WACC is the average return all capital providers require, which is why it discounts unlevered free cash flow to enterprise value." }
]);

// More new formats: answer + reason and spot the error.
Bank.addFormat("cf", [
  { id: "cf-why-01", lv: 2, type: "reason",
    q: "A company returns US$100m to shareholders, either as a special dividend or as a share buyback at the market price. Ignoring taxes, which leaves a shareholder who doesn't sell any shares better off?",
    answers: ["Neither", "The buyback", "The dividend"],
    answerNotes: [
      "Earnings per share rise, but your stake in a smaller company is worth the same in total.",
      "With a buyback, a holder who doesn't sell owns a bigger share of the company, which makes up for not getting cash."],
    reasons: [
      "The same US$100m leaves the company either way, and each holder's value is unchanged",
      "A buyback lifts earnings per share, so the remaining shares are worth more in total",
      "A dividend puts cash in your hand, while a buyback's gain goes to those who sell",
      "Buybacks and dividends are taxed the same way, so the results match"],
    reasonNotes: [
      "EPS goes up, but the company is US$100m smaller, so the value of your stake doesn't change.",
      "Holders who don't sell gain too: each of their shares is now a slightly bigger slice of the company.",
      "Taxes often differ between the two in practice; the question ignores them. They're equal because the same cash leaves and each holder's value is unchanged."],
    why: "Say a company is worth US$1,000m with 100m shares at US$10, and you own 1m shares. A US$100m dividend pays you US$1m and drops the price to US$9: US$10m in total. A US$100m buyback at US$10 cancels 10m shares; the company is worth US$900m over 90m shares, still US$10 each, so your 1m shares are worth US$10m. Same total. Taxes, signalling and flexibility are what really separate the two." },

  { id: "cf-why-02", lv: 2, type: "reason",
    q: "Two companies run identical businesses. One has no debt; the other has debt worth as much as its equity. How do their equity betas compare?",
    answers: ["The indebted one's is higher", "The debt-free one's is higher", "They're the same"],
    answerNotes: [
      "With no debt, shareholders carry only the business's own risk, so its beta is the lower of the two.",
      "Their asset (unlevered) betas are the same, but debt concentrates that risk on the equity, so the equity betas differ."],
    reasons: [
      "Debt makes shareholders' returns swing more for the same business risk",
      "Debt-free companies grow faster, which makes their shares more volatile",
      "Beta measures how risky the business is, and the businesses are identical",
      "Indebted companies tend to be smaller, and smaller companies have higher betas"],
    reasonNotes: [
      "Growth isn't the issue here: the businesses are identical.",
      "That's true of the asset beta. The equity beta also reflects how much debt sits ahead of the shareholders.",
      "Size isn't the reason, and here the businesses are identical. Debt raises the equity beta because shareholders absorb all the swings in profit after a fixed interest bill."],
    why: "Debt adds financial risk on top of business risk: interest is fixed, so any swing in profit lands entirely on shareholders. Ignoring taxes, equity beta = asset beta × (1 + debt ÷ equity). With debt equal to equity, the indebted company's equity beta is twice the debt-free one's. That's why you unlever peers' betas before comparing them." },

  { id: "cf-spot-01", lv: 2, type: "spot",
    q: "A company has equity worth US$600m and debt of US$400m. Its cost of equity is 10%, its pre-tax cost of debt 5% and its tax rate 25%. A candidate works out its WACC. Which line contains the mistake?",
    lines: [
      "Weights: equity 600 ÷ 1,000 = 60%, debt 400 ÷ 1,000 = 40%",
      "After-tax cost of debt: 5% × 25% = 1.25%",
      "Equity part: 60% × 10% = 6.0%",
      "Debt part: 40% × 1.25% = 0.5%",
      "WACC: 6.0% + 0.5% = 6.5%"],
    wrong: 1,
    lineNotes: [
      "Weights use market values: 600 and 400 out of 1,000. That's right.",
      null,
      "60% × 10% = 6.0% is right.",
      "Weighting by 40% is right, but it uses the wrong cost from line 2.",
      "Adding the two parts is right, but it carries the mistake forward."],
    fixes: [
      "Multiply by (1 − tax): 5% × 75% = 3.75%, so the WACC is 7.5%",
      "Use the 5% pre-tax cost, as interest is paid in full: WACC is 8.0%",
      "Add the tax to the rate: 5% × 1.25 = 6.25%, so the WACC is 8.5%",
      "Take the tax off the cost of equity too, so the WACC comes to 6.0%"],
    fixNotes: [
      "Interest is tax-deductible, so the company's real cost of debt is lower than 5%.",
      "Tax makes debt cheaper, not dearer, because interest reduces the tax bill.",
      "Dividends aren't tax-deductible, so the cost of equity gets no tax adjustment."],
    why: "Interest is tax-deductible, so the after-tax cost of debt is the pre-tax rate × (1 − tax rate): 5% × 0.75 = 3.75%. WACC = 60% × 10% + 40% × 3.75% = 6.0% + 1.5% = 7.5%. Multiplying by the tax rate instead of by one minus it keeps only the tax saving and throws away the cost." }
]);

Bank.addFormat("cf", [
  { id: "cf-grid-01", lv: 2, type: "grid",
    q: "Which theory of capital structure does each statement belong to?",
    columns: ["Modigliani–Miller (no taxes)", "Trade-off theory", "Pecking order"],
    rows: [
      { text: "How a company is financed doesn't change its value", answer: 0, note: "With no taxes or distress costs, the size of the pie doesn't depend on how it's sliced." },
      { text: "The cost of equity rises with debt, keeping WACC constant", answer: 0, note: "Cheaper debt is exactly offset by riskier, dearer equity." },
      { text: "Companies weigh the tax saving on debt against the cost of financial distress", answer: 1, note: "More debt saves tax but raises the chance and cost of distress." },
      { text: "There's an optimal level of debt for each company", answer: 1, note: "Where the extra tax saving from one more dollar of debt equals the extra distress cost." },
      { text: "Companies use retained profits first, then debt, and equity last", answer: 2, note: "The ranking follows from managers knowing more than investors." },
      { text: "Issuing new shares can signal that managers think they're overpriced", answer: 2, note: "That's why equity is the last resort, and why share prices often fall when new shares are announced." }
    ],
    why: "Modigliani–Miller is the starting point: in a world without taxes or distress costs, financing doesn't matter. The trade-off theory adds tax and distress costs, giving an optimal level of debt. The pecking order adds information: managers prefer funding that doesn't send a bad signal to investors." }
]);
