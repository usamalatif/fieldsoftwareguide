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
 * /compare/markate-vs-quoteiq: targets "markate vs quoteiq". No GSC data for this topic yet.
 *
 * Markate facts come only from /pricing/markate and b26/research_markate.md (pricing page in USD,
 * home page, Terms and Conditions last updated March 2025, two Markate Academy help articles, all
 * checked 2026-11-29), plus the Markate pressure washing page (AI estimator) as cited on
 * /by-industry/pressure-washing, checked 2026-11-21. QuoteIQ facts come only from /pricing/quoteiq
 * and b23/research_quoteiq.md (pricing page, help center pricing article, Terms & Conditions last
 * updated November 6, 2026, Payments Terms v2.2 and home page, all checked 2026-11-28), plus its
 * ClientHub page (checked 2026-11-30, via /guides/contractor-texting-software). Neither site was
 * refetched.
 * Conflicts, all stated on the page: Markate's pricing FAQ says "no contract" while its terms (5.2,
 * 6.4) renew subscriptions automatically; its FAQ says cancel by emailing support or letting payment
 * lapse while its terms (7.5) say cancel under My Accounts at least 1 day before a billing date; its
 * online payments article names Square and PayPal while its terms (14.10) also name Stripe,
 * Authorize.Net and Wisetack. QuoteIQ's pricing page names Stripe or Whop for customer financing
 * while its help center names Affirm, Klarna and Afterpay; QuoteIQ Max includes 20 users for new
 * subscriptions while pre-October 2026 Max subscribers keep 200. QuoteIQ also says "no contracts"
 * while its terms renew automatically. Markate does not say whether the owner login is billed as an
 * employee: cost rows assume the base covers the owner and say what changes if it does not.
 * Markate's pricing page names US dollars; QuoteIQ's prints "$" with no currency code (said once).
 * The QuoteIQ "lowest total" column uses Essentials plus $25 extra users, which is cheaper at every
 * team size than any higher plan plus extras; the second column shows the cheapest way to reach
 * QuickBooks Online and job costing (Pro or higher), so the lowest total is not presented as
 * feature-equal.
 * Not used: QuoteIQ's countdown offer and promo code and its "Most Popular" label; Markate card rates
 * (not published), Square and PayPal rates (not fetched), Markate's Instant Payout fee (no figure);
 * QuoteIQ ACH, dispute and payout figures (not stated); QuoteIQ general offline use (no source beyond
 * chemical tracking); Markate route optimization (not listed); QuoteIQ lifetime plans; ratings;
 * third-party price listings; either vendor's claims about the other. Cost examples are arithmetic on
 * published prices. Nothing tested hands-on.
 */

const PATH = '/compare/markate-vs-quoteiq'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Markate vs QuoteIQ (2026): $5 per Employee vs Feature Tiers'
const DESCRIPTION =
  'Markate is $49.95 a month plus $5 per active employee; QuoteIQ runs $29.99 to $699.99 for 1 to 20 users. Team costs, features by plan, fees and terms.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/markate-vs-quoteiq',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'Markate vs QuoteIQ', href: PATH },
]

const rows: { feature: string; markate: string; qiq: string }[] = [
  { feature: 'What sets the price', markate: 'One base price per account plus $5 per active employee a month; Owner Operator and Team share one feature set', qiq: 'Five plans, each with a set number of logins and its own feature set; $25 a month for each extra login' },
  { feature: 'Plan prices', markate: '$49.95 a month, or $45.95 a month billed yearly as one payment of $551.40 (US dollars)', qiq: 'Essentials $29.99 (1 user), Beginner $99.99 (2), Pro $199.99 (4), Elite $299.99 (10), Max $699.99 (20) a month, billed monthly' },
  { feature: 'Adding people', markate: '$5 per active employee a month; inactive employees not charged; whether the owner login counts is not stated', qiq: '$25 per additional user a month on any paid plan, up to 100 extra users; only people with logins count' },
  { feature: 'Yearly billing', markate: '“Save 8%”: $551.40 a year against $599.40 on monthly billing; add-ons for yearly members billed yearly', qiq: '12 months for the price of 10: $299.99 to $6,999.99 a year; extra users still billed monthly; annual plans prepaid and non-refundable' },
  { feature: 'Free trial', markate: '14 days, full access to all features, no credit card', qiq: '14 days on the plan you pick, card required; converts to paid unless cancelled; changing plan ends the trial' },
  { feature: 'Accounting', markate: 'QuickBooks integration in the base price; the page does not say Online or Desktop', qiq: 'QuickBooks Online from Pro ($199.99 for 4 users); QuickBooks Desktop not listed' },
  { feature: 'Job costing, GPS and routing', markate: 'Job costing and time and location tracking in the base price; route optimization not listed', qiq: 'Job costing from Pro; route optimization and EmployeeHub with GPS tracking on Elite' },
  { feature: 'Booking, portal and phone', markate: 'Paid add-ons at $10 a month each: online booking, branded customer portal, business phone number', qiq: 'Client portal and two-way texting and calling from a business number (ClientHub) from Pro; customer self-booking (InstaSchedule) on Elite' },
  { feature: 'Estimating tools', markate: 'Estimates with options and packages in the base price; pressure washing page describes an AI estimator that prices from photos or details', qiq: 'Estimates on every plan; MapMeasure Pro satellite measuring with AI AutoMeasure from Beginner; customer self-quoting (InstaQuote) on Elite' },
  { feature: 'AI call answering', markate: 'Kate-AI Receptionist, $1 per call, no setup', qiq: 'AI Virtual Call Team on every plan at 125 IQ Credits a minute; 500 to 8,000 credits a month by plan; top-ups from $25 for 2,500' },
  { feature: 'Card fees', markate: 'Not published; payments run through processors (help article: Square and PayPal; terms also name Stripe, Authorize.Net and Wisetack)', qiq: '3.9% + $0.30 per transaction through Whop (new accounts) or Stripe (legacy accounts)' },
  { feature: 'ACH and financing', markate: 'Square ACH 1% with a $1 minimum as of March 2024 (help article); Markate says it charges no processing fees; customer financing in the base price', qiq: 'ACH listed, rate not stated; financing on every plan (pricing page: Stripe or Whop; help center: Affirm, Klarna, Afterpay)' },
  { feature: 'Contract and cancellation', markate: 'FAQ: no contract, cancel by email or let payment lapse. Terms: auto-renews; cancel under My Accounts at least 1 day before a billing date; 30 days’ notice of new prices', qiq: 'Month to month, no contracts or cancellation fees; terms: renews automatically, cancel before the renewal date; Price Lock Guarantee while subscribed without a break' },
  { feature: 'Refunds, data and law', markate: 'No refunds or credits for partly used periods; data kept indefinitely unless you ask for deletion; mediation then arbitration, Arizona law', qiq: 'All fees non-refundable; data read-only for 30 days, then deleted; export on all plans; Georgia law, AAA arbitration with a 30-day opt-out' },
]

const costs: { team: string; markate: string; low: string; qbo: string }[] = [
  { team: '1 user', markate: '$49.95 ($45.95 yearly rate)', low: 'Essentials: $29.99', qbo: 'Pro: $199.99' },
  { team: '3 users', markate: '$49.95 + (2 × $5) = $59.95 ($55.95 yearly rate)', low: 'Essentials + 2 extra: $29.99 + $50 = $79.99', qbo: 'Pro: $199.99' },
  { team: '5 users', markate: '$49.95 + (4 × $5) = $69.95 ($65.95 yearly rate)', low: 'Essentials + 4 extra: $29.99 + $100 = $129.99', qbo: 'Pro + 1 extra: $199.99 + $25 = $224.99' },
  { team: '10 users', markate: '$49.95 + (9 × $5) = $94.95 ($90.95 yearly rate)', low: 'Essentials + 9 extra: $29.99 + $225 = $254.99', qbo: 'Elite: $299.99 (Pro + 6 extra would be $349.99)' },
  { team: '20 users', markate: '$49.95 + (19 × $5) = $144.95 ($140.95 yearly rate)', low: 'Essentials + 19 extra: $29.99 + $475 = $504.99', qbo: 'Elite + 10 extra: $299.99 + $250 = $549.99 (Max is $699.99)' },
]

const faqs = [
  {
    question: 'Is Markate or QuoteIQ cheaper?',
    answer:
      'For one person, QuoteIQ Essentials is $29.99 a month against Markate’s $49.95 ($45.95 billed yearly). From three people up, Markate costs less on published prices: $59.95 a month for 3 users, $69.95 for 5 and $94.95 for 10, against $79.99, $129.99 and $254.99 on QuoteIQ Essentials with $25 extra logins; at two people they are nearly level ($54.95 against $54.99). That assumes Markate’s base covers the owner; add $5 if it does not. These are arithmetic on published prices, not quotes, and the features are not the same in each case.',
  },
  {
    question: 'Why is QuoteIQ Essentials not the same as Markate’s base plan?',
    answer:
      'QuoteIQ gates features by plan. Essentials covers estimates, invoices, scheduling, online payments, financing and the AI Virtual Call Team, but QuickBooks Online, job costing and the client portal start on Pro ($199.99 for 4 users), and route optimization, GPS tracking and customer self-booking on Elite ($299.99 for 10). Markate puts one feature set in its base price, including a QuickBooks integration, job costing and time and location tracking, and sells online booking, a branded customer portal and a business phone number as $10 a month add-ons.',
  },
  {
    question: 'How do Markate and QuoteIQ charge for extra people?',
    answer:
      'Markate adds $5 a month for each active employee and does not charge for inactive ones; its page does not say whether the owner login counts as an employee. QuoteIQ includes 1, 2, 4, 10 or 20 logins by plan and charges $25 a month for each extra login on any plan, up to 100 extra users. On QuoteIQ, only people with logins count.',
  },
  {
    question: 'Which works with QuickBooks?',
    answer:
      'Both list QuickBooks. Markate includes a QuickBooks integration in its base price, but its pricing page does not say whether that means QuickBooks Online or Desktop. QuoteIQ lists QuickBooks Online from Pro ($199.99 for 4 users) and does not list QuickBooks Desktop. Ask Markate which version it syncs with before you sign up.',
  },
  {
    question: 'What do card payments cost on each?',
    answer:
      'QuoteIQ’s Payments Terms list 3.9% + $0.30 per transaction, so a $500 invoice paid by card costs $19.80 in fees. Markate does not publish card rates: payments run through processors such as Square and PayPal at their own rates, and Markate says it charges no processing fees itself. Its March 2024 help article put Square ACH at 1% with a $1 minimum. QuoteIQ gives no ACH rate.',
  },
  {
    question: 'Can I cancel Markate or QuoteIQ at any time?',
    answer:
      'Both say there is no contract, but both renew automatically under their terms. Markate’s terms say to cancel under My Accounts at least 1 day before a billing date (its FAQ says to email support or let payment lapse), with no refunds for partly used periods. QuoteIQ’s terms say to cancel before your renewal date, all fees are non-refundable, and your data is deleted 30 days after cancellation. Export your data before you cancel either one.',
  },
  {
    question: 'Which suits pressure washing and window cleaning?',
    answer:
      'Both list pressure washing and window cleaning among the trades they serve. QuoteIQ adds satellite measuring (MapMeasure Pro) from its Beginner plan, and documents chemical tracking on Pro. Markate’s pressure washing page describes an AI estimator that prices a job from photos or details, and Markate also lists cleaning, handyman, painting, snow plowing and tree services. See our pressure washing and window cleaning guides for more tools.',
  },
]

const sources = [
  { name: 'Markate pricing (base price, per-employee fee, yearly billing, add-ons, FAQ)', url: 'https://www.markate.com/pricing', checked: '2026-11-29' },
  { name: 'Markate home (trades served, 14-day trial)', url: 'https://www.markate.com/', checked: '2026-11-29' },
  { name: 'Markate pressure washing software (AI estimator)', url: 'https://www.markate.com/industries/pressure_wash', checked: '2026-11-21' },
  { name: 'Markate Terms and Conditions (updated March 2025)', url: 'https://www.markate.com/terms-and-conditions', checked: '2026-11-29' },
  { name: 'Markate Academy: how to set up online payments', url: 'https://markate.freshdesk.com/support/solutions/articles/14000146546-how-to-set-up-online-payments', checked: '2026-11-29' },
  { name: 'Markate Academy: how to accept ACH payments via Square', url: 'https://markate.freshdesk.com/support/solutions/articles/14000149804-how-to-accept-ach-payments-via-square-', checked: '2026-11-29' },
  { name: 'QuoteIQ pricing (plans, users, extra users, features by plan, yearly toggle, trial, FAQ)', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
  { name: 'QuoteIQ help: QuoteIQ Pricing Plans 2026 (yearly prices, IQ Credits, legacy Max users, financing)', url: 'https://intercom.help/quoteiq/en/articles/16152075-quoteiq-pricing-plans-2026', checked: '2026-11-28' },
  { name: 'QuoteIQ Terms & Conditions (last updated November 6, 2026)', url: 'https://myquoteiq.com/terms-conditions/', checked: '2026-11-28' },
  { name: 'QuoteIQ Payments Terms of Service (version 2.2)', url: 'https://myquoteiq.com/quoteiq-payments-terms-of-service/', checked: '2026-11-28' },
  { name: 'QuoteIQ ClientHub (business number, two-way texting, plans)', url: 'https://myquoteiq.com/features/clienthub/', checked: '2026-11-30' },
  { name: 'QuoteIQ home (trades served)', url: 'https://myquoteiq.com/', checked: '2026-11-28' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function MarkateVsQuoteIQPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/markate-vs-quoteiq"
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
            Markate vs QuoteIQ: <span className="text-orange-400">one feature set or five tiers</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            What a small team pays on each, which features that price buys, plus payment fees and terms, from
            each vendor’s own pages, checked November 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="November 2026">
          <p>
            <strong>Markate</strong> charges one base price, $49.95 a month or $45.95 billed yearly, plus $5 a
            month per active employee, and gives every account the same feature set, with online booking, a
            customer portal and a phone number sold as $10 add-ons. <strong>QuoteIQ</strong> sells five plans
            from $29.99 to $699.99 a month with 1 to 20 logins, adds $25 for each extra login, and unlocks
            QuickBooks Online and job costing on Pro and route optimization on Elite. QuoteIQ is cheaper for a
            solo operator; from three people up, Markate costs less on published prices and already includes a
            QuickBooks integration and job costing. QuoteIQ publishes its card fee (3.9% + $0.30); Markate does
            not. Both renew automatically despite saying there is no contract.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Markate vs QuoteIQ at a glance</h2>
          <p className={SUB}>
            Documented capabilities and published prices only, not a hands-on test or a score. Markate’s pricing
            page states US dollars; QuoteIQ’s pricing page shows a “$” sign but no currency code. Sources and
            check dates are at the end of this page.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">Markate</th>
                  <th scope="col" className="p-3.5">QuoteIQ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.markate}</td>
                    <td className="p-3.5">{r.qiq}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="pricing">Pricing: a flat base vs feature tiers</h2>
          <p>
            Markate has one base price: $49.95 a month on monthly billing, or $45.95 a month billed yearly as one
            payment of $551.40, which its page says saves 8%. That base is the Owner Operator plan. The Team plan
            adds $5 a month for each active employee, and inactive employees are not charged. Both plans list the
            same features, so a bigger team pays more only for people, not for features. The page does not say
            how many users the base covers, so confirm whether the owner login is billed as an employee. Growth
            features such as online booking, a branded customer portal, a business phone number, review requests
            and Zapier are add-ons at $10 a month each, with API access at $50. See{' '}
            <Link href="/pricing/markate" className={A}>Markate pricing</Link>.
          </p>
          <p>
            QuoteIQ ties both logins and features to the plan. Essentials is $29.99 a month for 1 user, Beginner
            $99.99 for 2, Pro $199.99 for 4, Elite $299.99 for 10 and Max $699.99 for 20, billed monthly, and each
            plan includes everything in the one before it. Extra logins cost $25 a month each on any paid plan, up
            to 100 extra users. QuoteIQ’s help center says these prices apply to new subscriptions from October
            2026, and that Max subscribers from before then keep 200 users while new Max subscriptions include 20.
            See <Link href="/pricing/quoteiq" className={A}>QuoteIQ pricing</Link>.
          </p>

          <h2 id="cost-by-team-size">Monthly cost by team size</h2>
          <p>
            Arithmetic on published prices only, on monthly billing, before add-ons, IQ Credit top-ups or payment
            fees, and not a quote. Markate assumes the base price covers the owner and each other person is a $5
            active employee; if the owner is billed too, add $5 to every Markate figure. Because QuoteIQ charges
            $25 for an extra login on any plan, Essentials plus extra logins is the lowest QuoteIQ total at every
            team size. That combination has the fewest features, so the last column shows the cheapest QuoteIQ
            setup with QuickBooks Online and job costing, which Markate’s base price lists.
          </p>
        </div>

        <div className="mt-4 overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
          <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th scope="col" className="p-3.5">Team</th>
                <th scope="col" className="p-3.5">Markate</th>
                <th scope="col" className="p-3.5">QuoteIQ, lowest total</th>
                <th scope="col" className="p-3.5">QuoteIQ with QuickBooks Online and job costing</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
              {costs.map((c) => (
                <tr key={c.team} className="align-top">
                  <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{c.team}</th>
                  <td className="p-3.5">{c.markate}</td>
                  <td className="p-3.5">{c.low}</td>
                  <td className="p-3.5">{c.qbo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="prose-body mt-6">
          <p>
            What each column buys is not the same. QuoteIQ Essentials covers estimates, invoices, a price book,
            scheduling, online payments, financing and the AI Virtual Call Team, but not QuickBooks Online, job
            costing, a client portal or texting automation (Pro), and not route optimization, GPS tracking or
            customer self-booking (Elite). Markate’s figures include a QuickBooks integration, job costing, time
            and location tracking, team chat and offline app use, but not online booking, a customer portal or a
            business phone number, which are $10 a month each. Markate’s pricing page does not list route
            optimization.
          </p>
          <p>
            Two worked examples, arithmetic only. A three-person crew that wants customers to book online and a
            customer portal pays Markate $59.95 + $10 + $10 = $79.95 a month on monthly billing ($75.95 at the
            yearly rate); on QuoteIQ, customer self-booking (InstaSchedule) starts on Elite at $299.99. A
            three-person crew that quotes from satellite measurements is on QuoteIQ Beginner plus one extra login,
            $99.99 + $25 = $124.99 a month; Markate’s pricing page lists no satellite measuring.
          </p>

          <h2 id="yearly">Yearly billing over 12 months</h2>
          <p>
            Markate’s yearly rate is $45.95 a month, or $551.40 a year, against $599.40 for twelve monthly
            payments. QuoteIQ’s yearly prices are 12 months for the price of 10, from $299.99 for Essentials to
            $6,999.99 for Max, but extra logins are still billed monthly. For a five-person team over 12 months:
            Markate is $551.40 + (4 × $5 × 12) = $791.40 at the yearly rate, or $839.40 on monthly billing.
            QuoteIQ Essentials yearly plus four extra logins is $299.99 + (4 × $25 × 12) = $1,499.99, and Pro
            yearly plus one extra login is $1,999.99 + $300 = $2,299.99. Both vendors make prepaid periods
            non-refundable, so test on monthly billing first.
          </p>

          <h2 id="features">Accounting, routing and field tools</h2>
          <p>
            Markate lists a QuickBooks integration in its base price but does not say whether it means QuickBooks
            Online or Desktop. QuoteIQ lists QuickBooks Online from Pro and does not list Desktop. If Desktop
            matters, ask Markate directly, and see our{' '}
            <Link href="/quickbooks" className={A}>QuickBooks guide</Link> for tools that state it.
          </p>
          <p>
            For the field, Markate’s base price lists scheduling and dispatch with a drag and drop calendar,
            recurring work orders and invoices, job checklists and photos, expenses and mileage, time and location
            tracking, team chat and offline app use, without detail on what works offline. QuoteIQ adds QuoteIQ Cam
            photos, inspection forms and expense tracking on Beginner, then route optimization, inventory, up to 5
            pipelines and EmployeeHub with GPS tracking on Elite. Our sources do not document general offline use
            for QuoteIQ.
          </p>

          <h2 id="phones-ai">Texting, phones and AI answering</h2>
          <p>
            Markate sells its phone and messaging tools separately: a business phone number, bringing your own
            number and call forwarding are $10 a month each, automated SMS drips are 10¢ per text, and SMS blasts
            are $10 setup plus 5¢ per segment. QuoteIQ includes ClientHub, two-way texting and calling from one
            business number, with email and text automation from Pro, and mass text and email campaigns on Elite.
            See our <Link href="/guides/contractor-texting-software" className={A}>contractor texting guide</Link>.
          </p>
          <p>
            For AI call answering, Markate’s Kate-AI Receptionist costs $1 per call with no setup. QuoteIQ’s AI
            Virtual Call Team is on every plan but runs on IQ Credits at 125 credits a minute. Plans include 500
            to 8,000 credits a month, which reset each billing cycle and are shared by all AI features. Used only for
            calls, Essentials’ 500 credits cover 4 minutes, and the smallest top-up is $25 for 2,500 credits, or 20
            more minutes. Our{' '}
            <Link href="/guides/ai-answering-service-for-contractors" className={A}>AI answering guide</Link>{' '}
            compares per-call and per-minute pricing across vendors.
          </p>

          <h2 id="payments">Card, ACH and financing</h2>
          <p>
            QuoteIQ’s Payments Terms (version 2.2) list 3.9% + $0.30 per transaction, deducted before payout,
            through Whop for new accounts or Stripe for legacy accounts. On a $500 invoice paid by card that is
            $19.80. ACH is listed as a method with no rate, and dispute charges and payout timing are not stated.
            QuoteIQ lists customer financing on every plan, but its pricing page names Stripe or Whop buy now, pay
            later methods while its help center names Affirm, Klarna and Afterpay.
          </p>
          <p>
            Markate does not publish card rates and says it charges no processing fees itself; your processor’s
            rates apply. Its online payments article says it integrates with Square and PayPal, while its terms
            also name Stripe, Authorize.Net and Wisetack. Its ACH article, dated March 2024, put Square ACH at 1%
            with a $1 minimum per transaction, so a $500 bank payment would have cost $5 at that rate. Check your
            processor’s current fees before comparing.
          </p>

          <h2 id="contracts">Trials, contracts and your data</h2>
          <p>
            Markate offers a 14-day trial with full access and no credit card. Its pricing FAQ says there is no
            contract and that you can cancel by emailing support or letting payment lapse. Its Terms and
            Conditions (Markate Holdings, Inc., updated March 2025) say subscriptions renew automatically, that
            you must cancel under My Accounts at least 1 day before a billing date, that plan changes must be
            requested 15 days before the next billing date, and that there are no refunds or credits for partly
            used periods. New prices need at least 30 days’ notice. Data is kept indefinitely after cancellation
            unless you ask for deletion, and disputes go to mediation, then binding arbitration, under Arizona law.
          </p>
          <p>
            QuoteIQ’s 14-day trial needs a card and converts to a paid plan unless you cancel; changing plan
            during the trial ends it. QuoteIQ says all plans are month to month with no contracts or cancellation
            fees, while its Terms (last updated November 6, 2026) say the subscription renews automatically and
            you must cancel before the renewal date. All fees are non-refundable, a Price Lock Guarantee keeps
            your rate while your subscription runs without a break, and your data stays read-only for 30 days
            after cancellation before it is deleted. Disputes go to individual arbitration under Georgia law, with
            a 30-day opt-out. Our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            compares these clauses across vendors.
          </p>

          <h2 id="trades">Trade focus</h2>
          <p>
            Both serve home service trades and overlap on pressure washing, window cleaning and landscaping.
            QuoteIQ also lists lawn care, irrigation, pest control, HVAC and roofing, and its features lean toward
            exterior work: satellite measuring on Beginner and chemical tracking, as QuoteIQ documents it, on Pro.
            Markate also lists carpet and tile cleaning, maid and janitorial, handyman, painting, holiday lighting, snow plowing, tree
            services and appliance repair, and its pressure washing page describes an AI estimator that prices a
            job from photos or details. See our{' '}
            <Link href="/by-industry/pressure-washing" className={A}>pressure washing</Link>,{' '}
            <Link href="/by-industry/window-cleaning" className={A}>window cleaning</Link> and{' '}
            <Link href="/by-industry/landscaping" className={A}>landscaping</Link> software guides.
          </p>

          <h2 id="which-to-choose">Which should you choose?</h2>
          <ul>
            <li><strong>Solo on the lowest price:</strong> QuoteIQ Essentials at $29.99 a month, if you do not need QuickBooks sync.</li>
            <li><strong>Three to 20 people on a budget:</strong> Markate, at $5 per extra active employee, with QuickBooks and job costing already in the base.</li>
            <li><strong>Online booking and a customer portal on a small team:</strong> Markate, with two $10 add-ons; QuoteIQ’s self-booking starts on Elite.</li>
            <li><strong>Satellite measuring or route optimization:</strong> QuoteIQ, on Beginner and Elite; Markate’s pricing page lists neither.</li>
            <li><strong>A published card rate:</strong> QuoteIQ, at 3.9% + $0.30; with Markate, your processor’s rates apply.</li>
            <li><strong>Trial without a card:</strong> Markate.</li>
            <li><strong>Data kept after you leave:</strong> Markate keeps it until you ask for deletion; QuoteIQ deletes it after 30 days.</li>
          </ul>
          <p>
            Looking wider? See <Link href="/compare/markate-alternatives" className={A}>Markate alternatives</Link>,{' '}
            <Link href="/compare/quoteiq-alternatives" className={A}>QuoteIQ alternatives</Link>,{' '}
            <Link href="/compare/jobber-vs-markate" className={A}>Jobber vs Markate</Link>,{' '}
            <Link href="/compare/housecall-pro-vs-markate" className={A}>Housecall Pro vs Markate</Link>,{' '}
            <Link href="/compare/jobber-vs-quoteiq" className={A}>Jobber vs QuoteIQ</Link>,{' '}
            <Link href="/compare/kickserv-vs-quoteiq" className={A}>Kickserv vs QuoteIQ</Link> and{' '}
            <Link href="/compare/service-autopilot-vs-quoteiq" className={A}>Service Autopilot vs QuoteIQ</Link>.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: Markate vs QuoteIQ">
            Markate charges for people and sells extras as small add-ons, so a growing team keeps one feature set
            for $5 more per active employee. QuoteIQ charges for features as much as for people: it is the cheaper
            start for one person, but QuickBooks Online, job costing, self-booking and routing sit on Pro and
            Elite. Price the plan that has the features you need, not the lowest row. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains why we show only prices
            vendors publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/pricing/markate" className="text-orange-600 hover:text-orange-800">Markate pricing →</Link>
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
