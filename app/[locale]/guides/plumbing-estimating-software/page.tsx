import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/plumbing-estimating-software: targets "plumbing estimating software" (DataForSEO US
 * 260/mo, KD 1, CPC about $158); keyword research 2026-12-05.
 *
 * Scope: takeoff and bid estimating for plumbing and mechanical contractors, plus flat-rate price
 * books for service plumbing. Sources: each vendor's own site, read 2026-12-05. None of these vendors
 * publishes a price. Not included: FastPIPE (official page 404) and Pricebook Pro (a ServiceTitan
 * add-on; servicetitan.com is not fetched). Nothing tested hands-on.
 */

const PATH = '/guides/plumbing-estimating-software'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = {
  path: PATH,
  title: 'Plumbing Estimating Software (2026): Takeoff and Price Books',
  description:
    'Compare plumbing estimating software from vendor sites: McCormick, QuoteSoft, Trimble AutoBid and WenPipe for bids, and Profit Rhino for service price books.',
  crumbs: [
    { name: 'Home', href: '/' },
    { name: 'Guides', href: '/guides' },
    { name: 'Plumbing estimating software', href: PATH },
  ],
  h1Lead: 'Plumbing estimating software',
  h1Tail: 'takeoff tools for bids and price books for service',
  heroLine:
    'Digital takeoff, item databases, MCAA and PHCC labor units, supplier pricing and how each is sold, from each vendor’s own site, checked December 5, 2026.',
  answer:
    'Plumbing estimating software comes in two kinds. For bidding new construction and commercial work from plans, McCormick Systems, QuoteSoft Pipe, Trimble AutoBid Mechanical and Wendes WenPipe provide digital takeoff, databases of 40,000 to more than 100,000 items, MCAA or PHCC labor units and supplier price updates; all are sold by quote. For service plumbing, a flat-rate price book such as Profit Rhino prices repairs on a tablet and feeds field service software. None of these vendors publishes prices, so get quotes that include price feed subscriptions.',
  tableHeading: 'Plumbing estimating software compared',
  tableNote:
    'From each vendor’s own pages, checked December 5, 2026. Not a hands-on test. No vendor here publishes a price.',
  columns: [
    { key: 'tool', label: 'Tool' },
    { key: 'kind', label: 'Built for' },
    { key: 'takeoff', label: 'Takeoff and database' },
    { key: 'labor', label: 'Labor units and pricing' },
    { key: 'price', label: 'Price and trial' },
  ],
  rows: [
    { tool: 'McCormick Systems (plumbing)', kind: 'Bid estimating for plumbing and mechanical contractors', takeoff: 'Built-in PDF takeoff; 40,000+ items and 20,000 prebuilt assemblies', labor: 'National average labor units, optional MCAA or PHCC units; price updates from supply houses', price: 'Quote only; demo on request' },
    { tool: 'QuoteSoft Pipe', kind: 'Plumbing and piping estimates (QuoteSoft Duct for sheet metal)', takeoff: 'Spec-driven and on-screen takeoff from PDFs and CAD, auto pipe spooling; 100,000+ items', labor: 'MCAA labor tables, optional MCAA or PHCC; Harrison CINX pricing (subscription)', price: 'Not published; live web demo' },
    { tool: 'Trimble AutoBid Mechanical', kind: 'Plumbing and mechanical bid estimating', takeoff: 'OnScreen View with autofitting; 100,000+ items and prebuilt assemblies', labor: 'Built-in MCAA and PHCC labor units; Trimble MEP pricing included', price: 'Not published; demo on request' },
    { tool: 'Wendes WenPipe', kind: 'Pipe, valve, fitting and hanger takeoff', takeoff: 'Spec-driven takeoff with voice verification and a graphic takeoff trail', labor: 'National, MCAA, PHCC or your shop labor; pricing from Ferguson, Harrison, Trade Services and others', price: 'Not published; free web presentation' },
    { tool: 'Profit Rhino', kind: 'Flat-rate price book for service plumbing, HVAC and electrical', takeoff: 'Not a takeoff tool; digital price book and mobile sales presentation', labor: 'Works with 300+ manufacturers; pricing feeds into field service software', price: 'Not published; free trial link and demos; no contracts' },
  ],
  sections: [
    {
      id: 'two-kinds',
      heading: 'Bid estimating or service price books',
      paragraphs: [
        'A contractor bidding a building from plans needs takeoff: counting fixtures and measuring pipe on digital drawings, then applying material prices and labor units. A service plumber pricing a water heater swap or a drain clearing needs a flat-rate price book that shows the customer a fixed price on a tablet. The tools below cover one or the other; few do both.',
      ],
    },
    {
      id: 'bid-estimating',
      heading: 'Bid estimating tools',
      paragraphs: [
        'McCormick Systems has built-in PDF takeoff with no third-party software, more than 40,000 items and 20,000 prebuilt assemblies, preloaded labor units based on a national average with optional MCAA or PHCC units, and price updates from supply houses. QuoteSoft Pipe is built only for plumbing and HVAC estimates, with spec-driven and on-screen takeoff from PDFs and CAD, automatic pipe spooling, more than 100,000 items and MCAA labor tables, and includes a year of maintenance updates and support with purchase.',
        'Trimble AutoBid Mechanical offers on-screen takeoff with autofitting, more than 100,000 items and built-in MCAA and PHCC labor units, and includes Trimble MEP pricing services. Wendes WenPipe handles spec-driven pipe, valve, fitting and hanger takeoff with voice verification, offers national, MCAA, PHCC or your own shop labor, and pulls pricing from Ferguson, Harrison, Trade Services and regional wholesalers. All four sell by quote.',
      ],
    },
    {
      id: 'service',
      heading: 'Service plumbing: flat-rate price books',
      paragraphs: [
        'Profit Rhino sells a digital flat-rate price book and a mobile sales tool for tablets and phones, with content from more than 300 plumbing and HVAC manufacturers. Its Integrate product supplies pricing to field service software, and it says it has no contracts. Prices are not published. Our flat rate pricing guide compares which field service plans include a price book.',
      ],
    },
    {
      id: 'choose',
      heading: 'How to choose',
      bullets: [
        'Commercial and new construction bids: compare McCormick, QuoteSoft, AutoBid and WenPipe on labor units (MCAA or PHCC) and your supplier’s price feed.',
        'Service and repair work: a flat-rate price book is usually a better fit than takeoff software.',
        'Ask each vendor which price services are included and which need a separate subscription.',
        'Check how the estimate reaches your field service or accounting software before you buy.',
      ],
    },
  ],
  nextSteps: [
    { href: '/by-industry/plumbing', label: 'plumbing field service software', text: 'To schedule, dispatch and invoice plumbing jobs, see' },
    { href: '/guides/flat-rate-pricing-software', label: 'flat rate pricing software', text: 'For price books inside field service plans, see' },
    { href: '/guides/electrical-estimating-software', label: 'electrical estimating software', text: 'For the electrical equivalents, see' },
  ],
  faqs: [
    { question: 'What is the best plumbing estimating software?', answer: 'For bidding from plans, the established options are McCormick Systems, QuoteSoft Pipe, Trimble AutoBid Mechanical and Wendes WenPipe, each with digital takeoff, large item databases and MCAA or PHCC labor units. For service plumbing, a flat-rate price book such as Profit Rhino fits better.' },
    { question: 'How much does plumbing estimating software cost?', answer: 'None of the vendors we checked publishes a price: McCormick, QuoteSoft, Trimble AutoBid, Wendes and Profit Rhino all quote on request or after a demo. Ask whether supplier price feeds, such as Harrison CINX for QuoteSoft, need a separate subscription.' },
    { question: 'What are MCAA and PHCC labor units?', answer: 'They are industry labor tables from the Mechanical Contractors Association of America and the Plumbing-Heating-Cooling Contractors Association. McCormick, QuoteSoft, Trimble AutoBid and WenPipe let you use them, or your own shop labor, to price installation time.' },
    { question: 'Is there free plumbing estimating software?', answer: 'We did not find a free professional plumbing estimator on the vendor sites we checked. Vendors offer demos and web presentations, and Profit Rhino links to a free trial.' },
    { question: 'Can I estimate plumbing jobs in Jobber or Housecall Pro?', answer: 'You can quote service and small jobs in field service software, and some plans include price books. Takeoff from plans with labor units for large bids needs a dedicated estimating tool.' },
  ],
  bottomLineTitle: 'Bottom line on plumbing estimating software',
  bottomLine:
    'For bids from plans, get quotes from McCormick, QuoteSoft, Trimble AutoBid and Wendes and compare labor units and price feeds. For service plumbing, a flat-rate price book such as Profit Rhino, connected to your field service software, usually fits better.',
  footerLinks: [
    { href: '/by-industry/plumbing', label: 'Plumbing software' },
    { href: '/guides/electrical-estimating-software', label: 'Electrical estimating software' },
    { href: '/guides', label: 'All guides' },
  ],
  sources: [
    { name: 'McCormick Systems plumbing estimating', url: 'https://www.mccormicksys.com/industries/plumbing/', checked: '2026-12-05' },
    { name: 'QuoteSoft plumbing and piping', url: 'https://quotesoft.com/products/plumbing-and-piping/', checked: '2026-12-05' },
    { name: 'QuoteSoft (ConstructConnect)', url: 'https://www.constructconnect.com/products/quotesoft', checked: '2026-12-05' },
    { name: 'Trimble AutoBid Mechanical', url: 'https://www.trimble.com/en/products/trimble-autobid-mechanical', checked: '2026-12-05' },
    { name: 'Wendes WenPipe', url: 'https://www.wendes.com/wenpipe', checked: '2026-12-05' },
    { name: 'Profit Rhino', url: 'https://profitrhino.com/', checked: '2026-12-05' },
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

export default function PlumbingEstimatingSoftwarePage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
