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
 * /compare/pestpac-alternatives: targets "pestpac alternatives" and "pestpac competitors". No GSC
 * data for this topic yet. Pricing and contract detail stays on /pricing/pestpac.
 *
 * PestPac facts reuse /pricing/pestpac and the b26 PestPac notes (pestpac.com home and pricing pages,
 * WorkWave pest control page, WorkWave Master Services Agreement Rev Date 1/1/2025 (file v4), WorkWave
 * Payments FAQ, all checked 2026-11-29) and the PestPac chemical tracking page cited by
 * /by-industry/pest-control (2026-07-08). Alternatives reuse /pricing/gorilladesk (2026-11-25),
 * /pricing/fieldroutes and the b23 FieldRoutes notes (2026-11-28), /pricing/quoteiq and the b23
 * QuoteIQ notes (2026-11-28), /pricing/jobber (billing options and renewal, 2026-11-03; plans
 * rechecked 2026-11-21 per /compare/fieldroutes-alternatives), /pricing/housecall-pro (plans
 * 2026-11-19 per /compare/gorilladesk-alternatives), /pricing/fieldpulse (2026-11-24),
 * /compare/fieldpulse-vs-service-fusion (FieldPulse data export, 2026-11-24),
 * /compare/servicetitan-vs-fieldpulse (FieldPulse route scheduling, 2026-11-24),
 * /compare/gorilladesk-vs-fieldroutes (FieldRoutes pest add-ons, 2026-11-28) and
 * /by-industry/pest-control (vendor pest pages 2026-07-08, Jobber chemical tracking 2026-11-07).
 * No new fetches.
 * Conflicts, all stated on the page: the MSA file read is v4 while WorkWave's terms index links v4a
 * (same January 1, 2025 date); FieldRoutes' pricing page lists Sentricon, the tech app and the payment
 * portal on both plans while its pest page lists them as add-ons; QuoteIQ Max includes 20 users for
 * new subscriptions while its help center says pre-October 2026 Max subscribers keep 200; QuoteIQ's
 * pricing page names Stripe or Whop for customer financing while its help center names Affirm, Klarna
 * and Afterpay. GorillaDesk extra-route prices use its pricing page, not the help center.
 * Chosen: GorillaDesk and QuoteIQ (pest-capable tools with published prices and no long contract),
 * FieldRoutes (the other quote-only pest platform, by active customers), Jobber and Housecall Pro
 * (generalists with pest pages and published user bands), FieldPulse (pest page, quote only, seat
 * based, one-year term). ServiceTitan, Workiz, ServiceM8 and others left out to keep the list to
 * pest-documented tools across both pricing models.
 * Not used: any PestPac price or per-user figure (not published), WorkWave's sales phone numbers,
 * GorillaDesk Growth prices for five or more routes (ask GorillaDesk), any FieldRoutes price, QuoteIQ's
 * countdown offer and promo code, Jobber introductory offers, third-party prices, ratings, and any
 * vendor's claims about another. No cost scenario: PestPac, FieldRoutes and FieldPulse cannot be
 * costed. Nothing tested hands-on.
 */

const PATH = '/compare/pestpac-alternatives'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'PestPac Alternatives (2026): Published Prices vs Quote-Only'
const DESCRIPTION =
  'Six PestPac alternatives for pest control, split into published-price and quote-only tools, with what sets each price, contract term, notice and pest records.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/pestpac-alternatives',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'PestPac alternatives', href: PATH },
]

type Tool = {
  name: string
  shown: string
  basis: string
  term: string
  renewal: string
  pest: string
}

const tools: Tool[] = [
  {
    name: 'PestPac (for reference)',
    shown: 'No: Essential, Pro, Premium and Platinum packages, each per user per year with a five-user minimum, quoted by a consultant',
    basis: 'Per user, per year, with a five-user minimum on every package; the Order Form sets how users are counted',
    term: '12 months if the Order Form names no term',
    renewal: 'Auto-renews; 30 days’ notice to cancel@workwave.com; up to 5% rise unless 60 days’ notice of other pricing',
    pest: 'EPA-number chemical database; California, Arizona and New York reports; termite inspection in the core platform of every package',
  },
  {
    name: 'GorillaDesk',
    shown: 'Yes: Basic $49, Pro $99, Growth $149 for the first route',
    basis: 'Per route (one technician’s schedule); office and crew users free',
    term: 'No contracts, no setup fees; monthly or yearly billing',
    renewal: 'Monthly plans cancel any time; payments made are not refunded',
    pest: 'Pest control software for 1 to 20+ technicians; paid Material Usage add-on records EPA numbers',
  },
  {
    name: 'QuoteIQ',
    shown: 'Yes: Essentials $29.99 (1 user) to Max $699.99 (20 users)',
    basis: 'Flat plan price with users included; $25 per extra user',
    term: 'Month to month, or yearly at 10 months’ price (prepaid, non-refundable)',
    renewal: 'Renews automatically; cancel before the renewal date; no cancellation fee',
    pest: 'Lists pest control among its trades; chemical tracking from Pro',
  },
  {
    name: 'Jobber',
    shown: 'Yes: Core $29 (1 user) billed annually; Connect $99 (1 user), $149 (5 users)',
    basis: 'By plan and user band (1, 5, 10, 15 users)',
    term: 'Annual prepaid, 1-year commitment billed monthly, or no commitment',
    renewal: 'All options renew automatically unless set to non-renew; annual prepaid non-refundable',
    pest: 'Pest control page; chemical tracking with registration numbers on select plans, entered on jobber.com',
  },
  {
    name: 'Housecall Pro',
    shown: 'Yes: Basic $59 (1 user), Essentials $149 (up to 5), MAX $299 (up to 8) billed annually',
    basis: 'By plan and user limit; $35 per extra user on MAX',
    term: 'No long-term contract; monthly or annual billing',
    renewal: 'Renewal and notice not covered on our pricing page',
    pest: 'Pest control page; material quantity reports, no EPA fields confirmed',
  },
  {
    name: 'FieldRoutes',
    shown: 'No: Growth and Corporate, Request Pricing',
    basis: 'Number of active customers; usage fees on top',
    term: 'Two years unless the Order Form says otherwise',
    renewal: 'One-year renewals; 90 days’ written notice; rise of the greater of 5% or list price',
    pest: 'Built mainly for pest control; pesticide inventory; Sentricon and California Branch 3 WDO reporting listed as add-ons',
  },
  {
    name: 'FieldPulse',
    shown: 'No: custom quote',
    basis: 'Seat-based; extra users charged for the term upfront',
    term: 'One year unless the order form says otherwise; month to month at up to 50% premium',
    renewal: 'Renews yearly; 60 days’ notice; price may rise with 60 days’ notice, no cap stated',
    pest: 'Pest page with monthly and seasonal agreements; chemicals tracked per visit; treatment-log checklists',
  },
]

const cols: { key: keyof Omit<Tool, 'name'>; label: string }[] = [
  { key: 'shown', label: 'Price on the website?' },
  { key: 'basis', label: 'What sets the price' },
  { key: 'term', label: 'Default term' },
  { key: 'renewal', label: 'Renewal, notice and price rules' },
  { key: 'pest', label: 'Pest work documented' },
]

const routing: { tool: string; where: string }[] = [
  { tool: 'PestPac', where: 'Advanced Routing included from Pro and an add-on on Essential; scheduling is in every package. No price.' },
  { tool: 'GorillaDesk', where: 'Pro: $99 a month for the first route, $50 per added route. Not on Basic.' },
  { tool: 'QuoteIQ', where: 'Elite: $299.99 a month with 10 users. Not on Pro.' },
  { tool: 'Jobber', where: 'Connect: $99 a month for 1 user or $149 for 5 users, billed annually; run on jobber.com. Not on Core.' },
  { tool: 'Housecall Pro', where: 'MAX: $299 a month for up to 8 users, billed annually. Not on Essentials.' },
  { tool: 'FieldRoutes', where: 'Listed on Growth and Corporate; its Terms add $0.50 per route optimized per technician (as of December 1, 2023). No subscription price.' },
  { tool: 'FieldPulse', where: 'Map-based route scheduling where you set the stop order. No price.' },
]

const faqs = [
  {
    question: 'What are the main alternatives to PestPac?',
    answer:
      'Among tools our site documents for pest work, GorillaDesk and QuoteIQ publish prices and have no long contract, FieldRoutes is another quote-only pest platform priced by active customers, Jobber and Housecall Pro are generalists with pest control pages and published user bands, and FieldPulse is quote only and seat based with a pest page.',
  },
  {
    question: 'Which PestPac alternatives publish their prices?',
    answer:
      'GorillaDesk ($49, $99 or $149 a month for the first route), QuoteIQ ($29.99 to $699.99 a month for 1 to 20 users), Jobber (from $29 a month billed annually for one user) and Housecall Pro (from $59 a month billed annually). FieldRoutes and FieldPulse, like PestPac, give prices only in a quote.',
  },
  {
    question: 'Which alternatives avoid a yearly contract?',
    answer:
      'GorillaDesk says it has no contracts and monthly plans cancel any time, QuoteIQ says its plans are month to month with no cancellation fees, Housecall Pro says it needs no long-term contract, and Jobber sells a no-commitment monthly option. PestPac’s agreement defaults to 12 months, FieldPulse to one year and FieldRoutes to two years, each unless the order form says otherwise.',
  },
  {
    question: 'Is PestPac’s 5% renewal limit a cap?',
    answer:
      'Not a hard one. WorkWave’s Master Services Agreement limits a renewal increase to 5% unless WorkWave gives notice of different pricing at least 60 days before the term ends. FieldRoutes works the other way: its Terms raise renewal pricing by the greater of 5% or its list prices, so 5% is a floor. FieldPulse may raise prices with 60 days’ notice and states no cap.',
  },
  {
    question: 'Do any alternatives file state pesticide-use reports like PestPac?',
    answer:
      'Our sources do not document California, Arizona or New York pesticide-use reports for any of the six. PestPac documents those reports and an EPA-number chemical database. FieldRoutes lists WDO Inspection Reporting for California Branch 3 as an add-on, which our sources do not describe as a pesticide-use report. Ask each vendor to show the report you file in a demo.',
  },
  {
    question: 'How do I give notice to leave PestPac?',
    answer:
      'WorkWave’s agreement says notice of non-renewal must be emailed to cancel@workwave.com at least 30 days before the term ends, and it counts as received only once WorkWave acknowledges it in writing. Fees are non-refundable and quantities cannot be cut mid-term. You can request a data backup within 30 days after termination, at WorkWave’s then-current fee.',
  },
]

const sources = [
  { name: 'PestPac pricing: Essential, Pro, Premium and Platinum packages (per user, per year, five-user minimum)', url: 'https://www.pestpac.com/pricing', checked: '2026-12-10' },
  { name: 'PestPac home page (pricing FAQ, who it is built for)', url: 'https://www.pestpac.com/', checked: '2026-11-29' },
  { name: 'PestPac chemical tracking (EPA numbers, state reports)', url: 'https://www.pestpac.com/features/chemical-tracking-software', checked: '2026-07-08' },
  { name: 'WorkWave general terms and conditions (last updated January 1, 2025)', url: 'https://www.workwave.com/general-terms-and-conditions', checked: '2026-11-29' },
  { name: 'WorkWave Master Services Agreement (Rev Date 1/1/2025)', url: 'https://documents.workwave.com/workwave/general-terms-and-conditions/workwave-msa_1-1-25_v4.pdf', checked: '2026-11-29' },
  { name: 'WorkWave Payments FAQ', url: 'https://www.workwave.com/fintech/faq', checked: '2026-11-29' },
  { name: 'GorillaDesk pricing (US plans, routes, users, contracts, trial)', url: 'https://gorilladesk.com/pricing/', checked: '2026-11-25' },
  { name: 'GorillaDesk help: Pro plan features and benefits', url: 'https://intercom.help/gorilladesk/en/collections/1383598-pro-plan-features-benefits-v3', checked: '2026-11-25' },
  { name: 'GorillaDesk Terms', url: 'https://gorilladesk.com/terms/', checked: '2026-11-25' },
  { name: 'GorillaDesk home (pest focus, 1 to 20+ technicians)', url: 'https://gorilladesk.com/', checked: '2026-11-25' },
  { name: 'GorillaDesk Material Usage add-on', url: 'https://gorilladesk.com/academy/gorilladesk-training/add-ons/material-usage/', checked: '2026-11-23' },
  { name: 'QuoteIQ pricing (plans, users, trial, financing, FAQ)', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
  { name: 'QuoteIQ help: QuoteIQ Pricing Plans 2026', url: 'https://intercom.help/quoteiq/en/articles/16152075-quoteiq-pricing-plans-2026', checked: '2026-11-28' },
  { name: 'QuoteIQ Terms & Conditions (last updated November 6, 2026)', url: 'https://myquoteiq.com/terms-conditions/', checked: '2026-11-28' },
  { name: 'QuoteIQ Payments Terms of Service (version 2.2)', url: 'https://myquoteiq.com/quoteiq-payments-terms-of-service/', checked: '2026-11-28' },
  { name: 'QuoteIQ home (trades served)', url: 'https://myquoteiq.com/', checked: '2026-11-28' },
  { name: 'Jobber pricing (plans, bands, billing options, renewal, trial)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-03' },
  { name: 'Jobber pest control software', url: 'https://www.getjobber.com/industries/pest-control-software/', checked: '2026-07-08' },
  { name: 'Jobber chemical tracking (registration numbers, target pests)', url: 'https://www.getjobber.com/features/chemical-tracking/', checked: '2026-11-07' },
  { name: 'Jobber help: chemical tracking (select plans, jobber.com only)', url: 'https://help.getjobber.com/en/articles/chemical-tracking/', checked: '2026-11-07' },
  { name: 'Jobber help: route optimization (Connect, Grow, Plus)', url: 'https://help.getjobber.com/en/articles/route-optimization-new-schedule/', checked: '2026-11-19' },
  { name: 'Housecall Pro pricing (plans, users, route optimization and service plans on MAX, contracts)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'Housecall Pro pest control software', url: 'https://www.housecallpro.com/industries/pest-control-software/', checked: '2026-07-08' },
  { name: 'Housecall Pro help: material inventory tracking', url: 'https://help.housecallpro.com/en/articles/7119757-material-inventory-detail-tracking', checked: '2026-11-23' },
  { name: 'FieldRoutes pricing: Growth and Corporate plans', url: 'https://www.fieldroutes.com/company/pricing', checked: '2026-11-28' },
  { name: 'FieldRoutes Terms of Service (last updated June 13, 2025)', url: 'https://www.fieldroutes.com/terms-of-service', checked: '2026-11-28' },
  { name: 'FieldRoutes right to your data', url: 'https://www.fieldroutes.com/company/right-to-your-data', checked: '2026-11-28' },
  { name: 'FieldRoutes pest control software (add-ons)', url: 'https://www.fieldroutes.com/solutions/pest-control-software', checked: '2026-11-28' },
  { name: 'FieldPulse pricing (seat-based, quote only)', url: 'https://www.fieldpulse.com/pricing', checked: '2026-11-24' },
  { name: 'FieldPulse Terms of Service (term, renewal, notice, seats, month-to-month premium, data export)', url: 'https://www.fieldpulse.com/terms-of-service', checked: '2026-11-24' },
  { name: 'FieldPulse pest control solution', url: 'https://www.fieldpulse.com/solutions/field-service-pest-control', checked: '2026-07-08' },
  { name: 'FieldPulse help: route optimization (map-based)', url: 'https://help.fieldpulse.com/scheduling-dispatch/dispatch/route-optimization', checked: '2026-11-24' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'
const TH = 'px-4 py-[14px] text-[12px] font-bold uppercase tracking-[0.06em] text-slate-300 first:pl-[22px]'
const TD = 'px-4 py-[14px] text-[13.5px] text-slate-600 dark:text-slate-300'
const TD1 = 'py-[14px] pl-[22px] pr-4 text-[14px] font-semibold text-slate-900 dark:text-white'
const CARD = 'rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900'

export default function PestPacAlternativesPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/pestpac-alternatives"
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
            PestPac alternatives: <span className="text-orange-400">price on the page or price on a call</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Six pest control options set against PestPac&rsquo;s quote-only packages and WorkWave&rsquo;s contract:
            whether you can see a price first, what the price counts, how long you commit and how renewal works,
            from each vendor&rsquo;s own pages, checked November 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            PestPac publishes no prices: a consultant quotes an Essential, Pro, Premium or Platinum package,
            and WorkWave&rsquo;s agreement defaults to a 12-month term that renews unless you give 30 days&rsquo;
            notice. Four alternatives publish prices with no long contract: <strong>GorillaDesk</strong> (per route,
            from $49 a month), <strong>QuoteIQ</strong> ($29.99 to $699.99 a month with users included),{' '}
            <strong>Jobber</strong> (from $29 billed annually) and <strong>Housecall Pro</strong> (from $59 billed
            annually). Two are quote only with longer default terms: <strong>FieldRoutes</strong> (by active
            customers, two years) and <strong>FieldPulse</strong> (by seat, one year).
          </p>
        </AnswerBlock>

        <section className="mt-12" id="two-groups">
          <h2 className={H2}>Two ways to buy pest control software</h2>
          <p className={SUB}>
            PestPac sits in the quote-only group. Prices are per month as each vendor prints them; QuoteIQ&rsquo;s
            pricing page shows &ldquo;$&rdquo; with no currency code.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            <article className={CARD}>
              <h3 className="text-[17px] font-bold text-slate-900 dark:text-white">Price published before a demo</h3>
              <ul className="mt-3 space-y-2 text-[14px] leading-[1.55] text-slate-600 dark:text-slate-400">
                <li><strong className="text-slate-900 dark:text-white">GorillaDesk</strong>: $49 to $149 for the first route, office users free</li>
                <li><strong className="text-slate-900 dark:text-white">QuoteIQ</strong>: $29.99 for 1 user to $699.99 for 20 users</li>
                <li><strong className="text-slate-900 dark:text-white">Jobber</strong>: $29 for 1 user up to user bands of 5, 10 and 15</li>
                <li><strong className="text-slate-900 dark:text-white">Housecall Pro</strong>: $59 for 1 user, $149 for up to 5, $299 for up to 8</li>
              </ul>
              <p className="mt-3 text-[13px] text-slate-500 dark:text-slate-400">
                You can price your team in a spreadsheet and start a trial without a sales call.
              </p>
            </article>
            <article className={CARD}>
              <h3 className="text-[17px] font-bold text-slate-900 dark:text-white">Price set in a quote and order form</h3>
              <ul className="mt-3 space-y-2 text-[14px] leading-[1.55] text-slate-600 dark:text-slate-400">
                <li><strong className="text-slate-900 dark:text-white">PestPac</strong>: users and features; basis named in the Order Form</li>
                <li><strong className="text-slate-900 dark:text-white">FieldRoutes</strong>: number of active customers, plus usage fees</li>
                <li><strong className="text-slate-900 dark:text-white">FieldPulse</strong>: seats, with extra users billed for the term</li>
              </ul>
              <p className="mt-3 text-[13px] text-slate-500 dark:text-slate-400">
                The order form also sets the term, so get the term, notice date and renewal rule in writing.
              </p>
            </article>
          </div>
        </section>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>PestPac and six alternatives side by side</h2>
          <p className={SUB}>
            Published prices, contract terms and documented pest features only, not a hands-on test. An order form
            can change any default term. Sources and check dates are at the end of this page.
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
              <article key={t.name} className={CARD}>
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
            Stated conflicts: the WorkWave agreement we read is file v4, while WorkWave&rsquo;s terms page links a
            v4a file with the same January 1, 2025 date. FieldRoutes&rsquo; pricing page lists Sentricon, the tech
            mobile app and the customer payment portal on both plans, while its pest page lists them as add-ons.
            QuoteIQ Max includes 20 users for new subscriptions, while its help center says Max subscribers from
            before October 2026 keep 200; and its pricing page names Stripe or Whop for customer financing, while
            its help center names Affirm, Klarna and Afterpay.
          </p>
        </section>

        <div className="prose-body mt-12" id="clauses">
          <h2>PestPac&rsquo;s contract, clause by clause</h2>
          <p>
            WorkWave&rsquo;s Master Services Agreement (Rev Date 1/1/2025) applies to PestPac unless your Order Form
            says otherwise. Here is how each clause lines up with the alternatives&rsquo; published terms.
          </p>

          <h3>Length of the first term</h3>
          <p>
            PestPac: 12 months if the Order Form names no term. FieldRoutes&rsquo; Terms default to two years and
            FieldPulse&rsquo;s to one year. Jobber lets you choose annual prepaid, a 1-year commitment billed monthly
            or no commitment. GorillaDesk, QuoteIQ and Housecall Pro say they have no long-term contract.
          </p>

          <h3>Notice to stop a renewal</h3>
          <p>
            PestPac: at least 30 days before the term ends, emailed to cancel@workwave.com, and it counts only once
            WorkWave acknowledges it in writing. FieldRoutes asks for 90 days&rsquo; written notice to its legal
            department, FieldPulse for 60 days. QuoteIQ says to cancel before your renewal date, Jobber
            subscriptions renew unless set to non-renew, and GorillaDesk monthly plans cancel any time.
          </p>

          <h3>Price at renewal</h3>
          <p>
            PestPac: up to 5% over the prior term, unless WorkWave gives notice of different pricing at least 60 days
            before the term ends, and promotional pricing renews at list price. FieldRoutes sets the greater of 5% or
            its list prices, so 5% is a minimum. FieldPulse may raise prices with 60 days&rsquo; written notice and
            states no cap. QuoteIQ&rsquo;s Terms describe a Price Lock Guarantee while your subscription is
            uninterrupted.
          </p>

          <h3>Cutting users or leaving early</h3>
          <p>
            PestPac: fees are non-refundable, quantities cannot be decreased during the term, and decreasing services
            brings early termination fees. FieldRoutes charges all remaining payments if you end early. FieldPulse
            keeps billed seats the same when users are removed and allows no mid-term exit. Jobber annual prepaid,
            QuoteIQ fees and GorillaDesk payments are non-refundable, but each of the three offers a monthly option
            with no minimum term.
          </p>

          <h3>Your data at the end</h3>
          <p>
            PestPac: a backup on request within 30 days after termination, at WorkWave&rsquo;s then-current fee.
            FieldRoutes need not keep data more than 60 days and offers a self-serve CSV export any time. FieldPulse
            lets you export for 60 days after the subscription ends. QuoteIQ keeps data read-only for 30 days, and
            GorillaDesk may delete it any time after 30 days. Our sources do not document Jobber&rsquo;s or Housecall
            Pro&rsquo;s retention period.
          </p>
          <p>
            For the same clauses across more vendors, see our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>
              field service software contract terms
            </Link>{' '}
            guide.
          </p>
        </div>

        <section className="mt-12" id="routing">
          <h2 className={H2}>Where route optimization sits in each lineup</h2>
          <p className={SUB}>
            Dense recurring routes are central to pest work, and every vendor gates routing differently. Published
            monthly prices only; Jobber and Housecall Pro billed annually.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="tnum w-full min-w-[620px] border-collapse text-left">
              <thead>
                <tr className="bg-slate-900">
                  {['Software', 'First plan or package with route optimization'].map((h) => (
                    <th key={h} className={TH}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {routing.map((r) => (
                  <tr key={r.tool} className="border-t border-slate-100 align-top dark:border-slate-800">
                    <td className={TD1}>{r.tool}</td>
                    <td className={TD}>{r.where}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[13px] text-slate-500 dark:text-slate-400">
            Billing bases differ, so these entry prices are not like for like: GorillaDesk adds a route per
            technician schedule, QuoteIQ and Housecall Pro include a set number of users, and Jobber sells user
            bands. See our <Link href="/guides/route-optimization-software" className={A}>route optimization guide</Link>.
          </p>
        </section>

        <div className="prose-body mt-12">
          <h2 id="alternatives">The six alternatives</h2>

          <h3>GorillaDesk</h3>
          <p>
            <strong>Pricing on the page:</strong> Basic $49, Pro $99 and Growth $149 a month for the first route,
            where a route is one technician&rsquo;s schedule; admin, manager, sales and crew users are free. Routes 2 and 3
            on Basic are $50 each, Pro adds $50 per route, and five or more routes on Growth need a figure from
            GorillaDesk. <strong>Pest work:</strong> it calls itself pest control software for 1 to 20+
            technicians, and its paid Material Usage add-on records EPA registration numbers. Route optimization
            and QuickBooks Online are on Pro. <strong>Commitment:</strong> no contracts or setup fees, a 14-day
            trial with no card, and monthly plans that cancel any time; payments made are not refunded. See{' '}
            <Link href="/pricing/gorilladesk" className={A}>GorillaDesk pricing</Link> and{' '}
            <Link href="/compare/gorilladesk-vs-pestpac" className={A}>GorillaDesk vs PestPac</Link>.
          </p>

          <h3>QuoteIQ</h3>
          <p>
            <strong>Pricing on the page:</strong> five plans with users included, from Essentials at $29.99 (1 user)
            through Beginner $99.99 (2), Pro $199.99 (4) and Elite $299.99 (10) to Max $699.99 (20), plus $25 per
            extra user; yearly billing costs 10 months&rsquo; price. <strong>Pest work:</strong> it lists pest
            control among its trades, with chemical tracking and QuickBooks Online from Pro and route optimization
            on Elite. <strong>Commitment:</strong> month to month with no cancellation fee, renewing automatically;
            the 14-day trial needs a card and converts to a paid plan, fees are non-refundable, and its card fee is
            3.9% plus $0.30. See <Link href="/pricing/quoteiq" className={A}>QuoteIQ pricing</Link> and{' '}
            <Link href="/compare/quoteiq-alternatives" className={A}>QuoteIQ alternatives</Link>.
          </p>

          <h3>Jobber</h3>
          <p>
            <strong>Pricing on the page:</strong> Core $29 for one user billed annually ($49 with no commitment),
            Connect $99 for one user or $149 for 5 users, with bands of 5, 10 and 15 users.{' '}
            <strong>Pest work:</strong> a generalist with a pest control page; its chemical tracking records
            registration numbers and target pests on select plans, entered on jobber.com rather than the mobile app,
            and route optimization starts on Connect. <strong>Commitment:</strong> choose annual prepaid
            (non-refundable), a 1-year commitment billed monthly, or no commitment; all renew unless set to
            non-renew, and the 14-day trial needs no card. See{' '}
            <Link href="/pricing/jobber" className={A}>Jobber pricing</Link> and{' '}
            <Link href="/compare/jobber-alternatives" className={A}>Jobber alternatives</Link>.
          </p>

          <h3>Housecall Pro</h3>
          <p>
            <strong>Pricing on the page:</strong> Basic $59 (1 user), Essentials $149 (up to 5) and MAX $299 (up
            to 8, then $35 per extra user), billed annually; $79, $189 and $329 month to month.{' '}
            <strong>Pest work:</strong> a generalist with a pest control page; route optimization and Recurring
            Service Plans are on MAX, and its material reports show quantities without EPA fields. QuickBooks
            Online starts on Essentials, and its plan data lists Desktop there too. <strong>Commitment:</strong> no
            long-term contract and a 14-day trial. See{' '}
            <Link href="/pricing/housecall-pro" className={A}>Housecall Pro pricing</Link> and{' '}
            <Link href="/compare/housecall-pro-alternatives" className={A}>Housecall Pro alternatives</Link>.
          </p>

          <h3>FieldRoutes</h3>
          <p>
            <strong>Pricing on the page:</strong> none; Growth and Corporate both say Request Pricing, and the
            subscription is based on the number of active customers rather than users. Its Terms list usage
            charges on top, such as $0.05 per 160 characters of text, as of December 1, 2023.{' '}
            <strong>Pest work:</strong> built mainly for pest control, with pesticide and chemical inventory and
            add-ons including Sentricon and WDO Inspection Reporting for California Branch 3.{' '}
            <strong>Commitment:</strong> no free trial, a two-year initial term unless the Order Form says
            otherwise, one-year renewals with 90 days&rsquo; notice, and a fee equal to all remaining payments if
            you end early. See <Link href="/pricing/fieldroutes" className={A}>FieldRoutes pricing</Link>,{' '}
            <Link href="/compare/fieldroutes-vs-pestpac" className={A}>FieldRoutes vs PestPac</Link> and{' '}
            <Link href="/compare/fieldroutes-alternatives" className={A}>FieldRoutes alternatives</Link>.
          </p>

          <h3>FieldPulse</h3>
          <p>
            <strong>Pricing on the page:</strong> none; it is seat-based and quoted, with add-ons also priced on
            request. <strong>Pest work:</strong> a pest control page with monthly and seasonal service
            agreements, chemicals tracked per visit and treatment-log checklists, plus QuickBooks Online and
            Desktop 2024 or newer on Windows. <strong>Commitment:</strong> a demo rather than a trial, a one-year
            term renewing unless you give 60 days&rsquo; notice, no mid-term exit, and month to month only at a
            premium of up to 50%. See <Link href="/pricing/fieldpulse" className={A}>FieldPulse pricing</Link>.
          </p>

          <p>
            For how these tools handle recurring treatments, chemical records and state reports, see our{' '}
            <Link href="/by-industry/pest-control" className={A}>pest control software guide</Link>, and for spray
            programs the <Link href="/by-industry/mosquito-control" className={A}>mosquito control guide</Link>.
          </p>

          <h2 id="before">Before you move off PestPac</h2>
          <ul>
            <li>Find the term end date on your Order Form, then email cancel@workwave.com at least 30 days before it and keep WorkWave&rsquo;s written acknowledgment.</li>
            <li>Plan the move for renewal: quantities cannot drop mid-term, and decreasing services brings early termination fees.</li>
            <li>If you use WorkWave Payments, budget for its $500 early termination fee and $3,000 per card token migration request.</li>
            <li>Request your data backup within 30 days after termination; WorkWave charges its then-current fee for it.</li>
            <li>If you file California, Arizona or New York pesticide-use reports, have the new vendor produce one in a demo.</li>
            <li>Count technicians, logins and active customers, so per-route, per-user and per-customer quotes compare fairly.</li>
          </ul>
          <p>
            Read the full WorkWave clause list in <Link href="/pricing/pestpac" className={A}>PestPac pricing</Link>,
            and check accounting fit in <Link href="/quickbooks" className={A}>FSM software that works with QuickBooks</Link>.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            PestPac is the option here that documents state pesticide-use reports, and it is sold by quote with a
            12-month default term. If you want a price before a demo and no long contract, compare GorillaDesk (per
            route) and QuoteIQ (users bundled), or the generalists Jobber and Housecall Pro. If a quote is fine,
            FieldRoutes prices by active customers on a two-year default term and FieldPulse by seat on a one-year
            term.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/pricing/pestpac" className="text-orange-600 hover:text-orange-800">PestPac pricing →</Link>
            <Link href="/compare/gorilladesk-vs-pestpac" className="text-orange-600 hover:text-orange-800">GorillaDesk vs PestPac →</Link>
            <Link href="/compare/fieldroutes-vs-pestpac" className="text-orange-600 hover:text-orange-800">FieldRoutes vs PestPac →</Link>
            <Link href="/compare/gorilladesk-alternatives" className="text-orange-600 hover:text-orange-800">GorillaDesk alternatives →</Link>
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
