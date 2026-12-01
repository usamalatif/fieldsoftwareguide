import type { Industry } from '@/lib/industries'

/**
 * General contractor: VERIFIED (researched 2026-12-01, batch 38 draft).
 * Trade pages fetched 2026-12-01: Workiz construction (scheduling, Good/Better/Best proposals, estimates,
 * invoices and payment requests from the field, Stripe and Sunbit payments, CompanyCam and QuickBooks
 * integrations; no change orders or job costing on the page; its time-limited discount and growth claims
 * are not used). FieldPulse contractors (names general contractors; estimates and invoices with
 * contract-based pricing, job costing, profitability tracking, task tracking, financing, customer portal,
 * custom forms, QuickBooks). QuoteIQ general contractor (change orders sent for e-signature before work,
 * deposits by card or ACH on the signed estimate, progress draws as partial payments, multi-day jobs with a
 * visit per phase, crew or sub assignment, per-job margin; features vary by tier: job costing, QuickBooks
 * Online and QuoteIQ Sign on Pro, photos and forms on Beginner, per its pricing page). Markate general
 * contractor (multi-package proposals, milestone payments with photos, multi-day calendar, job cost
 * tracking). Kickserv construction (pin dropping, several work events per job, up-front payment requests,
 * QuickBooks sync). No page confirms subcontractor payments. Jobber and Housecall Pro: prices only.
 * ServiceTitan and Commusoft not checked. Construction project management suites are out of scope.
 */
export const generalContractor: Industry = {
  slug: 'general-contractor',
  name: 'General Contractor',
  icon: '🏗️',
  category: 'Trades',
  metaDescription:
    'Compare general contractor software for estimates, change orders, deposits, progress payments, job costing and crews. Verified vendor features and prices.',
  datePublished: '2026-12-02',

  answer:
    'Small general contractors bid, sign and bill jobs that run for days or weeks, so estimates with options, change orders, deposits, progress payments and job costing matter most. QuoteIQ has the most detailed general contractor page we found: change orders sent for e-signature before extra work, deposits on the signed estimate and progress draws as partial payments, with job costing on Pro ($199.99 a month for 4 users). FieldPulse has a contractors page with job costing, profitability tracking and financing (quote only), and Workiz has a construction page with Good, Better, Best proposals (quote only). Markate adds milestone payments from $49.95 a month. Jobber starts at $29 and Housecall Pro at $59 a month billed annually, but we did not check a contractor page for either.',

  intro:
    'A general contractor job starts with a site visit and a priced proposal, often with options or allowances. The client signs and pays a deposit, then the work runs over several days or phases with your own crew and subcontractors. Scope changes need a signed change order before the extra work, and many jobs are billed in stages. The software has to keep the estimate, changes, payments and costs on one job so you can see the margin at the end. This page covers field service tools that small contractors use; large construction project management suites are a different category. Rules for deposits, contracts and permits vary, so check your local rules.',

  keyFeatures: [
    'Estimates and proposals with options and e-signatures',
    'Change orders signed before extra work',
    'Deposits and progress or milestone payments',
    'Multi-day jobs with crew and sub assignment',
    'Job costing and margin per job',
    'Photos, forms and QuickBooks sync',
  ],

  priceRange: {
    min: 29,
    max: null,
    note: 'Contractor pages with prices: QuoteIQ $29.99 to $699.99 a month billed monthly (1 to 20 users, $25 per extra user; job costing from Pro at $199.99); Markate $49.95 a month ($45.95 billed yearly) plus $5 per active employee; Kickserv $60 (5 users), $119 (10) and $199 (20) a month. Generalist FSM: Jobber from $29/mo and Housecall Pro from $59/mo, billed annually. FieldPulse and Workiz are quote only.',
    source: { name: 'Jobber pricing', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
    structured: false,
  },

  search: { monthlyVolume: null, kd: null, cpc: null },

  reviewedCount: 8,

  providers: [
    {
      slug: 'fieldpulse',
      positioning: 'Contractors page that names general contractors and job costing',
      monthlyFromUsd: null,
      fit: {
        bestFor: 'Growing contractors that want job costing, financing and a customer portal in one tool',
        strengths: [
          'Estimates and invoices with contract-based pricing; job costing and profitability tracking',
          'Task tracking, resource allocation for labor and materials, custom forms and QuickBooks integration',
        ],
        limitations: [
          'Seat-based pricing is not published',
          'Change orders and subcontractor payments are not described on its contractors page',
        ],
      },
    },
    {
      slug: 'workiz',
      positioning: 'Construction page with Good, Better, Best proposals and scheduling',
      monthlyFromUsd: null,
      fit: {
        bestFor: 'Contractors who sell with options and schedule crews from a phone',
        strengths: [
          'Good, Better, Best proposals; estimates, invoices and payment requests from the office or the field',
          'Payments through Stripe and Sunbit; CompanyCam and QuickBooks integrations',
        ],
        limitations: [
          'Every plan is “Request pricing”; sales proposals are on Ultimate per its pricing page',
          'Change orders and job costing are not described on its construction page',
        ],
      },
    },
    {
      slug: 'jobber',
      positioning: 'Lowest published generalist price; quotes on every plan',
      monthlyFromUsd: 29,
      fit: {
        bestFor: 'Small contractors who want quotes, scheduling and invoicing at a known price',
        strengths: [
          'Published plans from $29/month billed annually; quotes and online booking on every plan',
          'Automatic payments and QuickBooks Online from Connect',
        ],
        limitations: [
          'We did not check a Jobber contractor page, so no change order or job costing feature is listed',
          'QuickBooks Desktop is not supported',
        ],
      },
    },
    {
      slug: 'housecall-pro',
      positioning: 'Published price; QuickBooks Online and Desktop on Essentials',
      monthlyFromUsd: 59,
      fit: {
        bestFor: 'Small contractors that want a known monthly price and QuickBooks Desktop',
        strengths: [
          'Online booking from Basic; flat-rate pricing and QuickBooks Online and Desktop on Essentials',
          'Essentials covers up to 5 users for $149/mo billed annually',
        ],
        limitations: [
          'We could not check a Housecall Pro contractor page, so no change order or job costing feature is listed',
          'MAX ($299/mo billed annually) is needed for its top features',
        ],
      },
    },
  ],

  bySize: [
    { size: 'Owner-operator bidding remodels', pick: 'Markate ($49.95/mo)', why: 'General contractor page with multi-package proposals, milestone payments with photos and a multi-day calendar. Add $5 a month per active employee.' },
    { size: 'Small GC that needs change orders and job margin', pick: 'QuoteIQ Pro ($199.99/mo, 4 users)', why: 'Change orders sent for e-signature, deposits on the signed estimate, progress draws as partial payments and per-job margin. Essentials ($29.99) lacks job costing, e-signatures and QuickBooks Online.' },
    { size: 'Crew of up to 10 on a fixed budget', pick: 'Kickserv Run ($119/mo, 10 users)', why: 'Construction page with several work events per job, up-front payment requests and QuickBooks sync. It does not describe job costing.' },
    { size: 'Growing contractor with an office', pick: 'FieldPulse (custom quote)', why: 'Contractors page with job costing, profitability tracking, financing, custom forms and a customer portal.' },
    { size: 'Contractor who wants a big generalist', pick: 'Jobber or Housecall Pro', why: 'Published prices from $29 and $59 a month billed annually. Test change orders and staged billing in a trial, since we did not check their contractor pages.' },
  ],

  extraSections: [
    {
      id: 'general-contractor-change-orders',
      heading: 'Change orders, deposits and progress billing: what to test',
      paragraphs: [
        'Run one real job through a trial. Send a proposal with two options, take a deposit, then add a change order halfway through. QuoteIQ adds priced change orders to the estimate and sends them for e-signature before the work starts, and records progress draws as partial payments on the open invoice. Markate offers milestone payments with photo documentation. Workiz, FieldPulse and Kickserv do not describe change orders on their trade pages, so ask in the demo.',
        'Then check the margin. QuoteIQ shows price minus labor and materials per job on Pro and up, FieldPulse has job costing and profitability tracking, and Markate names job cost tracking. Our [job costing guide](/guides/job-costing-software-for-contractors) explains what each tool counts, and our [subcontractor management guide](/guides/subcontractor-management-software) covers tracking subs. For deposits and staged payments, see our [quoting software guide](/guides/field-service-quoting-software).',
      ],
    },
  ],

  mistakes: [
    'Doing extra work on a verbal yes. Get a signed change order first.',
    'Billing everything at the end. Set up a deposit and progress payments in the tool before the job starts.',
    'Tracking costs in a spreadsheet. Keep labor, materials and sub costs on the job so you can see the margin.',
    'Buying a construction suite you do not need. Small jobs often fit a field service tool with good quoting.',
  ],

  faqs: [
    {
      question: 'What is the best software for a small general contractor?',
      answer:
        'QuoteIQ has the most detailed general contractor page we found, with change orders, deposits and progress draws, and job costing from Pro ($199.99 a month). FieldPulse (quote only) has a contractors page with job costing, and Markate starts at $49.95 a month with milestone payments.',
    },
    {
      question: 'How much does general contractor software cost?',
      answer:
        'QuoteIQ costs $29.99 to $699.99 a month billed monthly. Markate is $49.95 a month plus $5 per active employee. Kickserv is $60 a month for 5 users. Jobber starts at $29 and Housecall Pro at $59 a month, billed annually. FieldPulse and Workiz are quote only.',
    },
    {
      question: 'Which contractor software handles change orders?',
      answer:
        'QuoteIQ’s general contractor page describes priced change orders added to the estimate and sent for e-signature before work starts. We did not find change orders on the Workiz, FieldPulse, Markate or Kickserv trade pages.',
    },
    {
      question: 'Can contractor software take deposits and progress payments?',
      answer:
        'Yes. QuoteIQ takes deposits by card or ACH on the signed estimate and records progress draws as partial payments. Markate offers milestone payments, and Kickserv sends up-front payment requests by text or email.',
    },
    {
      question: 'Which general contractor software has job costing?',
      answer:
        'QuoteIQ shows margin per job on Pro and up, FieldPulse lists job costing and profitability tracking, and Markate names job cost tracking. See our job costing guide for how each tool counts labor and materials.',
    },
    {
      question: 'Which contractor software works with QuickBooks?',
      answer:
        'Workiz, FieldPulse and Kickserv list QuickBooks integrations on their trade pages, and QuoteIQ includes QuickBooks Online from Pro. Jobber offers QuickBooks Online from Connect, and Housecall Pro lists Online and Desktop on Essentials.',
    },
  ],

  lastUpdated: '2026-12-02',
  dataVerified: true,
  sources: [
    { name: 'QuoteIQ general contractor software', url: 'https://myquoteiq.com/industries/general-contractor-software/', checked: '2026-12-01' },
    { name: 'QuoteIQ pricing', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
    { name: 'FieldPulse software for contractors', url: 'https://www.fieldpulse.com/solutions/contractors', checked: '2026-12-01' },
    { name: 'FieldPulse pricing', url: 'https://www.fieldpulse.com/pricing', checked: '2026-11-24' },
    { name: 'Workiz construction', url: 'https://www.workiz.com/industries/construction/', checked: '2026-12-01' },
    { name: 'Workiz pricing plans', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-11-24' },
    { name: 'Markate general contractor', url: 'https://www.markate.com/industries/general_contractor', checked: '2026-12-01' },
    { name: 'Markate pricing', url: 'https://www.markate.com/pricing', checked: '2026-11-29' },
    { name: 'Kickserv construction', url: 'https://www.kickserv.com/industries/construction', checked: '2026-12-01' },
    { name: 'Kickserv pricing', url: 'https://www.kickserv.com/pricing', checked: '2026-11-24' },
    { name: 'Jobber pricing (plans)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
    { name: 'Housecall Pro pricing (plans, plan data)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  ],
}
