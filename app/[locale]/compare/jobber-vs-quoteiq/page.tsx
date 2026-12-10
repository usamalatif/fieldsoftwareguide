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
 * /compare/jobber-vs-quoteiq: targets "jobber vs quoteiq". No GSC data for this topic yet.
 *
 * Jobber facts come only from /pricing/jobber (Jobber pricing page and help center, checked
 * 2026-11-03) plus facts already on the live site: Terms of Service (last updated September 22,
 * 2026; renewal unless cancelled 30 days before renewal) read 2026-11-21 per /compare/jobber-vs-servicem8,
 * and the Jobber home page industries list checked 2026-11-21 per /compare/jobber-vs-gorilladesk.
 * getjobber.com was not refetched. Jobber's governing law is not recorded in our sources, so it is
 * not stated. QuoteIQ facts come only from /pricing/quoteiq and the b23 QuoteIQ research notes
 * (pricing page, help center, Terms & Conditions last updated November 6, 2026, Payments Terms
 * v2.2 and home page, all checked 2026-11-28). QuoteIQ's pricing page prints "$" with no currency
 * code; said once on the page.
 * Conflicts, all stated on the page: Jobber's Receptionist article (30 conversations) vs its add-ons
 * article (100 a month); Jobber's pricing page (renews unless set to non-renew) and its terms (cancel
 * 30 days before renewal), both stated; Jobber does not say whether extra seats bill on the same terms
 * for annual and monthly plans; QuoteIQ says "no contracts" while its Terms auto-renew with
 * non-refundable fees (both stated); QuoteIQ Max includes 20 users for new subscriptions while its help
 * center says pre-October 2026 Max subscribers keep 200; QuoteIQ's pricing page and help center name
 * different financing providers.
 * Not used: QuoteIQ's countdown offer and promo code, Jobber's ended introductory offer, ratings and
 * review counts, either vendor's claims about the other, third-party prices, QuoteIQ lifetime plans,
 * offline details (not in our sources for QuoteIQ). Cost examples are arithmetic on published prices.
 * Nothing tested hands-on.
 */

const PATH = '/compare/jobber-vs-quoteiq'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Jobber vs QuoteIQ (2026): User Bands vs Bundled Users'
const DESCRIPTION =
  'Jobber prices by user band from $29/month; QuoteIQ bundles 1 to 20 users from $29.99, plus $25 per extra user. Compare yearly billing, card fees and terms.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/jobber-vs-quoteiq',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'Jobber vs QuoteIQ', href: PATH },
]

const rows: { feature: string; jobber: string; qiq: string }[] = [
  { feature: 'What sets the price', jobber: 'Plan plus team band: 1, 5, 10 or 15 users, at three billing options', qiq: 'Plan only: each of five plans bundles a set number of users (1, 2, 4, 10 or 20)' },
  { feature: 'Entry price', jobber: 'Core $29 a month billed annually, $39 on a 1-year commitment billed monthly, $49 with no commitment; one user plus at most one extra seat', qiq: 'Essentials $29.99 a month billed monthly, or $299.99 a year; one user' },
  { feature: 'Team prices', jobber: 'Annual prepaid: Connect $149, Grow $229, Plus $399 for 5 users; Connect $229, Grow $299, Plus $449 for 10; Connect $299, Grow $399, Plus $529 for 15', qiq: 'Monthly: Beginner $99.99 (2 users), Pro $199.99 (4), Elite $299.99 (10), Max $699.99 (20)' },
  { feature: 'Extra users', jobber: '$29 a month per seat; Core allows one extra seat only; seat billing terms by billing option not stated', qiq: '$25 per additional user per month on any plan, up to 100 extra users; only people with logins count; billed monthly' },
  { feature: 'Largest published team', jobber: '15-user bands; 16 or more users: contact sales', qiq: 'Max includes 20 users for new subscriptions (help center: pre-October 2026 Max subscribers keep 200)' },
  { feature: 'Yearly billing', jobber: 'Annual prepaid, paid upfront; pricing page says “save up to 25%” against monthly', qiq: 'Yearly at 12 months for the price of 10; extra users still billed monthly' },
  { feature: 'Free trial', jobber: '14 days on Grow, no credit card; add-ons not available during the trial', qiq: '14 days on the plan you pick, card required; converts to paid unless cancelled; changing plan ends the trial' },
  { feature: 'Contract and renewal', jobber: 'No-commitment option cancels any time; 1-year commitment bills until term end; renews unless set to non-renew (terms: cancel 30 days before renewal)', qiq: 'Says month to month, no contracts and no cancellation fees; Terms: renews automatically each period, cancel before the renewal date' },
  { feature: 'Refunds and leaving', jobber: 'Annual prepaid is non-refundable; access to end of term; data export terms not recorded in our sources', qiq: 'All fees non-refundable, annual plans included; data kept read-only 30 days after cancellation, then deleted' },
  { feature: 'Governing law and disputes', jobber: 'Terms last updated September 22, 2026; governing law not recorded in our sources', qiq: 'Georgia law; binding individual arbitration (AAA) with a 30-day opt-out; jury and class action waiver' },
  { feature: 'Payment fees', jobber: 'Cards online 2.9% + 30¢; Tap to Pay 2.7% + 30¢; ACH 1% (US only); instant payout +1%', qiq: '3.9% + $0.30 per transaction (Whop for new accounts, Stripe for legacy); ACH rate, dispute fees and payout timing not stated' },
  { feature: 'QuickBooks and job costing', jobber: 'QuickBooks Online and Xero from Connect; job costing on Grow; no QuickBooks Desktop listed', qiq: 'QuickBooks Online and job costing from Pro ($199.99, 4 users); Desktop not documented' },
  { feature: 'Routing and AI answering', jobber: 'Routing and GPS from Connect; AI Receptionist $29 a month add-on, included on Plus', qiq: 'Route optimization from Elite; AI Virtual Call Team on every plan, metered by IQ Credits (125 a minute)' },
  { feature: 'Trade focus', jobber: 'Generalist; lists landscaping and lawn care among its industries', qiq: 'Home service contractors, listing lawn care, landscaping, pressure washing, window cleaning, pest control, HVAC and roofing; satellite measuring and chemical tracking on plans' },
]

const faqs = [
  {
    question: 'Is QuoteIQ cheaper than Jobber?',
    answer:
      'It depends on team size and the features you need. For one user with no accounting sync, Jobber Core is $29 a month billed annually against QuoteIQ Essentials at $29.99 billed monthly. For QuickBooks Online, the cheapest plans are Jobber Connect ($99 for one user, $149 for a 5-user band, billed annually) and QuoteIQ Pro ($199.99 for 4 users). At 10 users with job costing and routing, Jobber Grow is $299 billed annually and QuoteIQ Elite is $299.99 billed monthly. These are arithmetic on published prices, not quotes.',
  },
  {
    question: 'How do Jobber and QuoteIQ charge for extra users?',
    answer:
      'Jobber sells Connect, Grow and Plus in 5, 10 and 15 user bands and lists extra seats at $29 a month; Core allows only one extra seat. QuoteIQ bundles 1, 2, 4, 10 or 20 users into its plans and charges $25 per additional user per month on any plan, up to 100 extra users, counting only people with logins.',
  },
  {
    question: 'Which has better yearly billing?',
    answer:
      'Both discount yearly billing and both make it non-refundable. Jobber’s annual prepaid rate is paid upfront and its pricing page says it saves up to 25% against monthly. QuoteIQ’s yearly price is 12 months for the price of 10, for example $2,999.99 for Elite against $3,599.88 for twelve monthly payments. QuoteIQ bills extra users monthly even on a yearly plan.',
  },
  {
    question: 'Which charges less to take card payments?',
    answer:
      'Jobber publishes lower card rates: 2.9% + 30¢ online and 2.7% + 30¢ with Tap to Pay, plus ACH at 1% in the US. QuoteIQ’s Payments Terms list 3.9% + $0.30 per transaction and give no ACH rate. On a $1,000 card payment that is $29.30 with Jobber online and $39.30 with QuoteIQ.',
  },
  {
    question: 'Can I cancel Jobber or QuoteIQ at any time?',
    answer:
      'Jobber’s no-commitment monthly option can be cancelled at any time; a 1-year commitment keeps billing to the end of the term, annual prepaid is non-refundable, and its terms ask you to cancel 30 days before renewal. QuoteIQ says its plans are month to month with no contracts or cancellation fees, but its Terms say subscriptions renew automatically, you must cancel before the renewal date and fees are non-refundable.',
  },
  {
    question: 'Which suits a team of 16 to 20 people?',
    answer:
      'QuoteIQ publishes a price for that size: Max includes 20 users at $699.99 a month, and Elite (10 users) plus ten extra users at $25 each comes to $549.99 on arithmetic. Jobber’s published bands stop at 15 users, and teams of 16 or more contact sales.',
  },
]

const sources = [
  { name: 'Jobber pricing (plans, team-size bands, billing options, trial, add-ons, payment fees, FAQ)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-03' },
  { name: 'Jobber Terms of Service (last updated September 22, 2026)', url: 'https://www.getjobber.com/terms-of-service/', checked: '2026-11-21' },
  { name: 'Jobber home (industries list includes landscaping and lawn care)', url: 'https://www.getjobber.com/', checked: '2026-11-21' },
  { name: 'Jobber help: Manage Team (extra seats, Core one-seat limit)', url: 'https://help.getjobber.com/en/articles/manage-teamhow-to-add-manage-and-deactivate-team-members/', checked: '2026-11-03' },
  { name: 'Jobber help: AI Receptionist', url: 'https://help.getjobber.com/en/articles/receptionistpowered-by-jobber-ai/', checked: '2026-11-03' },
  { name: 'Jobber help: add-on features', url: 'https://help.getjobber.com/en/articles/add-on-features-to-your-jobber-plan-subscription/', checked: '2026-11-03' },
  { name: 'Jobber help: Jobber Payments payout window', url: 'https://help.getjobber.com/en/articles/jobber-payments-payout-window/', checked: '2026-11-03' },
  { name: 'Jobber help: bank payments (ACH)', url: 'https://help.getjobber.com/hc/en-us/articles/1500004781762-Bank-Payments-ACH', checked: '2026-11-03' },
  { name: 'Jobber help: Tap to Pay', url: 'https://help.getjobber.com/hc/en-us/articles/34647042014615-Tap-to-Pay', checked: '2026-11-03' },
  { name: 'QuoteIQ pricing (plans, users, extra users, yearly toggle, trial, FAQ)', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
  { name: 'QuoteIQ help: QuoteIQ Pricing Plans 2026 (yearly prices, IQ Credits, legacy Max users)', url: 'https://intercom.help/quoteiq/en/articles/16152075-quoteiq-pricing-plans-2026', checked: '2026-11-28' },
  { name: 'QuoteIQ Terms & Conditions (last updated November 6, 2026)', url: 'https://myquoteiq.com/terms-conditions/', checked: '2026-11-28' },
  { name: 'QuoteIQ Payments Terms of Service (version 2.2)', url: 'https://myquoteiq.com/quoteiq-payments-terms-of-service/', checked: '2026-11-28' },
  { name: 'QuoteIQ home (trades served)', url: 'https://myquoteiq.com/', checked: '2026-11-28' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function JobberVsQuoteIQPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/jobber-vs-quoteiq"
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
            Jobber vs QuoteIQ: <span className="text-orange-400">user bands or users bundled into plans</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            How each counts users, what yearly billing saves, what card payments cost and what the terms
            say, from each vendor’s own pages, checked November 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="November 2026">
          <p>
            <strong>Jobber</strong> prices each plan by team band (1, 5, 10 or 15 users) and by billing
            option, from $29 a month billed annually for one user on Core, with extra seats at $29 and teams
            of 16 or more on contact sales. <strong>QuoteIQ</strong> bundles users into five plans, from
            Essentials at $29.99 a month (1 user) to Max at $699.99 (20 users), and charges $25 for each
            extra user. Yearly billing is non-refundable with both: Jobber says it saves up to 25%, and
            QuoteIQ charges 10 months for 12. Jobber’s card fees are lower (2.9% + 30¢ online against
            3.9% + $0.30) and it offers ACH at 1%. QuoteIQ’s trial needs a card and its terms send disputes to
            arbitration under Georgia law; Jobber’s trial needs no card. Count your logins and the features you need before you
            compare.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Jobber vs QuoteIQ at a glance</h2>
          <p className={SUB}>
            Documented capabilities and published prices only, not a hands-on test or a score. Jobber
            prices are in USD; QuoteIQ’s pricing page shows dollar prices with no currency code. Sources and
            check dates are at the end of this page.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">Jobber</th>
                  <th scope="col" className="p-3.5">QuoteIQ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.jobber}</td>
                    <td className="p-3.5">{r.qiq}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="users">How each prices users</h2>
          <p>
            Jobber starts from one user and steps up in bands. Billed annually, Core is $29 for one user
            (one extra seat at most), Connect $99 and Grow $149 for one user, and Plus $399 from five users.
            Connect, Grow and Plus are sold in 5, 10 and 15 user bands, and extra seats are listed at $29 a
            month on top of any band. On published prices, a band costs less than one user plus seats from
            three users on Connect and four on Grow. Teams of 16 or more contact sales. Jobber does
            not say whether extra seats bill on the same terms for annual and monthly plans, so confirm at
            checkout. Every band and billing option is in our{' '}
            <Link href="/pricing/jobber" className={A}>Jobber pricing</Link> guide.
          </p>
          <p>
            QuoteIQ prices by plan, and each plan carries its own user count: Essentials $29.99 (1 user),
            Beginner $99.99 (2), Pro $199.99 (4), Elite $299.99 (10) and Max $699.99 (20), billed monthly.
            Beyond the included users, QuoteIQ charges $25 per additional user per month on any plan, up to
            100 extra users, and only people with logins count. A growing crew can add $25 users or move up
            a plan, which also unlocks features and more IQ Credits for AI tools. The help center says Max
            subscribers from before October 2026 keep 200 users; new Max subscriptions include 20. See{' '}
            <Link href="/pricing/quoteiq" className={A}>QuoteIQ pricing</Link>.
          </p>

          <h2 id="cost-examples">What each costs at common team sizes</h2>
          <p>
            Arithmetic on published prices, using Jobber’s annual-prepaid monthly rates and QuoteIQ’s monthly
            rates, and the cheapest plan on each side that covers the need. Not quotes; card fees, add-ons and
            IQ Credit top-ups are extra.
          </p>
          <ul>
            <li><strong>Solo, estimates, scheduling and invoices only:</strong> Jobber Core at $29 ($49 with no commitment), against QuoteIQ Essentials at $29.99.</li>
            <li><strong>Solo, needs QuickBooks Online:</strong> Jobber Connect at $99, against QuoteIQ Pro at $199.99 (QuickBooks Online starts on Pro).</li>
            <li><strong>Four users, needs QuickBooks Online:</strong> the Jobber Connect 5-user band at $149, against QuoteIQ Pro (4 users) at $199.99.</li>
            <li><strong>Six users, needs job costing:</strong> the Jobber Grow 5-user band plus one $29 seat at $258 (the 10-user band is $299), against QuoteIQ Pro plus two extra users at $249.99.</li>
            <li><strong>Ten users, needs job costing and route optimization:</strong> the Jobber Grow 10-user band at $299, against QuoteIQ Elite at $299.99.</li>
            <li><strong>Twenty users:</strong> Jobber contact sales above 15 users, against QuoteIQ Max at $699.99, or Elite plus ten extra users at $549.99.</li>
          </ul>
          <p>
            The pattern: QuoteIQ starts higher for accounting sync because QuickBooks Online waits for Pro, but
            its $25 extra user and published 20-user plan keep larger teams on a public price. Jobber is cheaper
            for small teams that need accounting sync, and its prices above rely on paying a year upfront.
          </p>

          <h2 id="yearly">Yearly billing</h2>
          <p>
            Jobber sells every plan three ways: annual prepaid at the lowest rate, paid upfront for the year
            and non-refundable; a 1-year commitment billed monthly at a middle rate (Core $39); or no commitment
            at the highest rate (Core $49). Its pricing page says annual billing saves up to 25%. On Core, a
            year costs $348 prepaid against $588 with no commitment.
          </p>
          <p>
            QuoteIQ offers monthly or yearly billing. Its help center lists yearly prices of $299.99, $999.99,
            $1,999.99, $2,999.99 and $6,999.99 from Essentials to Max, described as 12 months for the price of
            10. Extra users stay on monthly billing. Its Terms say annual plans are prepaid for their full term
            and are non-refundable. On arithmetic, ten users for a year cost $3,588 on Jobber’s Grow 10-user
            band prepaid and $2,999.99 on QuoteIQ Elite yearly, so the comparison changes once both are paid a
            year ahead. Try either on monthly billing before you prepay.
          </p>

          <h2 id="payments">Payment fees and payouts</h2>
          <p>
            Jobber publishes 2.9% + 30¢ for cards paid online, 2.7% + 30¢ for Tap to Pay in the app, 1% for US
            bank (ACH) payments and an extra 1% for instant payouts. After the first payout, card payments
            follow a 2-business-day schedule. QuoteIQ’s Payments Terms (version 2.2) list a processing fee of
            3.9% plus $0.30 per transaction, deducted before payout, whether the account runs on Whop (new
            accounts) or Stripe (legacy accounts). They list ACH as a method but give no ACH rate, say dispute
            and chargeback charges may apply without amounts, and do not state payout timing.
          </p>
          <p>
            On a $1,000 card payment, that is $29.30 with Jobber online, $27.30 with Jobber Tap to Pay and
            $39.30 with QuoteIQ; a $1,000 ACH payment costs $10 with Jobber. On large jobs the fee gap can
            outweigh the subscription difference. QuoteIQ also lists customer financing on every plan; its
            pricing page names Stripe or Whop as providers and its help center names Affirm, Klarna and
            Afterpay, so ask which apply to your account.
          </p>

          <h2 id="terms">Trials, contracts and terms</h2>
          <p>
            Jobber’s 14-day trial runs on Grow with no credit card, and its FAQ says nothing is deleted if the
            trial ends before you add billing. QuoteIQ’s 14-day trial needs a credit or debit card, converts to
            a paid plan unless you cancel, unlocks only the plan you chose, and ends at once if you change plan
            during it.
          </p>
          <p>
            Jobber’s pricing page says all subscriptions renew automatically unless set to non-renew, and its
            Terms of Service (last updated September 22, 2026) ask you to cancel 30 days before renewal. The
            no-commitment option can be cancelled at any time and ends after the current billing period. We did
            not record the governing law in Jobber’s terms; read that clause if it matters to you.
          </p>
          <p>
            QuoteIQ says all plans are month to month with no contracts and no cancellation fees. Its Terms
            (last updated November 6, 2026) say the subscription renews automatically each billing period, you
            must cancel before the renewal date, all fees are non-refundable, and a Price Lock Guarantee keeps
            your rate while the subscription is uninterrupted. After cancellation your data is kept read-only
            for 30 days and then permanently deleted, so export first. Disputes go to binding individual
            arbitration through the American Arbitration Association under Georgia law, with a jury and class
            action waiver and a 30-day opt-out from when you first accept the Terms. Our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            explains what to check in each clause.
          </p>

          <h2 id="features">Accounting, routing, AI and trade fit</h2>
          <p>
            Jobber adds QuickBooks Online and Xero sync, routing and GPS on Connect, and job costing and two-way
            texting on Grow; it lists no QuickBooks Desktop sync. QuoteIQ adds QuickBooks Online and job costing
            on Pro and route optimization, customer self-quoting and self-booking on Elite. See{' '}
            <Link href="/quickbooks" className={A}>FSM software that works with QuickBooks</Link>.
          </p>
          <p>
            For AI call answering, Jobber’s AI Receptionist is a $29 a month add-on below Plus and included on
            Plus. Its Receptionist help article says the add-on covers 30 conversations per billing cycle, then
            $0.79 each, while its add-ons article says 100 a month. QuoteIQ includes its AI Virtual Call Team on
            every plan but meters it with IQ Credits: plans include 500 to 8,000 a month, the call team uses 125
            credits a minute, and top-ups start at 2,500 credits for $25.
          </p>
          <p>
            Jobber is a generalist that lists landscaping and lawn care among its industries. QuoteIQ describes
            itself as software for home service contractors and lists lawn care, landscaping, pressure washing,
            window cleaning, pest control, HVAC and roofing, with satellite measuring on Beginner and chemical
            tracking on Pro. See our{' '}
            <Link href="/by-industry/pressure-washing" className={A}>pressure washing software</Link> and{' '}
            <Link href="/by-industry/landscaping" className={A}>landscaping software</Link> guides.
          </p>

          <h2 id="which-to-choose">Which should you choose?</h2>
          <ul>
            <li><strong>Solo or small team that needs QuickBooks Online:</strong> Jobber, since accounting sync starts on Connect rather than a 4-user plan.</li>
            <li><strong>Team that grows one login at a time:</strong> QuoteIQ, with $25 extra users on any plan.</li>
            <li><strong>16 to 20 users who want a published price:</strong> QuoteIQ Max or Elite plus extra users; Jobber is contact sales above 15.</li>
            <li><strong>Large card or ACH payments:</strong> Jobber, with lower published card rates and ACH at 1%.</li>
            <li><strong>Exterior trades quoting from satellite measurements:</strong> QuoteIQ, which builds measuring into Beginner and up.</li>
            <li><strong>Trial without a card:</strong> Jobber.</li>
          </ul>
          <p>
            Looking wider? See <Link href="/compare/jobber-alternatives" className={A}>Jobber alternatives</Link>,{' '}
            <Link href="/compare/quoteiq-alternatives" className={A}>QuoteIQ alternatives</Link> and{' '}
            <Link href="/compare/housecall-pro-vs-quoteiq" className={A}>Housecall Pro vs QuoteIQ</Link>.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: Jobber vs QuoteIQ">
            The deciding numbers are logins and payment volume. Jobber is cheaper for small teams that need
            QuickBooks Online, charges less to take cards and offers ACH, but its best rates mean paying a year
            upfront and its bands stop at 15 users. QuoteIQ bundles users into plans, adds them at $25 each and
            publishes a 20-user price, with higher card fees and arbitration terms. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains why we show only prices
            vendors publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/pricing/jobber" className="text-orange-600 hover:text-orange-800">Jobber pricing →</Link>
            <Link href="/pricing/quoteiq" className="text-orange-600 hover:text-orange-800">QuoteIQ pricing →</Link>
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
