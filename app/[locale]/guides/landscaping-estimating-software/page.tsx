import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/landscaping-estimating-software: targets "landscaping estimating software", "landscape
 * estimating software", "estimating software for landscapers" and variants (DataForSEO US 260/mo each,
 * KD 0 to 4, CPC about $80); keyword research 2026-12-05.
 *
 * Scope: estimates and bids for landscape and lawn care contractors. Design tools stay on
 * /guides/landscape-design-software; running jobs on /by-industry/landscaping. Sources: each vendor's
 * own site, read 2026-12-05. DynaScape Manage360 showed different prices on its home and pricing pages,
 * so no price is stated. Yardbook returned 403 and is not included. Nothing tested hands-on.
 */

const PATH = '/guides/landscaping-estimating-software'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = {
  path: PATH,
  title: 'Landscaping Estimating Software (2026): 6 Tools and Prices',
  description:
    'Compare landscaping estimating software from vendor sites: LMN, Aspire, SynkedUP, DynaScape, Service Autopilot and RealGreen, with methods and prices.',
  crumbs: [
    { name: 'Home', href: '/' },
    { name: 'Guides', href: '/guides' },
    { name: 'Landscaping estimating software', href: PATH },
  ],
  h1Lead: 'Landscaping estimating software',
  h1Tail: '6 tools compared for budgets, production rates and aerial takeoff',
  heroLine:
    'How each tool builds a landscape estimate, from budgets and production rates to aerial measuring, with published prices, from each vendor’s own site, checked December 5, 2026.',
  answer:
    'Landscaping estimating software prices jobs from your labor rates, production rates, overhead and target margin, and turns the estimate into a proposal the client signs. LMN builds bids from your company budget, from $297 a month (USD) with a one-time onboarding fee. SynkedUP uses AI to turn a recorded property walkthrough into line items, from $199 a month or $179 billed annually. Aspire bids from your own production factors and offers aerial takeoff through PropertyIntel, by quote. Service Autopilot starts at $49 a month on an annual subscription, and RealGreen measures lawns on aerial imagery with county boundaries, by quote.',
  tableHeading: 'Landscaping estimating software compared',
  tableNote:
    'From each vendor’s own pages, checked December 5, 2026. Not a hands-on test. Currency named only where the vendor names it; promotions are not shown.',
  columns: [
    { key: 'tool', label: 'Tool' },
    { key: 'method', label: 'Estimating method' },
    { key: 'proposals', label: 'Proposals and extras' },
    { key: 'price', label: 'Published price' },
    { key: 'trial', label: 'Trial' },
  ],
  rows: [
    { tool: 'LMN', method: 'Budget-based: bids built from your labor, materials, equipment and overhead budget to hit target margin', proposals: 'Digital proposals; job costing of estimated vs actual; crew app with offline mode', price: 'Starter from $297 a month, Professional from $648 (USD); Enterprise custom; onboarding fee', trial: 'None mentioned' },
    { tool: 'Aspire', method: 'Templates and bidding kits on your production factors; approved margins by branch, division and service', proposals: 'Text or email proposals with e-signature; PropertyIntel aerial takeoff with AI detection', price: 'Quote, tiered by annual revenue', trial: 'Demo; PropertyIntel free trial form' },
    { tool: 'SynkedUP', method: 'AI turns a recorded walkthrough into line items; labor rate, overhead recovery, production rates and margin per line', proposals: 'E-signature proposals with optional items, photos and video; automated follow-ups', price: 'Starter $199 a month ($179 billed annually); Standard $399 ($359); PRO $599 ($539)', trial: 'No free trial' },
    { tool: 'DynaScape Manage360', method: 'Cost book and prebuilt kits; overhead recovery; imports measurements from DynaScape Design', proposals: 'Proposals with custom terms per job; crew tracking app; QuickBooks', price: 'Prices differ between its home and pricing pages; confirm with DynaScape', trial: 'Demo' },
    { tool: 'Service Autopilot', method: 'Quotes and job proposals (plan inclusion not shown)', proposals: 'Service agreements with e-signature; scheduling and routing', price: 'Startup $49, Pro $199, Pro Plus $499 a month on annual subscription, plus sign-up fee', trial: 'Tour and demo' },
    { tool: 'RealGreen', method: 'Measurement Assistant on aerial imagery with county parcel boundaries; flat rates by square footage or man-hours', proposals: 'Estimates convert to proposals with e-signature', price: 'Custom quote', trial: 'Demo' },
  ],
  sections: [
    {
      id: 'how',
      heading: 'How landscape estimating works',
      paragraphs: [
        'A landscape estimate is labor, materials, equipment and overhead, priced to a margin. For installs, you work out labor hours from production rates (how long a crew takes to lay a pallet of sod or a ton of stone), add materials and equipment, recover overhead and add profit. For maintenance, you measure the property and price by area or by expected hours. Estimating software stores those rates and kits so every estimator prices the same way.',
      ],
    },
    {
      id: 'budget',
      heading: 'Budget and margin-based: LMN and Aspire',
      paragraphs: [
        'LMN builds every bid from your company budget, so labor, materials, equipment and overhead are priced to hit your target margin, and its job costing compares estimated and actual hours. Starter is from $297 a month with one office license and five crew licenses, Professional from $648, both in USD with a one-time onboarding fee. Aspire bids from templates built on your own production factors, with margins and markups approved by branch, division and service type, and its PropertyIntel product adds aerial takeoff with AI detection. Aspire prices by quote, tiered by annual revenue.',
      ],
    },
    {
      id: 'fast',
      heading: 'Faster estimating: SynkedUP and RealGreen',
      paragraphs: [
        'SynkedUP’s AI Estimating Agent turns a recorded property walkthrough into line items using your templates, and prices them from your labor rate, overhead recovery, production rates and margin, showing break-even and profit on each line. Starter is $199 a month or $179 billed annually, Standard $399 or $359 with two users, and PRO $599 or $539 with five users; an activation fee may apply and there is no free trial. RealGreen’s Measurement Assistant measures lawns on aerial imagery with county parcel boundaries, then prices by square footage range or estimated man-hours; it is quoted.',
      ],
    },
    {
      id: 'others',
      heading: 'DynaScape and Service Autopilot',
      paragraphs: [
        'DynaScape Manage360 estimates from a cost book and prebuilt kits with overhead recovery, and can import measurements and materials from DynaScape Design. Its home and pricing pages showed different Manage360 prices when we checked, so confirm the current price with DynaScape. Service Autopilot lists Startup at $49, Pro at $199 and Pro Plus at $499 a month on an annual subscription, plus a sign-up fee, with quotes and job proposals in its feature chart.',
      ],
    },
    {
      id: 'choose',
      heading: 'How to choose',
      bullets: [
        'Design-build firm pricing installs to a target margin: LMN or Aspire.',
        'Want estimates done on site in minutes: SynkedUP’s AI from a walkthrough recording.',
        'Lawn care and maintenance measured from aerial maps: RealGreen, or Aspire’s PropertyIntel.',
        'Already designing in DynaScape: Manage360 imports your design measurements.',
        'Small crew on a budget: Service Autopilot Startup, or the quoting in general field service software.',
      ],
    },
  ],
  nextSteps: [
    { href: '/by-industry/landscaping', label: 'lawn care and landscaping software', text: 'To schedule crews and invoice maintenance, see' },
    { href: '/guides/landscape-design-software', label: 'landscape design software', text: 'For 3D designs before you estimate, see' },
    { href: '/guides/how-to-start-a-lawn-care-business', label: 'how to start a lawn care business', text: 'If you are just starting out, see' },
  ],
  faqs: [
    { question: 'What is the best landscaping estimating software?', answer: 'For design-build firms pricing to a margin, LMN and Aspire are the established options. SynkedUP is the fastest for on-site estimates with AI, and RealGreen suits lawn care companies measuring from aerial maps.' },
    { question: 'How much does landscaping estimating software cost?', answer: 'LMN starts at $297 a month (USD) plus onboarding, SynkedUP at $199 a month or $179 billed annually, and Service Autopilot at $49 a month on an annual subscription plus a sign-up fee. Aspire and RealGreen quote prices.' },
    { question: 'Is there free landscaping estimating software?', answer: 'None of the six landscaping tools we checked has a free plan, and SynkedUP says it has no free trial. Free invoicing tools such as Wave or Square can make simple estimates from your own prices.' },
    { question: 'How do I measure a property for a landscape estimate?', answer: 'You can measure on site, or use aerial measuring: RealGreen’s Measurement Assistant uses aerial imagery with county parcel boundaries, and Aspire’s PropertyIntel offers AI detection and manual measuring on aerial images or PDFs.' },
    { question: 'Does Jobber do landscaping estimates?', answer: 'Field service tools such as Jobber send quotes from your own price list, which suits mowing and maintenance. For installs priced by production rates and overhead recovery, a landscape estimator such as LMN, Aspire or SynkedUP does more. Our landscaping software guide compares the field service options.' },
  ],
  bottomLineTitle: 'Bottom line on landscaping estimating software',
  bottomLine:
    'Design-build firms should compare LMN’s budget-based bids with Aspire’s production-factor kits, SynkedUP is the quickest on-site option with AI, and RealGreen suits measuring lawns from aerial maps. Confirm DynaScape’s current price directly.',
  footerLinks: [
    { href: '/by-industry/landscaping', label: 'Landscaping software' },
    { href: '/guides/landscape-design-software', label: 'Landscape design software' },
    { href: '/guides', label: 'All guides' },
  ],
  sources: [
    { name: 'LMN (Granum)', url: 'https://granum.com/lmn/', checked: '2026-12-05' },
    { name: 'Aspire', url: 'https://www.youraspire.com/', checked: '2026-12-05' },
    { name: 'Aspire estimating', url: 'https://www.youraspire.com/industries/landscape-business-software/estimating', checked: '2026-12-05' },
    { name: 'Aspire PropertyIntel', url: 'https://www.youraspire.com/products/propertyintel', checked: '2026-12-05' },
    { name: 'SynkedUP', url: 'https://www.synkedup.com/', checked: '2026-12-05' },
    { name: 'SynkedUP pricing', url: 'https://synkedup.com/pricing/', checked: '2026-12-05' },
    { name: 'DynaScape pricing', url: 'https://www.dynascape.com/pricing/', checked: '2026-12-05' },
    { name: 'DynaScape Manage360 sales and estimating', url: 'https://www.dynascape.com/solutions/manage360/sales-and-estimating/', checked: '2026-12-05' },
    { name: 'Service Autopilot pricing', url: 'https://www.serviceautopilot.com/pricing', checked: '2026-12-05' },
    { name: 'RealGreen landscape estimate software', url: 'https://www.realgreen.com/features/landscape-estimate-software', checked: '2026-12-05' },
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

export default function LandscapingEstimatingSoftwarePage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
