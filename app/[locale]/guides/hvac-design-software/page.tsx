import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/hvac-design-software: targets "hvac design software" (DataForSEO US 390/mo, KD 0 to 8) and
 * close variants; keyword research 2026-12-05.
 *
 * Scope: duct design (Manual D), equipment selection (Manual S), drawings and commercial system
 * design. Load calculation (Manual J) detail stays on /guides/hvac-load-calculation-software. Sources:
 * ACCA and each vendor's own site, read 2026-12-05. Currency is named only where the vendor names it.
 * Nothing tested hands-on.
 */

const PATH = '/guides/hvac-design-software'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = {
  path: PATH,
  title: 'HVAC Design Software (2026): Duct Design, Drawings and Prices',
  description:
    'Compare HVAC design software from vendor sites: duct design, equipment selection and drawings in Wrightsoft, Elite, CoolCalc, Kwik Model, Carrier and Trane.',
  crumbs: [
    { name: 'Home', href: '/' },
    { name: 'Guides', href: '/guides' },
    { name: 'HVAC design software', href: PATH },
  ],
  h1Lead: 'HVAC design software',
  h1Tail: 'duct design, equipment selection and drawings',
  heroLine:
    'Which tools design ducts, select equipment and draw the system, what ACCA lists, and what each costs, from ACCA and each vendor’s own site, checked December 5, 2026.',
  answer:
    'HVAC design software covers what comes after the load calculation: duct design (ACCA Manual D), equipment selection (Manual S) and drawings. For homes, Wrightsoft Right-Suite Universal bundles Right-D duct design, Right-Draw and proposals for $900 a year (USD), Elite pairs Rhvac with Drawing Board and Graphic Manual D Ductsize for $999, CoolCalc covers Manual J, S and D in the browser from $50 per user a month, and Kwik Model 3D KESTREL designs ducts on a 3D model. For commercial systems, Carrier HAP ($1,995 US) and Trane TRACE 3D Plus (annual SaaS) handle system sizing and energy analysis.',
  tableHeading: 'HVAC design software compared',
  tableNote:
    'From each vendor’s own pages and ACCA’s approved software list, checked December 5, 2026. Not a hands-on test. Prices are shown as each vendor shows them.',
  columns: [
    { key: 'tool', label: 'Tool' },
    { key: 'design', label: 'Design features' },
    { key: 'acca', label: 'ACCA Manual D list' },
    { key: 'price', label: 'Published price' },
    { key: 'focus', label: 'Focus and platform' },
  ],
  rows: [
    { tool: 'Wrightsoft Right-Suite Universal', design: 'Right-D duct design, Right-Draw drawing, Right-Proposal, radiant and geothermal loop design, high velocity, duct balancing; Right-CAD 3D add-on', acca: 'Right-D listed', price: '$900 a year, USD; Right-CAD add-on $250 a year', focus: 'Residential and commercial packages; Windows' },
    { tool: 'Elite Drawing Board + Graphic Manual D Ductsize', design: 'Duct sizing for round and rectangular ducts by four methods, supply and return, high velocity, static pressure loss', acca: 'Elite Ductsize listed', price: 'Ductsize $199 (needs Rhvac and Drawing Board); Rhvac 10 with both $999', focus: 'Residential; Windows desktop' },
    { tool: 'CoolCalc', design: 'Manual J, S and D in one browser tool', acca: 'Cool Calc listed', price: '$50 per user a month (Pro) or $45 per project', focus: 'Residential; any modern browser' },
    { tool: 'Kwik Model 3D KESTREL', design: '3D duct design and sizing using room loads from other programs (EAGLE adds loads and equipment selection)', acca: 'Not stated for KESTREL', price: 'Not shown on the home page; 30-day free trial', focus: 'Residential; platform not stated' },
    { tool: 'Elite Chvac', design: 'Commercial loads with runout and main trunk duct sizing and equipment selection from ARI and GAMA databases', acca: 'Not a Manual D tool', price: '$299 to $1,499 by number of rooms', focus: 'Commercial; platform not stated' },
    { tool: 'Carrier HAP', design: '3D building model, system sizing for RTU, VRF and heat pumps, airflow and coil reports, plant modeling, hourly energy simulation', acca: 'Not a Manual D tool', price: '$1,995 US / $2,445 CAN license', focus: 'Commercial; platform not stated' },
    { tool: 'Trane TRACE 3D Plus', design: 'Load design, energy and economic analysis, up to 20 alternatives, ASHRAE 90.1 and LEED wizard', acca: 'Not a Manual D tool', price: 'Not shown; SaaS with annual renewals', focus: 'Commercial; trial download' },
  ],
  sections: [
    {
      id: 'what-it-covers',
      heading: 'What HVAC design software covers',
      paragraphs: [
        'ACCA’s residential design sequence starts with the Manual J load, then Manual S for choosing equipment and Manual D for duct design. ACCA says to confirm that design software is approved as compliant with its standards. Its Manual D list includes Wrightsoft Right-D, Elite Ductsize, Adtek Accuduct, Cool Calc and EnergyGauge. Our load calculation guide covers the Manual J step in detail.',
      ],
    },
    {
      id: 'residential',
      heading: 'Residential duct design and drawing',
      paragraphs: [
        'Wrightsoft’s Right-Suite Universal is the broadest single package we checked: its US residential package ($900 a year, USD) includes Right-J loads, Right-D duct design, Right-Draw, Right-Proposal, radiant and geothermal loop design, high-velocity design and energy tools, and Right-CAD adds 3D design for $250 a year. It runs on Windows.',
        'Elite splits the job into parts. Graphic Manual D Ductsize ($199) sizes round and rectangular ducts by four methods and reports static pressure loss, but needs active Rhvac and Drawing Board licenses; Rhvac 10 with Drawing Board and Ductsize is $999 as a desktop bundle. CoolCalc puts Manual J, S and D in one browser tool for $50 per user a month or $45 per project. Kwik Model 3D KESTREL designs and sizes ducts on a 3D model of the house using loads from another program, with a 30-day free trial.',
      ],
    },
    {
      id: 'commercial',
      heading: 'Commercial system design',
      paragraphs: [
        'Commercial design tools combine loads, system sizing and energy analysis. Carrier HAP builds a 3D model, sizes rooftop, VRF and heat pump systems, models chiller and boiler plants and runs hourly energy simulations, at $1,995 (US). Trane TRACE 3D Plus runs on EnergyPlus, compares up to 20 alternatives and includes an ASHRAE 90.1 and LEED compliance wizard; it is sold as a SaaS package with annual renewals and no price shown. Elite Chvac adds duct sizing and equipment selection to commercial loads, priced by number of rooms.',
      ],
    },
    {
      id: 'choose',
      heading: 'How to choose',
      bullets: [
        'Residential permits: pick a Manual D tool on ACCA’s list (Right-D, Elite Ductsize, Cool Calc).',
        'One package for loads, ducts, drawings and proposals: Wrightsoft Right-Suite Universal.',
        'A permanent license instead of a subscription: Elite’s desktop bundle at $999.',
        'Browser access from any device: CoolCalc.',
        'Commercial buildings and energy code work: Carrier HAP or Trane TRACE 3D Plus.',
      ],
    },
  ],
  nextSteps: [
    { href: '/guides/hvac-load-calculation-software', label: 'HVAC load calculation software', text: 'For Manual J tools and free calculators, see' },
    { href: '/guides/commercial-hvac-software', label: 'commercial HVAC software', text: 'To run commercial service work, see' },
    { href: '/by-industry/hvac', label: 'HVAC field service software', text: 'To schedule and invoice installs, see' },
  ],
  faqs: [
    { question: 'What is HVAC design software?', answer: 'It is software for designing a heating and cooling system after the load is known: duct design (ACCA Manual D), equipment selection (Manual S) and drawings. Many suites, such as Wrightsoft Right-Suite Universal, also include the Manual J load calculation.' },
    { question: 'What is the best HVAC duct design software?', answer: 'For residential permits, use a tool on ACCA’s Manual D list, such as Wrightsoft Right-D, Elite Ductsize or Cool Calc. Wrightsoft bundles Right-D with drawing and proposals for $900 a year (USD); Elite sells Ductsize for $199 alongside Rhvac and Drawing Board.' },
    { question: 'Is there free HVAC design software?', answer: 'We did not find a free professional design tool on the vendor sites we checked. Elite and Wrightsoft offer free demos, Kwik Model has a 30-day trial, Trane offers a TRACE 3D Plus trial download, and Carrier offers a free trial request for HAP.' },
    { question: 'Which HVAC design software works on a Mac?', answer: 'CoolCalc runs in any modern browser on a Mac. The desktop design tools we checked, Wrightsoft Right-Suite Universal and Elite’s desktop programs, are Windows programs; the others do not state platforms on the pages we read.' },
    { question: 'What software do commercial HVAC engineers use for design?', answer: 'Commercial tools include Carrier HAP, which sizes systems and runs hourly energy simulations ($1,995 US), Trane TRACE 3D Plus, an annual SaaS package for load design and energy analysis, and Elite Chvac for commercial loads with duct sizing.' },
  ],
  bottomLineTitle: 'Bottom line on HVAC design software',
  bottomLine:
    'For homes, Wrightsoft Right-Suite Universal is the all-in-one yearly suite, Elite’s desktop bundle is the permanent license option, and CoolCalc is the browser tool. For commercial systems, compare Carrier HAP and Trane TRACE 3D Plus.',
  footerLinks: [
    { href: '/guides/hvac-load-calculation-software', label: 'HVAC load calculation software' },
    { href: '/by-industry/hvac', label: 'HVAC software' },
    { href: '/guides', label: 'All guides' },
  ],
  sources: [
    { name: 'ACCA technical manuals (Manual J, S, D)', url: 'https://www.acca.org/standards/technical-manuals', checked: '2026-12-05' },
    { name: 'ACCA approved software (Manual D list)', url: 'https://www.acca.org/standards/approved-software', checked: '2026-12-05' },
    { name: 'Wrightsoft residential package (modules, $900 yearly, USD)', url: 'https://www.wrightsoft.com/product/wrightsoft-residential/', checked: '2026-12-05' },
    { name: 'Wrightsoft store (Right-CAD, commercial add-ons; prices in USD)', url: 'https://www.wrightsoft.com/store/', checked: '2026-12-05' },
    { name: 'Elite Software Graphic Manual D Ductsize', url: 'https://www.elitesoft.com/web/hvacr/elite_manualdductsize_info.html', checked: '2026-12-05' },
    { name: 'Elite Software Rhvac (bundles)', url: 'https://www.elitesoft.com/web/hvacr/elite_rhvacw_info.html', checked: '2026-12-05' },
    { name: 'Elite Software Chvac', url: 'https://www.elitesoft.com/web/hvacr/chvacx.html', checked: '2026-12-05' },
    { name: 'CoolCalc', url: 'https://coolcalc.com/', checked: '2026-12-05' },
    { name: 'Kwik Model 3D (EAGLE and KESTREL)', url: 'https://www.kwikmodel.com/', checked: '2026-12-05' },
    { name: 'Carrier Hourly Analysis Program (HAP)', url: 'https://www.carrier.com/commercial/en/us/software/hvac-system-design/hourly-analysis-program/', checked: '2026-12-05' },
    { name: 'Trane TRACE 3D Plus', url: 'https://www.trane.com/commercial/north-america/us/en/products-systems/design-and-analysis-tools/trane-design-tools/trace-3d-plus-load-design.html', checked: '2026-12-05' },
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

export default function HvacDesignSoftwarePage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
