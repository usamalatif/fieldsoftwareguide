import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/hvac-estimating-software: targets "hvac estimating software" and variants (DataForSEO US
 * 260/mo each, KD 0, CPC about $148); keyword research 2026-12-05.
 *
 * Scope: commercial sheet metal and mechanical bid estimating, plus residential replacement quotes
 * (flat-rate price books and proposals). Load and design tools stay on their own guides. Sources:
 * each vendor's own site, read 2026-12-05 (one McCormick page was read twice by the research agent,
 * no block). Not included: QuoteSoft (no vendor site found), FastEST (the domain is an unrelated
 * tools maker), The New Flat Rate price (pricing page 404). Nothing tested hands-on.
 */

const PATH = '/guides/hvac-estimating-software'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = {
  path: PATH,
  title: 'HVAC Estimating Software (2026): 6 Tools for Bids and Quotes',
  description:
    'Compare HVAC estimating software from vendor sites: AutoBid SheetMetal, WenDuct and McCormick for bids, and Profit Rhino, Wrightsoft and The New Flat Rate.',
  crumbs: [
    { name: 'Home', href: '/' },
    { name: 'Guides', href: '/guides' },
    { name: 'HVAC estimating software', href: PATH },
  ],
  h1Lead: 'HVAC estimating software',
  h1Tail: 'commercial bid tools and residential quoting compared',
  heroLine:
    'Duct takeoff, labor units, price books, proposals and published prices for commercial and residential HVAC contractors, from each vendor’s own site, checked December 5, 2026.',
  answer:
    'HVAC estimating software comes in two kinds. Commercial bid estimators such as Trimble AutoBid SheetMetal, Wendes WenDuct and McCormick Systems do takeoff from plans with duct, fitting and equipment databases and industry labor units; all three are priced by quote. Residential contractors usually quote replacements and repairs from a flat-rate price book: Profit Rhino’s Smart Price costs $39 to $59 per technician a month, The New Flat Rate offers a five-option menu on every task, and Wrightsoft Right-Suite Universal bundles load calculation, design and proposals for $900 a year (USD).',
  tableHeading: 'HVAC estimating software compared',
  tableNote:
    'From each vendor’s own pages, checked December 5, 2026. Not a hands-on test. Currency named only where the vendor names it.',
  columns: [
    { key: 'tool', label: 'Tool' },
    { key: 'type', label: 'Type' },
    { key: 'features', label: 'Takeoff, database and labor' },
    { key: 'price', label: 'Published price' },
    { key: 'trial', label: 'Trial or demo' },
  ],
  rows: [
    { tool: 'Trimble AutoBid SheetMetal', type: 'Commercial sheet metal bids', features: 'Specification-driven takeoff, box in/copy for repeated assemblies, duct shape conversion; rectangular, round and oval duct database; SMACNA labor units; FabShop export', price: 'Talk to sales', trial: 'Demo' },
    { tool: 'Wendes WenDuct', type: 'Commercial and industrial sheet metal bids', features: 'On-screen and AI takeoff, duct auto-connect; supplier pricing feeds; National Labor, MCAA or custom labor', price: 'Quote; includes a year of training, support and updates', trial: 'Free web demo' },
    { tool: 'McCormick Systems', type: 'Plumbing and mechanical bids', features: 'Digital takeoff with auto-count; 55,000+ items and prebuilt assemblies; NECA, PHCC and MCAA labor units; automated proposals', price: 'Quote', trial: 'Demo' },
    { tool: 'Profit Rhino Smart Price', type: 'Residential flat-rate price book', features: 'Digital flat-rate price book, management platform and mobile sales tool; light commercial add-on', price: 'Starter $39, Plus $49, Pro $59 per tech a month; coaching and implementation required', trial: 'Demo' },
    { tool: 'The New Flat Rate', type: 'Residential menu pricing', features: 'Five-option menu on every task; works alongside field service software', price: 'Not shown', trial: 'Demo' },
    { tool: 'Wrightsoft Right-Suite Universal', type: 'Residential load, design and proposals', features: 'Right-Proposal module with load calculation and drawing tools', price: '$900 a year, USD (residential package)', trial: 'Free demo download' },
  ],
  sections: [
    {
      id: 'two-kinds',
      heading: 'Commercial bids or residential quotes',
      paragraphs: [
        'Commercial HVAC estimating means bidding a project from plans and specifications: taking off every run of duct, fitting, damper and piece of equipment, then pricing material and labor. Residential HVAC estimating is usually a replacement or repair quote at the kitchen table, priced from a flat-rate price book with several options. The tools for each are different, so start with the kind of work you bid.',
      ],
    },
    {
      id: 'commercial',
      heading: 'Commercial and sheet metal bid estimating',
      paragraphs: [
        'Trimble AutoBid SheetMetal is built for sheet metal and commercial HVAC contractors. It does specification-driven takeoff, copies repeated assemblies such as VAV boxes, prices alternates when rectangular duct converts to round, uses a prebuilt duct and equipment database with SMACNA and other labor units, and exports to Trimble FabShop for fabrication. Wendes WenDuct has on-screen and AI takeoff with duct auto-connect, supplier pricing from distributors and price services, and National Labor, MCAA or custom labor units, and its price includes a year of training, support and updates.',
        'McCormick Systems serves plumbing and mechanical contractors with digital takeoff, more than 55,000 items, prebuilt assemblies, NECA, PHCC and MCAA labor units and automated proposals. Its pages do not describe a dedicated duct or sheet metal module, so confirm duct coverage in a demo. All three are priced by quote.',
      ],
    },
    {
      id: 'residential',
      heading: 'Residential replacement and repair quotes',
      paragraphs: [
        'Profit Rhino’s Smart Price is a digital HVAC flat-rate price book with a mobile sales tool, at $39 (Starter), $49 (Plus) or $59 (Pro) per technician a month, with success coaching and implementation required; a light commercial content add-on is $49 a month per company. The New Flat Rate builds a five-option menu for every task and works alongside field service software such as ServiceTitan and Housecall Pro; it shows no price. Wrightsoft Right-Suite Universal includes Right-Proposal with its load calculation and drawing tools in a $900 a year (USD) residential package for Windows.',
      ],
    },
    {
      id: 'choose',
      heading: 'How to choose',
      bullets: [
        'Bidding commercial ductwork from plans: compare AutoBid SheetMetal and WenDuct in demos.',
        'Mechanical contractor bidding piping and plumbing too: McCormick, after confirming duct coverage.',
        'Residential replacements at the kitchen table: a flat-rate price book such as Profit Rhino or The New Flat Rate inside your field service app.',
        'Load calculation, duct design and proposals in one package: Wrightsoft Right-Suite Universal.',
      ],
    },
  ],
  nextSteps: [
    { href: '/guides/flat-rate-pricing-software', label: 'flat-rate price book software', text: 'To compare price books in field service tools, see' },
    { href: '/guides/hvac-load-calculation-software', label: 'HVAC load calculation software', text: 'For Manual J tools, see' },
    { href: '/guides/plumbing-estimating-software', label: 'plumbing estimating software', text: 'For mechanical piping and plumbing bids, see' },
  ],
  faqs: [
    { question: 'What is the best HVAC estimating software?', answer: 'For commercial sheet metal bids, Trimble AutoBid SheetMetal and Wendes WenDuct are the specialist tools, both priced by quote. For residential replacements, most contractors quote from a flat-rate price book such as Profit Rhino or The New Flat Rate.' },
    { question: 'How much does HVAC estimating software cost?', answer: 'Commercial bid tools (AutoBid SheetMetal, WenDuct, McCormick) quote prices. Profit Rhino Smart Price is $39 to $59 per technician a month with required coaching and implementation, and Wrightsoft’s residential package with proposals is $900 a year (USD).' },
    { question: 'What is the difference between HVAC estimating and load calculation software?', answer: 'Load calculation software sizes the system (Manual J). Estimating software prices the job: material, labor and options. Wrightsoft Right-Suite Universal does both, with Right-Proposal in its residential package.' },
    { question: 'Can I estimate HVAC jobs in Housecall Pro or ServiceTitan?', answer: 'For residential service and replacement quotes, yes, field service tools quote from price books, and The New Flat Rate says it works alongside ServiceTitan and Housecall Pro. For commercial bids from plans, you need a takeoff tool.' },
    { question: 'Is there free HVAC estimating software?', answer: 'We did not find a free HVAC estimating tool on the vendor sites we checked. Wendes offers a free web demo and Wrightsoft a free demo download.' },
  ],
  bottomLineTitle: 'Bottom line on HVAC estimating software',
  bottomLine:
    'Commercial contractors bidding from plans should demo AutoBid SheetMetal and WenDuct, and McCormick if they also bid piping. Residential contractors usually get more from a flat-rate price book such as Profit Rhino or The New Flat Rate inside their field service software.',
  footerLinks: [
    { href: '/by-industry/hvac', label: 'HVAC software' },
    { href: '/guides/hvac-design-software', label: 'HVAC design software' },
    { href: '/guides', label: 'All guides' },
  ],
  sources: [
    { name: 'Trimble AutoBid SheetMetal', url: 'https://www.trimble.com/en/products/trimble-autobid-sheetmetal', checked: '2026-12-05' },
    { name: 'Wendes WenDuct', url: 'https://www.wendes.com/wenduct/', checked: '2026-12-05' },
    { name: 'McCormick Systems software', url: 'https://www.mccormicksys.com/software/', checked: '2026-12-05' },
    { name: 'Profit Rhino HVAC', url: 'https://profitrhino.com/industries/hvac/', checked: '2026-12-05' },
    { name: 'Profit Rhino Smart Price', url: 'https://profitrhino.com/products/smart-price/', checked: '2026-12-05' },
    { name: 'The New Flat Rate HVAC pricing software', url: 'https://thenewflatrate.com/hvac-pricing-software', checked: '2026-12-05' },
    { name: 'Wrightsoft store (prices in USD)', url: 'https://www.wrightsoft.com/store/', checked: '2026-12-05' },
    { name: 'Wrightsoft residential package', url: 'https://www.wrightsoft.com/product/wrightsoft-residential/', checked: '2026-12-05' },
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

export default function HvacEstimatingSoftwarePage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
