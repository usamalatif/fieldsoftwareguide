import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/construction-estimating-software: targets "construction estimating software" (DataForSEO US
 * 8,100/mo, KD 13, CPC about $46), "estimating software" (8,100/mo, KD 23) and builder, remodeler and
 * takeoff variants; keyword research 2026-12-05.
 *
 * Scope: takeoff and estimating for general contractors, builders and remodelers. Free tools stay on
 * /guides/free-estimating-software; trade estimators have their own guides. Sources: each vendor's own
 * site, read 2026-12-05 (Procore facts from the electrical estimating guide, same date). Not included
 * because the official page could not be read: Autodesk ProEst, Destini, Sage. Nothing tested hands-on.
 */

const PATH = '/guides/construction-estimating-software'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = {
  path: PATH,
  title: 'Construction Estimating Software (2026): 7 Tools and Prices',
  description:
    'Compare construction estimating software from vendor sites: STACK, PlanSwift, Buildertrend, Clear Estimates, Procore and more, with takeoff and prices.',
  crumbs: [
    { name: 'Home', href: '/' },
    { name: 'Guides', href: '/guides' },
    { name: 'Construction estimating software', href: PATH },
  ],
  h1Lead: 'Construction estimating software',
  h1Tail: '7 tools compared for takeoff, cost data and proposals',
  heroLine:
    'Digital and AI takeoff, cost databases, proposals, trials and published prices for general contractors, builders and remodelers, from each vendor’s own site, checked December 5, 2026.',
  answer:
    'Construction estimating software measures quantities from plans (takeoff), prices them with material and labor costs, and turns the result into a bid or proposal. Three tools publish prices: PlanSwift is takeoff software from $2,000 a year for one seat, STACK’s takeoff and estimating starts as low as $299 per user a month, and Clear Estimates, built for remodelers, costs $79 a month or $59 billed annually. Buildertrend, Houzz Pro, Procore Estimating and Trimble WinEst quote prices or do not show them. PlanSwift (14 days) and Clear Estimates (30 days) offer free trials, and STACK has a limited free plan.',
  tableHeading: 'Construction estimating software compared',
  tableNote:
    'From each vendor’s own pages, checked December 5, 2026. Not a hands-on test. Prices as shown; no currency named because the vendors do not name one.',
  columns: [
    { key: 'tool', label: 'Tool' },
    { key: 'for', label: 'Built for' },
    { key: 'takeoff', label: 'Takeoff and cost data' },
    { key: 'price', label: 'Published price' },
    { key: 'trial', label: 'Trial or free plan' },
  ],
  rows: [
    { tool: 'STACK', for: 'Specialty and general contractors, suppliers, owners', takeoff: 'Cloud takeoff (linear, area, count, volume), AI auto-count, regional material and labor cost data, trade assemblies', price: 'Takeoff & Estimate as low as $299 per user a month; full platform as low as $348', trial: '7 days of Pro features; limited free plan' },
    { tool: 'PlanSwift', for: 'Estimators in 18+ trades', takeoff: 'Point-and-click takeoff on PDF, CAD and image files; AI Auto Count and Auto Takeoff; your own assemblies, no built-in cost database', price: 'Essential $2,000 a year for one seat; Core $3,000 (Auto Takeoff)', trial: '14-day free trial, no card' },
    { tool: 'Buildertrend', for: 'Home builders, remodelers, commercial and specialty contractors', takeoff: 'Takeoffs from project plans flow into estimates; cost catalogs and a material and labor database', price: 'Quote; unlimited users and projects', trial: 'No trial mentioned' },
    { tool: 'Clear Estimates', for: 'Remodeling contractors', takeoff: 'No takeoff module; 12,000+ cost items for 350 US areas, updated quarterly; AI Estimator', price: 'Standard $79 a month ($59 billed annually); Pro $119 ($99)', trial: '30-day free trial' },
    { tool: 'Houzz Pro', for: 'Builders, remodelers and designers', takeoff: 'Estimates, takeoffs and proposals listed as features', price: 'Not shown on the page we read', trial: '“Try Houzz Pro for Free”, terms not stated' },
    { tool: 'Procore Estimating', for: 'Contractors on Procore', takeoff: 'Takeoff from 2D and 3D drawings with AI area detection and symbol counts; proposals', price: 'Not shown', trial: 'Free trial mentioned' },
    { tool: 'Trimble WinEst', for: 'Contractors, large and small', takeoff: 'Quantity takeoff and database-driven cost estimating from your historical costs', price: 'Not shown; sales contact', trial: 'Demo' },
  ],
  sections: [
    {
      id: 'what-it-does',
      heading: 'What construction estimating software does',
      paragraphs: [
        'Estimating starts with takeoff: measuring lengths, areas, counts and volumes from the plans. The software then applies material and labor costs, from a built-in database, your own cost catalog or assemblies you set up, adds markup, and produces the bid or proposal. Newer tools use AI to count symbols and detect areas on drawings, which saves the most time on large plan sets.',
      ],
    },
    {
      id: 'takeoff',
      heading: 'Takeoff-first tools: STACK and PlanSwift',
      paragraphs: [
        'STACK is fully cloud-based. It measures linear, area, count and volume quantities, auto-counts symbols with AI, overlays drawing versions, and includes regional material and labor cost data with trade-specific assemblies. Its takeoff and estimating plan starts as low as $299 per user a month, and a new account gets seven days of Pro features before falling back to a limited free plan.',
        'PlanSwift is takeoff software for estimators across more than 18 trades. You measure areas, lengths and counts on PDF, CAD and image files, and its Takeoff BOOST AI tools find every match of a symbol across the plans. It does not describe a built-in cost database; you add material, labor and waste assemblies and send bids to Excel or your estimating system. Essential is $2,000 a year for one seat ($1,500 per seat for two or more) and Core is $3,000 ($2,500), with a 14-day free trial.',
      ],
    },
    {
      id: 'builders',
      heading: 'For builders and remodelers: Buildertrend, Clear Estimates and Houzz Pro',
      paragraphs: [
        'Buildertrend is an all-in-one platform for home builders and remodelers: takeoffs from project plans flow into estimates, estimates become proposals without re-entering data, and the same system runs projects and financials. It quotes prices after a sales call and includes unlimited users and projects.',
        'Clear Estimates is built for remodeling jobs such as kitchens, baths, additions and decks. It has no takeoff module; instead it uses templates and more than 12,000 cost items with material and labor rates for 350 US areas, updated quarterly, plus an AI Estimator that drafts estimates from a description. Branded proposals include e-signature, and it runs in a browser on Mac, PC, iPhone, iPad and Android. Standard is $79 a month or $59 billed annually, Pro is $119 or $99, and every plan starts with a 30-day free trial.',
        'Houzz Pro lists estimates, takeoffs and proposals for builders and remodelers, with iOS and Android apps and a free try option; its price was not on the page we read.',
      ],
    },
    {
      id: 'platforms',
      heading: 'Inside a construction platform: Procore and Trimble',
      paragraphs: [
        'Procore Estimating does takeoff from 2D and 3D drawings with AI that detects areas and counts symbols, lets you adjust material prices, labor and margins, and produces proposals inside Procore. Trimble WinEst serves quantity takeoff and cost estimating for contractors and builds early estimates from your historical cost data. Neither shows a price.',
      ],
    },
    {
      id: 'choose',
      heading: 'How to choose',
      bullets: [
        'Mostly measuring plans: start with takeoff software, PlanSwift or STACK.',
        'Want built-in cost data: STACK’s regional cost data, or Clear Estimates for remodeling.',
        'Remodeling and residential jobs without full plan sets: Clear Estimates or Buildertrend.',
        'Already on Procore: Procore Estimating keeps estimates with the project.',
        'Specialty trade bids: see our electrical, plumbing, HVAC, roofing and painting estimating guides.',
      ],
    },
  ],
  nextSteps: [
    { href: '/guides/free-estimating-software', label: 'free estimating software', text: 'If you need a free option first, see' },
    { href: '/by-industry/general-contractor', label: 'general contractor software', text: 'To run jobs after you win them, see' },
    { href: '/guides/job-costing-software-for-contractors', label: 'job costing software', text: 'To compare estimates with actual costs, see' },
  ],
  faqs: [
    { question: 'What is the best construction estimating software?', answer: 'It depends on how you bid. For takeoff from plans, PlanSwift and STACK are the takeoff-first tools; for remodeling estimates with built-in cost data, Clear Estimates; for builders who want estimates and project management together, Buildertrend; and for Procore users, Procore Estimating.' },
    { question: 'How much does construction estimating software cost?', answer: 'Published prices we found: PlanSwift from $2,000 a year for one seat, STACK takeoff and estimating as low as $299 per user a month, and Clear Estimates from $79 a month ($59 billed annually). Buildertrend, Houzz Pro, Procore and Trimble WinEst quote prices or do not show them.' },
    { question: 'Is there free construction estimating software?', answer: 'STACK has a limited free plan after its seven-day trial of Pro features, and PlanSwift and Clear Estimates offer free trials. Our free estimating software guide covers the free options in detail.' },
    { question: 'What is takeoff in construction estimating?', answer: 'Takeoff is measuring quantities from the plans: lengths of wall or pipe, areas of flooring or roofing, counts of fixtures and volumes of concrete. Estimating software then prices those quantities with material and labor costs.' },
    { question: 'Does construction estimating software include material prices?', answer: 'Some do. STACK includes regional material and labor cost data, and Clear Estimates includes more than 12,000 cost items for 350 US areas. PlanSwift relies on assemblies and costs you add.' },
  ],
  bottomLineTitle: 'Bottom line on construction estimating software',
  bottomLine:
    'Pick by how you bid: PlanSwift or STACK for takeoff from plans, Clear Estimates for remodeling estimates with built-in costs, Buildertrend for builders who want estimating and project management in one system, and Procore Estimating if you already run projects in Procore.',
  footerLinks: [
    { href: '/guides/free-estimating-software', label: 'Free estimating software' },
    { href: '/guides/electrical-estimating-software', label: 'Electrical estimating' },
    { href: '/guides', label: 'All guides' },
  ],
  sources: [
    { name: 'STACK', url: 'https://www.stackct.com/', checked: '2026-12-05' },
    { name: 'STACK pricing', url: 'https://www.stackct.com/pricing/', checked: '2026-12-05' },
    { name: 'STACK FAQ (trial and free plan)', url: 'https://www.stackct.com/faq/', checked: '2026-12-05' },
    { name: 'PlanSwift', url: 'https://www.planswift.com/', checked: '2026-12-05' },
    { name: 'PlanSwift pricing', url: 'https://www.planswift.com/pricing', checked: '2026-12-05' },
    { name: 'Buildertrend construction estimating', url: 'https://www.buildertrend.com/construction-estimating-software/', checked: '2026-12-05' },
    { name: 'Buildertrend pricing', url: 'https://buildertrend.com/pricing/', checked: '2026-12-05' },
    { name: 'Clear Estimates', url: 'https://www.clearestimates.com/', checked: '2026-12-05' },
    { name: 'Clear Estimates pricing', url: 'https://www.clearestimates.com/pricing', checked: '2026-12-05' },
    { name: 'Houzz Pro', url: 'https://pro.houzz.com/pro', checked: '2026-12-05' },
    { name: 'Procore Estimating', url: 'https://www.procore.com/estimating', checked: '2026-12-05' },
    { name: 'Trimble WinEst', url: 'https://www.trimble.com/en/products/winest', checked: '2026-12-05' },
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

export default function ConstructionEstimatingSoftwarePage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
