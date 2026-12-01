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
 * /compare/fieldroutes-vs-service-autopilot: targets "fieldroutes vs service autopilot". No GSC data
 * for this topic yet.
 *
 * FieldRoutes facts reuse /pricing/fieldroutes and the b23 research notes: pricing page, Terms of
 * Service (last updated June 13, 2025), payments, Right to Your Data, pest control and lawn care
 * pages, all checked 2026-11-28; the chemical usage statements come from a FieldRoutes blog post
 * (April 2024) as used on /guides/pesticide-application-record-software (checked 2026-11-30), only
 * for what FieldRoutes says about its own product. Service Autopilot facts reuse
 * /pricing/service-autopilot and the b26 research notes: pricing page and credit card processing
 * page, checked 2026-11-29. Its Terms of Service page returned no terms text, so its contract
 * length, renewal, notice, price-increase, refund, governing-law and data terms are "Not
 * documented"; the Xplor master terms PDF never names Service Autopilot and is not used. Service
 * Autopilot's page shows "$" and says it serves the US and Canada without naming the currency;
 * FieldRoutes' Terms say fees are in U.S. Dollars. Conflicts, stated on the page: FieldRoutes'
 * pricing page lists Sentricon, the tech mobile app and the customer payment portal on both plans
 * while its pest control page lists them as add-ons; Service Autopilot's Elite card lists two-way
 * texting, QuickBooks integration, client portal, Smart Maps, email integration and Accelerate as
 * included while its chart marks those rows "Call for Pricing". Deliberately not used: any cost
 * arithmetic involving FieldRoutes (no prices published), FieldRoutes' PCT Top 100 claim, the
 * "Most popular" tag on a Service Autopilot plan, search snippets about Service Autopilot renewal
 * or license removal, any vendor's claims about the other, review sites, third-party price
 * estimates and any statement of chemical record rules in our own voice. Service Autopilot
 * 12-month figures are arithmetic on its listed monthly rates. Nothing tested hands-on.
 */

const PATH = '/compare/fieldroutes-vs-service-autopilot'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'FieldRoutes vs Service Autopilot (2026): Quote-Only vs Plan Pricing'
const DESCRIPTION =
  'FieldRoutes is quote-only, priced by active customers, with a two-year default term. Service Autopilot lists $49 to $499 a month plus a sign-up fee.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/fieldroutes-vs-service-autopilot',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'FieldRoutes vs Service Autopilot', href: PATH },
]

const rows: { feature: string; fr: string; sa: string }[] = [
  { feature: 'What you pay for', fr: 'Active customers: “the monthly subscription is based on the number of active customers”; how they are counted is not documented', sa: 'A plan with a fixed set of licenses; prices are not labelled per user' },
  { feature: 'Published prices', fr: 'Not published: Growth and Corporate both say “Request Pricing”', sa: 'Startup $49, Pro $199, Pro Plus $499 a month, “based on annual subscription rates”; Elite “Contact for pricing”' },
  { feature: 'Plans and licenses', fr: 'Growth (“Ideal for small businesses”) and Corporate (“Perfect for scaling”), same feature list on the pricing page; no user count stated', sa: 'Office users 1, 1, 1 and 2; mobile licenses 1, 2, 5 and 8 (Startup to Elite); extra license price not published' },
  { feature: 'One-time fees and trial', fr: 'Onboarding billed on time and materials or per project, no amount published; no free trial, a demo instead', sa: 'Sign-up fee on every priced plan, amount not published; no free trial on the pricing page, a demo instead' },
  { feature: 'Trade focus (as documented)', fr: 'Pest control first, with a lawn care page listing routing, a scheduler and autopay', sa: 'Chemical tracking and snow dispatch listed from Pro, features aimed at lawn and snow work' },
  { feature: 'Route optimization', fr: 'Listed on both plans; usage charge of $0.50 per route optimized per technician (as of December 1, 2023, subject to revision)', sa: 'From Pro, with the dispatch calendar and multi-day jobs; Smart Maps and FleetSharp GPS marked “Call for Pricing”' },
  { feature: 'Scheduling and recurring work', fr: 'Pest page: schedules optimized by best days, times and stop sequences; recurring service setup not documented in our sources', sa: 'Schedule and dispatch on Startup; dispatch calendar and multi-day jobs on Pro; recurring service setup not documented in our sources' },
  { feature: 'Chemical and product tracking', fr: 'Inventory for pesticides and chemicals; its blog says techs record chemical usage in the mobile app; registration-number fields not documented', sa: 'Chemical tracking listed from Pro; record fields not documented in the pages we could read' },
  { feature: 'QuickBooks', fr: 'QuickBooks Online Integration listed as an add-on on the pest control page; price not published', sa: 'Listed on the Elite card, but the chart marks QuickBooks integration “Call for Pricing”; ask which plans include it' },
  { feature: 'Texts and reminders', fr: 'Automated communication and reminders on both plans; texts $0.05 per 160 characters, voicemail $0.06 (as of December 1, 2023)', sa: 'Two-way texting listed on the Elite card, marked “Call for Pricing” on the chart; no per-text price published' },
  { feature: 'Card payments', fr: 'Separate processing agreement as a sub-merchant, required for all electronic payments; AutoPay and card updater; rates not published', sa: 'Built-in processing through Xplor Pay, a sister company under Xplor Technologies; rates not published' },
  { feature: 'Contract term and renewal', fr: 'Two years unless the Order Form says otherwise; one-year auto-renewals; 90 days’ written notice; renewal price up by the greater of 5% or list prices', sa: 'Not documented: the pricing FAQ mentions a “contract period” for downgrades, but its terms page showed no terms text' },
  { feature: 'Leaving, refunds, data and law', fr: 'Termination fee equal to all remaining payments; fees non-refundable; CSV export at any time, .BAK export on exit, no duty to keep data past 60 days; Delaware law, arbitration in Dallas', sa: 'Not documented: refunds, early exit, data export and governing law could not be read' },
]

const faqs = [
  {
    question: 'Is FieldRoutes cheaper than Service Autopilot?',
    answer:
      'We cannot say, because FieldRoutes publishes no prices. Its Growth and Corporate plans both say Request Pricing, and the monthly subscription is based on your number of active customers. Service Autopilot lists Startup at $49, Pro at $199 and Pro Plus at $499 a month on annual rates, each plus an unpublished sign-up fee. Get a written FieldRoutes quote for your customer count and set it against the Service Autopilot plan your crew needs.',
  },
  {
    question: 'How do FieldRoutes and Service Autopilot charge differently?',
    answer:
      'FieldRoutes bases its monthly subscription on the number of active customers, so the bill follows your customer list. Service Autopilot sells plans with a fixed number of licenses: one office user on Startup, Pro and Pro Plus (two on Elite) and one, two, five or eight mobile licenses. Neither publishes how much more you pay as you grow: FieldRoutes does not publish its price per customer, and Service Autopilot does not publish the price of an extra license.',
  },
  {
    question: 'Which has the longer contract?',
    answer:
      'FieldRoutes documents its contract: a two-year initial term unless your Order Form says otherwise, one-year automatic renewals, 90 days’ written notice of non-renewal and a termination fee equal to all remaining payments. Service Autopilot’s pricing FAQ mentions a contract period, with downgrades taking effect at its end, but its contract length and renewal terms are not documented in anything we could read. Ask for its order form and terms before you sign.',
  },
  {
    question: 'Which tracks chemicals for lawn treatments?',
    answer:
      'Both list it. Service Autopilot lists chemical tracking from Pro ($199 a month on annual rates, plus a sign-up fee). FieldRoutes lists inventory for pesticides and chemicals, and a FieldRoutes blog post says technicians record chemical usage in the mobile app. Neither documents registration-number fields in the pages we used, so ask either vendor to show the record your business keeps in a demo.',
  },
  {
    question: 'Do FieldRoutes and Service Autopilot work with QuickBooks?',
    answer:
      'Both list a QuickBooks integration, and neither publishes its price. FieldRoutes lists QuickBooks Online Integration as an add-on on its pest control page. Service Autopilot lists QuickBooks integration on its Elite plan card while its comparison chart marks it Call for Pricing. Ask each which QuickBooks version is supported and what it costs on your plan.',
  },
  {
    question: 'Are texts and route optimization extra?',
    answer:
      'FieldRoutes publishes usage charges in its Terms, as of December 1, 2023 and subject to revision: texts at $0.05 per 160 characters, voicemail at $0.06 and $0.50 per route optimized per technician, billed semi-monthly. Service Autopilot includes route optimization from Pro and marks two-way texting Call for Pricing; it publishes no per-text or per-route charge.',
  },
]

const sources = [
  { name: 'FieldRoutes pricing: Growth and Corporate plans', url: 'https://www.fieldroutes.com/company/pricing', checked: '2026-11-28' },
  { name: 'FieldRoutes Terms of Service (last updated June 13, 2025)', url: 'https://www.fieldroutes.com/terms-of-service', checked: '2026-11-28' },
  { name: 'FieldRoutes payments', url: 'https://www.fieldroutes.com/operations-suite/payments', checked: '2026-11-28' },
  { name: 'FieldRoutes right to your data', url: 'https://www.fieldroutes.com/company/right-to-your-data', checked: '2026-11-28' },
  { name: 'FieldRoutes pest control software (add-ons, chemical inventory, scheduling)', url: 'https://www.fieldroutes.com/solutions/pest-control-software', checked: '2026-11-28' },
  { name: 'FieldRoutes lawn care software', url: 'https://www.fieldroutes.com/solutions/lawn-care-software', checked: '2026-11-28' },
  { name: 'FieldRoutes blog: pesticide usage tracking (April 2024; statements about FieldRoutes only)', url: 'https://fieldroutes.com/blog/pest-control-pesticide-usage-tracking-apps', checked: '2026-11-30' },
  { name: 'Service Autopilot pricing (plans, licenses, sign-up fee, chart, FAQ)', url: 'https://www.serviceautopilot.com/pricing/', checked: '2026-11-29' },
  { name: 'Service Autopilot credit card processing (Xplor Pay)', url: 'https://www.serviceautopilot.com/credit-card-processing/', checked: '2026-11-29' },
  { name: 'Service Autopilot Terms of Service (no terms text returned)', url: 'https://www.serviceautopilot.com/terms-of-service/', checked: '2026-11-29' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function FieldRoutesVsServiceAutopilotPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/fieldroutes-vs-service-autopilot"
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
            FieldRoutes vs Service Autopilot: <span className="text-orange-400">a customer-count quote or a published plan</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Billing basis, published prices, routing, chemical tracking, QuickBooks, payments and contract
            terms for lawn care and pest control operators, from each vendor’s own pages, checked November 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="November 2026">
          <p>
            <strong>FieldRoutes</strong> publishes no prices: Growth and Corporate both say “Request Pricing”,
            and the monthly subscription is based on the number of active customers. <strong>Service
            Autopilot</strong> lists Startup at $49, Pro at $199 and Pro Plus at $499 a month on annual rates,
            each plus a sign-up fee it does not price, with Elite quote-only; each plan comes with a fixed number
            of office and mobile licenses. FieldRoutes documents its contract: a two-year initial term unless the
            Order Form says otherwise, one-year renewals with 90 days’ notice, renewal increases of at least 5%
            and a termination fee equal to all remaining payments. Service Autopilot’s contract terms are not
            documented in anything we could read. FieldRoutes is built mainly for pest control with a lawn care
            page; Service Autopilot lists chemical tracking and snow dispatch from Pro.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>FieldRoutes vs Service Autopilot at a glance</h2>
          <p className={SUB}>
            Documented capabilities and published prices only, not a hands-on test or a score. Service
            Autopilot shows prices with “$” and says it serves the US and Canada without naming the currency;
            FieldRoutes’ Terms say its fees are in U.S. Dollars. Sources and check dates are at the end of this
            page.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">FieldRoutes</th>
                  <th scope="col" className="p-3.5">Service Autopilot</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.fr}</td>
                    <td className="p-3.5">{r.sa}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="pricing">Billing basis: active customers vs licensed plans</h2>
          <p>
            FieldRoutes’ pricing page says the monthly subscription is based on the number of active customers
            and that each implementation is tailored to the business. It does not say how an active customer is
            counted, whether there is a minimum, or what each customer costs. Its two plans, Growth and
            Corporate, show the same feature list and differ on the page only by who they are aimed at. The
            Terms add that the subscription is invoiced monthly in advance, usage fees are billed semi-monthly,
            and onboarding is billed on time and materials or per project, with no amount published. With no
            published price, any FieldRoutes figure has to come from a written quote. See{' '}
            <Link href="/pricing/fieldroutes" className={A}>FieldRoutes pricing</Link>.
          </p>
          <p>
            Service Autopilot publishes three monthly rates and says “All pricing is based on annual subscription
            rates.” Startup ($49) includes one office user and one mobile license, Pro ($199) one office user and
            two mobile licenses, Pro Plus ($499) one office user and five mobile licenses, and Elite (contact for
            pricing) two office users and eight mobile licenses. Every priced plan adds a sign-up fee whose amount
            is not published, and the price of an extra license is not published either. The page does not say
            whether the annual subscription is charged monthly or up front. See{' '}
            <Link href="/pricing/service-autopilot" className={A}>Service Autopilot pricing</Link>.
          </p>

          <h2 id="crew-fit">What a lawn crew should count before asking for prices</h2>
          <p>
            The two billing bases reward different businesses. FieldRoutes’ bill follows your customer list,
            so the number to bring to a quote is your active customers, along with how FieldRoutes counts them
            (for example, whether seasonal or paused accounts count). Service Autopilot’s bill follows its plan
            tiers, so the numbers to count are office users and field devices:
          </p>
          <ul>
            <li><strong>One office user and one crew device:</strong> Startup fits, but route optimization and chemical tracking start on Pro.</li>
            <li><strong>Route optimization or chemical tracking with up to two crew devices:</strong> Pro at $199 a month.</li>
            <li><strong>Three to five crew devices:</strong> Pro Plus at $499 a month includes five mobile licenses, or Pro plus extra licenses at a price Service Autopilot does not publish.</li>
            <li><strong>A second office user, six to eight crew devices or several locations:</strong> Elite, quote only.</li>
          </ul>
          <p>
            Arithmetic on Service Autopilot’s listed monthly rates, before the sign-up fee, extra licenses,
            add-ons and card fees: 12 months is $588 on Startup, $2,388 on Pro and $5,988 on Pro Plus. These are
            not stated annual prices. No comparable FieldRoutes figure exists.
          </p>

          <h2 id="routing">Routing, scheduling and recurring work</h2>
          <p>
            FieldRoutes lists route optimization on both Growth and Corporate. Its pest control page describes
            schedules optimized by the best days, times and stop sequences, and its lawn care page lists routing,
            a scheduler, interactive dashboards and autopay. Its Terms also list a usage charge of $0.50 per route
            optimized per technician, as of December 1, 2023 and subject to revision. Fleet Pro, which uses Azuga
            hardware, is an add-on with no published price.
          </p>
          <p>
            Service Autopilot includes scheduling and dispatch on Startup, then adds route optimization, the
            dispatch calendar, multi-day jobs and snow dispatch on Pro. Its chart marks Smart Maps and the
            FleetSharp GPS integration “Call for Pricing”. Neither vendor’s pages that we used describe how
            recurring visits or treatment programs are set up, so ask both to build a season of repeat visits in
            the demo. Our{' '}
            <Link href="/guides/route-optimization-software" className={A}>route optimization guide</Link>{' '}
            compares routing across more tools.
          </p>

          <h2 id="chemicals">Chemical and product tracking</h2>
          <p>
            Service Autopilot lists chemical tracking from Pro, next to asset, expense and employee tracking. The
            pages we could read do not show which fields a chemical record holds. FieldRoutes’ pest control page
            lists inventory management for pesticides, chemicals and more, and a FieldRoutes blog post from April
            2024 says technicians document chemical usage in the mobile app and that office staff can pull state
            chemical reports, without naming a state. WDO Inspection Reporting for California Branch 3 is a
            separate FieldRoutes add-on. Neither documents registration-number fields in our sources. If your
            records have to follow a set format, ask each vendor to produce that record in a demo. Our{' '}
            <Link href="/guides/pesticide-application-record-software" className={A}>pesticide application record software</Link>{' '}
            guide covers what each tool documents.
          </p>

          <h2 id="add-ons">Included or extra? Each vendor has a conflict</h2>
          <p>
            FieldRoutes’ pricing page lists Sentricon, the mobile app for techs and the customer payment portal
            on both plans, while its pest control page lists Sentricon System Integration, the FieldRoutes Mobile
            App and FieldRoutes Payments as add-ons, along with QuickBooks Online Integration, Marketing Pro and
            Fleet Pro. No add-on price is published.
          </p>
          <p>
            Service Autopilot’s Elite plan card lists two-way texting, Accelerate, email integration, Smart Maps,
            the client portal and QuickBooks integration as included, while its comparison chart marks those rows
            “Call for Pricing”. The chart could not be matched cell by cell to each plan. With both vendors, get a
            written list of what your plan includes and what each add-on costs.
          </p>

          <h2 id="quickbooks">QuickBooks, texts and payments</h2>
          <p>
            Both list a QuickBooks integration and neither publishes its price: FieldRoutes as a QuickBooks
            Online add-on, Service Autopilot on Elite and as a “Call for Pricing” row. If accounting sync decides
            it, see our <Link href="/quickbooks" className={A}>QuickBooks guide</Link>.
          </p>
          <p>
            FieldRoutes includes automated communication and reminders on both plans and publishes usage charges
            in its Terms: email $0.00, texts $0.05 per 160 characters (minimum $0.05 a message), voicemail $0.06,
            a one-page letter $1.13 and answering machine detection $0.01. Service Autopilot publishes no per-text
            charge and marks two-way texting “Call for Pricing”.
          </p>
          <p>
            For card payments, FieldRoutes requires a separate processing agreement with you registered as a
            sub-merchant, and that provider must handle all electronic payments in the software; its payments page
            lists AutoPay, batch payments, a customer portal and card updating. Service Autopilot offers built-in
            processing through Xplor Pay, which it describes as a sister company under Xplor Technologies. Neither
            publishes card or ACH rates, so ask for them with the software quote.
          </p>

          <h2 id="contracts">Contract terms: documented vs not documented</h2>
          <p>
            FieldRoutes’ Terms of Service (last updated June 13, 2025) set a two-year initial term from the
            Effective Date unless the Order Form says otherwise, then renew automatically for one-year periods.
            Notice of non-renewal must reach its legal department in writing at least 90 days before the term
            ends. Renewal pricing rises by the greater of 5% or FieldRoutes’ then current list prices unless the
            Order Form says otherwise, so 5% is a floor. Leaving early brings a termination fee equal to all the
            remaining payments, fees are non-cancelable and non-refundable, and disputes go to binding individual
            arbitration in Dallas, Texas, under Delaware law. On exit, FieldRoutes makes commercially reasonable efforts to
            export data in .BAK format and is not obligated to keep it more than 60 days after termination; its Right to Your Data page adds a self-serve CSV export at any time.
          </p>
          <p>
            Service Autopilot’s pricing FAQ says upgrades can happen at any time and downgrades take effect “at
            the end of your contract period”, but it does not state the contract length. When we checked, its
            Terms of Service page returned only site navigation, so its renewal, notice, price-increase, refund,
            early-exit, governing-law and data terms are not documented here. Ask for the order form and product
            terms, and check the term, renewal, notice window, sign-up fee refund and data export before you sign.
            Our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            explains each clause.
          </p>

          <h2 id="which-to-choose">Which should you choose?</h2>
          <ul>
            <li><strong>Pest control first, lawn care second:</strong> FieldRoutes, which is built mainly for pest control and lists Sentricon and California Branch 3 WDO reporting.</li>
            <li><strong>Lawn, landscape or snow crews that want a published price:</strong> Service Autopilot, which lists $49, $199 and $499 plans (plus a sign-up fee) and adds snow dispatch on Pro.</li>
            <li><strong>Many customers per truck:</strong> count both ways. FieldRoutes prices by active customers, Service Autopilot by plan and licenses; only a FieldRoutes quote can settle which costs less.</li>
            <li><strong>You want contract terms in writing before a demo:</strong> FieldRoutes publishes its Terms; Service Autopilot’s could not be read, so request them.</li>
            <li><strong>You want a short commitment:</strong> FieldRoutes’ default is two years plus automatic renewals, so negotiate the Order Form; ask Service Autopilot for its contract length.</li>
          </ul>
          <p>
            Looking wider? See{' '}
            <Link href="/compare/fieldroutes-alternatives" className={A}>FieldRoutes alternatives</Link>,{' '}
            <Link href="/compare/service-autopilot-alternatives" className={A}>Service Autopilot alternatives</Link>,{' '}
            <Link href="/compare/jobber-vs-service-autopilot" className={A}>Jobber vs Service Autopilot</Link>,{' '}
            <Link href="/compare/service-autopilot-vs-quoteiq" className={A}>Service Autopilot vs QuoteIQ</Link>,{' '}
            <Link href="/compare/gorilladesk-vs-fieldroutes" className={A}>GorillaDesk vs FieldRoutes</Link>,{' '}
            <Link href="/compare/fieldroutes-vs-pestpac" className={A}>FieldRoutes vs PestPac</Link> and{' '}
            <Link href="/compare/gorilladesk-alternatives" className={A}>GorillaDesk alternatives</Link>. For the
            trades themselves, see our{' '}
            <Link href="/by-industry/landscaping" className={A}>landscaping software</Link> and{' '}
            <Link href="/by-industry/pest-control" className={A}>pest control software</Link> pages.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: FieldRoutes vs Service Autopilot">
            FieldRoutes is quote-only, priced by active customers, and documents a two-year default term,
            renewal increases of at least 5%, usage charges and a termination fee equal to the remaining
            payments. Service Autopilot publishes $49, $199 and $499 plans with fixed licenses plus an unpriced
            sign-up fee, but its contract terms are not documented. Count customers for one and licenses for the
            other, and get every fee and term in writing. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains why we show only prices
            vendors publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/pricing/fieldroutes" className="text-orange-600 hover:text-orange-800">FieldRoutes pricing →</Link>
            <Link href="/pricing/service-autopilot" className="text-orange-600 hover:text-orange-800">Service Autopilot pricing →</Link>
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
