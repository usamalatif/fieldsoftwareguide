import Link from 'next/link'
import { buildMetadata } from '@/lib/seo'
import { Breadcrumb } from '@/components/Breadcrumb'
import { AnswerBlock } from '@/components/AnswerBlock'
import { FAQSection } from '@/components/FAQSection'
import { CalloutBox } from '@/components/CalloutBox'
import { AuthorBio } from '@/components/AuthorBio'
import { RelatedPages } from '@/components/RelatedPages'
import { BreadcrumbJsonLd, FAQJsonLd, ArticleJsonLd } from '@/components/JsonLd'
import { articleDates } from '@/content/articles'

/**
 * /guides/landscape-design-software: targets "landscape design software" (DataForSEO, US,
 * 5,400/mo, KD 7) and "free landscape design software" (2,900/mo, KD 15), keyword research of
 * 2026-12-05.
 *
 * Every fact is from the vendor's own site, checked 2026-12-05. Prices are shown as the vendor
 * shows them: "$" with no currency named is not labelled USD; SketchUp states USD. Cyber Week
 * promotions that ended 2026-12-04 are not used; where a vendor showed only a promotional price
 * (PRO Landscape+), no price is given. Not included because their pages could not be read: iScape
 * (TLS error), Land F/X (403), Home Designer (product page 404; edition scope unverified).
 * Nothing installed or tested. DynaScape prices are from its pricing page (regular prices); its home
 * page showed different monthly figures on 2026-12-05, so the page tells readers to confirm.
 */

const PATH = '/guides/landscape-design-software'
// firstPublished is set on the day of the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Landscape Design Software: 6 Tools and Prices Checked (2026)'
const DESCRIPTION =
  'Landscape design software compared from vendor sites: Realtime Landscaping, DynaScape, VizTerra, SketchUp and more, with prices, platforms and free options.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'guides/landscape-design-software',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'Landscape design software', href: PATH },
]

type Tool = { name: string; price: string; model: string; platforms: string; design: string; forWhom: string }

const tools: Tool[] = [
  {
    name: 'Realtime Landscaping',
    price: 'Plus $149, Pro $279, Architect $599',
    model: 'One-time license, no subscription; upgrades optional',
    platforms: 'Windows 10 and 11 (Architect page); Mac not stated',
    design: 'Architect: 2D plan and 3D views with walkthroughs, design over a property photo, over 8,000 plants, material list exported to Excel, imports DWG, DXF and PDF',
    forWhom: 'Architect for landscape professionals; Plus and Pro aimed at homeowners and aspiring designers',
  },
  {
    name: 'DynaScape',
    price: 'Creator $96 a month; Design $127 a month or $1,599 a year; Manage360 from $176 a month or $2,497 a year, plus onboarding',
    model: 'Subscription, monthly or annual (Creator monthly only)',
    platforms: 'Creator is cloud based; desktop requirements not stated',
    design: 'Creator for sketching and design, Design for to-scale CAD drawings; Manage360 adds estimates, proposals, takeoffs, job costing, crew scheduling and QuickBooks',
    forWhom: 'Landscape architects, designers and contractors from solo to larger teams',
  },
  {
    name: 'VizTerra (Structure Studios)',
    price: '$97 a month, or $84 a month on an annual membership, per user',
    model: 'Subscription; Pool Studio and Vip3D cost more',
    platforms: 'Not stated on the pricing page',
    design: 'Hardscapes, landscapes and wood decks; automatic 2D to 3D, material calculations, permit plans and an asset library',
    forWhom: 'Landscape, hardscape, deck and outdoor living designers',
  },
  {
    name: 'SketchUp (Trimble)',
    price: 'Go $10.75 a month billed annually; Pro $399 a year; Studio $859 a year (USD, per user)',
    model: 'Subscription',
    platforms: 'Go on iPad and web; Pro on desktop; Studio Windows only',
    design: 'General 3D modeling; Pro adds LayOut 2D documentation and DWG compatibility. No landscape-specific features listed on the pricing page',
    forWhom: 'Designers who model in 3D across many kinds of projects',
  },
  {
    name: 'PRO Landscape+ (Drafix)',
    price: 'Regular price not stated outside a promotion',
    model: 'Subscription',
    platforms: 'PC; Mac with additional setup; free Companion App for iPad and Android',
    design: 'Photo imaging, CAD, 1-click proposals, 3D rendering and lighting design',
    forWhom: 'Contractors, designers, architects, garden centers and schools',
  },
  {
    name: 'Vectorworks Landmark',
    price: 'Not shown on the product page',
    model: 'Free trial and Buy Now; terms not stated',
    platforms: 'Not stated on the product page',
    design: '2D concepts and bubble diagrams to 3D site models, DWG import and export, cost and material takeoffs, water budgets',
    forWhom: 'Landscape design professionals',
  },
]

const cols: { key: keyof Omit<Tool, 'name'>; label: string }[] = [
  { key: 'price', label: 'Published price' },
  { key: 'model', label: 'Pricing model' },
  { key: 'platforms', label: 'Platforms' },
  { key: 'design', label: 'Design and estimating features' },
  { key: 'forWhom', label: 'Who the vendor says it is for' },
]

const faqs = [
  {
    question: 'What is the best landscape design software for contractors?',
    answer:
      'It depends on how you sell work. For a one-time cost with photo imaging and a material list, Realtime Landscaping Architect is $599. For CAD drawings tied to estimates and QuickBooks, DynaScape pairs Design ($127 a month on its pricing page) with Manage360 (from $176 a month plus an onboarding fee). For hardscape and deck 3D presentations, VizTerra is $97 a month or $84 on an annual membership.',
  },
  {
    question: 'Is there free landscape design software?',
    answer:
      'Free, full landscape design software from a professional vendor is rare. Realtime Landscaping, VizTerra and Vectorworks Landmark advertise free trials, and PRO Landscape+ includes a free companion app for its subscribers. Planner 5D has a free plan, but its pricing page describes a home planner and does not mention landscaping.',
  },
  {
    question: 'Does landscape design software work on a Mac?',
    answer:
      'Check each vendor. Realtime Landscaping Architect lists Windows 10 and 11. PRO Landscape+ runs on a PC and on a Mac with additional setup. SketchUp Go runs on iPad and the web, and DynaScape Creator is cloud based. VizTerra and Vectorworks do not state platforms on the pages we checked.',
  },
  {
    question: 'Can landscape design software create estimates?',
    answer:
      'Several can. Realtime Landscaping Architect builds a material list you can price and export to Excel, VizTerra lists material calculations, Vectorworks Landmark calculates construction costs and material takeoffs, and DynaScape Manage360 creates estimates and proposals with job costing.',
  },
  {
    question: 'Is a one-time license better than a subscription?',
    answer:
      'A one-time license, such as Realtime Landscaping at $149 to $599, costs less over several years if you do not need upgrades every year. Subscriptions such as DynaScape, VizTerra and SketchUp include updates while you pay and often add cloud access, but the cost recurs every month or year.',
  },
  {
    question: 'Do I still need field service software if I have design software?',
    answer:
      'Usually yes. Design software produces the plan, images and material list that win the job. Scheduling crews, recurring maintenance visits, invoicing and payments are handled by field service software. Of the tools here, only DynaScape Manage360 states a QuickBooks integration.',
  },
]

const sources = [
  { name: 'Realtime Landscaping (Idea Spectrum): editions and prices', url: 'https://www.ideaspectrum.com/', checked: '2026-12-05' },
  { name: 'Realtime Landscaping Architect: features and requirements', url: 'https://www.ideaspectrum.com/realtime-landscaping-architect/', checked: '2026-12-05' },
  { name: 'DynaScape: products', url: 'https://www.dynascape.com/', checked: '2026-12-05' },
  { name: 'DynaScape pricing', url: 'https://www.dynascape.com/pricing/', checked: '2026-12-05' },
  { name: 'Structure Studios: VizTerra, Pool Studio and Vip3D prices', url: 'https://www.structurestudios.com/', checked: '2026-12-05' },
  { name: 'SketchUp plans and pricing (USD)', url: 'https://sketchup.trimble.com/plans-and-pricing', checked: '2026-12-05' },
  { name: 'PRO Landscape+ (Drafix)', url: 'https://www.prolandscape.com/', checked: '2026-12-05' },
  { name: 'Vectorworks Landmark', url: 'https://www.vectorworks.net/landmark', checked: '2026-12-05' },
  { name: 'Planner 5D pricing (free plan)', url: 'https://planner5d.com/pricing', checked: '2026-12-05' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function LandscapeDesignSoftwarePage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="guides/landscape-design-software"
        datePublished={firstPublished}
        dateModified={contentUpdated}
        authorName="Usama Latif"
      />
      <BreadcrumbJsonLd items={crumbs} />
      <FAQJsonLd items={faqs} />

      <section className="hero-band">
        <div className="mx-auto max-w-[1100px] px-5 py-16 md:px-10 md:py-20">
          <Breadcrumb items={crumbs} />
          <h1 className="mt-4 max-w-[860px] text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white md:text-[46px]">
            Landscape design software: <span className="text-orange-400">6 tools and prices checked</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Prices, platforms and design features for landscape contractors and designers, from each
            vendor&rsquo;s own website, checked December 5, 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            Landscape design software falls into three groups. <strong>One-time licenses</strong>:
            Realtime Landscaping costs $149, $279 or $599 with no subscription, and its Architect edition
            designs over a photo of the property and exports a material list. <strong>Contractor
            subscriptions</strong>: DynaScape starts at $96 a month on its pricing page and links design to estimates and
            QuickBooks, and VizTerra is $97 a month, or $84 on an annual membership, for hardscape and deck
            3D designs. <strong>General 3D modelers</strong>: SketchUp Pro is $399 a year. Truly free
            professional tools are rare; most vendors offer a free trial instead.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Landscape design software compared</h2>
          <p className={SUB}>
            From each vendor&rsquo;s own pages on December 5, 2026, not a hands-on test. Prices are shown
            as each vendor shows them and exclude promotions; SketchUp is the only one that names USD.
          </p>

          <div className="hidden overflow-x-auto rounded-[18px] border border-slate-200 lg:block dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3">Tool</th>
                  {cols.map((c) => <th key={c.key} scope="col" className="p-3">{c.label}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {tools.map((t) => (
                  <tr key={t.name} className="align-top">
                    <th scope="row" className="p-3 font-semibold text-slate-900 dark:text-white">{t.name}</th>
                    {cols.map((c) => <td key={c.key} className="p-3">{t[c.key]}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-3.5 lg:hidden">
            {tools.map((t) => (
              <article key={t.name} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="text-[17px] font-bold text-slate-900 dark:text-white">{t.name}</h3>
                <dl className="mt-2 space-y-2 text-[14px] leading-[1.55]">
                  {cols.map((c) => (
                    <div key={c.key}>
                      <dt className="text-[12px] font-bold uppercase tracking-[0.06em] text-slate-400">{c.label}</dt>
                      <dd className="text-slate-700 dark:text-slate-300">{t[c.key]}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="realtime-landscaping">Realtime Landscaping</h2>
          <p>
            Idea Spectrum sells Realtime Landscaping as a one-time license: Plus at $149, Pro at $279 and
            Architect at $599, with no subscription and optional upgrades that it says are usually
            discounted. Architect, which it describes as software for landscape professionals, has 2D plan
            and 3D perspective views with walkthroughs, lets you design over a photo of the client&rsquo;s
            property, lists over 8,000 plants, and builds a project material list you can price and export
            to Excel for quotes. It imports DWG, DXF and PDF files and lists Windows 10 and 11. The site
            advertises a free trial and a 30-day money-back guarantee.
          </p>

          <h2 id="dynascape">DynaScape</h2>
          <p>
            DynaScape’s pricing page lists Creator, a cloud-based sketching and design tool, at $96 a month
            (monthly only, with a free trial); Design, its CAD product, at $127 a month or $1,599 a year; and
            Manage360, its business management product, at $176 a month or $2,497 a year for the Sales and
            Estimating package and $288 a month or $4,093 a year for all features, plus a one-time
            onboarding fee of $629 or $1,259. The annual discount applies to the first year only. Its home page
            showed different monthly figures when we checked, so confirm the current price with DynaScape. Design
            produces to-scale 2D drawings with figure and symbol libraries, and Sketch3D adds 3D visuals.
            Manage360 covers estimates and proposals, plant and material takeoffs, job cost tracking, crew
            scheduling, a crew tracking mobile app and a QuickBooks integration. It is the only tool here
            that states a business software integration.
          </p>

          <h2 id="vizterra">VizTerra by Structure Studios</h2>
          <p>
            Structure Studios prices per user: VizTerra, for hardscapes, landscapes and wood decks, is $97
            a month, or $84 a month with an annual membership, which it says saves 15%. Its products list
            automatic 2D to 3D, material calculations, permit plans and a large asset library. Pool Studio
            ($147, or $125 annual) and Vip3D ($197, or $167 annual) cover pools and high-end outdoor living,
            and Vip3D adds SketchUp and FBX import, VR and 360° photos. Each product has a free trial; the
            length is not stated.
          </p>

          <h2 id="sketchup">SketchUp</h2>
          <p>
            SketchUp is a general 3D modeler rather than a landscape tool, and its pricing page lists no
            landscape-specific features. Prices are in USD per user: Go at $10.75 a month billed annually
            for iPad and web, Pro at $399 a year for the desktop modeler with LayOut 2D documentation and
            DWG compatibility, and Studio at $859 a year on Windows. Annual subscriptions can be refunded
            within 14 days. The page does not state the limits of a free web version.
          </p>

          <h2 id="pro-landscape">PRO Landscape+</h2>
          <p>
            Drafix sells PRO Landscape+ as a subscription for PC, with Mac supported after additional
            setup. It lists photo imaging, CAD, 1-click proposals, 3D rendering and lighting design, and
            includes a free PRO Landscape Companion App for iPad and Android. When we checked, the page
            showed only a promotional first-year price, so we do not show a price; ask Drafix for the
            regular rate.
          </p>

          <h2 id="vectorworks-landmark">Vectorworks Landmark</h2>
          <p>
            Vectorworks Landmark is professional landscape design software that runs from 2D concepts and
            bubble diagrams to 3D site models, works with DWG and AutoCAD files, calculates construction
            costs and material takeoffs, and evaluates water budgets. The product page shows a free trial
            and Buy Now but no price.
          </p>

          <h2 id="free">Free landscape design software: what is actually free</h2>
          <p>
            None of the professional tools above is free to keep. Realtime Landscaping, VizTerra and
            Vectorworks Landmark advertise free trials, and PRO Landscape+ subscribers get a free companion
            app. Planner 5D has a free plan with no time limit, but its pricing page describes a home
            planner and does not mention landscaping, so treat it as a rough layout tool at best. If you
            design for paying clients, a trial of a professional tool will tell you more than a free app.
          </p>

          <h2 id="how-to-choose">How to choose landscape design software</h2>
          <ol>
            <li><strong>Decide what wins your jobs.</strong> Photo imaging and 3D renders sell residential clients; to-scale CAD drawings and permit plans matter for larger builds.</li>
            <li><strong>Check your computer.</strong> Realtime Landscaping Architect lists Windows; PRO Landscape+ needs extra setup on a Mac; SketchUp Go and DynaScape Creator run in a browser or on an iPad.</li>
            <li><strong>Compare total cost over three years.</strong> A $599 one-time license and a $97 monthly subscription cost very different amounts over time.</li>
            <li><strong>Check estimating.</strong> If you want the design to feed a quote, look for material lists or takeoffs (Realtime Architect, VizTerra, Vectorworks, DynaScape).</li>
            <li><strong>Use the trial on a real property.</strong> Design one past job end to end before you pay.</li>
          </ol>

          <h2 id="field-service">Design software and field service software</h2>
          <p>
            Design software wins the job; field service software runs it. Once a design is approved, crews,
            recurring maintenance visits, invoices and payments usually live in a tool such as Jobber or
            Housecall Pro. See our <Link href="/by-industry/landscaping" className={A}>landscaping software</Link>{' '}
            comparison, the <Link href="/guides/field-service-quoting-software" className={A}>quoting software</Link>{' '}
            guide for turning a design into a signed quote, and{' '}
            <Link href="/guides/job-costing-software-for-contractors" className={A}>job costing software</Link>{' '}
            to see whether each job made money.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line on landscape design software">
            For a one-time cost with photo imaging and a material list, look at Realtime Landscaping
            Architect. For CAD tied to estimates and QuickBooks, DynaScape. For hardscape and deck 3D
            presentations, VizTerra. Free professional options are rare, so run a trial on a real job. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains how we check vendor claims.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/by-industry/landscaping" className="text-orange-600 hover:text-orange-800">Landscaping software →</Link>
            <Link href="/guides/field-service-quoting-software" className="text-orange-600 hover:text-orange-800">Quoting software →</Link>
            <Link href="/guides" className="text-orange-600 hover:text-orange-800">All guides →</Link>
          </div>
          <div className="mt-10 border-t border-slate-200 pt-6 dark:border-slate-800">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Sources</p>
            <ul className="mt-2 space-y-1 text-xs text-slate-500 dark:text-slate-400">
              {sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="nofollow noopener" className="hover:text-orange-600">
                    {s.name}
                  </a>{' '}
                  <span className="text-slate-400">· checked {s.checked}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}
