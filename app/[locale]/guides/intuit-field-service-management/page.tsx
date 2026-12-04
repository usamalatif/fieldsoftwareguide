import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/intuit-field-service-management: targets "intuit field service management" (DataForSEO US
 * 390/mo, KD 4, CPC about $110) and variants ("intuit field service", "field service management
 * intuit", "intuit field service management corrigo"); keyword research 2026-12-05.
 *
 * Sources: Intuit's Field Service Management product page for QuickBooks Desktop Enterprise, the
 * Desktop Enterprise page and the IFSM setup help article, read 2026-12-05. Intuit publishes no
 * current IFSM price; an Intuit app center price page dated 2016 is stale and not used. Nothing
 * tested hands-on.
 */

const PATH = '/guides/intuit-field-service-management'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = {
  path: PATH,
  title: 'Intuit Field Service Management (2026): What It Is and Who It Fits',
  description:
    'Intuit Field Service Management, powered by Corrigo: dispatch, mobile work orders and invoicing for QuickBooks Desktop Enterprise and Online, and its limits.',
  crumbs: [
    { name: 'Home', href: '/' },
    { name: 'Guides', href: '/guides' },
    { name: 'Intuit Field Service Management', href: PATH },
  ],
  h1Lead: 'Intuit Field Service Management',
  h1Tail: 'what it is, how it connects to QuickBooks and who it fits',
  heroLine:
    'What Intuit’s field service add-on does, how it is licensed with QuickBooks Desktop Enterprise, and what to check before you rely on it, from Intuit’s own product and help pages, checked December 5, 2026.',
  answer:
    'Intuit Field Service Management (IFSM) is a web-based work order scheduling and dispatching system powered by Corrigo, sold alongside QuickBooks. A QuickBooks Desktop Enterprise subscription includes one IFSM user; additional users cost extra through Intuit sales, and no current price is published. IFSM integrates with US versions of QuickBooks Desktop and QuickBooks Online. It offers a dispatch dashboard, customer and equipment records, a mobile app for Apple and Android, and on-site invoicing; estimates are not mentioned. Support is shared between Intuit and Corrigo.',
  tableHeading: 'Intuit Field Service Management at a glance',
  tableNote: 'From Intuit’s own product page and help article, checked December 5, 2026.',
  columns: [
    { key: 'topic', label: 'Topic' },
    { key: 'what', label: 'What Intuit says' },
  ],
  rows: [
    { topic: 'What it is', what: 'A web-based work order scheduling and dispatching system, powered by Corrigo, for service, installation and repair companies' },
    { topic: 'License', what: 'QuickBooks Desktop Enterprise (Silver, Gold, Platinum, Diamond) includes one IFSM user; more users carry fees through sales' },
    { topic: 'Price', what: 'No current price published on the product page; terms and pricing may change without notice' },
    { topic: 'QuickBooks connection', what: 'Integrates with US versions of QuickBooks Desktop and QuickBooks Online; the sync client needs QuickBooks Enterprise v18 or later on Windows' },
    { topic: 'Dispatch', what: 'Dashboard with each technician’s work orders, location and status; drag and drop to reassign or reschedule; Google Maps' },
    { topic: 'Field work', what: 'Mobile app for Apple and Android in place of paper work orders; job status, duration, arrival and travel time; on-site invoicing' },
    { topic: 'Records', what: 'Customer, contact and equipment records with service history' },
    { topic: 'Add-ons', what: 'Optional Preventative Maintenance and Time Card add-ons' },
    { topic: 'Support', what: 'Intuit and Corrigo share support; setup goes to Corrigo’s team' },
  ],
  sections: [
    {
      id: 'what-it-is',
      heading: 'What Intuit Field Service Management is',
      paragraphs: [
        'Intuit describes IFSM as a web-based work order scheduling and dispatching system powered by Corrigo. It is not part of QuickBooks Online Advanced or Intuit Enterprise Suite pricing; it is a separate product that comes with one user in a QuickBooks Desktop Enterprise subscription. Intuit’s help article says Intuit and Corrigo share support, and setup is handled by Corrigo’s team.',
      ],
    },
    {
      id: 'features',
      heading: 'Features',
      paragraphs: [
        'The dispatch dashboard shows each technician’s work orders, location and status, and you drag and drop to reassign or reschedule. Customer, contact and equipment records keep service history, Google Maps is built in, and job tracking records status, duration, arrival and travel time. Technicians use a mobile app for Apple and Android in place of paper work orders and can invoice on site. Preventative Maintenance and Time Card are optional add-ons. The product page does not mention estimates, online booking, customer texting or a customer portal.',
      ],
    },
    {
      id: 'pricing',
      heading: 'Pricing and licensing',
      paragraphs: [
        'Intuit does not publish a current IFSM price. Its product page says a Desktop Enterprise subscription comes with one IFSM user and that additional users carry fees, sold through Intuit sales, and that terms and pricing may change without notice. Ask Intuit for the per-user price, the add-on prices and the contract term in writing.',
      ],
    },
    {
      id: 'who-for',
      heading: 'Who it fits, and the alternatives',
      paragraphs: [
        'IFSM fits a business already on QuickBooks Desktop Enterprise that wants basic dispatch, mobile work orders and invoicing with one user included. If you need estimates, online booking, customer notifications or published per-user pricing, field service tools built around QuickBooks are worth comparing. Our QuickBooks guide shows which field service tools sync with QuickBooks Online or Desktop, and on which plan.',
      ],
    },
  ],
  nextSteps: [
    { href: '/quickbooks', label: 'field service software for QuickBooks', text: 'To compare tools that sync with QuickBooks Online or Desktop, see' },
    { href: '/compare/jobber-vs-quickbooks', label: 'Jobber vs QuickBooks', text: 'If you are deciding between accounting and field service software, see' },
    { href: '/guides/contractor-accounting-software', label: 'contractor accounting software', text: 'For accounting built for contractors, see' },
  ],
  faqs: [
    { question: 'What is Intuit Field Service Management?', answer: 'It is a web-based work order scheduling and dispatching system powered by Corrigo, sold alongside QuickBooks. It covers dispatch, customer and equipment records, a mobile app for technicians and on-site invoicing.' },
    { question: 'How much does Intuit Field Service Management cost?', answer: 'Intuit does not publish a current price. A QuickBooks Desktop Enterprise subscription includes one IFSM user, and additional users carry fees through Intuit sales.' },
    { question: 'Does Intuit Field Service Management work with QuickBooks Online?', answer: 'Yes. Intuit’s help article says IFSM integrates with US versions of QuickBooks Online and all US versions of QuickBooks Desktop.' },
    { question: 'What is the connection between Intuit and Corrigo?', answer: 'Intuit says IFSM is powered by Corrigo and that Intuit and Corrigo share support coverage, with setup handled by Corrigo’s team.' },
    { question: 'Does Intuit Field Service Management do estimates?', answer: 'Estimates are not mentioned on Intuit’s product page, which lists dispatch, records, job tracking, a mobile app and on-site invoicing. If you quote before most jobs, check this in a demo.' },
  ],
  bottomLineTitle: 'Bottom line on Intuit Field Service Management',
  bottomLine:
    'IFSM is a Corrigo-powered dispatch and mobile work order add-on that comes with one user in QuickBooks Desktop Enterprise. It has no published price and no listed estimates, so compare it with field service tools that sync with QuickBooks before you add users.',
  footerLinks: [
    { href: '/quickbooks', label: 'QuickBooks guide' },
    { href: '/compare/jobber-vs-quickbooks', label: 'Jobber vs QuickBooks' },
    { href: '/guides', label: 'All guides' },
  ],
  sources: [
    { name: 'Intuit Field Service Management for QuickBooks Desktop Enterprise', url: 'https://quickbooks.intuit.com/desktop/enterprise/field-service-management/', checked: '2026-12-05' },
    { name: 'QuickBooks Desktop Enterprise (one IFSM user included)', url: 'https://quickbooks.intuit.com/desktop/enterprise/', checked: '2026-12-05' },
    { name: 'Intuit help: Intuit Field Service Management setup support', url: 'https://quickbooks.intuit.com/learn-support/en-us/help-article/intuit-billing-issues/intuit-field-service-management-setup-support/L0slx4pR1_US_en_US', checked: '2026-12-05' },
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

export default function IntuitFieldServiceManagementPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
