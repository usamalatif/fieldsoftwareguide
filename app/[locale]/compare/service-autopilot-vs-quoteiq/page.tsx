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
 * /compare/service-autopilot-vs-quoteiq: targets "service autopilot vs quoteiq". No GSC data for
 * this topic yet.
 *
 * Service Autopilot facts come only from /pricing/service-autopilot and b26/research_service-autopilot.md:
 * pricing page (plans, licenses, chart, FAQ) and credit card processing page, both checked
 * 2026-11-29. Its Terms of Service page returned only navigation and its help center pages failed,
 * so no contract clause is stated beyond the pricing FAQ's "contract period". Its chemical tracking
 * fields are "not documented" per /guides/pesticide-application-record-software (Team App PDF and
 * lawn care page returned only navigation, 2026-11-30). QuoteIQ facts come only from /pricing/quoteiq
 * and b23/research_quoteiq.md (pricing page, help center pricing article, Terms & Conditions last
 * updated November 6, 2026, Payments Terms v2.2, home page, all checked 2026-11-28), plus its
 * ClientHub page and chemical tracking page (both checked 2026-11-30, per
 * /guides/contractor-texting-software and /guides/pesticide-application-record-software). Neither
 * site was refetched.
 * Currency: both pages print "$" without naming a currency; Service Autopilot says it serves the US
 * and Canada. Said once on the page; nothing labelled USD.
 * Conflicts, stated on the page: Service Autopilot's Elite card lists two-way texting, QuickBooks
 * integration, client portal, Smart Maps and email integration as included while its chart marks
 * those rows "Call for Pricing"; QuoteIQ says "no contracts" while its Terms auto-renew with
 * non-refundable fees (both stated); QuoteIQ Max includes 20 users for new subscriptions while
 * pre-October 2026 Max subscribers keep 200 (left to /pricing/quoteiq, only "new subscriptions" said
 * here).
 * Not used: Service Autopilot's "Most popular" label, any estimate of its sign-up fee or extra-license
 * price, the Xplor master terms PDF (never names Service Autopilot), search snippets about its renewal
 * or notice; QuoteIQ's countdown offer and promo code, its "Most Popular" label, financing providers,
 * IQ Credit detail beyond a mention, ACH, dispute and payout figures (not stated); any legal or
 * regulatory statement about chemical records; ratings; and either vendor's claims about the other.
 * Service Autopilot licenses are counted as one login each in cost rows, an assumption stated on the
 * page. Cost examples are arithmetic on published prices. Nothing tested hands-on.
 */

const PATH = '/compare/service-autopilot-vs-quoteiq'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Service Autopilot vs QuoteIQ (2026): Licenses, Users & Sign-Up Fee'
const DESCRIPTION =
  'Service Autopilot: $49 to $499 a month on annual rates plus an unpublished sign-up fee. QuoteIQ: $29.99 to $699.99 for 1 to 20 users. Routing, fees, terms.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/service-autopilot-vs-quoteiq',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'Service Autopilot vs QuoteIQ', href: PATH },
]

const rows: { feature: string; sa: string; qiq: string }[] = [
  { feature: 'What you pay for', sa: 'A plan with a fixed set of office and mobile licenses; not labelled per user', qiq: 'A plan with a set number of users (people with logins), then $25 a month per extra user' },
  { feature: 'Plan prices', sa: 'Startup $49, Pro $199, Pro Plus $499 a month on annual subscription rates, each plus a sign-up fee; Elite “Contact for pricing”', qiq: 'Essentials $29.99, Beginner $99.99, Pro $199.99, Elite $299.99, Max $699.99 a month, billed monthly' },
  { feature: 'Logins included', sa: 'Office users 1, 1, 1, 2 and mobile licenses 1, 2, 5, 8 (Startup to Elite)', qiq: '1, 2, 4, 10 and 20 users (Essentials to Max, new subscriptions)' },
  { feature: 'Adding people', sa: 'Extra license price not published', qiq: '$25 per additional user a month on any paid plan, up to 100 extra users' },
  { feature: 'One-time fees and yearly billing', sa: 'Sign-up fee on Startup, Pro and Pro Plus, amount not published; page does not say if the annual subscription is charged monthly or up front', qiq: 'No setup fee listed for plans; yearly billing is 12 months for the price of 10 ($299.99 to $6,999.99), prepaid and non-refundable; optional Done For You setup $299.99 or $999.99' },
  { feature: 'Trial', sa: 'No free trial on the pricing page; demo offered', qiq: '14 days on the plan you pick, card required; converts to paid unless cancelled' },
  { feature: 'Route optimization and GPS', sa: 'Route optimization and dispatch calendar from Pro; FleetSharp GPS integration “Call for Pricing”', qiq: 'Route optimization and EmployeeHub with GPS tracking from Elite ($299.99, 10 users)' },
  { feature: 'Chemical or product tracking', sa: 'Chemical tracking listed from Pro; fields not documented in the pages we could read', qiq: 'Chemical tracking from Pro; its feature page lists product, EPA registration number, rate, amount, method, target, area and applicator' },
  { feature: 'QuickBooks', sa: 'QuickBooks integration listed on the Elite card; chart marks the row “Call for Pricing”', qiq: 'QuickBooks Online from Pro ($199.99, 4 users); Desktop not listed' },
  { feature: 'Texting and client portal', sa: 'Two-way texting and client portal listed on the Elite card; chart marks both “Call for Pricing”', qiq: 'Email and text automation, two-way texting from a business number (ClientHub) and client portal from Pro; mass text campaigns on Elite' },
  { feature: 'Other plan features', sa: 'Job costing, snow dispatch, lead tracking and custom reports from Pro; automation workflows on Pro Plus; multi-location on Elite', qiq: 'Satellite measuring from Beginner; job costing from Pro; customer self-quoting and booking, inventory and pipelines on Elite' },
  { feature: 'Card fees', sa: 'Built-in processing through Xplor Pay; rates not published', qiq: '3.9% + $0.30 per transaction (Payments Terms v2.2); ACH rate not stated' },
  { feature: 'Contract and cancellation', sa: 'Pricing FAQ refers to a “contract period”; downgrades take effect at its end; length, renewal and notice not documented', qiq: 'Month to month, “no contracts and no cancellation fees”; Terms renew automatically, cancel before the renewal date' },
  { feature: 'Refunds, data and law', sa: 'Not documented (terms page returned no terms text)', qiq: 'All fees non-refundable; data read-only for 30 days after cancelling, then deleted; Georgia law, AAA arbitration with a 30-day opt-out' },
]

const costs: { need: string; sa: string; qiq: string }[] = [
  { need: '2 logins, scheduling and invoicing', sa: 'Startup (1 office + 1 mobile): $49 + sign-up fee', qiq: 'Essentials + 1 extra user: $29.99 + $25 = $54.99' },
  { need: '3 logins, chemical tracking', sa: 'Pro (1 office + 2 mobile): $199 + sign-up fee', qiq: 'Pro (4 users): $199.99' },
  { need: '3 logins, route optimization', sa: 'Pro (1 office + 2 mobile): $199 + sign-up fee', qiq: 'Elite (10 users): $299.99' },
  { need: '6 logins, chemical tracking, no routing', sa: 'Pro Plus (1 office + 5 mobile): $499 + sign-up fee (Pro’s extra-license price not published)', qiq: 'Pro + 2 extra users: $199.99 + (2 × $25) = $249.99' },
  { need: '6 logins, route optimization', sa: 'Pro Plus (1 office + 5 mobile): $499 + sign-up fee', qiq: 'Elite (10 users): $299.99' },
  { need: '10 logins', sa: 'Elite (2 office + 8 mobile): quote only', qiq: 'Elite (10 users): $299.99' },
]

const faqs = [
  {
    question: 'Is Service Autopilot or QuoteIQ cheaper?',
    answer:
      'It depends on the features you need. For three logins with route optimization, Service Autopilot Pro is $199 a month on annual rates plus a sign-up fee, against QuoteIQ Elite at $299.99, where its routing starts. For six logins with chemical tracking but no routing, QuoteIQ Pro with two extra users is $249.99, against Service Autopilot Pro Plus at $499 plus the fee. Service Autopilot does not publish its sign-up fee, so a full first-year total cannot be worked out from its page.',
  },
  {
    question: 'Does Service Autopilot or QuoteIQ charge per user?',
    answer:
      'Neither prices plans per user. Service Autopilot includes a fixed set of licenses in each plan, one office user (two on Elite) and one, two, five or eight mobile licenses, and does not publish the price of an extra license. QuoteIQ includes 1, 2, 4, 10 or 20 users and charges $25 a month for each extra user on any plan, up to 100 extra users.',
  },
  {
    question: 'How much is the Service Autopilot sign-up fee?',
    answer:
      'Not published. Its pricing page shows “+ sign up fee” next to the Startup, Pro and Pro Plus prices without an amount, and Elite is contact for pricing. Ask for the fee and whether it is refundable. QuoteIQ lists no setup fee for its plans; its help center offers an optional Done For You data import for $299.99 or a $999.99 Plus package.',
  },
  {
    question: 'Which has chemical tracking for lawn care?',
    answer:
      'Both list it from their Pro plans. QuoteIQ’s chemical tracking page lists product, EPA registration number, rate, total amount, method, target, treated area and the applicator for each application, on Pro and above from $199.99 for 4 users. Service Autopilot lists chemical tracking from Pro ($199 plus a sign-up fee), but the pages we could read do not describe its fields. Check that either one records what your state asks for.',
  },
  {
    question: 'Which works with QuickBooks?',
    answer:
      'QuoteIQ lists QuickBooks Online from Pro ($199.99 a month for 4 users) and does not list Desktop. Service Autopilot’s Elite plan card lists QuickBooks integration as included, while its comparison chart marks the QuickBooks row “Call for Pricing”, and it does not say Online or Desktop. Ask Service Autopilot which plans include it and at what price.',
  },
  {
    question: 'Can I cancel Service Autopilot or QuoteIQ at any time?',
    answer:
      'QuoteIQ says its plans are month to month with no contracts or cancellation fees; its Terms renew the subscription automatically, you cancel before the renewal date, and fees are non-refundable, including prepaid yearly plans. Service Autopilot prices on annual subscription rates and its pricing FAQ refers to a contract period, but the contract length, renewal and notice terms are not documented in the pages we could read, so get them in writing.',
  },
]

const sources = [
  { name: 'Service Autopilot pricing (plans, licenses, sign-up fee, chart, FAQ)', url: 'https://www.serviceautopilot.com/pricing/', checked: '2026-11-29' },
  { name: 'Service Autopilot credit card processing (Xplor Pay, no rates published)', url: 'https://www.serviceautopilot.com/credit-card-processing/', checked: '2026-11-29' },
  { name: 'Service Autopilot Terms of Service (no terms text returned)', url: 'https://www.serviceautopilot.com/terms-of-service/', checked: '2026-11-29' },
  { name: 'QuoteIQ pricing (plans, users, extra users, yearly toggle, trial, FAQ)', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
  { name: 'QuoteIQ help: QuoteIQ Pricing Plans 2026 (yearly prices, QuickBooks Online, Done For You setup)', url: 'https://intercom.help/quoteiq/en/articles/16152075-quoteiq-pricing-plans-2026', checked: '2026-11-28' },
  { name: 'QuoteIQ Terms & Conditions (last updated November 6, 2026; renewal, refunds, data, Georgia law)', url: 'https://myquoteiq.com/terms-conditions/', checked: '2026-11-28' },
  { name: 'QuoteIQ Payments Terms of Service (version 2.2, card fee)', url: 'https://myquoteiq.com/quoteiq-payments-terms-of-service/', checked: '2026-11-28' },
  { name: 'QuoteIQ home (trades served)', url: 'https://myquoteiq.com/', checked: '2026-11-28' },
  { name: 'QuoteIQ ClientHub (business number, two-way texting, plans)', url: 'https://myquoteiq.com/features/clienthub/', checked: '2026-11-30' },
  { name: 'QuoteIQ chemical tracking (fields, Pro and above)', url: 'https://myquoteiq.com/features/chemical-tracking/', checked: '2026-11-30' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'
const TH = 'px-4 py-[14px] text-[12px] font-bold uppercase tracking-[0.06em] text-slate-300 first:pl-[22px]'
const TD = 'px-4 py-[14px] text-[13.5px] text-slate-600 dark:text-slate-300'
const TD1 = 'py-[14px] pl-[22px] pr-4 text-[14px] font-semibold text-slate-900 dark:text-white'

export default function ServiceAutopilotVsQuoteIQPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/service-autopilot-vs-quoteiq"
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
            Service Autopilot vs QuoteIQ: <span className="text-orange-400">fixed licenses or bundled users</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Plan by plan: who each price covers, where routing, chemical tracking, QuickBooks and texting start,
            and what each vendor documents about fees and terms, checked November 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="November 2026">
          <p>
            <strong>Service Autopilot</strong> lists Startup $49, Pro $199 and Pro Plus $499 a month on annual
            subscription rates, each plus a sign-up fee it does not price, and a quote-only Elite plan. Each plan
            comes with a fixed set of licenses (one office user and one, two or five mobile licenses), and extra
            licenses have no published price. <strong>QuoteIQ</strong> lists five plans from $29.99 to $699.99 a
            month with 1 to 20 users included, $25 a month per extra user, and yearly billing at 10 months’ price.
            Service Autopilot puts route optimization and chemical tracking on Pro; QuoteIQ puts chemical tracking
            and QuickBooks Online on Pro and routing on Elite. QuoteIQ publishes its card fee (3.9% + $0.30) and
            terms; Service Autopilot publishes no card rates, and its terms page showed no terms text when we
            checked.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Service Autopilot vs QuoteIQ at a glance</h2>
          <p className={SUB}>
            Documented capabilities and published prices only, not a hands-on test or a score. Both vendors print
            prices with “$” and name no currency; Service Autopilot says it serves the US and Canada. Sources and
            check dates are at the end of this page.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">Service Autopilot</th>
                  <th scope="col" className="p-3.5">QuoteIQ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.sa}</td>
                    <td className="p-3.5">{r.qiq}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[13px] text-slate-500 dark:text-slate-400">
            Service Autopilot’s Elite plan card lists two-way texting, QuickBooks integration, client portal, Smart
            Maps and email integration as included, while its comparison chart marks those rows “Call for
            Pricing”. We could not match the chart cell by cell, so ask which apply to your plan.
          </p>
        </section>

        <div className="prose-body mt-12">
          <h2 id="pricing">How each one prices a crew</h2>
          <p>
            Service Autopilot sells four plans, each with a set number of licenses. Startup ($49) includes one
            office user and one mobile license, Pro ($199) one office user and two mobile licenses, Pro Plus
            ($499) one office user and five mobile licenses, and Elite (contact for pricing) two office users
            and eight mobile licenses. The page says “All pricing is based on annual subscription rates” and adds
            “+ sign up fee” to every priced plan. It does not publish the fee, the price of an extra license, or
            whether the annual subscription is charged each month or up front. See{' '}
            <Link href="/pricing/service-autopilot" className={A}>Service Autopilot pricing</Link>.
          </p>
          <p>
            QuoteIQ sells five plans billed monthly: Essentials $29.99 (1 user), Beginner $99.99 (2), Pro $199.99
            (4), Elite $299.99 (10) and Max $699.99 (20, for new subscriptions). Only people with logins count,
            and each extra user is $25 a month on any plan. Because the $25 applies everywhere, the cheapest way
            to seat a team is often a lower plan plus extra users: three users on Essentials cost $29.99 + (2 ×
            $25) = $79.99, less than Beginner plus one extra user at $124.99. You move up a plan for its features,
            not its seats. See <Link href="/pricing/quoteiq" className={A}>QuoteIQ pricing</Link>.
          </p>
        </div>

        <section className="mt-12" id="cost-examples">
          <h2 className={H2}>Monthly cost for the same need</h2>
          <p className={SUB}>
            Arithmetic on published prices only: Service Autopilot on its annual rates, QuoteIQ at its monthly
            prices. Each Service Autopilot license is counted as one login, which its page does not confirm.
            Before the sign-up fee, add-ons, IQ Credit top-ups and card fees. Not a quote.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="tnum w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="bg-slate-900">
                  {['Need', 'Service Autopilot', 'QuoteIQ'].map((h) => (
                    <th key={h} className={TH}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {costs.map((r) => (
                  <tr key={r.need} className="border-t border-slate-100 align-top dark:border-slate-800">
                    <td className={TD1}>{r.need}</td>
                    <td className={TD}>{r.sa}</td>
                    <td className={TD}>{r.qiq}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[13px] text-slate-500 dark:text-slate-400">
            Rows match login counts and the named feature, not every feature: Service Autopilot Pro includes both
            route optimization and chemical tracking, QuoteIQ Pro has chemical tracking but no routing, and
            Service Autopilot Pro Plus adds automation workflows.
          </p>
        </section>

        <div className="prose-body mt-12">
          <h2 id="sign-up-vs-yearly">Sign-up fee vs QuoteIQ’s yearly option</h2>
          <p>
            The two commit you in different ways. Service Autopilot’s prices are annual subscription rates with a
            sign-up fee on top. Twelve months at the listed rates is $588 on Startup, $2,388 on Pro and $5,988 on
            Pro Plus, before the fee, which is not published, so no first-year total can be worked out from its
            page.
          </p>
          <p>
            QuoteIQ is monthly by default and lists no setup fee for its plans. Its yearly option charges 10
            months’ price for 12: $299.99 for Essentials, $999.99 for Beginner, $1,999.99 for Pro, $2,999.99 for
            Elite and $6,999.99 for Max. On Pro, twelve monthly payments of $199.99 come to $2,399.88, against
            $1,999.99 yearly. Extra users stay on monthly billing, and QuoteIQ’s Terms say yearly plans are prepaid
            and non-refundable. Its help center also sells an optional Done For You data import for $299.99, or
            $999.99 for the Plus package. Our{' '}
            <Link href="/guides/field-service-software-onboarding-costs" className={A}>onboarding costs guide</Link>{' '}
            compares setup fees across vendors.
          </p>

          <h2 id="lawn-features">Routing, chemical tracking and lawn work</h2>
          <p>
            Service Autopilot’s plan features point at lawn care, landscaping and snow crews: Pro adds route
            optimization, the dispatch calendar, multi-day jobs, job costing, chemical tracking and snow
            dispatch. QuoteIQ lists lawn care, landscaping, irrigation, pressure washing and window cleaning among
            its trades; it adds satellite measuring on Beginner, chemical tracking and job costing on Pro, and
            route optimization, GPS tracking through EmployeeHub and customer self-quoting and booking on Elite.
            See our <Link href="/guides/route-optimization-software" className={A}>route optimization guide</Link>{' '}
            and <Link href="/by-industry/landscaping" className={A}>landscaping and lawn care software</Link>.
          </p>
          <p>
            On chemical records, QuoteIQ’s feature page lists product, EPA registration number, rate, total amount,
            method, target, treated area, date, property and the applicator with license number, with PDF and CSV
            exports. Service Autopilot lists chemical tracking on its plan chart, but the pages we could read do
            not describe the fields. Our{' '}
            <Link href="/guides/pesticide-application-record-software" className={A}>pesticide application record guide</Link>{' '}
            compares what each vendor documents; check your own state’s requirements before choosing.
          </p>

          <h2 id="quickbooks-texting">QuickBooks, texting and the client portal</h2>
          <p>
            QuoteIQ starts QuickBooks Online, email and text automation, two-way texting from a business number
            (ClientHub) and its client portal on Pro, $199.99 a month for 4 users, and adds mass text and email
            campaigns on Elite. It does not list QuickBooks Desktop. Service Autopilot’s Elite card lists
            QuickBooks integration, two-way texting, email integration and a client portal, while its chart marks
            those rows “Call for Pricing”; it does not say whether the QuickBooks integration is Online or
            Desktop. Ask for these prices in your quote. See{' '}
            <Link href="/quickbooks" className={A}>FSM software that works with QuickBooks</Link> and our{' '}
            <Link href="/guides/contractor-texting-software" className={A}>contractor texting guide</Link>.
          </p>

          <h2 id="payments">Payment fees</h2>
          <p>
            QuoteIQ’s Payments Terms list 3.9% plus $0.30 per transaction, deducted before payout, through Whop for
            new accounts or Stripe for legacy accounts. On a $300 job paid by card, that is $12.00. ACH is listed as
            a method without a rate, and payout timing is not stated. Service Autopilot offers built-in processing
            through Xplor Pay, a sister company under Xplor Technologies, but publishes no card or ACH rates. Ask
            for them alongside the software quote.
          </p>

          <h2 id="terms">Contracts, refunds and data</h2>
          <p>
            QuoteIQ says all plans are month to month with “no contracts and no cancellation fees”. Its Terms (last
            updated November 6, 2026) renew the subscription automatically at the end of each billing period, ask
            you to cancel before the renewal date, make all fees non-refundable, keep your data read-only for 30
            days after cancelling and then delete it, and apply Georgia law with individual arbitration and a
            30-day opt-out. A 14-day trial needs a card and converts to paid unless you cancel.
          </p>
          <p>
            Service Autopilot’s pricing FAQ says upgrades can happen at any time and downgrades take effect “at the
            end of your contract period”, but the page does not state the contract length. When we checked, its
            Terms of Service page returned no terms text, so its renewal, notice, refund, governing-law and data
            terms are not documented here. Ask for the order form and product terms before you sign; our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            lists what to check.
          </p>

          <h2 id="which-to-choose">Which should you choose?</h2>
          <ul>
            <li><strong>Route optimization for a small crew:</strong> Service Autopilot Pro ($199 plus the sign-up fee, three licenses) lists a lower monthly rate than QuoteIQ Elite ($299.99, 10 users).</li>
            <li><strong>Chemical tracking without routing, more than three logins:</strong> QuoteIQ Pro with extra users ($249.99 for six) against Service Autopilot Pro Plus ($499 plus the fee).</li>
            <li><strong>QuickBooks Online at a published price:</strong> QuoteIQ Pro.</li>
            <li><strong>Snow dispatch or multi-location management:</strong> Service Autopilot lists them (Pro and Elite); our QuoteIQ sources do not.</li>
            <li><strong>Month-to-month billing, a free trial and published terms:</strong> QuoteIQ.</li>
            <li><strong>A team of more than six logins:</strong> QuoteIQ Elite covers ten at $299.99; Service Autopilot’s eight-license Elite plan is quote only.</li>
          </ul>
          <p>
            Looking wider? See{' '}
            <Link href="/compare/service-autopilot-alternatives" className={A}>Service Autopilot alternatives</Link>,{' '}
            <Link href="/compare/quoteiq-alternatives" className={A}>QuoteIQ alternatives</Link>,{' '}
            <Link href="/compare/jobber-vs-service-autopilot" className={A}>Jobber vs Service Autopilot</Link>,{' '}
            <Link href="/compare/fieldroutes-vs-service-autopilot" className={A}>FieldRoutes vs Service Autopilot</Link>,{' '}
            <Link href="/compare/jobber-vs-quoteiq" className={A}>Jobber vs QuoteIQ</Link>,{' '}
            <Link href="/compare/markate-vs-quoteiq" className={A}>Markate vs QuoteIQ</Link>,{' '}
            <Link href="/compare/gorilladesk-vs-quoteiq" className={A}>GorillaDesk vs QuoteIQ</Link> and{' '}
            <Link href="/compare/kickserv-vs-quoteiq" className={A}>Kickserv vs QuoteIQ</Link>.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: Service Autopilot vs QuoteIQ">
            QuoteIQ publishes every plan, extra-user price, card fee and contract term, and stays month to month
            unless you prepay a year. Service Autopilot puts routing and chemical tracking on its $199 Pro plan,
            but adds an unpublished sign-up fee, fixed license counts and contract terms we could not read. Price both against your login
            count and the features you need, and get Service Autopilot’s fee and terms in writing. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains why we show only prices vendors
            publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/pricing/service-autopilot" className="text-orange-600 hover:text-orange-800">Service Autopilot pricing →</Link>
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
