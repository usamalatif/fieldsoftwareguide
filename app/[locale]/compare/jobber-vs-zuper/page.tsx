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
 * /compare/jobber-vs-zuper: targets "jobber vs zuper". No GSC data for this topic yet.
 *
 * Jobber facts come only from /pricing/jobber: Jobber's pricing page (plans, team-size bands, billing
 * options, trial, feature table, payment fees) and help center (Manage Team, payout window, bank
 * payments, Tap to Pay), all checked 2026-11-03. getjobber.com was not refetched. Jobber's pricing
 * page prices in USD, excluding sales tax. Zuper facts come only from /pricing/zuper and the b23 Zuper
 * research notes, all checked 2026-11-28: pricing URL (404), home page, dispatch software cost blog
 * (August 8, 2025), Hover integration doc, Zuper Pay fee structure (effective January 2025, USD),
 * Support and Availability policy (effective April 2026) and two versions of its Standard Terms.
 *
 * Conflicts: Zuper's zuper.co terms (April 2026) allow fee changes at renewal on 30 days' notice and
 * give a 30-day export window, while its info.zuper.co terms (April 2024) have neither and ask for 14
 * days' notice of billing changes; both are stated. Zuper's blog says providers "like Zuper typically"
 * charge per user, reported as written, not as Zuper's confirmed billing basis. Both vendors name a
 * plan "Core"; the page says they are different plans.
 *
 * Deliberately not used: any Zuper subscription price (none published) and any Zuper cost arithmetic,
 * third-party Zuper prices and trial claims, an "unlimited employees" line seen only in a search
 * snippet, the G2 page on a Zuper subdomain, Zuper's blog comparing itself with Jobber, Jobber facts
 * found only outside /pricing/jobber (its Terms of Service 30-day renewal notice, offline use, data
 * export, roofing industry listing), Jobber's ended introductory offer, ratings and review counts.
 * Jobber's governing law and Zuper's accounting integrations are not documented in our sources, so
 * neither is stated. The only cost arithmetic is on Jobber's published prices. Nothing tested
 * hands-on.
 */

const PATH = '/compare/jobber-vs-zuper'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Jobber vs Zuper (2026): Published Plans vs Quote-Only Pricing'
const DESCRIPTION =
  'Jobber publishes prices by team size from $29 a month; Zuper is quote only. Compare plans, team fit, QuickBooks, payment fees, trials and renewal terms.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/jobber-vs-zuper',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'Jobber vs Zuper', href: PATH },
]

const rows: { feature: string; jobber: string; zuper: string }[] = [
  { feature: 'Subscription price', jobber: 'Published: Core $29, Connect $99, Grow $149 for 1 user, Plus $399 for 5 users a month, annual prepaid (USD)', zuper: 'Not published: pricing URL returned a 404 and the home page offers a demo' },
  { feature: 'Plans', jobber: 'Core, Connect, Grow and Plus', zuper: 'Starter, Core and Premium (its Core is not Jobber’s Core)' },
  { feature: 'Team-size pricing', jobber: '1 user, or bands of 5, 10 and 15 users; extra users $29 a month; Core allows one extra seat; 16+ users contact sales', zuper: 'User or usage limits set in your Order Form, with overage charges above them; per-user basis not confirmed' },
  { feature: 'Billing options', jobber: 'Annual prepaid, 1-year commitment billed monthly, or no commitment (Core $29, $39 or $49)', zuper: 'Invoiced in advance per your Order Form, payable in US dollars within 15 days' },
  { feature: 'Free trial', jobber: '14 days on Grow, no credit card', zuper: 'None on the pages we checked; demo only' },
  { feature: 'Term and renewal', jobber: 'No commitment: cancel any time; 1-year commitment: billed until the term ends; all renew automatically unless set to non-renew', zuper: 'First term set in your Order Form; renews for the same length unless notice at least 30 days before it ends' },
  { feature: 'Refunds and early exit', jobber: 'Annual prepaid is non-refundable; access runs to the end of the term', zuper: 'Fees non-cancellable and non-refundable; no termination for convenience' },
  { feature: 'Price changes', jobber: 'Not stated on its pricing page', zuper: 'April 2026 terms: fees can change for a renewal term on 30 days’ notice. April 2024 terms: 14 days’ notice of billing changes' },
  { feature: 'Routing and dispatch', jobber: 'Routing and GPS tracking from Connect', zuper: 'Starter: live technician tracking, travel time, routes. Core: route optimization, recurring routes, territories. Premium: rules-based dispatch board' },
  { feature: 'QuickBooks and accounting', jobber: 'QuickBooks Online and Xero sync from Connect; QuickBooks Desktop not listed', zuper: 'Not documented in our sources' },
  { feature: 'Other integrations', jobber: 'App marketplace on every plan; Zapier and Gusto from Connect; API on Plus', zuper: 'Hover on Core and Premium only' },
  { feature: 'Card fees', jobber: '2.9% + 30¢ online; 2.7% + 30¢ Tap to Pay (US and Canada); instant payout +1%', zuper: '2.9% card present, 3.2% card not present, 2% extra on international cards; Tap to Pay $4 a month per user' },
  { feature: 'Bank (ACH) payments', jobber: '1% (US only); no cap listed', zuper: '1%, capped at $5; $15 per dispute (card or ACH)' },
  { feature: 'Support', jobber: 'Premium Support included on Plus', zuper: 'Core Support 24 hours a day, Monday to Friday; Premium Support 24/7 only if on your Order Form (price not published)' },
]

const faqs = [
  {
    question: 'Is Jobber cheaper than Zuper?',
    answer:
      'We cannot say, because Zuper does not publish subscription prices. Jobber does: billed annually, Core is $29 a month for one user, Connect $99, Grow $149, and Plus $399 for five users, with 5, 10 and 15 user bands. To compare, ask Zuper for a written quote for the same number of users, the plan level you need and the length of the first term.',
  },
  {
    question: 'How do Jobber and Zuper charge for a bigger team?',
    answer:
      'Jobber sells Connect, Grow and Plus in bands of 5, 10 and 15 users, lists extra users at $29 a month and sends teams of 16 or more to sales. Zuper does not publish how it counts users. Its terms refer to user or usage limits set in your Order Form, with overage charges above them, and its blog says providers like Zuper typically charge per user. Ask Zuper how users are counted and whether office and field staff cost the same.',
  },
  {
    question: 'Does Zuper have a free trial like Jobber?',
    answer:
      'Jobber offers a 14-day free trial of Grow with no credit card required. We found no Zuper free trial on the pages we checked: its home page offers a demo, and its pricing URL returned a 404.',
  },
  {
    question: 'Which works with QuickBooks?',
    answer:
      'Jobber syncs with QuickBooks Online and Xero from Connect, $99 a month billed annually for one user, and does not list QuickBooks Desktop. Zuper’s accounting integrations are not documented in the sources we use, so ask Zuper directly which QuickBooks version it supports and on which plan.',
  },
  {
    question: 'What are the payment processing fees?',
    answer:
      'Jobber lists 2.9% + 30¢ for cards paid online, 2.7% + 30¢ for Tap to Pay, 1% for US bank (ACH) payments and an extra 1% for instant payouts. Zuper Pay lists 2.9% card present, 3.2% card not present, 2% extra on international cards, ACH at 1% capped at $5, $15 per dispute and Tap to Pay at $4 a month per user.',
  },
  {
    question: 'Can I cancel Jobber or Zuper at any time?',
    answer:
      'Jobber’s no-commitment monthly billing can be cancelled at any time, while a 1-year commitment keeps billing until the term ends and annual prepaid is non-refundable. Zuper’s Standard Terms set the first term in your Order Form, renew it for the same length unless either side gives notice at least 30 days before it ends, make fees non-refundable and allow no termination for convenience.',
  },
]

const sources = [
  { name: 'Jobber pricing (plans, team-size bands, billing options, trial, feature table, payment fees)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-03' },
  { name: 'Jobber help: Manage Team (extra seats, Core one-seat limit)', url: 'https://help.getjobber.com/en/articles/manage-teamhow-to-add-manage-and-deactivate-team-members/', checked: '2026-11-03' },
  { name: 'Jobber help: Jobber Payments payout window', url: 'https://help.getjobber.com/en/articles/jobber-payments-payout-window/', checked: '2026-11-03' },
  { name: 'Jobber help: bank payments (ACH)', url: 'https://help.getjobber.com/hc/en-us/articles/1500004781762-Bank-Payments-ACH', checked: '2026-11-03' },
  { name: 'Jobber help: Tap to Pay', url: 'https://help.getjobber.com/hc/en-us/articles/34647042014615-Tap-to-Pay', checked: '2026-11-03' },
  { name: 'Zuper pricing URL (returned 404)', url: 'https://www.zuper.co/pricing', checked: '2026-11-28' },
  { name: 'Zuper home (audience, demo, no published prices)', url: 'https://www.zuper.co/', checked: '2026-11-28' },
  { name: 'Zuper blog: dispatch software cost (Starter, Core, Premium features; per-user wording)', url: 'https://www.zuper.co/blog/dispatch-software-cost', checked: '2026-11-28' },
  { name: 'Zuper docs: Hover integration (Core and Premium only)', url: 'https://docs.zuper.co/Integrations/Measurements_and_estimations/Zuper_Hover', checked: '2026-11-28' },
  { name: 'Zuper Pay fee structure (effective January 2025)', url: 'https://info.zuper.co/en/zuperpay-fee', checked: '2026-11-28' },
  { name: 'Zuper Support and Availability (effective April 2026)', url: 'https://info.zuper.co/-support-and-availability', checked: '2026-11-28' },
  { name: 'Zuper Standard Terms on zuper.co (effective April 2026)', url: 'https://www.zuper.co/terms-conditions', checked: '2026-11-28' },
  { name: 'Zuper Standard Terms on info.zuper.co (effective April 2024)', url: 'https://info.zuper.co/en/standard-terms', checked: '2026-11-28' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function JobberVsZuperPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/jobber-vs-zuper"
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
            Jobber vs Zuper: <span className="text-orange-400">a price list or a quote</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Team-size pricing, plan features, accounting, payment fees, trials and contract terms, from each
            vendor’s own pages, checked November 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="November 2026">
          <p>
            <strong>Jobber</strong> publishes every price up to 15 users: billed annually, Core is $29 a month
            for one user, Connect $99 and Grow $149, Plus $399 for five users, with 5, 10 and 15 user bands, extra
            users at $29 and a 14-day trial. <strong>Zuper</strong> publishes no subscription prices: its plans,
            Starter, Core and Premium, are sold by quote after a demo, on terms that renew for the length of your
            first term unless you give 30 days’ notice. Zuper does publish its payment fees, including ACH at 1%
            capped at $5. Choose Jobber if you want to know the cost and cancel monthly; get a Zuper quote if its
            dispatch tiers or Hover integration fit your work.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Jobber vs Zuper at a glance</h2>
          <p className={SUB}>
            Documented capabilities and published prices only, not a hands-on test or a score. Prices are monthly.
            Sources and check dates are at the end of this page.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">Jobber</th>
                  <th scope="col" className="p-3.5">Zuper</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.jobber}</td>
                    <td className="p-3.5">{r.zuper}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="pricing">Pricing: a published grid vs a quote</h2>
          <p>
            Jobber’s pricing page shows a price for every plan, team size and billing option, in USD excluding
            sales tax. Billed annually, Core is $29 a month for one user, Connect $99, Grow $149 and Plus $399 for
            five users. Each plan comes three ways: annual prepaid (the lowest rate, billed upfront for the year),
            a one-year commitment billed monthly, or no commitment at the highest rate. For Core that is $29, $39
            or $49 a month. The full grid is in our{' '}
            <Link href="/pricing/jobber" className={A}>Jobber pricing</Link> guide.
          </p>
          <p>
            Zuper shows none of this. Its pricing URL returned a 404 when we checked, its home page offers a demo,
            and its own cost article tells readers to contact Zuper or book a demo for pricing. That article names
            three plans, Starter, Core and Premium, and describes what each adds, but gives no price. Zuper’s
            Core and Jobber’s Core share a name only: they are different plans from different vendors, so do not
            line them up when you compare. See{' '}
            <Link href="/pricing/zuper" className={A}>Zuper pricing</Link> for what its pages do say.
          </p>

          <h2 id="team-size">Team-size fit: what Jobber prints and what you must ask Zuper</h2>
          <p>
            Jobber sells Core for one user, with one extra seat at most. Connect and Grow start at one user, and
            Connect, Grow and Plus come in bands of 5, 10 and 15 users. Billed annually, Connect is $149, $229 and
            $299 for those bands and Grow $229, $299 and $399; Plus is $399, $449 and $529. Extra users are listed
            at $29 a month, and teams of 16 or more contact sales. Arithmetic on those published prices: a
            three-person crew on Connect pays $149 for the 5-user band, against $157 for one user plus two extra
            seats ($99 + 2 × $29). Jobber does not say whether extra seats bill on the same terms for annual and
            monthly plans, so confirm at checkout.
          </p>
          <p>
            Zuper publishes no team-size price. Its Standard Terms refer to user or usage limits set in your Order
            Form and charge overages above them, without defining a user. Its blog says providers like Zuper
            typically charge per user, which is not the same as Zuper stating its own basis. Tap to Pay is priced
            per user, at $4 a month. Ask Zuper:
          </p>
          <ul>
            <li>How users are counted, and whether office and field staff cost the same.</li>
            <li>Whether there is a minimum number of users.</li>
            <li>What an extra user costs mid-term, since overages apply above your Order Form limits.</li>
            <li>The price of Starter, Core and Premium at your team size, in writing.</li>
          </ul>

          <h2 id="features">What each documents by plan</h2>
          <p>
            Jobber’s feature table runs from Core (client manager, client hub, online booking, scheduling, quotes,
            invoices, online payments and the app marketplace) to Connect (reminders, routing, GPS tracking,
            checklists, time and expense tracking, QuickBooks Online and Xero sync), Grow (two-way texting, job
            costing, optional line items on quotes) and Plus (crew scheduling, job profit alerts, a custom report
            builder, Premium Support and API access).
          </p>
          <p>
            Zuper’s documented plan differences are about dispatch. Starter includes the mobile and desktop apps,
            live technician tracking, travel time between jobs and routes. Core adds route optimization, recurring
            routes and service territories, and its help docs say the Hover integration needs Core or Premium.
            Premium adds rules-based dispatch board configuration, such as custom board colors and icons. Its cost
            article also names work orders, timekeeping, invoicing and inventory as cost factors without saying
            which plan includes them, so ask. Zuper markets itself to service, roofing and exteriors businesses;
            if that is your trade, see our <Link href="/by-industry/roofing" className={A}>roofing software</Link>{' '}
            page. For how route optimization differs across tools, see our{' '}
            <Link href="/guides/route-optimization-software" className={A}>route optimization guide</Link>.
          </p>

          <h2 id="integrations">QuickBooks and integrations</h2>
          <p>
            Jobber syncs with QuickBooks Online and Xero from Connect, so a solo operator who needs accounting sync
            pays $99 a month billed annually, not $29. It adds Zapier and Gusto on Connect and API access on Plus,
            and does not list QuickBooks Desktop. Zuper’s accounting integrations are not documented in the sources
            we use; the integration we can confirm is Hover, on Core and Premium only. Ask Zuper which accounting
            system it syncs with and on which plan. Our <Link href="/quickbooks" className={A}>QuickBooks guide</Link>{' '}
            and <Link href="/guides/field-service-software-integrations" className={A}>integrations guide</Link>{' '}
            cover other tools.
          </p>

          <h2 id="payments">Payment fees</h2>
          <p>
            Both publish their payment rates, and the shapes differ. Jobber lists 2.9% + 30¢ for cards paid online,
            2.7% + 30¢ for Tap to Pay in its app (US and Canada), 1% for US bank (ACH) payments with no cap listed,
            and an extra 1% for instant payouts. After the first payout, card payments follow a 2-business-day
            schedule.
          </p>
          <p>
            Zuper Pay’s fee structure (effective January 2025, in US dollars) lists 2.9% for card-present payments
            and 3.2% for card-not-present, with no fixed per-transaction fee printed, plus 2% on international
            cards. ACH is 1% capped at $5, and disputes cost $15. Tap to Pay costs $4 a month per user, and an M2
            terminal $4 a month per device. Zuper does not list payout timing. If customers pay large invoices by
            bank transfer, Zuper’s ACH cap is the term to note; if they pay online by card, compare Jobber’s 2.9%
            + 30¢ with Zuper’s 3.2%.
          </p>

          <h2 id="contracts">Trials and contract terms</h2>
          <p>
            Jobber offers a 14-day free trial of Grow with no credit card. Its no-commitment billing can be
            cancelled at any time, with the subscription ending after the current billing period. A one-year
            commitment billed monthly keeps billing until the 12-month term ends, and annual prepaid is billed
            upfront and non-refundable. All three renew automatically unless set to non-renew. You can upgrade any
            time and downgrade at the end of a billing cycle.
          </p>
          <p>
            Zuper offers a demo; we found no free trial. Its Standard Terms (April 2026) set the first term in your
            Order Form without stating a length, then renew it for the same length unless either side gives notice
            at least 30 days before it ends. Fees are invoiced in advance, due within 15 days, non-cancellable and
            non-refundable, and there is no termination for convenience. Zuper can change fees for a renewal term
            on 30 days’ written notice, and you get 30 days after the agreement ends to export your data. An older
            April 2024 copy of the terms has no renewal price clause or export window and asks for 14 days’ notice
            of billing changes, so ask which version your Order Form references. Zuper’s terms are governed by
            Washington State law; Jobber’s governing law is not recorded in our sources. Our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            explains what to check before you sign.
          </p>

          <h2 id="support">Support</h2>
          <p>
            Jobber includes Premium Support on Plus. Zuper gives every customer Core Support, 24 hours a day Monday
            to Friday excluding holidays, and Premium Support around the clock only if your Order Form includes it;
            that price is not published. Zuper targets 99.9% availability, with service credits if it falls short
            and you report it within 72 hours.
          </p>

          <h2 id="which-to-choose">Which should you choose?</h2>
          <ul>
            <li><strong>You want to know the price before a sales call:</strong> Jobber.</li>
            <li><strong>Solo or a team of up to 15:</strong> Jobber prints a price for you; Zuper needs a quote.</li>
            <li><strong>You want to cancel monthly:</strong> Jobber’s no-commitment option. Zuper renews for your full first-term length.</li>
            <li><strong>QuickBooks Online sync confirmed before you sign:</strong> Jobber from Connect; ask Zuper.</li>
            <li><strong>Hover measurements or rules-based dispatch tiers:</strong> get a Zuper quote for Core or Premium.</li>
            <li><strong>Large invoices paid by bank transfer:</strong> Zuper caps ACH at $5; Jobber charges 1% with no cap listed.</li>
          </ul>
          <p>
            Looking wider? See <Link href="/compare/jobber-alternatives" className={A}>Jobber alternatives</Link>,{' '}
            <Link href="/compare/zuper-alternatives" className={A}>Zuper alternatives</Link> and{' '}
            <Link href="/compare/servicetitan-vs-zuper" className={A}>ServiceTitan vs Zuper</Link>, where both tools
            are quote only. For another published-price matchup, read{' '}
            <Link href="/compare/jobber-vs-quoteiq" className={A}>Jobber vs QuoteIQ</Link>.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: Jobber vs Zuper">
            Jobber lets you price your team today, from $29 a month for one user up to published 15-user bands,
            with a free trial and a no-commitment option. Zuper asks you to book a demo, sells Starter, Core and
            Premium by quote and renews for your full first term unless you give 30 days’ notice. Get Zuper’s quote,
            user count and term in writing before you compare. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains why we show only prices
            vendors publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/pricing/jobber" className="text-orange-600 hover:text-orange-800">Jobber pricing →</Link>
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
