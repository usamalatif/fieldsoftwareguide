import type { Industry } from '@/lib/industries'

/**
 * Gas service (gas engineers and gas fitters): VERIFIED (researched 2026-12-03). Built from GSC
 * queries with no matching page: "best gas safety management software for service contractors",
 * "best job management software for gas companies", "gas field service management". Upstream oil and
 * gas stays on /by-industry/oil-gas.
 * Commusoft /industries/gas-engineer-software/ (US site) and /en-gb/ (UK): landlord/homeowner gas
 * safety records (CP12) and other industry forms in the mobile app, automatic service reminders with
 * online rebooking, "annual boiler servicing", dispatch by qualification (e.g. Gas Safe Registered);
 * UK page adds "Send certificates instantly". No plan named for the forms, no prices; plans page: "Our
 * standard plans are built on a 12-month contract" and a pop-up "specifically designed for businesses
 * with 6 or more staff". Tradify UK gas engineer page and gas safety certificates feature page: 15
 * forms (10 gas incl. Landlord/Homeowner Gas Safety Record, Gas Warning Notice, Service Maintenance
 * Record, commissioning records; 5 oil, e.g. CD/10, CD/11); UK pricing Lite £34, Pro £37, Plus £44 per
 * user a month, compliance certificates listed under Pro, Xero, Sage and QuickBooks Online from Lite.
 * Gas Engineer Software (UK): Starter £19 (£18 annual, single user), Core £25 (£23), Pro £32 (£30),
 * prices exclude VAT; Core adds scheduling, quoting, invoicing, online payments and automated
 * reminders; Pro adds Xero, QuickBooks and Sage. QuoteIQ gas line installation page (last updated
 * November 28, 2026): Good/Better/Best gas piping quotes, "Gas work is also licensed work", $29.99 to
 * $699.99 a month, extra users $25, QuickBooks Online only. ServiceM8 form store: third-party Gas
 * Safety Certificate (CP12) form, one-off "$124.00" (currency not stated), Gas Safe logo option 9.99
 * GBP, "should only be used by Gas Safe Registered businesses". Fergus guide for UK tradespeople
 * (August 1, 2025): gas safety certificates on the platform and in Fergus Go; plan and country not
 * confirmed (help center list returned 401). Workiz industries list and FieldPulse solutions page: no
 * gas page. Jobber and Housecall Pro facts reuse the site's verified pricing data (not refetched).
 * Not used: Tradify's "Free for 14 Days" banner, QuoteIQ's countdown offer, App Store listings and any
 * search snippet. Nothing here states a legal requirement as fact.
 */
export const gasService: Industry = {
  slug: 'gas-service',
  name: 'Gas Service',
  icon: '🔥',
  category: 'Trades',
  metaTitle: 'Gas Safety and Job Management Software for Gas Engineers (2026)',
  metaDescription:
    'Compare gas engineer software for gas safety records (CP12), service reminders, gas line quotes and Xero or QuickBooks, with published prices.',
  datePublished: '2026-12-03',

  answer:
    'Gas engineers and gas fitters need gas safety records they can fill in and send from site, yearly service reminders and quotes for gas work. Commusoft has a gas engineer page with landlord and homeowner gas safety records (CP12) in its mobile app and automatic service reminders, but publishes no prices. Tradify’s UK gas engineer software includes the Landlord/Homeowner Gas Safety Record among 15 gas and oil forms, with compliance certificates on Pro at £37 per user a month. Gas Engineer Software, built for UK Gas Safe registered engineers in its own words, starts at £19 a month excluding VAT. For US gas line contractors, QuoteIQ has a gas line page with Good, Better, Best piping quotes from $29.99 a month.',

  intro:
    'Gas service covers installing, servicing and repairing boilers, furnaces, water heaters, cookers and gas lines, plus the safety checks that go with them. UK vendors build in gas safety records such as the landlord and homeowner CP12, while QuoteIQ’s US gas line page notes that gas work is licensed work. The software has to complete those records on site and send them, remind customers about yearly servicing, quote gas jobs with options and dispatch an engineer with the right qualifications.',

  keyFeatures: [
    'Gas safety records (CP12) completed and sent from site',
    'Other gas forms: warning notices, service and commissioning records',
    'Yearly service reminders with online rebooking',
    'Good, better, best quotes for gas line and appliance work',
    'Dispatch by engineer qualification',
    'Invoicing with Xero, Sage or QuickBooks sync',
  ],

  priceRange: {
    min: 29,
    max: null,
    note: 'Generalist FSM: Jobber from $29/mo (Core, 1 user) and Housecall Pro from $59/mo (Basic), billed annually. QuoteIQ (US gas line page): $29.99 to $699.99 a month billed monthly, 1 to 20 users. UK gas tools price in pounds: Gas Engineer Software £19 to £32 per user a month excluding VAT, Tradify UK £34 to £44 per user a month. Commusoft publishes no prices.',
    source: { name: 'Jobber pricing', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
    structured: false,
  },

  search: { monthlyVolume: null, kd: null, cpc: null },

  reviewedCount: 10,

  providers: [
    {
      slug: 'commusoft',
      positioning: 'Gas engineer page with CP12 forms and service reminders',
      monthlyFromUsd: null,
      fit: {
        bestFor: 'Gas and heating firms with an office team; Commusoft says it is designed for businesses with 6 or more staff',
        strengths: [
          'Landlord and homeowner gas safety records (CP12) and other industry forms in the mobile app',
          'Automatic service reminders that let customers book their next appointment online',
          'Dispatch the engineer with the right qualifications, such as Gas Safe registration',
        ],
        limitations: [
          'No published prices; standard plans are built on a 12-month contract',
          'Its gas page does not say which plan includes the forms',
        ],
      },
    },
    {
      slug: 'jobber',
      positioning: 'Published price; checklists from Connect',
      monthlyFromUsd: 29,
      fit: {
        bestFor: 'Small US gas and heating crews that want a known price',
        strengths: [
          'Core from $29 a month billed annually',
          'Checklists and custom fields from Connect ($99 a month for 1 user, billed annually), usable offline in the app',
        ],
        limitations: [
          'No gas safety record forms in the sources we used',
          'We could not check whether it has a gas page',
        ],
      },
    },
    {
      slug: 'housecall-pro',
      positioning: 'Published price; checklist automations and photo reports',
      monthlyFromUsd: 59,
      fit: {
        bestFor: 'Small US gas and heating crews that want photo reports at a known price',
        strengths: [
          'Basic from $59 a month billed annually',
          'Checklist automations, photo reports and annotations on Essentials ($149 a month billed annually, up to 5 users)',
        ],
        limitations: [
          'No gas safety record forms in the sources we used',
          'We could not check whether it has a gas page',
        ],
      },
    },
  ],

  bySize: [
    { size: 'UK sole trader gas engineer', pick: 'Gas Engineer Software Starter (£19 a month, or £18 billed annually, excluding VAT)', why: 'Built for UK Gas Safe registered engineers in its own words; Starter is for single users. Core (£25) adds scheduling, quoting, invoicing, online payments and automated reminders.' },
    { size: 'Small UK gas and heating firm', pick: 'Tradify Pro (£37 per user a month)', why: 'Compliance certificates are listed on Pro; Tradify’s gas forms include the Landlord/Homeowner Gas Safety Record and Gas Warning Notice. Xero, Sage and QuickBooks Online sync start on Lite.' },
    { size: 'UK firm with an office and 6 or more staff', pick: 'Commusoft (quote only)', why: 'Gas engineer page with CP12 forms in the app, automatic service reminders and dispatch by qualification. Standard plans run on 12-month contracts.' },
    { size: 'US gas line installer', pick: 'QuoteIQ Essentials ($29.99 a month, 1 user) or Pro ($199.99, 4 users)', why: 'Its gas line page offers Good, Better, Best piping quotes. Accounting sync is QuickBooks Online only, from Pro.' },
    { size: 'US gas and heating crew that wants a known price', pick: 'Jobber Connect ($99 a month billed annually) or Housecall Pro Essentials ($149 a month billed annually)', why: 'Both publish prices and list checklists; neither lists gas safety record forms in the sources we used.' },
  ],

  extraSections: [
    {
      id: 'gas-safety-records',
      heading: 'Gas safety records and other gas forms: what each tool includes',
      paragraphs: [
        'Commusoft’s gas engineer page says engineers complete landlord gas safety certificates (CP12) and other industry forms in the mobile app, and its UK page adds that certificates can be sent instantly. Tradify’s UK gas engineer software lists 15 forms: 10 gas records, including the Landlord/Homeowner Gas Safety Record, Gas Warning Notice, Service and Maintenance Record and commissioning records, plus 5 oil forms such as CD/10 and CD/11. Its UK pricing page lists compliance certificates on Pro, not Lite.',
        'ServiceM8 sells a third-party Gas Safety Certificate (CP12) form in its form store for a one-off $124 (the page names no currency), with the Gas Safe logo and number as a 9.99 GBP extra; the listing says it should only be used by Gas Safe registered businesses. Fergus says, in a guide written for UK tradespeople, that you can create gas safety certificates on its platform and in the Fergus Go app, but we could not confirm which plan or country includes them.',
        'In a trial, fill in a real gas safety record on a phone, send it to a test landlord address and check the PDF before you commit. Then check the plan: Tradify puts certificates on Pro, and Commusoft does not say which plan includes its forms.',
      ],
    },
    {
      id: 'gas-line-us',
      heading: 'US gas line and appliance work',
      paragraphs: [
        'QuoteIQ has a page for gas line installation companies with Good, Better, Best options for gas piping quotes. Its plans run from $29.99 a month for 1 user to $699.99 for 20 users, extra users cost $25 a month, and its accounting sync is QuickBooks Online only. Jobber and Housecall Pro publish prices and list checklists, but not gas forms, in the sources we used.',
        'For heating and cooling service see [HVAC software](/by-industry/hvac) and [plumbing software](/by-industry/plumbing). Upstream oil and gas field work is a different market, covered on [oil and gas software](/by-industry/oil-gas).',
      ],
    },
  ],

  mistakes: [
    'Buying job software and keeping paper gas certificates. Check that the gas safety record is built in or sold as an add-on.',
    'Assuming every plan includes certificates. Tradify lists compliance certificates on Pro, not Lite.',
    'Letting yearly services slip. Use automatic service reminders so customers rebook.',
    'Comparing UK and US prices directly. UK gas tools price in pounds, and Gas Engineer Software’s prices exclude VAT.',
  ],

  faqs: [
    {
      question: 'What is the best software for gas engineers?',
      answer:
        'Commusoft has a gas engineer page with CP12 gas safety records in its app and automatic service reminders (quote only). Tradify includes gas safety records on Pro at £37 per user a month, and Gas Engineer Software starts at £19 a month excluding VAT. In the US, QuoteIQ has a gas line page from $29.99 a month.',
    },
    {
      question: 'Which software creates gas safety certificates (CP12)?',
      answer:
        'Commusoft and Tradify both build in the landlord and homeowner gas safety record (CP12), and Tradify lists 14 other gas and oil forms. ServiceM8 users can buy a third-party CP12 form from its form store, and Fergus says UK users can create gas safety certificates.',
    },
    {
      question: 'How much does gas engineer software cost?',
      answer:
        'Gas Engineer Software costs £19 to £32 per user a month excluding VAT, and Tradify UK costs £34 to £44 per user a month. QuoteIQ costs $29.99 to $699.99 a month for 1 to 20 users. Commusoft does not publish prices.',
    },
    {
      question: 'Can gas software send yearly service reminders?',
      answer:
        'Yes. Commusoft sends service reminders automatically and lets customers book their next appointment online, and Gas Engineer Software adds automated reminders on Core at £25 a month excluding VAT.',
    },
    {
      question: 'Is there gas line software for US contractors?',
      answer:
        'QuoteIQ has a page for gas line installation companies with Good, Better, Best piping quotes, from $29.99 a month. Jobber and Housecall Pro publish prices and list checklists, but not gas forms, in the sources we used.',
    },
    {
      question: 'Which gas engineer software works with Xero or QuickBooks?',
      answer:
        'Tradify syncs with Xero, Sage and QuickBooks Online from Lite. Gas Engineer Software adds Xero, QuickBooks and Sage on Pro at £32 a month excluding VAT. QuoteIQ syncs with QuickBooks Online only, from Pro.',
    },
  ],

  lastUpdated: '2026-12-03',
  dataVerified: true,
  sources: [
    { name: 'Commusoft gas engineer software (US site)', url: 'https://www.commusoft.com/industries/gas-engineer-software/', checked: '2026-12-03' },
    { name: 'Commusoft gas engineer software (UK site)', url: 'https://www.commusoft.com/en-gb/industries/gas-engineer-software/', checked: '2026-12-03' },
    { name: 'Commusoft plans (12-month contracts, 6 or more staff)', url: 'https://www.commusoft.com/plans/', checked: '2026-12-03' },
    { name: 'Tradify UK gas engineer software', url: 'https://www.tradifyhq.com/uk/trades/gas-engineer-software', checked: '2026-12-03' },
    { name: 'Tradify UK gas safety certificates (15 forms)', url: 'https://www.tradifyhq.com/uk/features/gas-safety-certificates', checked: '2026-12-03' },
    { name: 'Tradify UK pricing (Lite, Pro, Plus)', url: 'https://www.tradifyhq.com/uk/pricing', checked: '2026-12-03' },
    { name: 'Gas Engineer Software pricing (excluding VAT)', url: 'https://gasengineersoftware.co.uk/pricing', checked: '2026-12-03' },
    { name: 'QuoteIQ gas line installation software (last updated November 28, 2026)', url: 'https://myquoteiq.com/crm-for-gas-line-installation-companies/', checked: '2026-12-03' },
    { name: 'ServiceM8 form store: Gas Safety Certificate (CP12)', url: 'https://www.servicem8.com/form-store-install?uuid=063335f7-e9b7-469e-b44c-1626946e569b', checked: '2026-12-03' },
    { name: 'Fergus: gas safety certificates guide for UK tradespeople (August 1, 2025)', url: 'https://fergus.com/tradehub/blog/everything-you-need-to-know-about-gas-safety-certificates/', checked: '2026-12-03' },
    { name: 'Workiz industries (no gas page)', url: 'https://www.workiz.com/industries/', checked: '2026-12-03' },
    { name: 'FieldPulse solutions (no gas page)', url: 'https://www.fieldpulse.com/solutions', checked: '2026-12-03' },
    { name: 'Jobber pricing (plans, checklists from Connect)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
    { name: 'Housecall Pro pricing (plans, checklist automations on Essentials)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  ],
}
