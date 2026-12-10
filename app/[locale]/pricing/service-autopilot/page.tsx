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
 * /pricing/service-autopilot: targets "service autopilot pricing" and "service autopilot cost". No
 * GSC data for this topic yet.
 *
 * Checked on 2026-11-29: Service Autopilot's pricing page (prices shown with "$", page says it
 * serves the US and Canada, currency not named) and its credit card processing page. Its Terms of
 * Service page returned only a navigation index with no terms text, and two help center pages
 * failed (one HTTP 401, one "CSS Error" page), so no contract clause is stated here.
 * Conflict, stated on the page: the Elite plan card lists two-way texting, QuickBooks integration,
 * client portal, Smart Maps, email integration and Accelerate as included, while the comparison
 * chart marks those rows "Call for Pricing" (the fetched chart could not be matched cell by cell).
 * Not used: the Xplor US master terms PDF (it never names Service Autopilot, so it cannot be tied to
 * these contracts), search-result snippets about renewal notice or license removal, third-party
 * price estimates. Yearly totals are arithmetic on the listed monthly rates. Nothing tested
 * hands-on.
 */

const PATH = '/pricing/service-autopilot'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Service Autopilot Pricing (2026): Plans, Licenses & Sign-Up Fee'
const DESCRIPTION =
  'Service Autopilot pricing for 2026: Startup $49, Pro $199 and Pro Plus $499 a month on annual rates, plus a sign-up fee. Elite is quote-only.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'pricing/service-autopilot',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Service Autopilot Pricing', href: PATH },
]

const plans: { plan: string; price: string; office: string; mobile: string; adds: string; highlight?: boolean }[] = [
  {
    plan: 'Startup',
    price: '$49 a month + sign-up fee',
    office: '1',
    mobile: '1',
    adds: 'Schedule and dispatch jobs, invoicing and integrated payments, expense tracking, customer management',
  },
  {
    plan: 'Pro',
    price: '$199 a month + sign-up fee',
    office: '1',
    mobile: '2',
    adds: 'Multi-day jobs, route optimization, dispatch calendar, lead tracking, email template builder, job costing, asset, expense and employee tracking, chemical tracking, snow dispatch, custom reports',
  },
  {
    plan: 'Pro Plus',
    price: '$499 a month + sign-up fee',
    office: '1',
    mobile: '5',
    adds: 'Automations and automation workflows, marketplace access, software trainings, interactive learning content',
  },
  {
    plan: 'Elite',
    price: 'Contact for pricing',
    office: '2',
    mobile: '8',
    adds: 'Two-way texting, Accelerate, email integration, Smart Maps, client portal, QuickBooks integration, onboarding and training specialists, multi-location management',
  },
]

const yearly: { plan: string; month: string; year: string }[] = [
  { plan: 'Startup', month: '$49', year: '$588' },
  { plan: 'Pro', month: '$199', year: '$2,388' },
  { plan: 'Pro Plus', month: '$499', year: '$5,988' },
  { plan: 'Elite', month: 'Not published', year: 'Not published' },
]

const faqs = [
  {
    question: 'How much does Service Autopilot cost?',
    answer:
      'Service Autopilot’s pricing page lists Startup at $49 a month, Pro at $199 and Pro Plus at $499, each plus a sign-up fee, and Elite at “Contact for pricing.” It says all pricing is based on annual subscription rates. The sign-up fee amount is not published.',
  },
  {
    question: 'Is Service Autopilot priced per user?',
    answer:
      'The page does not label any price per user. Each plan includes a set number of licenses: one office user on Startup, Pro and Pro Plus and two on Elite, and one, two, five or eight mobile licenses. The price of an extra license is not published.',
  },
  {
    question: 'Is Service Autopilot billed monthly or annually?',
    answer:
      'The pricing page says “All pricing is based on annual subscription rates,” while the plan prices are shown per month. It does not say whether the annual subscription is charged monthly or up front, so ask for the billing schedule in writing.',
  },
  {
    question: 'Does Service Autopilot have a contract?',
    answer:
      'Yes, its pricing FAQ refers to a contract period: upgrades can happen any time, and downgrades take effect at the end of the contract period. The pricing page does not state the contract length, and we could not read its terms of service, so ask about term, renewal and notice before signing.',
  },
  {
    question: 'What are Service Autopilot’s payment processing fees?',
    answer:
      'Not published. Service Autopilot says it offers built-in card processing through Xplor Pay, a sister company under Xplor Technologies, but its credit card processing page lists no rates. Ask for the card and ACH rates as part of your quote.',
  },
  {
    question: 'Which Service Autopilot plan includes route optimization?',
    answer:
      'Pro is the first plan that lists route optimization, together with the dispatch calendar, multi-day jobs, job costing, chemical tracking and snow dispatch. Startup covers scheduling, dispatch, invoicing and payments only.',
  },
]

const sources = [
  { name: 'Service Autopilot pricing (plans, licenses, chart, FAQ)', url: 'https://www.serviceautopilot.com/pricing/', checked: '2026-11-29' },
  { name: 'Service Autopilot credit card processing (Xplor Pay)', url: 'https://www.serviceautopilot.com/credit-card-processing/', checked: '2026-11-29' },
  { name: 'Service Autopilot Terms of Service (no terms text returned)', url: 'https://www.serviceautopilot.com/terms-of-service/', checked: '2026-11-29' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const TH = 'px-4 py-[14px] text-[12px] font-bold uppercase tracking-[0.06em] text-slate-300 first:pl-[22px]'
const TD = 'px-4 py-[14px] text-[13.5px] text-slate-600 dark:text-slate-300'
const TD1 = 'py-[14px] pl-[22px] pr-4 text-[14px] font-semibold text-slate-900 dark:text-white'
const TABLE_WRAP = 'overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800'
const ROW = 'border-t border-slate-100 dark:border-slate-800'

export default function ServiceAutopilotPricingPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="pricing/service-autopilot"
        datePublished={firstPublished}
        dateModified={contentUpdated}
        authorName="Usama Latif"
      />
      <BreadcrumbJsonLd items={crumbs} />
      <FAQJsonLd items={faqs} />

      <section className="hero-band">
        <div className="mx-auto max-w-[1100px] px-5 py-16 md:px-10 md:py-20">
          <Breadcrumb items={crumbs} />
          <h1 className="mt-4 max-w-[820px] text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white md:text-[46px]">
            Service Autopilot pricing (2026): <span className="text-orange-400">plans, licenses &amp; sign-up fee</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Every plan price, included license and quote-only add-on, taken from Service Autopilot&rsquo;s own
            pricing and payments pages on November 29, 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[900px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="November 2026">
          <p>
            Service Autopilot lists four plans: <strong>Startup $49</strong> a month, <strong>Pro $199</strong>,{' '}
            <strong>Pro Plus $499</strong> and <strong>Elite</strong> at &ldquo;Contact for pricing.&rdquo; Every
            priced plan adds a <strong>sign-up fee</strong> whose amount is not published, and the page says
            &ldquo;All pricing is based on annual subscription rates.&rdquo; Prices are not labelled per user:
            each plan includes one office user (two on Elite) and one to eight mobile licenses. Add-ons such as
            QuickBooks integration, two-way texting, the client portal and GPS are marked &ldquo;Call for
            Pricing,&rdquo; and card processing rates are not published.
          </p>
        </AnswerBlock>

        <section className="mt-12">
          <h2 className={H2}>Service Autopilot plans and prices</h2>
          <p className={SUB}>
            From Service Autopilot&rsquo;s pricing page on November 29, 2026. Prices are shown with &ldquo;$&rdquo;
            and the page says it serves the US and Canada; it does not name the currency.
          </p>
          <div className={TABLE_WRAP}>
            <table className="tnum w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="bg-slate-900">
                  {['Plan', 'Listed price', 'Office users', 'Mobile licenses', 'Adds'].map((h) => (
                    <th key={h} className={TH}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {plans.map((r) => (
                  <tr key={r.plan} className={r.highlight ? 'bg-orange-50 dark:bg-orange-500/10' : ROW}>
                    <td className={`py-[14px] pl-[22px] pr-4 text-[14.5px] font-bold text-slate-900 dark:text-white ${r.highlight ? 'border-l-[3px] border-orange-500' : ''}`}>
                      {r.plan}
                    </td>
                    <td className={TD}>{r.price}</td>
                    <td className={TD}>{r.office}</td>
                    <td className={TD}>{r.mobile}</td>
                    <td className={TD}>{r.adds}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[13px] text-slate-500 dark:text-slate-400">
            Each plan
            includes everything in the plan before it. &ldquo;Office users&rdquo; is the chart&rsquo;s
            &ldquo;Business Users Included (Full Web/Mobile Office User)&rdquo; row.
          </p>
        </section>

        <div className="prose-body mt-12">
          <h2>How the billing works</h2>
          <p>
            The plan cards show a monthly figure (&ldquo;$49/ MO&rdquo;, &ldquo;$199/ MO&rdquo;, &ldquo;$499/
            MO&rdquo;) followed by &ldquo;+ sign up fee,&rdquo; and the page states that &ldquo;All pricing is
            based on annual subscription rates.&rdquo; It does not say whether the annual subscription is charged
            each month or up front, and it does not publish the sign-up fee. There is no free trial on the
            pricing page; Service Autopilot offers a demo instead.
          </p>
          <p>
            The price is per plan, not labelled per user. Each plan comes with a fixed set of licenses, and the
            pricing FAQ suggests a demo to choose the right number of licenses. The price of an extra office or
            mobile license is not published, so do not assume a per-user rate; ask for it in the quote.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Twelve months at the listed rates</h2>
          <p className={SUB}>
            Arithmetic only: the listed monthly rate times 12, before the sign-up fee, extra licenses, add-ons and
            card fees. Not a quote and not a stated annual price.
          </p>
          <div className={TABLE_WRAP}>
            <table className="tnum w-full border-collapse text-left">
              <thead>
                <tr className="bg-slate-900">
                  {['Plan', 'Listed monthly rate', '12 months'].map((h) => (
                    <th key={h} className={TH}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {yearly.map((r) => (
                  <tr key={r.plan} className={ROW}>
                    <td className={TD1}>{r.plan}</td>
                    <td className={TD}>{r.month}</td>
                    <td className={TD}>{r.year}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2>Add-ons marked &ldquo;Call for Pricing&rdquo;</h2>
          <p>
            The comparison chart on the pricing page marks these rows &ldquo;Call for Pricing&rdquo;: two-way
            texting, QuickBooks integration, Accelerate, Academy, client portal, Smart Maps, email integration
            and FleetSharp integration (GPS). Multi-location management is shown only for Elite.
          </p>
          <p>
            The Elite plan card lists two-way texting, Accelerate, email integration, Smart Maps, the client
            portal and QuickBooks integration as included. The chart we fetched could not be matched cell by cell
            to each plan, so it is not clear which of these cost extra on which plan. Ask Service Autopilot to
            confirm in writing which add-ons your plan includes and what the others cost. If accounting sync
            matters, see{' '}
            <Link href="/quickbooks">FSM software that works with QuickBooks</Link>.
          </p>

          <h2>Payment processing</h2>
          <p>
            Service Autopilot&rsquo;s credit card processing page says &ldquo;Service Autopilot + Xplor Pay offers
            built-in payment processing, all in one solution,&rdquo; and that both are part of Xplor Technologies.
            It describes auto-updating stored cards, charging invoices and taking payments in the field. It does
            not publish card or ACH rates, so ask for them alongside the software quote.
          </p>

          <h2>Contract and cancellation</h2>
          <p>
            The pricing FAQ says plan changes go through the customer success team, upgrades can happen at any
            time and downgrades take effect &ldquo;at the end of your contract period.&rdquo; The pricing page does
            not state the contract length. When we checked, Service Autopilot&rsquo;s Terms of Service page
            returned only site navigation and no terms text, and its help center pages did not load, so we cannot
            report its renewal, notice, price-increase, refund, governing-law or data-on-cancellation terms.
          </p>
          <p>Before signing, ask for the order form and the product terms, and check:</p>
          <ul>
            <li>The contract length and whether it renews automatically, and for how long.</li>
            <li>How many days of notice you must give to cancel or not renew, and in what form.</li>
            <li>The sign-up fee amount and whether it is refundable.</li>
            <li>Whether the annual subscription is billed monthly or up front, and how price increases are notified.</li>
            <li>Whether you can reduce licenses or downgrade before the term ends, and any early termination fee.</li>
            <li>How and for how long you can export your data after you cancel.</li>
          </ul>
          <p>
            Our{' '}
            <Link href="/guides/field-service-software-contract-terms">field service software contract terms guide</Link>{' '}
            explains what each of these clauses means.
          </p>

          <h2>Who Service Autopilot is priced for</h2>
          <p>
            Service Autopilot&rsquo;s plan features point at lawn care, landscaping, snow and similar route-based
            crews: chemical tracking and snow dispatch arrive on Pro, and Startup includes only one mobile
            license. See our{' '}
            <Link href="/by-industry/landscaping">landscaping software guide</Link>,{' '}
            <Link href="/by-industry/snow-removal">snow removal software guide</Link> and{' '}
            <Link href="/by-industry/cleaning">cleaning software guide</Link> for other options, and our{' '}
            <Link href="/guides/route-optimization-software">route optimization guide</Link> if routing is the
            main need.
          </p>

          <h2>Service Autopilot vs other tools on price</h2>
          <p>
            Service Autopilot sells plans with a fixed number of licenses plus a sign-up fee on annual rates.
            GorillaDesk charges per route, and Jobber and QuoteIQ publish their own plan structures. Compare like
            for like by counting your office users, field crews and add-ons. See{' '}
            <Link href="/pricing/gorilladesk">GorillaDesk pricing</Link>,{' '}
            <Link href="/pricing/fieldroutes">FieldRoutes pricing</Link>,{' '}
            <Link href="/pricing/quoteiq">QuoteIQ pricing</Link> and{' '}
            <Link href="/pricing/jobber">Jobber pricing</Link>.
          </p>

          <h2>Which Service Autopilot plan should you choose?</h2>
          <ul>
            <li><strong>Startup</strong> if one office user and one mobile license cover scheduling, dispatch, invoicing and payments.</li>
            <li><strong>Pro</strong> if you need route optimization, multi-day jobs, job costing, chemical tracking or snow dispatch, with two mobile licenses.</li>
            <li><strong>Pro Plus</strong> if you want automations and workflows and five mobile licenses.</li>
            <li><strong>Elite</strong> if you need two office users, eight mobile licenses, multiple locations or onboarding specialists; ask for a quote.</li>
          </ul>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line on Service Autopilot pricing">
            Service Autopilot publishes $49, $199 and $499 monthly rates on annual subscriptions, each with a
            sign-up fee it does not price, and a quote-only Elite plan. Count the licenses you need, ask which
            add-ons your plan includes, and get the sign-up fee, card rates and contract terms in writing before
            you sign.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/by-industry/landscaping" className="text-orange-600 hover:text-orange-800">Landscaping software →</Link>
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
