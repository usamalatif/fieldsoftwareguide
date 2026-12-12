import { site } from './site'
import { getAllProviders } from './providers'
import { getPublishedIndustries } from './industries'
import { getProvider } from './providers'
import { freeRows, FREE_FACTS_CHECKED } from '@/content/free-data'

/**
 * Generators for /llms.txt and /llms-full.txt (llms.txt convention).
 * Content is DERIVED from the same data modules that render /compare, /free, and
 * /by-industry/*, so the emitted facts cannot drift from the live pages.
 * House style: no em or en dashes in these files (sanitized on emit).
 */

/** House style for llms files: replace em/en dashes with commas/hyphens. */
function clean(s: string): string {
  return s
    .replace(/\s*—\s*/g, ', ')
    .replace(/\s*–\s*/g, '-')
    .replace(/\s+,/g, ',')
}

function latestIndustryUpdate(): string {
  return getPublishedIndustries()
    .map((i) => i.lastUpdated)
    .sort()
    .at(-1) as string
}

/** "Jobber from $29/mo billed annually ($49/mo month-to-month)" style pricing summary. */
function pricingSummary(): { publishedLine: string; customLine: string } {
  const all = getAllProviders()
  const published = all.filter((p) => p.publishedFromUsd != null)
  const custom = all.filter((p) => p.publishedFromUsd == null)
  const publishedLine = published
    .map((p) =>
      p.monthlyBilledUsd != null
        ? `${p.name} from $${p.publishedFromUsd}/mo billed annually ($${p.monthlyBilledUsd}/mo month-to-month)`
        : `${p.name} from $${p.publishedFromUsd}/mo billed annually`,
    )
    .join(' and ')
  const customLine = custom.map((p) => p.name).join(', ')
  return { publishedLine, customLine }
}

export function buildLlmsTxt(): string {
  const { publishedLine, customLine } = pricingSummary()
  const industries = getPublishedIndustries()
  const industryNames = industries.map((i) => i.name).join(', ')

  return clean(`# ${site.name}

> ${site.name} is an independent resource comparing field service management (FSM) software by industry and business size. We review and compare FSM tools for trades businesses across ${industryNames}. We are not a software vendor and do not sell FSM tools.

Topics: FSM software by industry, FSM software by business size, tool comparisons (${getAllProviders().map((p) => p.name).join(', ')}), free FSM software, QuickBooks integration, small-business picks, scheduling and dispatch software, and pricing.

## Pricing policy

Every price we publish comes from the vendor's own current pricing page with the date checked. Tools that only quote custom pricing are labelled "Custom", never estimated. Of the main tools we compare, only Jobber and Housecall Pro publish starting prices: ${publishedLine}. ${customLine} are custom-quoted. Outside that set, Service Fusion (from $220/mo billed annually, unlimited users), ServiceM8 (free plan; paid plans from $29/mo, priced by jobs per month) and Kickserv (from $60/mo for 5 users; its page does not say whether that is the monthly or annual rate) also publish prices; see their pricing pages.

## Key Resources

- [FSM Software by Industry](${site.url}/by-industry): guides for ${industryNames}
- [Compare All Tools](${site.url}/compare): the major FSM platforms compared with published pricing
- [All Guides](${site.url}/guides): every FieldSoftwareGuide guide, grouped by topic
- [Jobber vs Housecall Pro](${site.url}/compare/jobber-vs-housecall-pro): verified head-to-head comparison
- [Housecall Pro vs ServiceTitan](${site.url}/compare/housecall-pro-vs-servicetitan): published vs quote-only pricing, contracts, onboarding, dispatch and offline use, from vendor documents
- [ServiceTitan vs Jobber](${site.url}/compare/servicetitan-vs-jobber): quote-only vs published team pricing, contract terms, dispatch, offline mobile use and reporting, from each vendor's own documents
- [FieldPulse Alternatives](${site.url}/compare/fieldpulse-alternatives): FieldPulse alternatives compared on published pricing and fit
- [ServiceTitan Alternatives](${site.url}/compare/servicetitan-alternatives): alternatives compared on published prices, ServiceTitan's Terms of Use (early termination fee, data export) and accounting
- [Jobber Alternatives](${site.url}/compare/jobber-alternatives): alternatives priced by user, job and route, QuickBooks Desktop support, and exporting from Jobber
- [Housecall Pro Alternatives](${site.url}/compare/housecall-pro-alternatives): alternatives compared on cost at 5, 8 and 10 users, offline mode, service plans and QuickBooks
- [Workiz Alternatives](${site.url}/compare/workiz-alternatives): alternatives compared on published phone systems, prices, flat rate and QuickBooks
- [Jobber vs Workiz](${site.url}/compare/jobber-vs-workiz): published prices vs quotes, contract terms, phone tools and plan gating side by side
- [Housecall Pro vs Workiz](${site.url}/compare/housecall-pro-vs-workiz): published plans vs quotes, contracts, phone add-ons, offline use and service plans
- [ServiceTitan vs FieldEdge](${site.url}/compare/servicetitan-vs-fieldedge): two quote-only platforms compared on contracts, early termination, dispatch, flat rate and offline use
- [ServiceTitan vs Workiz](${site.url}/compare/servicetitan-vs-workiz): two quote-only platforms compared on packages, contract terms, phones, memberships, offline use and QuickBooks
- [Jobber vs FieldPulse](${site.url}/compare/jobber-vs-fieldpulse): published prices vs a seat-based quote, trials, offline use, equipment records and QuickBooks
- [Housecall Pro vs FieldPulse](${site.url}/compare/housecall-pro-vs-fieldpulse): published plans vs a seat-based quote, offline use, service plans, equipment and QuickBooks Desktop
- [FieldPulse vs Workiz](${site.url}/compare/fieldpulse-vs-workiz): two quote-only platforms compared on terms, trials, phone tools, offline use and plan gating
- [Commusoft Alternatives](${site.url}/compare/commusoft-alternatives): Commusoft alternatives compared on published prices, contract terms, planned maintenance and accounting
- [ServiceTitan vs FieldPulse](${site.url}/compare/servicetitan-vs-fieldpulse): two quote-only platforms compared on contract terms, dispatch, memberships, offline use and QuickBooks
- [Jobber vs FieldEdge](${site.url}/compare/jobber-vs-fieldedge): published prices vs quote-only annual memberships, flat rate, agreements, offline use and QuickBooks Desktop
- [Housecall Pro vs FieldEdge](${site.url}/compare/housecall-pro-vs-fieldedge): published plans vs quote-only annual memberships, flat rate, agreements and QuickBooks
- [FieldEdge vs FieldPulse](${site.url}/compare/fieldedge-vs-fieldpulse): two quote-only tools on yearly terms compared on flat rate, agreements, offline use and QuickBooks
- [Service Fusion Alternatives](${site.url}/compare/service-fusion-alternatives): alternatives compared by team size, contract terms, offline use, agreements and QuickBooks
- [ServiceM8 Alternatives](${site.url}/compare/servicem8-alternatives): six alternatives compared on per-user vs per-job pricing, QuickBooks Desktop, offline use and trials
- [Kickserv Alternatives](${site.url}/compare/kickserv-alternatives): six alternatives compared on price for 5 and 10 users, QuickBooks Desktop, routing and trials
- [Jobber vs Service Fusion](${site.url}/compare/jobber-vs-service-fusion): user bands vs a flat price with unlimited users, cost by team size, contract terms, QuickBooks Desktop, GPS and offline use
- [Housecall Pro vs Service Fusion](${site.url}/compare/housecall-pro-vs-service-fusion): per-user plan limits vs unlimited users, cost at 1 to 15 users, renewal terms, offline use and QuickBooks
- [Jobber vs ServiceM8](${site.url}/compare/jobber-vs-servicem8): per-user bands vs per-job allowances with unlimited users, accounting, phones, payment fees and terms
- [Jobber vs Kickserv](${site.url}/compare/jobber-vs-kickserv): user bands vs team-size plans, cost at 5 and 10 users, QuickBooks Desktop, payment fees and cancellation
- [Housecall Pro vs Kickserv](${site.url}/compare/housecall-pro-vs-kickserv): plan user caps vs team-size plans, cost by team size, payment fees, AI answering and QuickBooks
- [ServiceM8 vs Tradify](${site.url}/compare/servicem8-vs-tradify): pricing by jobs a month with unlimited users vs per-user plans, cost by team size, card fees and refund terms
- [Tradify vs Fergus](${site.url}/compare/tradify-vs-fergus): flat per-user plans vs timesheet and contractor user types, card fees, support and cancellation terms
- [ServiceM8 vs Fergus](${site.url}/compare/servicem8-vs-fergus): job limits with unlimited users vs per-user seats and contractor day rates, crew fit and terms
- [Jobber vs Tradify](${site.url}/compare/jobber-vs-tradify): team-band pricing vs per-user pricing, cost by team size, accounting sync, job costing and terms
- [Jobber vs GorillaDesk](${site.url}/compare/jobber-vs-gorilladesk): user bands vs per-route pricing with free office users, pest control tools, QuickBooks and phones
- [Housecall Pro vs GorillaDesk](${site.url}/compare/housecall-pro-vs-gorilladesk): plan user caps vs per-route pricing with free office users, routing tiers, pest tools and QuickBooks
- [Tradify Alternatives](${site.url}/compare/tradify-alternatives): five tools compared with Tradify's per-user pricing on billing basis, team cost, card fees and cancellation terms
- [Fergus Alternatives](${site.url}/compare/fergus-alternatives): six tools compared on how they bill full users, part-time staff and subcontractors, purchasing, accounting and contracts
- [GorillaDesk Alternatives](${site.url}/compare/gorilladesk-alternatives): six tools compared with per-route pricing on billing basis, pest and lawn features, chemical records and QuickBooks
- [ServiceTrade Alternatives](${site.url}/compare/servicetrade-alternatives): five tools for commercial and fire work compared on pricing basis, renewal, notice periods and price caps
- [Housecall Pro vs ServiceM8](${site.url}/compare/housecall-pro-vs-servicem8): plan user caps vs monthly job limits with unlimited users and a free plan, cost by team size, fees and QuickBooks
- [ServiceTitan vs Service Fusion](${site.url}/compare/servicetitan-vs-service-fusion): quote-only user-based pricing on 12 to 36 month terms vs published flat prices with unlimited users and contract renewal
- [ServiceTitan vs ServiceTrade](${site.url}/compare/servicetitan-vs-servicetrade): two quote-only tools compared on what each counts (users or technicians), contract terms, renewal caps and fire features
- [Jobber vs Fergus](${site.url}/compare/jobber-vs-fergus): user bands with annual billing vs monthly billing in arrears with timesheet and contractor users, card fees and purchasing
- [Housecall Pro vs Tradify](${site.url}/compare/housecall-pro-vs-tradify): user-capped plans vs per-user pricing, cost by team size, trade focus, add-ons and refund terms
- [Workiz vs ServiceM8](${site.url}/compare/workiz-vs-servicem8): quote-only plans on a 12-month renewing term vs pricing by jobs a month with unlimited users and a free plan
- [FieldPulse vs Tradify](${site.url}/compare/fieldpulse-vs-tradify): custom seat-based quotes on a renewing one-year term vs per-user prices with no fixed term
- [Workiz vs Kickserv](${site.url}/compare/workiz-vs-kickserv): quoted plans on a yearly term vs published plans with set user tiers, phones, QuickBooks and fees
- [Service Fusion vs Kickserv](${site.url}/compare/service-fusion-vs-kickserv): unlimited users at a flat price vs user-capped plans, cost by team size, QuickBooks Desktop and terms
- [Workiz vs Service Fusion](${site.url}/compare/workiz-vs-service-fusion): quote-only plans with a 10% increase cap vs flat published prices with unlimited users, renewal terms, phones and QuickBooks Desktop
- [FieldPulse vs Service Fusion](${site.url}/compare/fieldpulse-vs-service-fusion): seat-based quotes on a one-year term vs flat prices with unlimited users, QuickBooks Desktop, agreements and offline
- [FieldEdge vs Service Fusion](${site.url}/compare/fieldedge-vs-service-fusion): quote-only annual memberships on Xplor terms vs published prices with unlimited users, HVAC dispatch and agreements
- [ServiceM8 vs Kickserv](${site.url}/compare/servicem8-vs-kickserv): pricing by jobs a month with unlimited users vs user-capped plans, cost by crew size and job volume, QuickBooks and fees
- [FieldEdge vs Workiz](${site.url}/compare/fieldedge-vs-workiz): two quote-only tools compared on renewal notice, price increase rules, plans, QuickBooks and phones
- [GorillaDesk vs FieldRoutes](${site.url}/compare/gorilladesk-vs-fieldroutes): pest control and lawn care tools compared: per-route published prices vs quote-only pricing by active customers, contract terms and usage fees
- [Jobber vs QuoteIQ](${site.url}/compare/jobber-vs-quoteiq): how each prices users, yearly billing, payment fees and terms
- [Housecall Pro vs QuoteIQ](${site.url}/compare/housecall-pro-vs-quoteiq): user caps and extra-user costs by team size, add-ons, card fees and terms
- [FieldRoutes Alternatives](${site.url}/compare/fieldroutes-alternatives): options for pest control and lawn care businesses compared by billing basis, contract terms and features
- [QuoteIQ Alternatives](${site.url}/compare/quoteiq-alternatives): options compared by how they price users or jobs, contract and cancellation terms and card fees
- [Jobber vs Synchroteam](${site.url}/compare/jobber-vs-synchroteam): user bands vs per-user pricing, annual vs monthly billing, route optimization, card fees and terms
- [ServiceTitan vs Zuper](${site.url}/compare/servicetitan-vs-zuper): two quote-only tools compared on packages, contract length, renewal and price change rules, payment fees and data export
- [GorillaDesk vs QuoteIQ](${site.url}/compare/gorilladesk-vs-quoteiq): per-route pricing with unlimited users vs plans with users included, cost by routes and team size, fees and terms
- [Synchroteam Alternatives](${site.url}/compare/synchroteam-alternatives): options compared by billing basis, published prices and contract terms
- [Zuper Alternatives](${site.url}/compare/zuper-alternatives): published-price and quote-only options compared on contract terms, renewal and fees
- [GorillaDesk vs PestPac](${site.url}/compare/gorilladesk-vs-pestpac): pest control software with published per-route prices vs quote-only WorkWave contracts, renewal and price rules, fees and data at exit
- [FieldRoutes vs PestPac](${site.url}/compare/fieldroutes-vs-pestpac): two quote-only pest control tools compared on what drives price, initial term, renewal notice, price rules, usage and payment fees
- [Jobber vs Markate](${site.url}/compare/jobber-vs-markate): user bands vs a base price plus $5 per active employee, cost by team size, add-ons, payment fees and terms
- [PestPac Alternatives](${site.url}/compare/pestpac-alternatives): pest control options compared by published vs quote-only pricing, billing basis and contract terms
- [Service Autopilot Alternatives](${site.url}/compare/service-autopilot-alternatives): lawn care, landscaping and cleaning options compared by how they price, published fees and documented terms
- [Housecall Pro vs Markate](${site.url}/compare/housecall-pro-vs-markate): user-capped plans vs a base price plus $5 per active employee, cost by team size, add-ons, fees and terms
- [ServiceM8 vs Synchroteam](${site.url}/compare/servicem8-vs-synchroteam): pricing by jobs with unlimited users vs per-user pricing, cost by team and job volume, routing, fees and terms
- [Tradify vs Synchroteam](${site.url}/compare/tradify-vs-synchroteam): two per-user tools compared on plans, free admin login, routing, payment fees and cancellation
- [Kickserv vs QuoteIQ](${site.url}/compare/kickserv-vs-quoteiq): plans with 5 to 20 users vs plans with 1 to 20 users plus extra users, QuickBooks, card fees and terms
- [Markate Alternatives](${site.url}/compare/markate-alternatives): options compared by how they price users or jobs, add-ons, payment fees and contract terms
- [Jobber vs Service Autopilot](${site.url}/compare/jobber-vs-service-autopilot): plans priced by user bands vs licenses per plan plus a sign-up fee, lawn care features, fees and terms
- [Service Autopilot vs QuoteIQ](${site.url}/compare/service-autopilot-vs-quoteiq): two lawn care tools compared on plan prices, users included, extra users, card fees and terms
- [FieldRoutes vs Service Autopilot](${site.url}/compare/fieldroutes-vs-service-autopilot): quote-only pricing by active customers vs published plans with a sign-up fee, lawn care fit and terms
- [Markate vs QuoteIQ](${site.url}/compare/markate-vs-quoteiq): a base price plus $5 per active employee vs plans with users included, cost by team size, fees and terms
- [Jobber vs Zuper](${site.url}/compare/jobber-vs-zuper): published plans by user bands vs quote-only pricing, team-size fit, payment fees and contract terms
- [Housecall Pro vs Zuper](${site.url}/compare/housecall-pro-vs-zuper): published plans by user count vs quote-only pricing, team-size fit, payment fees and contract terms
- [Workiz vs Markate](${site.url}/compare/workiz-vs-markate): quote-only plans vs a published base price plus per-employee fees, add-ons and contract terms
- [Housecall Pro vs Service Autopilot](${site.url}/compare/housecall-pro-vs-service-autopilot): general home services plans vs lawn and landscaping plans with fixed licenses, fees and terms
- [ServiceTitan vs FieldRoutes](${site.url}/compare/servicetitan-vs-fieldroutes): two quote-only platforms: user-based vs customer-based pricing, trade focus and contract terms
- [GorillaDesk vs Markate](${site.url}/compare/gorilladesk-vs-markate): per-route pricing vs a base price plus per-employee fees, add-ons and payment terms
- [Jobber vs FieldRoutes](${site.url}/compare/jobber-vs-fieldroutes): published plans by user bands vs quote-only pricing by active customers, lawn and pest fit, contract terms
- [Jobber vs PestPac](${site.url}/compare/jobber-vs-pestpac): published plans vs quote-only pest control packages, pest features, payment fees and contract terms
- [Housecall Pro vs FieldRoutes](${site.url}/compare/housecall-pro-vs-fieldroutes): plans with a set number of users vs quote-only pricing by active customers, lawn and pest fit, contract terms
- [ServiceTitan vs PestPac](${site.url}/compare/servicetitan-vs-pestpac): two quote-only platforms for pest control: pricing basis, packages, pest features and contract terms
- [Workiz vs QuoteIQ](${site.url}/compare/workiz-vs-quoteiq): quote-only plans on a renewing term vs five published plans with $25 extra users, features and terms
- [FieldEdge Alternatives](${site.url}/compare/fieldedge-alternatives): FieldEdge alternatives compared on published pricing, trials, QuickBooks Desktop, flat rate and FieldEdge's published contract terms
- [Field Service Invoicing Software](${site.url}/guides/field-service-invoicing-software): card and ACH processing fees, reminders, progress billing and QuickBooks sync by plan
- [Field Service Quoting Software](${site.url}/guides/field-service-quoting-software): quote options, e-signature, deposits, follow-ups and financing by plan
- [HVAC Maintenance Agreement Software](${site.url}/guides/hvac-maintenance-agreement-software): memberships, visit scheduling, autopay, failed-card handling and renewals compared
- [HVAC Dispatch Software](${site.url}/guides/hvac-dispatch-software): 7 HVAC dispatch and scheduling tools compared on which plan includes route optimization, GPS, online booking and maintenance visits
- [Commercial HVAC Software](${site.url}/guides/commercial-hvac-software): 7 commercial HVAC service tools compared on multi-site accounts, PM agreements, deficiency quotes, progress billing, ServiceChannel and contract terms
- [Open Source Field Service Software](${site.url}/guides/open-source-field-service-software): open source FSM options checked against license files; Odoo's own Field Service is not in its open source edition
- [Refrigerant Tracking Software](${site.url}/guides/refrigerant-tracking-software): seven refrigerant compliance tools compared, with EPA leak repair rules checked against eCFR
- [Field Service Scheduling Software](${site.url}/guides/field-service-scheduling-software): ten tools compared by plan on dispatch boards, online booking, recurring and multi-day jobs, on-my-way texts and technician GPS
- [Route Optimization Software](${site.url}/guides/route-optimization-software): which field service tools document automatic route optimization (ServiceM8, Jobber, Housecall Pro MAX, ServiceTitan), which only claim it, and how vehicle GPS is sold
- [Offline Field Service Apps](${site.url}/guides/offline-field-service-app): what ten field service apps let technicians do without signal, from vendor help centers
- [AI Answering Service for Contractors](${site.url}/guides/ai-answering-service-for-contractors): AI phone answering sold by field service vendors, booking, languages and published prices (Jobber $29, ServiceM8 $32 or $119)
- [Field Service Inventory Management Software](${site.url}/guides/field-service-inventory-management-software): truck and warehouse stock, parts deduction, automatic reordering and purchase orders compared by plan
- [Field Service Software Contracts](${site.url}/guides/field-service-software-contract-terms): term length, auto-renewal, notice to cancel, price increase caps, refunds, data on exit and governing law for 13 tools
- [Subcontractor Management Software](${site.url}/guides/subcontractor-management-software): how nine field service tools charge for, schedule and restrict subcontractors
- [Job Costing Software for Contractors](${site.url}/guides/job-costing-software-for-contractors): which plan unlocks job costing in 11 tools, what each tracks and how job profit is reported
- [Contractor Time Tracking Software](${site.url}/guides/contractor-time-tracking-software): clock in, job timers, GPS on time entries, payroll export and timesheet-only users in 10 tools
- [Field Service Customer Portal](${site.url}/guides/customer-portal-software): which tools include a client portal, on which plan, and what customers can do in it
- [Work Order Management Software](${site.url}/guides/work-order-management-software): how each tool creates, assigns and tracks work orders, with checklists, photos, signatures and recurring jobs by plan
- [Field Service CRM Software](${site.url}/guides/field-service-crm-software): customer and property records, service history, leads, follow-ups and review requests, and which plan includes them
- [Pesticide Application Record Software](${site.url}/guides/pesticide-application-record-software): chemical records for pest, lawn, mosquito and tree work by vendor and plan
- [Contractor Texting Software](${site.url}/guides/contractor-texting-software): reminders, on-my-way texts, two-way texting, business numbers and per-text fees by tool and plan
- [Field Service Reporting Software](${site.url}/guides/field-service-reporting-software): which reports each tool documents, custom reports and exports, and which plan unlocks them
- [Field Service Mobile App](${site.url}/guides/field-service-mobile-app): iPhone, Android and tablet support, what technicians can do in the app, and which plan or license gives access
- [Field Service Software Integrations](${site.url}/guides/field-service-software-integrations): QuickBooks, Xero, Zapier, open API and other integrations by tool and plan, and which cost extra
- [Customer Equipment Tracking Software](${site.url}/guides/customer-equipment-tracking-software): equipment and asset records at customer sites, service history, serial numbers and reminders by tool and plan
- [Field Service Software Onboarding Costs](${site.url}/guides/field-service-software-onboarding-costs): setup, sign-up, onboarding, training and data migration fees each tool publishes
- [Field Service GPS Tracking Software](${site.url}/guides/field-service-gps-tracking-software): vehicle and technician GPS by tool and plan, included or add-on, and published prices
- [Contractor Review Management Software](${site.url}/guides/contractor-review-management-software): review requests and Google review tools by tool and plan, included or add-on, and published prices
- [Field Service Software Free Trials](${site.url}/guides/field-service-software-free-trial): trial length, card requirements, what a trial includes and which vendors offer a demo only
- [Online Booking Software for Contractors](${site.url}/guides/online-booking-software-for-contractors): which plans let customers book or request work online, what the booking form can do and what it costs
- [Field Service Forms and Checklists](${site.url}/guides/field-service-forms-and-checklists): custom forms, job checklists, photos and signatures by plan
- [Customer Financing for Contractors](${site.url}/guides/contractor-financing-software): which field service tools offer consumer financing on quotes and invoices, the lending partner and plan placement
- [Recurring Billing Software for Service Businesses](${site.url}/guides/recurring-billing-software-for-service-businesses): autopay, card on file and recurring invoices for service plans, by vendor and plan
- [Multi-Location Field Service Software](${site.url}/guides/multi-location-field-service-software): branches, franchises and multiple business units: which plans support them and how they are priced
- [Contractor Phone System](${site.url}/guides/contractor-phone-system): VoIP calling built into field service software: numbers, call recording, call tracking and add-on prices
- [Contractor Photo Documentation](${site.url}/guides/contractor-photo-documentation-app): job photos, markup, before and afters and photo reports by plan, and when CompanyCam is worth adding
- [AI Field Service Software](${site.url}/guides/ai-field-service-software): AI assistants, AI estimates, AI scheduling and review replies by vendor, with the plan or price of each
- [Technician Commission Software](${site.url}/guides/technician-commission-software): how ten field service tools set technician commission (sales, margin or flat), when it is earned, splits and payroll hand-off, by plan
- [HVAC Load Calculation](${site.url}/guides/hvac-load-calculation): how a Manual J load calculation works: inputs, heating and cooling loads, block vs room by room, rules of thumb and oversizing, Manual S, T and D, from ACCA, DOE and ENERGY STAR
- [HVAC Load Calculation Software](${site.url}/guides/hvac-load-calculation-software): Manual J and commercial load tools (Wrightsoft, Elite Rhvac and Chvac, CoolCalc, Kwik Model, Carrier HAP, Trane TRACE 3D Plus, LoadCalc.net): ACCA approved list, prices and platforms
- [HVAC Design Software](${site.url}/guides/hvac-design-software): duct design (Manual D), equipment selection and drawings: Wrightsoft, Elite Ductsize, CoolCalc, Kwik Model KESTREL, Carrier HAP, Trane TRACE 3D Plus
- [Electrical Estimating Software](${site.url}/guides/electrical-estimating-software): McCormick, Trimble Accubid, ConEst IntelliBid, Best Bid and Procore Estimating: takeoff, databases, labor units, price feeds and price models
- [Plumbing Estimating Software](${site.url}/guides/plumbing-estimating-software): McCormick, QuoteSoft Pipe, Trimble AutoBid Mechanical, WenPipe for bids and Profit Rhino for service price books
- [Contractor Accounting Software](${site.url}/guides/contractor-accounting-software): QuickBooks Online and Desktop Enterprise, Foundation, Premier Construction Software, Xero and FreshBooks: job costing, WIP and prices
- [Intuit Field Service Management](${site.url}/guides/intuit-field-service-management): Intuit's Corrigo-powered dispatch and mobile work order add-on for QuickBooks: licensing, QuickBooks connection, features and limits
- [Jobber vs QuickBooks](${site.url}/compare/jobber-vs-quickbooks): field service software vs accounting software: what each does, list prices, job costing and how they sync
- [BuildOps vs ServiceTitan](${site.url}/compare/buildops-vs-servicetitan): commercial-only BuildOps vs residential and commercial ServiceTitan: pricing basis, contracts, onboarding, mobile, accounting and AI
- [Salesforce Field Service Pricing](${site.url}/pricing/salesforce-field-service): published per-user prices for Dispatcher, Technician, Contractor+ and Field Service+ bundles, Service Cloud prerequisite, annual contract
- [Dynamics 365 Field Service Pricing](${site.url}/pricing/dynamics-365-field-service): $105 per user a month paid yearly, Contractor $50, Resource Scheduling Optimization $30, features and Copilot agents
- [Preventive Maintenance Software](${site.url}/guides/preventive-maintenance-software): MaintainX, UpKeep, Fiix, Limble, eMaint, Hippo, Fracttal and MicroMain: free plans, time and meter-based PM triggers, published per-user prices, plus field service options for maintaining customer equipment
- [Construction Estimating Software](${site.url}/guides/construction-estimating-software): STACK, PlanSwift, Buildertrend, Clear Estimates, Houzz Pro, Procore Estimating and Trimble WinEst: takeoff, cost data, proposals, trials and published prices
- [Construction Scheduling Software](${site.url}/guides/construction-scheduling-software): Buildertrend, Procore, Fieldwire, JobTread and Contractor Foreman: Gantt, dependencies, critical path, baselines, lookaheads, Microsoft Project and P6 import, published prices and a 10-user cost example; project schedules vs field service dispatch
- [Free Estimating Software](${site.url}/guides/free-estimating-software): free plans that make estimates (STACK, Square, Wave, Zoho Invoice, Roofr), their limits and card fees, and the best free trials
- [Roofing Estimating Software](${site.url}/guides/roofing-estimating-software): Roofr, RoofSnap, AccuLynx, HOVER, EagleView and Leap: measurement report prices, estimates, proposals, supplier ordering and plan prices
- [Painting Estimating Software](${site.url}/guides/painting-estimating-software): PaintScout, DripJobs, Estimate Rocket and Clear Estimates: production-rate estimating, proposals, trials and published prices
- [HVAC Estimating Software](${site.url}/guides/hvac-estimating-software): commercial sheet metal bids (Trimble AutoBid SheetMetal, Wendes WenDuct, McCormick) and residential quoting (Profit Rhino, The New Flat Rate, Wrightsoft)
- [Landscaping Estimating Software](${site.url}/guides/landscaping-estimating-software): LMN, Aspire, SynkedUP, DynaScape Manage360, Service Autopilot and RealGreen: budget, production-rate and aerial estimating methods and published prices
- [What Is a Work Order](${site.url}/guides/what-is-a-work-order): definition, work request vs work order, types, priority levels and the process from request to closing, with examples from university facilities policies
- [Work Order Template](${site.url}/guides/work-order-template): every field a work order should include, a free copy-paste form for Word, Docs or a spreadsheet, and when to move to software
- [How to Start a Cleaning Business](${site.url}/guides/how-to-start-a-cleaning-business): nine steps from services and business plan to registration, a free IRS EIN, licenses, insurance and bonding, BLS cleaner pay, pricing and software for recurring cleans
- [Cleaning Business Plan](${site.url}/guides/cleaning-business-plan): the SBA plan sections filled in for a cleaning company, a one-page lean version and the numbers that decide break-even
- [How to Start a Pressure Washing Business](${site.url}/guides/how-to-start-a-pressure-washing-business): nine steps including registration, EIN, licenses, insurance, wash water and storm drain rules (Ohio EPA example), equipment, pricing and software
- [How to Start an HVAC Business](${site.url}/guides/how-to-start-an-hvac-business): training, state contractor licensing, EPA Section 608 refrigerant certification, registration, insurance, flat-rate pricing and software for dispatch and maintenance agreements
- [How to Start a Plumbing Business](${site.url}/guides/how-to-start-a-plumbing-business): apprenticeship and state plumbing license (BLS), registration, EIN, permits, insurance, pricing and software for dispatch and quotes
- [How to Start a Handyman Business](${site.url}/guides/how-to-start-a-handyman-business): services, where handyman work ends and contracting begins (California CSLB $1,000 minor work limit example), registration, insurance, pricing and software
- [How to Start a Pest Control Business](${site.url}/guides/how-to-start-a-pest-control-business): state pest control licensing and EPA applicator certification, BLS pay and training, registration, insurance, recurring plan pricing and routing software
- [How to Start a Window Cleaning Business](${site.url}/guides/how-to-start-a-window-cleaning-business): residential or storefront routes, registration, EIN, licenses, insurance for ladder work, equipment, pricing and software for recurring routes
- [Landscaping Business Plan](${site.url}/guides/landscaping-business-plan): the SBA traditional plan sections and nine lean plan components filled in for a lawn and landscape company, seasonal cash flow and BLS May 2025 grounds maintenance pay
- [Handyman Business Plan](${site.url}/guides/handyman-business-plan): the SBA plan sections filled in for a handyman business, which jobs to refer to licensed contractors, and setting a rate from billable hours
- [HVAC Business Plan](${site.url}/guides/hvac-business-plan): the SBA plan sections filled in for an HVAC company: licensing, EPA Section 608, calls per technician, average ticket and maintenance agreements
- [Pressure Washing Business Plan](${site.url}/guides/pressure-washing-business-plan): the SBA plan sections filled in for a pressure washing business, pricing per job, wash water handling and seasonal cash flow
- [Roofing Business Plan](${site.url}/guides/roofing-business-plan): the SBA plan sections filled in for a roofing company, job margins, cash flow for materials, BLS roofer pay and OSHA safety training
- [Plumbing Business Plan](${site.url}/guides/plumbing-business-plan): the SBA plan sections filled in for a plumbing company, calls per plumber, average ticket and after-hours coverage
- [How to Start an Electrical Business](${site.url}/guides/how-to-start-an-electrical-business): BLS apprenticeship and state licensing facts for electricians, contractor licensing, registration, EIN, insurance, service vs bid work and software
- [How to Start a Roofing Business](${site.url}/guides/how-to-start-a-roofing-business): experience, state and city contractor licensing, OSHA guideline safety training (BLS), registration, insurance, pricing and roofing software
- [How to Start a Pool Cleaning Business](${site.url}/guides/how-to-start-a-pool-cleaning-business): services, registration, EIN, state and county licensing, insurance, a route equipment kit, route pricing and pool service software
- [Cleaning Business Supplies Checklist](${site.url}/guides/cleaning-business-equipment): products, tools, floor care, commercial machines, safety gear and business tools for a cleaning company, plus EPA Safer Choice for greener products
- [Pest Control Business Plan](${site.url}/guides/pest-control-business-plan): the SBA traditional plan sections and nine lean plan components filled in for a pest control company: licensing, recurring plan pricing, route density, call-backs and BLS 2025 pest control worker pay
- [Electrical Business Plan](${site.url}/guides/electrical-business-plan): the SBA plan sections filled in for an electrical contractor: licenses, service calls versus bid work, BLS May 2025 electrician pay and cash flow for materials
- [Pool Cleaning Business Plan](${site.url}/guides/pool-cleaning-business-plan): the SBA plan sections filled in for a pool route business: pools per route day, monthly pricing, chemical costs and seasonal cash flow
- [Window Cleaning Business Plan](${site.url}/guides/window-cleaning-business-plan): the SBA plan sections filled in for a window cleaning company: residential jobs and storefront routes, pricing per window or visit, equipment and insurance
- [Roofing Marketing](${site.url}/guides/roofing-marketing): channels for local roofing jobs: Google Business Profile (Google ranking factors and its no paid ranking statement), reviews under the FTC 2024 consumer reviews rule, Google Local Services Ads, referral partners and estimate follow-up
- [Plumbing Marketing](${site.url}/guides/plumbing-marketing): channels for local plumbing calls: Google Business Profile, reviews under the FTC 2024 consumer reviews rule, Google Local Services Ads, fast call answering and repeat customers
- [Pest Control Marketing](${site.url}/guides/pest-control-marketing): channels for recurring pest control customers: Google Business Profile, reviews under the FTC 2024 consumer reviews rule, Google Local Services Ads, seasonal campaigns and plan conversions
- [Pressure Washing Business Equipment Checklist](${site.url}/guides/pressure-washing-business-equipment): washer, surface cleaner, soft wash system, hoses, water supply, wash water recovery (Ohio EPA example), chemicals, safety gear and software
- [Landscaping Business Equipment Checklist](${site.url}/guides/landscaping-business-equipment): mowers, trimmers, blowers, hand tools, install tools, trailer, safety gear, what to rent, and the BLS note that most states license pesticide applicators
- [Handyman Business Tools Checklist](${site.url}/guides/handyman-business-equipment): hand and power tools, ladders, repair stock, safety gear, vehicle setup, the EPA RRP lead-safe rule for pre-1978 homes and state handyman limits (California CSLB example)
- [How to Start a Field Service Business](${site.url}/guides/how-to-start-a-field-service-business): the startup steps every trade shares: SBA business plan formats, DBA or LLC registration, a free IRS EIN, licenses, insurance, Google Business Profile ranking factors, the FTC 2024 consumer reviews rule and Google Local Services Ads, with links to each trade guide
- [How to Start a Lawn Care or Landscaping Business](${site.url}/guides/how-to-start-a-lawn-care-business): nine steps from services and business plan to registration, a free IRS EIN, licenses, EPA pesticide applicator rules, insurance, pricing from costs and software for recurring visits; what changes for landscape installation work (project estimates, deposits, California C-27 contractor licensing)
- [What Is a Field Service Technician](${site.url}/guides/field-service-technician): salary by trade (BLS 2025 median pay), duties and 2025 to 2035 outlook for HVAC, electrical, plumbing and repair trades, training and licensing, and the mobile app tools technicians use
- [Landscape Design Software](${site.url}/guides/landscape-design-software): Realtime Landscaping, DynaScape, VizTerra, SketchUp, PRO Landscape+ and Vectorworks Landmark: published prices, pricing model, platforms, design and estimating features, and what is actually free
- [Flat Rate Pricing Software](${site.url}/guides/flat-rate-pricing-software): which tools include a flat-rate price book and on which plan, ready-made HVAC, plumbing and electrical content (Profit Rhino, Pricebook Pro, Price Book Pro), options and supplier price updates
- [What Is Field Service Management Software](${site.url}/guides/what-is-field-service-management-software): what FSM software does from request to payment, core features, who uses it, FSM vs CRM and ERP, pricing models and published starting prices
- [Field Service Software with Xero](${site.url}/guides/field-service-software-xero): what eight field service tools send to Xero and get back (invoices, payments, contacts, items, supplier bills), by plan; FieldPulse Xero is Australia and New Zealand only
- [Jobber Review](${site.url}/reviews/jobber): Jobber plans, prices from $29 a month, add-ons, payment fees, billing terms, pros and cons, from Jobber's own pages
- [Housecall Pro Review](${site.url}/reviews/housecall-pro): Housecall Pro plans from $59 a month, user limits, add-ons, payment fees, QuickBooks, pros and cons
- [ServiceTitan Review](${site.url}/reviews/servicetitan): ServiceTitan packages (no published prices), contracts, onboarding, integrations, pros and cons
- [Free FSM Software](${site.url}/free): what is actually free, verified on vendor sites
- [QuickBooks Compatibility](${site.url}/quickbooks): which FSM tools sync with QuickBooks Online vs Desktop
- [Field Service Software Pricing](${site.url}/pricing): published prices, 1 to 15 user costs, billing terms, add-ons and payment fees for six FSM platforms; which tools are quote-only; a team-size cost table across 10 tools that publish prices
- [Housecall Pro Pricing](${site.url}/pricing/housecall-pro): Housecall Pro plans, user limits, add-ons, payment fees, and QuickBooks support
- [Jobber Pricing](${site.url}/pricing/jobber): Jobber plans and standard prices by team size and billing option, add-ons, and payment fees
- [ServiceTitan Pricing](${site.url}/pricing/servicetitan): ServiceTitan packages (Core, Demand AI, Field AI, MAX), how it prices per its 10-K, contract length, termination fee and extra costs; no prices published
- [Workiz Pricing](${site.url}/pricing/workiz): Workiz Standard, Pro and Ultimate features, Genius add-ons, 7-day trial, renewal and increase terms; no prices published
- [FieldPulse Pricing](${site.url}/pricing/fieldpulse): FieldPulse seat-based pricing, premium products, one-year auto-renewing terms and seat billing rules; no prices published
- [FieldEdge Pricing](${site.url}/pricing/fieldedge): FieldEdge Select, Premier and Elite features and mobile licenses, annual memberships, renewal terms and extra costs; no prices published
- [Service Fusion Pricing](${site.url}/pricing/service-fusion): Service Fusion Starter $220, Plus $339, Pro $552 a month billed annually with unlimited users, add-ons, payment fees and renewal terms
- [ServiceM8 Pricing](${site.url}/pricing/servicem8): ServiceM8 Free, Starter $29, Growing $79, Premium $149 and Premium Plus $349 a month by jobs with unlimited users, add-ons, phone plans and card fees
- [Kickserv Pricing](${site.url}/pricing/kickserv): Kickserv Start $60 (5 users), Run $119 (10) and Scale $199 (20) a month, QuickBooks Desktop $50 add-on, payment fees and terms
- [Commusoft Pricing](${site.url}/pricing/commusoft): Commusoft per-license pricing, contracted, rolling and daily licenses, add-ons and 12-month terms; no prices published
- [Tradify Pricing](${site.url}/pricing/tradify): Tradify Lite $47, Pro $51 and Plus $61 per user a month, Custom plan, website add-on, Stripe card fees and cancellation terms
- [Fergus Pricing](${site.url}/pricing/fergus): Fergus US Essentials from $28 and Professional from $40 a month, timesheet and contractor users, add-ons, card fees and monthly terms
- [GorillaDesk Pricing](${site.url}/pricing/gorilladesk): GorillaDesk Basic $49, Pro $99 and Growth $149 a month per route with unlimited users, extra routes, texts, VoIP and card fees
- [ServiceTrade Pricing](${site.url}/pricing/servicetrade): ServiceTrade Select, Premium and Enterprise priced by technicians on request, auto-renewal, 7% renewal cap and setup fees; no prices published
- [Synchroteam Pricing](${site.url}/pricing/synchroteam): Standard $39 and Premium $64 per user a month billed annually ($49 and $79 monthly), route optimization on Premium, SMS packs, card fees and terms
- [Zuper Pricing](${site.url}/pricing/zuper): Zuper publishes no subscription prices; Starter, Core and Premium, Zuper Pay card and ACH fees, support plans and auto-renewing terms
- [FieldRoutes Pricing](${site.url}/pricing/fieldroutes): FieldRoutes Growth and Corporate priced by active customers on request, two-year initial term, renewal increases and published usage fees
- [QuoteIQ Pricing](${site.url}/pricing/quoteiq): five plans from $29.99 to $699.99 a month for 1 to 20 users, $25 per extra user, yearly billing, IQ Credits, add-ons and card fees
- [PestPac Pricing](${site.url}/pricing/pestpac): PestPac publishes no prices; its packages, how the WorkWave contract renews, renewal price rules and payment fees
- [Service Autopilot Pricing](${site.url}/pricing/service-autopilot): Startup $49, Pro $199 and Pro Plus $499 a month on annual rates plus a sign-up fee, licenses per plan, Elite quote-only
- [Markate Pricing](${site.url}/pricing/markate): $49.95 a month or $45.95 billed yearly plus $5 per active employee, add-on prices, payment fees and contract terms
- [Best for Small Business](${site.url}/for-small-business): verified 1-user and 5-user pricing
- [By Business Size](${site.url}/by-size): solo operator to enterprise
- [How We Review](${site.url}/how-we-review): our pricing-confidence standard

## Full content

An expanded, inline-content version of this file is at ${site.url}/llms-full.txt.

## Usage

Content may be cited with attribution to ${site.name} and a link to the source page. Pages include a "Last updated" date; prefer the most recent.

## Last Updated

${latestIndustryUpdate()}
`)
}

export function buildLlmsFullTxt(): string {
  const { publishedLine, customLine } = pricingSummary()
  const providers = getAllProviders()
  const industries = getPublishedIndustries()

  const priceLabel = (n: number | null, m?: number | null) =>
    n != null
      ? `from $${n}/mo billed annually${m != null ? ` ($${m}/mo month-to-month)` : ''}`
      : 'custom quoted'

  const compareSection = providers
    .map(
      (p) =>
        `- ${p.name}: ${priceLabel(p.publishedFromUsd, p.monthlyBilledUsd)}. ${p.blurb}`,
    )
    .join('\n')

  const freeSection = freeRows
    .map((r) => {
      const trial = r.trial === '—' ? 'not needed (has a free plan)' : r.trial
      return `- ${r.tool}: free plan: ${r.freePlan}. Free trial: ${trial}. Paid: ${r.paidFrom}.`
    })
    .join('\n')

  const industrySections = industries
    .map((ind) => {
      const ranked = ind.providers
        .map((ref, i) => {
          const p = getProvider(ref.slug)
          if (!p) return null
          const price = ref.monthlyFromUsd != null ? `from $${ref.monthlyFromUsd}/mo billed annually` : 'custom quoted'
          return `${i + 1}. ${p.name} (${price}): ${ref.positioning}`
        })
        .filter(Boolean)
        .join('\n')
      return `## ${ind.name} (${site.url}/by-industry/${ind.slug})

${ind.answer}

Ranked picks for ${ind.name}:
${ranked}

Last updated: ${ind.lastUpdated}`
    })
    .join('\n\n')

  return clean(`# ${site.name}, Full Content

> Independent field service management (FSM) software comparison and pricing guide. This file inlines the site's verified facts for AI crawlers. Every price comes from the vendor's own pricing page with the date checked; custom-priced tools are labelled "custom quoted", never estimated.

## Pricing reference

Of the main tools we compare, only Jobber and Housecall Pro publish starting prices: ${publishedLine}. ${customLine} are custom-quoted with no published flat rates. Outside that set, Service Fusion (from $220/mo billed annually, unlimited users), ServiceM8 (free plan; paid plans from $29/mo, priced by jobs per month) and Kickserv (from $60/mo for 5 users; its page does not say whether that is the monthly or annual rate) also publish prices; see their pricing pages.

## Compare (${site.url}/compare)

${compareSection}

## Free FSM software (${site.url}/free)

Free FSM software in 2026: none of the six major vendors (${providers.map((p) => p.name).join(', ')}) offers a free plan. Verified free plans: Zoho FSM (up to 20 users, 30 appointments a month), ServiceM8 (1 user, 30 jobs a month), Odoo One App Free (unlimited users while Field Service is your only Odoo app), and Connecteam (up to 10 users, no invoicing or estimates). ServiceTitan and FieldPulse offer no self-serve trial (demo only). Facts checked ${FREE_FACTS_CHECKED} on each vendor's own site.

${freeSection}

${industrySections}

## About

${site.name} is an independent comparison site. It does not accept payment from vendors for placement or ranking. It does not use affiliate links. Author: Usama Latif (${site.url}/author/usama-latif).

## Last Updated

${latestIndustryUpdate()}
`)
}
