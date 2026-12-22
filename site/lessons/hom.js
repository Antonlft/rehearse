// Lesson: Hotel operating models. Status "draft": written by Claude, to be reviewed; change to "reviewed" once checked.
// Fields: method (sections { section } and labelled blocks { kind, title?, text, note? }, in the order of Lessons.ORDER), example (question, working steps, answer), source (text, optional url), widget (interactive "Try it").
Lessons.add("hom", {
  "status": "draft",
  "summary": [
    "Who owns a hotel and who runs it are often different, and the structure decides who keeps the profit and who bears the risk.",
    "Under a lease, the owner gets a rent, and the operator keeps the trading profit and the risk; rent cover shows how safe that rent is.",
    "Under a management contract, the owner keeps the profit after the operator's fees: a base fee on revenue and an incentive fee on profit, often above an owner's priority.",
    "Under a franchise, the owner runs the hotel (or hires a manager) and pays the brand for its name, standards and bookings."
  ],
  "method": [
    {"section": "Who owns, who runs: the four models", "added": "2026-12-18"},
    {"kind": "idea", "text": "Who owns a hotel and who runs it are often different. The structure decides who keeps the profit and who bears the risk."},
    {"kind": "how", "title": "Owner-operated", "text": "The owner runs the hotel itself, keeping all the profit and taking all the risk."},
    {"kind": "how", "title": "Lease", "text": "The operator pays the owner a rent and keeps the trading profit and the risk."},
    {"kind": "how", "title": "Management contract", "text": "The owner keeps the profit and the risk, and pays an operator fees to run the hotel, usually under the operator's brand."},
    {"kind": "how", "title": "Franchise", "text": "The owner, or a manager it hires, runs the hotel and pays a brand for its name, standards and bookings."},
    {"kind": "read", "text": "Moving from a lease to a management contract to owner-operated, the owner takes more of the upside and more of the downside."},
    {"kind": "example", "text": "A hotel has revenue of US$40m and gross operating profit (GOP) of US$12m.\nLeased at US$7m a year, the owner gets US$7m whatever happens.\nManaged, the owner keeps GOP less the operator's fees and the reserve for furniture, fixtures and equipment (FF&E): about US$8.9m this year before fixed charges (see section 3), but less in a bad year and more in a good one."},
    {"check": "hom-why-01"},

    {"section": "Leases: rent, rent cover and turnover rent", "added": "2026-12-18"},
    {"kind": "idea", "text": "A lease turns a hotel's trading profit into a rent for the owner. How safe that rent is depends on how easily the operator can pay it."},
    {"kind": "formula", "title": "Rent cover and turnover rent", "text": "Rent cover = {{EBITDAR // rent}}\nTurnover rent = the higher of a fixed minimum and a % of revenue", "note": "EBITDAR is earnings before interest, tax, depreciation, amortisation and rent: what the operator pays the rent from."},
    {"kind": "read", "text": "Rent cover comfortably above 1.5x suggests the operator can keep paying through a weak year. A long, index-linked lease to a strong operator looks like any other long-let property, so pension funds and insurers buy it at a low yield."},
    {"kind": "example", "text": "An operator earns EBITDAR of US$9m and pays US$5m of rent: rent cover is 1.8x.\nA turnover lease sets rent at the higher of US$4m and 25% of revenue. With revenue of US$20m, rent is US$5m; in a bad year with revenue of US$14m, 25% is US$3.5m, so the US$4m minimum applies."},
    {"kind": "watch", "text": "Under IFRS 16 (the International Financial Reporting Standard on leases), the operator shows the lease on its balance sheet: rent becomes depreciation and interest, which lifts its EBITDA and its net debt."},
    {"check": "hom-17"},

    {"section": "Management contracts: fees and the owner's priority", "added": "2026-12-18"},
    {"kind": "idea", "text": "Under a management contract, the owner keeps the profit after paying the operator, so it takes the swings in trading."},
    {"kind": "formula", "title": "Management contract fees", "text": "Fees = base fee % × total revenue + incentive fee % × profit above the owner's priority\nOwner's income = GOP − fees − FF&E reserve − fixed charges"},
    {"kind": "how", "text": "The base fee, often 2–4% of revenue, is paid whatever happens. The incentive fee is often paid only on profit above an owner's priority, a set return the owner receives first, which ties the operator's reward to the owner's. The owner also funds the FF&E reserve, usually 3–5% of revenue."},
    {"kind": "example", "text": "Revenue is US$40m and GOP US$12m. The base fee is 3% of revenue (US$1.2m), the incentive fee 10% of GOP above a US$9m owner's priority (US$0.3m), and the FF&E reserve 4% of revenue (US$1.6m).\nThe owner keeps 12 − 1.2 − 0.3 − 1.6 = US$8.9m, before fixed charges such as insurance and property tax."},
    {"kind": "watch", "text": "Contracts define the incentive fee differently: on GOP, on profit after the base fee, or after fixed charges. Read the definition before you calculate."},
    {"kind": "practice", "text": "Owners protect themselves with a performance test: the right to end the contract if the hotel misses both a GOP target and a RevPAR target against its competitors, often two years running. Brands that want a good hotel may pay key money upfront, which they earn back through fees."},
    {"check": "hom-06"},

    {"section": "Franchises and asset-light hotel groups", "added": "2026-12-18"},
    {"kind": "idea", "text": "Under a franchise, the brand doesn't run the hotel: it lends its name, standards and booking system for fees."},
    {"kind": "how", "text": "The owner, or a third-party manager it hires, runs the hotel and pays the brand a royalty, usually a share of rooms revenue, plus marketing and reservation fees. The large hotel groups now own few hotels and earn most of their profit from management and franchise fees: an 'asset-light' model."},
    {"kind": "read", "text": "Fee income recurs and needs little of the brand's capital, so asset-light groups earn high returns and trade on higher multiples than hotel owners."},
    {"kind": "example", "text": "A franchised hotel takes US$8m a year from rooms. A 5% royalty pays the brand US$400,000 a year, without the brand putting any money into the building."},
    {"check": "hom-07"},

    {"section": "OpCo/PropCo: splitting property and operations", "added": "2026-12-18"},
    {"kind": "idea", "text": "A hotel business can be split in two: a property company (PropCo) that owns the buildings and an operating company (OpCo) that runs the hotels, linked by a lease."},
    {"kind": "how", "text": "PropCo collects rent and can be sold to, or financed by, property investors, who value long leases at a low yield. OpCo becomes an asset-light operator that pays rent."},
    {"kind": "read", "text": "The split can raise money when property investors pay more for the rent than the market values the combined business. The cost is a rent that OpCo has to pay in every year, good or bad."},
    {"kind": "example", "text": "A hotel group earns EBITDAR of US$60m. It sets rent at US$30m (a 2.0x rent cover) and sells PropCo to an investor at a 6% yield: US$30m ÷ 6% = US$500m."},
    {"check": "hom-04"}
  ],
  "example": {
    "question": "A managed hotel has revenue of US$30m and gross operating profit (GOP) of US$9m. The contract sets a 3% base fee on revenue and an incentive fee of 10% of GOP. What does the owner keep, before the FF&E reserve and fixed charges?",
    "working": [
      "Base fee: 3% × 30 = US$0.9m",
      "Incentive fee: 10% × 9 = US$0.9m",
      "Owner keeps 9 − 0.9 − 0.9 = US$7.2m"
    ],
    "answer": "US$7.2m. In a bad year it falls further than revenue, because the owner carries the operating risk."
  },
  "source": {
    "text": "Stephen Rushmore & Erich Baum, Hotels and Motels: Valuations and Market Studies (Appraisal Institute); IFRS Foundation, IFRS 16 Leases",
    "url": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-16-leases/"
  },
  "widget": {
    "type": "hotelModels"
  }
});
