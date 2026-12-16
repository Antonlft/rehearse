// Lesson: Hotel economics & KPIs. Status "draft": written by Claude, to be reviewed; change to "reviewed" once checked.
// Fields: method (sections { section } and labelled blocks { kind, title?, text, note? }, in the order of Lessons.ORDER), example (question, working steps, answer), source (text, optional url), widget (interactive "Try it").
Lessons.add("hk", {
  "status": "draft",
  "summary": [
    "Occupancy × average daily rate (ADR) = revenue per available room (RevPAR), and RevPAR growth splits into rate growth and occupancy growth, which compound.",
    "Growth from a higher rate is worth more than growth from occupancy, because each extra occupied room brings extra costs.",
    "Gross operating profit (GOP) per available room shows what a hotel keeps; flow-through shows how much of each extra dollar of revenue reaches GOP.",
    "Compare a hotel with its competitive set, and an operator that leases its hotels with one that owns them on earnings before rent."
  ],
  "method": [
    {"section": "Rooms: occupancy, ADR and RevPAR", "added": "2026-12-16"},
    {"kind": "idea", "text": "Hotel performance starts with three rooms metrics: occupancy, average daily rate (ADR) and revenue per available room (RevPAR)."},
    {"kind": "formula", "title": "Rooms metrics", "text": "Occupancy = {{rooms sold // rooms available}}\nADR = {{rooms revenue // rooms sold}}\nRevPAR = {{rooms revenue // rooms available}} = occupancy × ADR"},
    {"kind": "read", "text": "RevPAR combines volume and price, so it's the fairest single comparison between hotels: a full hotel at a low rate can earn less per room than a quieter one at a high rate."},
    {"kind": "example", "text": "A 200-room hotel sells 150 rooms a night at an average of US$180.\nOccupancy = 150 ÷ 200 = 75%, ADR = US$180, and RevPAR = 75% × US$180 = US$135.\nOver a year: US$135 × 200 rooms × 365 nights ≈ US$9.9m of rooms revenue."},
    {"kind": "watch", "text": "RevPAR is per room available, not per room sold: to get yearly rooms revenue, multiply it by the number of rooms and by 365."},
    {"check": "hk-07"},

    {"section": "Rate or occupancy: splitting RevPAR growth", "added": "2026-12-16"},
    {"kind": "idea", "text": "RevPAR growth comes from a higher rate, more rooms sold, or both, and the two compound."},
    {"kind": "formula", "title": "Splitting RevPAR growth", "text": "RevPAR growth = (1 + ADR growth) × (1 + occupancy growth) − 1"},
    {"kind": "read", "text": "Growth from rate is worth more than growth from occupancy: a higher ADR mostly drops to profit, while each extra occupied room brings cleaning, laundry and booking commission costs."},
    {"kind": "example", "text": "Occupancy rises from 70% to 73.5% (+5%) and ADR from US$150 to US$156 (+4%).\nRevPAR goes from US$105.00 to US$114.66: 1.05 × 1.04 − 1 = +9.2%."},
    {"kind": "watch", "text": "Adding the two rates (5% + 4% = 9%) comes close but slightly understates the growth, because they compound."},
    {"kind": "practice", "text": "Rooms sold through online travel agents carry commissions of around 15–25%, so occupancy gained that way adds even less to profit."},
    {"check": "hk-why-01"},

    {"section": "Beyond rooms: TRevPAR, GOP and GOPPAR", "added": "2026-12-16"},
    {"kind": "idea", "text": "Rooms are only part of a hotel's revenue, and revenue isn't profit. Total revenue per available room (TRevPAR) adds food and beverage (F&B) and other revenue; gross operating profit per available room (GOPPAR) shows what the hotel keeps."},
    {"kind": "formula", "title": "Total revenue and profit per room", "text": "TRevPAR = {{total revenue // rooms available}}\nGOP = total revenue − departmental costs − undistributed costs\nGOPPAR = {{GOP // rooms available}}"},
    {"kind": "how", "text": "Departmental costs are those of rooms, F&B and other departments. Undistributed costs are admin, sales, maintenance and utilities. GOP comes before management fees and fixed charges such as rent, insurance and property tax. This follows USALI, the Uniform System of Accounts for the Lodging Industry."},
    {"kind": "read", "text": "F&B and events lift TRevPAR but carry thin margins, with heavy staff and food costs. GOPPAR captures both revenue and costs, which is why owners and lenders often prefer it to RevPAR."},
    {"kind": "example", "text": "A 200-room hotel takes US$12m a year, US$8m of it from rooms, and makes GOP of US$4.4m. It has 200 × 365 = 73,000 room nights available.\nTRevPAR = US$12m ÷ 73,000 ≈ US$164, and GOPPAR = US$4.4m ÷ 73,000 ≈ US$60."},
    {"check": "hk-08"},

    {"section": "Flow-through and operating leverage", "added": "2026-12-16"},
    {"kind": "idea", "text": "Many hotel costs are fixed, such as salaried staff, maintenance and insurance, so profit moves faster than revenue, in both directions."},
    {"kind": "formula", "title": "Flow-through", "text": "Flow-through = {{change in GOP // change in revenue}}"},
    {"kind": "how", "text": "When revenue rises, only the variable costs rise with it, so most of each extra dollar reaches GOP. When revenue falls, the fixed costs stay, so most of the lost revenue comes straight off GOP."},
    {"kind": "example", "text": "Revenue is US$30m and GOP US$9m, so costs are US$21m: US$12m fixed and US$9m variable (30% of revenue).\nIf revenue rises 10% to US$33m, variable costs rise to US$9.9m, and GOP = 33 − 12 − 9.9 = US$11.1m: up 23%, a flow-through of 2.1 ÷ 3 = 70%."},
    {"kind": "watch", "text": "The same leverage works in reverse: here, a 10% fall in revenue cuts GOP by about 23%."},
    {"check": "hk-10"},

    {"section": "Comparing hotels and operators: RGI and EBITDAR", "added": "2026-12-16"},
    {"kind": "idea", "text": "A hotel is judged against its competitive set: similar hotels nearby. An operator is judged on earnings before rent, so that leasing and owning can be compared."},
    {"kind": "formula", "title": "Market share and earnings before rent", "text": "RevPAR index (RGI) = {{hotel's RevPAR // competitive set's RevPAR}} × 100\nEBITDAR = EBITDA + rent"},
    {"kind": "how", "text": "An RGI of 100 means the hotel earns its fair share of the market's revenue; above 100, it takes more than its share. EBITDAR (earnings before interest, tax, depreciation, amortisation and rent) adds back rent, because an operator that owns its hotels pays for them through depreciation and interest instead, below EBITDA."},
    {"kind": "example", "text": "RevPAR of US$110 against a competitive set at US$100 gives an RGI of 110: the hotel earns 10% more per room than its fair share.\nAn operator with EBITDA of US$40m that pays US$25m of rent has EBITDAR of US$65m."},
    {"check": "hk-09"},

    {"section": "What the owner keeps: below GOP", "added": "2026-12-16"},
    {"kind": "idea", "text": "Below GOP come the operator's management fees, fixed charges (insurance, property tax and any rent) and a reserve for replacing furniture, fixtures and equipment (FF&E)."},
    {"kind": "formula", "title": "From GOP to the earnings a valuer uses", "text": "EBITDA = GOP − management fees − fixed charges\nEarnings to value = EBITDA − FF&E reserve (usually 3–5% of total revenue)"},
    {"kind": "read", "text": "Rooms need refurbishing every few years. Without the reserve, the hotel would look more profitable than it is, so valuers deduct it before applying a yield."},
    {"kind": "example", "text": "Revenue is US$20m, GOP US$7m, management fees US$1m and fixed charges US$1.5m: EBITDA = US$4.5m.\nA 4% FF&E reserve is US$0.8m, leaving US$3.7m to value."},
    {"check": "hk-17"}
  ],
  "example": {
    "question": "A hotel ran at 72% occupancy and a US$160 ADR last year, and at 75% and US$168 this year. How much did RevPAR grow, and how does that split?",
    "working": [
      "RevPAR: 72% × 160 = US$115.20, now 75% × 168 = US$126.00, up 9.4%",
      "ADR: 168 ÷ 160 − 1 = +5.0%",
      "Occupancy: 75 ÷ 72 − 1 = +4.2%; check: 1.050 × 1.042 − 1 = 9.4%"
    ],
    "answer": "RevPAR is up 9.4%: roughly half from rate (+5.0%) and half from occupancy (+4.2%)."
  },
  "source": {
    "text": "Uniform System of Accounts for the Lodging Industry (USALI), published by Hospitality Financial and Technology Professionals (HFTP) and the American Hotel & Lodging Association"
  },
  "widget": {
    "type": "revpar",
    "values": {
      "occ": 0.75,
      "adr": 168,
      "rooms": 250
    }
  }
});
