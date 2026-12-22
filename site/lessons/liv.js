// Lesson: Living sectors: PBSA, BTR, co-living. Status "draft": written by Claude, to be reviewed; change to "reviewed" once checked.
// Fields: method (sections { section } and labelled blocks { kind, title?, text, note? }, in the order of Lessons.ORDER), example (question, working steps, answer), source (text, optional url), widget (interactive "Try it").
Lessons.add("liv", {
  "status": "draft",
  "summary": [
    "The living sectors are rented homes run as businesses: student housing (PBSA), build-to-rent (BTR) and co-living.",
    "Income = beds × weekly rent × weeks × occupancy, less costs, which take a bigger share in co-living because its rent includes services.",
    "Student housing is let once a year, in advance, so the booking position before September sets most of the year's income.",
    "Value = net operating income ÷ yield, and more secure income, such as a university nomination agreement, earns a lower yield."
  ],
  "method": [
    {"section": "Student housing (PBSA): beds, terms and nominations", "added": "2026-12-18"},
    {"kind": "idea", "text": "Purpose-built student accommodation (PBSA) is let per bed, once a year, for the academic year."},
    {"kind": "formula", "title": "Rental income", "text": "Gross income = beds × weekly rent × weeks let × occupancy"},
    {"kind": "how", "text": "Students sign tenancies of about 44–51 weeks, months before term starts. Under a nomination agreement, a university agrees to fill, and often pay for, a set number of beds, which moves the letting risk to the university."},
    {"kind": "read", "text": "Beds are let once a year, so a bed empty in September usually stays empty until the next year: occupancy at the start of term sets most of the year's income."},
    {"kind": "example", "text": "600 beds × US$180 a week × 44 weeks × 96% occupancy ≈ US$4.56m a year.\nIn the summer, letting 300 beds for 8 weeks at US$150 a week to summer schools and conferences adds US$0.36m."},
    {"kind": "practice", "text": "Student numbers often rise in downturns, as fewer jobs push people into study, so demand holds up through the cycle in strong university cities."},
    {"check": "liv-12"},

    {"section": "Build-to-rent and co-living", "added": "2026-12-18"},
    {"kind": "idea", "text": "Build-to-rent (BTR) and co-living are blocks of rented homes owned and run by one landlord, with on-site management."},
    {"kind": "how", "title": "Build-to-rent (BTR)", "text": "Self-contained flats let to households, who often stay for a year or more. Tenants usually pay their own utilities and council tax."},
    {"kind": "how", "title": "Co-living", "text": "Small private rooms with shared kitchens and lounges, let on shorter stays, with utilities, wifi, cleaning and community staff included in the rent."},
    {"kind": "read", "text": "Costs take a bigger share of rent in co-living, because the landlord pays for the services the rent includes and re-lets more often. The share of gross rent lost to costs is called the 'gross-to-net': about 20–30% for BTR, often 35–45% for co-living."},
    {"kind": "example", "text": "Two blocks each collect US$5m of gross rent. BTR, with costs at 25%, makes net operating income (NOI) of US$3.75m. Co-living, with costs at 40%, makes US$3.0m."},
    {"kind": "practice", "title": "Why investors buy BTR", "text": "Institutional investors like BTR for steady demand from renters, many small tenancies that spread the risk, and rents that can rise with inflation."},
    {"kind": "practice", "title": "England since May 2026", "text": "Under the Renters' Rights Act, most tenancies roll from month to month: tenants can leave on two months' notice, and the rent can rise once a year. Student housing run under an approved code can still let new tenancies for a fixed academic year."},
    {"check": "liv-why-02"},

    {"section": "From income to value", "added": "2026-12-18"},
    {"kind": "idea", "text": "A living scheme is valued like other income-producing property: on its net operating income and a yield."},
    {"kind": "formula", "title": "Net operating income and value", "text": "NOI = gross income − operating costs\nValue = {{NOI // yield}}\nValue per bed (or per unit) = {{value // beds}}"},
    {"kind": "read", "text": "Many costs don't rise with rent, so a rent rise lifts NOI by more than the rent, and value with it at a constant yield."},
    {"kind": "example", "text": "A BTR block collects US$8m of rent and spends US$2m on costs: NOI is US$6m, worth US$133.3m at a 4.5% yield.\nRents rise 5% and costs stay flat: NOI = 8.4 − 2 = US$6.4m, up 6.7%, and value rises to US$142.2m."},
    {"kind": "watch", "text": "Compare schemes per bed or per unit, not on total value: a bigger scheme isn't a better one."},
    {"check": "liv-17"},

    {"section": "What moves the yield", "added": "2026-12-18"},
    {"kind": "idea", "text": "Investors pay a lower yield, so a higher price, for income that is more secure."},
    {"kind": "how", "text": "A long nomination agreement, a strong university city with little new supply and a stabilised scheme all lower the yield. A development still being built (forward funding) or a scheme still letting up trades at a higher yield, because the investor takes the risk that the building is late or slow to fill."},
    {"kind": "example", "text": "Two schemes each make NOI of US$3m. One has a 10-year nomination agreement and trades at a 4.75% yield: US$63.2m. The other is let directly and trades at 5.25%: US$57.1m."},
    {"kind": "watch", "text": "A new block that isn't fully let yet is valued on its stabilised NOI, less the income lost, the letting costs and the incentives until it's full."},
    {"kind": "practice", "text": "When schemes trade well above what it costs to build new ones, developers build, and the extra supply later holds back rents and values."},
    {"check": "liv-why-01"}
  ],
  "example": {
    "question": "A 400-bed PBSA scheme charges US$250 per bed per week on 51-week tenancies and is 97% let. Costs take 30% of gross rent and the yield is 5.25%. What is it worth per bed?",
    "working": [
      "Gross rent = 400 × 250 × 51 × 97% = US$4.947m",
      "NOI = 4.947 × 70% = US$3.463m",
      "Value = 3.463 ÷ 5.25% = US$65.96m, or about US$164,900 per bed"
    ],
    "answer": "About US$165,000 per bed (US$66.0m in total)."
  },
  "source": {
    "text": "British Property Federation and Savills, UK Build to Rent market updates; the Royal Institution of Chartered Surveyors (RICS), RICS Valuation – Global Standards for valuation practice"
  },
  "widget": {
    "type": "rentRoll",
    "values": {
      "beds": 400,
      "rent": 250,
      "weeks": 51,
      "occ": 0.97,
      "costs": 0.3,
      "y": 0.0525
    }
  }
});
