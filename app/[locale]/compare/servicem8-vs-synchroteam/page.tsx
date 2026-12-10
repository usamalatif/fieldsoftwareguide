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
 * /compare/servicem8-vs-synchroteam: targets "servicem8 vs synchroteam". No GSC data for this topic yet.
 *
 * ServiceM8 facts come from /pricing/servicem8 and /compare/jobber-vs-servicem8 (US pricing page,
 * home page, help center cost article, payments page, card fee help article, Tap to Pay help, QuickBooks
 * Online help, offline help and Terms of Service, all checked 2026-11-24), plus the Two-Way SMS help
 * article read for /guides/contractor-texting-software (b29 notes, checked 2026-11-30). ServiceM8's US
 * pricing page prints "$" without naming a currency, so its prices are not labelled USD.
 * Synchroteam facts come from /pricing/synchroteam and b23/research_synchroteam.md (pricing page in the
 * default US dollar view, payment processing page, notifications page and Terms and Conditions last
 * updated June 28, 2018, all checked 2026-11-28) and the feature list as re-read for b28 (2026-11-30).
 * Conflicts, all stated on the page: ServiceM8 card fee 3.10% + 30c (payments page) vs 3.05% + 30c (help
 * center, "current as of September 2024"); ServiceM8 "cancel at any time" (help center) vs 30 days'
 * notice before the end of the payment period (terms); Synchroteam "month-to-month agreement" and "we
 * collect each month upfront" (pricing FAQ) vs annual billing offered in the same FAQ and terms 5.1;
 * Synchroteam data deletion "in our normal course of business operations" (6.1) vs "immediately after
 * the termination" (14.2).
 * Not used: ServiceM8's unverified per-job billing option, free-plan bonus jobs and Phone trial length;
 * the Two-Way SMS "free to activate" search snippet; Synchroteam's euro prices and its help center (403);
 * either vendor's claims about the other; ratings; third-party prices.
 * Not documented in our sources: what ServiceM8 counts as a job; Synchroteam live GPS, two-way texting,
 * job costing, AI call answering, payout speed, dispute fee, ACH, offline limits, auto-renewal and
 * whether annual billing is one payment; whether Synchroteam text credits expire.
 * Cost examples are pure arithmetic on published prices, before tax, texts and card fees.
 * Nothing tested hands-on.
 */

const PATH = '/compare/servicem8-vs-synchroteam'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'ServiceM8 vs Synchroteam (2026): Pay per Job or per User Login'
const DESCRIPTION =
  'ServiceM8 prices by jobs a month with unlimited users; Synchroteam charges $39 to $79 per user login, first admin free. Compare cost by team, routing and fees.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/servicem8-vs-synchroteam',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'ServiceM8 vs Synchroteam', href: PATH },
]

const rows: { feature: string; sm8: string; synchro: string }[] = [
  { feature: 'What sets the price', sm8: 'Jobs created a month: each plan has a job allowance; unlimited users on every paid plan', synchro: 'User logins: every Administrator, Manager and Mobile Worker login costs the plan price; no job limit on the pricing page' },
  { feature: 'Plans and prices', sm8: 'Free (1 user, 30 jobs); Starter $29 (50 jobs); Growing $79 (150); Premium $149 (500); Premium Plus $349 (1,500+, then 20¢ a job)', synchro: 'Standard $39 and Premium $64 per user a month billed annually; $49 and $79 paid monthly; US dollars' },
  { feature: 'Office users', sm8: 'No per-user fees on paid plans, so office staff cost nothing extra', synchro: 'First Administrator login free with at least one paid mobile worker; extra admins and managers are paid logins' },
  { feature: 'Billing options', sm8: 'Monthly prices only; no annual option listed', synchro: 'Monthly or annual; annual saves $10 a login on Standard and $15 on Premium; pages do not say if annual is one payment' },
  { feature: 'Growing or shrinking', sm8: 'Over the job limit: 7 more days of normal use, then a prompt to upgrade unless the cycle resets', synchro: 'Added users prorated and charged at once; removed licenses lower the bill from the next cycle' },
  { feature: 'Free trial', sm8: '14-day trial of paid features, plus the permanent free plan', synchro: '14 days, no credit card; account suspended at the end until payment details are added' },
  { feature: 'Contract and cancellation', sm8: 'Help center: no contracts, cancel at any time. Terms: notice at least 30 days before the end of the payment period', synchro: 'Pricing FAQ: month to month, cancel at any time; terms: cancellation takes effect immediately; auto-renewal not addressed' },
  { feature: 'Refunds, price changes and law', sm8: 'Refunds and price-change notice not described; ServiceM8 Pty Ltd, Australian law and courts', synchro: 'All sales final, no refunds for partial or unused months; prices can change on 14 days’ notice; Synchroteam Inc., Florida and US law' },
  { feature: 'Routing and GPS', sm8: 'Auto Routing, live staff GPS and on-my-way texts on every plan, including Free', synchro: 'Route Optimization on Premium only (the one feature Standard lacks); live GPS not documented in our sources' },
  { feature: 'Text messages', sm8: '10¢ each on Free, included on paid plans; clients can reply through a Two-Way SMS link', synchro: 'Email notifications free; text credits in bundles: 50 for $12, 500 for $90, 2,000 for $180; one credit per 160 characters' },
  { feature: 'Card payments', sm8: '3.10% + 30¢ US domestic (payments page) or 3.05% + 30¢ (help center, as of September 2024); international 4.60% + 30¢; $15 dispute fee; next-business-day deposits', synchro: '3.4% + $0.30 per US transaction via Stripe (Visa, Mastercard, American Express); no module fee; payout speed not documented' },
  { feature: 'Accounting and API', sm8: 'QuickBooks Online and Xero on every plan, plus MYOB; API from Starter; QuickBooks Desktop not mentioned', synchro: 'QuickBooks Online two-way sync, Xero and Sage connectors and a free API on both plans; QuickBooks Desktop not mentioned' },
  { feature: 'Mobile and offline', sm8: 'iOS and Android apps; view and update synced jobs, notes and photos offline; no final quotes, invoices or forms until back online', synchro: 'Offline mobile client for iOS and Android on both plans; one device per mobile worker license; offline limits not documented' },
]

const faqs = [
  {
    question: 'Is ServiceM8 cheaper than Synchroteam?',
    answer:
      'It depends on how many paid logins you would need on Synchroteam against how many jobs you run a month. On arithmetic from published prices, a free admin plus four technicians on Synchroteam Standard is $156 a month billed annually, while ServiceM8 covers any number of users for $79 up to 150 jobs or $149 up to 500. A free admin plus two technicians doing 600 jobs a month is $78 on Synchroteam Standard against $349 on ServiceM8 Premium Plus.',
  },
  {
    question: 'Does Synchroteam charge for office staff?',
    answer:
      'After the first one, yes. Its pricing FAQ says Administrators, Managers and Mobile Workers are all priced per user login, and the first Administrator login is free when you pay for at least one mobile worker. ServiceM8 charges no per-user fees on paid plans, so office and field staff are included; its free plan is for one user.',
  },
  {
    question: 'Which includes route optimization?',
    answer:
      'ServiceM8 lists Auto Routing, live staff GPS and on-my-way texts on every plan, including Free. Synchroteam puts Route Optimization on Premium only, $64 per user a month billed annually or $79 monthly, and it is the only feature Standard lacks.',
  },
  {
    question: 'What do text messages cost on each?',
    answer:
      'ServiceM8 charges 10¢ a text on its free plan and includes texts on paid plans. Synchroteam sends email notifications free and sells text credits in US dollars: 50 for $12, 500 for $90 and 2,000 for $180, with one credit per standard 160-character text. You buy whole bundles, so 300 texts a month means buying the 500-credit bundle at $90.',
  },
  {
    question: 'Which has lower card fees?',
    answer:
      'On the published US rates, ServiceM8. Its payments page lists 3.10% + 30¢ for US domestic cards (its help center says 3.05% + 30¢, as of September 2024), against 3.4% + $0.30 for Synchroteam. On a $1,000 invoice that is $31.30 against $34.30. Neither lists a US bank (ACH) payment rate on the pages we read.',
  },
  {
    question: 'Can I cancel ServiceM8 or Synchroteam at any time?',
    answer:
      'Both say so, with conditions. ServiceM8’s help center says you can cancel at any time, but its terms, governed by Australian law, ask for notice at least 30 days before the end of the payment period. Synchroteam’s cancellation takes effect immediately, but all sales are final and there are no refunds for partial or unused months, which matters most on annual billing.',
  },
  {
    question: 'Do both work with QuickBooks?',
    answer:
      'Both sync with QuickBooks Online and Xero. ServiceM8 includes the sync on every plan, including Free, and adds MYOB. Synchroteam lists two-way QuickBooks Online sync on both plans, plus a Sage connector. Neither mentions QuickBooks Desktop.',
  },
]

const sources = [
  { name: 'ServiceM8 pricing (US plans, job limits, features by plan, texts, over-limit FAQ)', url: 'https://www.servicem8.com/us/pricing', checked: '2026-11-24' },
  { name: 'ServiceM8 home (audience, iOS and Android apps, 14-day trial)', url: 'https://www.servicem8.com/us', checked: '2026-11-24' },
  { name: 'ServiceM8 help: what does ServiceM8 cost (no contracts or per-user fees)', url: 'https://support.servicem8.com/help-center/tips-trick-more/more/what-does-servicem8-cost', checked: '2026-11-24' },
  { name: 'ServiceM8 help: Two-Way SMS', url: 'https://support.servicem8.com/hc/en-us/articles/360001171696-How-to-use-ServiceM8-s-Two-Way-SMS', checked: '2026-11-30' },
  { name: 'ServiceM8 Pay (US rates, next-business-day deposits)', url: 'https://www.servicem8.com/us/servicem8-pay', checked: '2026-11-24' },
  { name: 'ServiceM8 help: card processing fees and payout speed', url: 'https://support.servicem8.com/help-center/servicem8-add-ons/servicem8-pay/servicem8-pay-card-processing-fees-payout-speed', checked: '2026-11-24' },
  { name: 'ServiceM8 help: getting started with ServiceM8 Pay (Tap to Pay)', url: 'https://support.servicem8.com/help-center/servicem8-add-ons/servicem8-pay/how-to-get-started-with-servicem8-pay', checked: '2026-11-24' },
  { name: 'ServiceM8 help: connect to QuickBooks Online', url: 'https://support.servicem8.com/help-center/servicem8-add-ons/quickbooks/how-do-i-connect-servicem8-to-quickbooks-online', checked: '2026-11-24' },
  { name: 'ServiceM8 help: offline use', url: 'https://support.servicem8.com/questions/mobile/does-servicem8-work-offline-without-mobile-coverage-or-internet', checked: '2026-11-24' },
  { name: 'ServiceM8 Terms of Service (termination, data, Australian law)', url: 'https://www.servicem8.com/us/terms-of-service', checked: '2026-11-24' },
  { name: 'Synchroteam pricing (plans, annual and monthly prices, user logins, billing FAQ)', url: 'https://www.synchroteam.com/pricing.php', checked: '2026-11-28' },
  { name: 'Synchroteam feature list (Premium feature, connectors, offline mobile client, portal and reports)', url: 'https://www.synchroteam.com/product-tour-feature-list.php', checked: '2026-11-30' },
  { name: 'Synchroteam payment processing (Stripe rates)', url: 'https://www.synchroteam.com/extension-payment-processing.php', checked: '2026-11-28' },
  { name: 'Synchroteam notifications (SMS credit bundles)', url: 'https://www.synchroteam.com/extension-notifications.php', checked: '2026-11-28' },
  { name: 'Synchroteam Terms and Conditions (last updated June 28, 2018)', url: 'https://www.synchroteam.com/terms-and-conditions.php', checked: '2026-11-28' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function ServiceM8VsSynchroteamPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/servicem8-vs-synchroteam"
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
            ServiceM8 vs Synchroteam: <span className="text-orange-400">count your jobs or count your logins</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Billing models, cost by team size and job volume, routing, texting, card fees and cancellation
            terms, from each vendor’s own pages, checked November 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="November 2026">
          <p>
            <strong>ServiceM8</strong> charges by jobs a month with unlimited users on paid plans: free for
            one user and 30 jobs, then $29 for 50 jobs, $79 for 150, $149 for 500 and $349 for 1,500 or more.{' '}
            <strong>Synchroteam</strong> charges per user login with no job limit on its pricing page: $39
            (Standard) or $64 (Premium) per login a month billed annually, or $49 and $79 monthly, with the
            first administrator login free. On published prices, ServiceM8 costs less once you would pay for
            four or more Synchroteam Standard logins (annual rates) at up to 500 jobs a month; Synchroteam costs less for small crews
            running many jobs. ServiceM8 includes routing and texts on paid plans; Synchroteam keeps routing
            on Premium and sells text credits.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>ServiceM8 vs Synchroteam at a glance</h2>
          <p className={SUB}>
            Documented capabilities and published prices only, not a hands-on test or a score. ServiceM8’s US
            pricing page prints “$” without naming a currency; Synchroteam’s prices are in US dollars. Sources
            and check dates are at the end of this page.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">ServiceM8</th>
                  <th scope="col" className="p-3.5">Synchroteam</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.sm8}</td>
                    <td className="p-3.5">{r.synchro}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="pricing">Two billing units: jobs vs logins</h2>
          <p>
            ServiceM8 sets the price by how many jobs you create each month. The free plan covers one user and
            30 jobs; Starter is $29 for 50 jobs, Growing $79 for 150, Premium $149 for 500 and Premium Plus
            $349 for 1,500 or more, with jobs above that at 20¢ each. Every paid plan has unlimited users, and
            its help center says there are no per-user fees. If you go over on other plans, its FAQ gives 7 more
            days of normal use before you are prompted to upgrade, unless your billing cycle resets first. Its
            pages do not define exactly what counts as a job, and quotes are a job status in ServiceM8, so ask
            whether unconverted quotes use your allowance. Prices are monthly only. See{' '}
            <Link href="/pricing/servicem8" className={A}>ServiceM8 pricing</Link>.
          </p>
          <p>
            Synchroteam sets the price by user logins. Administrators, Managers and Mobile Workers are each a
            login at the plan price, a mobile worker license covers one device, and the first Administrator
            login is free once you pay for at least one mobile worker. Standard is $39 a login billed annually
            ($49 monthly) and Premium $64 ($79 monthly). Its pricing page sets no job limit, though its terms
            say it may contact accounts with an exceptionally high number of users or an unusually high monthly
            ticket ratio per agent about special pricing. Added users are prorated and charged straight away;
            removed licenses lower the bill from the next cycle. See{' '}
            <Link href="/pricing/synchroteam" className={A}>Synchroteam pricing</Link>.
          </p>

          <h2 id="cost-examples">Cost by team size and job volume</h2>
          <p>
            Pure arithmetic on published prices, using Synchroteam’s annual rates with the first administrator
            free and the cheapest ServiceM8 plan that covers the job count. Before tax, texts and card fees;
            Synchroteam’s monthly rates add $10 a login on Standard and $15 on Premium.
          </p>
          <ul>
            <li><strong>Solo, 25 jobs a month:</strong> ServiceM8 Free at $0, against $39 on Synchroteam Standard (one paid mobile worker plus the free admin login) or $64 on Premium.</li>
            <li><strong>Owner in the office plus one technician, 40 jobs:</strong> ServiceM8 Starter at $29 (Free is one user), against $39 on Standard or $64 on Premium.</li>
            <li><strong>Admin plus four technicians, 120 jobs:</strong> ServiceM8 Growing at $79, against $156 on Standard (4 × $39) or $256 on Premium (4 × $64).</li>
            <li><strong>Admin plus four technicians, 400 jobs:</strong> ServiceM8 Premium at $149, against the same $156 or $256 on Synchroteam.</li>
            <li><strong>Admin plus two technicians, 600 jobs:</strong> Synchroteam Standard at $78 (2 × $39) or Premium at $128, against ServiceM8 Premium Plus at $349.</li>
            <li><strong>Admin, a manager and eight technicians, 300 jobs:</strong> ServiceM8 Premium at $149, against $351 on Standard (9 × $39) or $576 on Premium (9 × $64).</li>
          </ul>
          <p>
            Where the lines cross, at Synchroteam Standard annual rates: ServiceM8 Growing ($79, 150 jobs) is
            cheaper from three paid logins ($117); Premium ($149, 500 jobs) from four ($156); and Premium Plus
            ($349, 1,500 jobs) from nine ($351). If you need route optimization, compare against Synchroteam
            Premium instead, where those crossings come at two, three and six paid logins. Count every login,
            including extra office users, and count every job, including quotes, before you trust either total.
          </p>

          <h2 id="routing">Routing and GPS</h2>
          <p>
            ServiceM8 lists Auto Routing, live staff GPS and automatic on-my-way texts on every plan, including
            Free. Synchroteam’s feature list marks Route Optimization as its only Premium feature, so a team that
            wants optimized routes pays $64 a login billed annually ($79 monthly) instead of $39. We found no
            live GPS tracking detail for Synchroteam on the pages we read. Our{' '}
            <Link href="/guides/route-optimization-software" className={A}>route optimization guide</Link>{' '}
            compares routing across vendors.
          </p>

          <h2 id="texting">Text message costs</h2>
          <p>
            ServiceM8 charges 10¢ a text on its free plan and includes texts on paid plans, and its Two-Way SMS
            adds a reply link so client replies, with any photos, land in the job diary. Synchroteam sends email
            notifications free and sells text credits in US dollars: 10 free credits for testing, then 50 for
            $12, 500 for $90 and 2,000 for $180. One credit covers one standard text of up to 160 characters,
            each further 160 characters uses another credit, and accented or non-Latin characters fit 70 per
            credit. Bundles are bought whole: 300 standard texts a month means buying the 500-credit bundle at
            $90, or the 2,000-credit bundle at $180 for larger volumes. The pages we read do not say whether
            credits expire. On ServiceM8 Free, 300 texts would be $30, though Free stops at 30 jobs. See our{' '}
            <Link href="/guides/contractor-texting-software" className={A}>contractor texting guide</Link>.
          </p>

          <h2 id="payments">Card fees and payouts</h2>
          <p>
            Both process cards through Stripe. ServiceM8’s payments page lists 3.10% + 30¢ for US domestic cards,
            while its help center lists 3.05% + 30¢, marked current as of September 2024; international cards are
            4.60% + 30¢, disputes cost $15, and deposits arrive the next business day. Tap to Pay works on iPhone
            and Android. Synchroteam lists 3.4% + $0.30 per US transaction for Visa, Mastercard and American
            Express and charges nothing to activate or maintain the payment module; payout speed and dispute fees
            are not documented. On a $1,000 card payment that is $31.30 on ServiceM8 (payments page rate) against
            $34.30 on Synchroteam. Neither lists a US bank (ACH) payment rate on the pages we read.
          </p>

          <h2 id="contracts">Trials, cancellation and refunds</h2>
          <p>
            Both offer a 14-day trial, and ServiceM8 also has a permanent free plan. Synchroteam needs no credit
            card for its trial but suspends the account at the end until payment details are added.
          </p>
          <p>
            ServiceM8’s help center says there are no contracts, setup fees or per-user fees and that you can
            cancel at any time, while its Terms of Service ask for notice at least 30 days before the end of the
            payment period. The terms are from ServiceM8 Pty Ltd under Australian law and courts, even on its US
            site, say your data stays your property, and describe no refund policy, price-change notice or export
            process.
          </p>
          <p>
            Synchroteam’s pricing FAQ calls it a month-to-month agreement you can cancel at any time and says it
            collects each month upfront, yet the same FAQ and section 5.1 of its terms also offer annual billing.
            Cancelling takes effect immediately, all sales are final, and section 5.2 rules out refunds or credits
            for partial months, downgrades or unused months, so an annual payment is not refunded if you leave
            early. Prices can change on 14 days’ notice. The terms (Synchroteam Inc., Florida and US law,
            Miami-Dade County courts, last updated June 28, 2018) do not mention auto-renewal. Section 6.1 says
            data is deleted in the normal course of business after cancellation and section 14.2 says immediately
            after termination, so use the one-click export before you cancel. Our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            explains what to check.
          </p>

          <h2 id="features">Accounting, API and the mobile app</h2>
          <p>
            ServiceM8 syncs with QuickBooks Online and Xero on every plan, including Free, and connects to MYOB;
            the API starts on Starter. Synchroteam lists two-way QuickBooks Online sync, Xero and Sage connectors
            and a free API on both plans, along with a customer portal, an online booking form, customisable
            reports, signature capture and barcode scanning. Neither mentions QuickBooks Desktop. Both have iOS
            and Android apps that work offline: ServiceM8 lets you update synced jobs, notes and photos but holds
            final quotes, invoices and forms until you reconnect, while Synchroteam lists an offline mobile client
            without describing its limits. See our{' '}
            <Link href="/guides/field-service-mobile-app" className={A}>field service mobile app guide</Link>.
          </p>

          <h2 id="which-to-choose">Which should you choose?</h2>
          <ul>
            <li><strong>Solo, under 30 jobs a month:</strong> ServiceM8 Free.</li>
            <li><strong>Teams that would need four or more paid Synchroteam logins, at up to 500 jobs a month:</strong> ServiceM8, since extra people cost nothing.</li>
            <li><strong>Small crews running many jobs:</strong> Synchroteam, since its price does not rise with job count.</li>
            <li><strong>Route optimization on a budget:</strong> ServiceM8 includes it on every plan; Synchroteam needs Premium.</li>
            <li><strong>Annual billing, Sage or a free API on the entry plan:</strong> Synchroteam.</li>
            <li><strong>MYOB, included texts or lower published card rates:</strong> ServiceM8.</li>
          </ul>
          <p>
            Looking wider? See <Link href="/compare/servicem8-alternatives" className={A}>ServiceM8 alternatives</Link>,{' '}
            <Link href="/compare/synchroteam-alternatives" className={A}>Synchroteam alternatives</Link>,{' '}
            <Link href="/compare/tradify-vs-synchroteam" className={A}>Tradify vs Synchroteam</Link> and{' '}
            <Link href="/compare/jobber-vs-servicem8" className={A}>Jobber vs ServiceM8</Link>.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: ServiceM8 vs Synchroteam">
            Divide your monthly jobs by your paid logins. ServiceM8 charges by jobs with unlimited users and
            includes routing, texts and accounting sync on paid plans, so it suits teams that would otherwise pay for
            four or more Synchroteam logins and run up to 500 jobs a month. Synchroteam charges per login with no
            job limit on its pricing page, so it suits small crews running many jobs, but routing needs Premium
            and there are no refunds for unused months. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains why we show only prices
            vendors publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/pricing/servicem8" className="text-orange-600 hover:text-orange-800">ServiceM8 pricing →</Link>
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
