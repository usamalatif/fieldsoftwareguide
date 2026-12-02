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
 * /compare/service-autopilot-alternatives: targets "service autopilot alternatives" and "service
 * autopilot competitors". No GSC data for this topic yet. Pricing detail stays on
 * /pricing/service-autopilot.
 *
 * Service Autopilot facts reuse /pricing/service-autopilot and the b26 research notes (pricing page
 * and credit card processing page, checked 2026-11-29). Its Terms of Service page returned only a
 * navigation index and its help center pages failed, so no contract clause is stated: term, renewal,
 * notice, refunds, governing law and data after cancellation are "not documented".
 * Alternatives: Jobber from /pricing/jobber (2026-11-03) plus route optimization, industries list
 * and online booking from /by-industry/landscaping and /by-industry/cleaning (2026-11-19 to
 * 2026-11-21) and chemical tracking from /compare/gorilladesk-alternatives (2026-11-07); Housecall
 * Pro from /pricing/housecall-pro (2026-10-24) plus MAX-only routing and home cleaning templates
 * from /by-industry/landscaping and /by-industry/cleaning (2026-11-19 to 2026-11-21); QuoteIQ from
 * /pricing/quoteiq and b23 notes (2026-11-28); GorillaDesk from /pricing/gorilladesk (2026-11-25);
 * Markate from /pricing/markate and b26 notes (2026-11-29); FieldRoutes from /pricing/fieldroutes
 * and b23 notes (2026-11-28). No new fetches.
 * Conflicts, stated on the page where they matter: Service Autopilot's Elite card lists QuickBooks,
 * two-way texting and other items as included while its chart marks those rows "Call for Pricing";
 * Markate's pricing FAQ says "no contract" while its terms auto-renew; FieldRoutes' pricing page
 * lists the tech app and payment portal on both plans while its pest page lists them as add-ons
 * (left to /pricing/fieldroutes; this page only says QuickBooks Online is listed as an add-on).
 * Not used: Service Autopilot's "Most popular" label, the Xplor master terms PDF (never names
 * Service Autopilot), search snippets about Service Autopilot renewal or notice, QuoteIQ's
 * countdown offer and promo code, third-party prices, ratings, and any vendor's claims about
 * another. Cost rows are arithmetic on published prices and match login counts only, not
 * features. Nothing tested hands-on.
 */

const PATH = '/compare/service-autopilot-alternatives'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Service Autopilot Alternatives (2026): 6 Tools by Pricing Model'
const DESCRIPTION =
  'Six Service Autopilot alternatives for lawn, landscaping and cleaning crews, compared on how each charges, published prices, routing and contract terms.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/service-autopilot-alternatives',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'Service Autopilot alternatives', href: PATH },
]

type Tool = {
  name: string
  price: string
  model: string
  trade: string
  routing: string
  quickbooks: string
  terms: string
}

const tools: Tool[] = [
  {
    name: 'Service Autopilot (for reference)',
    price: 'Startup $49, Pro $199, Pro Plus $499 on annual rates, each plus a sign-up fee (amount not published); Elite quote only',
    model: 'Plan with included licenses: 1 office user (2 on Elite) and 1, 2, 5 or 8 mobile licenses; extra license price not published',
    trade: 'Chemical tracking and snow dispatch from Pro',
    routing: 'From Pro',
    quickbooks: 'QuickBooks integration marked “Call for Pricing” in its chart; listed on the Elite card',
    terms: 'Demo, no free trial listed; contract length, renewal and notice not documented',
  },
  {
    name: 'Jobber',
    price: 'Core $29 (1 user) billed annually, $49 no commitment; Connect $99 (1 user), $149 (5 users) billed annually',
    model: 'Plan and user band (1, 5, 10, 15 users); extra users $29',
    trade: 'Lists landscaping, lawn care and cleaning among its industries; online booking on every plan',
    routing: 'Connect, Grow and Plus (run on the web app)',
    quickbooks: 'QuickBooks Online and Xero from Connect; no Desktop listed',
    terms: '14 days, no card; no-commitment monthly option; annual prepaid non-refundable; all plans auto-renew',
  },
  {
    name: 'Housecall Pro',
    price: 'Basic $59 (1 user), Essentials $149 (up to 5), MAX $299 (up to 8) billed annually',
    model: 'Plan and user limit; $35 per extra user on MAX',
    trade: 'Default job templates for home cleaning; Recurring Service Plans on MAX',
    routing: 'MAX only; reorders one technician’s day',
    quickbooks: 'QuickBooks Online from Essentials; plan data also lists Desktop on Essentials',
    terms: '14-day trial; pricing FAQ says no long-term contracts',
  },
  {
    name: 'QuoteIQ',
    price: 'Essentials $29.99 (1 user) to Max $699.99 (20 users) a month; yearly is 12 months for the price of 10',
    model: 'Plan with included users (1, 2, 4, 10 or 20); $25 per extra user',
    trade: 'Lists lawn care, landscaping, irrigation, pressure washing and window cleaning; satellite measuring from Beginner, chemical tracking on Pro',
    routing: 'Elite ($299.99, 10 users)',
    quickbooks: 'QuickBooks Online from Pro',
    terms: '14 days, card required; month to month, auto-renews; fees non-refundable',
  },
  {
    name: 'GorillaDesk',
    price: 'Basic $49, Pro $99, Growth $149 for the first route',
    model: 'Per route (one technician’s schedule); office and crew users free',
    trade: 'Pest control software with templates for lawn care, landscaping, cleaning and other trades',
    routing: 'Pro and Growth',
    quickbooks: 'QuickBooks Online on Pro',
    terms: '14 days, no card; no setup fees, no contracts; payments not refunded',
  },
  {
    name: 'Markate',
    price: '$49.95 a month, or $45.95 a month billed yearly ($551.40), plus $5 per active employee',
    model: 'Base price per account plus $5 a month per active employee',
    trade: 'Lists cleaning, pressure washing, window and carpet cleaning, maid and janitorial, landscaping, tree services and snow plowing',
    routing: 'Not documented',
    quickbooks: 'A QuickBooks integration in the base price (Online or Desktop not stated)',
    terms: '14 days, no card; FAQ says no contract, terms auto-renew; no refunds',
  },
  {
    name: 'FieldRoutes',
    price: 'Not published (Growth and Corporate: “Request Pricing”)',
    model: 'Monthly subscription based on number of active customers',
    trade: 'Mainly pest control, with a lawn care page listing routing, a scheduler and autopay',
    routing: 'Listed on both plans; terms list $0.50 per route optimized per technician (as of December 1, 2023)',
    quickbooks: 'QuickBooks Online listed as an add-on on its pest control page',
    terms: 'Demo, no trial; two-year initial term, renews yearly, 90 days’ notice',
  },
]

const cols: { key: keyof Omit<Tool, 'name'>; label: string }[] = [
  { key: 'price', label: 'Published price (per month)' },
  { key: 'model', label: 'How it charges' },
  { key: 'trade', label: 'Lawn, landscape and cleaning fit (documented)' },
  { key: 'routing', label: 'Route optimization' },
  { key: 'quickbooks', label: 'QuickBooks' },
  { key: 'terms', label: 'Trial and terms' },
]

const costs: { tool: string; small: string; larger: string }[] = [
  {
    tool: 'Service Autopilot',
    small: 'Pro: $199 + sign-up fee (1 office user, 2 mobile licenses)',
    larger: 'Pro Plus: $499 + sign-up fee (1 office user, 5 mobile licenses)',
  },
  {
    tool: 'Jobber',
    small: 'Connect, 5-user band: $149 billed annually ($199 no commitment)',
    larger: 'Connect, 10-user band: $229 billed annually ($299 no commitment)',
  },
  {
    tool: 'Housecall Pro',
    small: 'MAX (up to 8): $299 billed annually; Essentials $149 has no route optimization',
    larger: 'MAX (up to 8): $299 billed annually',
  },
  {
    tool: 'QuoteIQ',
    small: 'Elite (10 users): $299.99; Essentials + 2 extra users, $79.99, has no route optimization',
    larger: 'Elite (10 users): $299.99',
  },
  {
    tool: 'GorillaDesk',
    small: 'Pro, 1 route: $99; 2 routes: $149',
    larger: 'Pro, 2 routes: $149; 3 routes: $199',
  },
  {
    tool: 'Markate',
    small: '$49.95 + (2 × $5) = $59.95 monthly billing; route optimization not documented',
    larger: '$49.95 + (5 × $5) = $74.95 monthly billing',
  },
]

const faqs = [
  {
    question: 'What is the best Service Autopilot alternative?',
    answer:
      'It depends on how you want to be billed. Jobber and Housecall Pro sell plans by user band or user limit with published prices. QuoteIQ includes a set number of users per plan and lists lawn, landscaping and window cleaning trades. GorillaDesk charges per route with free office and crew users. Markate charges a base price plus $5 per active employee and lists many cleaning trades. FieldRoutes is quote only, priced by active customers, and is mainly for pest control and lawn care.',
  },
  {
    question: 'Is there a cheaper alternative to Service Autopilot?',
    answer:
      'On published prices, several tools cost less for the same number of logins, but the features differ. For one office user and two crew logins with route optimization, Service Autopilot Pro is $199 a month on annual rates plus an unpublished sign-up fee, against $149 for Jobber’s 5-user Connect band billed annually and $99 to $149 for GorillaDesk Pro with one or two routes. Housecall Pro MAX ($299 billed annually) and QuoteIQ Elite ($299.99), where their route optimization starts, cost more.',
  },
  {
    question: 'Which Service Autopilot alternatives include route optimization?',
    answer:
      'Service Autopilot lists route optimization from Pro. Among the alternatives, Jobber has it on Connect, Grow and Plus, Housecall Pro on MAX, QuoteIQ on Elite and GorillaDesk on Pro and Growth. FieldRoutes lists it on both plans, and its terms list a usage charge of $0.50 per route optimized per technician. Markate’s pricing page does not list route optimization.',
  },
  {
    question: 'Which alternatives track chemicals for lawn treatments?',
    answer:
      'Service Autopilot lists chemical tracking from Pro. QuoteIQ lists chemical tracking on Pro, Jobber documents chemical tracking with registration numbers on select plans, and GorillaDesk records EPA numbers through its paid Material Usage add-on. Housecall Pro and Markate do not document it in our sources.',
  },
  {
    question: 'What are Service Autopilot’s contract terms?',
    answer:
      'Not documented. Its pricing page says all pricing is based on annual subscription rates and that downgrades take effect at the end of your contract period, but it does not state the contract length. When we checked, its Terms of Service page returned no terms text and its help center pages did not load, so ask for the term, renewal, notice and sign-up fee in writing.',
  },
  {
    question: 'Which alternatives do not require a long contract?',
    answer:
      'GorillaDesk says there are no contracts, Housecall Pro says it does not require long-term contracts, QuoteIQ says all plans are month to month, and Jobber offers a no-commitment monthly option. Markate says there is no contract, though its terms renew plans automatically until cancelled. FieldRoutes’ terms set a two-year initial term with 90 days’ notice before renewal and a termination fee equal to the remaining payments.',
  },
]

const sources = [
  { name: 'Service Autopilot pricing (plans, licenses, chart, FAQ)', url: 'https://www.serviceautopilot.com/pricing/', checked: '2026-11-29' },
  { name: 'Service Autopilot credit card processing (Xplor Pay)', url: 'https://www.serviceautopilot.com/credit-card-processing/', checked: '2026-11-29' },
  { name: 'Service Autopilot Terms of Service (no terms text returned)', url: 'https://www.serviceautopilot.com/terms-of-service/', checked: '2026-11-29' },
  { name: 'Jobber pricing (plans, bands, billing options, trial, QuickBooks, online booking)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
  { name: 'Jobber home (industries list includes landscaping, lawn care and cleaning)', url: 'https://www.getjobber.com/', checked: '2026-11-21' },
  { name: 'Jobber help: route optimization (Connect, Grow, Plus)', url: 'https://help.getjobber.com/en/articles/route-optimization-new-schedule/', checked: '2026-11-19' },
  { name: 'Jobber help: chemical tracking (select plans)', url: 'https://help.getjobber.com/en/articles/chemical-tracking/', checked: '2026-11-07' },
  { name: 'Housecall Pro pricing (plans, users, plan data, Recurring Service Plans on MAX, FAQ)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'Housecall Pro help: optimize by drive time (MAX)', url: 'https://help.housecallpro.com/en/articles/14093813-optimize-by-drive-time', checked: '2026-11-21' },
  { name: 'Housecall Pro help: job templates (home cleaning)', url: 'https://help.housecallpro.com/en/articles/9101271-using-job-templates', checked: '2026-11-21' },
  { name: 'QuoteIQ pricing (plans, users, features, trial)', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
  { name: 'QuoteIQ help: QuoteIQ Pricing Plans 2026', url: 'https://intercom.help/quoteiq/en/articles/16152075-quoteiq-pricing-plans-2026', checked: '2026-11-28' },
  { name: 'QuoteIQ Terms & Conditions (renewal, refunds)', url: 'https://myquoteiq.com/terms-conditions/', checked: '2026-11-28' },
  { name: 'QuoteIQ Payments Terms of Service (version 2.2, card fee)', url: 'https://myquoteiq.com/quoteiq-payments-terms-of-service/', checked: '2026-11-28' },
  { name: 'QuoteIQ home (trades served)', url: 'https://myquoteiq.com/', checked: '2026-11-28' },
  { name: 'GorillaDesk pricing (US plans, routes, users, trial)', url: 'https://gorilladesk.com/pricing/', checked: '2026-11-25' },
  { name: 'GorillaDesk help: Pro plan features and benefits', url: 'https://intercom.help/gorilladesk/en/collections/1383598-pro-plan-features-benefits-v3', checked: '2026-11-25' },
  { name: 'GorillaDesk Terms', url: 'https://gorilladesk.com/terms/', checked: '2026-11-25' },
  { name: 'GorillaDesk home (pest focus, trade templates)', url: 'https://gorilladesk.com/', checked: '2026-11-25' },
  { name: 'GorillaDesk Material Usage add-on', url: 'https://gorilladesk.com/academy/gorilladesk-training/add-ons/material-usage/', checked: '2026-11-23' },
  { name: 'Markate pricing (plans, billing, add-ons, FAQ)', url: 'https://www.markate.com/pricing', checked: '2026-11-29' },
  { name: 'Markate home (trades served, 14-day trial)', url: 'https://www.markate.com/', checked: '2026-11-29' },
  { name: 'Markate Terms and Conditions (updated March 2025)', url: 'https://www.markate.com/terms-and-conditions', checked: '2026-11-29' },
  { name: 'FieldRoutes pricing: Growth and Corporate plans', url: 'https://www.fieldroutes.com/company/pricing', checked: '2026-11-28' },
  { name: 'FieldRoutes Terms of Service (last updated June 13, 2025)', url: 'https://www.fieldroutes.com/terms-of-service', checked: '2026-11-28' },
  { name: 'FieldRoutes pest control software (add-ons)', url: 'https://www.fieldroutes.com/solutions/pest-control-software', checked: '2026-11-28' },
  { name: 'FieldRoutes lawn care software', url: 'https://www.fieldroutes.com/solutions/lawn-care-software', checked: '2026-11-28' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'
const TH = 'px-4 py-[14px] text-[12px] font-bold uppercase tracking-[0.06em] text-slate-300 first:pl-[22px]'
const TD = 'px-4 py-[14px] text-[13.5px] text-slate-600 dark:text-slate-300'
const TD1 = 'py-[14px] pl-[22px] pr-4 text-[14px] font-semibold text-slate-900 dark:text-white'

export default function ServiceAutopilotAlternativesPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/service-autopilot-alternatives"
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
            Service Autopilot alternatives: <span className="text-orange-400">six tools compared by how they charge</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            For lawn care, landscaping and cleaning businesses: how six field service tools compare with Service
            Autopilot&rsquo;s license plans and sign-up fee on billing basis, published prices, routing and terms,
            from each vendor&rsquo;s own pages, checked November 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="November 2026">
          <p>
            Service Autopilot sells plans with a fixed number of licenses, Startup $49, Pro $199 and Pro Plus $499 a
            month on annual rates, each plus a sign-up fee it does not publish, and its contract terms are not
            documented. <strong>Jobber</strong> (from $29 billed annually) and <strong>Housecall Pro</strong> (from
            $59 billed annually) price by user band or user limit. <strong>QuoteIQ</strong> ($29.99 to $699.99 a
            month) includes 1 to 20 users per plan. <strong>GorillaDesk</strong> charges per route with free office
            and crew users, <strong>Markate</strong> charges $49.95 a month plus $5 per active employee, and{' '}
            <strong>FieldRoutes</strong> is quote only, priced by active customers.
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="pricing-models">Four ways these tools charge</h2>
          <ul>
            <li><strong>Plans with licenses and a sign-up fee</strong>: Service Autopilot. Each plan includes one office user (two on Elite) and one, two, five or eight mobile licenses. The sign-up fee and extra-license price are not published.</li>
            <li><strong>Plans by user band or user count</strong>: Jobber (1, 5, 10 or 15 users), Housecall Pro (1, up to 5, up to 8) and QuoteIQ (1, 2, 4, 10 or 20 users, then $25 per extra user).</li>
            <li><strong>Per route or per employee</strong>: GorillaDesk charges per technician&rsquo;s schedule with office and crew users free; Markate charges a base price plus $5 for each active employee.</li>
            <li><strong>Quote only</strong>: FieldRoutes bases its monthly subscription on the number of active customers. Service Autopilot&rsquo;s Elite plan is also quote only.</li>
          </ul>
          <p>
            Count your office users, crew logins, trucks and active customers before you compare, because the same
            team can land in very different price tiers under each model. Full Service Autopilot plan detail is on{' '}
            <Link href="/pricing/service-autopilot" className={A}>Service Autopilot pricing</Link>.
          </p>
        </div>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Service Autopilot alternatives compared</h2>
          <p className={SUB}>
            Published prices and documented features only, not a hands-on test. Prices are per month in dollars as
            each vendor prints them; Service Autopilot&rsquo;s page does not name its currency and says it serves the
            US and Canada. Sources and check dates are at the end of this page.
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
            Service Autopilot&rsquo;s Elite plan card lists QuickBooks integration, two-way texting and the client
            portal as included, while its comparison chart marks those rows &ldquo;Call for Pricing&rdquo;; ask which
            apply to your plan.
          </p>
        </section>

        <section className="mt-12" id="costs">
          <h2 className={H2}>What two lawn crews would pay</h2>
          <p className={SUB}>
            Arithmetic on published monthly prices (Jobber and Housecall Pro billed annually, Service Autopilot on
            its annual rates), matching login counts only, not features. Before sign-up fees, add-ons, texts and card
            fees. Not a quote. FieldRoutes publishes no prices.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="tnum w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="bg-slate-900">
                  {['Tool', '1 office user + 2 crew logins, routing', '1 office user + 5 crew logins'].map((h) => (
                    <th key={h} className={TH}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {costs.map((r) => (
                  <tr key={r.tool} className="border-t border-slate-100 align-top dark:border-slate-800">
                    <td className={TD1}>{r.tool}</td>
                    <td className={TD}>{r.small}</td>
                    <td className={TD}>{r.larger}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[13px] text-slate-500 dark:text-slate-400">
            Service Autopilot Pro Plus also adds automations, so the larger row is not feature for feature.
            GorillaDesk depends on routes, not logins: crews riding in one truck share a route, and Pro is $99 plus
            $50 per added route. Markate&rsquo;s page does not say whether the owner login is included in the base
            price or billed as an employee.
          </p>
        </section>

        <div className="prose-body mt-12">
          <h2 id="alternatives">The alternatives</h2>

          <h3>Jobber</h3>
          <p>
            <strong>What differs:</strong> Jobber publishes every band price and offers three billing options: annual
            prepaid, a 1-year commitment billed monthly, or no commitment. Core is $29 for one user billed annually,
            and Connect, where route optimization, automatic payments and QuickBooks Online start, is $99 for one
            user or $149 for five. It lists landscaping, lawn care and cleaning among its industries and includes
            online booking on every plan. <strong>Watch for:</strong> office users count toward the band, annual
            prepaid is non-refundable, and QuickBooks Desktop is not listed. See{' '}
            <Link href="/pricing/jobber" className={A}>Jobber pricing</Link>,{' '}
            <Link href="/compare/jobber-alternatives" className={A}>Jobber alternatives</Link> and{' '}
            <Link href="/compare/jobber-vs-markate" className={A}>Jobber vs Markate</Link>.
          </p>

          <h3>Housecall Pro</h3>
          <p>
            <strong>What differs:</strong> three published plans by user limit, Basic $59 for one user, Essentials
            $149 for up to 5 and MAX $299 for up to 8, billed annually ($79, $189 and $329 month to month), and a
            pricing FAQ that says it does not require long-term contracts. It creates default job templates when you
            pick home cleaning as your industry. <strong>Watch for:</strong> route optimization and Recurring
            Service Plans are on MAX only, and its route optimization reorders one technician&rsquo;s day without
            moving jobs to other days. See{' '}
            <Link href="/pricing/housecall-pro" className={A}>Housecall Pro pricing</Link> and{' '}
            <Link href="/compare/housecall-pro-alternatives" className={A}>Housecall Pro alternatives</Link>.
          </p>

          <h3>QuoteIQ</h3>
          <p>
            <strong>What differs:</strong> like Service Autopilot, each plan includes a set number of users, but
            QuoteIQ publishes the price of every plan and of extra users ($25 each). It lists lawn care,
            landscaping, irrigation, pressure washing and window cleaning among its trades, with satellite measuring
            from Beginner and chemical tracking on Pro. There is no setup fee listed for the plans, a 14-day trial
            and month-to-month billing. <strong>Watch for:</strong> route optimization starts on Elite ($299.99 for
            10 users), the trial needs a card, fees are non-refundable, and its card processing fee is 3.9% plus
            $0.30. See <Link href="/pricing/quoteiq" className={A}>QuoteIQ pricing</Link> and{' '}
            <Link href="/compare/quoteiq-alternatives" className={A}>QuoteIQ alternatives</Link>.
          </p>

          <h3>GorillaDesk</h3>
          <p>
            <strong>What differs:</strong> GorillaDesk charges per route rather than per license: Basic $49, Pro $99
            and Growth $149 for the first route, with admin, manager, sales and crew users free. Route optimization
            and QuickBooks Online are on Pro. It calls itself pest control software and lists templates for lawn
            care, landscaping and cleaning. It lists no setup fees and no contracts. <strong>Watch for:</strong>{' '}
            every technician on their own schedule is another paid route, payments already made are not refunded,
            and pricing for five or more routes on Growth means asking GorillaDesk. See{' '}
            <Link href="/pricing/gorilladesk" className={A}>GorillaDesk pricing</Link> and{' '}
            <Link href="/compare/gorilladesk-alternatives" className={A}>GorillaDesk alternatives</Link>.
          </p>

          <h3>Markate</h3>
          <p>
            <strong>What differs:</strong> one base price of $49.95 a month, or $45.95 a month billed yearly, plus
            $5 a month per active employee, with no setup fee listed and data migration included. Its trades list
            leans to cleaning (pressure washing, window and carpet cleaning, maid and janitorial) and also names
            landscaping, tree services and snow plowing. <strong>Watch for:</strong> online booking, the customer
            portal and a business phone number are $10-a-month add-ons, route optimization is not listed, and while
            its FAQ says &ldquo;no contract,&rdquo; its terms renew plans automatically with no refunds. See{' '}
            <Link href="/pricing/markate" className={A}>Markate pricing</Link>.
          </p>

          <h3>FieldRoutes</h3>
          <p>
            <strong>What differs:</strong> FieldRoutes prices by active customers rather than users, is built mainly
            for pest control and has a lawn care page listing routing, a drag-and-drop scheduler and autopay. Its
            terms are fully documented: a two-year initial term, yearly renewal unless you give 90 days&rsquo;
            notice, renewal pricing up by the greater of 5% or its list prices, and a termination fee equal to the
            remaining payments. <strong>Watch for:</strong> no published price or free trial, and usage charges such
            as $0.05 per 160 characters of text and $0.50 per route optimized per technician (stated as of December 1, 2023). See{' '}
            <Link href="/pricing/fieldroutes" className={A}>FieldRoutes pricing</Link>,{' '}
            <Link href="/compare/fieldroutes-alternatives" className={A}>FieldRoutes alternatives</Link> and{' '}
            <Link href="/compare/gorilladesk-vs-fieldroutes" className={A}>GorillaDesk vs FieldRoutes</Link>.
          </p>

          <p>
            Landscape-specific platforms also exist. Our{' '}
            <Link href="/by-industry/landscaping" className={A}>landscaping software guide</Link> covers LMN and
            Aspire, and the <Link href="/by-industry/cleaning" className={A}>cleaning software guide</Link> covers
            maid and janitorial tools. If routing is the main need, see the{' '}
            <Link href="/guides/route-optimization-software" className={A}>route optimization guide</Link>.
          </p>

          <h2 id="contract">Service Autopilot&rsquo;s contract terms are not documented</h2>
          <p>
            Service Autopilot&rsquo;s pricing page says &ldquo;All pricing is based on annual subscription
            rates&rdquo; and that downgrades take effect &ldquo;at the end of your contract period,&rdquo; but it
            does not state the contract length. When we checked on November 29, 2026, its Terms of Service page
            returned only site navigation and its help center pages did not load, so we cannot report its renewal,
            notice, price-increase, refund or data-export terms. Every alternative above publishes at least some of
            these, so you can compare them clause by clause once you have Service Autopilot&rsquo;s order form.
          </p>

          <h2 id="switching">Before you switch</h2>
          <ul>
            <li>Ask Service Autopilot for your contract end date, renewal and notice terms in writing, since they are not published.</li>
            <li>Count office users, crew logins, trucks and active customers so you can compare license, user-band, per-route, per-employee and per-customer prices fairly.</li>
            <li>Export customers, recurring jobs, chemical records and invoices before your access ends.</li>
            <li>Check the new tool&rsquo;s term: FieldRoutes defaults to two years, while GorillaDesk, Housecall Pro and QuoteIQ say they need no long-term contract and Jobber offers a no-commitment option.</li>
            <li>Set up one real route with a skipped rain day and check how each tool handles it.</li>
          </ul>
          <p>
            Check accounting fit in <Link href="/quickbooks" className={A}>FSM software that works with QuickBooks</Link>,
            and read our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>field service software contract terms guide</Link>{' '}
            before you sign.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            Service Autopilot bundles licenses into annual-rate plans with an unpublished sign-up fee and
            undocumented contract terms. Look at Jobber or Housecall Pro for published user-band prices, QuoteIQ for
            lawn and exterior trades with users included per plan, GorillaDesk if you have more office staff than
            trucks, Markate for cleaning crews priced per employee, and FieldRoutes if you want per-customer pricing
            and accept a two-year term.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/pricing/service-autopilot" className="text-orange-600 hover:text-orange-800">Service Autopilot pricing →</Link>
            <Link href="/by-industry/landscaping" className="text-orange-600 hover:text-orange-800">Landscaping software →</Link>
            <Link href="/compare/quoteiq-alternatives" className="text-orange-600 hover:text-orange-800">QuoteIQ alternatives →</Link>
            <Link href="/compare/jobber-vs-markate" className="text-orange-600 hover:text-orange-800">Jobber vs Markate →</Link>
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
