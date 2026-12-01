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
 * /compare/tradify-vs-synchroteam: targets "tradify vs synchroteam". No GSC data for this topic yet.
 *
 * Tradify facts reuse /pricing/tradify and the b16 to b28 notes: pricing page, home page, Stripe
 * payments page and Product-Specific Terms (all checked 2026-11-25), the features page (2026-11-25),
 * the job costing, Connections and customer enquiry feature pages (2026-11-26) and the job tracking
 * feature page (2026-11-30). Synchroteam facts reuse /pricing/synchroteam and b23/research_synchroteam.md:
 * pricing page (USD view), payment processing page, notifications page and Terms and Conditions
 * (all checked 2026-11-28), plus the feature list as read on 2026-11-30 (b28 notes).
 *
 * Conflicts, each stated where used: Tradify's pricing page shows monthly prices only, while its terms
 * mention "yearly charges" and its job costing page mentions annual plans; Tradify's pricing page puts
 * subcontractor scheduling on Pro, while its Connections page names no plan. Synchroteam's pricing FAQ
 * calls it "a month-to-month agreement" and says it collects each month upfront, while the same FAQ and
 * the terms offer annual billing; its terms say data is deleted "in our normal course of business
 * operations" (6.1) and "immediately after the termination" (14.2). Tradify's pricing page prints "$"
 * with no currency code (said once); Synchroteam's page is in US dollars. Nothing converted.
 *
 * Not used: Tradify's help center (403 in b16, never fetched), so no pro-rating or annual billing detail;
 * Tradify's governing law (in Access Group terms not read); Synchroteam's help center (403) and euro
 * prices; either vendor's comparison pages or claims about the other. Cost examples are arithmetic on
 * published per-user prices. Nothing tested hands-on.
 */

const PATH = '/compare/tradify-vs-synchroteam'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Tradify vs Synchroteam (2026): Per-User Plans, Routing, Terms'
const DESCRIPTION =
  'Tradify charges $47 to $61 per user; Synchroteam $39 to $79 per login with the first admin free. Compare what each plan adds, routing, card fees and terms.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/tradify-vs-synchroteam',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'Tradify vs Synchroteam', href: PATH },
]

const rows: { feature: string; tradify: string; synchro: string }[] = [
  { feature: 'Who you pay for', tradify: 'Every user, per month; the pages we read do not say how users are counted or whether any user type is free', synchro: 'Every user login (Administrator, Manager, Mobile Worker); the first administrator is free with one paid mobile worker; a mobile worker license covers one device' },
  { feature: 'Plans and prices', tradify: 'Lite $47, Pro $51, Plus $61 per user a month; Custom for large teams on request. Prices in $ with no currency code', synchro: 'Standard $39 and Premium $64 per user a month billed annually, or $49 and $79 paid monthly, in US dollars' },
  { feature: 'Billing options', tradify: 'Monthly prices only on the pricing page; the terms mention yearly charges and a feature page mentions annual plans', synchro: 'Annual or monthly; the FAQ also calls it month to month and says each month is collected upfront' },
  { feature: 'Adding and removing users', tradify: 'Not documented on the pages we could read', synchro: 'Added users are prorated and charged straight away; removed licenses lower the bill from the next cycle' },
  { feature: 'What the higher plans add', tradify: 'Pro: branding, inquiry form and inbox, recurring jobs, progress invoicing, costing, timesheets, subcontractor scheduling. Plus: purchase orders, service reminders, job tasks, bulk invoicing, SmartTools', synchro: 'Premium adds one thing, Route Optimization; Standard has every other feature' },
  { feature: 'Routing and maps', tradify: 'Interactive map with live staff locations; route optimization not documented', synchro: 'Route Optimization on Premium only' },
  { feature: 'Mobile and offline', tradify: 'iOS and Android apps; offline use not documented', synchro: 'Offline mobile client for iOS and Android on both plans; offline limits not documented' },
  { feature: 'Accounting and API', tradify: 'Xero and QuickBooks sync from Lite; Online vs Desktop not stated; API not documented', synchro: 'QuickBooks Online two-way sync, Xero and Sage connectors and a free API on both plans; Desktop not mentioned' },
  { feature: 'Customer-facing tools and texts', tradify: 'Online forms and emails to collect leads; no customer portal mentioned; text message pricing not documented', synchro: 'Online booking form and customer portal (jobs, quotes, invoices); free email notifications; text credits from $12 for 50' },
  { feature: 'Card payments', tradify: 'Stripe: 3.1% + $0.30 per card charge; first payout 7 days after payment, then 2 days; fee can be passed to the customer', synchro: 'Stripe: 3.4% + $0.30 per US transaction (Visa, Mastercard, Amex); no module fee; payout timing and ACH not documented' },
  { feature: 'Trial, setup and extras', tradify: '14-day trial, no credit card; free one-on-one training and phone support; Instant Website $12 a month; free Connections for subcontractors', synchro: '14-day trial, no credit card; free setup and training; no setup, hosting or upgrade fees; one-click data import and export' },
  { feature: 'Cancellation and refunds', tradify: 'Cancel any time in the app (terms 5.1.2); monthly or yearly charges not refunded (5.1.3); price-change notice not stated', synchro: 'FAQ: cancel any time, all sales final. Terms: cancellation takes effect immediately, no refunds for partial or unused months; prices can change on 14 days’ notice' },
  { feature: 'Contracting party and law', tradify: 'Tradify Limited, incorporated in New Zealand; governing law sits in Access Group terms we did not read', synchro: 'Synchroteam Inc.; Florida and US law, Miami-Dade County courts; terms last updated June 28, 2018' },
]

const faqs = [
  {
    question: 'Is Synchroteam cheaper than Tradify?',
    answer:
      'On published prices, usually, because Synchroteam’s first administrator login is free and Standard starts lower. Counting every person as a user, a five-person team (one office admin, four field staff) pays $235 a month on Tradify Lite, against $196 on Synchroteam Standard paid monthly or $156 billed annually. Synchroteam Premium paid monthly ($316) costs more than Tradify Plus ($305) for that team. This is arithmetic only; Tradify prints no currency code and does not say how it counts users.',
  },
  {
    question: 'Do office staff need a paid login?',
    answer:
      'On Synchroteam, every Administrator, Manager and Mobile Worker is a paid login, except the first administrator, which is free with at least one paid mobile worker. Tradify prices every plan per user but does not say on the pages we read whether office users are charged the same as field users, so ask before adding admin accounts.',
  },
  {
    question: 'What does Tradify Plus or Synchroteam Premium add?',
    answer:
      'Synchroteam Premium adds only Route Optimization; Standard has every other feature. Tradify’s plans step up in features: Pro adds recurring jobs, progress invoicing, job costing, timesheets and subcontractor scheduling, and Plus adds purchase orders, service reminders, job tasks, bulk invoicing, kit bundles and the SmartTools (SmartRead for Bills and SmartWrite).',
  },
  {
    question: 'Which one optimizes routes?',
    answer:
      'Synchroteam, on Premium at $64 per user a month billed annually or $79 monthly. Tradify shows an interactive map with live staff locations, but route optimization is not documented on the Tradify pages we read.',
  },
  {
    question: 'Can I cancel Tradify or Synchroteam and get a refund?',
    answer:
      'Both let you cancel at any time and neither refunds what you have paid. Tradify’s terms say monthly or yearly charges are not refunded when you cancel. Synchroteam’s FAQ says all sales are final, and its terms say there are no refunds for partial or unused months. Synchroteam’s terms also say data is deleted after you cancel, so export first with either.',
  },
  {
    question: 'Which charges less to take card payments?',
    answer:
      'Tradify lists 3.1% + $0.30 per card charge through Stripe, so a $1,000 invoice costs $31.30. Synchroteam lists 3.4% + $0.30 per US transaction through Stripe, or $34.30 on the same invoice. Tradify lets you pass the fee on to your customer; Synchroteam’s page does not say.',
  },
]

const sources = [
  { name: 'Tradify pricing (plans, per-user prices, plan features, Instant Website, trial)', url: 'https://www.tradifyhq.com/pricing', checked: '2026-11-25' },
  { name: 'Tradify home (14-day trial, training and phone support)', url: 'https://www.tradifyhq.com/', checked: '2026-11-25' },
  { name: 'Tradify features (iOS and Android apps, live staff locations)', url: 'https://www.tradifyhq.com/features', checked: '2026-11-25' },
  { name: 'Tradify job tracking software (interactive map, job tasks, recurring jobs)', url: 'https://www.tradifyhq.com/features/job-tracking-software', checked: '2026-11-30' },
  { name: 'Tradify job costing (QuickBooks sync, annual plans mention)', url: 'https://www.tradifyhq.com/features/job-costing-software', checked: '2026-11-26' },
  { name: 'Tradify Connections (free subcontractor access)', url: 'https://www.tradifyhq.com/features/connections', checked: '2026-11-26' },
  { name: 'Tradify customer enquiry software (online forms, email, Stripe payments)', url: 'https://www.tradifyhq.com/features/customer-enquiry-software-app', checked: '2026-11-26' },
  { name: 'Tradify payments with Stripe (card fees, payouts, passing on fees)', url: 'https://www.tradifyhq.com/credit-card-payments-with-stripe', checked: '2026-11-25' },
  { name: 'Tradify Product-Specific Terms of Service', url: 'https://www.tradifyhq.com/terms', checked: '2026-11-25' },
  { name: 'Synchroteam pricing (plans, annual and monthly prices, user logins, billing FAQ)', url: 'https://www.synchroteam.com/pricing.php', checked: '2026-11-28' },
  { name: 'Synchroteam feature list (Premium feature, offline client, connectors, portal, booking form)', url: 'https://www.synchroteam.com/product-tour-feature-list.php', checked: '2026-11-30' },
  { name: 'Synchroteam payment processing (Stripe rates)', url: 'https://www.synchroteam.com/extension-payment-processing.php', checked: '2026-11-28' },
  { name: 'Synchroteam notifications (text message credit bundles)', url: 'https://www.synchroteam.com/extension-notifications.php', checked: '2026-11-28' },
  { name: 'Synchroteam Terms and Conditions (last updated June 28, 2018)', url: 'https://www.synchroteam.com/terms-and-conditions.php', checked: '2026-11-28' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function TradifyVsSynchroteamPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/tradify-vs-synchroteam"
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
            Tradify vs Synchroteam: <span className="text-orange-400">two per-user tools, priced differently</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Who counts as a user, what each plan adds, routing, card fees, cancellation and the company you
            contract with, from each vendor’s own pages, checked November 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="November 2026">
          <p>
            Both charge per user. <strong>Tradify</strong> lists Lite $47, Pro $51 and Plus $61 per user a
            month, with features added at each step, such as job costing and timesheets on Pro and purchase
            orders on Plus. <strong>Synchroteam</strong> lists Standard $39 and Premium $64 per user login a
            month billed annually ($49 and $79 monthly), gives the first administrator login free, and
            separates its plans by one feature: Route Optimization on Premium. Synchroteam documents an offline
            mobile client, a free API and a customer portal; Tradify documents a live staff map and lower card
            fees (3.1% + $0.30 against 3.4% + $0.30). Neither refunds charges when you cancel.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Tradify vs Synchroteam at a glance</h2>
          <p className={SUB}>
            Documented capabilities and published prices only, not a hands-on test or a score. Tradify’s
            pricing page prints prices in $ with no currency code (its footer shows a US address), so confirm
            the currency on your quote; Synchroteam’s prices are in US dollars. Sources and check dates are at
            the end of this page.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">Tradify</th>
                  <th scope="col" className="p-3.5">Synchroteam</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.tradify}</td>
                    <td className="p-3.5">{r.synchro}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="pricing">Who counts as a user</h2>
          <p>
            Tradify prices every listed plan per user per month: Lite $47, Pro $51 and Plus $61, with a Custom
            plan for large teams priced on request. Its pricing page shows no annual option, setup fee or
            minimum number of users, and does not say whether office staff and field staff are charged the
            same. Its terms mention “monthly or yearly charges” and its job costing page mentions annual plans,
            so ask Tradify about annual terms in writing. Full details are in our{' '}
            <Link href="/pricing/tradify" className={A}>Tradify pricing</Link> guide.
          </p>
          <p>
            Synchroteam prices per user login. Administrators, Managers and Mobile Workers each need a login,
            and a mobile worker license covers access from one device. The first administrator login is free,
            but only alongside at least one paid mobile worker. Standard is $39 and Premium $64 per login a
            month billed annually, or $49 and $79 paid monthly. Users added mid-cycle are prorated and charged
            straight away; removed licenses lower the total from the next billing cycle, with no credit for the
            current one. See <Link href="/pricing/synchroteam" className={A}>Synchroteam pricing</Link>.
          </p>

          <h2 id="cost-examples">What a team pays each month</h2>
          <p>
            Arithmetic on published prices, before tax, text messages and card fees. We count every person as a
            Tradify user, because Tradify does not say otherwise, and give the first Synchroteam administrator
            free. Tradify shows monthly prices only, so the closest match is Synchroteam paid monthly; its
            annual rate is in brackets.
          </p>
          <ul>
            <li><strong>Owner in the office plus one technician:</strong> Tradify Lite 2 × $47 = $94; Synchroteam Standard $49 ($39), Premium $79 ($64).</li>
            <li><strong>One admin plus four field staff:</strong> Tradify Lite $235, Pro $255, Plus $305; Synchroteam Standard 4 × $49 = $196 ($156), Premium 4 × $79 = $316 ($256).</li>
            <li><strong>One admin, one manager and eight field staff:</strong> Tradify Lite $470, Pro $510, Plus $610; Synchroteam Standard 9 × $49 = $441 ($351), Premium 9 × $79 = $711 ($576).</li>
          </ul>
          <p>
            Synchroteam Standard costs less than Tradify Lite in every row, and Premium billed annually costs
            less than Tradify Plus. Paid monthly, Synchroteam Premium costs more than Tradify Plus for the five-person and ten-person teams. The prices
            buy different things, though, so compare the plan contents below before you compare totals.
          </p>

          <h2 id="plans">What each plan adds</h2>
          <p>
            Tradify adds features as you move up. Lite covers job management, scheduling with Google Calendar
            sync, quoting and invoicing, pricing and markups, online payments, email tracking and Xero and
            QuickBooks sync. Pro adds custom branding, an inquiry form and email inbox, recurring jobs,
            progress invoicing, costing and bill tracking, timesheets and subcontractor scheduling. Plus adds
            the SmartTools (SmartRead for Bills and SmartWrite), service reminders, job tasks, purchase orders,
            bulk invoicing, kit bundles, staff activity history and job service reports. Tradify’s Connections
            page says subcontractors can join free as Connections without naming a plan, while its pricing
            page lists subcontractor scheduling on Pro.
          </p>
          <p>
            Synchroteam’s two plans differ by a single feature. Its pricing page says Standard includes all
            features except Route Optimization, and its feature list marks Route Optimization as the only
            Premium feature. Both plans list estimates converted to jobs, recurring jobs, quotes, invoices and
            credit notes, photo annotation, signature capture, barcode scanning, customisable reports, an online
            booking form and a customer portal. Job costing and timesheets are not documented on the
            Synchroteam pages we read.
          </p>

          <h2 id="routing">Routing, maps and mobile</h2>
          <p>
            Synchroteam includes Route Optimization on Premium only, so a team that needs it pays $64 per login
            billed annually or $79 monthly. Tradify’s feature pages describe job dashboards and an interactive
            map with live staff locations, but do not describe route optimization. Our{' '}
            <Link href="/guides/route-optimization-software" className={A}>route optimization guide</Link>{' '}
            covers what to check.
          </p>
          <p>
            Both have iOS and Android apps. Synchroteam lists a mobile offline client on both plans, without
            documenting what works offline; offline use is not documented on Tradify’s pages. See our{' '}
            <Link href="/guides/field-service-mobile-app" className={A}>field service mobile app</Link> guide.
          </p>

          <h2 id="accounting">Accounting, customers and texts</h2>
          <p>
            Tradify syncs with Xero and QuickBooks from Lite but does not say whether that means QuickBooks
            Online, Desktop or both. Synchroteam lists QuickBooks Online two-way sync, Xero and Sage connectors
            and a free API on both plans, and does not mention Desktop. If you run Desktop, our{' '}
            <Link href="/quickbooks" className={A}>QuickBooks guide</Link> covers tools that support it.
          </p>
          <p>
            For customers, Tradify describes online forms and emails to collect leads and online payments
            through Stripe, with no customer portal mentioned. Synchroteam lists an online booking form and a
            customer portal for jobs, quotes and invoices. Synchroteam sends email notifications free and sells
            text message credits: 50 for $12, 500 for $90 and 2,000 for $180, with 10 free credits for testing.
            Tradify’s text message pricing is not documented in our sources. Our{' '}
            <Link href="/guides/contractor-texting-software" className={A}>contractor texting guide</Link>{' '}
            compares texting costs across vendors.
          </p>

          <h2 id="payments">Payment fees</h2>
          <p>
            Both process cards through Stripe. Tradify lists 3.1% of the invoice total plus $0.30 per successful
            card charge, with the first payout 7 days after payment and later payouts 2 days after payment, and
            lets you pass the fee on to your customer. Synchroteam lists 3.4% + $0.30 per transaction in the
            USA for Visa, Mastercard and American Express, and charges nothing to activate or maintain the
            payment module. On a $1,000 card payment, that is $31.30 with Tradify and $34.30 with Synchroteam.
            Neither documents a US bank (ACH) rate on the pages we read.
          </p>

          <h2 id="contracts">Contracting party, cancellation and data</h2>
          <p>
            You contract with Tradify Limited, incorporated in New Zealand. Its Product-Specific Terms let you
            cancel at any time through the cancellation process in the app (section 5.1.2) and say monthly or
            yearly charges are not refunded when you cancel (5.1.3). Tradify may suspend or end the service at
            any time (5.1.1). The terms do not state a minimum term, auto-renewal, price-change notice or what
            happens to your data, and they point to Access Group terms for the rest, which we did not read.
          </p>
          <p>
            You contract with Synchroteam Inc., under Florida and US law with courts in Miami-Dade County; its
            terms are marked last updated June 28, 2018. The pricing FAQ calls it a month-to-month agreement you
            can cancel at any time and says all sales are final. The terms say cancelling takes effect
            immediately, give no refunds for partial or unused months, and let Synchroteam change prices on 14
            days’ notice. On data, section 6.1 says it is deleted in the normal course of business, while
            section 14.2 says immediately after termination. Synchroteam lists one-click data export; export
            before you cancel either tool. Our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            compares these clauses across vendors.
          </p>

          <h2 id="which-to-choose">Which should you choose?</h2>
          <ul>
            <li><strong>Lowest per-person price with a free admin login:</strong> Synchroteam Standard.</li>
            <li><strong>Route optimization:</strong> Synchroteam Premium; it is not documented for Tradify.</li>
            <li><strong>Job costing, timesheets, progress invoicing or purchase orders:</strong> Tradify Pro or Plus, where they are listed by plan.</li>
            <li><strong>An offline mobile client, an API or a customer portal:</strong> Synchroteam lists all three on both plans.</li>
            <li><strong>Lower card fees, or passing fees to customers:</strong> Tradify.</li>
            <li><strong>Annual billing at a published discount:</strong> Synchroteam; Tradify’s pricing page shows no annual option.</li>
          </ul>
          <p>
            Looking wider? See <Link href="/compare/tradify-alternatives" className={A}>Tradify alternatives</Link>,{' '}
            <Link href="/compare/synchroteam-alternatives" className={A}>Synchroteam alternatives</Link>,{' '}
            <Link href="/compare/jobber-vs-synchroteam" className={A}>Jobber vs Synchroteam</Link>,{' '}
            <Link href="/compare/servicem8-vs-synchroteam" className={A}>ServiceM8 vs Synchroteam</Link> and{' '}
            <Link href="/compare/servicem8-vs-tradify" className={A}>ServiceM8 vs Tradify</Link>.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: Tradify vs Synchroteam">
            Both bill per person, so headcount drives the cost. Synchroteam is cheaper per login on Standard,
            gives the first admin free and splits its plans only by route optimization. Tradify costs more per
            user but lists job costing, timesheets and purchase orders by plan, and charges less per card
            payment. Neither refunds charges when you cancel. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains why we show only prices
            vendors publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/pricing/tradify" className="text-orange-600 hover:text-orange-800">Tradify pricing →</Link>
            <Link href="/pricing/synchroteam" className="text-orange-600 hover:text-orange-800">Synchroteam pricing →</Link>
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
