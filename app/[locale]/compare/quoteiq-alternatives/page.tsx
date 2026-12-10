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
 * /compare/quoteiq-alternatives: targets "quoteiq alternatives" and "quoteiq competitors". No GSC
 * data for this topic yet. Pricing detail stays on /pricing/quoteiq.
 *
 * QuoteIQ facts come only from /pricing/quoteiq (pricing page, help center, Terms last updated
 * November 6, 2026, Payments Terms v2.2 and home page, all checked 2026-11-28). Alternatives come
 * only from their /pricing pages: /pricing/jobber (2026-11-03), /pricing/housecall-pro
 * (2026-10-24), /pricing/kickserv (2026-11-24), /pricing/servicem8 (2026-11-24), /pricing/tradify
 * (2026-11-25) and /pricing/gorilladesk (2026-11-25). Trial and QuickBooks details for GorillaDesk
 * also match /compare/gorilladesk-alternatives (2026-11-25). No new fetches.
 * Conflicts, all stated on the page: QuoteIQ financing providers (Stripe or Whop on the pricing
 * page, Affirm, Klarna and Afterpay in the help center) and Max users (20 for new subscriptions,
 * 200 kept by pre-October 2026 subscribers); ServiceM8 card fee (3.10% + 30c on its payments page,
 * 3.05% + 30c in its help center) and cancellation (any time in its help center, 30 days' notice in
 * its terms); Tradify terms mention yearly charges while its pricing page shows no annual option;
 * Kickserv does not label whether its shown prices are monthly or annual.
 * Not used: QuoteIQ's countdown offer and promo code, any vendor's claims about another, ratings,
 * third-party prices, Housecall Pro extra-user prices below MAX (not published), Jobber card-reader
 * rates (not published), and feature claims beyond the pricing pages. Cost examples are arithmetic
 * on published prices. Nothing tested hands-on.
 */

const PATH = '/compare/quoteiq-alternatives'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'QuoteIQ Alternatives (2026): 6 Tools vs User-Bundled Plans'
const DESCRIPTION =
  'Six QuoteIQ alternatives compared on published price, how each counts users, jobs or routes, contract and cancellation terms, card fees and QuickBooks.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/quoteiq-alternatives',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'QuoteIQ alternatives', href: PATH },
]

type Tool = {
  name: string
  price: string
  model: string
  terms: string
  cards: string
  quickbooks: string
  trial: string
}

const tools: Tool[] = [
  {
    name: 'QuoteIQ (for reference)',
    price: 'Essentials $29.99 (1 user), Beginner $99.99 (2), Pro $199.99 (4), Elite $299.99 (10), Max $699.99 (20), billed monthly',
    model: 'Users bundled into each plan; $25 per extra user; AI features metered by IQ Credits',
    terms: 'Month to month, no cancellation fee; auto-renews; fees and annual prepaid non-refundable; data read-only for 30 days, then deleted',
    cards: '3.9% + $0.30 per transaction (Whop or Stripe)',
    quickbooks: 'QuickBooks Online from Pro',
    trial: '14 days, card required',
  },
  {
    name: 'Jobber',
    price: 'Core $29 (1 user) billed annually, $49 no commitment; Connect $99 (1 user), $149 (5 users) billed annually',
    model: 'By plan and user band (1, 5, 10, 15 users); extra users $29',
    terms: 'Three billing options; 1-year commitment billed to term end; annual prepaid non-refundable; all auto-renew',
    cards: '2.9% + 30¢ online; 2.7% + 30¢ Tap to Pay; ACH 1%',
    quickbooks: 'QuickBooks Online and Xero from Connect; no Desktop listed',
    trial: '14 days of Grow, no card',
  },
  {
    name: 'Housecall Pro',
    price: 'Basic $59 (1 user), Essentials $149 (up to 5), MAX $299 (up to 8) billed annually; $79, $189, $329 month to month',
    model: 'By plan and user limit; $35 per extra user on MAX only',
    terms: 'No long-term contract required (pricing FAQ)',
    cards: '2.59% in person; 2.99% online invoice; 3.49% keyed in; ACH 1%',
    quickbooks: 'QuickBooks Online from Essentials; plan data also lists Desktop on Essentials',
    trial: '14 days of MAX',
  },
  {
    name: 'Kickserv',
    price: 'Start $60 (5 users), Run $119 (10 users), Scale $199 (20 users); billing option not labeled',
    model: 'By plan with a user cap; 20% saving on annual',
    terms: 'Written notice, effective at end of term; fees non-refundable; cancelling deletes records; Colorado law',
    cards: '2.9% Tap to Pay; 3.9% card not present; ACH 1% + $0.30',
    quickbooks: 'QuickBooks Online from Start; Desktop $50 a month extra',
    trial: '30 days',
  },
  {
    name: 'ServiceM8',
    price: 'Free $0 (30 jobs); Starter $29 (50 jobs); Growing $79 (150); Premium $149 (500); Premium Plus $349 (1,500+)',
    model: 'By jobs a month; unlimited users on paid plans',
    terms: 'Help center: cancel any time; terms: 30 days’ notice before end of payment period; Australian law',
    cards: '3.10% + 30¢ (payments page) or 3.05% + 30¢ (help center)',
    quickbooks: 'QuickBooks Online, Xero and MYOB; no Desktop mentioned',
    trial: '14 days; free plan',
  },
  {
    name: 'Tradify',
    price: 'Lite $47, Pro $51, Plus $61 per user; Custom on request',
    model: 'Per user per month',
    terms: 'Cancel any time; monthly or yearly charges not refunded; Tradify Limited (New Zealand)',
    cards: 'Stripe 3.1% + $0.30',
    quickbooks: 'Xero and QuickBooks Online sync from Lite',
    trial: '14 days, no card',
  },
  {
    name: 'GorillaDesk',
    price: 'Basic $49, Pro $99, Growth $149 for the first route',
    model: 'Per route (one technician’s schedule); office and crew users free',
    terms: 'No setup fees or contracts; monthly plans cancel any time; payments not refunded',
    cards: 'Via Stripe (2.9% + 30¢) or Square (2.9% + 30¢ online)',
    quickbooks: 'QuickBooks Online on Pro',
    trial: '14 days, no card',
  },
]

const cols: { key: keyof Omit<Tool, 'name'>; label: string }[] = [
  { key: 'price', label: 'Published price (per month)' },
  { key: 'model', label: 'How it charges' },
  { key: 'terms', label: 'Contract and cancellation' },
  { key: 'cards', label: 'Card fees' },
  { key: 'quickbooks', label: 'QuickBooks' },
  { key: 'trial', label: 'Trial' },
]

const costs: { team: string; quoteiq: string; jobber: string; hcp: string; kickserv: string; tradify: string }[] = [
  {
    team: '1 user',
    quoteiq: 'Essentials: $29.99',
    jobber: 'Core: $49',
    hcp: 'Basic: $79',
    kickserv: 'Start (5 users): $60',
    tradify: 'Lite: $47',
  },
  {
    team: '4 users',
    quoteiq: 'Beginner + 2 extra users: $149.99; Pro: $199.99',
    jobber: 'Connect, 5-user band: $199',
    hcp: 'Essentials (up to 5): $189',
    kickserv: 'Start (5 users): $60',
    tradify: 'Lite: $188; Pro: $204',
  },
  {
    team: '10 users',
    quoteiq: 'Elite: $299.99',
    jobber: 'Connect, 10-user band: $299',
    hcp: 'MAX + 2 extra users: $399',
    kickserv: 'Run (10 users): $119',
    tradify: 'Lite: $470; Pro: $510',
  },
]

const faqs = [
  {
    question: 'What is the best QuoteIQ alternative?',
    answer:
      'It depends on how your team is shaped. Kickserv bundles the most users into each plan (5, 10 or 20). Jobber and Housecall Pro sell user bands with published prices and lower online card fees. ServiceM8 charges by jobs with unlimited users, Tradify charges per user, and GorillaDesk charges per route with free office users. Count your logins, jobs and trucks first.',
  },
  {
    question: 'Is there a cheaper alternative to QuoteIQ?',
    answer:
      'For larger teams on monthly billing, often yes. On published prices, 10 users cost $299.99 on QuoteIQ Elite, $299 on Jobber’s 10-user Connect band with no commitment and $119 on Kickserv Run. For one user, QuoteIQ Essentials at $29.99 is below Jobber Core ($49 with no commitment) and Tradify Lite ($47), and ServiceM8 has a free plan for 30 jobs a month.',
  },
  {
    question: 'Which QuoteIQ alternatives have no contract?',
    answer:
      'Housecall Pro says it does not require a long-term contract, GorillaDesk says it has no contracts, and Tradify says you can cancel at any time. Jobber’s no-commitment option can be cancelled at the end of a billing period, but its 1-year commitment bills to the end of the term. Kickserv needs written notice, and ServiceM8’s terms ask for 30 days’ notice.',
  },
  {
    question: 'Which alternatives charge lower card fees than QuoteIQ?',
    answer:
      'QuoteIQ lists 3.9% plus $0.30 per transaction. Jobber lists 2.9% plus 30¢ for online cards, Housecall Pro 2.99% for cards entered on an online invoice and 2.59% in person, Tradify 3.1% plus $0.30 through Stripe, and GorillaDesk connects Stripe or Square at 2.9% plus 30¢ online. Kickserv lists 3.9% for card-not-present payments.',
  },
  {
    question: 'Do any alternatives include users the way QuoteIQ does?',
    answer:
      'Yes. Kickserv plans include 5, 10 or 20 users, Housecall Pro includes 1, up to 5 or up to 8, and Jobber sells 1, 5, 10 and 15 user bands. ServiceM8 paid plans have unlimited users and GorillaDesk office users are free. Tradify is the only one here that prices every user separately.',
  },
  {
    question: 'Which alternatives work with QuickBooks?',
    answer:
      'All six list QuickBooks sync, and Tradify names QuickBooks Online on every plan. Kickserv includes it from Start and adds QuickBooks Desktop for $50 a month, and Housecall Pro’s plan data lists Desktop on Essentials. Jobber starts QuickBooks Online on Connect and GorillaDesk on Pro. QuoteIQ starts QuickBooks Online on Pro ($199.99).',
  },
]

const sources = [
  { name: 'QuoteIQ pricing (plans, users, add-ons, trial, FAQ)', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
  { name: 'QuoteIQ help: QuoteIQ Pricing Plans 2026', url: 'https://intercom.help/quoteiq/en/articles/16152075-quoteiq-pricing-plans-2026', checked: '2026-11-28' },
  { name: 'QuoteIQ Terms & Conditions (last updated November 6, 2026)', url: 'https://myquoteiq.com/terms-conditions/', checked: '2026-11-28' },
  { name: 'QuoteIQ Payments Terms of Service (version 2.2)', url: 'https://myquoteiq.com/quoteiq-payments-terms-of-service/', checked: '2026-11-28' },
  { name: 'QuoteIQ home (trades served)', url: 'https://myquoteiq.com/', checked: '2026-11-28' },
  { name: 'Jobber pricing (plans, bands, billing options, payment fees, FAQ)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-03' },
  { name: 'Jobber help: Manage Team (extra seats)', url: 'https://help.getjobber.com/en/articles/manage-teamhow-to-add-manage-and-deactivate-team-members/', checked: '2026-11-03' },
  { name: 'Housecall Pro pricing (plans, users, FAQ)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-10-24' },
  { name: 'Housecall Pro help: payment processing options', url: 'https://help.housecallpro.com/en/articles/2046930-housecall-pro-payment-processing-options', checked: '2026-10-24' },
  { name: 'Kickserv pricing (plans, users, annual saving, trial)', url: 'https://www.kickserv.com/pricing', checked: '2026-11-24' },
  { name: 'Kickserv payments integration (Tap to Pay, card not present)', url: 'https://www.kickserv.com/integrations/payments', checked: '2026-11-24' },
  { name: 'Kickserv help: ACH payments (1% + $0.30)', url: 'https://help.kickserv.com/article/94-ach-payments', checked: '2026-11-24' },
  { name: 'Kickserv help: connect to QuickBooks Desktop', url: 'https://help.kickserv.com/article/8-connect-to-quickbooks-desktop', checked: '2026-11-24' },
  { name: 'Kickserv help: how to cancel (free plan, data deletion)', url: 'https://help.kickserv.com/article/61-how-do-i-cancel-my-account', checked: '2026-11-24' },
  { name: 'Kickserv Terms of Service (last modified August 21, 2024)', url: 'https://www.kickserv.com/terms', checked: '2026-11-24' },
  { name: 'ServiceM8 pricing (US plans and job limits)', url: 'https://www.servicem8.com/us/pricing', checked: '2026-11-24' },
  { name: 'ServiceM8 home (audience, 14-day trial)', url: 'https://www.servicem8.com/us', checked: '2026-11-24' },
  { name: 'ServiceM8 help: what does ServiceM8 cost', url: 'https://support.servicem8.com/help-center/tips-trick-more/more/what-does-servicem8-cost', checked: '2026-11-24' },
  { name: 'ServiceM8 Pay (US rates)', url: 'https://www.servicem8.com/us/servicem8-pay', checked: '2026-11-24' },
  { name: 'ServiceM8 help: card processing fees and payout speed', url: 'https://support.servicem8.com/help-center/servicem8-add-ons/servicem8-pay/servicem8-pay-card-processing-fees-payout-speed', checked: '2026-11-24' },
  { name: 'ServiceM8 help: connect to QuickBooks Online', url: 'https://support.servicem8.com/help-center/servicem8-add-ons/quickbooks/how-do-i-connect-servicem8-to-quickbooks-online', checked: '2026-11-24' },
  { name: 'ServiceM8 Terms of Service', url: 'https://www.servicem8.com/us/terms-of-service', checked: '2026-11-24' },
  { name: 'Tradify pricing (plans, per-user prices, QuickBooks Online sync, trial)', url: 'https://www.tradifyhq.com/pricing', checked: '2026-12-02' },
  { name: 'Tradify home (14-day trial, no credit card)', url: 'https://www.tradifyhq.com/', checked: '2026-11-25' },
  { name: 'Tradify payments with Stripe (card fees)', url: 'https://www.tradifyhq.com/credit-card-payments-with-stripe', checked: '2026-11-25' },
  { name: 'Tradify Product-Specific Terms of Service', url: 'https://www.tradifyhq.com/terms', checked: '2026-11-25' },
  { name: 'GorillaDesk pricing (US plans, routes, users, trial, FAQ)', url: 'https://gorilladesk.com/pricing/', checked: '2026-12-02' },
  { name: 'GorillaDesk help: Pro plan features and benefits', url: 'https://intercom.help/gorilladesk/en/collections/1383598-pro-plan-features-benefits-v3', checked: '2026-11-25' },
  { name: 'GorillaDesk help: Stripe vs Square', url: 'https://intercom.help/gorilladesk/en/articles/5342695-stripe-vs-square', checked: '2026-11-25' },
  { name: 'GorillaDesk Terms', url: 'https://gorilladesk.com/terms/', checked: '2026-11-25' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'
const TH = 'px-4 py-[14px] text-[12px] font-bold uppercase tracking-[0.06em] text-slate-300 first:pl-[22px]'
const TD = 'px-4 py-[14px] text-[13.5px] text-slate-600 dark:text-slate-300'
const TD1 = 'py-[14px] pl-[22px] pr-4 text-[14px] font-semibold text-slate-900 dark:text-white'

export default function QuoteIQAlternativesPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/quoteiq-alternatives"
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
            QuoteIQ alternatives: <span className="text-orange-400">six tools compared on billing, terms and card fees</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            How six field service tools for small home service businesses compare with QuoteIQ&rsquo;s
            user-inclusive plans on price, contract terms, card fees and QuickBooks, from each vendor&rsquo;s own
            pages, checked October and November 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="November 2026">
          <p>
            QuoteIQ bundles 1 to 20 users into five plans from $29.99 to $699.99 a month, charges $25 for each
            extra user and takes 3.9% plus $0.30 on card payments, with no contract. <strong>Kickserv</strong>{' '}
            bundles more users per plan (5 for $60, 10 for $119). <strong>Jobber</strong> and{' '}
            <strong>Housecall Pro</strong> sell user bands with lower online card fees, but their lowest prices
            need annual billing. <strong>ServiceM8</strong> charges by jobs with unlimited users,{' '}
            <strong>Tradify</strong> charges $47 to $61 per user, and <strong>GorillaDesk</strong> charges per
            route with free office users.
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="when">When to look beyond QuoteIQ</h2>
          <ul>
            <li><strong>A team that sits between plan sizes</strong>: QuoteIQ jumps from 4 users on Pro to 10 on Elite, so a 6 to 9 person team pays $25 for each extra login or moves up a plan.</li>
            <li><strong>High card volume</strong>: QuoteIQ&rsquo;s 3.9% plus $0.30 is the highest online card rate published by the tools here; Kickserv&rsquo;s card-not-present rate is also 3.9%, without a fixed fee listed.</li>
            <li><strong>QuickBooks on a small plan</strong>: QuickBooks Online starts on QuoteIQ Pro at $199.99; Kickserv, Tradify and ServiceM8 include it on their entry plans.</li>
            <li><strong>Heavy AI use</strong>: QuoteIQ meters AI features with IQ Credits that do not roll over, so check how many your calls and measurements would use.</li>
          </ul>
          <p>
            If none of these applies, QuoteIQ&rsquo;s month-to-month plans with users included, satellite
            measuring from Beginner and route optimization on Elite may already fit; see{' '}
            <Link href="/pricing/quoteiq" className={A}>QuoteIQ pricing</Link>.
          </p>
        </div>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>QuoteIQ alternatives compared</h2>
          <p className={SUB}>
            Published prices and documented terms only, not a hands-on test. Prices are per month as printed in
            $ on each vendor&rsquo;s US or default pricing page; Tradify&rsquo;s page lists USD.
            Sources and check dates are at the end of this page.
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
                {tools.map((t, i) => (
                  <tr key={t.name} className={i === 0 ? 'bg-slate-50 align-top dark:bg-slate-900/60' : 'align-top'}>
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
          <p className="mt-3 text-[13px] text-slate-500 dark:text-slate-400">
            ServiceM8&rsquo;s payments page lists 3.10% plus 30¢ and its help center 3.05% plus 30¢ (current as of
            September 2024); its help center says you can cancel at any time while its terms ask for 30 days&rsquo;
            notice. Both are shown. Kickserv does not say whether its listed prices are the monthly or the annual
            rate.
          </p>
        </section>

        <section className="mt-12" id="costs">
          <h2 className={H2}>What three team sizes would pay on monthly billing</h2>
          <p className={SUB}>
            Arithmetic on published prices with no annual commitment (QuoteIQ billed monthly, Jobber no
            commitment, Housecall Pro month to month), before add-ons, texts and card fees. Not a quote.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="tnum w-full min-w-[820px] border-collapse text-left">
              <thead>
                <tr className="bg-slate-900">
                  {['Team', 'QuoteIQ', 'Jobber', 'Housecall Pro', 'Kickserv', 'Tradify'].map((h) => (
                    <th key={h} className={TH}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {costs.map((r) => (
                  <tr key={r.team} className="border-t border-slate-100 align-top dark:border-slate-800">
                    <td className={TD1}>{r.team}</td>
                    <td className={TD}>{r.quoteiq}</td>
                    <td className={TD}>{r.jobber}</td>
                    <td className={TD}>{r.hcp}</td>
                    <td className={TD}>{r.kickserv}</td>
                    <td className={TD}>{r.tradify}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[13px] text-slate-500 dark:text-slate-400">
            Billed annually, Jobber is $29 (Core), $149 (5 users) and $229 (10 users), and Housecall Pro is $59,
            $149 and $299 plus $35 per user over eight (Housecall Pro lists that extra-user price for MAX without
            naming a billing term). QuoteIQ yearly billing is 12 months for the price of 10, prepaid and
            non-refundable. Kickserv&rsquo;s figures are as listed, with the billing option unlabeled. Plans
            differ in features: QuickBooks Online is on QuoteIQ Pro, Jobber Connect and Housecall Pro Essentials,
            not on the cheaper rows. ServiceM8 depends on your job count, from $29 for 50 jobs to $149 for 500,
            and GorillaDesk on your routes, from $49 for one.
          </p>
        </section>

        <div className="prose-body mt-12">
          <h2 id="alternatives">The alternatives</h2>

          <h3>Jobber</h3>
          <p>
            <strong>What differs:</strong> Jobber sells 1, 5, 10 and 15 user bands rather than a fixed number of
            users per feature tier, so a 10-person team can stay on Connect ($229 billed annually, $299 with no
            commitment). Online card payments cost 2.9% plus 30¢ and bank payments 1%. QuickBooks Online and Xero
            start on Connect. <strong>Watch for:</strong> its lowest prices are annual prepaid and non-refundable,
            and the 1-year commitment option bills monthly to the end of the term. See{' '}
            <Link href="/pricing/jobber" className={A}>Jobber pricing</Link> and{' '}
            <Link href="/compare/jobber-vs-quoteiq" className={A}>Jobber vs QuoteIQ</Link>.
          </p>

          <h3>Housecall Pro</h3>
          <p>
            <strong>What differs:</strong> three plans by user limit (1, up to 5 and up to 8 users) with no
            long-term contract required, and card fees from 2.59% in person and 2.99% on an online invoice, with
            ACH at 1%. QuickBooks Online starts on Essentials, and its plan data lists Desktop there too.{' '}
            <strong>Watch for:</strong> an extra-user price ($35) is published only for MAX, and route
            optimization and Recurring Service Plans are on MAX. See{' '}
            <Link href="/pricing/housecall-pro" className={A}>Housecall Pro pricing</Link> and{' '}
            <Link href="/compare/housecall-pro-vs-quoteiq" className={A}>Housecall Pro vs QuoteIQ</Link>.
          </p>

          <h3>Kickserv</h3>
          <p>
            <strong>What differs:</strong> the most users per plan here: Start $60 for 5 users, Run $119 for 10
            and Scale $199 for 20, with QuickBooks Online from Start and QuickBooks Desktop for $50 a month extra.
            ACH costs 1% plus $0.30. <strong>Watch for:</strong> its pricing page does not say whether the shown
            price is monthly or annual, card-not-present payments cost 3.9%, cancelling needs written notice and
            permanently deletes your records, and fees are non-refundable. See{' '}
            <Link href="/pricing/kickserv" className={A}>Kickserv pricing</Link> and{' '}
            <Link href="/compare/kickserv-alternatives" className={A}>Kickserv alternatives</Link>.
          </p>

          <h3>ServiceM8</h3>
          <p>
            <strong>What differs:</strong> priced by jobs a month, not users: a free plan for one user and 30
            jobs, then Starter $29 (50 jobs), Growing $79 (150) and Premium $149 (500), all with unlimited users.
            Auto Routing and QuickBooks Online and Xero sync are on the free plan. <strong>Watch for:</strong>{' '}
            frequent recurring visits use up a job allowance, and its terms ask for 30 days&rsquo; notice before
            the end of the payment period, under Australian law. See{' '}
            <Link href="/pricing/servicem8" className={A}>ServiceM8 pricing</Link> and{' '}
            <Link href="/compare/servicem8-alternatives" className={A}>ServiceM8 alternatives</Link>.
          </p>

          <h3>Tradify</h3>
          <p>
            <strong>What differs:</strong> a straight price per user (Lite $47, Pro $51, Plus $61), which is
            simple for one or two people and grows with headcount. Card payments run through Stripe at 3.1% plus
            $0.30, Xero and QuickBooks Online sync are on Lite, and you can cancel at any time.{' '}
            <strong>Watch for:</strong> monthly or yearly charges are not refunded, the contracting party is
            Tradify Limited in New Zealand, and the pricing page shows no annual option. See{' '}
            <Link href="/pricing/tradify" className={A}>Tradify pricing</Link> and{' '}
            <Link href="/compare/tradify-alternatives" className={A}>Tradify alternatives</Link>.
          </p>

          <h3>GorillaDesk</h3>
          <p>
            <strong>What differs:</strong> priced per route (one technician&rsquo;s schedule) with admin, office
            and crew users free, so a crew that rides together shares one route. Pro ($99 for the first route)
            adds route optimization, online booking and QuickBooks Online, and card payments go through your own
            Stripe or Square account. <strong>Watch for:</strong> every added technician schedule costs more ($50
            per route on Pro), and payments already made are not refunded. See{' '}
            <Link href="/pricing/gorilladesk" className={A}>GorillaDesk pricing</Link> and{' '}
            <Link href="/compare/gorilladesk-alternatives" className={A}>GorillaDesk alternatives</Link>.
          </p>

          <h2 id="switching">Switching checklist</h2>
          <ul>
            <li>Count logins, monthly jobs and trucks, so you can compare user-bundled, per-user, per-job and per-route prices fairly.</li>
            <li>Export customers, jobs and invoices before you cancel: QuoteIQ keeps data read-only for 30 days, then deletes it.</li>
            <li>Time the move to your renewal date, since QuoteIQ fees are non-refundable and annual plans are prepaid.</li>
            <li>Check the new tool&rsquo;s exit terms: Jobber&rsquo;s 1-year commitment, Kickserv&rsquo;s written notice and ServiceM8&rsquo;s 30 days&rsquo; notice.</li>
            <li>If you quote from satellite measurements, test the new tool&rsquo;s quoting on a real property; the alternatives&rsquo; pricing pages we read list no equivalent of QuoteIQ&rsquo;s MapMeasure.</li>
          </ul>
          <p>
            Check accounting fit in <Link href="/quickbooks" className={A}>FSM software that works with QuickBooks</Link>,
            see how these tools fit exterior trades in the{' '}
            <Link href="/by-industry/pressure-washing" className={A}>pressure washing software guide</Link> and{' '}
            <Link href="/by-industry/landscaping" className={A}>landscaping software guide</Link>, and compare more
            options in <Link href="/compare/jobber-alternatives" className={A}>Jobber alternatives</Link> and{' '}
            <Link href="/compare/housecall-pro-alternatives" className={A}>Housecall Pro alternatives</Link>.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            Stay with QuoteIQ if its user-inclusive plans match your headcount and you value month-to-month terms.
            Look at Kickserv if you want more users per plan, Jobber or Housecall Pro if you want lower online card
            fees and will consider annual billing, ServiceM8 if you want unlimited users priced by jobs, Tradify
            for a simple per-user price, and GorillaDesk if you run routes with a larger office team.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/pricing/quoteiq" className="text-orange-600 hover:text-orange-800">QuoteIQ pricing →</Link>
            <Link href="/compare/jobber-vs-quoteiq" className="text-orange-600 hover:text-orange-800">Jobber vs QuoteIQ →</Link>
            <Link href="/compare/housecall-pro-vs-quoteiq" className="text-orange-600 hover:text-orange-800">Housecall Pro vs QuoteIQ →</Link>
            <Link href="/pricing" className="text-orange-600 hover:text-orange-800">FSM software pricing →</Link>
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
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
