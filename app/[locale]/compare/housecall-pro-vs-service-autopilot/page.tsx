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
 * /compare/housecall-pro-vs-service-autopilot: targets "housecall pro vs service autopilot" and
 * "service autopilot vs housecall pro". No GSC data for this topic yet.
 *
 * Housecall Pro prices and plan facts come only from /pricing/housecall-pro (pricing page, payment help
 * article and QuickBooks page, 2026-10-24; the pricing page states USD, excluding sales tax) and the plan
 * data recorded on the site's newer Housecall Pro pages (pricing page 2026-11-19, per
 * /compare/housecall-pro-vs-markate and /compare/housecall-pro-vs-quoteiq). Help center facts reuse those
 * pages: payment fees and Instapay 2026-11-20, Voice 2026-11-21, Force vehicle GPS and Optimize by Drive
 * Time 2026-11-24, offline mode 2026-11-17, export 2026-11-21, customer portal 2026-11-26, HVAC page
 * 2026-11-20; material reports per /guides/pesticide-application-record-software (help article
 * 2026-11-23). Lawn and snow: /by-industry/landscaping (corrected 2026-11-30) confirms no lawn or
 * landscaping feature for Housecall Pro, and /by-industry/snow-removal lists no snow feature for it.
 * www.housecallpro.com and help.housecallpro.com were not refetched.
 * Service Autopilot facts come only from /pricing/service-autopilot and the b26 research notes (pricing
 * page and credit card processing page, checked 2026-11-29). Its pricing page shows "$" and says it
 * serves the US and Canada without naming a currency; said once on the page. Its Terms of Service page
 * returned no terms text and its help center failed, so contract length, renewal, notice, refunds and
 * governing law are "not documented". Chemical tracking on Pro per the corrected /by-industry/landscaping
 * and /guides/pesticide-application-record-software (record fields not documented).
 * Conflicts, stated on the page: Service Autopilot's Elite card lists QuickBooks integration, two-way
 * texting, client portal and other items as included while its chart marks those rows "Call for
 * Pricing"; Housecall Pro's QuickBooks page names no plan for Desktop while its newer plan data lists
 * Desktop on Essentials (newer used, flagged "confirm"); /by-industry/landscaping (2026-11-21) first said
 * no lawn tool documented chemical records, corrected 2026-11-30 (corrected version used).
 * Not used: Service Autopilot's plan badge, the Xplor master terms PDF (never names Service Autopilot),
 * search snippets about its renewal, notice or license removal; Housecall Pro introductory offers, add-on
 * prices it does not publish, CSR AI cost (help articles disagree), HVAC package prices, refund terms and
 * governing law (not in our sources); any regulatory statement about chemical records; ratings,
 * third-party prices and either vendor's claims about the other. Cost examples are arithmetic on
 * published prices and match login counts only. No new URLs fetched. Nothing tested hands-on.
 */

const PATH = '/compare/housecall-pro-vs-service-autopilot'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Housecall Pro vs Service Autopilot (2026): Users vs Lawn Licenses'
const DESCRIPTION =
  'Housecall Pro: $59 for 1 user to $299 for 8, billed annually. Service Autopilot: lawn license plans from $49 plus a sign-up fee. Crew costs, features, terms.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/housecall-pro-vs-service-autopilot',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'Housecall Pro vs Service Autopilot', href: PATH },
]

const rows: { feature: string; hcp: string; sa: string }[] = [
  { feature: 'What sets the price', hcp: 'The plan, with users included: Basic 1 user, Essentials up to 5, MAX up to 8', sa: 'The plan, with a fixed set of licenses: 1 office user on Startup, Pro and Pro Plus (2 on Elite) and 1, 2, 5 or 8 mobile licenses; not labelled per user' },
  { feature: 'Published prices', hcp: 'Basic $59, Essentials $149, MAX $299 a month billed annually; $79, $189 and $329 month to month; USD, excluding sales tax', sa: 'Startup $49, Pro $199, Pro Plus $499 a month, “based on annual subscription rates”; Elite “Contact for pricing”; “$” shown, currency not named' },
  { feature: 'Adding people', hcp: '$35 a month per user over 8, on MAX only; no extra-user price published for Basic or Essentials', sa: 'Extra office user or mobile license price not published' },
  { feature: 'One-time fees', hcp: 'None listed in our sources', sa: 'Sign-up fee on every priced plan; amount not published' },
  { feature: 'Billing options', hcp: 'Annual billing or month to month; annual is lower on every plan', sa: 'Annual subscription rates only; does not say whether billed monthly or up front; no month-to-month price published' },
  { feature: 'Free trial', hcp: '14 days with MAX features, no credit card; data kept if the trial expires', sa: 'No free trial on the pricing page; a demo instead' },
  { feature: 'Contract and cancellation', hcp: 'Says it does not require long-term contracts and cancelling is simple; refund terms and governing law not in our sources', sa: 'FAQ mentions a “contract period” (downgrades take effect at its end); length, renewal, notice, refunds and governing law not documented' },
  { feature: 'Lawn, landscaping and snow', hcp: 'Sells to home services, with a separate, higher-priced HVAC package; no lawn, landscaping or snow feature confirmed in our sources', sa: 'Chemical tracking, snow dispatch, multi-day jobs and asset tracking from Pro' },
  { feature: 'Chemical and material records', hcp: 'Material reports show quantities used on jobs; plan not stated; no EPA number fields documented', sa: 'Chemical tracking listed from Pro; the record fields are not documented in the pages we could read' },
  { feature: 'Routing and GPS', hcp: 'Routes and employee GPS from Essentials; Optimize by Drive Time on MAX (one tech’s day, not across days or techs); vehicle GPS through Force $20 a vehicle a month', sa: 'Route optimization and dispatch calendar from Pro; Smart Maps and FleetSharp integration (GPS) marked “Call for Pricing”' },
  { feature: 'Recurring work and automations', hcp: 'Recurring Service Plans on MAX; checklist automations from Essentials', sa: 'Recurring service setup not documented in our sources; automations and automation workflows from Pro Plus' },
  { feature: 'QuickBooks', hcp: 'QuickBooks Online from Essentials, not on Basic; plan data lists Desktop on Essentials too (confirm)', sa: 'Listed on the Elite card, but the chart marks QuickBooks integration “Call for Pricing”; Online or Desktop not stated' },
  { feature: 'Customer-facing tools', hcp: 'Online booking and review management on Basic; customer portal documented in the help center (plan not stated)', sa: 'Client portal and two-way texting listed on the Elite card, marked “Call for Pricing” on the chart; online booking not documented in our sources' },
  { feature: 'Card and bank fees', hcp: '2.59% in person, 2.99% online invoice, 3.49% keyed, saved, Amex or commercial; ACH 1%; Instapay +1%', sa: 'Built-in processing through Xplor Pay, a sister company under Xplor Technologies; card and ACH rates not published' },
]

const faqs = [
  {
    question: 'Is Housecall Pro cheaper than Service Autopilot?',
    answer:
      'It depends on the crew size and the features. For an owner plus one crew member, Service Autopilot Startup is $49 a month on annual rates plus an unpublished sign-up fee, while Housecall Pro needs Essentials at $149 billed annually because Basic covers one user. For six logins, Housecall Pro MAX is $299 against $499 plus the sign-up fee for Service Autopilot Pro Plus. Service Autopilot does not publish its extra-license price or its sign-up fee, so some crew sizes cannot be compared without a quote.',
  },
  {
    question: 'How do Housecall Pro users compare with Service Autopilot licenses?',
    answer:
      'Housecall Pro counts users per plan: 1 on Basic, up to 5 on Essentials and up to 8 on MAX, with $35 a month for each user over 8 on MAX. Service Autopilot splits its licenses into office users (1 on Startup, Pro and Pro Plus, 2 on Elite) and mobile licenses (1, 2, 5 or 8). Neither labels its plan prices per user, and Service Autopilot does not publish what an extra license costs.',
  },
  {
    question: 'Which is better for lawn care and landscaping?',
    answer:
      'Service Autopilot’s plan features point at lawn, landscaping and snow work: chemical tracking, snow dispatch, multi-day jobs and route optimization all arrive on Pro. Housecall Pro sells to home services generally, and our sources confirm no lawn or landscaping feature for it, although MAX includes Recurring Service Plans and Optimize by Drive Time. If you apply treatments, ask Service Autopilot to show what its chemical record stores, because its fields are not documented.',
  },
  {
    question: 'Does either one track fertilizer or chemical applications?',
    answer:
      'Service Autopilot lists chemical tracking from its Pro plan ($199 a month on annual rates plus a sign-up fee), but the pages we could read do not describe the fields it records. Housecall Pro documents material reports that show quantities used on jobs, without EPA number fields. If you need application records for a regulator, ask each vendor to produce one in a demo.',
  },
  {
    question: 'Which works with QuickBooks?',
    answer:
      'Housecall Pro syncs with QuickBooks Online from Essentials ($149 a month billed annually), and its plan data lists QuickBooks Desktop on Essentials too, so confirm Desktop for your plan. Service Autopilot lists QuickBooks integration on its Elite card, while its chart marks it “Call for Pricing” and does not say Online or Desktop, so ask which plan includes it and what it costs.',
  },
  {
    question: 'Can I cancel Housecall Pro or Service Autopilot at any time?',
    answer:
      'Housecall Pro’s pricing FAQ says it does not require long-term contracts and that cancelling is simple, and you can pay month to month. Service Autopilot prices on annual subscription rates and refers to a contract period, but the contract length, renewal and notice terms are not documented in the pages we could read. Get them in writing before you sign.',
  },
]

const sources = [
  { name: 'Housecall Pro pricing (plans, users included, MAX extra users, monthly rates, trial, contracts, add-ons, plan data)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'Housecall Pro QuickBooks integration (Online and Desktop)', url: 'https://www.housecallpro.com/quickbooks/', checked: '2026-10-24' },
  { name: 'Housecall Pro help: payment processing options and fees', url: 'https://help.housecallpro.com/en/articles/2046930-housecall-pro-payment-processing-options', checked: '2026-11-20' },
  { name: 'Housecall Pro help: Instapay FAQ', url: 'https://help.housecallpro.com/en/articles/1801050-instapay-faq', checked: '2026-11-20' },
  { name: 'Housecall Pro help: Voice FAQs (pricing)', url: 'https://help.housecallpro.com/en/articles/6666356-voice-faqs', checked: '2026-11-21' },
  { name: 'Housecall Pro help: vehicle GPS tracking (Force, $20 per vehicle a month)', url: 'https://help.housecallpro.com/en/articles/6060351-vehicle-gps-tracking-overview', checked: '2026-11-24' },
  { name: 'Housecall Pro help: Optimize by Drive Time (MAX)', url: 'https://help.housecallpro.com/en/articles/14093813-optimize-by-drive-time', checked: '2026-11-24' },
  { name: 'Housecall Pro help: material inventory tracking (material reports)', url: 'https://help.housecallpro.com/en/articles/7119757-material-inventory-detail-tracking', checked: '2026-11-23' },
  { name: 'Housecall Pro help: using the customer portal', url: 'https://help.housecallpro.com/en/articles/8448657-using-the-customer-portal', checked: '2026-11-26' },
  { name: 'Housecall Pro help: offline mode on mobile', url: 'https://help.housecallpro.com/en/articles/17032352-offline-mode-on-mobile', checked: '2026-11-17' },
  { name: 'Housecall Pro help: import and export jobs and customers', url: 'https://help.housecallpro.com/en/articles/6797101-how-to-import-export-jobs-and-customers', checked: '2026-11-21' },
  { name: 'Housecall Pro HVAC software (separate HVAC package)', url: 'https://www.housecallpro.com/industries/hvac-software/', checked: '2026-11-20' },
  { name: 'Service Autopilot pricing (plans, licenses, sign-up fee, chart, chemical tracking, FAQ)', url: 'https://www.serviceautopilot.com/pricing/', checked: '2026-11-29' },
  { name: 'Service Autopilot credit card processing (Xplor Pay)', url: 'https://www.serviceautopilot.com/credit-card-processing/', checked: '2026-11-29' },
  { name: 'Service Autopilot Terms of Service (no terms text returned)', url: 'https://www.serviceautopilot.com/terms-of-service/', checked: '2026-11-29' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function HousecallProVsServiceAutopilotPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/housecall-pro-vs-service-autopilot"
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
            Housecall Pro vs Service Autopilot: <span className="text-orange-400">users per plan or licenses per crew</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Plan prices, who each plan covers, lawn and snow features, QuickBooks, payments and contract terms,
            from each vendor’s own pages, checked October and November 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            <strong>Housecall Pro</strong> is general home services software with published plans that include
            a set number of users: Basic $59 for 1 user, Essentials $149 for up to 5 and MAX $299 for up to 8, a
            month billed annually, or month to month at a higher rate, with no long-term contract.{' '}
            <strong>Service Autopilot</strong> lists features aimed at lawn, landscaping and snow crews: Startup $49, Pro $199
            and Pro Plus $499 a month on annual rates, each with a fixed set of office and mobile licenses and an
            unpublished sign-up fee, plus a quote-only Elite plan. Service Autopilot puts chemical tracking and
            snow dispatch on Pro; Housecall Pro documents no lawn-specific feature in our sources. Housecall Pro
            publishes its card fees and cancellation stance; Service Autopilot publishes neither its card rates
            nor its contract terms.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Housecall Pro vs Service Autopilot at a glance</h2>
          <p className={SUB}>
            Documented capabilities and published prices only, not a hands-on test or a score. Sources and check
            dates are at the end of this page.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">Housecall Pro</th>
                  <th scope="col" className="p-3.5">Service Autopilot</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.hcp}</td>
                    <td className="p-3.5">{r.sa}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[13px] text-slate-500 dark:text-slate-400">
            Service Autopilot’s Elite card lists two-way texting, QuickBooks integration, the client portal, Smart
            Maps, email integration and Accelerate as included, while its comparison chart marks those rows “Call
            for Pricing”. We could not match the chart cell by cell, so ask which plan includes each one.
          </p>
        </section>

        <div className="prose-body mt-12">
          <h2 id="pricing">Users included or licenses included</h2>
          <p>
            Housecall Pro’s price is the plan, and each plan covers a number of users. Basic is $59 a month
            billed annually ($79 month to month) for one user, Essentials $149 ($189) for up to five, and MAX
            $299 ($329) for up to eight, with $35 a month for each user past eight on MAX. The pricing page gives
            no extra-user price for Basic or Essentials, so a second person on Basic or a sixth on Essentials may
            mean the next plan up. Prices are in USD, excluding sales tax. Every plan and annual total is in our{' '}
            <Link href="/pricing/housecall-pro" className={A}>Housecall Pro pricing</Link> guide.
          </p>
          <p>
            Service Autopilot’s price is also the plan, but it counts two kinds of license. Startup ($49 a month)
            includes one office user and one mobile license, Pro ($199) one office user and two mobile licenses,
            Pro Plus ($499) one office user and five mobile licenses, and Elite (contact for pricing) two office
            users and eight mobile licenses. Its chart calls the office user a “Full Web/Mobile Office User”.
            Every priced plan adds a sign-up fee, and the page says “All pricing is based on annual subscription
            rates” without saying whether you pay monthly or up front. Neither the sign-up fee nor the price of
            an extra license is published, and the page shows “$” without naming a currency (it says it serves
            the US and Canada). See{' '}
            <Link href="/pricing/service-autopilot" className={A}>Service Autopilot pricing</Link>.
          </p>

          <h2 id="cost-examples">What a lawn crew would pay each month</h2>
          <p>
            Arithmetic on published prices only, not quotes: Housecall Pro billed annually (month to month in
            brackets), Service Autopilot at its annual rates, both before Service Autopilot’s sign-up fee,
            add-ons and card fees. We match total logins only, with the owner as Service Autopilot’s office user
            and each crew member on a mobile license; neither vendor says its seats map onto the other’s.
          </p>
          <ul>
            <li><strong>Owner plus one crew member, scheduling and invoicing:</strong> Service Autopilot Startup at $49 plus the sign-up fee. Housecall Pro needs Essentials at $149 ($189), because Basic covers one user and has no extra-user price.</li>
            <li><strong>Owner plus two crew members, no route optimization:</strong> Housecall Pro Essentials at $149 ($189), which also brings routes, employee GPS and QuickBooks Online. Service Autopilot needs Pro at $199 plus the sign-up fee, since Startup has one mobile license and the extra-license price is not published.</li>
            <li><strong>Same crew, with route optimization:</strong> Service Autopilot Pro at $199 plus the sign-up fee, which also includes chemical tracking and snow dispatch. Housecall Pro puts Optimize by Drive Time on MAX at $299 ($329).</li>
            <li><strong>Owner plus five crew members:</strong> Housecall Pro MAX at $299 ($329), against Service Autopilot Pro Plus at $499 plus the sign-up fee (one office user, five mobile licenses).</li>
            <li><strong>Owner plus seven crew members:</strong> Housecall Pro MAX at $299 ($329) covers eight users. Service Autopilot Pro Plus covers six logins and the extra-license price is not published, so no figure is possible; Elite, with ten, is quote only.</li>
            <li><strong>Ten people:</strong> Housecall Pro MAX plus two users is $299 + (2 × $35) = $369 a month billed annually. Service Autopilot Elite (two office users, eight mobile licenses) is quote only.</li>
          </ul>
          <p>
            Over twelve months at the listed rates, Service Autopilot Pro is $2,388 plus the sign-up fee, and
            Housecall Pro is $1,788 on Essentials or $3,588 on MAX billed annually. If you need QuickBooks,
            Housecall Pro includes QuickBooks Online from Essentials, while Service Autopilot marks QuickBooks
            integration “Call for Pricing”, so its figures may rise by an amount it does not publish.
          </p>

          <h2 id="lawn-features">Lawn, landscaping and snow work</h2>
          <p>
            Service Autopilot’s plan features point at route-based outdoor crews. Startup covers scheduling and
            dispatch, invoicing with integrated payments, expense tracking and customer management. Pro adds
            route optimization, a dispatch calendar, multi-day jobs, lead tracking, job costing, asset, expense
            and employee tracking, chemical tracking, snow dispatch and custom reports. Pro Plus adds automations
            and automation workflows. Its pages do not describe what the chemical tracking record stores, and we
            found no description of how recurring service is set up.
          </p>
          <p>
            Housecall Pro sells to home services generally and has a separate, higher-priced HVAC package. Our
            sources confirm no lawn, landscaping or snow feature for it. What it does document is general:
            routes, employee GPS and checklist automations on Essentials, and Recurring Service Plans and
            Optimize by Drive Time on MAX. Optimize by Drive Time reorders one technician’s day using live
            traffic and does not move jobs to other days or technicians. For materials, its help center describes
            material reports that show quantities used on jobs, with no EPA number fields documented. Our{' '}
            <Link href="/by-industry/landscaping" className={A}>landscaping software</Link> guide,{' '}
            <Link href="/by-industry/snow-removal" className={A}>snow removal software</Link> guide and{' '}
            <Link href="/guides/pesticide-application-record-software" className={A}>pesticide application record software</Link>{' '}
            guide compare these tools with lawn-specific options.
          </p>

          <h2 id="field">Routing, GPS and the app in the field</h2>
          <p>
            Housecall Pro publishes the price of its vehicle tracking: vehicle GPS through Force is $20 per
            vehicle a month, on top of the employee GPS in Essentials. Its app works offline in view-only mode
            for today and the next two days. Service Autopilot lists route optimization from Pro but marks Smart
            Maps and its FleetSharp integration (GPS) “Call for Pricing”, and its offline use is not documented
            in our sources. See our{' '}
            <Link href="/guides/route-optimization-software" className={A}>route optimization guide</Link> and{' '}
            <Link href="/guides/field-service-gps-tracking-software" className={A}>GPS tracking software guide</Link>.
          </p>

          <h2 id="accounting">QuickBooks, payments and add-ons</h2>
          <p>
            Housecall Pro syncs with QuickBooks Online from Essentials, not on Basic. Its QuickBooks page says it
            also integrates with QuickBooks Desktop without naming a plan, and its newer plan data lists Desktop
            on Essentials, so confirm Desktop for your plan. Service Autopilot lists QuickBooks integration on its
            Elite card, marks it “Call for Pricing” in its chart and does not say Online or Desktop. Our{' '}
            <Link href="/quickbooks" className={A}>QuickBooks guide</Link> covers both versions.
          </p>
          <p>
            Housecall Pro publishes its payment rates: 2.59% for cards in person, 2.99% for cards entered on an
            online invoice, 3.49% for keyed, saved, American Express and commercial cards, 1% for bank (ACH)
            payments and an extra 1% for Instapay. Consumer financing starts at 3.9%. It also prices Voice from
            $45 a month for call tracking or $65 for VoIP plus overages, and Tap to Pay on Mobile at $5 per active
            device a month; other add-ons, such as CSR AI and Payroll, are listed without prices. Service
            Autopilot offers built-in processing through Xplor Pay, a sister company under Xplor Technologies,
            with stored cards and field payments, but publishes no card or ACH rates. Ask for them with your
            quote.
          </p>

          <h2 id="contracts">Trials, contracts and leaving</h2>
          <p>
            Housecall Pro offers a 14-day trial with MAX features and no credit card, and keeps your data if the
            trial expires. Its pricing FAQ says it does not require long-term contracts and that cancelling is
            simple, and month-to-month billing is available. Our sources do not record its refund terms or
            governing law, so ask before you choose annual billing. Admins can export Customers and Jobs lists,
            which arrive by email.
          </p>
          <p>
            Service Autopilot lists no free trial and offers a demo instead. Its pricing FAQ says upgrades can
            happen at any time and downgrades take effect at the end of your contract period, but it does not
            state the contract length. When we checked, its Terms of Service page returned no terms text and its
            help center did not load, so renewal, notice, price increases, refunds, governing law and data export
            are not documented. Before signing, ask for the order form and terms and check the contract length,
            the notice needed to cancel, the sign-up fee and whether it is refundable, and how you export your
            data. Our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            explains each clause.
          </p>

          <h2 id="which-to-choose">Which should you choose?</h2>
          <ul>
            <li><strong>Lawn or landscaping crew that needs chemical tracking or snow dispatch:</strong> Service Autopilot Pro, the plan where both appear.</li>
            <li><strong>Owner plus one crew member on a tight budget:</strong> Service Autopilot Startup at $49 plus the sign-up fee, against $149 for Housecall Pro Essentials.</li>
            <li><strong>Three to eight people who need QuickBooks Online and published prices:</strong> Housecall Pro Essentials or MAX.</li>
            <li><strong>No annual commitment:</strong> Housecall Pro, which sells month to month.</li>
            <li><strong>Published card and ACH rates:</strong> Housecall Pro.</li>
            <li><strong>Mixed home services or HVAC work:</strong> Housecall Pro, which sells to home services and has a separate HVAC package.</li>
          </ul>
          <p>
            Looking wider? See{' '}
            <Link href="/compare/housecall-pro-alternatives" className={A}>Housecall Pro alternatives</Link>,{' '}
            <Link href="/compare/service-autopilot-alternatives" className={A}>Service Autopilot alternatives</Link>,{' '}
            <Link href="/compare/jobber-vs-service-autopilot" className={A}>Jobber vs Service Autopilot</Link>,{' '}
            <Link href="/compare/fieldroutes-vs-service-autopilot" className={A}>FieldRoutes vs Service Autopilot</Link>,{' '}
            <Link href="/compare/service-autopilot-vs-quoteiq" className={A}>Service Autopilot vs QuoteIQ</Link> and{' '}
            <Link href="/compare/housecall-pro-vs-quoteiq" className={A}>Housecall Pro vs QuoteIQ</Link>.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: Housecall Pro vs Service Autopilot">
            Service Autopilot’s plans carry the lawn and snow features, with chemical tracking, snow dispatch
            and route optimization on Pro, but its sign-up fee, extra licenses, card rates and contract terms are
            not published. Housecall Pro is the general home services choice, with users included per plan,
            month-to-month billing, published card fees and QuickBooks Online from Essentials, and no lawn-specific
            feature documented. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains why we show only prices
            vendors publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/pricing/housecall-pro" className="text-orange-600 hover:text-orange-800">Housecall Pro pricing →</Link>
            <Link href="/pricing/service-autopilot" className="text-orange-600 hover:text-orange-800">Service Autopilot pricing →</Link>
            <Link href="/pricing" className="text-orange-600 hover:text-orange-800">FSM software pricing →</Link>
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
