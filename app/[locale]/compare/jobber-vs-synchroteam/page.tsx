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
 * /compare/jobber-vs-synchroteam: targets "jobber vs synchroteam". No GSC data for this topic yet.
 *
 * Jobber facts come only from /pricing/jobber (Jobber pricing page and help center, checked
 * 2026-11-03) plus facts already on the live site: Terms of Service (last updated September 22,
 * 2026; renewal unless cancelled 30 days before renewal) read 2026-11-21, and the route optimization
 * (2026-11-19) and offline (2026-11-19) help articles, all per /compare/jobber-vs-servicem8.
 * getjobber.com was not refetched. Jobber's governing law is not recorded in our sources, so it is
 * not stated. Synchroteam facts come only from /pricing/synchroteam and the b23 Synchroteam research
 * notes (pricing page in the default USD view, feature list, payment processing page, notifications
 * page and Terms and Conditions last updated June 28, 2018, all checked 2026-11-28).
 * Conflicts, all stated on the page: Jobber's pricing page (renews unless set to non-renew) and its
 * terms (cancel 30 days before renewal); Jobber does not say whether extra seats bill on the same
 * terms for annual and monthly plans; Synchroteam's pricing FAQ calls it "a month-to-month agreement"
 * and says it collects each month upfront, while the same FAQ and terms section 5.1 offer annual
 * billing; Synchroteam terms section 6.1 (data deleted in the normal course of business) vs section
 * 14.2 (deleted immediately after termination).
 * Not used: Jobber's ended introductory offer, Synchroteam's euro prices and its blocked help center
 * (403), ratings and review counts, either vendor's claims about the other, third-party prices.
 * Not documented for Synchroteam in our sources: job costing, AI call answering, ACH rate, offline
 * detail beyond "Mobile offline client", auto-renewal and whether annual billing is one payment.
 * Cost examples are arithmetic on published prices. Nothing tested hands-on.
 */

const PATH = '/compare/jobber-vs-synchroteam'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Jobber vs Synchroteam (2026): User Bands vs Per-User Pricing'
const DESCRIPTION =
  'Jobber prices by user band from $29/month; Synchroteam charges $39 to $79 per user with a free first admin. Compare routing, card fees and terms.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/jobber-vs-synchroteam',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'Jobber vs Synchroteam', href: PATH },
]

const rows: { feature: string; jobber: string; synchro: string }[] = [
  { feature: 'What sets the price', jobber: 'Plan plus team band: 1, 5, 10 or 15 users, at three billing options', synchro: 'Plan times user logins: every Administrator, Manager and Mobile Worker login is priced the same' },
  { feature: 'Entry price', jobber: 'Core $29 a month billed annually for one user ($49 with no commitment); no accounting sync or routing on Core', synchro: 'Standard $39 per user a month billed annually ($49 monthly); first administrator login free with one paid mobile worker' },
  { feature: 'Team prices', jobber: 'Annual prepaid: Connect $149, Grow $229 for 5 users; Connect $229, Grow $299 for 10; Connect $299, Grow $399 for 15', synchro: 'No bands: Standard $39 or Premium $64 per user a month billed annually, $49 or $79 monthly, for every paid login' },
  { feature: 'Extra and large teams', jobber: 'Extra seats $29 a month (Core: one extra seat only); 16 or more users: contact sales', synchro: 'Add as many logins as needed at the plan price; terms mention special pricing for an exceptionally high number of users' },
  { feature: 'Billing options', jobber: 'Annual prepaid (paid upfront), 1-year commitment billed monthly, or no commitment', synchro: 'Billed annually or monthly; annual saves $10 a user on Standard and $15 on Premium; pages do not say if annual is one payment' },
  { feature: 'Adding and removing users', jobber: 'Seats bought under Manage Seats; seat billing terms by billing option not stated; upgrade any time, downgrade at end of cycle', synchro: 'Added users prorated and charged straight away; removed licenses lower the bill from the next cycle' },
  { feature: 'Free trial', jobber: '14 days on Grow, no credit card; nothing deleted if the trial expires before billing is added', synchro: '14 days, no credit card; account suspended at the end until payment details are added' },
  { feature: 'Contract and refunds', jobber: 'Renews unless set to non-renew (terms: cancel 30 days before renewal); annual prepaid non-refundable', synchro: 'FAQ: month to month, cancel any time, all sales final; terms: no refunds for partial or unused months; auto-renewal not addressed' },
  { feature: 'Price changes and law', jobber: 'Terms last updated September 22, 2026; price-change notice and governing law not recorded in our sources', synchro: 'Prices can change on 14 days’ notice; Synchroteam Inc., Florida and US law, Miami-Dade County courts; terms dated June 28, 2018' },
  { feature: 'Route optimization', jobber: 'From Connect ($99 for one user, $149 for 5, billed annually); web app, admins only', synchro: 'Premium only ($64 per user billed annually, $79 monthly); the only feature Standard lacks' },
  { feature: 'Accounting and API', jobber: 'QuickBooks Online and Xero from Connect; API on Plus; no QuickBooks Desktop listed', synchro: 'QuickBooks Online two-way sync, Xero and Sage connectors and the API on both plans; Desktop not mentioned' },
  { feature: 'Card and bank payments', jobber: 'Cards online 2.9% + 30¢; Tap to Pay 2.7% + 30¢; ACH 1% (US only); instant payout +1%', synchro: '3.4% + $0.30 per US transaction via Stripe (Visa, Mastercard, Amex); no module fee; no ACH rate found' },
  { feature: 'Text messages', jobber: 'Automated reminders from Connect; two-way texting from Grow', synchro: 'Email notifications free; text credits bought in bundles: 50 for $12, 500 for $90, 2,000 for $180' },
  { feature: 'Offline mobile use', jobber: 'Day’s schedule, timers, notes with photos, checklists and visit completion; no invoicing offline', synchro: 'Lists a mobile offline client for iOS and Android on both plans; offline limits not documented on the pages we read' },
]

const faqs = [
  {
    question: 'Is Synchroteam cheaper than Jobber?',
    answer:
      'Only for very small teams, on arithmetic from published annual prices. One person on Synchroteam Standard (one paid mobile worker plus the free admin login) is $39 a month, against $29 for Jobber Core or $99 for Connect, the first Jobber plan with QuickBooks Online. With four paid Synchroteam logins plus the free admin, Standard is $156 and Premium $256, while Jobber’s 5-user band is $149 on Connect and $229 on Grow. At that size and above, Jobber’s bands cost less.',
  },
  {
    question: 'How does Synchroteam’s free administrator login work?',
    answer:
      'Synchroteam’s pricing FAQ says the first Administrator license is free when you pay for at least one mobile worker account. Every other login, including extra administrators and managers, is paid at the plan price. Jobber’s pricing page lists no free login: its prices cover a band of users, with extra seats at $29 each.',
  },
  {
    question: 'Which includes route optimization on the cheaper plan?',
    answer:
      'Neither puts it on the entry plan. Jobber adds routing and GPS tracking on Connect ($99 for one user, $149 for a 5-user band, billed annually), and its routing runs in the web app for admins only. Synchroteam reserves Route Optimization for Premium, $64 per user a month billed annually or $79 monthly; Standard has every other feature.',
  },
  {
    question: 'Which charges less to take card payments?',
    answer:
      'Jobber publishes lower rates: 2.9% + 30¢ for cards paid online, 2.7% + 30¢ with Tap to Pay and 1% for US bank (ACH) payments. Synchroteam lists 3.4% + $0.30 per US transaction through Stripe and no ACH rate. On a $1,000 card payment that is $29.30 with Jobber online and $34.30 with Synchroteam.',
  },
  {
    question: 'Can I cancel Jobber or Synchroteam at any time?',
    answer:
      'Jobber’s no-commitment monthly option can be cancelled at any time; a 1-year commitment bills until the term ends, annual prepaid is non-refundable, and its terms ask you to cancel 30 days before renewal. Synchroteam’s pricing FAQ calls it a month-to-month agreement you can cancel at any time, and cancellation takes effect immediately, but all sales are final and there are no refunds for unused months, even on annual billing.',
  },
  {
    question: 'Do both sync with QuickBooks?',
    answer:
      'Both sync with QuickBooks Online and Xero. Synchroteam includes QuickBooks Online two-way sync on both plans and also lists Sage; Jobber starts the sync on Connect. Neither lists QuickBooks Desktop. See our QuickBooks guide if you run Desktop.',
  },
]

const sources = [
  { name: 'Jobber pricing (plans, team-size bands, billing options, trial, add-ons, payment fees, FAQ)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-03' },
  { name: 'Jobber Terms of Service (last updated September 22, 2026)', url: 'https://www.getjobber.com/terms-of-service/', checked: '2026-11-21' },
  { name: 'Jobber help: Manage Team (extra seats, Core one-seat limit)', url: 'https://help.getjobber.com/en/articles/manage-teamhow-to-add-manage-and-deactivate-team-members/', checked: '2026-11-03' },
  { name: 'Jobber help: route optimization', url: 'https://help.getjobber.com/en/articles/route-optimization-new-schedule/', checked: '2026-11-19' },
  { name: 'Jobber help: use the Jobber app offline', url: 'https://help.getjobber.com/en/articles/use-the-jobber-app-offline/', checked: '2026-11-19' },
  { name: 'Jobber help: Jobber Payments payout window', url: 'https://help.getjobber.com/en/articles/jobber-payments-payout-window/', checked: '2026-11-03' },
  { name: 'Jobber help: bank payments (ACH)', url: 'https://help.getjobber.com/hc/en-us/articles/1500004781762-Bank-Payments-ACH', checked: '2026-11-03' },
  { name: 'Jobber help: Tap to Pay', url: 'https://help.getjobber.com/hc/en-us/articles/34647042014615-Tap-to-Pay', checked: '2026-11-03' },
  { name: 'Synchroteam pricing (plans, annual and monthly prices, user logins, billing FAQ)', url: 'https://www.synchroteam.com/pricing.php', checked: '2026-11-28' },
  { name: 'Synchroteam feature list (Premium feature, connectors, offline mobile client)', url: 'https://www.synchroteam.com/product-tour-feature-list.php', checked: '2026-11-28' },
  { name: 'Synchroteam payment processing (Stripe rates)', url: 'https://www.synchroteam.com/extension-payment-processing.php', checked: '2026-11-28' },
  { name: 'Synchroteam notifications (SMS credit bundles)', url: 'https://www.synchroteam.com/extension-notifications.php', checked: '2026-11-28' },
  { name: 'Synchroteam Terms and Conditions (last updated June 28, 2018)', url: 'https://www.synchroteam.com/terms-and-conditions.php', checked: '2026-11-28' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function JobberVsSynchroteamPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/jobber-vs-synchroteam"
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
            Jobber vs Synchroteam: <span className="text-orange-400">team bands or a price for every login</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            How each one counts users, annual and monthly billing, where route optimization sits, card fees
            and terms, from each vendor’s own pages, checked November 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="November 2026">
          <p>
            <strong>Jobber</strong> prices each plan by team band: $29 a month billed annually for one user on
            Core, then bands of 5, 10 and 15 users (Connect $149 and Grow $229 for five). <strong>Synchroteam</strong>{' '}
            charges for every login: Standard $39 and Premium $64 per user a month billed annually, or $49 and $79
            monthly, with the first administrator free when you pay for at least one mobile worker. On published
            prices, Synchroteam costs less only for the smallest teams; from about five users Jobber’s bands are
            cheaper. Synchroteam includes QuickBooks Online and its API on both plans but keeps route optimization
            for Premium. Jobber lists lower card fees and ACH at 1%. Count every login before you choose.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Jobber vs Synchroteam at a glance</h2>
          <p className={SUB}>
            Documented capabilities and published prices only, not a hands-on test or a score. US dollar prices.
            Sources and check dates are at the end of this page.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">Jobber</th>
                  <th scope="col" className="p-3.5">Synchroteam</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.jobber}</td>
                    <td className="p-3.5">{r.synchro}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="pricing">Pricing: user bands vs a price per login</h2>
          <p>
            Jobber sets the price by plan and team band. Billed annually, Core is $29 for one user (with one
            extra seat at most), Connect $99 and Grow $149 for one user, and Plus $399 for five. At 5 users
            Connect is $149 and Grow $229; at 10 users, $229 and $299; at 15 users, $299 and $399. Extra seats are
            listed at $29 a month, and teams of 16 or more contact sales. Every band is in our{' '}
            <Link href="/pricing/jobber" className={A}>Jobber pricing</Link> guide.
          </p>
          <p>
            Synchroteam has no bands. Its pricing FAQ says to count the employees you want to equip and multiply
            by the plan price. Administrators, Managers and Mobile Workers are all user logins at the same price,
            and a mobile worker license covers one device. The first Administrator license is free, but only with
            at least one paid mobile worker, so the smallest paid account is one mobile worker. The pages we read
            list no minimum user count and no lower price for office users. See{' '}
            <Link href="/pricing/synchroteam" className={A}>Synchroteam pricing</Link>.
          </p>

          <h2 id="cost-examples">What each model costs by team size</h2>
          <p>
            Arithmetic on published annual prices, per month, not quotes. For Synchroteam the team includes one free
            administrator, so a five-person team is four paid logins. Jobber prices assume the band that covers
            everyone:
          </p>
          <ul>
            <li><strong>Solo, no accounting sync or routing:</strong> Jobber Core at $29, against Synchroteam Standard at $39 (QuickBooks Online included).</li>
            <li><strong>Solo, needs QuickBooks Online:</strong> Synchroteam Standard at $39, against Jobber Connect at $99.</li>
            <li><strong>Solo, needs route optimization:</strong> Synchroteam Premium at $64, against Jobber Connect at $99.</li>
            <li><strong>Five people, needs QuickBooks Online:</strong> Jobber Connect 5-user band at $149, against Synchroteam Standard at $156 (4 × $39).</li>
            <li><strong>Five people, needs route optimization:</strong> Jobber Connect 5-user band at $149, against Synchroteam Premium at $256 (4 × $64).</li>
            <li><strong>Ten people, needs route optimization:</strong> Jobber Connect 10-user band at $229, against Synchroteam Premium at $576 (9 × $64).</li>
            <li><strong>Twenty people:</strong> Synchroteam Standard at $741 or Premium at $1,216 (19 paid logins); Jobber’s bands stop at 15 users, so teams of 16 or more contact Jobber sales.</li>
          </ul>
          <p>
            The pattern: Synchroteam’s price climbs by $39 or $64 for every login, while Jobber’s bands spread one
            price across five, ten or fifteen people. Feature placement matters too, since Jobber’s cheapest plan with
            QuickBooks Online and routing is Connect, while Synchroteam includes QuickBooks Online on Standard and
            routing only on Premium.
          </p>

          <h2 id="billing">Annual vs monthly billing</h2>
          <p>
            Jobber sells each plan three ways. Annual prepaid is the lowest rate but is billed in full at the start
            and is non-refundable, so Core at $29 a month is $348 upfront. A one-year commitment billed monthly sits
            in the middle (Core $39) and keeps billing until the term ends. No commitment is the highest rate (Core
            $49) and can be cancelled at any time. Jobber’s pricing page says “save up to 25% with annual billing”.
          </p>
          <p>
            Synchroteam offers two options. Billed annually, Standard is $39 and Premium $64 per user a month;
            paid monthly, $49 and $79, a saving of $10 or $15 per user on the annual rate. At the annual rate one
            Standard user is $468 for 12 months. Its pricing page does not say whether the annual amount is
            collected in one payment, and its FAQ calls the service “a month-to-month agreement” and says it collects
            each month upfront, while the same FAQ and section 5.1 of its terms offer annual billing. Ask how an
            annual term is charged before you commit.
          </p>
          <p>
            Mid-cycle changes differ as well. Synchroteam charges the prorated difference straight away when you add
            a user (its example is a user added 15 days in, charged for half a month), and a lower total after
            removing licenses starts at the next billing cycle. Jobber’s help center says admins buy extra seats in
            bulk under Manage Seats, and you can upgrade at any time and downgrade at the end of a billing cycle, but
            it does not say whether seats bill on the same terms for annual and monthly plans.
          </p>

          <h2 id="routing">Route optimization and the field app</h2>
          <p>
            This is where the plans split most clearly. Synchroteam’s feature list marks Route Optimization as its
            only Premium feature, so Standard teams get scheduling and dispatch without it. Jobber adds routing and GPS
            tracking on Connect; its route optimization reorders anytime visits by driving distance, runs in the web
            app and is for admins only. Our{' '}
            <Link href="/guides/route-optimization-software" className={A}>route optimization guide</Link> covers what
            to check in a demo.
          </p>
          <p>
            Offline, Jobber keeps the day’s schedule, timers, notes with photos, checklists and visit completion
            working, but not invoicing. Synchroteam lists a mobile offline client for iOS and Android on both plans,
            but the pages we read do not describe what works without a connection, so test it during the trial. Our{' '}
            <Link href="/guides/offline-field-service-app" className={A}>offline field service apps</Link> guide
            explains what to test.
          </p>

          <h2 id="accounting">Accounting, API and texting</h2>
          <p>
            Synchroteam includes QuickBooks Online two-way sync, Xero and Sage connectors, and its API and cloud
            connectors on both plans, with free setup and training and listed unlimited storage. Jobber syncs with
            QuickBooks Online and Xero from Connect and keeps API access for Plus. Neither lists QuickBooks Desktop;
            our <Link href="/quickbooks" className={A}>QuickBooks guide</Link> covers tools that support it.
          </p>
          <p>
            For customer messages, Synchroteam’s email notifications are free and text messages use credits: 10
            free for testing, then 50 for $12, 500 for $90 or 2,000 for $180, with one credit per standard 160-character
            text. Jobber adds automated client reminders on Connect and two-way texting on Grow; our sources list no
            per-text charge for Jobber.
          </p>

          <h2 id="payments">Card fees and payouts</h2>
          <p>
            Jobber publishes 2.9% + 30¢ for cards paid online, 2.7% + 30¢ for Tap to Pay in its app, 1% for US bank
            (ACH) payments and an extra 1% for instant payouts. After the first payout, card payments follow a
            2-business-day schedule. Synchroteam processes cards through Stripe at 3.4% + $0.30 per transaction in
            the USA for Visa, Mastercard and American Express, and charges nothing to activate or maintain its
            payment module. We found no ACH rate on Synchroteam’s pages. On a $1,000 invoice paid by card, that is
            $29.30 with Jobber online and $34.30 with Synchroteam; by ACH with Jobber, $10.
          </p>

          <h2 id="contracts">Trials, contracts and terms</h2>
          <p>
            Both offer a 14-day trial with no credit card. Jobber’s runs on Grow, and its FAQ says nothing is deleted
            if the trial ends before you add billing. Under section 5.1 of Synchroteam’s terms, an account without
            payment details at the end of the trial is suspended until you add them.
          </p>
          <p>
            Jobber’s pricing page says all subscriptions renew automatically unless set to non-renew, and its Terms of
            Service (last updated September 22, 2026) say to cancel 30 days before renewal, so give notice early. We
            did not record the governing law in Jobber’s terms; read that clause if it matters to you.
          </p>
          <p>
            Synchroteam’s pricing page says “cancel at any time”, and section 6.1 of its terms says cancelling before
            the end of a paid period takes effect immediately with no further charge. Section 5.2 says there are no
            refunds or credits for partial months, downgrades or unused months, and the pricing FAQ adds that all
            sales are final. Section 5.2 also allows price changes on 14 days’ notice. The terms are with Synchroteam
            Inc. under Florida and US law, with courts in Miami-Dade County, are marked last updated June 28, 2018,
            and do not mention auto-renewal. On data, section 6.1 says it is deleted in the normal course of business
            after cancellation, while section 14.2 says it is deleted immediately after termination, so export your
            records first. Our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            lists what to ask any vendor.
          </p>

          <h2 id="which-to-choose">Which should you choose?</h2>
          <ul>
            <li><strong>One or two people who need QuickBooks Online:</strong> Synchroteam Standard, from $39 a login billed annually.</li>
            <li><strong>Solo operator with no accounting sync:</strong> Jobber Core at $29 billed annually.</li>
            <li><strong>Five to 15 people:</strong> Jobber, since one band price covers the whole team.</li>
            <li><strong>Route optimization on a small budget:</strong> Synchroteam Premium for up to two paid logins ($128); from three paid logins ($192), Jobber Connect’s 5-user band at $149 costs less.</li>
            <li><strong>API access without the top plan:</strong> Synchroteam, which includes it on both plans; Jobber keeps it for Plus.</li>
            <li><strong>ACH payments or lower card fees:</strong> Jobber.</li>
            <li><strong>More than 15 people:</strong> Synchroteam publishes the per-login price; Jobber asks you to contact sales.</li>
          </ul>
          <p>
            Looking wider? See <Link href="/compare/jobber-alternatives" className={A}>Jobber alternatives</Link>,{' '}
            <Link href="/compare/synchroteam-alternatives" className={A}>Synchroteam alternatives</Link> and{' '}
            <Link href="/compare/jobber-vs-quoteiq" className={A}>Jobber vs QuoteIQ</Link>, another plan with users
            bundled differently.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: Jobber vs Synchroteam">
            The deciding number is logins. Synchroteam charges $39 or $64 per login billed annually, with the first
            admin free, and includes QuickBooks Online and its API on both plans, so it suits one- or two-person
            teams. Jobber spreads one price across bands of 5, 10 and 15 users, lists lower card fees and ACH, and
            costs less from about five people. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains why we show only prices
            vendors publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/pricing/jobber" className="text-orange-600 hover:text-orange-800">Jobber pricing →</Link>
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
