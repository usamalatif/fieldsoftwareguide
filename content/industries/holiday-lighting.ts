import type { Industry } from '@/lib/industries'

/**
 * Holiday lighting: VERIFIED (researched 2026-12-01, batch 38 draft).
 * Holiday lighting pages exist at GorillaDesk, QuoteIQ (Christmas lighting) and Markate. QuoteIQ: MapMeasure
 * Pro (Beginner and up) turns a roofline into linear feet on the estimate; options and package estimates
 * with light leases, January takedowns and storage as separate lines; e-signed season agreement (QuoteIQ
 * Sign is on Pro per its pricing page); installs, outage calls and takedowns on one calendar; route
 * optimization and mass campaigns on Elite and up; QuoteIQ Cam (Beginner and up). GorillaDesk page:
 * seasonal install schedules, takedown routing, deposit collection, recurring invoices, portal, QuickBooks
 * Online (much of the body copy is generic). Markate page: branded proposals, seasonal packages, install
 * and removal reminders, email/SMS rebooking campaigns, says accounts can be paused after the season.
 * Workiz industries list and FieldPulse solutions menu show no holiday lighting page (checked 2026-12-01).
 * Jobber and Housecall Pro: prices only from their pricing pages; no holiday feature claimed. ServiceTitan
 * not checked. QuoteIQ's safety and OSHA references and its contract advice are not repeated.
 */
export const holidayLighting: Industry = {
  slug: 'holiday-lighting',
  name: 'Holiday Lighting',
  icon: '🎄',
  category: 'Field Services',
  metaDescription:
    'Compare holiday lighting software for roofline quotes, deposits, install and takedown scheduling, routes and rebooking. Verified vendor features and prices.',
  datePublished: '2026-12-02',

  answer:
    'Holiday lighting companies sell a short season, so fast quotes, deposits, install and takedown scheduling and next-year rebooking matter most. QuoteIQ has a Christmas lighting page that measures rooflines into linear feet from satellite images (Beginner and up, $99.99 a month for 2 users) and puts installs, outage calls and takedowns on one calendar. GorillaDesk has a holiday lighting page with takedown routing and deposit collection, from $49 a month per route. Markate has a holiday lighting page with seasonal packages and install and removal reminders, from $49.95 a month. Among the big generalists, Jobber starts at $29 and Housecall Pro at $59 a month billed annually, but we found no holiday lighting page for either.',

  intro:
    'A holiday lighting business books most of its work in a few weeks. Customers want a design and a price, often from a photo or a roofline measurement, then pay a deposit to hold an install date. Crews install neighborhood by neighborhood, answer outage calls during the season and come back in January to take the lights down, and many companies store or lease the lights too. Most installers run lighting beside lawn, gutter or window work, so the same software has to handle the off season. If that is you, see our [landscaping](/by-industry/landscaping), [gutter](/by-industry/gutter) and [window cleaning](/by-industry/window-cleaning) pages.',

  keyFeatures: [
    'Roofline measuring that turns into linear-foot quotes',
    'Package quotes with leases, takedown and storage as separate lines',
    'Deposits and signed season agreements',
    'Install, outage-call and takedown scheduling on one calendar',
    'Route planning for install days',
    'Rebooking campaigns for last season’s customers',
  ],

  priceRange: {
    min: 29,
    max: null,
    note: 'Holiday lighting pages: QuoteIQ $29.99 to $699.99 a month billed monthly (1 to 20 users, $25 per extra user); GorillaDesk $49, $99 or $149 a month for the first route; Markate $49.95 a month ($45.95 billed yearly) plus $5 per active employee. Generalist FSM: Jobber from $29/mo and Housecall Pro from $59/mo, billed annually. Workiz and FieldPulse are quote only.',
    source: { name: 'Jobber pricing', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
    structured: false,
  },

  search: { monthlyVolume: null, kd: null, cpc: null },

  reviewedCount: 7,

  providers: [
    {
      slug: 'jobber',
      positioning: 'Lowest published generalist price; quotes and online booking on every plan',
      monthlyFromUsd: 29,
      fit: {
        bestFor: 'Lawn and exterior companies already on Jobber that add lights for the season',
        strengths: [
          'Published plans from $29/month billed annually; quotes and online booking on every plan',
          'Route optimization, automatic payments and QuickBooks Online from Connect',
        ],
        limitations: [
          'We found no Jobber holiday lighting page, so no lighting-specific feature is listed',
          'Test seasonal packages and takedown visits in a trial before the rush',
        ],
      },
    },
    {
      slug: 'housecall-pro',
      positioning: 'Published price, online booking from Basic',
      monthlyFromUsd: 59,
      fit: {
        bestFor: 'Small installers that want a known monthly price and online booking',
        strengths: [
          'Online booking from Basic; QuickBooks Online and Desktop on Essentials',
          'Recurring Service Plans and route optimization on MAX',
        ],
        limitations: [
          'We could not check a Housecall Pro holiday lighting page, so no lighting feature is listed',
          'Route optimization needs MAX ($299/mo billed annually)',
        ],
      },
    },
    {
      slug: 'workiz',
      positioning: 'Quote-only generalist with online booking and QuickBooks Online',
      monthlyFromUsd: null,
      fit: {
        bestFor: 'Companies already using Workiz for another trade',
        strengths: [
          'Online booking and QuickBooks Online sync on every plan',
          'Service plans and sales proposals on Ultimate',
        ],
        limitations: [
          'Its industries list has no holiday lighting page',
          'Every plan is “Request pricing”',
        ],
      },
    },
  ],

  bySize: [
    { size: 'Solo installer quoting from the office', pick: 'QuoteIQ Beginner ($99.99/mo, 2 users)', why: 'MapMeasure Pro turns a roofline into linear feet on the estimate, and QuoteIQ Cam shares photos of finished displays. Essentials ($29.99) lacks both.' },
    { size: 'Lawn or window company adding lights', pick: 'Markate ($49.95/mo, plus $5 per active employee)', why: 'Holiday lighting page with seasonal packages, install and removal reminders and rebooking campaigns. Its page says accounts can be paused after the season.' },
    { size: 'Crew that installs by route', pick: 'GorillaDesk Pro ($99/mo, first route)', why: 'Its holiday lighting page names takedown routing and deposit collection; route optimization and QuickBooks Online are on Pro.' },
    { size: 'Team of three on a budget', pick: 'QuoteIQ Essentials plus 2 extra users ($79.99/mo)', why: 'Lowest team cost we found, but Essentials lacks roofline measuring, e-signatures, QuickBooks Online and route optimization.' },
    { size: 'Exterior company already on a generalist tool', pick: 'Jobber or Housecall Pro', why: 'Published prices from $29 and $59 a month billed annually. Neither has a holiday lighting page we could check, so test seasonal packages in a trial.' },
  ],

  extraSections: [
    {
      id: 'holiday-lighting-season',
      heading: 'Quotes, deposits and takedowns: what to test',
      paragraphs: [
        'Quote a real house. QuoteIQ’s MapMeasure Pro outlines the roofline on a satellite image and adds the linear feet to the estimate, and its options and package estimates can list a light lease, the January takedown and storage as separate lines. Markate sends branded proposals with seasonal packages. See our [quoting software guide](/guides/field-service-quoting-software) for how options quotes work across tools.',
        'Then follow one customer through the season: deposit, install, an outage call and the takedown. QuoteIQ keeps all three visit types on one calendar, GorillaDesk names takedown routing and deposit collection, and Markate sends install and removal reminders. Next year, check how each tool reaches last season’s list: QuoteIQ’s mass campaigns are on Elite and up, and Markate includes email and SMS campaigns. Our [online booking guide](/guides/online-booking-software-for-contractors) covers letting customers book themselves.',
      ],
    },
  ],

  mistakes: [
    'Measuring every roofline on site. Test satellite measuring before the fall rush.',
    'Installing before the deposit is paid. Use a tool that takes the deposit when the quote is signed.',
    'Forgetting the takedown. Book it when you book the install.',
    'Starting from scratch every fall. Keep last season’s customers in the system and send a rebooking campaign.',
  ],

  faqs: [
    {
      question: 'What is the best software for a holiday lighting business?',
      answer:
        'QuoteIQ, GorillaDesk and Markate all have holiday lighting pages with published prices, from $29.99, $49 and $49.95 a month. QuoteIQ adds satellite roofline measuring from Beginner ($99.99 a month). Jobber and Housecall Pro publish prices but we found no holiday lighting page for either.',
    },
    {
      question: 'How much does holiday lighting software cost?',
      answer:
        'QuoteIQ costs $29.99 to $699.99 a month billed monthly. GorillaDesk is $49, $99 or $149 a month for the first route. Markate is $49.95 a month plus $5 per active employee. Jobber starts at $29 and Housecall Pro at $59 a month, billed annually.',
    },
    {
      question: 'Can software measure a roofline for a Christmas light quote?',
      answer:
        'Yes. QuoteIQ’s MapMeasure Pro, on Beginner and up, measures rooflines on satellite images and adds the linear feet to the estimate. We did not find roofline measuring on the other tools we checked.',
    },
    {
      question: 'Can I schedule installs and takedowns together?',
      answer:
        'QuoteIQ keeps installs, outage calls and takedowns on one calendar, GorillaDesk names takedown routing, and Markate sends automatic reminders for installs and removals.',
    },
    {
      question: 'Can I pause holiday lighting software after the season?',
      answer:
        'Markate’s holiday lighting page says accounts can be paused after the season and restarted. We did not confirm a seasonal pause with the other vendors, so ask before you sign up.',
    },
    {
      question: 'Which holiday lighting software works with QuickBooks?',
      answer:
        'GorillaDesk syncs with QuickBooks Online from Pro, QuoteIQ from Pro and Markate lists a QuickBooks integration. Jobber offers QuickBooks Online from Connect, and Housecall Pro lists Online and Desktop on Essentials.',
    },
  ],

  lastUpdated: '2026-12-02',
  dataVerified: true,
  sources: [
    { name: 'QuoteIQ Christmas lighting software', url: 'https://myquoteiq.com/industries/christmas-lighting-software/', checked: '2026-12-01' },
    { name: 'QuoteIQ pricing', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
    { name: 'GorillaDesk holiday lighting software', url: 'https://gorilladesk.com/industries/holiday-lighting-software/', checked: '2026-12-01' },
    { name: 'GorillaDesk pricing', url: 'https://gorilladesk.com/pricing/', checked: '2026-11-25' },
    { name: 'Markate holiday lighting', url: 'https://www.markate.com/industries/holiday_lighting', checked: '2026-12-01' },
    { name: 'Markate pricing', url: 'https://www.markate.com/pricing', checked: '2026-11-29' },
    { name: 'Workiz industries (no holiday lighting)', url: 'https://www.workiz.com/industries/', checked: '2026-12-01' },
    { name: 'Workiz pricing plans', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-11-24' },
    { name: 'Jobber pricing (plans)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
    { name: 'Housecall Pro pricing (plans, plan data)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  ],
}
