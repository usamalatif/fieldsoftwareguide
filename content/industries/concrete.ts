import type { Industry } from '@/lib/industries'

/**
 * Concrete: VERIFIED (researched 2026-12-01, batch 38 draft).
 * QuoteIQ concrete contractor page (fetched 2026-12-01): flatwork (driveways, patios, sidewalks, slabs,
 * stamped, colored and exposed aggregate, sealing, tear out, crack repair); MapMeasure Pro (Beginner and
 * up) saves square footage from satellite outlines to the estimate line; estimates on every plan with
 * square-foot price lines, finish upcharges, add-ons, a minimum price and good/better/best finish options;
 * deposits, partial payments and card on file on every plan; calendar with a 10-day weather strip and a
 * crew filter (every plan), job assignment on Pro, crews on Max; pre-pour checklists and QuoteIQ Cam photos
 * (Beginner and up); job costing and QuickBooks Online on Pro. Its safety and regulatory references and
 * savings claims are not used. Service Fusion concrete page (fetched 2026-12-01): mostly generic; its FAQ
 * says dispatch software can manage crews, equipment and deliveries; estimates with options and eSign,
 * GPS fleet tracking, online booking, card and ACH invoices, QuickBooks sync; savings claim not used.
 * Jobber, Housecall Pro, Workiz and FieldPulse: no concrete page checked; prices or features only from
 * their pricing pages as already verified on this site. ServiceTitan and Commusoft not checked.
 */
export const concrete: Industry = {
  slug: 'concrete',
  name: 'Concrete',
  icon: '🧱',
  category: 'Trades',
  metaDescription:
    'Compare concrete contractor software for square-foot quotes, finish options, deposits, weather-aware crew scheduling and job costing. Verified prices.',
  datePublished: '2026-12-02',

  answer:
    'Concrete contractors quote by the square foot, take a deposit before the pour and schedule crews around the weather, so measuring, square-foot pricing, deposits and crew scheduling matter most. QuoteIQ has the most detailed concrete page we found: square-foot price lines with finish upcharges and a minimum price, deposits on every plan, a 10-day weather strip on the calendar and satellite measuring from Beginner ($99.99 a month for 2 users). Service Fusion has a concrete page with crew, equipment and delivery dispatch and unlimited users, from $220 a month billed annually. Jobber starts at $29 and Housecall Pro at $59 a month billed annually, and Workiz and FieldPulse are quote only, but we found no concrete page for any of them.',

  intro:
    'Most concrete work is flatwork: driveways, patios, sidewalks and slabs, often with a choice of broom, colored or stamped finish. The owner measures the area, prices it by the square foot with add-ons such as tear out or sealing, and takes a deposit before ordering material. Pour days depend on the weather and on getting the crew, pump and delivery to the site at the same time, and many jobs need photos and a checklist before the pour. Rules for permits, deposits and site safety vary, so check your local rules.',

  keyFeatures: [
    'Square-foot measuring that feeds the estimate',
    'Square-foot pricing with finish upcharges and add-ons',
    'Good, better, best finish options on one quote',
    'Deposits and partial payments before the pour',
    'Crew scheduling with a weather forecast',
    'Pre-pour checklists, photos and job costing',
  ],

  priceRange: {
    min: 29,
    max: null,
    note: 'Concrete pages with prices: QuoteIQ $29.99 to $699.99 a month billed monthly (1 to 20 users, $25 per extra user); Service Fusion $220, $339 or $552 a month billed annually ($259, $399, $649 monthly) with unlimited users. Generalist FSM: Jobber from $29/mo and Housecall Pro from $59/mo, billed annually. Workiz and FieldPulse are quote only.',
    source: { name: 'Jobber pricing', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
    structured: false,
  },

  search: { monthlyVolume: null, kd: null, cpc: null },

  reviewedCount: 6,

  providers: [
    {
      slug: 'jobber',
      positioning: 'Lowest published generalist price; quotes on every plan',
      monthlyFromUsd: 29,
      fit: {
        bestFor: 'Small concrete crews that want quotes, scheduling and invoicing at a known price',
        strengths: [
          'Published plans from $29/month billed annually; quotes and online booking on every plan',
          'Automatic payments and QuickBooks Online from Connect',
        ],
        limitations: [
          'We did not check a Jobber concrete page, so no square-foot or weather feature is listed',
          'QuickBooks Desktop is not supported',
        ],
      },
    },
    {
      slug: 'housecall-pro',
      positioning: 'Published price; QuickBooks Online and Desktop on Essentials',
      monthlyFromUsd: 59,
      fit: {
        bestFor: 'Concrete companies that want a known monthly price for a small team',
        strengths: [
          'Online booking from Basic; flat-rate pricing and QuickBooks Online and Desktop on Essentials',
          'Essentials covers up to 5 users for $149/mo billed annually',
        ],
        limitations: [
          'We could not check a Housecall Pro concrete page, so no concrete feature is listed',
          'Route optimization and Recurring Service Plans need MAX ($299/mo billed annually)',
        ],
      },
    },
    {
      slug: 'workiz',
      positioning: 'Quote-only generalist with online booking and QuickBooks Online',
      monthlyFromUsd: null,
      fit: {
        bestFor: 'Concrete companies that also run other trades in Workiz',
        strengths: [
          'Online booking and QuickBooks Online sync on every plan',
          'Sales proposals on Ultimate per its pricing page',
        ],
        limitations: [
          'Its industries list has no concrete page',
          'Every plan is “Request pricing”',
        ],
      },
    },
    {
      slug: 'fieldpulse',
      positioning: 'Quote-only; job costing on its contractors page',
      monthlyFromUsd: null,
      fit: {
        bestFor: 'Growing contractors that want job costing and financing in one tool',
        strengths: [
          'Its contractors page lists estimates with contract-based pricing, job costing and profitability tracking',
          'Financing, a customer portal, custom forms and QuickBooks integration',
        ],
        limitations: [
          'No concrete page; seat-based pricing is not published',
          'Square-foot measuring and weather scheduling are not described',
        ],
      },
    },
  ],

  bySize: [
    { size: 'Owner who quotes driveways and patios', pick: 'QuoteIQ Beginner ($99.99/mo, 2 users)', why: 'Satellite square-foot measuring into the estimate, finish options, deposits and pre-pour checklists with photos. Essentials ($29.99) lacks measuring and photos.' },
    { size: 'Crew that needs job margin', pick: 'QuoteIQ Pro ($199.99/mo, 4 users)', why: 'Adds job assignment, job costing and QuickBooks Online to the concrete estimating tools.' },
    { size: 'Company with several crews and trucks', pick: 'Service Fusion Starter ($220/mo billed annually)', why: 'Unlimited users, drag-and-drop dispatch, GPS fleet tracking and QuickBooks sync. Its concrete page is mostly general field service copy.' },
    { size: 'Contractor who wants a big generalist', pick: 'Jobber or Housecall Pro', why: 'Published prices from $29 and $59 a month billed annually. Test square-foot price lines and deposits in a trial, since we found no concrete page for either.' },
  ],

  extraSections: [
    {
      id: 'concrete-quotes-pours',
      heading: 'Square-foot quotes, deposits and pour days: what to test',
      paragraphs: [
        'Quote a real driveway. QuoteIQ outlines the area on a satellite image and saves the square footage to the estimate line (Beginner and up), then prices it with finish upcharges, add-ons such as tear out or sealing, and a minimum price for small jobs. Its options estimate lets the customer pick broom, colored or stamped in the browser. With a generalist tool, check that you can set a square-foot price and a minimum. Our [quoting software guide](/guides/field-service-quoting-software) compares options quotes across tools.',
        'Then book the pour. QuoteIQ takes the deposit on the estimate and shows a 10-day weather strip on the calendar, and Service Fusion dispatches crews with job details by text. Check how each tool moves a pour when the forecast changes and how it tracks labor and material against the job: QuoteIQ has job costing on Pro and up. See our [job costing guide](/guides/job-costing-software-for-contractors) and our [customer financing guide](/guides/contractor-financing-software) for larger jobs.',
      ],
    },
  ],

  mistakes: [
    'Measuring on paper and retyping the numbers. Use a tool that puts square footage straight into the quote.',
    'Quoting one finish. Show broom, colored and stamped options on the same quote.',
    'Ordering material before the deposit clears. Take the deposit when the quote is accepted.',
    'Scheduling pours without checking the forecast. Pick a calendar that shows the weather.',
  ],

  faqs: [
    {
      question: 'What is the best software for a concrete contractor?',
      answer:
        'QuoteIQ has the most detailed concrete page we found, with square-foot pricing, finish options, deposits and a weather strip, from $29.99 a month (measuring from Beginner at $99.99). Service Fusion has a concrete page with unlimited users from $220 a month billed annually.',
    },
    {
      question: 'How much does concrete contractor software cost?',
      answer:
        'QuoteIQ costs $29.99 to $699.99 a month billed monthly, plus $25 per extra user. Service Fusion is $220 to $552 a month billed annually. Jobber starts at $29 and Housecall Pro at $59 a month, billed annually. Workiz and FieldPulse are quote only.',
    },
    {
      question: 'Can concrete software measure square footage?',
      answer:
        'Yes. QuoteIQ’s MapMeasure Pro, on Beginner and up, outlines driveways, patios and slabs on satellite images and saves the square footage to the estimate. We did not find this on the other tools we checked.',
    },
    {
      question: 'Can I take a deposit before the pour?',
      answer:
        'QuoteIQ takes deposits and partial payments on every plan, and the estimate turns accepted when the deposit is paid. Service Fusion takes card and ACH payments online. Check how other tools tie the deposit to the job.',
    },
    {
      question: 'Does concrete software show the weather?',
      answer:
        'QuoteIQ’s calendar shows a weather strip with 24-hour and 10-day forecasts on the Day view. We did not find a weather view on the other concrete pages we checked.',
    },
    {
      question: 'Which concrete software works with QuickBooks?',
      answer:
        'Service Fusion syncs customers, invoices and payments with QuickBooks, and QuoteIQ includes QuickBooks Online from Pro. Jobber offers QuickBooks Online from Connect, and Housecall Pro lists Online and Desktop on Essentials.',
    },
  ],

  lastUpdated: '2026-12-02',
  dataVerified: true,
  sources: [
    { name: 'QuoteIQ concrete contractor software', url: 'https://myquoteiq.com/industries/concrete-contractor-software/', checked: '2026-12-01' },
    { name: 'QuoteIQ pricing', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
    { name: 'Service Fusion concrete contractor software', url: 'https://www.servicefusion.com/concrete-contractor-service-software', checked: '2026-12-01' },
    { name: 'Service Fusion pricing', url: 'https://www.servicefusion.com/pricing', checked: '2026-11-24' },
    { name: 'FieldPulse software for contractors', url: 'https://www.fieldpulse.com/solutions/contractors', checked: '2026-12-01' },
    { name: 'Workiz industries (no concrete)', url: 'https://www.workiz.com/industries/', checked: '2026-12-01' },
    { name: 'Workiz pricing plans', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-11-24' },
    { name: 'Jobber pricing (plans)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
    { name: 'Housecall Pro pricing (plans, plan data)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  ],
}
