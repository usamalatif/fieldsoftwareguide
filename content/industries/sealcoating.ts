import type { Industry } from '@/lib/industries'

/**
 * Sealcoating: VERIFIED (researched 2026-12-02, batch 39 draft).
 * QuoteIQ sealcoating page (fetched 2026-12-02): MapMeasure Pro (Beginner and up) traces driveways and lots
 * on satellite imagery and fills the sealcoat line; options estimates for one coat, two coats or crack
 * filling; price book with per-square-foot rates, crack filling per linear foot and minimums; calendar with
 * 24-hour and 10-day forecasts on every plan; route optimization on Elite and up; crews on Max; job costing
 * and QuickBooks Online on Pro and up; QuickPay payment links. QuoteIQ line striping page (fetched
 * 2026-12-02): price book rates per stall, stencil and foot of curb with a minimum (every plan); restripe or
 * new layout options; commercial bid pipeline on Elite and up; client records keep a property manager and
 * all of an owner's lots on one account. Deposits are not mentioned on either page. Its accessibility and
 * code references and AI after-image feature are not used. Markate, Workiz and GorillaDesk index pages show
 * no sealcoating, paving or striping page (2026-12-02). Jobber, Housecall Pro, Workiz and FieldPulse: prices
 * or features only as already verified on this site. ServiceTitan and Commusoft not checked.
 */
export const sealcoating: Industry = {
  slug: 'sealcoating',
  name: 'Sealcoating',
  icon: '🛣️',
  category: 'Trades',
  metaDescription:
    'Compare sealcoating software for satellite measuring, square-foot and crack-fill pricing, weather scheduling, routes and line striping bids. Verified prices.',
  datePublished: '2026-12-02',

  answer:
    'Sealcoating contractors quote driveways and lots by the square foot, fill cracks by the linear foot and move work around the weather, so measuring, price books, forecasts and route days matter most. QuoteIQ is the only vendor we found with sealcoating and line striping pages: satellite measuring from Beginner ($99.99 a month for 2 users), one coat, two coats or crack filling on one estimate, a 10-day forecast on every plan and route optimization from Elite ($299.99 a month for 10 users). Jobber starts at $29 and Housecall Pro at $59 a month billed annually, and Workiz and FieldPulse are quote only, but we found no sealcoating page for any of them.',

  intro:
    'A sealcoating season is a run of short jobs: residential driveways grouped into route days, plus larger commercial lots that often add crack filling and line striping. The owner measures the area, prices it per square foot with a minimum for small driveways, adds crack filling by the linear foot, and lets the customer choose one or two coats. Work only happens in dry weather, so a rainy forecast can move a whole day of jobs. Commercial work adds bids, property managers with several lots and striping priced per stall. For poured slabs and flatwork, see our [concrete](/by-industry/concrete) page.',

  keyFeatures: [
    'Satellite square-foot measuring into the estimate',
    'Price book per square foot, linear foot and stall, with minimums',
    'One coat, two coats or crack filling as options on one quote',
    'Calendar with a 10-day forecast and quick rescheduling',
    'Route days grouped by neighborhood',
    'Commercial bids and several lots under one client',
  ],

  priceRange: {
    min: 29,
    max: null,
    note: 'Sealcoating pages: QuoteIQ $29.99 to $699.99 a month billed monthly (1 to 20 users, $25 per extra user); measuring from Beginner ($99.99), job costing from Pro ($199.99), routes from Elite ($299.99). Generalist FSM: Jobber from $29/mo and Housecall Pro from $59/mo, billed annually. Workiz and FieldPulse are quote only.',
    source: { name: 'Jobber pricing', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
    structured: false,
  },

  search: { monthlyVolume: null, kd: null, cpc: null },

  reviewedCount: 7,

  providers: [
    {
      slug: 'jobber',
      positioning: 'Lowest published generalist price; quotes on every plan',
      monthlyFromUsd: 29,
      fit: {
        bestFor: 'Small sealcoating crews that want quotes, scheduling and invoicing at a known price',
        strengths: [
          'Published plans from $29/month billed annually; quotes and online booking on every plan',
          'Route optimization, automatic payments and QuickBooks Online from Connect',
        ],
        limitations: [
          'We did not check a Jobber sealcoating page, so no measuring or weather feature is listed',
          'QuickBooks Desktop is not supported',
        ],
      },
    },
    {
      slug: 'housecall-pro',
      positioning: 'Published price; QuickBooks Online and Desktop on Essentials',
      monthlyFromUsd: 59,
      fit: {
        bestFor: 'Sealcoating companies that want a known monthly price for a small team',
        strengths: [
          'Online booking from Basic; flat-rate pricing and QuickBooks Online and Desktop on Essentials',
          'Essentials covers up to 5 users for $149/mo billed annually',
        ],
        limitations: [
          'We could not check a Housecall Pro sealcoating page, so no sealcoating feature is listed',
          'Route optimization needs MAX ($299/mo billed annually)',
        ],
      },
    },
    {
      slug: 'workiz',
      positioning: 'Quote-only generalist with online booking and QuickBooks Online',
      monthlyFromUsd: null,
      fit: {
        bestFor: 'Companies that run sealcoating beside another trade in Workiz',
        strengths: [
          'Online booking and QuickBooks Online sync on every plan',
          'Sales proposals on Ultimate per its pricing page',
        ],
        limitations: [
          'Its industries list has no sealcoating or paving page',
          'Every plan is “Request pricing”',
        ],
      },
    },
    {
      slug: 'fieldpulse',
      positioning: 'Quote-only; job costing on its contractors page',
      monthlyFromUsd: null,
      fit: {
        bestFor: 'Growing paving contractors that want job costing and a customer portal',
        strengths: [
          'Its contractors page lists estimates with contract-based pricing, job costing and profitability tracking',
          'Customer portal, custom forms and QuickBooks integration',
        ],
        limitations: [
          'No sealcoating page; seat-based pricing is not published',
          'Square-foot measuring and weather scheduling are not described',
        ],
      },
    },
  ],

  bySize: [
    { size: 'Owner quoting driveways', pick: 'QuoteIQ Beginner ($99.99/mo, 2 users)', why: 'Satellite measuring fills the sealcoat line, the price book handles square-foot and crack-fill rates with minimums, and the calendar shows a 10-day forecast. Essentials ($29.99) lacks measuring.' },
    { size: 'Crew that needs job margin and QuickBooks', pick: 'QuoteIQ Pro ($199.99/mo, 4 users)', why: 'Adds job costing and QuickBooks Online. Route optimization still needs Elite.' },
    { size: 'Company bidding commercial lots and striping', pick: 'QuoteIQ Elite ($299.99/mo, 10 users)', why: 'Route optimization plus a pipeline for commercial bids; its line striping page prices per stall, stencil and foot of curb.' },
    { size: 'Contractor who wants a big generalist', pick: 'Jobber or Housecall Pro', why: 'Published prices from $29 and $59 a month billed annually. Test square-foot and linear-foot pricing in a trial, since we found no sealcoating page for either.' },
  ],

  extraSections: [
    {
      id: 'sealcoating-quotes-weather',
      heading: 'Square-foot quotes, rain days and lots: what to test',
      paragraphs: [
        'Quote a real driveway and a small lot. QuoteIQ traces the area on a satellite image and fills the sealcoat line on the estimate (Beginner and up), prices crack filling per linear foot, applies a minimum for small driveways and shows one coat, two coats or crack filling as options. With a generalist tool, check that you can set square-foot and linear-foot rates and a minimum. Our [quoting software guide](/guides/field-service-quoting-software) compares options quotes across tools.',
        'Then plan a route day and move it for rain. QuoteIQ shows 24-hour and 10-day forecasts on the calendar on every plan, and optimizes routes on Elite and up. For commercial work, check that one property manager can hold several lots: QuoteIQ keeps all of an owner’s lots on one account. See our [scheduling software guide](/guides/field-service-scheduling-software) and [route optimization guide](/guides/route-optimization-software).',
      ],
    },
  ],

  mistakes: [
    'Measuring every driveway on site. Test satellite measuring before the season starts.',
    'Pricing crack filling as a flat add-on. Use a linear-foot rate so long cracks are paid for.',
    'Skipping a minimum charge. Set one so small driveways still cover the trip.',
    'Rebooking rained-out jobs one by one. Pick a calendar with a forecast and quick rescheduling.',
  ],

  faqs: [
    {
      question: 'What is the best software for a sealcoating business?',
      answer:
        'QuoteIQ is the only vendor we found with sealcoating and line striping pages, with satellite measuring from Beginner ($99.99 a month) and route optimization from Elite ($299.99). Jobber and Housecall Pro publish prices from $29 and $59 a month but have no sealcoating page we could find.',
    },
    {
      question: 'How much does sealcoating software cost?',
      answer:
        'QuoteIQ costs $29.99 to $699.99 a month billed monthly, plus $25 per extra user. Jobber starts at $29 and Housecall Pro at $59 a month, billed annually. Workiz and FieldPulse are quote only.',
    },
    {
      question: 'Can sealcoating software measure a driveway from satellite images?',
      answer:
        'Yes. QuoteIQ’s MapMeasure Pro, on Beginner and up, traces driveways and lots on satellite imagery and fills the square footage on the estimate. We did not find this on the other tools we checked.',
    },
    {
      question: 'Can I price crack filling by the linear foot?',
      answer:
        'QuoteIQ’s price book supports per-square-foot sealcoat rates, crack filling per linear foot and minimums for small driveways. Check that any other tool lets you set more than one unit on the same quote.',
    },
    {
      question: 'Does sealcoating software handle line striping?',
      answer:
        'QuoteIQ has a separate line striping page with rates per stall, stencil and foot of curb, restripe or new layout options and a pipeline for commercial bids on Elite and up.',
    },
    {
      question: 'Which sealcoating software works with QuickBooks?',
      answer:
        'QuoteIQ includes QuickBooks Online from Pro. Jobber offers QuickBooks Online from Connect, Housecall Pro lists Online and Desktop on Essentials, and Workiz syncs with QuickBooks Online on every plan.',
    },
  ],

  lastUpdated: '2026-12-02',
  dataVerified: true,
  sources: [
    { name: 'QuoteIQ sealcoating software', url: 'https://myquoteiq.com/industries/sealcoating-software/', checked: '2026-12-02' },
    { name: 'QuoteIQ line striping software', url: 'https://myquoteiq.com/industries/line-striping-software/', checked: '2026-12-02' },
    { name: 'QuoteIQ pricing', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
    { name: 'Workiz industries (no sealcoating)', url: 'https://www.workiz.com/industries/', checked: '2026-12-02' },
    { name: 'Workiz pricing plans', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-11-24' },
    { name: 'FieldPulse software for contractors', url: 'https://www.fieldpulse.com/solutions/contractors', checked: '2026-12-01' },
    { name: 'Jobber pricing (plans)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
    { name: 'Housecall Pro pricing (plans, plan data)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  ],
}
