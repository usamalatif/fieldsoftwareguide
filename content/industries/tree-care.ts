import type { Industry } from '@/lib/industries'

/**
 * Tree care: VERIFIED (researched 2026-11-23, batch 7 draft). Landscaping has its own page.
 * Jobber: tree care is in its homepage industries list (page not fetched). Housecall Pro help center
 * lists "Tree service" among Google Local Services Ads industries. ServiceTitan (27-trade index, Landscape
 * page has no tree mention), Workiz (/industries/tree-service/ 404) and FieldPulse have no tree page;
 * Commusoft only has a UK tree surgeon customer story. Tree tools: ArboStar Starter $149 and Growing $249
 * a month (yearly rate; monthly billing costs more), 1 office licence + 1 crew login on Starter, extra
 * office licence $95 and crew login $20; tree inventory and QuickBooks sync (US plans) on Starter; map
 * with hazards and linked photos; equipment management on Enterprise. SingleOps (Granum) Essential $200,
 * Plus $350, Premier $500 a month billed annually ($220, $385, $550 monthly), crew users free; mapping
 * and options proposals on Plus, route optimization on Premier; tree profiles with species, health and
 * risk history; QuickBooks Online and Desktop listed (tier not stated). ArborNote Essential $240 and
 * Enterprise $350 a month with 1 user (+$130/+$150 per user), crew app $75 per crew leader; GPS tree
 * inventory, PHC module, crew and equipment scheduling, QuickBooks Online and Desktop; multi-year
 * maintenance plans on Enterprise. Arborgold removed 2026-12-02 (dropped vendor: two unlabelled price
 * sets on its pricing page). Multi-day jobs
 * not confirmed for any tree tool; ArboStar PHC and SingleOps tree inventory tier from snippets, not used.
 * Promotions (SingleOps, ArboStar struck-through prices) ignored.
 * 2026-12-11: added a tree scheduling section and FAQ from facts already on this page. GSC
 * (2026-11-10 to 2026-12-07): tree care scheduling software 101 impressions at 61.3; tree service
 * scheduling software 50 at 65.7; tree care business crm and scheduling platform for field teams 48 at
 * 57.6; arborist scheduling software 34 at 53.9; job scheduling software for tree care businesses 31
 * at 57.1. Nothing new fetched.
 * 2026-12-30: re-read the ArboStar pricing and software pages, the SingleOps pricing and Granum tree
 * care pages, and the ArborNote pricing and product pages. Plan prices unchanged. New facts: ArboStar
 * Growing includes 2 office licences + 3 crew logins; extra office licence $95 and crew login $20 a
 * month at the yearly rate ($127 and $27 billed monthly); Starter $199 and Growing $332 billed monthly;
 * live map of crews and vehicles, past routes and crew route optimization (plan not stated); fleet and
 * equipment management across job sites on Enterprise; offline app logs hours, estimates and leads.
 * SingleOps: each additional office or sales user $50, $100 or $125 a month billed annually ($55, $115,
 * $150 monthly), crew users free; compare table (tick icons): tree inventory, client portal and
 * QuickBooks Online on every plan; QuickBooks Desktop, mobile timesheets, real-time job costing and
 * map-based scheduling from Plus; route optimization, purchase orders and inventory on Premier;
 * timesheet integration and GPS tracking listed as a Premier add-on with no price. ArborNote: $240 and
 * $350 are monthly prices with 10% off a 12-month subscription; CRM, PHC, equipment scheduling, job
 * costing, Job Requirements and iPhone LiDAR height and DBH on Essential; HubSpot, open API and
 * customer portal on Enterprise; ArborNote Works crew app ($75 per crew leader) clocks crews in and out
 * with meal and rest breaks; no vehicle GPS found on its pages. Jobber, Housecall Pro and Workiz GPS
 * facts reused from our GPS tracking guide. GSC (3 months to 2026-12-13): page 3,246 impressions at
 * 52.9, 0 clicks; tree care management software 164 at 47.8; tree care software pricing 101 at 55.2;
 * tree care fleet software 96 at 52.7; tree care routing software 92 at 58.2; arborist fleet
 * management software 87 at 52.9; tree care crm 50 at 48.7; tree service job tracking software 47 at
 * 62.2.
 */

export type TreeSeatCostRow = { tool: string; plans: string; office: string; crew: string; billing: string }

export const treeSeatCostsChecked = 'December 30, 2026'

export const treeSeatCosts: TreeSeatCostRow[] = [
  {
    tool: 'ArboStar',
    plans: 'Starter $149 (1 office licence, 1 crew login); Growing $249 (2 office licences, 3 crew logins); Enterprise priced by quote',
    office: '$95 a month for each extra office licence',
    crew: '$20 a month for each extra crew login',
    billing: 'Yearly rate shown. Billed monthly: Starter $199, Growing $332, $127 per office licence, $27 per crew login',
  },
  {
    tool: 'SingleOps',
    plans: 'Essential $200, Plus $350, Premier $500',
    office: '$50, $100 or $125 a month for each additional office or sales user, by plan',
    crew: 'Free on every plan',
    billing: 'Billed annually. Billed monthly: $220, $385 or $550, with $55, $115 or $150 per additional user',
  },
  {
    tool: 'ArborNote',
    plans: 'Essential $240 or Enterprise $350, each with 1 user',
    office: '$130 (Essential) or $150 (Enterprise) a month for each additional user; read-only users are free',
    crew: '$75 a month for each crew leader on the ArborNote Works crew app',
    billing: 'Monthly prices; 10% off a 12-month subscription',
  },
]

export const treeCare: Industry = {
  slug: 'tree-care',
  name: 'Tree Care',
  icon: '🌳',
  category: 'Field Services',
  metaTitle: 'Best Tree Care Management Software for Arborists (2026)',
  metaDescription:
    'Compare tree care management software for tree inventory maps, arborist estimates, plant health care, crew and equipment scheduling and QuickBooks.',
  datePublished: '2026-11-23',

  answer:
    'Tree services sell from the property map, so tree inventory, map-based estimates and crew and equipment scheduling matter most. Jobber lists tree care among its industries, from $29 a month billed annually, but none of the other big field service tools we checked has a tree page. Arborist tools publish prices. ArboStar costs $149 a month on a yearly plan with tree inventory and QuickBooks sync included. SingleOps costs $200 to $500 a month billed annually, with free crew users. ArborNote costs $240 or $350 a month for one user, with GPS tree inventory, a plant health care module and equipment scheduling. No tool we checked documents multi-day job scheduling on its own pages.',

  intro:
    'A tree company prices work tree by tree: removals, pruning, stump grinding and plant health care treatments, often on large properties with many trees. The software has to map each tree with species, size and condition, build an estimate from that map, schedule crews and expensive equipment such as bucket trucks and cranes, and bring clients back for recurring treatments. Arborists also need records of what was applied and when. If you also do lawn and landscape maintenance, see our landscaping page, since several tools serve both.',

  keyFeatures: [
    'Tree inventory with species, size and condition',
    'Estimates built on a property map with photos',
    'Plant health care programs and recurring treatments',
    'Crew and equipment scheduling',
    'Treatment and chemical records',
    'Invoicing, payments and QuickBooks sync',
  ],

  priceRange: {
    min: 29,
    max: null,
    note: 'Generalist FSM: Jobber from $29/mo (Core, 1 user) and Housecall Pro from $59/mo (Basic, 1 user), billed annually. Arborist tools: ArboStar $149 or $249 a month at the yearly rate; SingleOps $200, $350 or $500 a month billed annually; ArborNote $240 or $350 a month for 1 user.',
    source: { name: 'Jobber pricing', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
    structured: true,
  },

  search: { monthlyVolume: null, kd: null, cpc: null },

  reviewedCount: 9,

  providers: [
    {
      slug: 'jobber',
      positioning: 'Lowest published price; lists tree care among its industries',
      monthlyFromUsd: 29,
      fit: {
        bestFor: 'Small tree services that want quotes, scheduling and invoicing at a known price',
        strengths: [
          'Published plans from $29/month billed annually; quotes and online booking on every plan',
          'Route optimization, checklists, automatic payments and QuickBooks Online from Connect',
        ],
        limitations: [
          'Its tree care page blocked our checks, so we list no tree-specific Jobber feature',
          'No tree inventory or equipment scheduling confirmed',
        ],
      },
    },
    {
      slug: 'housecall-pro',
      positioning: 'Published price; Google Local Services Ads covers tree service',
      monthlyFromUsd: 59,
      fit: {
        bestFor: 'Residential tree services that want online booking and Google leads',
        strengths: [
          'Its Google Local Services Ads integration lists tree service among supported industries',
          'Online booking from Basic; QuickBooks Online and Desktop on Essentials; recurring plans on MAX',
        ],
        limitations: [
          'We could not check a Housecall Pro tree page, so no tree feature is listed',
          'No tree inventory or equipment scheduling confirmed',
        ],
      },
    },
    {
      slug: 'workiz',
      positioning: 'Equipment tracking and multi-day jobs on Ultimate; no tree page',
      monthlyFromUsd: null,
      fit: {
        bestFor: 'Tree crews that need multi-day jobs in a general tool',
        strengths: [
          'Multi-day jobs, equipment tracking and service plans on Ultimate',
          'Recurring jobs, team location tracking and QuickBooks Online sync on every plan',
        ],
        limitations: [
          'No tree page (its tree service URL returns not found); every plan is “Request pricing”',
          'No tree inventory or property map features',
        ],
      },
    },
  ],

  bySize: [
    { size: 'Owner-operator climber', pick: 'Jobber Core ($29/mo billed annually)', why: 'Quotes, online booking and invoicing at a low price. No tree inventory.' },
    { size: 'Small tree service that wants tree mapping', pick: 'ArboStar Starter ($149/mo, yearly rate)', why: 'Tree inventory, map-based site plans with photos, an offline crew app and QuickBooks sync, with 1 office licence and 1 crew login.' },
    { size: 'Company with several crews', pick: 'SingleOps Plus ($350/mo billed annually)', why: 'Crew users are free; Plus adds job site mapping, map-based scheduling and options-based proposals.' },
    { size: 'Arborist firm with plant health care', pick: 'ArborNote Essential ($240/mo, 1 user)', why: 'GPS tree inventories, a PHC module, crew and equipment scheduling and QuickBooks Online and Desktop.' },
  ],

  extraSections: [
    {
      id: 'tree-inventory-equipment',
      heading: 'Tree maps, plant health care and equipment: what to test',
      paragraphs: [
        'Build an estimate on a real property. ArboStar annotates each tree and hazard on an interactive map with notes and photos, SingleOps includes tree inventory on every plan and stores species, health and risk history for each tree, and ArborNote creates proposals with GPS maps, photos and optional services, with an iPhone LiDAR tool that measures tree height and DBH. The general field service tools we checked do not map trees, so if you sell from tree inventories, start with an arborist tool.',
        'Then check plant health care and equipment. ArborNote has a PHC module for proposals, equipment scheduling and billing, and multi-year maintenance plans on Enterprise. ArboStar includes fleet and equipment management on Enterprise. No tool we checked documents multi-day job scheduling on its own pages, so test a two-day removal in the demo. Compare published plans in our [field service software pricing](/pricing) guide.',
      ],
    },
    {
      id: 'tree-scheduling',
      heading: 'Tree care scheduling software: crews, equipment and repeat visits',
      paragraphs: [
        'A tree job needs the right crew and the right equipment on the same day, and plant health care brings clients back on a cycle. ArborNote schedules crews and equipment to prevent double-booking, with a crew app at $75 per crew leader. SingleOps does not charge for crew users, adds map-based scheduling on Plus ($350 a month billed annually) and route optimization on Premier ($500). ArboStar includes fleet and equipment management on Enterprise.',
        'Among general field service tools, Jobber includes online booking on every plan and route optimization from Connect, and Workiz includes recurring jobs and team location tracking on every plan, with multi-day jobs and equipment tracking on Ultimate. None of the three arborist tools documents multi-day job scheduling on its own pages, so test a two-day removal in the demo. If you sell from tree inventories, an arborist tool keeps the property map, the estimate and the schedule in one system; if most jobs are one-off removals and pruning, a general tool covers booking and scheduling at a lower published price. For scheduling across trades, see our [field service scheduling software](/guides/field-service-scheduling-software) guide.',
      ],
    },
    {
      id: 'tree-fleet-routing',
      heading: 'Tree care fleet and routing software: trucks, chippers and crew routes',
      paragraphs: [
        'A tree crew leaves the yard with a truck, a chipper and often a bucket truck or crane, so fleet software has to show where crews and vehicles are, plan the order of stops and keep equipment from being booked twice. ArboStar shows crews and vehicles live on an interactive map, lets the office review past routes and optimize crew routes from GPS data, and lists fleet and equipment management across job sites on Enterprise. Its equipment tools log the location, maintenance and wear of saws and trucks. Its pricing page does not say which plan includes the live job map, so ask in the demo.',
        'SingleOps schedules crews on a map from Plus ($350 a month billed annually) and adds route optimization and route memorization on Premier ($500), where it lists timesheet integration and GPS tracking as an add-on without a published price. ArborNote schedules equipment alongside crews on Essential to prevent double-booking, but the ArborNote pages we checked do not describe vehicle GPS tracking.',
        'Among general field service tools, Jobber lists GPS tracking and route optimization from Connect ($99 a month billed annually for one user), Housecall Pro sells vehicle GPS through Force at $20 per vehicle a month, and Workiz lists team location tracking on every plan without published prices. For more detail, see our [field service GPS tracking](/guides/field-service-gps-tracking-software) and [route optimization](/guides/route-optimization-software) guides.',
      ],
    },
    {
      id: 'tree-crm-job-tracking',
      heading: 'Tree care CRM and job tracking: from first call to finished work order',
      paragraphs: [
        'Tree work is sold through site visits and follow-ups, so the CRM has to keep the lead, the estimate and the property history together. ArboStar includes its CRM from Starter, with leads, estimates, work orders and invoices in one place, and lists smart reminders that text or email a customer when a quote sits idle. SingleOps includes client management, a client portal for approving proposals and paying invoices, and QuickBooks Online on every plan, with follow-up automations on Premier. ArborNote includes its CRM on Essential and adds a HubSpot integration, a customer portal and an open API on Enterprise.',
        'Then check what happens between the signed proposal and the finished job. ArborNote’s Job Requirements, listed on Essential, track the work that has to happen before a crew arrives, such as permits, no-parking signs, utility locates and neighbor approvals, and stop the job from moving forward until each item is checked. In the ArborNote Works crew app, crew leaders clock crews in and out, record meal and rest breaks, and log completed and extra work. SingleOps adds mobile timesheets and real-time job costing from Plus. ArboStar’s crew app works offline for logging hours, building estimates and capturing leads, and syncs when the connection returns. For job profit across trades, see our [job costing software](/guides/job-costing-software-for-contractors) guide, and for lead follow-up tools, our [field service CRM software](/guides/field-service-crm-software) guide.',
      ],
    },
    {
      id: 'tree-crew-cost',
      heading: 'Tree care software pricing: what office users and crews cost',
      paragraphs: [
        'The three arborist tools publish prices, but they count seats differently, and the seat count often matters more than the starting price. ArboStar charges for each office licence and each crew login beyond the plan, SingleOps charges for office and sales users but not for crew users, and ArborNote charges for each full user and for each crew leader on its crew app. Read-only users are free on ArborNote.',
        'Take one office user and three crew leaders who each use the crew app. ArboStar Starter plus two extra crew logins comes to $189 a month at the yearly rate. ArborNote Essential plus three crew app seats comes to $465 a month before its 12-month discount. SingleOps Essential stays at $200 a month billed annually, because crew users are free. Each extra office user then adds $95 on ArboStar, $50 to $125 on SingleOps depending on the plan, and $130 or $150 on ArborNote.',
      ],
    },
  ],

  mistakes: [
    'Estimating from memory. Map each tree with photos so crews know exactly which trees to work on.',
    'Double-booking the bucket truck. Choose a tool that schedules equipment as well as crews.',
    'Losing plant health care revenue. Set up recurring treatment programs so clients come back each season.',
    'Signing an annual contract unread. Check the minimum term and the notice needed to cancel before you sign.',
    'Pricing only the starting plan. Count office users and crew leaders first, since ArboStar, SingleOps and ArborNote each charge for them differently.',
  ],

  faqs: [
    {
      question: 'What is the best software for a tree care business?',
      answer:
        'For tree inventories and map-based estimates, ArboStar ($149 a month at the yearly rate), SingleOps ($200 a month billed annually) and ArborNote ($240 a month) are built for tree work. Jobber lists tree care among its industries from $29 a month billed annually.',
    },
    {
      question: 'How much does tree service software cost?',
      answer:
        'ArboStar is $149 or $249 a month at the yearly rate. SingleOps is $200, $350 or $500 a month billed annually, with free crew users. ArborNote is $240 or $350 a month for one user. Jobber starts at $29 a month billed annually.',
    },
    {
      question: 'Which tree software maps trees on a property?',
      answer:
        'ArboStar annotates trees and hazards on an interactive map, SingleOps includes tree inventory on every plan and stores tree profiles with species, health and risk history, and ArborNote offers unlimited GPS mapping and inventories, plus an iPhone LiDAR tool for tree height and DBH.',
    },
    {
      question: 'Which tree software handles plant health care?',
      answer:
        'ArborNote’s PHC module supports proposals, equipment scheduling and billing for plant health care, and Enterprise adds multi-year maintenance plans. SingleOps markets to plant health care and arborist operations.',
    },
    {
      question: 'Can tree software schedule equipment like bucket trucks?',
      answer:
        'ArborNote schedules equipment to prevent double-booking, ArboStar includes fleet and equipment management on Enterprise. Workiz tracks equipment on Ultimate.',
    },
    {
      question: 'What is the best scheduling software for a tree care business?',
      answer:
        'For crews and equipment, ArborNote schedules both to prevent double-booking ($240 a month for one user), SingleOps adds map-based scheduling on Plus ($350 a month billed annually) with free crew users, and ArboStar includes fleet and equipment management on Enterprise. For simple booking and scheduling at a lower price, Jobber starts at $29 a month billed annually, with route optimization from Connect.',
    },
    {
      question: 'Which tree care software works with QuickBooks?',
      answer:
        'ArboStar includes QuickBooks sync on US plans, ArborNote syncs with QuickBooks Online and Desktop, and SingleOps includes QuickBooks Online on every plan and Desktop from Plus. Jobber offers QuickBooks Online from Connect, and Housecall Pro lists Online and Desktop on Essentials.',
    },
    {
      question: 'Do tree care apps charge for each crew member?',
      answer:
        'It depends on the tool. SingleOps does not charge for crew users on any plan. ArboStar charges $20 a month for each crew login beyond the plan at the yearly rate, and ArborNote charges $75 a month for each crew leader on its ArborNote Works crew app. All three charge for extra office users.',
    },
    {
      question: 'Which tree care software has fleet tracking and route optimization?',
      answer:
        'ArboStar shows crews and vehicles on a live map, optimizes crew routes from GPS data and lists fleet and equipment management on Enterprise. SingleOps adds route optimization on Premier ($500 a month billed annually), with GPS tracking as an add-on. Among general tools, Jobber lists GPS tracking and route optimization from Connect ($99 a month billed annually for one user).',
    },
    {
      question: 'What is the best CRM for a tree care business?',
      answer:
        'Look for a CRM that keeps the lead, the estimate and the property map together. ArboStar includes its CRM from Starter ($149 a month at the yearly rate), SingleOps includes client management and a client portal on every plan ($200 a month billed annually), and ArborNote includes its CRM on Essential ($240 a month), with a HubSpot integration on Enterprise.',
    },
  ],

  lastUpdated: '2026-12-30', // MERGE-DAY: set to merge date
  dataVerified: true,
  sources: [
    { name: 'Jobber pricing (plans, quotes, routes, GPS tracking, QuickBooks)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
    { name: 'Jobber homepage (industries list includes tree care)', url: 'https://www.getjobber.com/', checked: '2026-11-21' },
    { name: 'Housecall Pro pricing (plans, plan data)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
    { name: 'Housecall Pro help: Google Local Services Ads integration (industries incl. tree service)', url: 'https://help.housecallpro.com/en/articles/4005026-job-inbox-integration-with-google-local-service-ads', checked: '2026-11-23' },
    { name: 'Housecall Pro help: vehicle GPS tracking (Force, $20 per vehicle a month)', url: 'https://help.housecallpro.com/en/articles/6060351-vehicle-gps-tracking-overview', checked: '2026-11-24' },
    { name: 'Workiz industries (no tree service)', url: 'https://www.workiz.com/industries/', checked: '2026-11-23' },
    { name: 'Workiz pricing plans (features by plan, team location tracking)', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-11-21' },
    { name: 'ServiceTitan industries (no tree care)', url: 'https://www.servicetitan.com/industries', checked: '2026-11-23' },
    { name: 'ArboStar pricing (plans, extra office licences and crew logins)', url: 'https://www.arbostar.com/pricing', checked: '2026-12-30' },
    { name: 'ArboStar arborist software (live crew map, routes, offline app, CRM)', url: 'https://arbostar.com/arborist-software', checked: '2026-12-30' },
    { name: 'SingleOps pricing (Granum; plans, user prices, features by plan)', url: 'https://granum.com/singleops/pricing/', checked: '2026-12-30' },
    { name: 'Granum tree care and PHC', url: 'https://granum.com/who-we-serve/tree-care-phc/', checked: '2026-12-30' },
    { name: 'ArborNote pricing (plans, users, crew app, features by plan)', url: 'https://www.arbornote.com/pricing', checked: '2026-12-30' },
    { name: 'ArborNote product (Job Requirements, crew time tracking, LiDAR)', url: 'https://www.arbornote.com/product/', checked: '2026-12-30' },
  ],
}
