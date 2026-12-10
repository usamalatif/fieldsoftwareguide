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
 * /guides/pesticide-application-record-software: targets "pesticide application record software",
 * "chemical tracking software for pest control" and "pesticide use reporting software". No GSC data
 * for this topic yet.
 *
 * Checked 2026-11-30 on the vendors' own pages: PestPac chemical tracking, GorillaDesk chemical
 * tracking, QuoteIQ chemical tracking, and a FieldRoutes blog post (April 2024) used only for what
 * FieldRoutes says about its own product. Two Service Autopilot pages (a Team App guide PDF and its
 * lawn care page) returned only navigation, so its chemical tracking fields are "Not documented".
 * Everything else reuses the site's verified pages (pricing, compare, by-industry) with their dates.
 * Conflicts, all stated on the page: PestPac's page now names California Material, California
 * Cal-Ag and Arizona TARF reports, while our July 2026 check also named New York (newest used, New
 * York not claimed); GorillaDesk's pricing page lists material tracking on Basic while its academy
 * describes EPA-number records through the paid Material Usage add-on and its feature page names no
 * plan; QuoteIQ's feature page says wind blocks the save while its mosquito page mentions an
 * applicator override. The landscaping page (2026-11-21) said no lawn tool documented chemical
 * records; newer QuoteIQ and Service Autopilot checks show chemical tracking on Pro.
 * Deliberately not used: search snippets, any vendor's claims about another vendor, review sites,
 * the Material Usage add-on price (not published), and any statement of state or federal rules in
 * our own voice (vendor statements are attributed). Nothing tested hands-on.
 */

const PATH = '/guides/pesticide-application-record-software'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Pesticide Application Record Software (2026): 9 Tools Compared'
const DESCRIPTION =
  'Which pest, lawn and mosquito tools record EPA numbers, rates, targets and wind, which build state use reports, and on which plan. Nine tools checked.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'guides/pesticide-application-record-software',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'Pesticide application record software', href: PATH },
]

type Tool = {
  name: string
  records: string
  epa: string
  weather: string
  reports: string
  plan: string
}

const tools: Tool[] = [
  {
    name: 'PestPac',
    records: 'Chemical database with concentration and undiluted quantity; dilution methods, unit conversion, targets, methods, equipment and rates; says it keeps technicians within labeled rates',
    epa: 'Every chemical carries its EPA registration number; auto-fills in the mobile app',
    weather: 'Not documented',
    reports: 'California Material, California Cal-Ag and Arizona TARF reports built in; other state exports mentioned without naming states',
    plan: 'Package not stated (Essential, Pro, Premium, Platinum); quote only',
  },
  {
    name: 'GorillaDesk',
    records: 'Product, manufacturer, active ingredients and dilution rates; quantity, unit, method, device, target pests and areas treated, recorded in the field',
    epa: 'Yes, stored with each material',
    weather: 'Not documented',
    reports: 'Generates pesticide usage logs for states that require them; no state named',
    plan: 'Basic ($49 a month, first route) lists material tracking; EPA-number records are described in the paid Material Usage add-on, price not published',
  },
  {
    name: 'QuoteIQ',
    records: 'Product, rate, total amount, method, target, treated area, date, property, applicator and license number',
    epa: 'Yes, on each saved application',
    weather: 'Wind and temperature entered by hand; wind above the label maximum blocks the save, temperature warns',
    reports: 'PDF for inspectors and a 40-column CSV; no state format named',
    plan: 'Pro and above, from $199.99 a month for 4 users',
  },
  {
    name: 'Jobber',
    records: 'Chemicals and pesticides used on each job, with target pests; entered on jobber.com, not the mobile app',
    epa: 'Registration numbers recorded',
    weather: 'Not documented',
    reports: 'Not documented',
    plan: '“Select plans,” not named in our sources; plans from $29 a month billed annually',
  },
  {
    name: 'Service Autopilot',
    records: 'Chemical tracking listed on the plan chart; fields not documented in the pages we could read',
    epa: 'Not documented',
    weather: 'Not documented',
    reports: 'Not documented',
    plan: 'Pro and up: $199 a month on annual rates, plus a sign-up fee',
  },
  {
    name: 'FieldRoutes',
    records: 'Pesticide and chemical inventory; its blog says technicians document chemical usage in the mobile app',
    epa: 'Not documented',
    weather: 'Not documented',
    reports: 'Its blog says office staff can pull state chemical reports, no state named; California Branch 3 WDO reporting is a separate add-on',
    plan: 'Growth or Corporate; quote only, priced by active customers',
  },
  {
    name: 'ServiceTitan',
    records: 'Product, amount, dilution and technician license number, logged in the mobile app, for pest, lawn and pool accounts',
    epa: 'No registration-number field listed',
    weather: 'Not documented',
    reports: 'Not documented',
    plan: 'Limited rollout; needs the Purchasing module; quote only',
  },
  {
    name: 'FieldPulse',
    records: 'Chemicals tracked per visit; custom checklists for treatment logs',
    epa: 'Not documented',
    weather: 'Not documented',
    reports: 'Not documented',
    plan: 'Plan not stated; seat-based, quote only',
  },
  {
    name: 'Housecall Pro',
    records: 'Material reports show quantities used on jobs',
    epa: 'No EPA fields documented',
    weather: 'Not documented',
    reports: 'Not documented',
    plan: 'Plan not stated; plans from $59 a month billed annually',
  },
]

const cols: { key: keyof Omit<Tool, 'name'>; label: string }[] = [
  { key: 'records', label: 'What the record holds' },
  { key: 'epa', label: 'EPA number' },
  { key: 'weather', label: 'Wind and weather' },
  { key: 'reports', label: 'State reports and exports' },
  { key: 'plan', label: 'Plan' },
]

const faqs = [
  {
    question: 'What should a pesticide application record include?',
    answer:
      'Your state’s pesticide agency sets the list, so check its rules before you choose software. What vendors document is what the software can store: QuoteIQ saves product, EPA registration number, rate, total amount, method, target, treated area, date, property and the applicator’s license number; GorillaDesk stores EPA number, active ingredients and dilution rate with quantity, method, target pests and area; PestPac keeps EPA number, concentration and quantity for each chemical.',
  },
  {
    question: 'Which software builds state pesticide-use reports?',
    answer:
      'PestPac names California Material Reports, California Cal-Ag reports and Arizona TARF reports as built in. GorillaDesk says it generates pesticide usage logs for states that require them, and a FieldRoutes blog post says office staff can pull state chemical reports, but neither names a state. QuoteIQ exports a PDF for inspectors and a 40-column CSV. Ask any vendor to produce your state’s report in a demo.',
  },
  {
    question: 'Which tools record EPA registration numbers?',
    answer:
      'PestPac, GorillaDesk, QuoteIQ and Jobber document registration numbers on chemical records. GorillaDesk describes them through its paid Material Usage add-on, and Jobber says its chemical tracking is on select plans and entered on jobber.com. ServiceTitan’s chemical tracking lists no registration-number field, and we found none documented for Service Autopilot, FieldRoutes, FieldPulse or Housecall Pro.',
  },
  {
    question: 'Does any software record wind speed before spraying?',
    answer:
      'QuoteIQ is the only tool we found that documents it. Wind and temperature readings are entered by hand; a wind reading above the product’s label maximum blocks the save and temperature only warns. Its mosquito page also describes an applicator override. No other tool we checked documents wind or weather on the application record.',
  },
  {
    question: 'What is the cheapest software with chemical tracking?',
    answer:
      'GorillaDesk Basic is $49 a month for the first route and lists material tracking, but the EPA-number records are described in its paid Material Usage add-on, which has no published price. QuoteIQ includes chemical tracking from Pro at $199.99 a month for 4 users. Service Autopilot lists it from Pro at $199 a month on annual rates plus a sign-up fee. PestPac, FieldRoutes and ServiceTitan are quote only.',
  },
  {
    question: 'Can technicians log applications on the mobile app?',
    answer:
      'PestPac auto-fills EPA numbers when technicians log materials in its mobile app, GorillaDesk syncs service templates to its app for recording in the field, and ServiceTitan logs chemicals in its mobile app. QuoteIQ queues saves on the device when offline. Jobber is the exception: its help center says chemical tracking is entered on jobber.com, not the mobile app.',
  },
  {
    question: 'Which apps track pesticide usage for pest control companies?',
    answer:
      'Among the tools we checked, PestPac, GorillaDesk, QuoteIQ and Jobber document chemical records with EPA registration numbers, and a FieldRoutes blog post says technicians document chemical usage in its mobile app. PestPac and GorillaDesk are built mainly for pest control, and PestPac is the only one that names built-in state reports. Service Autopilot, ServiceTitan and FieldPulse track chemicals with fewer documented fields.',
  },
  {
    question: 'Can I export pesticide records for an inspector?',
    answer:
      'Some tools document it. PestPac names built-in California Material, California Cal-Ag and Arizona TARF reports, QuoteIQ exports a PDF for inspectors and a 40-column CSV, and GorillaDesk says it can generate pesticide usage logs for states that require them, without naming states. Ask your state’s pesticide agency which format it accepts before you rely on any export.',
  },
]

const sources = [
  { name: 'PestPac chemical tracking (EPA numbers, rates, California and Arizona reports)', url: 'https://www.pestpac.com/features/chemical-tracking-software', checked: '2026-11-30' },
  { name: 'PestPac pricing (Essential, Pro, Premium and Platinum packages, no prices)', url: 'https://www.pestpac.com/pricing', checked: '2026-12-10' },
  { name: 'GorillaDesk chemical tracking (EPA numbers, targets, areas, state logs)', url: 'https://gorilladesk.com/features/chemical-tracking-software/', checked: '2026-11-30' },
  { name: 'GorillaDesk Material Usage add-on', url: 'https://gorilladesk.com/academy/gorilladesk-training/add-ons/material-usage/', checked: '2026-11-23' },
  { name: 'GorillaDesk mosquito control software', url: 'https://gorilladesk.com/industries/mosquito-control-software/', checked: '2026-11-23' },
  { name: 'GorillaDesk pricing (per-route plans, material tracking on Basic)', url: 'https://gorilladesk.com/pricing/', checked: '2026-11-25' },
  { name: 'QuoteIQ chemical tracking (fields, wind check, exports, Pro and above)', url: 'https://myquoteiq.com/features/chemical-tracking/', checked: '2026-11-30' },
  { name: 'QuoteIQ mosquito control software (usage tab, wind override)', url: 'https://myquoteiq.com/industries/mosquito-control-software/', checked: '2026-11-23' },
  { name: 'QuoteIQ pricing', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
  { name: 'QuoteIQ home (trades served)', url: 'https://myquoteiq.com/', checked: '2026-11-28' },
  { name: 'Jobber chemical tracking (registration numbers, target pests)', url: 'https://www.getjobber.com/features/chemical-tracking/', checked: '2026-11-07' },
  { name: 'Jobber help: chemical tracking (select plans, jobber.com only)', url: 'https://help.getjobber.com/en/articles/chemical-tracking/', checked: '2026-11-07' },
  { name: 'Jobber pricing', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-03' },
  { name: 'Service Autopilot pricing (chemical tracking on Pro)', url: 'https://www.serviceautopilot.com/pricing/', checked: '2026-11-29' },
  { name: 'FieldRoutes pest control software (chemical inventory, add-ons)', url: 'https://www.fieldroutes.com/solutions/pest-control-software', checked: '2026-11-28' },
  { name: 'FieldRoutes pricing (Growth and Corporate, active customers)', url: 'https://www.fieldroutes.com/company/pricing', checked: '2026-11-28' },
  { name: 'FieldRoutes blog: pesticide usage tracking (April 2024; statements about FieldRoutes only)', url: 'https://fieldroutes.com/blog/pest-control-pesticide-usage-tracking-apps', checked: '2026-11-30' },
  { name: 'ServiceTitan chemical tracking overview (limited rollout, Purchasing module required)', url: 'https://help.servicetitan.com/v1/docs/chemical-tracking-overview', checked: '2026-11-07' },
  { name: 'FieldPulse pest control software (chemicals per visit, treatment logs)', url: 'https://www.fieldpulse.com/solutions/field-service-pest-control', checked: '2026-11-23' },
  { name: 'FieldPulse pricing (seat-based, quote only)', url: 'https://www.fieldpulse.com/pricing', checked: '2026-11-24' },
  { name: 'Housecall Pro help: material inventory tracking', url: 'https://help.housecallpro.com/en/articles/7119757-material-inventory-detail-tracking', checked: '2026-11-23' },
  { name: 'Housecall Pro pricing', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function PesticideApplicationRecordSoftwarePage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="guides/pesticide-application-record-software"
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
            Pesticide application record software: <span className="text-orange-400">who records what, and on which plan</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Nine field service tools checked against their own chemical tracking pages, help centers and
            pricing pages in November 2026: EPA numbers, rates and amounts, target pests, wind checks and
            state use reports.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            Four tools document chemical records with EPA registration numbers: PestPac, GorillaDesk, QuoteIQ
            and Jobber. <strong>PestPac</strong> also names built-in California Material, California Cal-Ag and
            Arizona TARF reports (quote only). <strong>GorillaDesk</strong> records them through its paid
            Material Usage add-on on plans from $49 a month per route. <strong>QuoteIQ</strong> has them on Pro
            and above, from $199.99 a month, and is the only one that documents a wind check.{' '}
            <strong>Jobber</strong> has them on select plans, entered on jobber.com. Service Autopilot, FieldRoutes, ServiceTitan and FieldPulse track chemicals with fewer
            documented fields, and Housecall Pro reports material quantities only. No vendor promises
            compliance, so check your state&rsquo;s rules.
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="what-we-checked">What we checked</h2>
          <p>
            For each tool we looked for six things on the vendor&rsquo;s own pages: the product and its EPA
            registration number, the rate and amount applied, the target pest, the area and method, wind or
            weather at the time of application, and a state use report or export. We also noted where the
            record is entered and which plan includes it.
          </p>
          <p>
            This page describes what software can store. It is not legal or regulatory advice. Record rules
            differ by state, so confirm with your state&rsquo;s pesticide agency what you must keep and for how
            long. QuoteIQ says the same on its own chemical tracking page: &ldquo;state rules vary, so check your
            own,&rdquo; and no software can promise you are compliant.
          </p>
        </div>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Pesticide application records compared</h2>
          <p className={SUB}>
            Documented features and published prices only, not a hands-on test. Prices are per month as each vendor prints them (QuoteIQ and Service Autopilot show “$” without naming a currency).
            &ldquo;Not documented&rdquo; means we did not find it on the vendor&rsquo;s pages, not that it is
            missing. Sources and check dates are at the end of this page.
          </p>
          <div className="hidden overflow-x-auto rounded-[18px] border border-slate-200 lg:block dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3">Software</th>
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
          <h2 id="state-reports">Tools that document state reports or exports</h2>

          <h3>PestPac</h3>
          <p>
            PestPac&rsquo;s chemical tracking page says every chemical carries its EPA registration number,
            concentration and undiluted quantity, and that EPA numbers fill in automatically when technicians
            log materials in the mobile app, which can also scan barcodes with the device camera. You can set
            dilution calculation methods, link targets to methods, equipment, rates and material groups, and
            it says it helps keep every technician within labeled rates. Its FAQ names California Material
            Reports, California Cal-Ag reports and Arizona TARF reports as built in and mentions other
            state-specific exports without naming states. The page does not mention weather or applicator
            licenses, or say which of the Essential, Pro, Premium and Platinum packages includes
            chemical tracking. See <Link href="/pricing/pestpac" className={A}>PestPac pricing</Link>.
          </p>

          <h3>GorillaDesk</h3>
          <p>
            GorillaDesk stores each material with its manufacturer, EPA registration number, active
            ingredients and dilution rate, and records quantity, unit, application method, device, target pests
            and the exact areas treated. Service templates sync to the mobile app for recording in the field,
            and records stay online while the account is active. It says it can generate pesticide usage logs
            for businesses in states that require them, without naming states. Its pricing page lists material
            tracking and reporting on Basic ($49 a month for the first route), while its academy describes
            the EPA-number records as part of the paid Material Usage add-on, which prints a materials table on
            the work order and has no published price. Ask which plan or add-on you need. See{' '}
            <Link href="/pricing/gorilladesk" className={A}>GorillaDesk pricing</Link>.
          </p>

          <h3>QuoteIQ</h3>
          <p>
            QuoteIQ&rsquo;s chemical tracking page lists the fullest documented record: product, EPA
            registration number, rate, total amount applied, method, target, treated area, date, property and
            the applicator, with the license number as it stood that day. Wind and temperature are entered by
            hand: a wind reading above the label maximum blocks the save and temperature only warns; its
            mosquito page also describes an applicator override. Exports are a PDF for inspectors and a
            40-column CSV, with no state format named. You turn it on in Settings, and it is included on Pro
            and above, from $199.99 a month for 4 users. See{' '}
            <Link href="/pricing/quoteiq" className={A}>QuoteIQ pricing</Link>.
          </p>

          <h3>FieldRoutes</h3>
          <p>
            FieldRoutes&rsquo; pest control page lists inventory for pesticides and chemicals, and a FieldRoutes
            blog post from April 2024 says technicians document chemical usage in the mobile app and office
            staff can pull state chemical reports, without naming states or listing fields. WDO Inspection
            Reporting for California Branch 3 is a separate add-on and is not described as a pesticide-use
            report. Pricing is by quote, based on active customers. See{' '}
            <Link href="/pricing/fieldroutes" className={A}>FieldRoutes pricing</Link>.
          </p>

          <h2 id="records-only">Tools with chemical records but no documented state report</h2>
          <p>
            <strong>Jobber</strong>&rsquo;s chemical tracking page says it records the chemicals and
            pesticides used on each job with their registration numbers and target pests. Its help center says
            the feature is on select plans and is entered on jobber.com, not the mobile app. See <Link href="/pricing/jobber" className={A}>Jobber pricing</Link>.
          </p>
          <p>
            <strong>Service Autopilot</strong> lists chemical tracking from Pro ($199 a month on annual rates
            plus a sign-up fee, with one business user and two mobile licenses), but the pages we could read do
            not describe its fields. See <Link href="/pricing/service-autopilot" className={A}>Service Autopilot pricing</Link>.
          </p>
          <p>
            <strong>ServiceTitan</strong>&rsquo;s help center describes chemical tracking for pest, lawn and pool
            accounts, logging product, amount, dilution and the technician&rsquo;s license number in the mobile
            app. It is rolling out to a limited number of accounts and needs the Purchasing module, and no
            registration-number field is listed. See <Link href="/pricing/servicetitan" className={A}>ServiceTitan pricing</Link>.
          </p>
          <p>
            <strong>FieldPulse</strong> tracks chemicals per visit and supports custom checklists for treatment
            logs, and <strong>Housecall Pro</strong>&rsquo;s material reports show quantities used on jobs.
            Neither documents EPA number fields. See <Link href="/pricing/fieldpulse" className={A}>FieldPulse pricing</Link>{' '}
            and <Link href="/pricing/housecall-pro" className={A}>Housecall Pro pricing</Link>.
          </p>

          <h2 id="by-trade">By trade</h2>
          <ul>
            <li>
              <strong>Pest control</strong>: PestPac is the one tool here that names state reports; GorillaDesk
              and FieldRoutes are also built mainly for pest work. See{' '}
              <Link href="/by-industry/pest-control" className={A}>pest control software</Link>.
            </li>
            <li>
              <strong>Mosquito control</strong>: wind matters for barrier sprays. QuoteIQ documents a wind check,
              and GorillaDesk&rsquo;s mosquito page pairs 14, 21 or 30-day treatments with EPA-number product
              records. See <Link href="/by-industry/mosquito-control" className={A}>mosquito control software</Link>.
            </li>
            <li>
              <strong>Lawn care and landscaping</strong>: QuoteIQ lists lawn care among its trades, Service
              Autopilot lists chemical tracking on Pro, and ServiceTitan&rsquo;s chemical tracking covers lawn
              accounts. See <Link href="/by-industry/landscaping" className={A}>landscaping and lawn care software</Link>.
            </li>
            <li>
              <strong>Tree care</strong>: our tree care sources do not document pesticide application fields for
              ArboStar, SingleOps or ArborNote; ArborNote&rsquo;s plant health care module covers proposals,
              scheduling and billing. If you spray, test one of the tools above. See{' '}
              <Link href="/by-industry/tree-care" className={A}>tree care software</Link>.
            </li>
          </ul>

          <h2 id="cost">What a three-technician team pays</h2>
          <p>
            Arithmetic on published prices only, per month. GorillaDesk Pro is $99 for the first route plus $50
            for each added route, so three routes cost $99 + 2 &times; $50 = $199, before the Material Usage
            add-on, which has no published price. QuoteIQ Pro is $199.99 and includes 4 users, with chemical
            tracking. Service Autopilot Pro is $199 on annual rates plus a sign-up fee and includes two mobile
            licenses; the price of a third is not published. PestPac, FieldRoutes, ServiceTitan and FieldPulse
            need a quote. For full plan prices, see the{' '}
            <Link href="/pricing" className={A}>field service software pricing</Link> guide.
          </p>

          <h2 id="test">What to test in a demo</h2>
          <ul>
            <li>Record a real application on the technician&rsquo;s phone, offline if your routes lose signal.</li>
            <li>Check that the EPA number, rate, amount, target and area appear on the saved record and the customer&rsquo;s service ticket.</li>
            <li>Ask the vendor to produce the report your state asks for, from real test data, and compare it with your state&rsquo;s form.</li>
            <li>Ask which plan or add-on includes chemical tracking, and get the price in writing.</li>
            <li>Ask how you export the records if you leave.</li>
          </ul>
          <p>
            Chemical stock on trucks is covered in our{' '}
            <Link href="/guides/field-service-inventory-management-software" className={A}>field service inventory management software</Link>{' '}
            guide, and working without signal in the{' '}
            <Link href="/guides/offline-field-service-app" className={A}>offline field service app</Link> guide.
            Head-to-heads: <Link href="/compare/gorilladesk-vs-pestpac" className={A}>GorillaDesk vs PestPac</Link>,{' '}
            <Link href="/compare/fieldroutes-vs-pestpac" className={A}>FieldRoutes vs PestPac</Link> and{' '}
            <Link href="/compare/gorilladesk-vs-quoteiq" className={A}>GorillaDesk vs QuoteIQ</Link>. Our method
            is on <Link href="/how-we-review" className={A}>how we review</Link>.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            If you file a California or Arizona report, PestPac is the only tool here that names it. For a
            published price with EPA numbers on every record, compare QuoteIQ Pro, which also checks wind,
            with GorillaDesk and its Material Usage add-on. Whatever you choose, confirm the record against your
            state&rsquo;s rules in a demo.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/by-industry/pest-control" className="text-orange-600 hover:text-orange-800">Pest control software →</Link>
            <Link href="/by-industry/mosquito-control" className="text-orange-600 hover:text-orange-800">Mosquito control software →</Link>
            <Link href="/by-industry/landscaping" className="text-orange-600 hover:text-orange-800">Landscaping software →</Link>
            <Link href="/by-industry/tree-care" className="text-orange-600 hover:text-orange-800">Tree care software →</Link>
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
