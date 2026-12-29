import type { Industry } from '@/lib/industries'
import type { TeamCostRow } from './hvac'

/**
 * Plumbing — VERIFIED (researched 2026-07-08).
 * All six vendors have dedicated plumbing vertical pages (URLs in sources).
 * Flat-rate pricebooks verified: native for ServiceTitan / Housecall Pro / FieldPulse /
 * Workiz; Commusoft has a custom pricebook only; Jobber is the ONLY vendor without a
 * dedicated flat-rate pricebook (line items via Products & Services only).
 * Job photos + on-site invoicing/payment in the mobile app: confirmed for all six.
 * Housecall Pro's prebuilt flat-rate plumbing books come via Profit Rhino at $199/mo extra.
 * Only Jobber and Housecall Pro publish starting prices (annual-billing rates).
 * 2026-10-24: Housecall Pro plans rechecked (Basic $59, Essentials $149 / 5 users, MAX $299 / 8 users).
 * 2026-11-07: removed the $299 "ceiling" (Jobber publishes tiers above it, e.g. Plus 15 users
 * $529); Profit Rhino $199/mo confirmed in Housecall Pro's help center (updated 2026-08-06).
 * 2026-12-29: page deepened with a cost-by-team-size table (plumbingTeamCosts), a price book
 * section by plan, and an offline technician app section, plus 3 FAQs and 1 mistake. Nothing new
 * fetched: figures reuse the site's verified pages with their own check dates (Jobber and Housecall
 * Pro grids as on /by-industry/hvac, checked 2026-11-19; price book facts from
 * /guides/flat-rate-pricing-software, checked 2026-11-19 to 2026-12-02; offline facts from
 * /guides/offline-field-service-app, checked 2026-11-17 to 2026-11-24). Correction: FieldPulse's
 * Pricebook is a paid add-on (Sales Suite) with no ready-made content described (FieldPulse help,
 * checked 2026-12-02), so the older "FieldPulse ships ready-made flat-rate catalogs" wording was
 * removed. Housecall Pro's plumbing industry page returned 405 and was not checked for a separate
 * trade package (its HVAC page has one), so the page tells readers to ask which grid a quote uses.
 */

/** Standard monthly rates billed annually, from the vendors' main pricing grids (same as HVAC). */
export const plumbingTeamCosts: TeamCostRow[] = [
  {
    team: '1 plumber',
    jobber: 'Core $29; Connect $99',
    housecallPro: 'Basic $59',
    note: 'Neither entry plan syncs with QuickBooks. Housecall Pro Basic includes a price book; Jobber has no dedicated flat-rate price book on any plan.',
  },
  {
    team: 'Up to 5 users',
    jobber: 'Connect $149; Grow $229',
    housecallPro: 'Essentials $149',
    note: 'Same price at this size, and both include QuickBooks Online sync. Housecall Pro Essentials adds flat-rate pricing with profit margins; Jobber Grow lets customers tick optional line items on a quote.',
  },
  {
    team: '6 to 8 users',
    jobber: '10-user band: Connect $229; Grow $299',
    housecallPro: 'MAX $299 (includes 8 users)',
    note: 'MAX adds Housecall Pro’s sales proposal tool and Recurring Service Plans. Jobber has no 8-user band, so you buy the 10-user band.',
  },
  {
    team: '10 users',
    jobber: 'Connect $229; Grow $299; Plus $449',
    housecallPro: 'MAX $299 + 2 extra users at $35 = $369',
    note: 'Housecall Pro lists extra users at $35 a month on MAX only.',
  },
  {
    team: '15 users',
    jobber: 'Connect $299; Grow $399; Plus $529',
    housecallPro: 'MAX $299 + 7 extra users at $35 = $544',
    note: 'Above 15 users, Jobber says to contact sales.',
  },
]

export const plumbing: Industry = {
  slug: 'plumbing',
  name: 'Plumbing',
  icon: '🔧',
  category: 'Trades',
  metaDescription:
    'Compare plumbing software for emergency dispatch, estimates, service scheduling and invoicing. See which tools fit small and growing teams.',
  datePublished: '2026-07-08',

  answer:
    'All six major FSM vendors market plumbing-specific products, so the choice comes down to flat-rate pricing support and company size. For most small-to-midsize plumbing shops, Housecall Pro (from $59/month billed annually; $79 month-to-month) is the top pick — native price book, plus prebuilt flat-rate plumbing books via its Profit Rhino partnership at $199/month extra. Larger residential and commercial operations run ServiceTitan (custom-quoted), which has the deepest native flat-rate pricebook plus a Pricebook Pro add-on with pre-built plumbing services. Workiz sells Price Book Pro with preloaded plumbing tasks, labor rates and parts, and FieldPulse sells its Pricebook as a paid add-on (both custom-quoted). Jobber (from $29/month billed annually; $49 month-to-month) is the cheapest published option but the only major vendor without a dedicated flat-rate pricebook. All six let techs capture job photos, invoice on site, and take payment in the field from the mobile app.',

  intro:
    'Plumbing runs on speed and price confidence: a tech standing in a flooded kitchen needs to quote a flat rate the customer trusts, get sign-off, do the work, and collect payment before leaving. The right FSM software has to make flat-rate pricing effortless, dispatch emergency calls to the nearest available tech, keep before/after photos attached to the job, and sync everything to accounting. Because most plumbing jobs are same-day, on-site invoicing and card/ACH payment in the mobile app matter more here than almost any other trade.',

  keyFeatures: [
    'Flat-rate pricebook (prebuilt or custom) with good/better/best options',
    'On-site invoicing and card / ACH payment from the mobile app',
    'Before/after job photos attached to the work order',
    'Emergency dispatch to the nearest available tech',
    'QuickBooks / accounting sync to avoid double entry',
    'Estimates with photos and customer sign-off in the field',
  ],

  priceRange: {
    min: 29,
    // No ceiling: Jobber publishes tiers above $299 (e.g. Grow 15 users $399, Plus 15 users $529).
    max: null,
    note: 'Published plans start at $29/mo (Jobber Core, 1 user, annual billing; $49 month-to-month) and $59/mo (Housecall Pro Basic, 1 user). Prices rise with team size and features, for example Housecall Pro MAX at $299/mo for up to 8 users and Jobber Plus at $529/mo for 15 users (annual billing). ServiceTitan, Workiz, FieldPulse, and Commusoft are custom-quoted. Prebuilt flat-rate books (Profit Rhino for Housecall Pro) cost $199/mo extra.',
    source: { name: 'Jobber pricing', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-07' },
    structured: true,
  },

  search: { monthlyVolume: null, kd: null, cpc: null },

  providers: [
    { slug: 'housecall-pro', positioning: 'Best overall for small-to-midsize plumbing shops — price book + Profit Rhino flat-rate books', monthlyFromUsd: 59 },
    { slug: 'servicetitan', positioning: 'Best for larger / commercial plumbing — native flat-rate pricebook + Pricebook Pro', monthlyFromUsd: null },
    { slug: 'fieldpulse', positioning: 'Pricebook add-on (paid) that shows jobs as Good, Better, Best', monthlyFromUsd: null },
    { slug: 'workiz', positioning: 'Price Book Pro preloads plumbing tasks; flat rate on Ultimate', monthlyFromUsd: null },
    { slug: 'jobber', positioning: 'Most affordable published plan (no dedicated flat-rate pricebook)', monthlyFromUsd: 29 },
    { slug: 'commusoft', positioning: 'Custom pricebook + strong recurring service contracts', monthlyFromUsd: null },
  ],

  bySize: [
    { size: 'Solo plumber', pick: 'Jobber Core ($29/mo)', why: 'Lowest published price. No dedicated flat-rate pricebook and no QuickBooks sync on Core.' },
    { size: 'Small shop, 2–5 users', pick: 'Housecall Pro Essentials ($149/mo, up to 5 users)', why: 'Native price book and flat-rate pricing, plus QuickBooks Online sync from this plan (confirm the plan for Desktop). Prebuilt flat-rate plumbing books via Profit Rhino cost about $199/mo extra.' },
    { size: 'Growing shop, up to 8 users', pick: 'Housecall Pro MAX ($299/mo, up to 8 users)', why: 'Housecall Pro’s largest published plan; extra users are $35/mo each. For bigger teams, Jobber publishes 10- and 15-user prices, up to $529/mo for Plus with 15 users (annual billing).' },
    { size: 'Mid-size, multiple crews', pick: 'FieldPulse or Workiz (custom quote)', why: 'Workiz includes a price book on every plan and flat rate on Ultimate, and its Price Book Pro preloads plumbing tasks, labor rates and parts. FieldPulse sells its Pricebook as a paid add-on.' },
    { size: 'Large residential or commercial', pick: 'ServiceTitan (custom quote)', why: 'Deepest native flat-rate pricebook, plus the Pricebook Pro add-on with pre-built plumbing services.' },
  ],

  extraSections: [
    {
      id: 'plumbing-job-workflow',
      heading: 'From emergency call to payment: what to test in a plumbing demo',
      paragraphs: [
        'Run one realistic job through every tool on your shortlist: an emergency leak call comes in, you dispatch the nearest available tech, the tech presents flat-rate good/better/best options, gets the customer’s sign-off, attaches before-and-after photos, invoices on site, and takes a card payment before leaving. All six vendors compared here support on-site invoicing, field payments, and job photos in the mobile app, so the differences show up in pricing and accounting.',
        'Two steps separate the tools. First, flat-rate pricing: ServiceTitan, Housecall Pro and Workiz include price books with flat-rate pricing on some plans, FieldPulse sells its Pricebook as a paid add-on, Commusoft supports a custom pricebook, and Jobber handles flat rates as line items only (details by plan below). Second, accounting: neither Jobber Core nor Housecall Pro Basic includes QuickBooks sync, so check [which FSM tools work with QuickBooks](/quickbooks) before you pick a plan. Small shops deciding between the two published-price tools can read [Jobber vs Housecall Pro](/compare/jobber-vs-housecall-pro) or our guide to [field service software for small business](/for-small-business).',
      ],
    },
    {
      id: 'plumbing-team-cost',
      heading: 'How much plumbing software costs as your team grows',
      paragraphs: [
        'Only Jobber and Housecall Pro publish prices, and both charge by the number of users, so the size of your team sets the bill more than any single feature. Count everyone who needs a login: the plumbers in the field and whoever answers the phone and books jobs. The table below shows each vendor’s standard monthly price, billed annually, from its main pricing page. Month-to-month billing costs more at both.',
        'Two costs sit outside the table. If you want ready-made plumbing prices instead of building your own, Housecall Pro sells Profit Rhino’s plumbing and drain cleaning price books for $199 a month on top of the plan. Housecall Pro’s HVAC page also shows a separate package priced above its main grid; we could not check whether its plumbing page does the same, so ask which price grid your quote uses. ServiceTitan, Workiz, FieldPulse and Commusoft quote on request. See [Jobber pricing](/pricing/jobber) and [Housecall Pro pricing](/pricing/housecall-pro) for every plan.',
      ],
    },
    {
      id: 'plumbing-flat-rate-price-book',
      heading: 'Flat-rate price books: what each tool includes, and on which plan',
      paragraphs: [
        'Most plumbing service work is sold at a fixed price, so check two things for each tool: whether the price book is part of the plan you would buy, and whether ready-made plumbing content comes with it or you enter every task yourself.',
        'Housecall Pro includes a price book on Basic and flat-rate pricing with profit margins from Essentials ($149 a month billed annually). Ready-made plumbing and drain cleaning books come from Profit Rhino at $199 a month extra, and the sales proposal tool is on MAX. ServiceTitan includes a pricebook in its Core package and sells Pricebook Pro, flat-rate content with one-click good, better and best templates, as an add-on without a published price. Workiz includes a price book on every plan but flat rate only on Ultimate; its Price Book Pro preloads thousands of HVAC, plumbing and electrical tasks, labor rates and parts, and its page does not say which plan includes it.',
        'FieldPulse sells its Pricebook as a paid add-on and does not describe ready-made content, so you build flat-rate jobs from labor hours, materials and markup and can show them as Good, Better, Best. Commusoft supports a custom price book. Jobber has no dedicated flat-rate price book: you add fixed-price services as line items, and from Grow customers can tick optional line items on a quote. To compare these tools with others across trades, read our guide to [flat-rate pricing software](/guides/flat-rate-pricing-software). Bidding new construction from plans is a different job; see [plumbing estimating software](/guides/plumbing-estimating-software).',
      ],
    },
    {
      id: 'plumbing-technician-app',
      heading: 'The plumber’s mobile app: what still works without signal',
      paragraphs: [
        'Plumbers often work in basements, crawl spaces and utility rooms where a phone loses signal, so check what the app can still do offline. With a connection, all six tools here let technicians take job photos, invoice on site and take payment. Without one, they differ a lot.',
        'ServiceTitan documents the most: technicians can update job status, notes, photos, forms, signatures and estimates offline, and keyed-in card, check, ACH and cash payments are held and processed when the device reconnects. Card swipe and Tap to Pay still need a connection. FieldPulse caches a week of jobs and lets technicians add notes, photos, status updates and timesheets and sign cached estimates and invoices offline, but it takes no payments offline. Commusoft calls its app offline-first: technicians can see site and asset histories and fill in work forms in dead zones, and the app syncs when the signal returns.',
        'Jobber saves the day’s schedule and lets technicians run timers, add notes with photos or videos and mark visits complete offline, but it does not offer to create an invoice offline, and Tap to Pay needs a connection. Workiz says job details can be viewed and updated with changes syncing later, without listing other actions. Housecall Pro is view only offline: it downloads jobs for today and the next two days, up to 10 a day, and changing a job, collecting payment or finishing a job needs a connection. Put a phone in airplane mode during the demo or trial and run one job. For more detail, read our guides to [offline field service apps](/guides/offline-field-service-app) and [field service mobile apps](/guides/field-service-mobile-app).',
      ],
    },
  ],

  mistakes: [
    'Assuming every tool has a flat-rate pricebook. Jobber is the only major vendor here without a dedicated one; it handles flat rates as line items.',
    'Forgetting the cost of prebuilt flat-rate books. Profit Rhino’s plumbing books for Housecall Pro cost about $199/month on top of the plan.',
    'Buying an entry plan when you need QuickBooks. Sync is not included on Jobber Core or Housecall Pro Basic.',
    'Comparing an annual price with a month-to-month price. Housecall Pro Basic is $59/month billed annually but $79 month-to-month.',
    'Assuming the app works in a basement with no signal. Housecall Pro is view only offline and Jobber does not create invoices offline, so test the app in airplane mode before you sign.',
  ],

  faqs: [
    {
      question: 'What field service software do plumbing companies use?',
      answer:
        'Small and midsize plumbing shops commonly evaluate Housecall Pro (from $59/month billed annually) and Jobber (from $29/month billed annually), while larger residential and commercial plumbing operations tend to evaluate ServiceTitan, which is custom-priced. All six major vendors market plumbing-specific products.',
    },
    {
      question: 'What is the best plumbing software for a small business?',
      answer:
        'For a solo plumber, Jobber Core ($29/month billed annually) is the cheapest published option but has no dedicated flat-rate pricebook. For a small shop that prices by flat rate or needs QuickBooks, Housecall Pro Essentials ($149/month billed annually for up to 5 users) includes flat-rate pricing and QuickBooks Online sync; Housecall Pro also supports QuickBooks Desktop, but confirm which plan includes it.',
    },
    {
      question: 'Which plumbing software has flat-rate price books?',
      answer:
        'ServiceTitan includes a pricebook in its Core package and sells Pricebook Pro content. Housecall Pro includes a price book on every plan, flat-rate pricing from Essentials, and Profit Rhino plumbing books at $199 a month extra. Workiz includes a price book on every plan and flat rate on Ultimate, with preloaded plumbing tasks in Price Book Pro. FieldPulse sells its Pricebook as a paid add-on. Commusoft supports a custom pricebook, and Jobber handles flat rates as line items only.',
    },
    {
      question: 'How much does plumbing field service software cost?',
      answer:
        'Published plans start at $29/month for Jobber Core (1 user, billed annually; $49 month-to-month) and $59/month for Housecall Pro Basic (1 user). Cost rises with team size and features: Housecall Pro MAX is $299/month for up to 8 users ($329 month-to-month), and Jobber’s 15-user tiers run up to $529/month on Plus, both billed annually. ServiceTitan, Workiz, FieldPulse, and Commusoft are quote-based and scale with technicians.',
    },
    {
      question: 'Can plumbers invoice and take payment on site?',
      answer:
        'Yes. All six major vendors (Jobber, Housecall Pro, ServiceTitan, Workiz, FieldPulse, Commusoft) let technicians generate the invoice on site and take card or mobile payment in the field from the mobile app, with job photos attached to the work order.',
    },
    {
      question: 'Does plumbing FSM software integrate with QuickBooks?',
      answer:
        'Yes. Jobber, Housecall Pro, ServiceTitan, and Workiz all offer QuickBooks integration, but not on every plan: Jobber needs Connect (QuickBooks Online only) and Housecall Pro needs Essentials for QuickBooks Online (confirm the plan for Desktop). Confirm QuickBooks Online vs Desktop support for your setup.',
    },
    {
      question: 'How much does plumbing software cost for 5 plumbers?',
      answer:
        'At five users, billed annually, Jobber Connect and Housecall Pro Essentials both cost $149 a month and both include QuickBooks Online sync; Jobber Grow is $229. Housecall Pro Essentials adds flat-rate pricing, and Profit Rhino’s ready-made plumbing books are $199 a month extra. Count office staff who need a login too, because both vendors charge per user.',
    },
    {
      question: 'Which plumbing software works offline?',
      answer:
        'ServiceTitan documents the most offline work, including estimate updates and keyed-in payments that are processed when the device reconnects. FieldPulse handles notes, photos, status updates and cached estimates and invoices offline, but no payments. Jobber covers the day’s schedule, notes and marking visits complete, but not invoices. Housecall Pro is view only offline.',
    },
    {
      question: 'Does Jobber have a flat-rate price book for plumbers?',
      answer:
        'No. Jobber has no dedicated flat-rate price book; you add fixed-price services as line items, and from Grow customers can tick optional line items on a quote. For ready-made plumbing prices, Housecall Pro sells Profit Rhino books for $199 a month, and ServiceTitan and Workiz sell their own content add-ons without a published price.',
    },
  ],

  lastUpdated: '2026-12-29', // MERGE-DAY: set to merge date
  dataVerified: true,
  sources: [
    { name: 'Jobber plumbing software', url: 'https://www.getjobber.com/industries/plumbing-software/', checked: '2026-07-08' },
    { name: 'Housecall Pro plumbing software', url: 'https://www.housecallpro.com/industries/plumbing-software/', checked: '2026-07-08' },
    { name: 'ServiceTitan plumbing software', url: 'https://www.servicetitan.com/industries/plumbing-software', checked: '2026-07-08' },
    { name: 'Workiz plumbing software', url: 'https://www.workiz.com/industries/plumbing/', checked: '2026-07-08' },
    { name: 'FieldPulse plumbing solution', url: 'https://www.fieldpulse.com/solutions/plumbing', checked: '2026-07-08' },
    { name: 'Commusoft plumbing software', url: 'https://www.commusoft.com/en-us/industries/plumbing/', checked: '2026-07-08' },
    { name: 'ServiceTitan flat-rate pricing (plumbing)', url: 'https://www.servicetitan.com/industries/plumbing-software/flat-rate', checked: '2026-07-08' },
    { name: 'Housecall Pro flat-rate pricing (plumbing)', url: 'https://www.housecallpro.com/industries/plumbing-software/flat-rate-pricing/', checked: '2026-07-08' },
    { name: 'FieldPulse flat-rate pricebook', url: 'https://www.fieldpulse.com/features/pricebook', checked: '2026-07-08' },
    { name: 'Workiz Price Book Pro (preloaded plumbing tasks, labor rates and parts)', url: 'https://www.workiz.com/features/price-book-pro/', checked: '2026-12-02' },
    { name: 'Workiz pricing plans (price book on every plan, flat rate on Ultimate)', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-11-19' },
    { name: 'FieldPulse help: Pricebook overview (paid Sales Suite add-on)', url: 'https://help.fieldpulse.com/add-ons/sales-suite/pricebook-overview.md', checked: '2026-12-02' },
    { name: 'ServiceTitan pricing (Pricebook in Core)', url: 'https://www.servicetitan.com/pricing', checked: '2026-11-24' },
    { name: 'ServiceTitan Pricebook Pro', url: 'https://www.servicetitan.com/features/pricebook-pro', checked: '2026-11-20' },
    { name: 'Jobber pricing (plans and 5, 10 and 15 user bands)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-19' },
    { name: 'Jobber help: quote basics (optional line items on Grow)', url: 'https://help.getjobber.com/en/articles/quote-basics/', checked: '2026-11-20' },
    { name: 'Housecall Pro pricing (main grid, price book, flat rate, sales proposal tool, $35 extra user on MAX)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
    { name: 'Profit Rhino with Housecall Pro ($199 a month, help center)', url: 'https://help.housecallpro.com/en/articles/8754493-profit-rhino-with-housecall-pro-a-complete-guide', checked: '2026-11-07' },
    { name: 'Housecall Pro QuickBooks (Online + Desktop)', url: 'https://www.housecallpro.com/quickbooks/', checked: '2026-07-08' },
    { name: 'ServiceTitan help: Field Mobile App offline capabilities', url: 'https://help.servicetitan.com/docs/servicetitan-field-mobile-app-offline-capabilities', checked: '2026-11-24' },
    { name: 'FieldPulse help: offline mode', url: 'https://help.fieldpulse.com/en/articles/4063488-offline-mode', checked: '2026-11-24' },
    { name: 'Commusoft mobile workforce management (online or offline)', url: 'https://www.commusoft.com/en-us/features/mobile-workforce-management-software/', checked: '2026-11-24' },
    { name: 'Jobber help: use the Jobber app offline', url: 'https://help.getjobber.com/en/articles/use-the-jobber-app-offline/', checked: '2026-11-19' },
    { name: 'Workiz mobile app', url: 'https://www.workiz.com/features/mobile-app/', checked: '2026-11-24' },
    { name: 'Housecall Pro help: offline mode on mobile', url: 'https://help.housecallpro.com/en/articles/17032352-offline-mode-on-mobile', checked: '2026-11-17' },
  ],
}
