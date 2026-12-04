import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/contractor-accounting-software: targets "contractor accounting software" and "general
 * contractor accounting software" (DataForSEO US 480/mo, KD 25 to 28, CPC about $143); keyword
 * research 2026-12-05.
 *
 * Scope: accounting software for contractors (job costing, WIP, project billing). Which field service
 * tools sync with QuickBooks stays on /quickbooks. Sources: each vendor's own site, read 2026-12-05,
 * at list prices (Xero and FreshBooks showed promotions, which are not used). Sage 100 Contractor and
 * Sage Intacct Construction are not included because sage.com returned 403. Nothing tested hands-on.
 */

const PATH = '/guides/contractor-accounting-software'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = {
  path: PATH,
  title: 'Contractor Accounting Software (2026): 6 Options and Prices',
  description:
    'Compare contractor accounting software from vendor sites: QuickBooks Online and Enterprise, Foundation, Premier, Xero and FreshBooks, with job costing and WIP.',
  crumbs: [
    { name: 'Home', href: '/' },
    { name: 'Guides', href: '/guides' },
    { name: 'Contractor accounting software', href: PATH },
  ],
  h1Lead: 'Contractor accounting software',
  h1Tail: '6 options compared for job costing and WIP',
  heroLine:
    'Job costing, work-in-progress reports, project billing and price models for contractors, from each vendor’s own site, checked December 5, 2026.',
  answer:
    'Most small contractors start with QuickBooks Online: Plus ($140 a month) and Advanced ($340) add project profitability and job cost reports. QuickBooks Desktop Enterprise has a Contractor edition with job cost tracking and includes one Intuit Field Service Management user. Construction-specific systems such as Foundation and Premier Construction Software add work-in-progress (WIP) reporting and construction payroll features, priced by quote. Xero (projects on its $97 Established plan, no per-user fees) and FreshBooks (project profitability on Premium, $70) suit simpler service businesses rather than contractors who need WIP.',
  tableHeading: 'Contractor accounting software compared',
  tableNote:
    'From each vendor’s own pages, checked December 5, 2026, at list prices; promotions are not shown. Not a hands-on test.',
  columns: [
    { key: 'tool', label: 'Software' },
    { key: 'for', label: 'Built for' },
    { key: 'job', label: 'Job costing and WIP' },
    { key: 'price', label: 'Published price' },
    { key: 'trial', label: 'Trial or demo' },
  ],
  rows: [
    { tool: 'QuickBooks Online Plus and Advanced', for: 'Small businesses; Intuit markets a construction setup', job: 'Projects with profitability and job cost reports; Advanced adds a construction financials solution; WIP not stated', price: 'Plus $140 a month (5 users), Advanced $340 (25 users)', trial: '30-day free trial; no annual contract' },
    { tool: 'QuickBooks Desktop Enterprise (Contractor)', for: 'Contractors on desktop accounting', job: 'Job cost tracking; WIP, AIA billing and certified payroll not stated', price: 'Not clearly stated; Silver, Gold, Platinum and Diamond tiers', trial: 'Trial download; includes one Intuit Field Service Management user' },
    { tool: 'Foundation Software', for: 'Construction accounting', job: 'Job costing, WIP reports across all jobs, payroll, certified payroll report', price: 'Quote only', trial: 'Live demo and self-guided demo' },
    { tool: 'Premier Construction Software', for: 'General contractors, owners and land developers', job: 'Construction accounting, job costing, forecasting and real-time WIP', price: 'Personalized quote; mentions flat-rate pricing and a 30-day money-back guarantee', trial: 'Live demos' },
    { tool: 'Xero (US)', for: 'Small businesses', job: 'Track time and costs for projects on Established only; no WIP', price: 'Early $27, Growing $59, Established $97 a month (USD); no per-user fees', trial: 'Not stated' },
    { tool: 'FreshBooks', for: 'Service businesses and freelancers', job: 'Project profitability on Premium; not built for WIP', price: 'Lite $23, Plus $43, Premium $70 a month (USD); extra team members $11', trial: '30-day free trial, no card' },
  ],
  sections: [
    {
      id: 'what-contractors-need',
      heading: 'What contractors need from accounting software',
      paragraphs: [
        'General accounting software records income and expenses. Contractors also need job costing, which ties labor, materials and subcontractor costs to each job, and on larger projects work-in-progress (WIP) reporting, which compares billing with costs and progress on open jobs. Some trades also need progress billing and certified payroll for public work. The tools below differ most on these points.',
      ],
    },
    {
      id: 'quickbooks',
      heading: 'QuickBooks: Online or Desktop Enterprise',
      paragraphs: [
        'QuickBooks Online lists $38 (Simple Start), $85 (Essentials), $140 (Plus, 5 users) and $340 (Advanced, 25 users) a month. Intuit’s construction page ties project profitability, job cost reports and per-project labor costs to Plus and Advanced, and says Advanced includes a construction financials solution. It does not mention WIP, AIA billing or certified payroll. It has a 30-day free trial and no annual contract.',
        'QuickBooks Desktop Enterprise has a Contractor edition that Intuit calls an all-in-one solution with job cost tracking, in Silver, Gold, Platinum and Diamond tiers, with a trial download. Its pricing page did not clearly state a regular price when we checked. Enterprise subscribers get one Intuit Field Service Management user at no cost.',
      ],
    },
    {
      id: 'construction',
      heading: 'Construction-specific accounting',
      paragraphs: [
        'Foundation Software calls itself construction accounting software, with job costing, WIP reports across all jobs, payroll, payables, receivables and dozens of free reports including certified payroll. It is sold by quote with a live demo and a self-guided demo. Premier Construction Software is built for general contractors, owners and land developers, with construction accounting, job costing, forecasting and real-time WIP; it gives a personalized quote and mentions flat-rate pricing with a 30-day money-back guarantee.',
      ],
    },
    {
      id: 'simple',
      heading: 'Simpler options: Xero and FreshBooks',
      paragraphs: [
        'Xero US prices are $27 (Early), $59 (Growing) and $97 (Established) a month in USD, with no per-user license fees; only Established includes tracking time and costs for projects. FreshBooks lists Lite at $23, Plus at $43 and Premium at $70 a month in USD, with project profitability on Premium, extra team members at $11 a month and a 30-day free trial. Neither describes WIP reporting, so they suit service contractors with short jobs more than builders with long projects.',
      ],
    },
    {
      id: 'field-service',
      heading: 'Accounting software and field service software',
      paragraphs: [
        'Accounting software keeps the books; field service software schedules crews, sends quotes and collects payments in the field. Service contractors usually run both and sync invoices and payments between them. Our QuickBooks guide shows which field service tools sync with QuickBooks Online or Desktop, and our Xero guide does the same for Xero.',
      ],
    },
  ],
  nextSteps: [
    { href: '/quickbooks', label: 'field service software for QuickBooks', text: 'To see which field service tools sync with QuickBooks, see' },
    { href: '/guides/field-service-software-xero', label: 'field service software with Xero', text: 'For Xero users, see' },
    { href: '/guides/job-costing-software-for-contractors', label: 'job costing software for contractors', text: 'For job costing inside field service tools, see' },
  ],
  faqs: [
    { question: 'What is the best accounting software for contractors?', answer: 'For most small contractors, QuickBooks Online Plus ($140 a month) or Advanced ($340) covers job costing. Contractors who need WIP reporting and construction payroll should compare construction-specific systems such as Foundation and Premier Construction Software, which are priced by quote.' },
    { question: 'Does QuickBooks do job costing for contractors?', answer: 'Yes. Intuit’s construction page ties project profitability and job cost reports to QuickBooks Online Plus and Advanced, and the Desktop Enterprise Contractor edition offers job cost tracking.' },
    { question: 'What is WIP reporting in construction accounting?', answer: 'A work-in-progress report compares what you have billed with costs and progress on open jobs, to show over- and under-billing. Foundation and Premier Construction Software list WIP reporting; QuickBooks, Xero and FreshBooks do not on the pages we checked.' },
    { question: 'Is Xero good for contractors?', answer: 'For small service contractors, it can be: there are no per-user fees, and the $97 Established plan tracks time and costs for projects. It does not describe WIP reporting, so builders with long projects usually need more.' },
    { question: 'Do I still need field service software if I have accounting software?', answer: 'If you schedule crews and quote jobs, usually yes. Accounting software keeps the books, while field service software handles scheduling, dispatch, quotes and payments in the field, and the two sync.' },
  ],
  bottomLineTitle: 'Bottom line on contractor accounting software',
  bottomLine:
    'Start with QuickBooks Online Plus or Advanced for job costing; move to Foundation or Premier Construction Software if you need WIP and construction payroll. Xero and FreshBooks fit simpler service businesses. Pair any of them with field service software for scheduling and payments.',
  footerLinks: [
    { href: '/quickbooks', label: 'QuickBooks guide' },
    { href: '/guides/job-costing-software-for-contractors', label: 'Job costing software' },
    { href: '/guides', label: 'All guides' },
  ],
  sources: [
    { name: 'QuickBooks Online pricing', url: 'https://quickbooks.intuit.com/pricing/', checked: '2026-12-05' },
    { name: 'QuickBooks for construction (projects, job costing, list prices)', url: 'https://quickbooks.intuit.com/industry/construction/', checked: '2026-12-05' },
    { name: 'QuickBooks Desktop Enterprise Contractor edition', url: 'https://quickbooks.intuit.com/desktop/enterprise/industry-solutions/contractor/', checked: '2026-12-05' },
    { name: 'QuickBooks Desktop Enterprise pricing', url: 'https://quickbooks.intuit.com/desktop/enterprise/pricing/', checked: '2026-12-05' },
    { name: 'Foundation Software', url: 'https://www.foundationsoft.com/', checked: '2026-12-05' },
    { name: 'Premier Construction Software', url: 'https://premiercs.com/', checked: '2026-12-05' },
    { name: 'Xero US pricing (USD)', url: 'https://www.xero.com/us/pricing-plans/', checked: '2026-12-05' },
    { name: 'FreshBooks pricing (USD)', url: 'https://www.freshbooks.com/pricing', checked: '2026-12-05' },
  ],
}

export const metadata = buildMetadata({
  title: g.title,
  description: g.description,
  slug: PATH.slice(1),
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

export default function ContractorAccountingSoftwarePage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
