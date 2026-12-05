import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/roofing-estimating-software: targets "roofing estimating software", "roofing estimator
 * software" (DataForSEO US 170/mo each, KD 14, CPC about $59) and "roofing estimate(s) software"
 * (110/mo each); keyword research 2026-12-05.
 *
 * Scope: measurement reports, estimates and proposals for roofers. Running roofing jobs stays on
 * /by-industry/roofing. Sources: each vendor's own pricing or product page, read 2026-12-05. Roofr's
 * Measure+ price showed inconsistently and is not stated. Not included: JobNimbus and SumoQuote
 * (pricing page 403), Xactimate (page returned no content). Nothing tested hands-on.
 */

const PATH = '/guides/roofing-estimating-software'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = {
  path: PATH,
  title: 'Roofing Estimating Software (2026): 6 Tools, Reports and Prices',
  description:
    'Compare roofing estimating software from vendor sites: Roofr, RoofSnap, AccuLynx, HOVER, EagleView and Leap, with measurement report and plan prices.',
  crumbs: [
    { name: 'Home', href: '/' },
    { name: 'Guides', href: '/guides' },
    { name: 'Roofing estimating software', href: PATH },
  ],
  h1Lead: 'Roofing estimating software',
  h1Tail: 'measurement reports, estimates and proposals compared',
  heroLine:
    'How each tool measures the roof, builds the estimate and orders materials, with plan and per-report prices, from each vendor’s own site, checked December 5, 2026.',
  answer:
    'Roofing estimating software turns roof measurements into a priced estimate and proposal. Roofr has a free Starter plan with measurement reports from $19 each and paid plans from $209 a month billed yearly; RoofSnap sells reports from $13 each pay-as-you-go and subscriptions from $52 per user a month on an annual plan for 10 or more users; HOVER measures from phone photos, with the first three projects free and roof scans from $9 on its Pro plan. AccuLynx and Leap are roofing CRMs that order aerial measurements and build estimates, priced by quote, and EagleView sells roof measurement reports that feed estimating tools.',
  tableHeading: 'Roofing estimating software compared',
  tableNote:
    'From each vendor’s own pages, checked December 5, 2026. Not a hands-on test. Prices as shown; no currency named because the vendors do not name one.',
  columns: [
    { key: 'tool', label: 'Tool' },
    { key: 'measure', label: 'Measurements' },
    { key: 'estimate', label: 'Estimates and ordering' },
    { key: 'price', label: 'Published price' },
    { key: 'trial', label: 'Free plan or trial' },
  ],
  rows: [
    { tool: 'Roofr', measure: 'Measurement reports, pay per report: $19 on Starter, $13 on paid plans; DIY measuring on aerial imagery', estimate: 'Proposals, invoices, work orders, e-signature; material ordering with ABC Supply, QXO and SRS; Instant Estimator add-on', price: 'Essentials $249 a month ($209 billed yearly); Scale $349 ($299); unlimited users', trial: 'Starter $0, no time limit, 10 trial proposals' },
    { tool: 'RoofSnap', measure: 'Reports from $13 pay-as-you-go ($10 on subscription for Half Snap); draw-it-yourself measuring', estimate: 'Five good-better-best estimates; branded contracts and material orders on subscription', price: 'Monthly from $105 per user; annual from $52 per user (10+ users), $61 (5 to 9), $78 (2 to 4)', trial: '7-day free trial, no card' },
    { tool: 'AccuLynx', measure: 'Aerial measurement ordering in both plans', estimate: 'Estimates, contracts, invoicing, supplier ordering and a materials library', price: 'Quote; monthly subscription per license, no long-term contract', trial: 'Demo' },
    { tool: 'HOVER', measure: '3D model from phone photos: roof, wall and room dimensions', estimate: 'Estimates and material lists on Pro and above; Starter exports PDF and ESX', price: 'Pro $999 a year; Business $2,999 a year; roof scans $9 to $69 by plan and complexity', trial: 'First 3 projects free, no card' },
    { tool: 'EagleView', measure: 'Roof Report (3D model, pitch, areas, photos); walls and full house reports', estimate: 'Reports order into estimating software such as Xactimate', price: 'Not shown', trial: 'Not stated' },
    { tool: 'Leap', measure: 'EagleView connection', estimate: 'SalesPro builds in-home estimates, proposals, contracts and financing options; CRM runs the job', price: 'Not shown on the page we read', trial: '14-day free trial of Leap Essential' },
  ],
  sections: [
    {
      id: 'how',
      heading: 'How roofing estimating software works',
      paragraphs: [
        'Every roofing estimate starts with measurements: roof area, pitch, facets, ridges, valleys and eaves. Many roofers buy a measurement report or measure from aerial images or phone photos instead of climbing the roof for every quote. The software applies your material and labor prices to those measurements, offers good-better-best options, and sends a proposal the homeowner signs online. Many tools also send the material order to a supplier.',
      ],
    },
    {
      id: 'reports',
      heading: 'Measurement reports: what each one costs',
      paragraphs: [
        'Roofr charges per report on every plan: $19 on the free Starter plan and $13 on paid plans, with faster delivery on higher plans. RoofSnap sells reports from $13 pay-as-you-go, with lower per-report prices on a subscription. HOVER builds a 3D model from phone photos; a roof scan costs $29 to $69 on Starter depending on complexity, $9 to $49 on Pro ($999 a year), or a flat $39 on Business ($2,999 a year), and the first three projects are free. EagleView sells Roof, Walls and Full House reports and does not show prices on its product page.',
      ],
    },
    {
      id: 'platforms',
      heading: 'Estimating plus job management: Roofr, AccuLynx and Leap',
      paragraphs: [
        'Roofr combines reports with proposals, invoices, work orders and supplier ordering through ABC Supply, QXO and SRS, with unlimited users on every plan. Essentials is $249 a month or $209 billed yearly and Scale is $349 or $299, and the Instant Estimator website add-on is $149 a month or $125 billed yearly. AccuLynx includes aerial measurement ordering, estimates, contracts and supplier ordering in both its Pro and Elite plans, priced by quote per license with no long-term contract. Leap pairs a roofing CRM with SalesPro, an in-home sales app for estimates, proposals, contracts and financing, and connects to EagleView.',
      ],
    },
    {
      id: 'choose',
      heading: 'How to choose',
      bullets: [
        'Solo roofer or new business: Roofr’s free Starter plan, paying only for reports.',
        'Lowest report price and quick good-better-best estimates: RoofSnap.',
        'Measuring from the ground with a phone: HOVER.',
        'A full roofing CRM with production and supplier ordering: AccuLynx or Leap, by quote.',
        'Insurance work: check that the tool exports ESX files or connects to Xactimate, as HOVER and EagleView describe.',
      ],
    },
  ],
  nextSteps: [
    { href: '/by-industry/roofing', label: 'roofing software', text: 'To schedule crews and invoice roofing jobs, see' },
    { href: '/guides/construction-estimating-software', label: 'construction estimating software', text: 'For general takeoff and estimating, see' },
    { href: '/guides/contractor-financing-software', label: 'contractor financing software', text: 'To offer homeowners financing on roof replacements, see' },
  ],
  faqs: [
    { question: 'What is the best roofing estimating software?', answer: 'For a small roofing business, Roofr’s free Starter plan or RoofSnap’s pay-as-you-go reports are the lowest-cost starts. HOVER suits measuring from phone photos, and AccuLynx or Leap suit companies that want estimating inside a full roofing CRM.' },
    { question: 'How much does roofing estimating software cost?', answer: 'Roofr has a free Starter plan and paid plans from $209 a month billed yearly, plus $13 to $19 per report. RoofSnap reports start at $13, with subscriptions from $52 per user a month on an annual plan for 10 or more users. HOVER Pro is $999 a year. AccuLynx and Leap quote prices.' },
    { question: 'Is there free roofing estimating software?', answer: 'Roofr’s Starter plan is $0 a month with no time limit and includes 10 trial proposals, but measurement reports cost $19 each. HOVER’s first three projects are free, and RoofSnap has a 7-day free trial.' },
    { question: 'Do I need a measurement report for every roof estimate?', answer: 'No, but most estimating tools use one. You can measure yourself on aerial images in Roofr or RoofSnap, use phone photos in HOVER, or order a report from Roofr, RoofSnap, AccuLynx or EagleView.' },
    { question: 'Which roofing software orders materials from suppliers?', answer: 'Roofr lists material ordering with ABC Supply, QXO and SRS on all plans, AccuLynx includes supplier direct ordering, and RoofSnap includes material orders on its subscriptions.' },
  ],
  bottomLineTitle: 'Bottom line on roofing estimating software',
  bottomLine:
    'Start with Roofr’s free plan or RoofSnap’s pay-as-you-go reports, use HOVER if you measure from the ground, and get quotes from AccuLynx or Leap when you want estimating, production and supplier ordering in one roofing CRM.',
  footerLinks: [
    { href: '/by-industry/roofing', label: 'Roofing software' },
    { href: '/guides/free-estimating-software', label: 'Free estimating software' },
    { href: '/guides', label: 'All guides' },
  ],
  sources: [
    { name: 'Roofr pricing', url: 'https://roofr.com/pricing', checked: '2026-12-05' },
    { name: 'RoofSnap pricing', url: 'https://roofsnap.com/pricing/', checked: '2026-12-05' },
    { name: 'AccuLynx plan options', url: 'https://acculynx.com/plan-options/', checked: '2026-12-05' },
    { name: 'AccuLynx pricing', url: 'https://acculynx.com/pricing/', checked: '2026-12-05' },
    { name: 'HOVER pricing', url: 'https://hover.to/pricing/', checked: '2026-12-05' },
    { name: 'EagleView measurement reports', url: 'https://www.eagleview.com/product/measurement-reports/', checked: '2026-12-05' },
    { name: 'Leap', url: 'https://www.leaptodigital.com/', checked: '2026-12-05' },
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

export default function RoofingEstimatingSoftwarePage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
