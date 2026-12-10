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
 * /compare/gorilladesk-vs-quoteiq: targets "gorilladesk vs quoteiq". No GSC data for this topic yet.
 *
 * GorillaDesk facts reuse /pricing/gorilladesk and the b16 research notes: US pricing page, help
 * center (plans and pricing, Pro and Growth features, VoIP plans, Stripe FAQs, Stripe vs Square),
 * freeze/cancel page, home page and Terms (effective March 5, 2020), all checked 2026-11-25. Its
 * mosquito page, chemical tracking page and Material Usage add-on come from
 * /by-industry/mosquito-control (checked 2026-11-23). QuoteIQ facts reuse /pricing/quoteiq and
 * b23/research_quoteiq.md: pricing page, help center pricing article, Terms & Conditions (last
 * updated November 6, 2026), Payments Terms (v2.2) and home page, all checked 2026-11-28; its mosquito
 * page comes from /by-industry/mosquito-control (checked 2026-11-23). Neither site was refetched.
 * Conflicts, all stated on the page: GorillaDesk's pricing page prices Basic route 4 and up at $30
 * while its help center says $50 per added schedule (pricing page used for arithmetic); its VoIP
 * Basic is "$65 per user" in one help article and $65 a month with one number in another; QuoteIQ's
 * pricing page names Stripe or Whop for customer financing while its help center names Affirm,
 * Klarna and Afterpay; QuoteIQ Max includes 20 users for new subscriptions while pre-October 2026 Max
 * subscribers keep 200. Not used: QuoteIQ's countdown offer and promo code, GorillaDesk's unconfirmed
 * Growth price for five or more routes, GorillaDesk multi-route yearly totals (not published), the
 * Material Usage add-on price (not stated), ACH rates (neither publishes one), offline use (no source
 * for either), ratings, and any vendor's claims about the other. Cost examples are arithmetic on
 * published prices. Nothing tested hands-on.
 */

const PATH = '/compare/gorilladesk-vs-quoteiq'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'GorillaDesk vs QuoteIQ (2026): Pay per Route or per Login'
const DESCRIPTION =
  'GorillaDesk bills per route from $49 with free office users; QuoteIQ plans bundle 1 to 20 logins from $29.99, $25 per extra. Costs, fees and terms.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/gorilladesk-vs-quoteiq',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'GorillaDesk vs QuoteIQ', href: PATH },
]

const rows: { feature: string; gd: string; qiq: string }[] = [
  { feature: 'What the bill counts', gd: 'Routes: one technician’s schedule; a crew riding together can share one route', qiq: 'Logins: each plan bundles a set number of users, and only people with logins count' },
  { feature: 'Published monthly prices', gd: 'Basic $49, Pro $99, Growth $149 for the first route', qiq: 'Essentials $29.99 (1 user), Beginner $99.99 (2), Pro $199.99 (4), Elite $299.99 (10), Max $699.99 (20)' },
  { feature: 'Adding capacity', gd: 'Basic: routes 2 to 3 $50 each, route 4 and up $30; Pro: $50 a route; Growth: route 2 $100, routes 3 to 4 $50 each, five or more ask GorillaDesk', qiq: '$25 per additional user a month on any paid plan, up to 100 extra users, or move up a plan' },
  { feature: 'Office and sales staff', gd: 'Admin, manager, sales and crew users unlimited and free on every plan', qiq: 'Count as users if they have a login' },
  { feature: 'Yearly billing', gd: 'One month free, billed up front; yearly totals not published; adding a route on yearly goes through Customer Success', qiq: '12 months for the price of 10 ($299.99 to $6,999.99 a year); extra users still billed monthly' },
  { feature: 'Free trial', gd: '14 days, no credit card', qiq: '14 days on the plan you pick, card required; converts to paid unless cancelled; changing plan ends the trial' },
  { feature: 'Contract and cancellation', gd: '“No setup fees, no contracts, no annual lock-in”; monthly plans cancel at any time without penalty; seasonal freeze keeps data', qiq: 'Month to month, no cancellation fees; renews automatically each billing period; cancel before the renewal date' },
  { feature: 'Refunds, data and law', gd: 'Payments and add-ons such as SMS packs not refunded; data may be deleted any time after 30 days; Florida law, Boca Raton courts', qiq: 'All fees non-refundable, annual plans included; data read-only for 30 days, then deleted; Georgia law, AAA arbitration with a 30-day opt-out' },
  { feature: 'Card fees', gd: 'Through Stripe (2.9% + 30¢; 2.7% + 5¢ with its reader) or Square (2.9% + 30¢ online; 2.6% + 15¢ with Square hardware)', qiq: '3.9% + $0.30 per transaction through Whop (new accounts) or Stripe (legacy accounts)' },
  { feature: 'QuickBooks Online', gd: 'From Pro ($99 for one route)', qiq: 'From Pro ($199.99 for 4 users)' },
  { feature: 'Route optimization', gd: 'From Pro; Growth adds Drive Time optimization, Best Available Time and Job Magnet', qiq: 'From Elite ($299.99 for 10 users)' },
  { feature: 'Chemical records', gd: 'Material Usage add-on (paid, price not stated): EPA registration numbers, quantity, method, target pests and area', qiq: 'Chemical tracking from Pro; mosquito page describes a usage tab with product, rate, area and applicator, plus a wind check against the label limit' },
  { feature: 'Recurring work', gd: 'Treatments every 14, 21 or 30 days (mosquito page); Stripe and Square subscription billing on Pro; service plans on Growth', qiq: 'Season programs with a recurring invoice and rain-day rescheduling (mosquito page); customer self-booking on Elite' },
  { feature: 'Phones, texts and AI calls', gd: 'VoIP $65, $95 or $275 a month; texting number $5 a month plus prepaid credits; AI agent calls 10¢ a call plus 13¢ a minute (local)', qiq: 'AI Virtual Call Team on every plan at 125 IQ Credits a minute; in-app calling and texting from Pro; credit top-ups from $25 for 2,500' },
]

const costs: { team: string; gd: string; qiq: string }[] = [
  { team: 'Solo, 1 route, 1 login; scheduling and invoicing only', gd: 'Basic: $49', qiq: 'Essentials: $29.99' },
  { team: '1 route plus an office manager (2 logins); needs QuickBooks Online', gd: 'Pro: $99 (office user free)', qiq: 'Pro: $199.99' },
  { team: 'Two crews of three, each sharing a truck, owner in the office; needs QuickBooks Online', gd: 'Pro, 2 routes: $149', qiq: 'Pro: $199.99 if only the owner and two crew leads log in; $274.99 if all seven do' },
  { team: '3 routes plus 2 office staff (5 logins); needs QuickBooks Online', gd: 'Pro, 3 routes: $199', qiq: 'Pro plus 1 extra user: $224.99' },
  { team: '3 routes plus 2 office staff (5 logins); needs route optimization', gd: 'Pro, 3 routes: $199', qiq: 'Elite: $299.99' },
  { team: '5 routes plus 3 office staff (8 logins); needs route optimization', gd: 'Pro, 5 routes: $299', qiq: 'Elite: $299.99' },
  { team: '6 routes plus 3 office staff (9 logins); needs route optimization', gd: 'Pro, 6 routes: $349', qiq: 'Elite: $299.99' },
]

const faqs = [
  {
    question: 'Is GorillaDesk or QuoteIQ cheaper?',
    answer:
      'It depends on how many people log in for each truck on the road. On monthly prices, a solo operator pays $29.99 on QuoteIQ Essentials against $49 on GorillaDesk Basic. Once you need QuickBooks Online, GorillaDesk Pro is $99 for one route with free office users, while QuoteIQ starts it on Pro at $199.99. If you need route optimization with six or more routes, QuoteIQ Elite ($299.99 for 10 users) costs less than GorillaDesk Pro ($349 for six routes). Run your own route and login counts.',
  },
  {
    question: 'Do office staff cost extra on GorillaDesk or QuoteIQ?',
    answer:
      'Not on GorillaDesk: admin, manager, sales and crew users are free on every plan, and only users assigned to a schedule need a paid route. On QuoteIQ every person with a login counts toward the plan’s user allowance, and each login past it costs $25 a month.',
  },
  {
    question: 'Which plan do I need for QuickBooks Online and route optimization?',
    answer:
      'On GorillaDesk, both come with Pro, $99 a month for the first route and $50 for each added route. On QuoteIQ, QuickBooks Online starts on Pro ($199.99, 4 users) and route optimization on Elite ($299.99, 10 users).',
  },
  {
    question: 'Can I cancel GorillaDesk or QuoteIQ without a fee?',
    answer:
      'Both say there is no contract or cancellation fee on monthly plans. GorillaDesk lets you cancel at any time and keeps access to the end of the paid period, but payments already made are not refunded and data may be deleted any time after 30 days. QuoteIQ renews automatically, so cancel before the renewal date; all fees, including annual plans, are non-refundable, and your data stays read-only for 30 days before it is deleted.',
  },
  {
    question: 'What do card payments cost on each?',
    answer:
      'GorillaDesk connects to Stripe or Square, with online cards at 2.9% + 30¢ and in-person rates of 2.7% + 5¢ (Stripe reader) or 2.6% + 15¢ (Square hardware). QuoteIQ’s Payments Terms list 3.9% + $0.30 per transaction. On a $150 visit paid online, that is $4.65 against $6.15. Neither publishes an ACH rate.',
  },
  {
    question: 'Which one records pesticide and chemical use?',
    answer:
      'Both document chemical records. GorillaDesk’s Material Usage add-on, a paid add-on with no published price, stores EPA registration numbers and records quantity, method, target pests and area. QuoteIQ lists chemical tracking from Pro, and its mosquito page describes a usage tab with product, rate, area and applicator, plus a wind check that stops the save above the product’s label limit. Check either against your state’s rules.',
  },
]

const sources = [
  { name: 'GorillaDesk pricing (US plans, routes, free users, yearly billing, trial, FAQ)', url: 'https://gorilladesk.com/pricing/', checked: '2026-12-02' },
  { name: 'GorillaDesk help: plans and pricing', url: 'https://intercom.help/gorilladesk/en/articles/431660-plans-pricing', checked: '2026-11-25' },
  { name: 'GorillaDesk help: Pro plan features and benefits', url: 'https://intercom.help/gorilladesk/en/collections/1383598-pro-plan-features-benefits-v3', checked: '2026-11-25' },
  { name: 'GorillaDesk help: features available on the Growth plan', url: 'https://intercom.help/gorilladesk/en/articles/8569025-features-available-on-the-growth-plan', checked: '2026-11-25' },
  { name: 'GorillaDesk help: VoIP plans explained', url: 'https://intercom.help/gorilladesk/en/articles/10304062-voip-plans-explained', checked: '2026-11-25' },
  { name: 'GorillaDesk help: Stripe FAQs', url: 'https://intercom.help/gorilladesk/en/articles/431652-stripe-faqs', checked: '2026-11-25' },
  { name: 'GorillaDesk help: Stripe vs Square', url: 'https://intercom.help/gorilladesk/en/articles/5342695-stripe-vs-square', checked: '2026-11-25' },
  { name: 'GorillaDesk: freeze or cancel your account', url: 'https://gorilladesk.com/not-using', checked: '2026-11-25' },
  { name: 'GorillaDesk Terms (effective March 5, 2020)', url: 'https://gorilladesk.com/terms/', checked: '2026-11-25' },
  { name: 'GorillaDesk home (trades served, team size)', url: 'https://gorilladesk.com/', checked: '2026-11-25' },
  { name: 'GorillaDesk mosquito control software', url: 'https://gorilladesk.com/industries/mosquito-control-software/', checked: '2026-11-23' },
  { name: 'GorillaDesk Material Usage add-on', url: 'https://gorilladesk.com/academy/gorilladesk-training/add-ons/material-usage/', checked: '2026-11-23' },
  { name: 'QuoteIQ pricing (plans, users, yearly toggle, trial, FAQ)', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
  { name: 'QuoteIQ help: QuoteIQ Pricing Plans 2026', url: 'https://intercom.help/quoteiq/en/articles/16152075-quoteiq-pricing-plans-2026', checked: '2026-11-28' },
  { name: 'QuoteIQ Terms & Conditions (last updated November 6, 2026)', url: 'https://myquoteiq.com/terms-conditions/', checked: '2026-11-28' },
  { name: 'QuoteIQ Payments Terms of Service (version 2.2)', url: 'https://myquoteiq.com/quoteiq-payments-terms-of-service/', checked: '2026-11-28' },
  { name: 'QuoteIQ home (trades served)', url: 'https://myquoteiq.com/', checked: '2026-11-28' },
  { name: 'QuoteIQ mosquito control software', url: 'https://myquoteiq.com/industries/mosquito-control-software/', checked: '2026-11-23' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function GorillaDeskVsQuoteIQPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/gorilladesk-vs-quoteiq"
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
            GorillaDesk vs QuoteIQ: <span className="text-orange-400">pay for trucks or pay for logins</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Two route-business tools with published prices, compared on how the bill is counted, yearly
            billing, card fees, cancellation and pest and lawn features, from each vendor’s own pages,
            checked November 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            <strong>GorillaDesk</strong> charges per route, meaning one technician’s schedule: $49 a month on
            Basic, $99 on Pro and $149 on Growth for the first route, with office, sales and crew users free.{' '}
            <strong>QuoteIQ</strong> charges per plan, and each plan bundles a set number of logins: $29.99
            for 1 user up to $699.99 for 20, plus $25 for each extra user. GorillaDesk usually costs less when
            a few trucks carry a large office or crew, and puts QuickBooks Online and route optimization on its
            $99 Pro plan. QuoteIQ costs less for a solo operator on basic features and for fleets of six or more routes that need
            route optimization, since Elite covers 10 logins for $299.99. QuoteIQ’s card fee is 3.9% + $0.30,
            against Stripe or Square rates from 2.9% + 30¢ online on GorillaDesk. Neither requires a contract.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>GorillaDesk vs QuoteIQ, point by point</h2>
          <p className={SUB}>
            Documented capabilities and published prices only, not a hands-on test or a score. Monthly prices
            as shown on each vendor’s pricing page; GorillaDesk lists its prices in USD; QuoteIQ shows a “$” sign but no currency code. Sources and check
            dates are at the end of this page.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">GorillaDesk</th>
                  <th scope="col" className="p-3.5">QuoteIQ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.gd}</td>
                    <td className="p-3.5">{r.qiq}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="billing-basis">The counting rule behind each bill</h2>
          <p>
            GorillaDesk’s pricing page says it is “priced per route (schedule), not per user.” Only people
            assigned to a schedule need a paid route; admin, manager, sales and crew users are free on every
            plan, and a crew that rides together can share one route. Your bill follows the trucks on the road.
            Extra routes cost $50 each for routes 2 and 3 on Basic and $30 from route 4, $50 each on Pro, and
            $100 for route 2 then $50 each for routes 3 and 4 on Growth. For five or more Growth routes,
            ask GorillaDesk. Its help center says each added Basic schedule costs $50, which differs from the
            $30 on the pricing page; we use the pricing page. Full detail is in our{' '}
            <Link href="/pricing/gorilladesk" className={A}>GorillaDesk pricing</Link> guide.
          </p>
          <p>
            QuoteIQ prices the plan, not the truck. Each of its five plans is a flat monthly price that
            includes 1, 2, 4, 10 or 20 users, and QuoteIQ says only people with logins count. Past the
            allowance, it charges $25 per additional user a month on any paid plan, up to 100 extra users. Your
            bill follows the number of people who sign in, office included. QuoteIQ’s help center says Max
            subscribers from before October 2026 keep 200 users, while new Max subscriptions include 20. See{' '}
            <Link href="/pricing/quoteiq" className={A}>QuoteIQ pricing</Link>.
          </p>
        </div>

        <section className="mt-12" id="cost-by-team">
          <h2 className={H2}>Monthly cost by routes and logins</h2>
          <p className={SUB}>
            Pure arithmetic on each vendor’s published monthly prices, using the cheapest plan that includes
            the feature named, before texts, phones, IQ Credit top-ups or card fees. Not a quote.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Team and need</th>
                  <th scope="col" className="p-3.5">GorillaDesk</th>
                  <th scope="col" className="p-3.5">QuoteIQ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {costs.map((r) => (
                  <tr key={r.team} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.team}</th>
                    <td className="p-3.5">{r.gd}</td>
                    <td className="p-3.5">{r.qiq}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <p>
            Two numbers drive the result. The first is which plan holds the feature you need: QuickBooks Online
            is on GorillaDesk’s $99 Pro but QuoteIQ’s $199.99 Pro, and route optimization is on GorillaDesk Pro
            but QuoteIQ Elite at $299.99. The second is logins per truck. GorillaDesk Pro adds $50 for each
            route while staying free for office staff, so at five routes it reaches $299, a cent below QuoteIQ
            Elite, which holds 10 logins. At six routes, Pro’s $50 per added route gives $349, above Elite, as
            long as your team fits Elite’s 10 logins or a few $25 extra users. For larger fleets, get a
            written figure from both vendors.
          </p>

          <h2 id="yearly">Paying for a year up front</h2>
          <p>
            GorillaDesk’s yearly billing gives one month free and is billed up front; its help center says you
            pay for eleven months. It does not publish yearly totals. On one route that would be 11 × $99 =
            $1,089 for Pro. GorillaDesk does not publish yearly prices for more than one route, and adding a
            schedule on a yearly plan means contacting Customer Success.
          </p>
          <p>
            QuoteIQ’s yearly prices are 12 months for the price of 10: $299.99 for Essentials, $999.99 for
            Beginner, $1,999.99 for Pro, $2,999.99 for Elite and $6,999.99 for Max. Extra users are still
            billed monthly, so five logins on Pro would be $1,999.99 + (12 × $25) = $2,299.99 for the year.
            QuoteIQ’s Terms say annual plans are prepaid for the full term and non-refundable, and
            GorillaDesk’s Terms say payments already made are not refunded, so a yearly plan is money you will
            not get back with either. Try monthly billing first.
          </p>

          <h2 id="card-fees">Card fees on recurring visits</h2>
          <p>
            Route businesses take many small payments, so the processing rate matters more than the
            subscription. GorillaDesk does not run its own processor; it connects to Stripe (2.9% + 30¢ online,
            2.7% + 5¢ with the Stripe card reader, paid out every 48 hours) or Square (2.9% + 30¢ online, 2.6% +
            15¢ with Square hardware). Its help articles date from 2025, so check current rates with Stripe or
            Square. QuoteIQ’s Payments Terms (version 2.2) list 3.9% + $0.30 per transaction, deducted before
            payout, through Whop for new accounts and Stripe for legacy accounts.
          </p>
          <p>
            Arithmetic on a $150 treatment or mow paid online by card: $4.65 through Stripe on GorillaDesk
            against $6.15 on QuoteIQ. At 400 such payments a month, that is $1,860 against $2,460, a $600 gap
            that can exceed the subscription itself. Neither vendor publishes an ACH rate; QuoteIQ lists ACH as
            a payment method without a price. QuoteIQ also offers customer financing on every plan: its pricing
            page names Stripe or Whop buy now, pay later methods, while its help center names Affirm, Klarna
            and Afterpay, so ask which apply to your account.
          </p>

          <h2 id="leaving">Contracts, cancellation and your data</h2>
          <p>
            GorillaDesk’s 14-day trial needs no credit card. Its pricing page says “No setup fees, no contracts,
            no annual lock-in,” and monthly plans can be cancelled at any time without penalty. You can freeze
            the account for a seasonal break with your data kept; the pages we read do not say whether a frozen
            account is billed. Its Terms (effective March 5, 2020, Florida law, courts in Boca Raton) say you
            keep access until the end of the paid period, payments and add-ons such as SMS packages are not
            refunded, and GorillaDesk may delete your account and data any time after 30 days from termination.
            The Terms set no renewal rule or price-change notice.
          </p>
          <p>
            QuoteIQ’s 14-day trial requires a card and converts to a paid plan unless you cancel; changing plan
            during the trial ends it and charges the card at once. QuoteIQ says all plans are month to month
            with no contracts and no cancellation fees. Its Terms (last updated November 6, 2026) say the
            subscription renews automatically, you must cancel before the renewal date, all fees are
            non-refundable, a Price Lock Guarantee keeps your rate while the subscription is uninterrupted, and
            price changes take effect at the next billing cycle with email or in-app notice (no advance period
            stated). After cancelling, data stays read-only for 30 days and is then deleted; export is available
            on all plans. Disputes go to binding individual arbitration under Georgia law, with a 30-day
            opt-out from when you first accept the Terms. Our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            explains what to check.
          </p>

          <h2 id="route-features">Pest, lawn and route features by tier</h2>
          <p>
            GorillaDesk calls itself pest control software for companies with 1 to 20+ technicians, not a
            50+ technician commercial-only system, and lists templates for lawn care, landscaping, mosquito,
            termite, cleaning, pool and other trades. Pro adds route optimization, online booking, a customer
            portal, Stripe and Square subscription billing, QuickBooks Online sync and device tracking. Growth
            adds Drive Time route optimization, Best Available Time and Job Magnet scheduling, service plans,
            map estimation and multi-branch. Its mosquito page describes treatments every 14, 21 or 30 days,
            and its Material Usage add-on (paid, price not stated) records EPA registration numbers, quantity,
            method, target pests and area.
          </p>
          <p>
            QuoteIQ calls itself field service software for home service contractors and lists lawn care,
            landscaping, irrigation, pressure washing, window cleaning, pest control, HVAC and roofing. Its
            features build by plan: satellite measuring with AI AutoMeasure on Beginner, QuickBooks Online,
            job costing, chemical tracking and a client portal on Pro, then customer self-quoting and booking,
            route optimization, inventory and EmployeeHub with GPS tracking on Elite. Its mosquito page
            describes season programs with a recurring invoice, rain-day rescheduling and a wind check that
            stops a save above the product’s label limit. Our{' '}
            <Link href="/by-industry/pest-control" className={A}>pest control software guide</Link> and{' '}
            <Link href="/by-industry/mosquito-control" className={A}>mosquito control software guide</Link>{' '}
            cover both, and the{' '}
            <Link href="/guides/route-optimization-software" className={A}>route optimization guide</Link>{' '}
            compares routing across vendors. For accounting, see{' '}
            <Link href="/quickbooks" className={A}>FSM software that works with QuickBooks</Link>.
          </p>

          <h2 id="phones">Phones, texting and AI calls</h2>
          <p>
            GorillaDesk sells VoIP plans at $65, $95 or $275 a month, with calls billed from credit and AI agent
            calls at 10¢ a call plus 13¢ a minute (local) or 17¢ (toll-free). Its plans article lists VoIP Basic
            at $65 “per user,” while its VoIP article lists $65 a month with one number, so ask which applies.
            Texting costs $5 a month for a local number plus prepaid credits from $50 for 1,000 outgoing texts.
            QuoteIQ includes its AI Virtual Call Team on every plan but meters it with IQ Credits at 125 a
            minute; plans include 500 to 8,000 credits a month that do not roll over, and top-ups start at $25
            for 2,500. In-app calling and texting start on Pro.
          </p>

          <h2 id="fit">Which fits your operation?</h2>
          <ul>
            <li><strong>Solo operator who only needs scheduling and invoicing:</strong> QuoteIQ Essentials at $29.99.</li>
            <li><strong>One to five trucks with office staff, needing QuickBooks Online or route optimization:</strong> GorillaDesk Pro, since office users are free.</li>
            <li><strong>Crews of several people sharing a truck:</strong> GorillaDesk, where a shared route is one charge; on QuoteIQ count every crew member who logs in.</li>
            <li><strong>Six or more routes needing route optimization, with 10 or so logins:</strong> QuoteIQ Elite.</li>
            <li><strong>High card volume:</strong> compare 3.9% + $0.30 on QuoteIQ with Stripe or Square rates on GorillaDesk.</li>
            <li><strong>State chemical records with EPA numbers:</strong> GorillaDesk’s Material Usage add-on; ask for its price.</li>
            <li><strong>Customer self-quoting and booking or satellite measuring:</strong> QuoteIQ, on Elite and Beginner.</li>
          </ul>
          <p>
            Looking wider? See <Link href="/compare/gorilladesk-alternatives" className={A}>GorillaDesk alternatives</Link>,{' '}
            <Link href="/compare/quoteiq-alternatives" className={A}>QuoteIQ alternatives</Link>,{' '}
            <Link href="/compare/gorilladesk-vs-fieldroutes" className={A}>GorillaDesk vs FieldRoutes</Link>,{' '}
            <Link href="/compare/jobber-vs-quoteiq" className={A}>Jobber vs QuoteIQ</Link> and{' '}
            <Link href="/compare/housecall-pro-vs-quoteiq" className={A}>Housecall Pro vs QuoteIQ</Link>.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: GorillaDesk vs QuoteIQ">
            Count trucks and logins before anything else. GorillaDesk charges per route with free office and
            crew users and puts QuickBooks Online and route optimization on its $99 Pro plan, which suits small
            fleets with a busy office. QuoteIQ bundles logins into each plan and adds $25 per extra user, which
            suits solo operators and larger fleets that fit Elite’s 10 users. Then add card fees, which are
            higher on QuoteIQ. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains why we show only prices
            vendors publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/pricing/gorilladesk" className="text-orange-600 hover:text-orange-800">GorillaDesk pricing →</Link>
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
