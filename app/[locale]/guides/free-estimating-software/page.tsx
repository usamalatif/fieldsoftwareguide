import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/free-estimating-software: targets "free estimating software", "free construction estimating
 * software", "free estimating software for contractors" and about a dozen variants (DataForSEO US
 * 590/mo each, KD 0 to 23, CPC about $31); keyword research 2026-12-05.
 *
 * Scope: tools with a genuinely free plan that makes estimates, plus free trials. Free field service
 * software stays on /free. Sources: each vendor's own pricing or product page, read 2026-12-05.
 * Invoice Simple's pricing page returned 403 and is not included. Nothing tested hands-on.
 */

const PATH = '/guides/free-estimating-software'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = {
  path: PATH,
  title: 'Free Estimating Software for Contractors (2026): 5 Real Options',
  description:
    'Free estimating software that is actually free: STACK, Square, Wave, Zoho Invoice and Roofr free plans, their limits and fees, plus the best free trials.',
  crumbs: [
    { name: 'Home', href: '/' },
    { name: 'Guides', href: '/guides' },
    { name: 'Free estimating software', href: PATH },
  ],
  h1Lead: 'Free estimating software',
  h1Tail: '5 free plans contractors can use, their limits and the catches',
  heroLine:
    'What each free plan includes, where the limits are and what it costs to get paid, from each vendor’s own pricing page, checked December 5, 2026.',
  answer:
    'A few tools let contractors make estimates for free. STACK has a free takeoff and estimating plan limited to one active project a month, Square’s free plan includes estimates and contracts with card fees when customers pay, Wave’s free Starter plan includes unlimited estimates and invoices, Zoho Invoice describes itself as free invoice and estimate software for small businesses, and Roofr’s free Starter plan gives roofers 10 trial proposals with paid measurement reports. Free invoicing tools make estimates from your own prices; they do not do takeoff. For full takeoff or remodeling cost data, use a free trial: PlanSwift (14 days) or Clear Estimates (30 days).',
  tableHeading: 'Free estimating software compared',
  tableNote:
    'From each vendor’s own pricing page, checked December 5, 2026. Not a hands-on test. Limits and fees as shown; currency named only where the vendor names it.',
  columns: [
    { key: 'tool', label: 'Tool' },
    { key: 'free', label: 'Free plan' },
    { key: 'limits', label: 'Limits and catches' },
    { key: 'paid', label: 'Paid plans' },
  ],
  rows: [
    { tool: 'STACK', free: 'Takeoff & Estimate free plan: plan viewing, markup and core takeoff tools', limits: '1 active project a month, up to 300 plan pages, 50 measurements per project', paid: 'Takeoff & Estimate as low as $299 per user a month' },
    { tool: 'Square Invoices', free: 'Square Free, $0 a month per location: invoices, estimates and contracts, projects', limits: 'Card fees when customers pay: 2.6% + 15¢ in person, 3.3% + 30¢ online', paid: 'Plus $49 a month per location; Premium $149' },
    { tool: 'Wave', free: 'Starter, $0: unlimited estimates, invoices, bills and bookkeeping records', limits: 'Card payments 2.9% + $0.60 (Amex 3.4% + $0.60)', paid: 'Pro $19 USD a month or $190 USD a year' },
    { tool: 'Zoho Invoice', free: 'Free for small businesses; describes itself as free invoice and estimate software', limits: 'Up to 2 users, 3 projects, 500 invoices a year; Zoho branding on invoices', paid: 'No paid prices listed' },
    { tool: 'Roofr (roofing)', free: 'Starter, $0 a month with no time limit: 10 trial proposals, invoices and work orders', limits: 'Measurement reports $19 each on Starter', paid: 'Essentials $209 a month billed yearly; Scale $299' },
  ],
  sections: [
    {
      id: 'what-free-means',
      heading: 'What “free” means for estimating software',
      paragraphs: [
        'Free estimating tools fall into two groups. Invoicing tools such as Square, Wave and Zoho Invoice let you build estimates from your own prices and turn them into invoices; they are free because the vendor earns card fees or sells paid plans. Takeoff and estimating tools such as STACK measure plans and price quantities, and their free plans are limited to a few projects. Neither group gives you cost data for free.',
      ],
    },
    {
      id: 'invoicing',
      heading: 'Free estimates and invoices: Square, Wave and Zoho Invoice',
      paragraphs: [
        'Square’s free plan costs $0 a month per location and includes invoices, recurring invoices, estimates and contracts, and projects; you pay processing fees when customers pay, 2.6% + 15¢ in person and 3.3% + 30¢ online. Wave’s Starter plan is $0 and includes unlimited estimates, invoices and bookkeeping records, with card payments at 2.9% + $0.60. Zoho Invoice says it is free for small business owners, with up to two users, three projects and 500 invoices a year, and Zoho branding on invoices.',
      ],
    },
    {
      id: 'takeoff',
      heading: 'Free takeoff: STACK',
      paragraphs: [
        'STACK’s FAQ says a new account gets seven days of Pro features, after which its free Takeoff & Estimate plan allows one active project a month, up to 300 plan pages and 50 measurements per project, with core takeoff tools. That is enough to try digital takeoff on small jobs; regular bidding needs a paid plan.',
      ],
    },
    {
      id: 'trades',
      heading: 'For roofers: Roofr’s free plan',
      paragraphs: [
        'Roofr’s Starter plan is $0 a month with no time limit and includes 10 trial proposals, invoices and work orders. Measurement reports are paid per report, $19 each on Starter. Our roofing estimating guide compares Roofr with RoofSnap, AccuLynx and HOVER.',
      ],
    },
    {
      id: 'trials',
      heading: 'When a free trial is better',
      paragraphs: [
        'If you need full takeoff or built-in cost data, a trial of the real product tells you more than a limited free plan. PlanSwift offers a 14-day free trial with all features and no credit card, Clear Estimates gives every plan a 30-day free trial, and Estimate Rocket has a 30-day free trial.',
      ],
    },
  ],
  nextSteps: [
    { href: '/guides/construction-estimating-software', label: 'construction estimating software', text: 'To compare paid takeoff and estimating tools, see' },
    { href: '/free', label: 'free field service software', text: 'For free scheduling and job management, see' },
    { href: '/guides/field-service-quoting-software', label: 'field service quoting software', text: 'For quoting inside field service tools, see' },
  ],
  faqs: [
    { question: 'Is there free estimating software for contractors?', answer: 'Yes, with limits. Square’s free plan and Wave’s free Starter plan include estimates and invoices, Zoho Invoice describes itself as free invoice and estimate software, STACK has a free takeoff plan limited to one active project a month, and Roofr has a free Starter plan for roofers.' },
    { question: 'What is the best free construction estimating software?', answer: 'For takeoff from plans, STACK’s free plan is the only free takeoff option we found, limited to one active project a month and 50 measurements per project. For full features, use PlanSwift’s 14-day or Clear Estimates’ 30-day free trial.' },
    { question: 'How do free estimating tools make money?', answer: 'Square and Wave charge processing fees when customers pay by card (for example 2.6% + 15¢ in person on Square Free, 2.9% + $0.60 on Wave) and sell paid plans. STACK, Zoho and Roofr limit the free plan and sell upgrades.' },
    { question: 'Can I make estimates in Excel instead?', answer: 'You can, but you will retype each estimate into an invoice and track approvals by hand. Free tools such as Wave or Square turn an approved estimate into an invoice and record the payment.' },
    { question: 'Do free estimating apps include material prices?', answer: 'No. Free invoicing tools use the prices you enter. Built-in cost data comes with paid tools, such as Clear Estimates’ cost items for 350 US areas or STACK’s regional cost data.' },
  ],
  bottomLineTitle: 'Bottom line on free estimating software',
  bottomLine:
    'For simple estimates and invoices, Wave and Square are free to use and charge only when customers pay by card. For takeoff, STACK’s free plan covers one project a month. When you bid regularly, a free trial of PlanSwift or Clear Estimates is the better test.',
  footerLinks: [
    { href: '/guides/construction-estimating-software', label: 'Construction estimating' },
    { href: '/free', label: 'Free FSM software' },
    { href: '/guides', label: 'All guides' },
  ],
  sources: [
    { name: 'STACK FAQ (free plan and trial)', url: 'https://www.stackct.com/faq/', checked: '2026-12-05' },
    { name: 'STACK pricing', url: 'https://www.stackct.com/pricing/', checked: '2026-12-05' },
    { name: 'Square Invoices pricing', url: 'https://squareup.com/us/en/invoices/pricing', checked: '2026-12-05' },
    { name: 'Wave pricing', url: 'https://www.waveapps.com/pricing', checked: '2026-12-05' },
    { name: 'Zoho Invoice pricing', url: 'https://www.zoho.com/invoice/pricing/', checked: '2026-12-05' },
    { name: 'Zoho Invoice estimates', url: 'https://www.zoho.com/invoice/estimates/', checked: '2026-12-05' },
    { name: 'Roofr pricing', url: 'https://roofr.com/pricing', checked: '2026-12-05' },
    { name: 'PlanSwift pricing (trial)', url: 'https://www.planswift.com/pricing', checked: '2026-12-05' },
    { name: 'Clear Estimates pricing (trial)', url: 'https://www.clearestimates.com/pricing', checked: '2026-12-05' },
    { name: 'Estimate Rocket pricing (trial)', url: 'https://estimaterocket.com/pricing/', checked: '2026-12-05' },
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

export default function FreeEstimatingSoftwarePage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
