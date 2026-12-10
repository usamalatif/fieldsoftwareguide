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
 * /compare/zuper-alternatives: targets "zuper alternatives" and "zuper competitors". No GSC data
 * for this topic yet. Pricing detail stays on /pricing/zuper.
 *
 * Zuper facts reuse /pricing/zuper and the b23 Zuper research notes (no published prices, plan names
 * Starter, Core and Premium, Hover on Core and Premium, Zuper Pay fees, Standard Terms effective April
 * 2026 and April 2024, all checked 2026-11-28). Alternatives reuse /pricing/synchroteam (2026-11-28),
 * /pricing/service-fusion (2026-11-24), /pricing/jobber (2026-11-03), /pricing/housecall-pro
 * (2026-10-24), /pricing/servicetitan (2026-11-24) and /pricing/servicetrade (2026-11-25), plus route
 * optimization rows from /guides/route-optimization-software (Jobber and ServiceTitan 2026-11-19,
 * Housecall Pro 2026-11-24, Service Fusion 2026-11-24) and roofing rows from /by-industry/roofing
 * (ServiceTitan, Housecall Pro help center and Jobber home page, 2026-11-21). No new fetches.
 * Conflicts: Zuper has two versions of its Standard Terms (April 2024 has no renewal price clause and
 * no export window; April 2026 has both); the newer one is used and the difference is stated. Service
 * Fusion's pricing page says month to month while its Subscription Agreement auto-renews; both are
 * stated. Synchroteam's FAQ says month to month and also offers annual billing; both are stated.
 * Not used: any Zuper price (none published), third-party Zuper prices or trial claims, the G2 page on
 * a Zuper subdomain, Zuper's blog claims about competitors, any vendor's claims about another, ratings,
 * and promotions. Route optimization and roofing features for ServiceTrade and Service Fusion are
 * written as not documented. Cost examples are arithmetic on published prices. Nothing tested
 * hands-on.
 */

const PATH = '/compare/zuper-alternatives'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Zuper Alternatives (2026): Published Prices vs Quote-Only'
const DESCRIPTION =
  'Zuper is quote-only and auto-renews. Compare six alternatives on published prices, contract length, renewal notice, refunds, routing and card fees.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/zuper-alternatives',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'Zuper alternatives', href: PATH },
]

type Tool = {
  name: string
  price: string
  basis: string
  term: string
  trial: string
  routing: string
  cards: string
}

const tools: Tool[] = [
  {
    name: 'Zuper (for reference)',
    price: 'Not published (Starter, Core, Premium)',
    basis: 'Not confirmed; user limits set in your Order Form, overages above them',
    term: 'Order Form sets the first term; renews for the same length unless 30 days’ notice',
    trial: 'Demo; no free trial on the pages we checked',
    routing: 'Route optimization on Core and Premium, not Starter',
    cards: '2.9% card present, 3.2% not present; ACH 1% capped at $5',
  },
  {
    name: 'Synchroteam',
    price: 'Standard $39, Premium $64 per user billed annually; $49 and $79 monthly',
    basis: 'Per user login; first administrator free with one paid mobile worker',
    term: 'FAQ: month to month, cancel any time; all sales final',
    trial: '14 days, no credit card',
    routing: 'Premium only',
    cards: '3.4% + $0.30 (USA), through Stripe',
  },
  {
    name: 'Service Fusion',
    price: 'Starter $220, Plus $339, Pro $552 billed annually; $259, $399, $649 monthly',
    basis: 'Flat plan price, unlimited users',
    term: 'Pricing page: month to month; agreement renews for the same term unless 30 days’ notice',
    trial: 'Demo; no free trial mentioned',
    routing: 'Not documented; GPS fleet tracking add-on',
    cards: '2.90% + $0.30; ACH 1.00% capped at $15',
  },
  {
    name: 'Jobber',
    price: 'Core $29, Connect $99, Grow $149 (1 user), Plus $399 (5 users) billed annually',
    basis: 'By plan and user band (1, 5, 10, 15 users); extra users $29',
    term: 'Annual prepaid, 1-year commitment or no commitment; all renew unless set to non-renew',
    trial: '14 days on Grow, no credit card',
    routing: 'Connect, Grow and Plus',
    cards: '2.9% + 30¢ online, 2.7% + 30¢ Tap to Pay; ACH 1%',
  },
  {
    name: 'Housecall Pro',
    price: 'Basic $59 (1 user), Essentials $149 (up to 5), MAX $299 (up to 8) billed annually',
    basis: 'By plan and user limit; $35 per extra user on MAX',
    term: 'No long-term contract required; annual or month-to-month billing',
    trial: '14 days on MAX',
    routing: 'MAX only (Optimize by Drive Time)',
    cards: '2.59% in person, 2.99% online invoice; ACH 1%',
  },
  {
    name: 'ServiceTitan',
    price: 'Not published (Core, Demand AI, Field AI, MAX)',
    basis: 'Generally based on the number of users (10-K)',
    term: 'Typically 12 to 36 months, renewing automatically; early exit owes remaining payments',
    trial: 'No free trial; demo',
    routing: 'Single-technician route optimization; Dispatch Pro sold separately',
    cards: 'Not published',
  },
  {
    name: 'ServiceTrade',
    price: 'Not published (Select, Premium, Enterprise)',
    basis: 'By technician; unlimited office users on Select',
    term: 'Renews for one-year terms unless 30 days’ notice; renewal increase capped at 7%',
    trial: 'No free trial mentioned; demo',
    routing: 'Not documented in our sources',
    cards: 'Not published',
  },
]

const cols: { key: keyof Omit<Tool, 'name'>; label: string }[] = [
  { key: 'price', label: 'Published price (per month)' },
  { key: 'basis', label: 'What you pay for' },
  { key: 'term', label: 'Term and renewal' },
  { key: 'trial', label: 'Trial' },
  { key: 'routing', label: 'Route optimization' },
  { key: 'cards', label: 'Card and ACH fees' },
]

const exitRules: { name: string; notice: string; change: string; refunds: string; data: string }[] = [
  {
    name: 'Zuper',
    notice: '30 days before the term ends',
    change: 'Fees can change for a renewal term on 30 days’ written notice',
    refunds: 'Non-cancellable and non-refundable',
    data: '30-day export window, then deletion (April 2026 terms)',
  },
  {
    name: 'Synchroteam',
    notice: 'Cancel any time; takes effect immediately',
    change: 'Prices can change on 14 days’ notice',
    refunds: 'No refunds for partial or unused months',
    data: 'Access to content ends on cancellation',
  },
  {
    name: 'Service Fusion',
    notice: '30 days’ written notice before the term ends',
    change: 'Fees can change upon notice',
    refunds: 'Non-refundable; no pro-rated refund on downgrades',
    data: 'Export is a paid professional service',
  },
  {
    name: 'Jobber',
    notice: 'No commitment: ends after the current period; 1-year commitment: billing runs to month 12',
    change: 'Not documented on our pricing page',
    refunds: 'Annual prepaid is non-refundable',
    data: 'Not documented on our pricing page',
  },
  {
    name: 'Housecall Pro',
    notice: 'No long-term contract; its FAQ says cancelling is simple',
    change: 'Not documented on our pricing page',
    refunds: 'Not documented on our pricing page',
    data: 'Trial data kept if the trial expires',
  },
  {
    name: 'ServiceTitan',
    notice: 'Must cancel in advance of auto-renewal; month to month with 30 days’ notice only without an Order Form',
    change: 'Not documented on our pricing page',
    refunds: 'Fees paid are non-refundable; early exit owes all remaining payments',
    data: 'Not documented on our pricing page',
  },
  {
    name: 'ServiceTrade',
    notice: '30 days before the term ends',
    change: 'Renewal increase of not more than 7%',
    refunds: 'Non-cancelable and non-refundable; quantities cannot decrease mid-term',
    data: 'Download for 30 days after the agreement ends',
  },
]

const costs: { tool: string; plan: string; price: string }[] = [
  { tool: 'Synchroteam', plan: 'Standard, 1 admin (free) + 4 mobile workers, billed annually', price: '$156' },
  { tool: 'Synchroteam', plan: 'Premium (adds route optimization), same team, billed annually', price: '$256' },
  { tool: 'Jobber', plan: 'Connect, 5-user band, billed annually', price: '$149' },
  { tool: 'Housecall Pro', plan: 'Essentials, up to 5 users, billed annually (route optimization needs MAX at $299)', price: '$149' },
  { tool: 'Service Fusion', plan: 'Starter, unlimited users, billed annually', price: '$220' },
  { tool: 'Zuper, ServiceTitan, ServiceTrade', plan: 'Quote only', price: 'Not published' },
]

const faqs = [
  {
    question: 'What are the main alternatives to Zuper?',
    answer:
      'Six tools cover the two directions most teams compare. Synchroteam, Service Fusion, Jobber and Housecall Pro publish their prices and let you pay monthly. ServiceTitan and ServiceTrade are quote-only like Zuper, with renewing yearly or multi-year terms, and suit larger residential or commercial operations.',
  },
  {
    question: 'Which Zuper alternative has the shortest commitment?',
    answer:
      'Synchroteam’s pricing FAQ calls it a month-to-month agreement you can cancel any time, though all sales are final. Jobber’s no-commitment option ends after the current billing period, and Housecall Pro says it does not require a long-term contract. Service Fusion’s pricing page says month to month, but its agreement renews the term on your order unless you give 30 days’ notice.',
  },
  {
    question: 'Is there a Zuper alternative with published per-user pricing?',
    answer:
      'Yes. Synchroteam lists Standard at $39 and Premium at $64 per user login a month billed annually, or $49 and $79 paid monthly, with the first administrator free. Jobber and Housecall Pro publish prices by user band or user limit, and Service Fusion charges a flat price with unlimited users.',
  },
  {
    question: 'Which alternatives include route optimization like Zuper Core?',
    answer:
      'Synchroteam includes it on Premium, Jobber from Connect, and Housecall Pro on MAX only. ServiceTitan documents single-technician route optimization. Service Fusion and ServiceTrade do not document route optimization in our sources. Zuper lists it on Core and Premium, not Starter.',
  },
  {
    question: 'Are ServiceTitan and ServiceTrade contracts like Zuper’s?',
    answer:
      'They are closer to Zuper than the published-price tools. ServiceTitan’s 10-K says new-customer contracts typically run 12 to 36 months and renew automatically, and its terms charge all remaining payments for an early exit. ServiceTrade renews for one-year terms with 30 days’ notice and caps renewal increases at 7%. Zuper renews for the length of your first term with 30 days’ notice.',
  },
  {
    question: 'Which alternative has the lowest card fees?',
    answer:
      'On published in-person rates, Housecall Pro lists 2.59% and Jobber’s Tap to Pay 2.7% + 30¢, against Zuper’s 2.9% card present. For ACH, Zuper caps its 1% fee at $5 and Service Fusion caps its 1.00% at $15. ServiceTitan and ServiceTrade do not publish processing rates.',
  },
  {
    question: 'Which Zuper alternatives suit roofing work?',
    answer:
      'Zuper markets itself to service, roofing and exteriors businesses and supports Hover on Core and Premium. ServiceTitan has a roofing page with EagleView, GAF QuickMeasure and Hover measurements. Housecall Pro’s help center covers good-better-best proposals, deposits and progress invoicing. Our roofing software guide covers roofing-specific tools.',
  },
]

const sources = [
  { name: 'Zuper pricing URL (returned 404)', url: 'https://www.zuper.co/pricing', checked: '2026-11-28' },
  { name: 'Zuper home (service, roofing and exteriors; demo only)', url: 'https://www.zuper.co/', checked: '2026-11-28' },
  { name: 'Zuper blog: dispatch software cost (Starter, Core, Premium features)', url: 'https://www.zuper.co/blog/dispatch-software-cost', checked: '2026-11-28' },
  { name: 'Zuper docs: Hover integration (Core and Premium only)', url: 'https://docs.zuper.co/Integrations/Measurements_and_estimations/Zuper_Hover', checked: '2026-11-28' },
  { name: 'Zuper Pay fee structure (effective January 2025)', url: 'https://info.zuper.co/en/zuperpay-fee', checked: '2026-11-28' },
  { name: 'Zuper Standard Terms on zuper.co (effective April 2026)', url: 'https://www.zuper.co/terms-conditions', checked: '2026-11-28' },
  { name: 'Zuper Standard Terms on info.zuper.co (effective April 2024)', url: 'https://info.zuper.co/en/standard-terms', checked: '2026-11-28' },
  { name: 'Synchroteam pricing (plans, user logins, billing and refund FAQ, trial)', url: 'https://www.synchroteam.com/pricing.php', checked: '2026-11-28' },
  { name: 'Synchroteam feature list (Route Optimization as the Premium feature)', url: 'https://www.synchroteam.com/product-tour-feature-list.php', checked: '2026-11-28' },
  { name: 'Synchroteam payment processing (Stripe rates)', url: 'https://www.synchroteam.com/extension-payment-processing.php', checked: '2026-11-28' },
  { name: 'Synchroteam Terms and Conditions (last updated June 28, 2018)', url: 'https://www.synchroteam.com/terms-and-conditions.php', checked: '2026-11-28' },
  { name: 'Service Fusion pricing (plans, unlimited users, month-to-month FAQ, demo)', url: 'https://www.servicefusion.com/pricing', checked: '2026-11-24' },
  { name: 'Service Fusion Subscription Agreement (last modified March 23, 2026)', url: 'https://www.servicefusion.com/subscription-agreement', checked: '2026-11-24' },
  { name: 'Service Fusion help: Service Fusion Payments fees', url: 'https://servicefusion.zendesk.com/hc/en-us/articles/360058547171-Service-Fusion-Payments-Introduction', checked: '2026-11-24' },
  { name: 'Service Fusion scheduling software (routing not described as optimization)', url: 'https://www.servicefusion.com/field-service-scheduling-software', checked: '2026-11-24' },
  { name: 'Jobber pricing (plans, bands, billing options, renewal, trial, payment fees)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-03' },
  { name: 'Jobber help: route optimization (Connect, Grow, Plus)', url: 'https://help.getjobber.com/en/articles/route-optimization-new-schedule/', checked: '2026-11-19' },
  { name: 'Jobber homepage (industries list includes roofing)', url: 'https://www.getjobber.com/', checked: '2026-11-21' },
  { name: 'Housecall Pro pricing (plans, users, trial, no long-term contract)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-10-24' },
  { name: 'Housecall Pro payment processing options (help center)', url: 'https://help.housecallpro.com/en/articles/2046930-housecall-pro-payment-processing-options', checked: '2026-10-24' },
  { name: 'Housecall Pro help: Optimize by Drive Time (MAX)', url: 'https://help.housecallpro.com/en/articles/14093813-optimize-by-drive-time', checked: '2026-11-24' },
  { name: 'Housecall Pro help: sales proposal tool on mobile', url: 'https://help.housecallpro.com/en/articles/7834798-sales-proposal-tool-on-mobile', checked: '2026-11-21' },
  { name: 'Housecall Pro help: collect deposits on estimates', url: 'https://help.housecallpro.com/en/articles/12151673-collect-deposits-on-estimates', checked: '2026-11-21' },
  { name: 'Housecall Pro help: important updates to invoices (progress invoicing)', url: 'https://help.housecallpro.com/en/articles/9342740-important-updates-to-invoices', checked: '2026-11-21' },
  { name: 'ServiceTitan pricing (Core, Demand AI, Field AI, MAX; Get Pricing)', url: 'https://www.servicetitan.com/pricing', checked: '2026-11-24' },
  { name: 'ServiceTitan Form 10-K, fiscal year ended January 31, 2026 (pricing basis, contract length, onboarding fees)', url: 'https://www.sec.gov/Archives/edgar/data/1638826/000163882626000028/ttan-20260131.htm', checked: '2026-11-24' },
  { name: 'ServiceTitan Terms of Use (last updated September 16, 2026)', url: 'https://www.servicetitan.com/legal/terms-of-use', checked: '2026-11-24' },
  { name: 'ServiceTitan Payments (rates not published)', url: 'https://www.servicetitan.com/features/payments', checked: '2026-11-24' },
  { name: 'ServiceTitan demo (no free trial)', url: 'https://www.servicetitan.com/demo', checked: '2026-11-24' },
  { name: 'ServiceTitan dispatch software (single-technician route optimization)', url: 'https://www.servicetitan.com/features/dispatch-software', checked: '2026-11-19' },
  { name: 'ServiceTitan Dispatch Pro', url: 'https://www.servicetitan.com/features/pro/dispatch', checked: '2026-11-19' },
  { name: 'ServiceTitan roofing software (measurements)', url: 'https://www.servicetitan.com/industries/roofing-software', checked: '2026-11-21' },
  { name: 'ServiceTrade pricing: Select, Premium and Enterprise suites', url: 'https://servicetrade.com/pricing/', checked: '2026-11-25' },
  { name: 'ServiceTrade request pricing: pay for your technicians', url: 'https://servicetrade.com/request-pricing/', checked: '2026-11-25' },
  { name: 'ServiceTrade Master Services Agreement (updated August 10, 2026)', url: 'https://servicetrade.com/company/terms/msa-aug2026/', checked: '2026-11-25' },
  { name: 'ServiceTrade Professional Services Schedule', url: 'https://servicetrade.com/company/terms/sps/', checked: '2026-11-25' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'
const TH = 'px-4 py-[14px] text-[12px] font-bold uppercase tracking-[0.06em] text-slate-300 first:pl-[22px]'
const TD = 'px-4 py-[14px] text-[13.5px] text-slate-600 dark:text-slate-300'
const TD1 = 'py-[14px] pl-[22px] pr-4 text-[14px] font-semibold text-slate-900 dark:text-white'

export default function ZuperAlternativesPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/zuper-alternatives"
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
            Zuper alternatives: <span className="text-orange-400">published prices or another quote</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Zuper sells by quote under a renewing Order Form. Here are four tools that publish prices and two
            that are quote-only like Zuper, compared on what each charges for, how long you commit and how you
            leave, from each vendor&rsquo;s own pages, checked November 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="November 2026">
          <p>
            Zuper publishes no subscription prices, and its Standard Terms renew for the length of your first
            term unless you give 30 days&rsquo; notice, with fees non-refundable. If you want a price you can
            read before a call, <strong>Synchroteam</strong> ($39 per user billed annually, month to month),{' '}
            <strong>Jobber</strong> (from $29 billed annually, with a no-commitment option),{' '}
            <strong>Housecall Pro</strong> (from $59 billed annually, no long-term contract) and{' '}
            <strong>Service Fusion</strong> ($220 a month billed annually with unlimited users) publish theirs. If
            you are a larger residential or commercial operation used to quotes, <strong>ServiceTitan</strong>{' '}
            and <strong>ServiceTrade</strong> are also quote-only, with their own renewal rules.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="groups">
          <h2 className={H2}>Two directions away from Zuper</h2>
          <p className={SUB}>
            Grouped by the documented difference that matters most when Zuper&rsquo;s price and term are both set
            in an Order Form.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-[17px] font-bold text-slate-900 dark:text-white">Published price, short commitment</h3>
              <p className="mt-1.5 text-[14px] leading-[1.55] text-slate-600 dark:text-slate-400">
                Synchroteam, Jobber, Housecall Pro and Service Fusion print every plan price and offer monthly
                billing. Three of them offer a free trial. Fit: teams that want to price the software themselves
                and keep the option to leave within a month.
              </p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-[17px] font-bold text-slate-900 dark:text-white">Quote-only, like Zuper</h3>
              <p className="mt-1.5 text-[14px] leading-[1.55] text-slate-600 dark:text-slate-400">
                ServiceTitan and ServiceTrade publish no prices and sell yearly or longer terms that renew. Fit:
                larger residential trades (ServiceTitan) or commercial and fire protection contractors
                (ServiceTrade) who expect to negotiate.
              </p>
            </article>
          </div>
        </section>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Zuper alternatives compared</h2>
          <p className={SUB}>
            Published prices and documented features only, not a hands-on test. Prices are USD per month. Sources
            and check dates are at the end of this page.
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
            Zuper&rsquo;s cost article says providers like Zuper &ldquo;typically&rdquo; charge per user, which is
            not a statement of its own billing basis, so the table does not treat it as one.
          </p>
        </section>

        <section className="mt-12" id="leaving">
          <h2 className={H2}>Renewal, price changes and leaving</h2>
          <p className={SUB}>
            From each vendor&rsquo;s terms or pricing FAQ as covered on our pricing pages. &ldquo;Not
            documented&rdquo; means our sources do not say, not that the rule is absent.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full min-w-[820px] border-collapse text-left">
              <thead>
                <tr className="bg-slate-900">
                  {['Vendor', 'Notice to leave', 'Price changes', 'Refunds', 'Your data'].map((h) => (
                    <th key={h} className={TH}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {exitRules.map((r) => (
                  <tr key={r.name} className="border-t border-slate-100 align-top dark:border-slate-800">
                    <td className={TD1}>{r.name}</td>
                    <td className={TD}>{r.notice}</td>
                    <td className={TD}>{r.change}</td>
                    <td className={TD}>{r.refunds}</td>
                    <td className={TD}>{r.data}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[13px] text-slate-500 dark:text-slate-400">
            Zuper&rsquo;s older terms (effective April 2024) have no renewal price clause and no export window,
            while the April 2026 version shown here has both. Ask which version your Order Form references.
          </p>
        </section>

        <section className="mt-12" id="costs">
          <h2 className={H2}>A five-person team on published prices</h2>
          <p className={SUB}>
            Arithmetic on published monthly prices billed annually for one office user and four field users,
            before texts, add-ons and card fees. Not a quote, and plans include different features.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="tnum w-full min-w-[620px] border-collapse text-left">
              <thead>
                <tr className="bg-slate-900">
                  {['Tool', 'Plan and team', 'Per month'].map((h) => (
                    <th key={h} className={TH}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {costs.map((r) => (
                  <tr key={r.plan} className="border-t border-slate-100 align-top dark:border-slate-800">
                    <td className={TD1}>{r.tool}</td>
                    <td className={TD}>{r.plan}</td>
                    <td className={TD}>{r.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[13px] text-slate-500 dark:text-slate-400">
            Synchroteam: $39 or $64 times four paid logins, with the first administrator free. Monthly billing
            raises these to $196 (Standard) and $316 (Premium). To set Zuper against these figures, ask for a
            written quote for the same five users and plan.
          </p>
        </section>

        <div className="prose-body mt-12">
          <h2 id="alternatives">The alternatives</h2>

          <h3>Synchroteam</h3>
          <p>
            <strong>Where it differs from Zuper:</strong> both plans are priced in the open, per user login:
            Standard $39 and Premium $64 a month billed annually, or $49 and $79 paid monthly. Its pricing FAQ
            calls it a month-to-month agreement you can cancel any time, and there is a 14-day trial with no
            credit card. Route optimization is the one Premium-only feature, much as Zuper keeps it off
            Starter. QuickBooks Online two-way sync and an offline mobile client are on both plans.{' '}
            <strong>Check before signing:</strong> office users are paid logins after the first administrator,
            all sales are final, and its terms let prices change on 14 days&rsquo; notice. See{' '}
            <Link href="/pricing/synchroteam" className={A}>Synchroteam pricing</Link>,{' '}
            <Link href="/compare/synchroteam-alternatives" className={A}>Synchroteam alternatives</Link> and{' '}
            <Link href="/compare/jobber-vs-synchroteam" className={A}>Jobber vs Synchroteam</Link>.
          </p>

          <h3>Service Fusion</h3>
          <p>
            <strong>Where it differs from Zuper:</strong> a flat published price with unlimited users on every
            plan: Starter $220, Plus $339 and Pro $552 a month billed annually, or $259, $399 and $649 monthly.
            Where Zuper&rsquo;s terms set user limits with overage charges, adding staff here does not change the
            plan price. QuickBooks Online and Desktop are on every plan. <strong>Check before signing:</strong>{' '}
            the pricing page says month to month, but the Subscription Agreement renews the term on your order
            unless you give 30 days&rsquo; written notice. Annual billing is one upfront payment, fees are
            non-refundable, and add-on prices are not published. See{' '}
            <Link href="/pricing/service-fusion" className={A}>Service Fusion pricing</Link>.
          </p>

          <h3>Jobber</h3>
          <p>
            <strong>Where it differs from Zuper:</strong> you choose the commitment. Each plan is sold annual
            prepaid, on a 1-year commitment billed monthly, or with no commitment (Core $29, $39 or $49 a month
            for one user), and the no-commitment option ends after the current billing period. Larger teams buy
            5, 10 or 15 user bands, and route optimization starts on Connect ($99 for one user billed annually).
            There is a 14-day trial with no credit card. <strong>Check before signing:</strong> all three
            options renew automatically unless set to non-renew, annual prepaid is non-refundable, and its
            pricing FAQ lists QuickBooks Online but not Desktop. See{' '}
            <Link href="/pricing/jobber" className={A}>Jobber pricing</Link> and{' '}
            <Link href="/compare/jobber-alternatives" className={A}>Jobber alternatives</Link>.
          </p>

          <h3>Housecall Pro</h3>
          <p>
            <strong>Where it differs from Zuper:</strong> its pricing FAQ says no long-term contract is
            required, and plans are priced by user limit: Basic $59 for one user, Essentials $149 for up to 5
            and MAX $299 for up to 8, billed annually ($79, $189 and $329 month to month), with $35 per extra
            user on MAX. The 14-day trial opens every MAX feature. For roofing and exteriors work, its help
            center covers good-better-best proposals, deposits and progress invoicing.{' '}
            <strong>Check before signing:</strong> route optimization (Optimize by Drive Time) is on MAX only,
            and extra-user prices are not listed for Basic or Essentials. See{' '}
            <Link href="/pricing/housecall-pro" className={A}>Housecall Pro pricing</Link> and{' '}
            <Link href="/compare/housecall-pro-alternatives" className={A}>Housecall Pro alternatives</Link>.
          </p>

          <h3>ServiceTitan</h3>
          <p>
            <strong>Where it differs from Zuper:</strong> also quote-only, with four packages (Core, Demand AI,
            Field AI and MAX), but its 10-K describes the commitment more precisely: new-customer contracts
            typically run 12 to 36 months, renew automatically, and are generally based on the number of users.
            Its roofing page lists EagleView, GAF QuickMeasure and Hover measurements, and its dispatch page
            documents single-technician route optimization. <strong>Check before signing:</strong> its Terms of
            Use make an early exit owe all remaining payments, onboarding and training are generally invoiced
            separately, there is no free trial, and payment rates are not published. See{' '}
            <Link href="/pricing/servicetitan" className={A}>ServiceTitan pricing</Link>,{' '}
            <Link href="/compare/servicetitan-vs-zuper" className={A}>ServiceTitan vs Zuper</Link> and{' '}
            <Link href="/compare/servicetitan-alternatives" className={A}>ServiceTitan alternatives</Link>.
          </p>

          <h3>ServiceTrade</h3>
          <p>
            <strong>Where it differs from Zuper:</strong> quote-only too, but it names its billing basis: you pay
            for technicians, and Select includes unlimited office users. Its Master Services Agreement renews for
            one-year terms with 30 days&rsquo; notice, like Zuper&rsquo;s notice period, and caps renewal increases
            at 7%, where Zuper&rsquo;s newer terms allow fee changes at renewal on 30 days&rsquo; notice without a
            stated cap. Its suites are built for commercial, mechanical and fire protection service.{' '}
            <strong>Check before signing:</strong> fees are paid in advance as a non-refundable lump sum,
            quantities cannot decrease mid-term, and setup is billed separately at unpublished rates. See{' '}
            <Link href="/pricing/servicetrade" className={A}>ServiceTrade pricing</Link> and{' '}
            <Link href="/compare/servicetitan-vs-servicetrade" className={A}>ServiceTitan vs ServiceTrade</Link>.
          </p>

          <h2 id="questions">What to ask whichever way you go</h2>
          <ul>
            <li>If you stay with a quote: the first-term length, the date your 30-day notice window opens, and whether renewal prices are capped.</li>
            <li>How users are counted: Zuper&rsquo;s Order Form limits, Synchroteam&rsquo;s per login, ServiceTrade&rsquo;s per technician and Service Fusion&rsquo;s unlimited users are not the same unit.</li>
            <li>Which plan has route optimization: Zuper Core, Synchroteam Premium, Jobber Connect or Housecall Pro MAX.</li>
            <li>How long you can export data after you leave: Zuper&rsquo;s newer terms and ServiceTrade both give 30 days, and Service Fusion treats export as a paid service.</li>
            <li>Card and ACH rates on your typical invoice, since Zuper caps ACH at $5 and Service Fusion at $15.</li>
          </ul>
          <p>
            Our <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            explains auto-renewal and notice windows, and the{' '}
            <Link href="/guides/route-optimization-software" className={A}>route optimization guide</Link> shows which
            plan each tool needs. For roofing and exteriors crews, see{' '}
            <Link href="/by-industry/roofing" className={A}>roofing software</Link>. Full Zuper detail is on{' '}
            <Link href="/pricing/zuper" className={A}>Zuper pricing</Link>.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            Zuper is quote-only with an auto-renewing term. Choose Synchroteam for open per-user prices and a
            month-to-month agreement, Jobber or Housecall Pro for published plans with a no-commitment or
            no-contract option, Service Fusion if unlimited users at a flat price matter more than the renewal
            clause, and ServiceTitan or ServiceTrade if you are comfortable with a quote and want a larger
            residential or commercial platform. Whatever you pick, get the term and notice date in writing.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/pricing/zuper" className="text-orange-600 hover:text-orange-800">Zuper pricing →</Link>
            <Link href="/compare/servicetitan-vs-zuper" className="text-orange-600 hover:text-orange-800">ServiceTitan vs Zuper →</Link>
            <Link href="/compare/synchroteam-alternatives" className="text-orange-600 hover:text-orange-800">Synchroteam alternatives →</Link>
            <Link href="/pricing" className="text-orange-600 hover:text-orange-800">All FSM software pricing →</Link>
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
