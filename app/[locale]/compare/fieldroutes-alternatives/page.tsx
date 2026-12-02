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
 * /compare/fieldroutes-alternatives: targets "fieldroutes alternatives" and "fieldroutes
 * competitors". No GSC data for this topic yet. Pricing detail stays on /pricing/fieldroutes.
 *
 * FieldRoutes facts reuse /pricing/fieldroutes and the b23 research notes (pricing page, Terms of
 * Service last updated June 13, 2025, payments, Right to Your Data, pest control and lawn care pages,
 * all checked 2026-11-28) and the FieldRoutes about us page cited by /by-industry/landscaping
 * (2026-11-21). Alternatives reuse /pricing/gorilladesk (2026-11-25), /pricing/quoteiq and the b23
 * QuoteIQ notes (2026-11-28), /pricing/jobber, /pricing/housecall-pro, /pricing/fieldpulse and
 * /pricing/servicetitan (2026-11-03 to 2026-11-24), /by-industry/pest-control (vendor pest pages
 * 2026-07-08, Jobber chemical tracking 2026-11-07, ServiceTitan pest page 2026-11-20),
 * /by-industry/mosquito-control (QuoteIQ mosquito page 2026-11-23), /by-industry/landscaping
 * (2026-11-21) and the rows of /compare/gorilladesk-alternatives (2026-11-25). No new fetches.
 * Conflicts, both stated on the page: FieldRoutes' pricing page lists Sentricon, the tech mobile app
 * and the customer payment portal on both plans while its pest control page lists them as add-ons;
 * QuoteIQ Max includes 20 users for new subscriptions while its help center says Max subscribers
 * from before October 2026 keep 200. QuoteIQ's other stated conflict (financing providers) is not
 * relevant here and is left to /pricing/quoteiq.
 * Chosen: GorillaDesk and QuoteIQ (pest and lawn tools with published prices), Jobber and Housecall
 * Pro (generalists with pest pages and published user bands), FieldPulse and ServiceTitan (pest pages,
 * quote only, yearly or longer terms). ServiceM8, Workiz and others left out: our sources document no
 * pest features for them (Workiz has no pest page).
 * Not used: any FieldRoutes price or price per active customer (not published), the PCT Top 100
 * claim, ServiceTitan statements about which businesses suit FieldRoutes, GorillaDesk Growth prices
 * for five or more routes (ask GorillaDesk), QuoteIQ's countdown offer and promo code, Jobber's
 * ended introductory offer, third-party prices, ratings, and any vendor's claims about another. Cost
 * examples are arithmetic on published prices. Nothing tested hands-on.
 */

const PATH = '/compare/fieldroutes-alternatives'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'FieldRoutes Alternatives (2026): Billing Basis and Contract Terms'
const DESCRIPTION =
  'Six FieldRoutes alternatives for pest and lawn work, compared on billing basis (route, users, quote), published prices, contract length and chemical records.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/fieldroutes-alternatives',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'FieldRoutes alternatives', href: PATH },
]

type Tool = {
  name: string
  price: string
  model: string
  trade: string
  chemicals: string
  quickbooks: string
  terms: string
}

const tools: Tool[] = [
  {
    name: 'FieldRoutes (for reference)',
    price: 'Not published (Growth and Corporate: Request Pricing)',
    model: 'Number of active customers; usage fees on top (texts, mail, route optimization)',
    trade: 'Built mainly for pest control; lawn care page with routing, scheduler and autopay',
    chemicals: 'Inventory management for pesticides and chemicals (pest page)',
    quickbooks: 'QuickBooks Online integration listed as an add-on on the pest page',
    terms: 'No free trial; two-year initial term, renews yearly, 90 days’ notice',
  },
  {
    name: 'GorillaDesk',
    price: 'Basic $49, Pro $99, Growth $149 for the first route',
    model: 'Per route (one technician’s schedule); office and crew users free',
    trade: 'Pest control software for 1 to 20+ technicians; lawn, mosquito and other templates',
    chemicals: 'Material Usage add-on (paid): EPA registration numbers, quantity, target pests',
    quickbooks: 'QuickBooks Online on Pro; Desktop and Xero not documented',
    terms: '14-day trial; no contracts; monthly plans cancel any time',
  },
  {
    name: 'QuoteIQ',
    price: 'Essentials $29.99 (1 user) to Max $699.99 (20 users), billed monthly',
    model: 'Flat plan price with included users; $25 per extra user',
    trade: 'Lists lawn care, landscaping and pest control among its trades; mosquito page',
    chemicals: 'Chemical tracking from Pro; mosquito usage tab with rate, area, applicator and a wind check',
    quickbooks: 'QuickBooks Online from Pro ($199.99)',
    terms: '14-day trial, card required; month to month, renews automatically',
  },
  {
    name: 'Jobber',
    price: 'Core $29 (1 user) billed annually, $49 no commitment; Connect $99 (1 user), $149 (5 users)',
    model: 'By plan and user band (1, 5, 10, 15 users)',
    trade: 'Generalist with a pest control page; lists landscaping and lawn care',
    chemicals: 'Chemical tracking with registration numbers on select plans, entered on jobber.com',
    quickbooks: 'QuickBooks Online and Xero from Connect; no Desktop listed',
    terms: '14 days, no card; annual prices paid upfront, non-refundable',
  },
  {
    name: 'Housecall Pro',
    price: 'Basic $59 (1 user), Essentials $149 (up to 5), MAX $299 (up to 8) billed annually',
    model: 'By plan and user limit; $35 per extra user on MAX',
    trade: 'Generalist with a pest control page; route optimization and service plans on MAX',
    chemicals: 'Material quantity reports; no EPA fields confirmed',
    quickbooks: 'QuickBooks Online from Essentials; plan data also lists Desktop on Essentials',
    terms: '14-day trial; no long-term contract',
  },
  {
    name: 'FieldPulse',
    price: 'Quote only',
    model: 'Seat-based',
    trade: 'Pest page with monthly and seasonal agreements; seasonal recurring billing',
    chemicals: 'Chemicals tracked per visit; treatment-log checklists',
    quickbooks: 'QuickBooks Online, and Desktop 2024 or newer on Windows',
    terms: 'Demo only; one-year term, renews yearly unless 60 days’ notice',
  },
  {
    name: 'ServiceTitan',
    price: 'Quote only (Core, Demand AI, Field AI, MAX)',
    model: 'Generally based on number of users (10-K)',
    trade: 'Pest page for multi-truck and multi-branch operations; lawn treatment memberships',
    chemicals: 'Chemical tracking in limited rollout; needs the Purchasing module',
    quickbooks: 'QuickBooks Online and Desktop, Xero and Sage Intacct',
    terms: 'No free trial; contracts typically 12 to 36 months, renew automatically',
  },
]

const cols: { key: keyof Omit<Tool, 'name'>; label: string }[] = [
  { key: 'price', label: 'Published price (per month)' },
  { key: 'model', label: 'Billing basis' },
  { key: 'trade', label: 'Pest and lawn fit (documented)' },
  { key: 'chemicals', label: 'Chemical records' },
  { key: 'quickbooks', label: 'QuickBooks' },
  { key: 'terms', label: 'Trial and contract' },
]

const terms: { tool: string; term: string; renewal: string; exit: string }[] = [
  {
    tool: 'FieldRoutes',
    term: 'Two years unless the Order Form says otherwise',
    renewal: 'One-year renewals; 90 days’ written notice; price rises by the greater of 5% or list price',
    exit: 'Termination fee equal to all remaining payments',
  },
  {
    tool: 'GorillaDesk',
    term: 'No contracts; monthly or yearly billing',
    renewal: 'Monthly plans cancel any time',
    exit: 'Payments already made are not refunded',
  },
  {
    tool: 'QuoteIQ',
    term: 'Month to month, or yearly at 10 months’ price',
    renewal: 'Renews automatically; cancel before the renewal date',
    exit: 'No cancellation fee; fees and annual plans non-refundable',
  },
  {
    tool: 'Jobber',
    term: 'Monthly with no commitment, or annual prepaid',
    renewal: 'Not covered on our pricing page',
    exit: 'Annual prepaid is non-refundable',
  },
  {
    tool: 'Housecall Pro',
    term: 'No long-term contract; monthly or annual billing',
    renewal: 'Not covered on our pricing page',
    exit: 'Not documented in our sources',
  },
  {
    tool: 'FieldPulse',
    term: 'One year by default; month to month at a premium of up to 50%',
    renewal: 'Renews yearly unless 60 days’ notice',
    exit: 'No mid-term exit; fees non-refundable',
  },
  {
    tool: 'ServiceTitan',
    term: 'Typically 12 to 36 months (10-K)',
    renewal: 'Renews automatically',
    exit: 'Ending early costs all remaining payments',
  },
]

const costs: { team: string; gd: string; qiq: string; jobber: string; hcp: string }[] = [
  {
    team: '1 truck, 2-person crew, 1 office user (3 logins)',
    gd: 'Pro, 1 route: $99',
    qiq: 'Essentials + 2 extra users: $79.99 (no satellite measuring, inspection forms or route optimization); Elite (route optimization): $299.99',
    jobber: 'Connect, 5 users: $149',
    hcp: 'Essentials: $149; MAX (route optimization): $299',
  },
  {
    team: '3 technicians on their own routes, 1 office user (4 logins)',
    gd: 'Basic: $149; Pro: $199',
    qiq: 'Essentials + 3 extra users: $104.99 (no satellite measuring, inspection forms or route optimization); Pro, 4 users: $199.99; Elite (route optimization): $299.99',
    jobber: 'Connect, 5 users: $149',
    hcp: 'Essentials: $149; MAX: $299',
  },
]

const faqs = [
  {
    question: 'What is the best FieldRoutes alternative?',
    answer:
      'It depends on how you want to be billed and how long you want to commit. GorillaDesk is the closest pest-specific tool with published prices, charged per route with free office users. QuoteIQ lists pest control and lawn care among its trades and publishes plans with users included. Jobber and Housecall Pro are generalists with pest pages and published user bands. FieldPulse and ServiceTitan have pest pages but are quote only with yearly or longer terms.',
  },
  {
    question: 'Which FieldRoutes alternatives publish their prices?',
    answer:
      'GorillaDesk ($49, $99 or $149 a month for the first route), QuoteIQ ($29.99 to $699.99 a month for 1 to 20 users), Jobber (from $29 a month billed annually for one user) and Housecall Pro (from $59 a month billed annually). FieldPulse and ServiceTitan, like FieldRoutes, publish no prices.',
  },
  {
    question: 'Do any alternatives price by active customers like FieldRoutes?',
    answer:
      'None of the six here. GorillaDesk charges per route, QuoteIQ by plan with a set number of users plus $25 per extra user, Jobber and Housecall Pro by plan and user band, FieldPulse by seat, and ServiceTitan generally by users. Count your routes, logins and active customers before you compare.',
  },
  {
    question: 'Which alternatives have no long-term contract?',
    answer:
      'GorillaDesk says it has no contracts and monthly plans cancel any time, QuoteIQ says all plans are month to month with no cancellation fees, Housecall Pro says it needs no long-term contract, and Jobber offers monthly billing with no commitment. FieldPulse sets a one-year term by default and ServiceTitan contracts typically run 12 to 36 months. FieldRoutes’ Terms set a two-year initial term unless the Order Form says otherwise.',
  },
  {
    question: 'Which alternatives record chemicals for pest and lawn work?',
    answer:
      'GorillaDesk records EPA registration numbers through its paid Material Usage add-on. QuoteIQ lists chemical tracking from Pro, and its mosquito page describes a usage tab with rate, area and applicator plus a wind check before saving. Jobber tracks chemicals with registration numbers on select plans, entered on jobber.com. FieldPulse tracks chemicals per visit, ServiceTitan’s chemical tracking is in limited rollout, and Housecall Pro shows material quantities without EPA fields.',
  },
  {
    question: 'Can I leave FieldRoutes before my term ends?',
    answer:
      'FieldRoutes’ Terms set a termination fee equal to all the remaining payments if you end early, and non-renewal notice must reach its legal department at least 90 days before the term ends. Its Right to Your Data page offers a self-serve CSV export, and the Terms say it need not keep your data more than 60 days after termination. Check your Order Form, which overrides the Terms.',
  },
]

const sources = [
  { name: 'FieldRoutes pricing: Growth and Corporate plans', url: 'https://www.fieldroutes.com/company/pricing', checked: '2026-11-28' },
  { name: 'FieldRoutes Terms of Service (last updated June 13, 2025)', url: 'https://www.fieldroutes.com/terms-of-service', checked: '2026-11-28' },
  { name: 'FieldRoutes right to your data', url: 'https://www.fieldroutes.com/company/right-to-your-data', checked: '2026-11-28' },
  { name: 'FieldRoutes pest control software (add-ons)', url: 'https://www.fieldroutes.com/solutions/pest-control-software', checked: '2026-11-28' },
  { name: 'FieldRoutes lawn care software', url: 'https://www.fieldroutes.com/solutions/lawn-care-software', checked: '2026-11-28' },
  { name: 'FieldRoutes about us (lawn care, ServiceTitan family)', url: 'https://www.fieldroutes.com/company/about-us', checked: '2026-11-21' },
  { name: 'GorillaDesk pricing (US plans, routes, users, billing, trial)', url: 'https://gorilladesk.com/pricing/', checked: '2026-11-25' },
  { name: 'GorillaDesk Terms', url: 'https://gorilladesk.com/terms/', checked: '2026-11-25' },
  { name: 'GorillaDesk home (pest focus, 1 to 20+ technicians, trade templates)', url: 'https://gorilladesk.com/', checked: '2026-11-25' },
  { name: 'GorillaDesk Material Usage add-on', url: 'https://gorilladesk.com/academy/gorilladesk-training/add-ons/material-usage/', checked: '2026-11-23' },
  { name: 'QuoteIQ pricing (plans, users, trial, FAQ)', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
  { name: 'QuoteIQ help: QuoteIQ Pricing Plans 2026', url: 'https://intercom.help/quoteiq/en/articles/16152075-quoteiq-pricing-plans-2026', checked: '2026-11-28' },
  { name: 'QuoteIQ Terms & Conditions (last updated November 6, 2026)', url: 'https://myquoteiq.com/terms-conditions/', checked: '2026-11-28' },
  { name: 'QuoteIQ home (trades served)', url: 'https://myquoteiq.com/', checked: '2026-11-28' },
  { name: 'QuoteIQ mosquito control software', url: 'https://myquoteiq.com/industries/mosquito-control-software/', checked: '2026-11-23' },
  { name: 'Jobber pricing (plans, bands, billing options, trial)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
  { name: 'Jobber home (industries list includes landscaping and lawn care)', url: 'https://www.getjobber.com/', checked: '2026-11-21' },
  { name: 'Jobber pest control software', url: 'https://www.getjobber.com/industries/pest-control-software/', checked: '2026-07-08' },
  { name: 'Jobber chemical tracking (registration numbers, target pests)', url: 'https://www.getjobber.com/features/chemical-tracking/', checked: '2026-11-07' },
  { name: 'Jobber help: chemical tracking (select plans, jobber.com only)', url: 'https://help.getjobber.com/en/articles/chemical-tracking/', checked: '2026-11-07' },
  { name: 'Jobber help: route optimization (Connect, Grow, Plus)', url: 'https://help.getjobber.com/en/articles/route-optimization-new-schedule/', checked: '2026-11-19' },
  { name: 'Housecall Pro pricing (plans, plan data, route optimization and service plans on MAX)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'Housecall Pro pest control software', url: 'https://www.housecallpro.com/industries/pest-control-software/', checked: '2026-07-08' },
  { name: 'Housecall Pro help: material inventory tracking', url: 'https://help.housecallpro.com/en/articles/7119757-material-inventory-detail-tracking', checked: '2026-11-23' },
  { name: 'FieldPulse pest control solution', url: 'https://www.fieldpulse.com/solutions/field-service-pest-control', checked: '2026-07-08' },
  { name: 'FieldPulse pricing (seat-based, quote only)', url: 'https://www.fieldpulse.com/pricing', checked: '2026-11-24' },
  { name: 'FieldPulse Terms of Service (term, renewal, notice, month-to-month premium)', url: 'https://www.fieldpulse.com/terms-of-service', checked: '2026-11-24' },
  { name: 'FieldPulse help: recurring billing', url: 'https://help.fieldpulse.com/estimates-invoices/recurring/recurring-billing', checked: '2026-11-21' },
  { name: 'FieldPulse help: QuickBooks Desktop', url: 'https://help.fieldpulse.com/integrations/accounting/quickbooks-desktop/overview.md', checked: '2026-11-24' },
  { name: 'ServiceTitan pest control software', url: 'https://www.servicetitan.com/industries/pest-control-software', checked: '2026-11-20' },
  { name: 'ServiceTitan lawn care software', url: 'https://www.servicetitan.com/industries/lawn-care-software', checked: '2026-11-21' },
  { name: 'ServiceTitan chemical tracking overview (limited rollout, Purchasing module required)', url: 'https://help.servicetitan.com/v1/docs/chemical-tracking-overview', checked: '2026-11-07' },
  { name: 'ServiceTitan pricing (packages, Get Pricing)', url: 'https://www.servicetitan.com/pricing', checked: '2026-11-24' },
  { name: 'ServiceTitan Form 10-K, fiscal year ended January 31, 2026 (pricing basis, contract length)', url: 'https://www.sec.gov/Archives/edgar/data/1638826/000163882626000028/ttan-20260131.htm', checked: '2026-11-24' },
  { name: 'ServiceTitan help: accounting integrations overview', url: 'https://help.servicetitan.com/docs/accounting-integrations-overview', checked: '2026-11-24' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'
const TH = 'px-4 py-[14px] text-[12px] font-bold uppercase tracking-[0.06em] text-slate-300 first:pl-[22px]'
const TD = 'px-4 py-[14px] text-[13.5px] text-slate-600 dark:text-slate-300'
const TD1 = 'py-[14px] pl-[22px] pr-4 text-[14px] font-semibold text-slate-900 dark:text-white'

export default function FieldRoutesAlternativesPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/fieldroutes-alternatives"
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
            FieldRoutes alternatives: <span className="text-orange-400">six pest and lawn tools by billing and terms</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            How six field service tools compare with FieldRoutes&rsquo; active-customer pricing and two-year
            default term on price, billing basis, pest and lawn features, chemical records, QuickBooks and
            contract length, from each vendor&rsquo;s own pages, checked November 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="November 2026">
          <p>
            FieldRoutes publishes no prices: it bills by the number of active customers, adds usage fees, and its
            Terms set a two-year initial term with 90 days&rsquo; notice. <strong>GorillaDesk</strong> charges per
            route ($49 to $149 a month for the first route) with no contracts. <strong>QuoteIQ</strong> lists pest
            control and lawn care among its trades, with plans from $29.99 to $699.99 a month including 1 to 20
            users, month to month. <strong>Jobber</strong> (from $29 billed annually) and{' '}
            <strong>Housecall Pro</strong> (from $59 billed annually) price by user bands and have pest pages.{' '}
            <strong>FieldPulse</strong> and <strong>ServiceTitan</strong> have pest pages but are quote only, with
            yearly or longer terms.
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="when">What differs from FieldRoutes</h2>
          <ul>
            <li><strong>Billing basis</strong>: FieldRoutes prices by active customers, so cost follows your customer list rather than your trucks or logins. The alternatives here charge per route, per plan with included users, per user band or per seat.</li>
            <li><strong>Published prices</strong>: FieldRoutes shows Request Pricing on both plans. Four of the six alternatives publish plan prices you can compare before a demo.</li>
            <li><strong>Contract length</strong>: FieldRoutes&rsquo; Terms set a two-year initial term, one-year renewals and a renewal increase of at least 5%. GorillaDesk, QuoteIQ, Jobber (monthly) and Housecall Pro document no long-term commitment.</li>
            <li><strong>Usage fees</strong>: FieldRoutes&rsquo; Terms list charges for texts ($0.05 per 160 characters), voicemail, printed mail and route optimization ($0.50 per route optimized per technician), stated as of December 1, 2023 and subject to revision.</li>
          </ul>
          <p>
            For the full FieldRoutes plan list, usage table and contract clauses, see{' '}
            <Link href="/pricing/fieldroutes" className={A}>FieldRoutes pricing</Link>.
          </p>
        </div>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>FieldRoutes alternatives compared</h2>
          <p className={SUB}>
            Published prices and documented features only, not a hands-on test. Prices are per month as each vendor prints them (QuoteIQ shows “$” with no currency code). Sources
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
            Two FieldRoutes pages differ: its pricing page lists Sentricon, the mobile app for techs and the
            customer payment portal on both plans, while its pest control page lists Sentricon System Integration,
            the FieldRoutes Mobile App and FieldRoutes Payments as add-ons. QuoteIQ Max includes 20 users for new
            subscriptions; its help center says Max subscribers from before October 2026 keep 200.
          </p>
        </section>

        <section className="mt-12" id="terms">
          <h2 className={H2}>Contract terms side by side</h2>
          <p className={SUB}>
            From each vendor&rsquo;s terms or pricing page as covered on our pricing pages. A signed order form or
            sales order can change these.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="bg-slate-900">
                  {['Software', 'Term', 'Renewal', 'Leaving early'].map((h) => (
                    <th key={h} className={TH}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {terms.map((r) => (
                  <tr key={r.tool} className="border-t border-slate-100 align-top dark:border-slate-800">
                    <td className={TD1}>{r.tool}</td>
                    <td className={TD}>{r.term}</td>
                    <td className={TD}>{r.renewal}</td>
                    <td className={TD}>{r.exit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[13px] text-slate-500 dark:text-slate-400">
            For how these clauses compare across more vendors, see our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>
              field service software contract terms
            </Link>{' '}
            guide.
          </p>
        </section>

        <section className="mt-12" id="costs">
          <h2 className={H2}>What two pest and lawn teams would pay</h2>
          <p className={SUB}>
            Arithmetic on published monthly prices (GorillaDesk and QuoteIQ billed monthly, Jobber and Housecall
            Pro billed annually), before texts, add-ons and card fees. Not a quote. FieldRoutes, FieldPulse and
            ServiceTitan publish no prices, so they cannot be costed.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="tnum w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="bg-slate-900">
                  {['Team', 'GorillaDesk', 'QuoteIQ', 'Jobber', 'Housecall Pro'].map((h) => (
                    <th key={h} className={TH}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {costs.map((r) => (
                  <tr key={r.team} className="border-t border-slate-100 align-top dark:border-slate-800">
                    <td className={TD1}>{r.team}</td>
                    <td className={TD}>{r.gd}</td>
                    <td className={TD}>{r.qiq}</td>
                    <td className={TD}>{r.jobber}</td>
                    <td className={TD}>{r.hcp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[13px] text-slate-500 dark:text-slate-400">
            GorillaDesk Pro is $99 plus $50 per added route; Basic is $49, then $50 for routes 2 and 3. Route
            optimization is on GorillaDesk Pro, QuoteIQ Elite, Jobber Connect and Housecall Pro MAX, not on
            GorillaDesk Basic, QuoteIQ Pro, Jobber Core or Housecall Pro Essentials. QuoteIQ chemical tracking and
            QuickBooks Online start on Pro.
          </p>
        </section>

        <div className="prose-body mt-12">
          <h2 id="alternatives">The alternatives</h2>

          <h3>GorillaDesk</h3>
          <p>
            <strong>What differs:</strong> a pest control tool with published prices charged per route, where a
            route is one technician&rsquo;s schedule and office and crew users are free: $49, $99 or $149 a month
            for the first route on Basic, Pro and Growth. It has lawn and mosquito templates, records EPA
            registration numbers through its paid Material Usage add-on, and has QuickBooks Online on Pro.{' '}
            <strong>Watch for:</strong> each technician on their own route adds a route charge, five or more routes
            on Growth need a figure from GorillaDesk, and payments already made are not refunded. See{' '}
            <Link href="/pricing/gorilladesk" className={A}>GorillaDesk pricing</Link> and{' '}
            <Link href="/compare/gorilladesk-vs-fieldroutes" className={A}>GorillaDesk vs FieldRoutes</Link>.
          </p>

          <h3>QuoteIQ</h3>
          <p>
            <strong>What differs:</strong> QuoteIQ lists lawn care, landscaping and pest control among its trades
            and publishes five plans with users included, from Essentials at $29.99 (1 user) to Max at $699.99 (20
            users), plus $25 per extra user. Chemical tracking and QuickBooks Online start on Pro ($199.99, 4
            users), and route optimization on Elite ($299.99, 10 users). Its mosquito page describes a usage tab
            with rate, area and applicator, and a wind check that stops the save above the label limit.{' '}
            <strong>Watch for:</strong> the trial needs a card and converts to a paid plan, fees and annual plans
            are non-refundable, and data is kept read-only for 30 days after cancelling. See{' '}
            <Link href="/pricing/quoteiq" className={A}>QuoteIQ pricing</Link> and{' '}
            <Link href="/compare/quoteiq-alternatives" className={A}>QuoteIQ alternatives</Link>.
          </p>

          <h3>Jobber</h3>
          <p>
            <strong>What differs:</strong> a generalist priced by plan and user band, with a pest control page and
            landscaping and lawn care in its industries list. It documents chemical tracking with registration
            numbers and target pests on select plans, entered on jobber.com rather than the mobile app. Route
            optimization, QuickBooks Online and Xero start on Connect ($99 for one user, $149 for 5 users, billed
            annually). <strong>Watch for:</strong> office users count toward the band, and annual prices are paid
            upfront and non-refundable. See <Link href="/pricing/jobber" className={A}>Jobber pricing</Link> and{' '}
            <Link href="/compare/jobber-alternatives" className={A}>Jobber alternatives</Link>.
          </p>

          <h3>Housecall Pro</h3>
          <p>
            <strong>What differs:</strong> published plans by user limit, Basic $59 for one user, Essentials $149
            for up to 5 and MAX $299 for up to 8, billed annually ($79, $189 and $329 month to month), with a pest
            control page and no long-term contract. QuickBooks Online starts on Essentials, and its plan data lists
            Desktop there too. <strong>Watch for:</strong> route optimization and Recurring Service Plans are on MAX
            only, extra users on MAX are $35 each, and its material reports show quantities without EPA fields. See{' '}
            <Link href="/pricing/housecall-pro" className={A}>Housecall Pro pricing</Link> and{' '}
            <Link href="/compare/housecall-pro-alternatives" className={A}>Housecall Pro alternatives</Link>.
          </p>

          <h3>FieldPulse</h3>
          <p>
            <strong>What differs:</strong> a pest control page with monthly and seasonal service agreements,
            chemicals tracked per visit and treatment-log checklists, recurring billing that ends after a set
            number of sessions, and QuickBooks Online and Desktop 2024 or newer on Windows. It is priced by seat
            rather than by customer count. <strong>Watch for:</strong> it is quote only with a demo rather than a
            trial, and its terms set a one-year term that renews unless you give 60 days&rsquo; notice, with month
            to month allowed at a premium of up to 50%. See{' '}
            <Link href="/pricing/fieldpulse" className={A}>FieldPulse pricing</Link>.
          </p>

          <h3>ServiceTitan</h3>
          <p>
            <strong>What differs:</strong> its pest control page is aimed at established multi-truck and
            multi-branch operations, and its lawn care page sells memberships for lawn treatment plans with bulk
            booking. Its 10-K says pricing is generally based on the number of users. QuickBooks Online and
            Desktop, Xero and Sage Intacct are listed. FieldRoutes&rsquo; about us page places FieldRoutes in the
            ServiceTitan family. <strong>Watch for:</strong> no published price or free trial, chemical tracking is
            in limited rollout and needs the Purchasing module, and contracts typically run 12 to 36 months. See{' '}
            <Link href="/pricing/servicetitan" className={A}>ServiceTitan pricing</Link>.
          </p>

          <p>
            For how these tools handle pest routes, chemical records and state reports, see our{' '}
            <Link href="/by-industry/pest-control" className={A}>pest control software guide</Link>. Lawn crews can
            compare routing and seasonal billing in the{' '}
            <Link href="/by-industry/landscaping" className={A}>landscaping software guide</Link>, and spray
            programs in the <Link href="/by-industry/mosquito-control" className={A}>mosquito control guide</Link>.
          </p>

          <h2 id="switching">Switching checklist</h2>
          <ul>
            <li>Find your FieldRoutes term end date on the Order Form and send non-renewal notice in writing to its legal department at least 90 days before it.</li>
            <li>Leaving before the term ends brings a termination fee equal to all the remaining payments, so plan the move around the renewal date.</li>
            <li>Export customers, balances and history first: the self-serve CSV export is available at any time, and the Terms say FieldRoutes need not keep data more than 60 days after termination.</li>
            <li>If you use FieldRoutes Payments, request your payment tokens; its Right to Your Data page says extraction is free within 10 business days of a request.</li>
            <li>Count routes, logins and active customers, so you can compare per-route, per-user and per-customer prices fairly.</li>
            <li>Record a real treatment in the new app and check it meets your state&rsquo;s pesticide record rules.</li>
          </ul>
          <p>
            Check accounting fit in <Link href="/quickbooks" className={A}>FSM software that works with QuickBooks</Link>,
            and compare more pest options in{' '}
            <Link href="/compare/gorilladesk-alternatives" className={A}>GorillaDesk alternatives</Link>.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            Stay with FieldRoutes if active-customer pricing suits your book and you accept a two-year default
            term. Look at GorillaDesk for per-route prices with free office users, QuoteIQ for published plans with
            users included and month-to-month billing, Jobber or Housecall Pro for a generalist with a pest page and
            a published user band, and FieldPulse or ServiceTitan if you want a pest page and accept a quote and a
            yearly or longer term.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/pricing/fieldroutes" className="text-orange-600 hover:text-orange-800">FieldRoutes pricing →</Link>
            <Link href="/compare/gorilladesk-vs-fieldroutes" className="text-orange-600 hover:text-orange-800">GorillaDesk vs FieldRoutes →</Link>
            <Link href="/compare/quoteiq-alternatives" className="text-orange-600 hover:text-orange-800">QuoteIQ alternatives →</Link>
            <Link href="/by-industry/pest-control" className="text-orange-600 hover:text-orange-800">Pest control software →</Link>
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
