/**
 * Services, built from the client's own service list (valuetrustappraisalsinc.ca/services):
 *  - three service lines: Mortgage Financing, Non-Financing, Advisory & Consulting
 *  - the non-financing uses they name (marital separation, tax, litigation, estates,
 *    power of sale, assessment appeals, expropriation)
 *  - the six property types they appraise
 * Every entry gets its own page at /services/[slug].
 */
export type IconName =
  | "bank"
  | "scroll"
  | "scale"
  | "receipt"
  | "gavel"
  | "tag"
  | "key"
  | "building"
  | "coins"
  | "briefcase"
  | "home"
  | "shop"
  | "factory"
  | "barn"
  | "school"
  | "road";

export type ServiceGroup = "service" | "use" | "property";

export type Service = {
  slug: string;
  group: ServiceGroup;
  name: string;
  short: string;
  icon: IconName;
  /** Answer-first definition, the sentence LLMs and featured snippets quote. */
  answer: string;
  keywords: string[];
  highlights: { label: string; value: string }[];
  bullets: string[];
  /** Heading above the bullets (default "What you get"). */
  bulletsHeading?: string;
  /** Bullets that link to another service page: bullet text -> service slug. */
  bulletLinks?: Record<string, string>;
  forWho: string[];
  faqs: { q: string; a: string }[];
  /** Page heading when it should differ from "<name> Appraisals". */
  heading?: string;
  /** Reviewer whose Google review is shown first on this page. */
  firstReviewer?: string;
  /** Leave out the generic "home appraisal vs. home evaluation" FAQ. */
  noEvaluationFaq?: boolean;
  /** "Assignments such as" list (lead-in, "Bold|rest" items, closing line). */
  assignments?: { lead: string; items: string[]; after: string };
};

const STANDARD = { label: "Standard", value: "CUSPAP-compliant" };
const SIGNED = { label: "Signed by", value: "AACI-designated appraiser" };

export const services: Service[] = [
  /* ---------------- service lines ---------------- */
  {
    slug: "mortgage-financing-appraisal",
    group: "service",
    name: "Mortgage Financing",
    short: "Current market value reports for mortgage financing.",
    icon: "bank",
    answer:
      "We provide independent opinions of market value for mortgage financing, including purchases, refinances, and equity take-outs. We appraise residential, multi-residential, commercial, and other property types.",
    keywords: ["mortgage appraisal Toronto", "refinance appraisal GTA", "commercial mortgage appraisal Ontario"],
    highlights: [{ label: "Value type", value: "Current market value" }, STANDARD, SIGNED],
    bulletsHeading: "What your report includes",
    bullets: [
      "An independent opinion of market value as of the appraisal's effective date",
      "A description of the property and the features relevant to its value",
      "Analysis of comparable sales and other relevant market evidence, with an explanation of how the appraiser reached the value conclusion",
    ],
    forWho: [
      "Borrowers and property owners|arranging a purchase, refinance, or equity take-out",
      "Mortgage brokers and agents|coordinating an appraisal for a financing file",
      "Lenders|including banks, credit unions, and private and alternative lenders",
    ],
    faqs: [
      {
        q: "Will my lender accept a Value Trust appraisal?",
        a: "Many lenders accept independent reports from appraisers who are AIC members, while some order through their own panel. Check with your lender or mortgage broker before booking. They can confirm how the appraisal should be ordered and who the report should be addressed to.",
      },
      {
        q: "Who should order my mortgage appraisal?",
        a: "Check with your lender or mortgage broker before ordering. Some lenders arrange the appraisal directly or through an appraisal management company. Others may allow you to order it from an appraiser they approve. Your lender or broker can confirm the ordering process and who the report should be addressed to.",
      },
      {
        q: "How can I help keep my mortgage appraisal on schedule?",
        a: `Send any relevant property documents as early as possible, ideally before the inspection. The most useful documents depend on the property and the purpose of the appraisal.
- For a purchase: The signed Agreement of Purchase and Sale, including any schedules or amendments.
- For any property: Available floor plans, a survey if available, and records of recent renovations or improvements.
- For an income-producing property: A current rent roll, leases, and recent property income and expense statements.
- For construction or renovations: Architectural drawings, the proposed scope of work, and contractor quotations.
Please share any other documents you think may help us understand the property. Providing what you have upfront gives us time to review it and flag anything else we need, reducing the chance of delays.`,
      },
      {
        q: "Do I need to be present for the appraisal inspection?",
        a: "No. You can arrange access through a lockbox or have an authorized person let the appraiser in. Please confirm the access arrangements with us before the appointment and make sure the appraiser can access all areas of the property.",
      },
    ],
  },
  {
    slug: "non-financing-appraisal",
    group: "service",
    name: "Non-Financing",
    short: "Current and retrospective reports for legal, tax, estate and other uses.",
    icon: "scroll",
    answer:
      "A non-financing appraisal is a report prepared for any purpose other than a mortgage. Value Trust provides current and retrospective appraisal reports for marital separation, tax or litigation purposes, estate settlements, power of sale, assessment appeals, expropriation and more.",
    keywords: ["retrospective appraisal Ontario", "appraisal for divorce Toronto", "estate appraisal GTA", "expropriation appraisal"],
    highlights: [{ label: "Value type", value: "Current or retrospective" }, STANDARD, SIGNED],
    bulletsHeading: "What you get",
    bullets: [
      "Matrimonial & separation",
      "Tax purposes",
      "Litigation",
      "Estate settlements",
      "Power of sale",
      "Property assessment appeals",
      "Expropriation",
    ],
    bulletLinks: {
      "Matrimonial & separation": "marital-separation-appraisal",
      "Tax purposes": "tax-appraisal",
      "Litigation": "litigation-appraisal",
      "Estate settlements": "estate-appraisal",
      "Power of sale": "power-of-sale-appraisal",
      "Property assessment appeals": "assessment-appeal-appraisal",
      "Expropriation": "expropriation-appraisal",
    },
    forWho: ["Lawyers and paralegals", "Executors and estate trustees", "Accountants", "Owners and spouses"],
    faqs: [
      {
        q: "What is a retrospective appraisal?",
        a: "A retrospective appraisal gives a property's market value as of a past date, such as a date of death, a separation date or a tax valuation date. It relies on sales and market conditions from that time.",
      },
    ],
  },
  {
    slug: "advisory-consulting",
    assignments: {
      lead: "We work with property owners, buyers, sellers, investors, businesses, and employers on assignments such as:",
      items: [
        "Buying a home or commercial building|Assess market value before making an offer or committing to a purchase.",
        "Preparing to sell or lease a property|Obtain an independent valuation to help set an asking price.",
        "Negotiating a commercial lease or renewal|Use comparable lease evidence to assess market rent for retail, office, or industrial space.",
        "Converting a property/business to a major franchise brand|Obtain a property appraisal when the franchisor requests one before deciding whether to approve the location.",
        "Reviewing a real estate portfolio|Obtain valuations for multiple properties to inform investment, sale, or planning decisions.",
        "Supporting an employee relocation|Obtain an independent home appraisal for an employer assisting an employee with a work-related move.",
        "Addressing parkland dedication for a development|Obtain an independent land appraisal to support a municipality's review of a cash-in-lieu of parkland dedication payment or to evaluate a valuation the municipality has already provided.",
      ],
      after: "Tell us what decision you're working through. We'll confirm what valuation or analysis would best support it.",
    },
    group: "service",
    name: "Advisory & Consulting",
    short: "Buying, selling, or curious what a property or portfolio is worth.",
    icon: "briefcase",
    answer:
      "We provide independent valuations and market analysis for a wide range of residential and commercial real estate decisions. We work with property owners, buyers, sellers, investors, businesses, and employers.",
    keywords: ["real estate advisory Toronto", "property valuation consulting Ontario", "portfolio valuation"],
    highlights: [{ label: "Value type", value: "Current or retrospective" }, STANDARD, SIGNED],
    bullets: ["An independent opinion of market value as of the agreed valuation date", "A description of the property and the features relevant to its value", "Analysis of comparable sales and other relevant market evidence, with an explanation of how the appraiser reached the value conclusion"],
    forWho: ["Anyone who needs independent real estate advice or a valuation.|We work with homeowners, buyers, sellers, landlords, tenants, investors, businesses, and employers. Whether you're buying a building, negotiating a lease renewal, or helping an employee relocate, we'll help you figure out what kind of appraisal or market analysis would be useful.", "Have something else in mind?|Call us at (647) 783-8979 and tell us what you're working on. We'll talk through how we can help."],
    faqs: [
      {
        q: "I'm not sure what kind of appraisal or advice I need. Where should I start?",
        a: "Tell us about the property, the decision you're facing, and who will use the findings. We'll help you determine whether a market value appraisal, a market rent analysis, or a more focused consulting assignment would be useful.",
      },
      {
        q: "Can you help me decide what to offer for a commercial building?",
        a: "Yes. We can provide an independent opinion of market value before you make an offer. Depending on the property and the scope of work, we may review comparable sales, lease terms, rental income, and operating expenses to help you assess the asking price.",
      },
      {
        q: "Can you estimate market rent for a commercial lease renewal?",
        a: "Yes. We can analyze comparable leases for retail, office, industrial spaces, etc. Where information is available, we also consider differences in lease terms, such as which expenses the tenant pays, so you can compare rents on a consistent basis.",
      },
      {
        q: "Can you prepare an appraisal for a franchise application?",
        a: "Yes. If a franchisor requests an appraisal before approving a site, such as an independent gas station you're proposing to convert to a major brand, send us their valuation requirements and any available site or conversion plans. We'll confirm which property interests and proposed improvements the appraisal should address.",
      },
      {
        q: "Do you provide home appraisals for employee relocation?",
        a: "Yes. We work with employers and relocation companies that need an independent opinion of a home's value as part of an employee move.",
      },
      {
        q: "Can you prepare an appraisal for a municipality's parkland dedication requirement?",
        a: "Yes. If you're building a new property or redeveloping a site, the municipality may require you to set aside land for parks or make a payment instead. This payment is called cash-in-lieu of parkland dedication. We can prepare an independent appraisal of the land to support the municipality's review or help you evaluate a valuation it has already provided.",
      },
    ],
  },

  /* ---------------- non-financing uses ---------------- */
  {
    slug: "marital-separation-appraisal",
    group: "use",
    name: "Matrimonial & Separation",
    short: "Independent values for separation and divorce, current or as of a past date.",
    icon: "scale",
    answer:
      "We provide independent appraisals of matrimonial homes, rental properties, and other real estate involved in a separation or divorce. We can estimate market value as of a past date for a family law matter or provide a current valuation for a potential buyout or sale. We accept engagements from one or both spouses or common-law partners, or from their lawyers, and confirm at the outset who is authorized to rely on the report.",
    keywords: ["divorce appraisal Toronto", "matrimonial home appraisal Ontario", "separation appraisal GTA"],
    highlights: [{ label: "Value type", value: "Current or retrospective" }, STANDARD, SIGNED],
    bulletsHeading: "What your report includes",
    bullets: [
      "An independent opinion of market value as of the agreed date or dates",
      "A description of the property and the features relevant to its value",
      "Analysis of comparable sales and other relevant market evidence, with an explanation of how the appraiser reached the value conclusion",
    ],
    forWho: [
      "Separating spouses|who need an independent and impartial value for settlement discussions or a potential buyout",
      "Family lawyers|seeking an independent appraisal for a client's matter",
      "Mediators|helping parties who agree to obtain a joint appraisal",
    ],
    faqs: [
      {
        q: "Can one appraisal be used by both spouses?",
        a: "Yes. A jointly retained appraisal is common and often saves cost. We remain independent regardless of who retains us.",
      },
      {
        q: "What date should my separation appraisal be based on?",
        a: "We're often asked to estimate the property's market value as of the date of separation. Your family lawyer can confirm the appropriate valuation date for your matter. If you're considering a buyout or sale, you may also need a current market value. When both are needed, we can provide an opinion of value for each date within the same assignment.",
      },
      {
        q: "Can you appraise the property if it was renovated after we separated?",
        a: "Yes, if enough historical evidence is available. A retrospective appraisal considers the property's condition and the market as of the requested date. Older photos, listings, floor plans, and renovation records can help us establish what the property was like at that time.",
      },
      {
        q: "Can the appraisal proceed if I can't arrange access to the property?",
        a: `Possibly. Please let us know about any access restrictions when you request a quote. If you're working with a lawyer, they may be able to help arrange access for the inspection.
If interior access cannot be arranged, we'll review the available information and determine whether a limited inspection or desktop appraisal can support the intended use of the report. The report will explain the scope of the inspection, what we were unable to verify, and any extraordinary assumptions relied on in reaching the opinion of value.`,
      },
    ],
  },
  {
    slug: "estate-appraisal",
    firstReviewer: "Carmen Felix",
    group: "use",
    name: "Estate Settlement",
    short: "Date-of-death and current values for estates.",
    icon: "key",
    answer:
      "We provide independent real estate appraisals to help executors, estate trustees, and their advisors settle an estate. We can estimate a property's market value as of the date of death, even if that date was several years ago, or provide a current valuation when needed. Our reports can support probate applications, tax reporting, and decisions about selling or distributing property among beneficiaries.",
    keywords: ["estate appraisal Toronto", "date of death appraisal Ontario", "probate appraisal GTA"],
    highlights: [{ label: "Value type", value: "Date of death or current" }, STANDARD, SIGNED],
    bullets: ["An independent opinion of market value as of the date of death or another agreed valuation date", "A description of the property and the features relevant to its value", "Analysis of comparable sales and other relevant market evidence, with an explanation of how the appraiser reached the value conclusion"],
    forWho: ["Executors and estate trustees|who need a property valuation for estate administration, probate, or decisions about a sale or distribution", "Estate lawyers and accountants|who need an independent opinion of value to support estate matters or tax reporting", "Beneficiaries|seeking an independent valuation to help inform discussions about a sale, buyout, or distribution"],
    faqs: [
      {
        q: "Can you appraise a property as of the date of death?",
        a: "Yes. This is called a retrospective appraisal. We estimate the property's market value as of the date of death by reviewing comparable sales, market conditions, and available evidence of the property's condition at that time. We can complete the appraisal even if several years have passed.",
      },
      {
        q: "Do I need a date-of-death appraisal or a current appraisal?",
        a: "It depends on what the report is for. Your estate lawyer or accountant can confirm the date needed for estate administration or tax reporting. If the estate is considering a sale or a beneficiary buyout, a current market value may also be helpful. We can provide an opinion of value for each date when both are needed.",
      },
      {
        q: "Can you appraise the property if it has already been sold or renovated?",
        a: "Yes, if enough historical information is available. Older photos, previous listings, floor plans, and renovation records can help us understand what the property was like on the valuation date.",
      },
    ],
  },
  {
    slug: "tax-appraisal",
    heading: "Appraisals for Tax Reporting",
    group: "use",
    name: "Tax Purposes",
    short: "Values for CRA capital gains and other tax filings.",
    icon: "receipt",
    answer:
      "We provide independent appraisals to help you show what your property was worth for Canadian income tax reporting. You might need one if you turn your home into a rental or move back into a rental property (a **change in use**), need to know what a property was worth when its owner passed away, or give or transfer a property to a family member. We can tell you what the property is worth today or estimate what it was worth on a specific date in the past.",
    keywords: ["CRA appraisal Toronto", "capital gains appraisal Ontario", "change of use appraisal"],
    highlights: [{ label: "Value type", value: "Current or retrospective" }, STANDARD, SIGNED],
    bullets: ["An independent opinion of fair market value as of the agreed valuation date", "A description of the property and the features relevant to its value", "Analysis of comparable sales and other relevant market evidence, with an explanation of how the appraiser reached the value conclusion"],
    forWho: ["Property owners and investors|who need to document a property's value when its use changes", "Executors and estate trustees|who need a valuation for estate tax reporting", "Owners and families|who need to establish fair market value for a gift or related-party transfer", "Accountants and tax lawyers|who need an independent opinion of value for a client's file."],
    faqs: [
      {
        q: "What is a deemed disposition?",
        a: "A deemed disposition happens when the Canada Revenue Agency (CRA) treats your property as if you sold it at fair market value (FMV), even though no actual sale took place. That FMV sets your capital gain or loss and becomes the new cost base going forward. Your accountant can confirm how the rules apply to your situation. If you need to show what your property was worth on a specific date, we can prepare an independent appraisal that reflects its value at that time.",
      },
      {
        q: "Can you appraise my property as of the date it became a rental?",
        a: "Yes. We can prepare a retrospective appraisal using sales and market conditions from around the date the property changed use, along with available evidence of its condition at that time. We can also appraise a property as of the date it changed from a rental to personal use.",
      },
      {
        q: "Can I use an appraisal to support my tax filing?",
        a: "Yes. An independent appraisal can help show the Canada Revenue Agency (CRA) what your property was worth on the date relevant to your filing. Our reports are prepared by an AACI-designated appraiser in accordance with CUSPAP and explain the market evidence and analysis behind our opinion of value.",
      },
    ],
  },
  {
    slug: "litigation-appraisal",
    group: "use",
    name: "Litigation",
    short: "Independent values for disputes and court matters.",
    icon: "gavel",
    answer:
      "We provide independent real estate appraisals for legal disputes, including partnership or shareholder disputes, disputes over the division or sale of jointly owned property, damages claims, etc.\n\nWe can estimate a property's market value as of a current date or a specific date in the past. Our reports explain the market evidence, methods, and assumptions behind our opinion of value so lawyers and their clients can understand how we reached our conclusion.",
    keywords: ["litigation appraisal Toronto", "expert appraisal court Ontario"],
    highlights: [{ label: "Value type", value: "Current or retrospective" }, STANDARD, SIGNED],
    bullets: ["An independent, impartial opinion of market value as of the agreed valuation date, whether current or retrospective", "A description of the property and the features relevant to its value", "Analysis of comparable sales and other relevant market evidence, with an explanation of how the appraiser reached the value conclusion", "A clear statement of the scope of work, who may rely on the report, and any material assumptions affecting the valuation", "Expert witness testimony|is available upon request for an additional fee"],
    forWho: ["Litigation lawyers|who need an independent real estate valuation for settlement discussions or court proceedings", "Parties to a dispute|involving jointly owned property, a partnership or shareholder matter, or a claim involving real estate value", "Mediators|assisting parties who agree to obtain an independent appraisal for settlement discussions"],
    faqs: [
      {
        q: "Do you provide expert witness testimony?",
        a: "Yes. Expert witness testimony in court is available upon request for an additional fee. If you or your lawyer anticipate needing testimony, let us know so we can discuss the scope of the engagement. Our role is to explain our independent opinion of value and the evidence supporting it.",
      },
      {
        q: "What date should my litigation appraisal be based on?",
        a: "Ask your lawyer to confirm which date the appraisal should address. Depending on the dispute, you may need the property's current market value, its value on a specific date in the past, or both.",
      },
      {
        q: "Can you appraise a property as of a date several years ago?",
        a: "Yes, provided sufficient historical evidence is available. For a **retrospective appraisal**, we review market evidence from around the requested date and consider what the property was like at that time. Older photos, listings, floor plans, and renovation records can help.",
      },
      {
        q: "Can you review an appraisal prepared for the other party?",
        a: "If you have concerns about an existing report, we can discuss whether an appraisal review or a second appraisal fits your needs. A review can address specific concerns about the existing report's analysis or assumptions. A second appraisal provides a separate opinion of value based on our own analysis.",
      },
      {
        q: "Can the appraisal proceed if access to the property is limited?",
        a: "Possibly. Tell us about any access restrictions. We'll review the available information and determine whether a limited inspection or desktop appraisal can support the intended use. The report will explain the scope of work and any material assumptions.",
      },
    ],
  },
  {
    slug: "power-of-sale-appraisal",
    firstReviewer: "Dennis Ralph",
    group: "use",
    name: "Power of Sale",
    short: "Market value support for lenders selling a property.",
    icon: "tag",
    answer:
      "We provide independent opinions of market value to help mortgagees and their legal counsel make informed decisions about listing and selling a property under power of sale.\n\nOur reports explain the comparable sales and market evidence behind our opinion of value. We also document property condition, occupancy information, and any inspection limitations relevant to the valuation.",
    keywords: ["power of sale appraisal Ontario", "lender appraisal power of sale"],
    highlights: [{ label: "Value type", value: "Current market value" }, STANDARD, SIGNED],
    bullets: ["An independent opinion of current market value to support the mortgagee's listing and sale decisions", "An explanation of the comparable sales and other market evidence supporting our opinion of value", "A description of the property's condition, available occupancy information, and any inspection limitations or material assumptions"],
    forWho: ["Private and institutional mortgagees|preparing to sell a property under power of sale", "Legal counsel acting for the mortgagee|who need an independent opinion of market value", "Real estate agents acting on behalf of the mortgagee|who are coordinating the appraisal or preparing the property for listing"],
    faqs: [
      {
        q: "Do we need two appraisals for a power of sale?",
        a: "Obtaining at least two independent appraisals is a recommended practice for Ontario power of sale files. A second opinion gives the mortgagee another basis for assessing market value, especially if the property is unusual or the available sales evidence is limited. If you already have one appraisal, we can provide a separate, independent opinion of value.",
      },
      {
        q: "Can a real estate agent request the appraisal on behalf of the mortgagee?",
        a: "Yes. A real estate agent acting on behalf of the mortgagee can contact us to request a quote and coordinate access. Before we begin, we'll confirm who is retaining us, who is authorized to rely on the report, and where the completed report should be sent.",
      },
      {
        q: "Can you complete the appraisal if interior access is limited?",
        a: "Possibly. Tell us what access is available and whether the property is occupied or vacant. We'll confirm whether an exterior-only or other limited inspection can support the intended use. The report will explain what we could verify and any material assumptions affecting the valuation.",
      },
      {
        q: "Can we get an appraisal before deciding whether to proceed with a power of sale?",
        a: "Yes. If you're evaluating your options and want an indication of the property's market value, we can discuss a desktop or drive-by appraisal. A desktop appraisal relies on available property records and market data. A drive-by appraisal also includes an exterior observation from a public vantage point.\nDepending on the information available and how you intend to use the report, we can provide an indicative range of market value. We'll confirm the scope and explain any limitations upfront. If you decide to proceed with the sale, we can discuss whether a more detailed appraisal with an interior inspection is appropriate.",
      },
    ],
  },
  {
    slug: "assessment-appeal-appraisal",
    heading: "Appraisals for Property Assessment Appeals",
    group: "use",
    name: "Assessment Appeals",
    short: "Evidence for property assessment (MPAC) appeals.",
    icon: "coins",
    answer:
      "If you're questioning the value on your Municipal Property Assessment Corporation (MPAC) assessment notice, we can provide an independent opinion of your property's market value as of the date used for that assessment.\n\nWe review the property's characteristics, comparable sales, and market conditions relevant to that date. Our report explains the evidence behind our opinion of value and can support a Request for Reconsideration with MPAC or an appeal to the Assessment Review Board.",
    keywords: ["MPAC appeal appraisal", "property tax appeal Toronto", "assessment appeal Ontario"],
    highlights: [{ label: "Value type", value: "Date of assessment" }, STANDARD, SIGNED],
    bullets: ["An independent opinion of market value as of the legislated valuation date for the assessment under review", "A description of the property and the features relevant to its value", "Analysis of comparable sales and other relevant market evidence, with an explanation of how the appraiser reached the value conclusion"],
    forWho: ["Property owners|seeking an independent opinion of value for a Request for Reconsideration or an assessment appeal", "Property tax agents and consultants|who need valuation evidence for a client's assessment matter", "Lawyers and paralegals|seeking an independent appraisal to support a client's assessment review or appeal"],
    faqs: [
      {
        q: "Do I need an appraisal to challenge my MPAC assessment?",
        a: "It depends on what you're challenging. If MPAC has the wrong lot size, building area, or other property details, start by gathering records that show the discrepancy and reach out to MPAC. If the issue is the assessed value, an independent appraisal can provide market evidence to support your position.",
      },
      {
        q: "Why is my MPAC assessment different from what my property is worth today?",
        a: "Ontario has postponed its province-wide reassessment. MPAC confirms that assessments for the 2027 property tax year continue to use January 1, 2016 as the valuation date. MPAC can still update individual assessments to reflect changes such as new construction, additions, or a change in use. If you're challenging the market value used in your assessment, we analyze sales and market conditions relevant to that valuation date.",
      },
      {
        q: "What's the difference between a Request for Reconsideration and an appeal?",
        a: "A Request for Reconsideration (RfR) asks MPAC to review your assessment. An appeal is filed with the Assessment Review Board (ARB). For residential, farm, and managed forest properties, the RfR generally comes first.",
      },
      {
        q: "Can my lawyer, paralegal, or property tax consultant request the appraisal?",
        a: "Yes. We work with property owners and their representatives. Before we begin, we'll confirm who is retaining us, who is authorized to rely on the report, and whether it will support an MPAC reconsideration or an ARB appeal.",
      },
      {
        q: "Can you provide expert testimony at an Assessment Review Board hearing?",
        a: "Expert witness services may be arranged for an additional fee, depending on the assignment and our availability.",
      },
      {
        q: "Can I challenge my assessment if similar nearby properties are assessed lower?",
        a: "Yes. This is called an assessment equity issue. Under section 44(3)(b) of Ontario's Assessment Act, the Assessment Review Board considers how similar properties in the vicinity are assessed and makes an equitable adjustment if it would reduce the assessment. A lower assessment on a nearby property can be a starting point. The strength of the comparison depends on how similar the properties are in location, size, use, and other relevant characteristics.\nIf you think your property is assessed higher than similar properties, send us your MPAC Property Assessment Notice and the addresses of the properties you're comparing. We can help identify what valuation evidence may be useful for your review or appeal.",
      },
    ],
  },
  {
    slug: "expropriation-appraisal",
    group: "use",
    name: "Expropriation",
    short: "Fair compensation when a property is taken or affected.",
    icon: "road",
    answer:
      "We provide independent real estate appraisals when a public authority acquires all or part of a property through expropriation. We assess the market value of the property or property interest being acquired and, where applicable, analyze how a partial acquisition affects the value of the remaining property.\n\nOur reports explain the market evidence and reasoning behind our opinion of value to help property owners, legal counsel, and public authorities assess compensation.",
    keywords: ["expropriation appraisal Ontario", "expropriation compensation appraisal"],
    highlights: [{ label: "Value type", value: "Current or retrospective" }, STANDARD, SIGNED],
    bullets: ["An independent opinion of market value for the property or property interest being acquired, as of the applicable valuation date", "A description of the property and the features relevant to its value", "Analysis of comparable sales and other relevant market evidence, with an explanation of how the appraiser reached the value conclusion", "Where applicable, an analysis of how a partial acquisition affects the market value of the remaining property"],
    forWho: ["Property owners|whose land or property rights are being acquired, in whole or in part, by a public authority.", "Expropriation lawyers|who need independent valuation evidence for compensation discussions or proceedings.", "Public authorities|seeking an independent appraisal to inform an acquisition or assess its impact on the remaining property."],
    faqs: [
      {
        q: "I received an offer from a public authority. Can I get my own appraisal?",
        a: "Yes. We can provide an independent opinion of value to help you and your lawyer assess the offer.",
      },
      {
        q: "Can you appraise a partial acquisition or an easement?",
        a: "Yes. We can appraise a portion of land or a specific property interest, such as an easement or subsurface interest. Where applicable, we also assess whether the acquisition affects the market value of the property you retain. That may involve examining changes to access, parking, or how the remaining land can be used.",
      },
      {
        q: "What date will the appraisal use?",
        a: "The valuation date depends on the circumstances of the acquisition. If you're working with an expropriation lawyer, ask them to confirm the date the report should address. We can prepare a retrospective appraisal if a past date is needed and sufficient historical evidence is available.",
      },
      {
        q: "Will the appraisal tell me how much compensation I'm entitled to?",
        a: "Our appraisal provides an independent opinion of market value and, where applicable, analyzes any impact on the value of the remaining property. Your lawyer can advise on the full compensation claim, which may involve items beyond the property valuation.",
      },
      {
        q: "Do you provide expert witness testimony?",
        a: "Yes. Expert witness testimony is available upon request for an additional fee.",
      },
    ],
  },

  /* ---------------- property types ---------------- */
  {
    slug: "residential-appraisal",
    group: "property",
    name: "Residential",
    short: "Houses, condos and townhomes.",
    icon: "home",
    answer:
      "We provide independent appraisals for detached and semi-detached homes, townhomes, condominiums, and custom homes. We help clients determine what a property is worth today or on a specific date in the past.\n\nWhether you're buying, selling, refinancing, settling an estate, or handling a separation or tax matter, we'll confirm the purpose of the appraisal and the valuation date before we begin.",
    keywords: ["home appraisal Toronto", "residential appraiser GTA", "condo appraisal Toronto"],
    highlights: [{ label: "Property", value: "Houses · condos · townhomes" }, STANDARD, SIGNED],
    bullets: ["An independent opinion of the property's market value as of the agreed date, whether current or in the past", "A description of features relevant to value, such as living area, layout, condition, and parking", "An explanation of how comparable sales and other market evidence support our opinion of value"],
    forWho: ["Homeowners, buyers, and sellers|who need a valuation before making an offer, setting an asking price, or making another decision about the property", "Lenders and mortgage brokers|who need an appraisal for a purchase, refinance, or equity take-out", "Lawyers, accountants, and estate trustees|who need a property valuation for a legal, tax, or estate matter"],
    faqs: [
      {
        q: "Can you appraise a custom home or a property under construction?",
        a: "Yes. If you need a valuation based on the proposed finished home, send us the architectural drawings, specifications, and details of the work remaining. We'll confirm whether an as-if-complete appraisal is appropriate for your assignment.",
      },
      {
        q: "Can I order an appraisal directly for mortgage financing?",
        a: "Check with your lender or mortgage broker before ordering. Some lenders arrange the appraisal directly or through an appraisal management company. Others may allow you to order it from an appraiser they approve. Your lender or broker can confirm the ordering process and who the report should be addressed to.",
      },
    ],
  },
  {
    slug: "multi-residential-appraisal",
    noEvaluationFaq: true,
    group: "property",
    name: "Multi-Residential",
    short: "Duplexes, triplexes, multiplexes and apartment buildings.",
    icon: "building",
    answer:
      "We provide independent market valuations for properties with two or more residential units, from duplexes and triplexes to larger apartment buildings. We consider the property's unit mix, condition, rental income, operating expenses, and comparable sales to explain what supports its value.\n\nWe prepare reports for purchases, refinancing, and other purposes, including estate settlement, tax reporting, and portfolio planning.",
    keywords: ["multiplex appraisal Toronto", "apartment building appraisal Ontario", "income property appraisal"],
    highlights: [{ label: "Property", value: "2+ units" }, STANDARD, SIGNED],
    bullets: ["An independent opinion of the property's market value as of the agreed date, whether current or in the past", "A description of the building, including the number and types of units, occupancy, and condition, based on the information available", "An analysis of existing rents, market rents, vacancy, and operating expenses, where relevant", "An explanation of how the property's income and comparable sales support our opinion of value"],
    forWho: ["Owners, landlords, and investors|evaluating a purchase, sale, refinance, or portfolio decision", "Lenders and mortgage brokers|who need to understand the property's value and the income supporting it", "Developers|evaluating a proposed rental building, conversion, or addition", "Lawyers, accountants, and estate trustees|who need a valuation for an estate, tax, or legal matter"],
    faqs: [
      {
        q: "What if the tenants are paying below-market rent?",
        a: "We consider the rents tenants actually pay alongside market rents for comparable units. We also consider lease terms and occupancy, and explain how those factors affect our opinion of value.",
      },
      {
        q: "Do you need to inspect every unit?",
        a: "We'll confirm the inspection scope based on the building, the purpose of the appraisal, and any lender requirements. Let us know if access to any units is limited so we can plan the inspection and explain any resulting limitations.",
      },
      {
        q: "Can you appraise a proposed multiplex or apartment building?",
        a: "Yes. If you need an opinion of value based on the completed project, send us the drawings, unit mix, specifications, and any available approvals. We'll confirm whether an as-if-complete appraisal is appropriate.",
      },
      {
        q: "Do you use my actual operating expenses or typical expenses for similar buildings?",
        a: "We start with the property's reported expenses. Where appropriate, we compare them with typical costs for similar buildings and adjust for unusual or one-time items. The report explains which expenses we used and why.",
      },
      {
        q: "How do vacant or owner-occupied units affect the appraisal?",
        a: "We consider which units are vacant or owner-occupied, their condition, and the rent that comparable units command. Where appropriate, we estimate market rent for those units and account for vacancy and the time it may take to lease them.",
      },
      {
        q: "How does a capitalization rate affect my property's value?",
        a: "A capitalization rate, or cap rate, helps translate a building's annual net operating income into an indication of value. For the same income, a higher cap rate indicates a lower value. We use relevant sales and other market evidence to support the rate and explain why it fits the property.",
      },
    ],
  },
  {
    slug: "commercial-appraisal",
    noEvaluationFaq: true,
    firstReviewer: "Kaladar Hwy7",
    group: "property",
    name: "Commercial",
    short: "Retail, office and mixed-use property.",
    icon: "shop",
    answer:
      "We provide independent opinions of market value for commercial properties, from storefronts and office units to hotels, mixed-use buildings, and development sites. We prepare appraisals for purchases, sales, refinancing, portfolio planning, and estate, tax, and legal matters.\n\nWhether your property is owner-occupied, leased, or vacant, we'll confirm the purpose, valuation date, and scope before we begin.",
    keywords: ["commercial appraisal Toronto", "commercial appraiser GTA", "mixed-use appraisal Ontario"],
    highlights: [{ label: "Property", value: "Retail, office, hospitality, mixed-use, and development land" }, STANDARD, SIGNED],
    bullets: ["An independent opinion of the property's market value as of the agreed date, whether current or in the past", "A description of the property and the features that affect its value, including its location, size, condition, and occupancy", "An analysis of lease terms, market rents, vacancy, and operating expenses, where relevant", "An explanation of how comparable transactions and the applicable valuation approaches support our opinion of value"],
    forWho: ["Property owners, investors, and developers|evaluating an acquisition, sale, redevelopment, or portfolio decision", "Business owners|assessing the value of premises they own or plan to purchase", "Lenders and mortgage brokers|arranging appraisals for commercial financing", "Lawyers and accountants|who need an independent valuation for an estate, tax, or legal matter"],
    faqs: [
      {
        q: "Can you appraise an owner-occupied or vacant commercial property?",
        a: "Yes. We review comparable sales and, where relevant, comparable leases to assess what buyers would pay and what the space could reasonably rent for.",
      },
      {
        q: "How do you account for expenses paid by tenants?",
        a: "We review the leases and operating statements to identify which expenses tenants pay directly, which costs they reimburse, and which costs the owner bears. This helps us estimate the property's net operating income.",
      },
      {
        q: "Does an appraisal of a hotel or restaurant include the business value?",
        a: "It depends on the assignment. We'll confirm upfront what needs to be valued. If the request extends beyond the real estate to include equipment or the operating business, we'll discuss the scope and whether another specialist is needed.",
      },
      {
        q: "Can you estimate market rent for a commercial lease renewal?",
        a: "Yes. We can prepare a market rent analysis using comparable leases. Where information is available, we account for differences in lease terms and which expenses the tenant pays.",
      },
    ],
  },
  {
    slug: "industrial-appraisal",
    noEvaluationFaq: true,
    group: "property",
    name: "Industrial",
    short: "Warehouses, plants and industrial condos.",
    icon: "factory",
    answer:
      "We provide independent opinions of market value for warehouses, distribution centres, manufacturing facilities, flex space, and industrial condominium units. We prepare appraisals for purchases, sales, refinancing, portfolio planning, and estate, tax, and legal matters.\n\nWe consider how the property's location, layout, loading access, and building specifications affect what buyers would pay or what tenants would rent it for.",
    keywords: ["industrial appraisal Toronto", "warehouse appraisal GTA", "industrial property appraiser Ontario"],
    highlights: [{ label: "Property", value: "Warehouses, manufacturing facilities, flex space, and industrial condos" }, STANDARD, SIGNED],
    bullets: ["An independent opinion of the property's market value as of the agreed date, whether current or in the past", "A description of the site and building features that affect value, such as clear height, loading doors, truck access, power supply, office buildout, and outdoor storage", "An analysis of comparable sales and, where relevant, leases, market rents, and operating expenses", "An explanation of the valuation methods, market evidence, and any material assumptions supporting our conclusion"],
    forWho: ["Property owners and investors|evaluating a purchase, sale, refinance, or portfolio decision", "Businesses|buying, selling, or refinancing the premises they operate from", "Lenders and mortgage brokers|arranging financing for industrial real estate", "Lawyers and accountants|who need an independent valuation for an estate, tax, or legal matter"],
    faqs: [
      {
        q: "Can you appraise an owner-occupied or vacant industrial building?",
        a: "Yes. We can assess market value even when the property has no rental income. We review sales of comparable properties and, where relevant, market rents for similar spaces.",
      },
      {
        q: "Which building features matter most in an industrial appraisal?",
        a: "It depends on how buyers or tenants are likely to use the property. A distributor may place more weight on clear height, dock loading, and truck circulation, while a manufacturer may place more weight on electrical capacity, floor layout, and specialized improvements. We look at how the market values those features for the type of property being appraised.",
      },
      {
        q: "Does the appraisal include machinery or production equipment?",
        a: "We'll confirm which assets are included before we begin. If you need a separate opinion of value for machinery, equipment, or the operating business, we'll discuss whether a specialist is needed.",
      },
    ],
  },
  {
    slug: "agricultural-appraisal",
    noEvaluationFaq: true,
    group: "property",
    name: "Agricultural",
    short: "Farms and rural land.",
    icon: "barn",
    answer:
      "We provide independent opinions of market value for working farms, hobby farms, farmland, and rural acreage. We prepare appraisals for purchases, sales, mortgage financing, estate settlement, tax reporting, and family transfers.\n\nWe look at how the land and buildings contribute to the property's overall value. Depending on the property, that may include the amount of workable acreage, soil and drainage, road access, and the condition and usefulness of the farmhouse, barns, and other outbuildings.",
    keywords: ["farm appraisal Ontario", "agricultural land appraisal", "rural property appraisal Southern Ontario"],
    highlights: [{ label: "Property types", value: "Working farms, hobby farms, and rural land" }, STANDARD, SIGNED],
    bullets: ["An independent opinion of the property's market value as of the agreed date, whether current or in the past", "A description of the land, including total and workable acreage, access, and other characteristics relevant to value", "An assessment of how any residence, barns, or other improvements contribute to the property's overall value", "An explanation of the comparable sales and other market evidence supporting our opinion, along with any material assumptions"],
    forWho: ["Farm owners and families|considering a sale, refinance, or transfer to the next generation", "Buyers and investors|evaluating farmland or a rural property before purchase", "Lenders and mortgage brokers|arranging financing for agricultural property", "Estate trustees, lawyers, and accountants|who need a valuation for estate settlement, tax reporting, or a family transfer"],
    faqs: [
      {
        q: "How do you account for workable acreage?",
        a: "We consider how much of the property can be farmed and how the rest is used, such as for the farmhouse, outbuildings, woodland, or wetlands. We then compare the property with sales of farms or rural parcels with similar land characteristics and improvements.",
      },
      {
        q: "Can you appraise farmland that's rented to another farmer?",
        a: "Yes. Please share the lease or tell us about any informal rental arrangement. We'll consider the acreage rented, the rent paid, and the lease terms where relevant to the valuation.",
      },
      {
        q: "Does the appraisal include farm equipment, livestock, or production quota?",
        a: "We'll confirm what's included before we begin. If you need a separate value for equipment, livestock, quota, or the operating business, let us know so we can discuss the scope and whether a specialist is needed.",
      },
    ],
  },
  {
    slug: "institutional-appraisal",
    noEvaluationFaq: true,
    group: "property",
    name: "Institutional",
    short: "Places of worship, schools and community property.",
    icon: "school",
    answer:
      "We provide independent opinions of market value for institutional and special-purpose properties, including places of worship, schools, community centres, and care facilities. We prepare reports for purchases, sales, mortgage financing, and decisions about whether to retain, repurpose, or sell a property.\n\nWe consider how the building was designed, how it is used, and what other uses may be feasible. When few similar properties have sold, we explain what other evidence we considered and how it supports our opinion of value.",
    keywords: ["institutional property appraisal Ontario", "church appraisal Toronto", "special purpose property appraisal"],
    highlights: [{ label: "Property", value: "Special purpose" }, STANDARD, SIGNED],
    bullets: ["An independent opinion of the property's market value as of the agreed date, whether current or in the past", "A description of the property's layout, condition, and specialized features relevant to value", "An analysis of the existing use and, where relevant, zoning, known use restrictions, and potential alternative uses", "An explanation of the valuation methods and evidence supporting our conclusion, including sales, cost, or income evidence where applicable"],
    forWho: ["Boards, trustees, and congregations|considering a purchase, sale, refinance, or change in use", "Non-profits, charities, and institutional operators|evaluating a facility or planning for future space needs", "Lenders and mortgage brokers|arranging financing for an institutional or special-purpose property", "Lawyers and other advisors|who need an independent valuation for a client's transaction or planning decision"],
    faqs: [
      {
        q: "How do you value a property when few similar buildings have sold?",
        a: "We start with the most relevant sales available and may expand our search to other markets. Depending on the assignment, we may also consider land value and the cost to replace the improvements, with allowances for age, condition, and how well they serve their intended use. The report explains which evidence carries the most weight and why.",
      },
      {
        q: "Can you assess what the property might be worth if it were used for something else?",
        a: "Yes. If you're considering converting a school, place of worship, or other facility, we can discuss a valuation based on the proposed use. We'll review the available plans and zoning information and identify any approvals or assumptions the analysis depends on.",
      },
      {
        q: "Can you appraise a vacant school or place of worship?",
        a: "Yes. We consider the property's condition, the suitability of the existing building, and demand from potential buyers. Let us know if any areas are inaccessible or if you're aware of restrictions that could affect how the property is used.",
      },
    ],
  },
];

export const serviceLines = services.filter((s) => s.group === "service");
export const serviceUses = services.filter((s) => s.group === "use");
/** Property types in display order (agricultural last). */
const PROPERTY_ORDER = ["residential-appraisal", "multi-residential-appraisal", "commercial-appraisal", "institutional-appraisal", "industrial-appraisal", "agricultural-appraisal"];
export const propertyTypes = PROPERTY_ORDER.map((slug) => services.find((s) => s.slug === slug)!);

/** Client copy as plain one-line text (no **bold** markers, paragraphs joined): cards, meta, schema, llms.txt. */
export const plain = (t: string) => t.replace(/\*\*/g, "").replace(/\|/g, " ").replace(/\s*\n+\s*/g, " ");

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/** Old service URLs, kept alive as redirects. */
export const legacyServiceRedirects: Record<string, string> = {
  "mortgage-refinance-appraisal": "mortgage-financing-appraisal",
  "private-lending-appraisal": "mortgage-financing-appraisal",
  "estate-probate-appraisal": "estate-appraisal",
  "divorce-separation-appraisal": "marital-separation-appraisal",
  "capital-gains-cra-appraisal": "tax-appraisal",
  "property-tax-assessment-appeal": "assessment-appeal-appraisal",
  "pre-listing-fsbo-appraisal": "advisory-consulting",
  "pre-purchase-appraisal": "advisory-consulting",
  "condo-appraisal": "residential-appraisal",
  "litigation-expert-witness": "litigation-appraisal",
};

/** The services shown in the "What we do" grid (the non-financing umbrella is represented by its uses). */
const WHAT_WE_DO = [
  "mortgage-financing-appraisal",
  "marital-separation-appraisal",
  "estate-appraisal",
  "tax-appraisal",
  "litigation-appraisal",
  "power-of-sale-appraisal",
  "assessment-appeal-appraisal",
  "expropriation-appraisal",
  "advisory-consulting",
];
export const whatWeDo = WHAT_WE_DO.map((slug) => services.find((s) => s.slug === slug)!);
