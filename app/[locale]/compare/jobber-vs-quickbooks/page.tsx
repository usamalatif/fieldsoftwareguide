import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /compare/jobber-vs-quickbooks: targets "jobber vs quickbooks" (DataForSEO US 260/mo, KD 0);
 * keyword research 2026-12-05.
 *
 * Sources: Jobber facts reuse /pricing/jobber and /reviews/jobber (Jobber pricing page and help
 * center, checked 2026-11-03 and 2026-11-21; getjobber.com is not refetched). QuickBooks Online facts
 * from Intuit's pricing page and construction industry page, read 2026-12-05. The pricing page showed
 * a promotion that ended 2026-12-04; the list prices used here are the ones the construction page
 * shows as monthly prices. QuickBooks Payments rates are not on an official rates page we could read,
 * so none are stated. Nothing tested hands-on.
 */

const PATH = '/compare/jobber-vs-quickbooks'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = {
  path: PATH,
  title: 'Jobber vs QuickBooks (2026): Do You Need One or Both?',
  description:
    'Jobber runs jobs; QuickBooks Online keeps the books. Compare what each does, prices from $29 and $38 a month, job costing, scheduling and how they sync.',
  crumbs: [
    { name: 'Home', href: '/' },
    { name: 'Compare', href: '/compare' },
    { name: 'Jobber vs QuickBooks', href: PATH },
  ],
  h1Lead: 'Jobber vs QuickBooks',
  h1Tail: 'field service software or accounting, or both',
  heroLine:
    'What each one does, what each costs, where they overlap and how they connect, from Jobber’s and Intuit’s own pages, checked November and December 2026.',
  answer:
    'Jobber and QuickBooks Online do different jobs. Jobber is field service software: requests, quotes, scheduling, dispatch, a technician app, invoices and payments, from $29 a month for one user billed annually. QuickBooks Online is accounting software for bookkeeping and financial reports, from $38 a month on Simple Start. QuickBooks can send invoices and estimates and, on Plus ($140) and Advanced ($340), track project profitability, but it is not built to schedule and dispatch crews. Many service businesses use both, and Jobber syncs with QuickBooks Online from its Connect plan ($99).',
  tableHeading: 'Jobber vs QuickBooks Online at a glance',
  tableNote:
    'Jobber from its pricing page (checked November 2026); QuickBooks Online from Intuit’s pricing and construction pages (checked December 5, 2026), at list prices, not promotions.',
  columns: [
    { key: 'feature', label: 'Feature' },
    { key: 'jobber', label: 'Jobber' },
    { key: 'qbo', label: 'QuickBooks Online' },
  ],
  rows: [
    { feature: 'What it is', jobber: 'Field service management software', qbo: 'Accounting software' },
    { feature: 'Starting price', jobber: '$29 a month, Core, 1 user, billed annually ($49 with no commitment)', qbo: '$38 a month, Simple Start, 1 user plus 2 accountants' },
    { feature: 'Plans and users', jobber: 'Core, Connect, Grow and Plus, sold for 1 user and in 5, 10 and 15 user bands', qbo: 'Simple Start 1 user, Essentials 3 ($85), Plus 5 ($140), Advanced 25 ($340)' },
    { feature: 'Scheduling and dispatch', jobber: 'Scheduling on every plan; routing and GPS from Connect; crew scheduling on Plus', qbo: 'Calendar scheduling and website lead forms listed for Essentials on the construction page; no dispatch board' },
    { feature: 'Quotes and invoices', jobber: 'Quotes and invoices on every plan; automated follow-ups from Connect', qbo: 'Invoices and estimates' },
    { feature: 'Job costing', jobber: 'Job costing on Grow ($149)', qbo: 'Project profitability on Plus and Advanced' },
    { feature: 'Technician mobile app', jobber: 'Yes, with Tap to Pay in the app', qbo: 'Mobile app included with paid plans (accounting, not a technician app)' },
    { feature: 'Bookkeeping and reports', jobber: 'Built-in business reports; not an accounting system', qbo: 'Full bookkeeping and financial reports' },
    { feature: 'Trial and terms', jobber: '14-day trial of Grow, no credit card; annual prepaid is non-refundable', qbo: '30-day free trial; no annual contract, cancel anytime' },
    { feature: 'Sync between them', jobber: 'QuickBooks Online sync from Connect ($99); QuickBooks Desktop not listed', qbo: 'Connects to field service apps' },
  ],
  sections: [
    {
      id: 'different-jobs',
      heading: 'They do different jobs',
      paragraphs: [
        'Jobber runs the work: a customer request becomes a quote, then a scheduled visit on a technician’s phone, then an invoice the customer pays online. QuickBooks Online keeps the books: income, expenses and the financial reports your accountant needs. QuickBooks can create invoices and estimates, so a one-person business with few jobs can start there, but it has no dispatch board, routing or technician job app.',
      ],
    },
    {
      id: 'cost',
      heading: 'What each costs, and what both cost together',
      paragraphs: [
        'Jobber Core is $29 a month for one user billed annually, but QuickBooks Online sync starts on Connect at $99 a month. QuickBooks Online list prices are $38 (Simple Start), $85 (Essentials), $140 (Plus) and $340 (Advanced) a month; Intuit’s pricing page showed a new-customer promotion when we checked, so check the price after any discount ends.',
        'Arithmetic on the list prices, not a quote: a solo operator who wants Jobber to sync with QuickBooks pays $99 for Jobber Connect plus $38 for Simple Start, $137 a month. A five-person crew on Jobber Connect’s 5-user band ($149) with QuickBooks Plus ($140) pays $289 a month.',
      ],
    },
    {
      id: 'which',
      heading: 'Which do you need?',
      bullets: [
        'Only QuickBooks: a solo trade with a handful of jobs a week that mostly needs invoices and bookkeeping.',
        'Only Jobber: rarely, because you still need accounting; Jobber’s reports are not a general ledger.',
        'Both: any business scheduling several jobs a day or more than one technician. Run jobs in Jobber and sync invoices and payments to QuickBooks Online.',
        'QuickBooks Desktop users: Jobber lists QuickBooks Online, not Desktop. Our QuickBooks guide lists field service tools that support Desktop.',
      ],
    },
  ],
  nextSteps: [
    { href: '/reviews/jobber', label: 'Jobber review', text: 'For Jobber’s plans, limits and fees in detail, see our' },
    { href: '/quickbooks', label: 'QuickBooks guide', text: 'To compare other field service tools that sync with QuickBooks, see our' },
    { href: '/guides/intuit-field-service-management', label: 'Intuit Field Service Management', text: 'For Intuit’s own dispatch add-on for Desktop Enterprise, see' },
  ],
  faqs: [
    { question: 'Can QuickBooks replace Jobber?', answer: 'For a very small business, sometimes: QuickBooks Online creates invoices and estimates and, on Plus and Advanced, tracks project profitability. It does not have a dispatch board, routing or a technician job app, so once you schedule several jobs a day, field service software like Jobber does that part.' },
    { question: 'Does Jobber sync with QuickBooks?', answer: 'Yes, with QuickBooks Online, starting on Jobber’s Connect plan at $99 a month billed annually. Jobber’s FAQ does not list QuickBooks Desktop.' },
    { question: 'Is Jobber cheaper than QuickBooks?', answer: 'They are not substitutes. Jobber starts at $29 a month for one user billed annually, and QuickBooks Online starts at $38 a month for Simple Start. A business that uses both with sync pays at least $99 for Jobber Connect plus its QuickBooks plan.' },
    { question: 'Do I need QuickBooks if I use Jobber?', answer: 'Usually yes. Jobber handles jobs, invoices and payments but is not an accounting system. From its Connect plan, Jobber syncs with QuickBooks Online or Xero.' },
    { question: 'Which QuickBooks plan has job costing?', answer: 'Intuit’s construction page ties project profitability and job cost reports to QuickBooks Online Plus ($140 a month) and Advanced ($340 a month).' },
  ],
  bottomLineTitle: 'Bottom line: Jobber vs QuickBooks',
  bottomLine:
    'Use QuickBooks Online for the books and Jobber for the jobs. A solo trade can start with QuickBooks alone; once you dispatch technicians, add Jobber and sync it to QuickBooks Online from the Connect plan.',
  footerLinks: [
    { href: '/quickbooks', label: 'QuickBooks guide' },
    { href: '/pricing/jobber', label: 'Jobber pricing' },
    { href: '/compare', label: 'Compare FSM software' },
  ],
  sources: [
    { name: 'Jobber pricing (plans, features, add-ons, FAQ)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-03' },
    { name: 'Jobber pricing (plan prices rechecked)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
    { name: 'QuickBooks Online pricing (plans and users)', url: 'https://quickbooks.intuit.com/pricing/', checked: '2026-12-05' },
    { name: 'QuickBooks for construction (monthly list prices, projects, integrations)', url: 'https://quickbooks.intuit.com/industry/construction/', checked: '2026-12-05' },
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

export default function JobberVsQuickBooksPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
