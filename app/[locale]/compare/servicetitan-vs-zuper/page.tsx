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
 * /compare/servicetitan-vs-zuper: targets "servicetitan vs zuper" (and the reversed word order).
 * No GSC data for this topic yet.
 *
 * ServiceTitan facts reuse /pricing/servicetitan: pricing page, Terms of Use (last updated
 * 2026-09-16), demo page and payments page checked 2026-11-24, and its Form 10-K for the year ended
 * 2026-01-31 (checked 2026-11-24). Data-export-on-request wording reuses /compare/servicetitan-vs-
 * fieldedge (Terms of Use, checked 2026-11-21). The 10-K says contracts are "generally based on the
 * number of users", so this page never says "per technician". Zuper facts reuse /pricing/zuper and
 * the b23 Zuper research notes, all checked 2026-11-28: pricing URL (404), home page, dispatch cost
 * blog (August 8, 2025), Hover doc, Zuper Pay fee page (effective January 2025), Support and
 * Availability policy (effective April 2026) and two versions of its Standard Terms. Conflict: the
 * zuper.co terms (April 2026) allow fee changes at renewal on 30 days' notice and give a 30-day
 * export window, while the info.zuper.co terms (April 2024) have neither and ask for 14 days' notice
 * of billing changes; both are stated. Zuper's blog says providers "like Zuper typically" charge per
 * user, reported as written, not as its confirmed basis. Deliberately not used: third-party price
 * estimates, review sites, search snippets (including an "unlimited employees" line), Zuper's blog
 * claims about competitors, ServiceTitan's demo gifts, and any vendor's claims about the other.
 * Neither publishes subscription prices, so none are shown. Nothing tested hands-on.
 */

const PATH = '/compare/servicetitan-vs-zuper'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'ServiceTitan vs Zuper (2026): Quotes, Contracts and Payment Fees'
const DESCRIPTION =
  'Neither ServiceTitan nor Zuper publishes prices. Compare packages, pricing basis, contract length, renewal, price changes, payment fees and data export.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/servicetitan-vs-zuper',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'ServiceTitan vs Zuper', href: PATH },
]

const rows: { feature: string; st: string; zuper: string }[] = [
  { feature: 'Price', st: 'Not published: every package says “Get Pricing”', zuper: 'Not published: pricing URL returned a 404; home page offers a demo' },
  { feature: 'Packages or plans', st: 'Core, Demand AI, Field AI and MAX, plus Pro products sold on top', zuper: 'Starter, Core and Premium, named in its own cost article' },
  { feature: 'How it says it prices', st: 'By package features; contracts “generally based on the number of users” (10-K)', zuper: 'Not stated outright; its blog says providers like Zuper typically charge per user; Order Form sets user limits, with overage charges above them' },
  { feature: 'Who it targets', st: 'Residential and commercial trades, “four trucks in a single shop, to thousands across multiple locations”', zuper: 'Service, roofing and exteriors businesses' },
  { feature: 'Free trial', st: 'No; personalized and interactive demos', zuper: 'None on the pages we checked; demo only' },
  { feature: 'First term', st: 'Set in the Order Form; 10-K says new customers typically sign 12 to 36 months', zuper: 'Set in the Order Form; the terms state no length' },
  { feature: 'Renewal and notice', st: 'Renews automatically unless cancelled in advance; without an Order Form, month to month with 30 days’ written notice', zuper: 'Renews for the same length as the first term unless notice at least 30 days before it ends' },
  { feature: 'Price changes', st: 'May change fees for features of the service; no cap stated', zuper: 'April 2026 terms: fees can change for a renewal term on 30 days’ notice. April 2024 terms: 14 days’ notice of billing changes' },
  { feature: 'Leaving early and refunds', st: 'Termination fee equal to all remaining payments; fees non-refundable', zuper: 'No termination for convenience; fees non-cancellable and non-refundable' },
  { feature: 'Billing', st: 'Generally monthly, in advance (10-K)', zuper: 'Invoiced in advance, in US dollars, due in 15 days; 1.5% a month on late amounts' },
  { feature: 'Onboarding', st: 'Generally invoiced separately; amount not published', zuper: 'Only if the Order Form includes it; extra hours at hourly consultation rates, not published' },
  { feature: 'Card and ACH fees', st: 'Not published; vary by payment method and transaction type', zuper: 'Zuper Pay: 2.9% card present, 3.2% card not present, ACH 1% capped at $5, $15 disputes' },
  { feature: 'Data at exit', st: 'Export on request (fees may apply); data not kept more than 60 days after termination', zuper: 'April 2026 terms: 30-day export window, then deletion; export help billed at standard rates' },
  { feature: 'Support hours', st: 'Not documented on the pages we use', zuper: 'Core Support 24 hours a day, Monday to Friday; Premium Support 24/7 if on the Order Form (price not published)' },
]

const faqs = [
  {
    question: 'Is ServiceTitan more expensive than Zuper?',
    answer:
      'We cannot say, because neither publishes subscription prices. ServiceTitan shows “Get Pricing” on all four packages, and Zuper’s pricing URL returned a 404 with a demo offered instead. Get written quotes for the same users, plan level, onboarding and term length, then compare the totals.',
  },
  {
    question: 'Do ServiceTitan and Zuper charge per user?',
    answer:
      'ServiceTitan’s 10-K says customer contracts are “generally based on the number of users”, and pricing depends on the features in the package. Zuper does not say so outright: its cost article says providers like Zuper typically charge per user, and its terms set user limits in your Order Form with overage charges above them. Ask both how users are counted.',
  },
  {
    question: 'How long are ServiceTitan and Zuper contracts?',
    answer:
      'Both put the first term in an Order Form. ServiceTitan’s 10-K says new customers typically sign 12 to 36 months, renewing automatically. Zuper’s terms state no length, then renew for periods equal to the first term unless either side gives notice at least 30 days before it ends.',
  },
  {
    question: 'Can either raise prices at renewal?',
    answer:
      'ServiceTitan’s Terms of Use say it may change fees for features of the service and state no cap. Zuper’s April 2026 terms let it adjust fees for a renewal term on at least 30 days’ written notice, while an older April 2024 copy has no renewal price clause. Ask which version your Zuper Order Form references, and ask both for renewal pricing in writing.',
  },
  {
    question: 'What are the payment processing fees?',
    answer:
      'Zuper publishes its Zuper Pay fees: 2.9% card present, 3.2% card not present, 2% extra on international cards, ACH at 1% capped at $5, $15 per dispute and Tap to Pay at $4 a month per user. ServiceTitan does not publish its rates and says they vary by payment method and transaction type.',
  },
  {
    question: 'How do I get my data out if I leave?',
    answer:
      'ServiceTitan’s terms say it will export your data on request, that fees may apply, and that it does not have to keep the data more than 60 days after termination. Zuper’s April 2026 terms give 30 days after the agreement ends to export, then delete the data, and bill export help at standard rates. Export before the term ends with either.',
  },
]

const sources = [
  { name: 'ServiceTitan pricing (Core, Demand AI, Field AI and MAX; Get Pricing; Pro products)', url: 'https://www.servicetitan.com/pricing', checked: '2026-11-24' },
  { name: 'ServiceTitan Form 10-K, fiscal year ended January 31, 2026 (pricing basis, contract length, billing, onboarding)', url: 'https://www.sec.gov/Archives/edgar/data/1638826/000163882626000028/ttan-20260131.htm', checked: '2026-11-24' },
  { name: 'ServiceTitan Terms of Use (last updated September 16, 2026)', url: 'https://www.servicetitan.com/legal/terms-of-use', checked: '2026-11-24' },
  { name: 'ServiceTitan Payments', url: 'https://www.servicetitan.com/features/payments', checked: '2026-11-24' },
  { name: 'ServiceTitan demo', url: 'https://www.servicetitan.com/demo', checked: '2026-11-24' },
  { name: 'Zuper pricing URL (returned 404)', url: 'https://www.zuper.co/pricing', checked: '2026-11-28' },
  { name: 'Zuper home (audience, demo, no published prices)', url: 'https://www.zuper.co/', checked: '2026-11-28' },
  { name: 'Zuper blog: dispatch software cost (Starter, Core, Premium; per-user wording)', url: 'https://www.zuper.co/blog/dispatch-software-cost', checked: '2026-11-28' },
  { name: 'Zuper docs: Hover integration (Core and Premium only)', url: 'https://docs.zuper.co/Integrations/Measurements_and_estimations/Zuper_Hover', checked: '2026-11-28' },
  { name: 'Zuper Pay fee structure (effective January 2025)', url: 'https://info.zuper.co/en/zuperpay-fee', checked: '2026-11-28' },
  { name: 'Zuper Support and Availability (effective April 2026)', url: 'https://info.zuper.co/-support-and-availability', checked: '2026-11-28' },
  { name: 'Zuper Standard Terms on zuper.co (effective April 2026)', url: 'https://www.zuper.co/terms-conditions', checked: '2026-11-28' },
  { name: 'Zuper Standard Terms on info.zuper.co (effective April 2024)', url: 'https://info.zuper.co/en/standard-terms', checked: '2026-11-28' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function ServiceTitanVsZuperPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/servicetitan-vs-zuper"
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
            ServiceTitan vs Zuper: <span className="text-orange-400">two quote-only tools, read side by side</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Packages, how each says it prices, contract length, renewal, price changes, payment fees and
            data export, from each vendor’s own pages, terms and filings, checked November 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="November 2026">
          <p>
            Neither publishes subscription prices, so the difference is in what each puts in writing.{' '}
            <strong>ServiceTitan</strong> sells four packages (Core, Demand AI, Field AI and MAX) priced by
            features and generally by number of users, with new-customer contracts typically 12 to 36 months
            and a termination fee equal to all remaining payments. Its payment rates are not published.{' '}
            <strong>Zuper</strong> names three plans (Starter, Core and Premium), publishes its Zuper Pay fees
            (2.9% in person, 3.2% online, ACH 1% capped at $5), renews for the length of your first term on 30
            days’ notice, and gives a 30-day export window in its newer terms. Both bill in advance and make fees
            non-refundable, so compare written quotes and renewal terms before you sign.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>ServiceTitan vs Zuper at a glance</h2>
          <p className={SUB}>
            Documented terms and fees only, not a hands-on test or a score. Neither vendor publishes
            subscription prices. Sources and check dates are at the end of this page.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">ServiceTitan</th>
                  <th scope="col" className="p-3.5">Zuper</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.st}</td>
                    <td className="p-3.5">{r.zuper}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="packages">Packages and plan names</h2>
          <p>
            ServiceTitan’s pricing page, checked November 24, 2026, lists four packages behind “Get Pricing”.{' '}
            <strong>Core</strong> covers scheduling, dispatching, call booking, invoicing, pricebook, reporting
            and mobile estimates, plus configurable payroll, commission tracking and customizable memberships.{' '}
            <strong>Demand AI</strong> adds marketing and booking automation, <strong>Field AI</strong> adds field
            automation such as AI sales coaching and AI estimates, and <strong>MAX</strong> includes both plus
            office automation. Pro products such as Dispatch Pro, Scheduling Pro, Fleet Pro and Pricebook Pro are
            listed separately, and ServiceTitan does not say which packages include them. See{' '}
            <Link href="/pricing/servicetitan" className={A}>ServiceTitan pricing</Link>.
          </p>
          <p>
            Zuper’s own dispatch cost article (August 8, 2025) names three plans. <strong>Starter</strong> covers
            the mobile and desktop apps, live technician tracking, travel time between jobs and routes;{' '}
            <strong>Core</strong> adds route optimization, recurring routes and service territories; and{' '}
            <strong>Premium</strong> adds rules-based dispatch board configuration. Its help docs say the Hover
            integration needs Core or Premium. The article lists dispatch features only, so ask which plan
            includes work orders, invoicing and inventory. See{' '}
            <Link href="/pricing/zuper" className={A}>Zuper pricing</Link>.
          </p>

          <h2 id="pricing-basis">How each says it prices</h2>
          <p>
            ServiceTitan’s Form 10-K says subscription pricing is “driven by the features included in the
            package” and that customer contracts are “generally based on the number of users”, with customers
            often adding users as they hire. Some Pro product revenue is billed monthly in arrears based on
            consumption. Ask which users count (technicians, office staff, managers) and what one more costs.
          </p>
          <p>
            Zuper does not state its billing basis. Its cost article says “platform providers like Zuper
            typically charge for dispatch software on a per-user basis”, and its Standard Terms refer to “any
            user or usage limitations set forth on an Order Form”, with overage charges above them, without
            defining a user. Tap to Pay is the one item it prices per user, at $4 a month.
          </p>

          <h2 id="contracts">Contract length, renewal and leaving early</h2>
          <p>
            ServiceTitan’s Terms of Use (last updated September 16, 2026) let your Order Form set the term, and
            its 10-K says new customers typically sign 12 to 36 months, with monthly, annual and multi-year
            contracts renewing automatically unless cancelled in advance. Without an Order Form, subscriptions run
            month to month and renew unless you give at least 30 days’ written notice. If a subscription ends
            early, you owe a termination fee equal to all the remaining payments, and fees paid are
            non-refundable.
          </p>
          <p>
            Zuper’s Standard Terms (April 2026, on zuper.co) also leave the first term to your Order Form and
            renew it automatically for periods of equal length unless either side gives notice at least 30 days
            before it ends. Neither version of its terms allows ending early for convenience: termination is for
            an uncured material breach after 30 days’ notice. Fees are non-cancellable and non-refundable, and
            the terms are governed by Washington State law. Our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            covers what to check in either Order Form.
          </p>

          <h2 id="price-changes">Price change rules</h2>
          <p>
            ServiceTitan’s terms say it may change fees for features of the service, and state no cap. Zuper has
            two copies of its Standard Terms. The newer one on zuper.co (effective April 2026) lets Zuper adjust
            fees for any renewal term on at least 30 days’ written notice, and you can decline by not renewing.
            The older copy on info.zuper.co (effective April 2024) has no renewal price clause and instead asks
            for at least 14 days’ written notice of changes to billing terms. Your Order Form decides which
            applies, so ask which version it references.
          </p>

          <h2 id="payments">Payment fees</h2>
          <p>
            Zuper publishes its Zuper Pay fee structure (effective January 2025, US dollars): 2.9% card present,
            3.2% card not present, 2% extra for international cards, ACH at 1% capped at $5 and $15 per dispute.
            Tap to Pay on iPhone or Android costs $4 a month per user and an M2 terminal $4 a month per device.
            Arithmetic on those published rates: a $1,000 invoice costs $29 by card in person, $32 by card online
            and $5 by ACH.
          </p>
          <p>
            ServiceTitan does not publish its rates. It says ServiceTitan Payments fees vary by payment method and
            transaction type and directs questions to its fintech sales team, so ask for the rate sheet before you
            compare totals.
          </p>

          <h2 id="onboarding-support">Onboarding and support</h2>
          <p>
            ServiceTitan’s 10-K says professional services, principally onboarding and training, are generally
            invoiced separately; no amount is published. Zuper’s April 2024 terms provide implementation only if
            your Order Form includes it, with extra hours at its then-current hourly consultation rates, also not
            published. Zuper’s Support and Availability policy gives every customer Core Support 24 hours a day,
            Monday through Friday, and Premium Support 24 hours a day, 7 days a week, only if your Order Form
            includes it. It also targets 99.9% availability with service credits. Support hours for ServiceTitan
            are not documented on the pages we use.
          </p>

          <h2 id="data">Data export at exit</h2>
          <p>
            ServiceTitan’s terms say it will export your data on request, that fees may apply, and that it does
            not have to keep the data more than 60 days after termination. Zuper’s April 2026 terms give a 30-day
            export window after the agreement ends, then delete customer data, and bill export help at standard
            rates. Its April 2024 terms state no export window and say data may be deleted once an account is 90
            days or more delinquent. With either, export before the term ends.
          </p>

          <h2 id="quote-questions">What to ask in each quote</h2>
          <p><strong>ServiceTitan</strong></p>
          <ul>
            <li>The price of each package you are considering, not only the one recommended.</li>
            <li>Which users are counted and the price of adding one.</li>
            <li>Every Pro product you want, and whether each is included, flat priced or billed by usage.</li>
            <li>The onboarding and training fee, in writing.</li>
            <li>The ServiceTitan Payments rate sheet.</li>
            <li>The term length, renewal date, notice period and any renewal price terms on the Order Form.</li>
          </ul>
          <p><strong>Zuper</strong></p>
          <ul>
            <li>The price of Starter, Core and Premium, and how each user is counted.</li>
            <li>The user or usage limits on your Order Form and the overage rate above them.</li>
            <li>The length of the first term and the date the 30-day notice window opens.</li>
            <li>Which version of the Standard Terms the Order Form references.</li>
            <li>Any implementation fee, the hourly consultation rate and whether Premium Support is included.</li>
            <li>Which plan includes the features and integrations you need, such as Hover on Core and Premium.</li>
          </ul>

          <h2 id="which-to-choose">Which should you choose?</h2>
          <ul>
            <li><strong>Residential or commercial trade shop from four trucks to multiple locations:</strong> ServiceTitan, which names that audience and sells AI packages and Pro add-ons on top of Core.</li>
            <li><strong>Roofing or exteriors business:</strong> Zuper, which markets to that audience; see our <Link href="/by-industry/roofing" className={A}>roofing software</Link> page.</li>
            <li><strong>You want payment fees known before you sign:</strong> Zuper, which publishes its card and ACH rates.</li>
            <li><strong>You want published prices and shorter terms:</strong> compare <Link href="/compare/servicetitan-alternatives" className={A}>ServiceTitan alternatives</Link> and <Link href="/compare/zuper-alternatives" className={A}>Zuper alternatives</Link>.</li>
          </ul>
          <p>
            Comparing other quote-only tools? See{' '}
            <Link href="/compare/servicetitan-vs-fieldedge" className={A}>ServiceTitan vs FieldEdge</Link> and{' '}
            <Link href="/compare/servicetitan-vs-workiz" className={A}>ServiceTitan vs Workiz</Link>.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: ServiceTitan vs Zuper">
            Both are quote only, set the term in an Order Form, bill in advance and keep fees non-refundable.
            ServiceTitan publishes more about who it serves and how long contracts usually run (12 to 36 months),
            but not its payment rates, and leaving early costs all remaining payments. Zuper publishes its payment
            fees and a 30-day export window, renews for the length of your first term, and can change fees at
            renewal on 30 days’ notice. Get both quotes in writing for the same users and term. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains why we show only prices
            vendors publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/pricing/servicetitan" className="text-orange-600 hover:text-orange-800">ServiceTitan pricing →</Link>
            <Link href="/pricing/zuper" className="text-orange-600 hover:text-orange-800">Zuper pricing →</Link>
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
