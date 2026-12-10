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
 * /compare/jobber-vs-service-autopilot: targets "jobber vs service autopilot". No GSC data for this
 * topic yet.
 *
 * Jobber prices, bands, billing options, trial, add-ons, payment fees and plan features come only from
 * /pricing/jobber (Jobber pricing page and help center, checked 2026-11-03; the page labels its prices
 * USD). Other Jobber facts reuse the live site: Terms of Service (last updated September 22, 2026; cancel
 * 30 days before renewal) read 2026-11-21 per /compare/jobber-vs-servicem8; route optimization on
 * Connect, Grow and Plus, web app, admins only (help center 2026-11-19); industries list including
 * landscaping and lawn care (home page 2026-11-21); recurring jobs (help 2026-11-19) and automatic
 * payments from Connect (help 2026-11-20) per /by-industry/landscaping and /compare/jobber-vs-gorilladesk;
 * chemical tracking with registration numbers and target pests on "select plans", entered on jobber.com
 * not the mobile app (feature page and help 2026-11-07) per /guides/pesticide-application-record-software
 * (newer than /by-industry/landscaping, which said no lawn tool documented chemical records).
 * getjobber.com was not refetched.
 * Service Autopilot facts come only from /pricing/service-autopilot and the b26 research notes (pricing
 * page and credit card processing page, checked 2026-11-29). Its pricing page shows "$" and says it
 * serves the US and Canada without naming a currency; said once on the page. Its Terms of Service page
 * returned no terms text and its help center failed, so contract length, renewal, notice, refunds and
 * governing law are "not documented".
 * Conflicts, stated on the page: Service Autopilot's Elite card lists QuickBooks integration, two-way
 * texting, client portal and other items as included while its chart marks those rows "Call for
 * Pricing"; Jobber's pricing page (renews unless set to non-renew) and its terms (cancel 30 days before
 * renewal), both stated; Jobber does not say whether extra seats bill the same on every billing option.
 * Not used: Service Autopilot's "Most popular" label, the Xplor master terms PDF (never names Service
 * Autopilot), search snippets about its renewal, notice or license removal, Jobber's ended introductory
 * offer, third-party prices, ratings, and either vendor's claims about the other. No snow, multi-day or
 * multi-location feature is claimed for Jobber (its industry pages blocked our checks). Cost examples are
 * arithmetic on published prices and match login counts only. Nothing tested hands-on.
 */

const PATH = '/compare/jobber-vs-service-autopilot'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Jobber vs Service Autopilot (2026): User Bands vs License Plans'
const DESCRIPTION =
  'Jobber prices by user band from $29 a month; Service Autopilot sells license plans from $49 plus a sign-up fee. Compare lawn crew costs, features and terms.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/jobber-vs-service-autopilot',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'Jobber vs Service Autopilot', href: PATH },
]

const rows: { feature: string; jobber: string; sa: string }[] = [
  { feature: 'What sets the price', jobber: 'Plan plus team band: 1 user, or 5, 10 or 15 users, at three billing options', sa: 'Plan only: each plan includes a fixed number of office users and mobile licenses; prices are not labelled per user' },
  { feature: 'Published prices', jobber: 'Annual prepaid: Core $29, Connect $99, Grow $149 (1 user), Plus $399 (5 users); no commitment: $49, $139, $199, $499', sa: 'Startup $49, Pro $199, Pro Plus $499 a month on annual subscription rates; Elite “Contact for pricing”' },
  { feature: 'Logins included', jobber: 'Connect, Grow, Plus bands of 5, 10 or 15 users (office and field alike); Core is 1 user plus at most one extra seat', sa: '1 office user on Startup, Pro and Pro Plus, 2 on Elite; 1, 2, 5 or 8 mobile licenses' },
  { feature: 'Extra users', jobber: '$29 a month per seat; seat billing by billing option not stated; 16 or more users: contact sales', sa: 'Extra license price not published' },
  { feature: 'Sign-up fee', jobber: 'None listed in our sources', sa: 'Every priced plan adds a sign-up fee; amount not published' },
  { feature: 'Billing options', jobber: 'Annual prepaid (paid upfront), 1-year commitment billed monthly, or no commitment', sa: '“All pricing is based on annual subscription rates”; does not say whether billed monthly or up front' },
  { feature: 'Free trial', jobber: '14 days on Grow, no credit card; add-ons not available during the trial', sa: 'No free trial on the pricing page; demo offered' },
  { feature: 'Contract and cancellation', jobber: 'No-commitment option cancels any time; 1-year commitment bills to term end; annual prepaid non-refundable; renews unless set to non-renew (terms: cancel 30 days before renewal)', sa: 'Downgrades take effect at the end of the contract period; contract length, renewal, notice and refunds not documented' },
  { feature: 'QuickBooks', jobber: 'QuickBooks Online and Xero from Connect ($99, 1 user, billed annually); no Desktop listed', sa: 'QuickBooks integration listed on the Elite card but marked “Call for Pricing” in the chart; Online or Desktop not stated' },
  { feature: 'Payment fees', jobber: 'Cards online 2.9% + 30¢; Tap to Pay 2.7% + 30¢; ACH 1% (US only); instant payout +1%', sa: 'Built-in processing through Xplor Pay; card and ACH rates not published' },
  { feature: 'Route optimization and GPS', jobber: 'Route optimization and GPS tracking from Connect; routing runs on the web app, admins only', sa: 'Route optimization from Pro; FleetSharp integration (GPS) marked “Call for Pricing”' },
  { feature: 'Lawn and snow features', jobber: 'Lists landscaping and lawn care among its industries; recurring jobs; chemical tracking on “select plans” (plan not named), entered on jobber.com', sa: 'Chemical tracking, snow dispatch, multi-day jobs and asset tracking from Pro' },
  { feature: 'Job costing and automations', jobber: 'Job costing and a custom automation builder on Grow; automated reminders and follow-ups from Connect', sa: 'Job costing from Pro; automations and automation workflows from Pro Plus' },
  { feature: 'Texting and client portal', jobber: 'Client hub and online booking on every plan; two-way texting from Grow', sa: 'Two-way texting and client portal listed on the Elite card but marked “Call for Pricing” in the chart' },
]

const faqs = [
  {
    question: 'Is Jobber cheaper than Service Autopilot?',
    answer:
      'On published prices, usually yes for the same number of logins, before Service Autopilot’s unpublished sign-up fee. The exception is an owner plus one crew member: Service Autopilot Startup is $49 plus the fee, against $58 for Jobber Core with its one extra seat billed annually. An owner plus two crew members with route optimization costs $149 a month on Jobber’s 5-user Connect band billed annually, against $199 a month for Service Autopilot Pro on annual rates plus the sign-up fee. Service Autopilot Pro also includes job costing and chemical tracking, which Jobber puts on Grow and “select plans”, so compare features as well as price.',
  },
  {
    question: 'Does Service Autopilot charge per user like Jobber?',
    answer:
      'No. Service Autopilot prices each plan with a fixed set of licenses: one office user on Startup, Pro and Pro Plus (two on Elite) and one, two, five or eight mobile licenses. It does not publish the price of an extra license. Jobber sells 1-user plans and 5, 10 and 15 user bands, and lists extra seats at $29 a month.',
  },
  {
    question: 'Which has chemical tracking and route optimization for lawn care?',
    answer:
      'Both document them. Service Autopilot lists route optimization and chemical tracking from Pro ($199 a month on annual rates plus a sign-up fee), along with snow dispatch. Jobber has route optimization from Connect, run on the web app by admins, and documents chemical tracking with registration numbers and target pests on “select plans” without naming which, entered on jobber.com rather than the mobile app. Ask Jobber which plan includes it.',
  },
  {
    question: 'Which works with QuickBooks?',
    answer:
      'Jobber syncs with QuickBooks Online and Xero from Connect, $99 a month billed annually for one user, and does not list QuickBooks Desktop. Service Autopilot lists QuickBooks integration on its Elite plan card, but its comparison chart marks QuickBooks “Call for Pricing” and does not say whether it is Online or Desktop, so ask which plan includes it and at what price.',
  },
  {
    question: 'Can I cancel Jobber or Service Autopilot at any time?',
    answer:
      'Jobber’s no-commitment monthly option can be cancelled at any time; a 1-year commitment bills to the end of the term, annual prepaid is non-refundable, and its terms ask you to cancel 30 days before renewal. Service Autopilot prices on annual subscription rates and says downgrades take effect at the end of your contract period, but its contract length, renewal and notice terms are not documented in the pages we could read. Get them in writing before you sign.',
  },
  {
    question: 'Can I try Jobber or Service Autopilot for free?',
    answer:
      'Jobber offers a 14-day free trial of Grow with no credit card. Service Autopilot’s pricing page lists no free trial and offers a demo instead.',
  },
]

const sources = [
  { name: 'Jobber pricing (plans, bands, billing options, trial, add-ons, payment fees, plan features)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-03' },
  { name: 'Jobber Terms of Service (last updated September 22, 2026)', url: 'https://www.getjobber.com/terms-of-service/', checked: '2026-11-21' },
  { name: 'Jobber home (industries list includes landscaping and lawn care)', url: 'https://www.getjobber.com/', checked: '2026-11-21' },
  { name: 'Jobber help: Manage Team (extra seats, Core one-seat limit)', url: 'https://help.getjobber.com/en/articles/manage-teamhow-to-add-manage-and-deactivate-team-members/', checked: '2026-11-03' },
  { name: 'Jobber help: route optimization (Connect, Grow, Plus; web app, admins)', url: 'https://help.getjobber.com/en/articles/route-optimization-new-schedule/', checked: '2026-11-19' },
  { name: 'Jobber help: create a recurring job', url: 'https://help.getjobber.com/hc/en-us/articles/115009542848-Create-a-Recurring-Job', checked: '2026-11-19' },
  { name: 'Jobber help: automatic payments', url: 'https://help.getjobber.com/hc/en-us/articles/360036931633-Automatic-Payments', checked: '2026-11-20' },
  { name: 'Jobber chemical tracking (registration numbers, target pests)', url: 'https://www.getjobber.com/features/chemical-tracking/', checked: '2026-11-07' },
  { name: 'Jobber help: chemical tracking (select plans, jobber.com only)', url: 'https://help.getjobber.com/en/articles/chemical-tracking/', checked: '2026-11-07' },
  { name: 'Jobber help: bank payments (ACH)', url: 'https://help.getjobber.com/hc/en-us/articles/1500004781762-Bank-Payments-ACH', checked: '2026-11-03' },
  { name: 'Jobber help: Tap to Pay', url: 'https://help.getjobber.com/hc/en-us/articles/34647042014615-Tap-to-Pay', checked: '2026-11-03' },
  { name: 'Service Autopilot pricing (plans, licenses, sign-up fee, chart, FAQ)', url: 'https://www.serviceautopilot.com/pricing/', checked: '2026-11-29' },
  { name: 'Service Autopilot credit card processing (Xplor Pay)', url: 'https://www.serviceautopilot.com/credit-card-processing/', checked: '2026-11-29' },
  { name: 'Service Autopilot Terms of Service (no terms text returned)', url: 'https://www.serviceautopilot.com/terms-of-service/', checked: '2026-11-29' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function JobberVsServiceAutopilotPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/jobber-vs-service-autopilot"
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
            Jobber vs Service Autopilot: <span className="text-orange-400">user bands or license plans for lawn crews</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            For lawn care and landscaping businesses: how each one charges, what a crew of your size would pay,
            lawn features, QuickBooks, payment fees and contract terms, from each vendor’s own pages, checked
            November 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="November 2026">
          <p>
            <strong>Jobber</strong> publishes band prices up to 15 users: $29 a month billed annually for one
            user on Core, then bands of 5, 10 and 15 users, with a no-commitment option you can cancel any time
            and a 14-day trial. <strong>Service Autopilot</strong> sells plans with a fixed set of licenses,
            Startup $49, Pro $199 and Pro Plus $499 a month on annual rates, each plus a sign-up fee it does not
            publish; Elite is quote only, extra licenses are not priced and its contract terms are not documented.
            Service Autopilot packs route optimization, job costing, chemical tracking and snow dispatch into Pro;
            Jobber spreads its features across Connect and Grow. On published prices Jobber costs less for
            most crew sizes we worked out, though not for an owner plus one crew member, so count your crew and
            the features you need first.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Jobber vs Service Autopilot at a glance</h2>
          <p className={SUB}>
            Documented capabilities and published prices only, not a hands-on test or a score. Jobber lists its
            prices in USD; Service Autopilot shows “$” and says it serves the US and Canada without naming a
            currency. Sources and check dates are at the end of this page.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">Jobber</th>
                  <th scope="col" className="p-3.5">Service Autopilot</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.jobber}</td>
                    <td className="p-3.5">{r.sa}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[13px] text-slate-500 dark:text-slate-400">
            Service Autopilot’s Elite plan card lists QuickBooks integration, two-way texting, the client portal,
            Smart Maps, email integration and Accelerate as included, while its comparison chart marks those rows
            “Call for Pricing”. The chart could not be matched cell by cell to each plan, so ask which apply to
            yours.
          </p>
        </section>

        <div className="prose-body mt-12">
          <h2 id="pricing">How each one charges</h2>
          <p>
            Jobber sets the price by plan and team band, and every band up to 15 users is published. Billed
            annually, Core is $29 for one user (with one extra seat at most), Connect $99 and Grow $149 for one
            user, and Plus $399 for five. The 5-user bands are Connect $149 and Grow $229; 10 users, $229 and
            $299; 15 users, $299 and $399. Extra users are listed at $29 a month, though Jobber does not say
            whether seats bill the same on every billing option. Each plan is sold three ways: annual prepaid
            (paid upfront), a 1-year commitment billed monthly, or no commitment at a higher rate, such as $49
            for Core or $199 for the 5-user Connect band. Every band is in our{' '}
            <Link href="/pricing/jobber" className={A}>Jobber pricing</Link> guide.
          </p>
          <p>
            Service Autopilot sets the price by plan, and each plan comes with a fixed set of licenses rather than
            a per-user rate. Startup ($49 a month) includes one office user and one mobile license, Pro ($199)
            one office user and two mobile licenses, Pro Plus ($499) one office user and five mobile licenses,
            and Elite (contact for pricing) two office users and eight mobile licenses. Its chart describes the
            office user as a “Full Web/Mobile Office User”. Every priced plan adds a sign-up fee, and the page
            says “All pricing is based on annual subscription rates” without saying whether you pay monthly or up
            front. Neither the sign-up fee nor the price of an extra license is published. Details are on{' '}
            <Link href="/pricing/service-autopilot" className={A}>Service Autopilot pricing</Link>.
          </p>

          <h2 id="cost-examples">What a lawn crew would pay</h2>
          <p>
            Arithmetic on published monthly prices: Jobber at annual-prepaid rates (no-commitment in brackets
            where a band price is published), Service Autopilot on its annual rates. Before Service Autopilot’s
            sign-up fee, add-ons and card fees. These match login counts, with the owner as the office user, not
            every feature; they are not quotes.
          </p>
          <ul>
            <li><strong>Owner plus one crew member, scheduling and invoicing:</strong> Service Autopilot Startup at $49 plus the sign-up fee (one office user, one mobile license). Jobber Core with its one extra seat is $29 + $29 = $58, so here Service Autopilot’s monthly rate is lower.</li>
            <li><strong>Owner plus two crew members, route optimization:</strong> Service Autopilot Pro at $199 plus the sign-up fee. Jobber’s 5-user Connect band is $149 ($199 no commitment), less than one user plus two seats ($157).</li>
            <li><strong>Same crew, also job costing:</strong> Service Autopilot Pro already includes it, at $199 plus the sign-up fee. Jobber Grow for one user plus two seats is $149 + 2 × $29 = $207, against $229 for the 5-user Grow band ($299 no commitment).</li>
            <li><strong>Owner plus three crew members, route optimization:</strong> no comparison is possible. Pro includes two mobile licenses and Service Autopilot does not publish the extra-license price, so the choice is Pro plus one license at an unknown price or Pro Plus at $499 plus the sign-up fee. Jobber’s 5-user Connect band is $149.</li>
            <li><strong>Owner plus five crew members, automations:</strong> Service Autopilot Pro Plus at $499 plus the sign-up fee (one office user, five mobile licenses). Jobber Grow, which has the custom automation builder, is the 5-user band plus one seat, $229 + $29 = $258, less than the 10-user band at $299.</li>
            <li><strong>Two office users and eight crew members:</strong> Service Autopilot Elite is quote only. Jobber’s 10-user bands are Connect $229, Grow $299 and Plus $449 ($299, $399 and $599 no commitment).</li>
          </ul>
          <p>
            Over twelve months at the listed rates, Service Autopilot Pro is $2,388 plus the sign-up fee, and
            Jobber’s 5-user Connect band is $1,788 paid upfront. Features do not line up one to one: Service
            Autopilot Pro bundles chemical tracking and snow dispatch, Jobber does not name the plan for its
            chemical tracking, and Service Autopilot’s QuickBooks integration is priced on request.
          </p>

          <h2 id="lawn-features">Lawn care features each documents</h2>
          <p>
            Service Autopilot’s Startup plan covers scheduling and dispatch, invoicing with integrated payments,
            expense tracking and customer management. Pro adds route optimization, a dispatch calendar,
            multi-day jobs, lead tracking, job costing, asset, expense and employee tracking, chemical tracking,
            snow dispatch and custom reports. Pro Plus adds automations and automation workflows. Its pages do
            not describe which fields the chemical tracking stores.
          </p>
          <p>
            Jobber lists landscaping and lawn care among its industries and supports recurring jobs. Online
            booking and a client hub come on every plan. Connect adds route optimization, GPS tracking,
            automated reminders and automatic payments; its routing runs in the web app and only admins can use
            it. Grow adds job costing, two-way texting and a custom automation builder. Jobber documents chemical
            tracking with registration numbers and target pests on “select plans” without naming which, entered
            on jobber.com rather than the mobile app. We found no snow or multi-day job features for Jobber in
            our sources, because its industry pages blocked our checks. See our{' '}
            <Link href="/guides/pesticide-application-record-software" className={A}>pesticide application record software</Link>{' '}
            guide and the <Link href="/by-industry/landscaping" className={A}>landscaping software</Link> guide.
          </p>

          <h2 id="accounting">QuickBooks and payments</h2>
          <p>
            Jobber syncs with QuickBooks Online and Xero from Connect, $99 a month billed annually for one user,
            and does not list QuickBooks Desktop. Service Autopilot lists QuickBooks integration on its Elite
            card, marks it “Call for Pricing” in its chart and does not say whether it connects to Online or
            Desktop. Our <Link href="/quickbooks" className={A}>QuickBooks guide</Link> covers both versions.
          </p>
          <p>
            Jobber publishes 2.9% + 30¢ for cards paid online, 2.7% + 30¢ for Tap to Pay, 1% for US bank (ACH)
            payments and an extra 1% for instant payouts. Service Autopilot offers built-in processing through
            Xplor Pay, a sister company under Xplor Technologies, with stored cards and field payments, but
            publishes no card or ACH rates. Ask for them with your quote.
          </p>

          <h2 id="contracts">Trials, contracts and cancellation</h2>
          <p>
            Jobber offers a 14-day trial of Grow with no credit card. Its annual prepaid billing is paid upfront
            and non-refundable, a 1-year commitment keeps billing until the term ends, and the no-commitment
            option can be cancelled any time. Its pricing page says plans renew unless set to non-renew, and its
            terms ask you to cancel 30 days before renewal.
          </p>
          <p>
            Service Autopilot lists no free trial and offers a demo. Its pricing FAQ says upgrades can happen any
            time and downgrades take effect at the end of your contract period, but it does not state the
            contract length. When we checked, its Terms of Service page returned no terms text and its help
            center did not load, so renewal, notice, refunds, governing law and data export are not documented.
            Ask for the order form, the sign-up fee and the term in writing. Our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            lists the clauses to check.
          </p>

          <h2 id="which-to-choose">Which should you choose?</h2>
          <ul>
            <li><strong>You want prices published before you talk to sales:</strong> Jobber.</li>
            <li><strong>You want a monthly option you can cancel, or a free trial:</strong> Jobber.</li>
            <li><strong>One office user and two crew logins needing routing, job costing, chemical tracking and snow dispatch in one plan:</strong> Service Autopilot Pro, once you have the sign-up fee in writing.</li>
            <li><strong>Crews of three to five who need routing on a budget:</strong> Jobber’s 5-user Connect band at $149 billed annually.</li>
            <li><strong>QuickBooks Online sync at a published price:</strong> Jobber from Connect.</li>
            <li><strong>Ten or more logins:</strong> Jobber publishes bands up to 15 users; Service Autopilot Elite is quote only.</li>
          </ul>
          <p>
            Looking wider? See <Link href="/compare/jobber-alternatives" className={A}>Jobber alternatives</Link>,{' '}
            <Link href="/compare/service-autopilot-alternatives" className={A}>Service Autopilot alternatives</Link>,{' '}
            <Link href="/compare/service-autopilot-vs-quoteiq" className={A}>Service Autopilot vs QuoteIQ</Link>,{' '}
            <Link href="/compare/fieldroutes-vs-service-autopilot" className={A}>FieldRoutes vs Service Autopilot</Link>,{' '}
            <Link href="/compare/jobber-vs-quoteiq" className={A}>Jobber vs QuoteIQ</Link> and{' '}
            <Link href="/compare/jobber-vs-gorilladesk" className={A}>Jobber vs GorillaDesk</Link>. If routing is the
            main need, read our <Link href="/guides/route-optimization-software" className={A}>route optimization guide</Link>.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: Jobber vs Service Autopilot">
            Jobber publishes band prices up to 15 users, offers a no-commitment option and a trial, and costs less
            for most crew sizes on published prices. Service Autopilot bundles lawn features such as chemical
            tracking and snow dispatch into Pro, but adds a sign-up fee, does not price extra licenses and does not
            document its contract terms. Our <Link href="/how-we-review" className={A}>review method</Link> explains
            why we show only what vendors publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/pricing/jobber" className="text-orange-600 hover:text-orange-800">Jobber pricing →</Link>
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
