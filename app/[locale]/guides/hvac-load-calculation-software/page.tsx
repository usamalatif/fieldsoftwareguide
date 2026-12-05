import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/hvac-load-calculation-software: targets "hvac load calculation software" (DataForSEO US
 * 880/mo, KD 14 to 17) and "free hvac load calculation" (260); keyword research 2026-12-05. The
 * informational head term "hvac load calculation" (3,600, KD 17) and "manual j load calculation"
 * (480) belong to /guides/hvac-load-calculation, which explains the method and links here for tools.
 *
 * Scope: Manual J and commercial load calculation. Duct design, equipment selection and drawings are
 * on /guides/hvac-design-software. Sources: ACCA's technical manuals and approved software pages and
 * each vendor's own site, read 2026-12-05. Currency is named only where the vendor names it
 * (Wrightsoft states USD; Carrier shows "US"). Nothing tested hands-on.
 */

const PATH = '/guides/hvac-load-calculation-software'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = {
  path: PATH,
  title: 'HVAC Load Calculation Software: Manual J Tools and Prices (2026)',
  description:
    'Compare HVAC load calculation software from vendor sites: Wrightsoft, Elite Rhvac, CoolCalc, Kwik Model and free calculators, with ACCA status and prices.',
  crumbs: [
    { name: 'Home', href: '/' },
    { name: 'Guides', href: '/guides' },
    { name: 'HVAC load calculation software', href: PATH },
  ],
  h1Lead: 'HVAC load calculation software',
  h1Tail: 'Manual J tools, ACCA status and prices',
  heroLine:
    'Which tools calculate residential Manual J and commercial loads, whether ACCA lists them, what they cost and where they run, from ACCA and each vendor’s own site, checked December 5, 2026.',
  answer:
    'For residential Manual J, ACCA’s approved software list includes Wrightsoft Right-J, Elite Rhvac, Cool Calc, EnergyGauge and several others. Elite Rhvac is the one sold as a permanent desktop license ($599, with no annual fee) or online ($239 a year). Wrightsoft Right-Suite Universal is $900 a year (USD) and bundles Right-J with duct design and drawing. CoolCalc runs in a browser for $50 per user a month or $45 per project. For commercial buildings, Carrier HAP lists $1,995 (US) and Trane TRACE 3D Plus is an annual SaaS package. Free web calculators exist, but the one we checked says it is not accredited.',
  tableHeading: 'HVAC load calculation software compared',
  tableNote:
    'From each vendor’s own pages and ACCA’s approved software list, checked December 5, 2026. Not a hands-on test. Prices are shown as each vendor shows them.',
  columns: [
    { key: 'tool', label: 'Tool' },
    { key: 'does', label: 'Load calculation' },
    { key: 'acca', label: 'ACCA approved list' },
    { key: 'price', label: 'Published price' },
    { key: 'platform', label: 'Platform' },
  ],
  rows: [
    { tool: 'Wrightsoft Right-Suite Universal', does: 'Residential Manual J (Right-J) with Manual D duct design, drawing, proposals and energy analysis in one package', acca: 'Right-J8 (Manual J) and Right-D (Manual D) listed', price: '$900 a year, USD (residential package); Right-J Mobile block loads $150 a year', platform: 'Windows; Right-J Mobile is cloud based' },
    { tool: 'Elite Rhvac', does: 'Residential Manual J, block and room by room, plus Manual D and S', acca: 'Rhvac listed for Manual J', price: 'Desktop $599 permanent license, no annual fee; Rhvac Online $239 a year', platform: 'Desktop on Windows; Online in any browser, including iPad' },
    { tool: 'Elite Chvac', does: 'Commercial heating and cooling loads (ASHRAE based)', acca: 'Not a Manual J tool', price: '$299 to $1,499 by number of rooms', platform: 'Not stated' },
    { tool: 'CoolCalc', does: 'Residential Manual J, S and D in the browser', acca: 'Cool Calc Manual J listed', price: '$50 per user a month (Pro) or $45 per project; pay to see Manual J results', platform: 'Any modern browser; optional LiDAR scan app for iPhone and iPad Pro' },
    { tool: 'Kwik Model 3D (EAGLE)', does: '3D house model with Manual J through EnergyGauge Loads, equipment selection and duct design', acca: 'Uses EnergyGauge, which ACCA lists', price: 'Not shown on the home page; 30-day free trial', platform: 'Not stated' },
    { tool: 'Carrier HAP', does: 'Commercial system sizing and peak loads (ASHRAE heat balance) plus hourly energy simulation', acca: 'Not a Manual J tool', price: '$1,995 US / $2,445 CAN license, with updates and support', platform: 'Not stated' },
    { tool: 'Trane TRACE 3D Plus', does: 'Commercial load design and energy analysis on the EnergyPlus engine', acca: 'Not a Manual J tool', price: 'Not shown; SaaS package with annual renewals', platform: 'Not stated; trial download' },
    { tool: 'LoadCalc.net', does: 'Free whole-house block load calculator based on Manual J', acca: 'Not listed; site says it has not been accredited', price: 'Free to use', platform: 'Web' },
  ],
  sections: [
    {
      id: 'manual-j',
      heading: 'What Manual J is, and why ACCA approval matters',
      paragraphs: [
        'ACCA publishes the residential design standards: Manual J calculates heating and cooling loads for single-family homes and small multi-unit buildings, Manual S guides equipment selection, and Manual D covers duct design. Manual N is the commercial load procedure. ACCA says only software it approves complies with its design standards and meets building code requirements, so check the approved list before you rely on a report for a permit.',
        'ACCA’s Manual J list includes Wrightsoft Right-J8, Elite Rhvac, Adtek Acculoads, EnergyGauge from the Florida Solar Energy Center, Carmelsoft HVAC ResLoad-J, Avenir HeatCAD and LoopCAD MJ8 editions, Cool Calc, Conduit Tech, Amply Energy and Zero Homes. Wrightsoft Right-J Mobile and CalcuNow MJ8-Calc are listed for block loads only.',
      ],
    },
    {
      id: 'residential',
      heading: 'Residential tools: one-time license, subscription or per project',
      paragraphs: [
        'Among the residential tools we checked, Elite Rhvac is the one that states a permanent desktop license: $599 for Rhvac 10 with no annual fee, or $999 bundled with Drawing Board and Graphic Manual D Ductsize. Rhvac Online costs $239 a year and runs on any device with internet, but has no drawing or bill of materials. Elite offers a functional Windows demo, and Rhvac Online is free for a week and then demo limited.',
        'Wrightsoft sells Right-Suite Universal as an annual subscription: $900 a year in USD for the US residential package, which includes Right-J, Right-D, Right-Draw, Right-Proposal and energy tools. Its cloud Right-J Mobile ($150 a year) does block loads only, and Right-Mobile Consultant ($300 a year) adds equipment selection and in-home selling.',
        'CoolCalc runs in the browser on a Mac, PC, phone or tablet. Pro is $50 per user a month for unlimited Manual J, S and D, or Personal is $45 per project, and you pay before you see Manual J results. Kwik Model 3D EAGLE builds a 3D model of the house and runs Manual J through EnergyGauge Loads, with a 30-day free trial.',
      ],
    },
    {
      id: 'commercial',
      heading: 'Commercial load calculation',
      paragraphs: [
        'Commercial buildings use different methods. Elite Chvac calculates ASHRAE based commercial loads, priced by number of rooms from $299 for 2 rooms to $1,499 unlimited. Carrier’s Hourly Analysis Program sizes systems, calculates peak loads by the ASHRAE heat balance method and runs hourly energy simulations, at $1,995 (US) under a license that includes updates and support. Trane TRACE 3D Plus does load design and energy analysis on EnergyPlus and is sold as a SaaS package with annual renewals; its price is not shown. Wrightsoft sells a commercial-only package at $900 a year and commercial load add-ons from $250.',
      ],
    },
    {
      id: 'free',
      heading: 'Free HVAC load calculation',
      paragraphs: [
        'LoadCalc.net is a free web calculator for whole-house block loads based on Manual J, run by an HVAC contractor. It warns that it has not been accredited by any organization and gives no guarantee of accuracy, so use it for a quick estimate, not a permit. For an approved report at low cost, CoolCalc’s $45 per-project option and Elite’s free demos are the cheapest paths we found.',
      ],
    },
    {
      id: 'choose',
      heading: 'How to choose',
      bullets: [
        'Permit work: pick a tool on ACCA’s approved list for the manual you need.',
        'Occasional jobs: a per-project or online option (CoolCalc Personal, Rhvac Online) costs less than a yearly suite.',
        'Daily design and proposals: a full suite such as Right-Suite Universal or Rhvac with Drawing Board adds duct design and drawings.',
        'Commercial buildings: Chvac, Carrier HAP or Trane TRACE 3D Plus, not a Manual J tool.',
        'Mac users: check for a web version (Rhvac Online, CoolCalc), since the desktop tools we checked list Windows.',
      ],
    },
  ],
  nextSteps: [
    { href: '/guides/hvac-design-software', label: 'HVAC design software', text: 'For duct design, equipment selection and drawings, see' },
    { href: '/by-industry/hvac', label: 'HVAC field service software', text: 'To run the jobs once the system is sold, see' },
    { href: '/guides/flat-rate-pricing-software', label: 'flat rate pricing software', text: 'For pricing replacement and repair work, see' },
  ],
  faqs: [
    { question: 'What is the best HVAC load calculation software?', answer: 'For residential permits, choose software on ACCA’s approved Manual J list. Elite Rhvac suits buyers who want a one-time license ($599), Wrightsoft Right-Suite Universal suits designers who want loads, ducts and drawings in one yearly package ($900, USD), and CoolCalc suits occasional users who want a browser tool ($45 per project or $50 a month).' },
    { question: 'Is there free HVAC load calculation software?', answer: 'LoadCalc.net is a free web block load calculator, but it says it has not been accredited by any organization. Elite and Wrightsoft offer free demos, Rhvac Online is free for a week, and Kwik Model has a 30-day trial.' },
    { question: 'What is a Manual J load calculation?', answer: 'Manual J is ACCA’s standard for calculating heating and cooling loads for single-family homes and small multi-unit buildings. It sizes the system before equipment is chosen with Manual S and ducts are designed with Manual D.' },
    { question: 'Does ACCA approve load calculation software?', answer: 'Yes. ACCA keeps an approved software list and says only approved software complies with its design standards and meets building code requirements. Its Manual J list includes Wrightsoft Right-J8, Elite Rhvac, Cool Calc, EnergyGauge and others.' },
    { question: 'Can I do a load calculation on an iPad or Mac?', answer: 'Use a web tool. Rhvac Online runs on iPads, tablets, computers and phones, and CoolCalc runs in any modern browser on a Mac, PC, phone or tablet. The desktop versions of Rhvac and Wrightsoft Right-Suite Universal are Windows programs.' },
  ],
  bottomLineTitle: 'Bottom line on HVAC load calculation software',
  bottomLine:
    'Start from ACCA’s approved list. Elite Rhvac is the one-time license option, Wrightsoft Right-Suite Universal the yearly all-in-one suite, and CoolCalc the browser tool priced per project or per month. Commercial work needs Chvac, Carrier HAP or Trane TRACE 3D Plus.',
  footerLinks: [
    { href: '/guides/hvac-design-software', label: 'HVAC design software' },
    { href: '/by-industry/hvac', label: 'HVAC software' },
    { href: '/guides', label: 'All guides' },
  ],
  sources: [
    { name: 'ACCA technical manuals (Manual J, S, D, N)', url: 'https://www.acca.org/standards/technical-manuals', checked: '2026-12-05' },
    { name: 'ACCA approved software', url: 'https://www.acca.org/standards/approved-software', checked: '2026-12-05' },
    { name: 'Wrightsoft home (ACCA Manual J, S and D)', url: 'https://www.wrightsoft.com/', checked: '2026-12-05' },
    { name: 'Wrightsoft residential package (modules, $900 yearly, USD)', url: 'https://www.wrightsoft.com/product/wrightsoft-residential/', checked: '2026-12-05' },
    { name: 'Wrightsoft store (annual subscription fees in USD)', url: 'https://www.wrightsoft.com/store/', checked: '2026-12-05' },
    { name: 'Wrightsoft Right-J Mobile', url: 'https://www.wrightsoft.com/product/right-j-mobile/', checked: '2026-12-05' },
    { name: 'Elite Software Rhvac (prices, trial, platforms)', url: 'https://www.elitesoft.com/web/hvacr/elite_rhvacw_info.html', checked: '2026-12-05' },
    { name: 'Elite Software Chvac', url: 'https://www.elitesoft.com/web/hvacr/chvacx.html', checked: '2026-12-05' },
    { name: 'CoolCalc (plans, platforms)', url: 'https://coolcalc.com/', checked: '2026-12-05' },
    { name: 'Kwik Model 3D', url: 'https://www.kwikmodel.com/', checked: '2026-12-05' },
    { name: 'Carrier Hourly Analysis Program (HAP)', url: 'https://www.carrier.com/commercial/en/us/software/hvac-system-design/hourly-analysis-program/', checked: '2026-12-05' },
    { name: 'Trane TRACE 3D Plus', url: 'https://www.trane.com/commercial/north-america/us/en/products-systems/design-and-analysis-tools/trane-design-tools/trace-3d-plus-load-design.html', checked: '2026-12-05' },
    { name: 'LoadCalc.net', url: 'https://www.loadcalc.net/', checked: '2026-12-05' },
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

export default function HvacLoadCalculationSoftwarePage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
