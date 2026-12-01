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
 * /compare/jobber-vs-fieldroutes: targets "jobber vs fieldroutes" (and the reversed word order). No
 * GSC data for this topic yet.
 *
 * Jobber prices, team bands, billing options, trial, add-ons, payment fees and plan features come only
 * from /pricing/jobber (Jobber pricing page and help center, checked 2026-11-03; the page labels its
 * prices USD). Other Jobber facts reuse the live site: Terms of Service (last updated September 22,
 * 2026; cancel 30 days before renewal) read 2026-11-21 per /compare/jobber-vs-servicem8 and
 * /compare/jobber-vs-gorilladesk; home page industries list including landscaping and lawn care
 * (2026-11-21) and pest control page (2026-07-08) per /by-industry/landscaping and
 * /by-industry/pest-control; route optimization on Connect, Grow and Plus, web app, admins only (help
 * 2026-11-19); recurring jobs (help 2026-11-19); automatic payments from Connect, recurring jobs only,
 * attempted once (help 2026-11-20, per /guides/recurring-billing-software-for-service-businesses);
 * chemical tracking with registration numbers and target pests on "select plans", entered on jobber.com
 * not the mobile app (feature page and help 2026-11-07, per /guides/pesticide-application-record-software);
 * QuickBooks FAQs (2026-11-20); client export and account closing (help 2026-11-21); no branch feature
 * found (per /guides/multi-location-field-service-software, checked up to 2026-12-01). Jobber's lawn care
 * and landscaping pages blocked our checks (per /by-industry/landscaping), so no lawn-specific Jobber
 * feature is claimed. getjobber.com was not refetched.
 * FieldRoutes facts reuse /pricing/fieldroutes and the b23 FieldRoutes research notes, all checked
 * 2026-11-28 (pricing page, Terms of Service last updated June 13, 2025, payments, Right to Your Data,
 * pest control and lawn care pages), its enterprise page (2026-12-01, per
 * /guides/multi-location-field-service-software) and its April 2024 blog post on pesticide usage
 * tracking (checked 2026-11-30, per /guides/pesticide-application-record-software, used only for what
 * FieldRoutes says about itself). Fees are in U.S. Dollars per its Terms.
 * Conflicts, stated on the page: FieldRoutes' pricing page lists Sentricon, the tech mobile app and the
 * customer payment portal on both plans, while its pest control page lists Sentricon System
 * Integration, the FieldRoutes Mobile App and FieldRoutes Payments as add-ons; Jobber's pricing page
 * (renews unless set to non-renew) and its terms (cancel 30 days before renewal), both stated; Jobber
 * does not say whether extra seats bill the same on every billing option. The b23 notes flag the
 * FieldRoutes lawn care page summary as inconsistent, so it is used only for its feature list.
 * FieldRoutes publishes no prices: no FieldRoutes cost, estimate or usage arithmetic. Cost examples are
 * arithmetic on Jobber's published prices only. Deliberately not used: FieldRoutes' PCT Top 100 claim,
 * ServiceTitan's statement about which pest businesses suit FieldRoutes, Jobber's AI Receptionist
 * (allowance conflict, not relevant here), Jobber's ended introductory offer, Jobber's governing law
 * (not recorded), pesticide record rules, review sites, third-party price estimates and either vendor's
 * claims about the other. No new fetching. Nothing tested hands-on.
 */

const PATH = '/compare/jobber-vs-fieldroutes'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Jobber vs FieldRoutes (2026): User Bands vs Active-Customer Pricing'
const DESCRIPTION =
  'Jobber publishes user-band prices from $29 a month; FieldRoutes quotes by active customers on a two-year default term. Compare pest and lawn fit and contracts.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/jobber-vs-fieldroutes',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'Jobber vs FieldRoutes', href: PATH },
]

const rows: { feature: string; jobber: string; fr: string }[] = [
  { feature: 'What the price is based on', jobber: 'Plan plus users: 1 user, or bands of 5, 10 or 15 users; extra users $29 a month each; 16 or more users: contact sales', fr: 'The number of active customers; how they are counted and any minimum are not stated' },
  { feature: 'Published prices', jobber: 'Annual prepaid: Core $29, Connect $99, Grow $149 (1 user), Plus $399 (5 users); no commitment: $49, $139, $199, $499', fr: 'Not published: Growth and Corporate each say “Request Pricing”' },
  { feature: 'Plans', jobber: 'Core (1 user plus at most one extra seat), Connect, Grow and Plus', fr: 'Growth (“Ideal for small businesses”) and Corporate (“Perfect for scaling”), with the same feature list on the pricing page' },
  { feature: 'Billing options and trial', jobber: 'Annual prepaid (paid upfront), 1-year commitment billed monthly, or no commitment; 14-day trial of Grow, no credit card', fr: 'Invoiced monthly in advance, due on receipt; no free trial (“highly customizable”), demo instead' },
  { feature: 'First term and renewal', jobber: 'No term on the no-commitment option; 12 months on the other two; renews unless set to non-renew (terms: cancel 30 days before renewal)', fr: 'Two years from the Effective Date unless the Order Form says otherwise; renews for one year at a time; non-renewal notice at least 90 days before the term ends' },
  { feature: 'Price at renewal', jobber: 'Not documented in our sources', fr: 'Rises by the greater of 5% or its then current list prices, unless the Order Form says otherwise' },
  { feature: 'Leaving early and refunds', jobber: 'No-commitment option cancels any time; 1-year commitment bills to the end of the term; annual prepaid is non-refundable', fr: 'Termination fee equal to all remaining payments; fees non-cancelable and non-refundable' },
  { feature: 'Trade focus', jobber: 'Generalist; lists landscaping and lawn care among its industries and has a pest control page', fr: 'Pest control and lawn care solution pages; termite add-on for California Branch 3 WDO inspection reporting' },
  { feature: 'Chemical records', jobber: 'Chemicals and pesticides used on each job, with registration numbers and target pests; “select plans” (plan not named); entered on jobber.com, not the mobile app', fr: 'Inventory management for pesticides and chemicals; its blog says technicians document chemical usage in the mobile app; registration-number fields not documented' },
  { feature: 'Route optimization', jobber: 'From Connect ($99, 1 user, billed annually); reorders anytime visits by driving distance; web app, admins only', fr: 'Listed on both plans; Terms charge $0.50 per route optimized per technician (as of December 1, 2023)' },
  { feature: 'Recurring billing', jobber: 'Automatic payments from Connect, on recurring jobs only; a failed payment is tried once', fr: 'AutoPay, batch payments, automatic reminders and a card updater; payment portal listed on both plans, but Payments listed as an add-on on its pest page' },
  { feature: 'Payment fees', jobber: 'Cards online 2.9% + 30¢; Tap to Pay 2.7% + 30¢; ACH 1% (US only); instant payout +1%', fr: 'Not published; a separate processing agreement, with you registered as a sub-merchant' },
  { feature: 'QuickBooks', jobber: 'QuickBooks Online and Xero from Connect; no QuickBooks Desktop listed', fr: 'QuickBooks Online Integration listed as an add-on on its pest control page; price not published' },
  { feature: 'Multiple branches', jobber: 'No branch or franchise feature found in our sources', fr: 'Enterprise page lists Multi-Branch Management and reporting across offices; plan not stated' },
]

const faqs = [
  {
    question: 'Is Jobber cheaper than FieldRoutes?',
    answer:
      'We cannot say, because FieldRoutes publishes no prices. Its Growth and Corporate plans both say “Request Pricing”, and the subscription is based on the number of active customers. Jobber publishes its prices: for example, its 5-user Connect band, the first plan with route optimization and QuickBooks Online, is $149 a month billed annually. Ask FieldRoutes for a written quote on your real customer count and compare it with Jobber’s band for your team size.',
  },
  {
    question: 'How does each one charge?',
    answer:
      'Jobber charges by plan and number of users: one user, or bands of 5, 10 and 15 users, with extra users listed at $29 a month and teams of 16 or more sent to sales. FieldRoutes’ pricing page says the monthly subscription is based on the number of active customers. It does not say how an active customer is counted or whether there is a minimum, so ask in your quote.',
  },
  {
    question: 'Which fits pest control or lawn care?',
    answer:
      'FieldRoutes is built for these trades: its solution pages cover pest control (with pesticide and chemical inventory, Sentricon and a California Branch 3 WDO reporting add-on) and lawn care (routing, scheduling, dashboards and autopay). Jobber is a generalist that lists landscaping and lawn care among its industries and has a pest control page, with chemical tracking on select plans. Test both with your own routes and treatment records in a demo or trial.',
  },
  {
    question: 'Do Jobber and FieldRoutes track chemicals?',
    answer:
      'Both document something. Jobber says its chemical tracking records the chemicals and pesticides used on each job with registration numbers and target pests, on select plans, entered on jobber.com rather than the mobile app. FieldRoutes’ pest page lists inventory management for pesticides and chemicals, and a FieldRoutes blog post says technicians document chemical usage in the mobile app and office staff can pull state chemical reports, without naming states. If you file reports, ask each vendor to produce yours in a demo.',
  },
  {
    question: 'Is route optimization extra on either?',
    answer:
      'Jobber includes route optimization from Connect ($99 a month billed annually for one user), run on the web app by admins. FieldRoutes lists route optimization on both plans, and its Terms list a usage charge of $0.50 per route optimized per technician, stated as of December 1, 2023 and subject to revision. Ask FieldRoutes for current usage rates in your quote.',
  },
  {
    question: 'How long are the contracts, and can I cancel?',
    answer:
      'Jobber’s no-commitment option cancels at any time; a 1-year commitment bills to the end of the term, and annual prepaid is non-refundable. Its terms ask you to cancel 30 days before renewal. FieldRoutes’ Terms set a two-year initial term unless your Order Form says otherwise, renew for one year at a time unless you give notice at least 90 days before the term ends, and charge all remaining payments if you leave early.',
  },
  {
    question: 'Can I try Jobber or FieldRoutes for free?',
    answer:
      'Jobber offers a 14-day free trial of Grow with no credit card. FieldRoutes’ pricing page says it does not offer a free trial because the software is highly customizable, and offers a demo instead.',
  },
]

const sources = [
  { name: 'Jobber pricing (plans, bands, billing options, trial, add-ons, payment fees, plan features)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-03' },
  { name: 'Jobber Terms of Service (last updated September 22, 2026)', url: 'https://www.getjobber.com/terms-of-service/', checked: '2026-11-21' },
  { name: 'Jobber home (industries list includes landscaping and lawn care)', url: 'https://www.getjobber.com/', checked: '2026-11-21' },
  { name: 'Jobber pest control software', url: 'https://www.getjobber.com/industries/pest-control-software/', checked: '2026-07-08' },
  { name: 'Jobber chemical tracking (registration numbers, target pests)', url: 'https://www.getjobber.com/features/chemical-tracking/', checked: '2026-11-07' },
  { name: 'Jobber help: chemical tracking (select plans, jobber.com only)', url: 'https://help.getjobber.com/en/articles/chemical-tracking/', checked: '2026-11-07' },
  { name: 'Jobber help: Manage Team (extra seats, Core one-seat limit)', url: 'https://help.getjobber.com/en/articles/manage-teamhow-to-add-manage-and-deactivate-team-members/', checked: '2026-11-03' },
  { name: 'Jobber help: route optimization (Connect, Grow, Plus; web app, admins)', url: 'https://help.getjobber.com/en/articles/route-optimization-new-schedule/', checked: '2026-11-19' },
  { name: 'Jobber help: create a recurring job', url: 'https://help.getjobber.com/hc/en-us/articles/115009542848-Create-a-Recurring-Job', checked: '2026-11-19' },
  { name: 'Jobber help: automatic payments (recurring jobs, attempted once)', url: 'https://help.getjobber.com/hc/en-us/articles/360036931633-Automatic-Payments', checked: '2026-11-20' },
  { name: 'Jobber help: QuickBooks integration FAQs', url: 'https://help.getjobber.com/en/articles/quickbooks-integration-faqs/', checked: '2026-11-20' },
  { name: 'Jobber help: bank payments (ACH)', url: 'https://help.getjobber.com/hc/en-us/articles/1500004781762-Bank-Payments-ACH', checked: '2026-11-03' },
  { name: 'Jobber help: Tap to Pay', url: 'https://help.getjobber.com/hc/en-us/articles/34647042014615-Tap-to-Pay', checked: '2026-11-03' },
  { name: 'Jobber help: export client information', url: 'https://help.getjobber.com/en/articles/export-client-information/', checked: '2026-11-21' },
  { name: 'Jobber help: permanently close an account', url: 'https://help.getjobber.com/en/articles/how-do-i-permanently-close-my-account/', checked: '2026-11-21' },
  { name: 'Jobber help: properties (no branch feature found)', url: 'https://help.getjobber.com/en/articles/properties/', checked: '2026-11-19' },
  { name: 'FieldRoutes pricing: Growth and Corporate plans (active customers, no free trial)', url: 'https://www.fieldroutes.com/company/pricing', checked: '2026-11-28' },
  { name: 'FieldRoutes Terms of Service (last updated June 13, 2025)', url: 'https://www.fieldroutes.com/terms-of-service', checked: '2026-11-28' },
  { name: 'FieldRoutes payments (AutoPay, card updater)', url: 'https://www.fieldroutes.com/operations-suite/payments', checked: '2026-11-28' },
  { name: 'FieldRoutes right to your data', url: 'https://www.fieldroutes.com/company/right-to-your-data', checked: '2026-11-28' },
  { name: 'FieldRoutes pest control software (add-ons, chemical inventory)', url: 'https://www.fieldroutes.com/solutions/pest-control-software', checked: '2026-11-28' },
  { name: 'FieldRoutes lawn care software', url: 'https://www.fieldroutes.com/solutions/lawn-care-software', checked: '2026-11-28' },
  { name: 'FieldRoutes enterprise (multiple branches, reporting across offices)', url: 'https://www.fieldroutes.com/solutions/enterprise', checked: '2026-12-01' },
  { name: 'FieldRoutes blog: pesticide usage tracking (April 2024; statements about FieldRoutes only)', url: 'https://fieldroutes.com/blog/pest-control-pesticide-usage-tracking-apps', checked: '2026-11-30' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function JobberVsFieldRoutesPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/jobber-vs-fieldroutes"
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
            Jobber vs FieldRoutes: <span className="text-orange-400">priced by your team or by your customer list</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            A generalist with published user-band prices against a pest and lawn platform sold by quote,
            compared on billing basis, trade tools, payments and contract terms, from each vendor’s own pages
            checked between July and December 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            <strong>Jobber</strong> publishes its prices and charges by users: $29 a month billed annually for
            one user on Core, then bands of 5, 10 and 15 users, with a 14-day trial and a no-commitment option
            you can cancel at any time. <strong>FieldRoutes</strong> publishes no prices: its Growth and
            Corporate plans are quote only and based on the number of active customers. It is built for pest
            control and lawn care, with route optimization listed on both plans and pesticide and chemical
            inventory on its pest control page, and
            its Terms set a two-year default term, 90 days’ non-renewal notice, renewal increases of at least
            5% and a fee of all remaining payments if you leave early. Choose Jobber for known costs and
            flexible terms; get a FieldRoutes quote if you want a pest-focused platform and can commit for
            longer.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Jobber vs FieldRoutes at a glance</h2>
          <p className={SUB}>
            Documented facts and published prices only, not a hands-on test or a score. Jobber prices are in
            USD; FieldRoutes publishes none. Sources and check dates are at the end of this page.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">Jobber</th>
                  <th scope="col" className="p-3.5">FieldRoutes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.jobber}</td>
                    <td className="p-3.5">{r.fr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="pricing-basis">Pricing: headcount vs active customers</h2>
          <p>
            Jobber sets the price by plan, user count and billing option. Billed annually, Core is $29 for one
            user (with one extra seat at most), Connect $99 and Grow $149 for one user, and Plus $399 for five
            users. In bands, Connect is $149, $229 and $299 for 5, 10 and 15 users, Grow $229, $299 and $399,
            and Plus $399, $449 and $529. Extra users are listed at $29 a month, and teams of 16 or more contact
            sales. With no commitment, Core is $49, Connect $139, Grow $199 and Plus $499. Jobber does not say
            whether extra seats bill the same on every billing option. Every band is in our{' '}
            <Link href="/pricing/jobber" className={A}>Jobber pricing</Link> guide.
          </p>
          <p>
            FieldRoutes’ pricing page says the monthly subscription is based on the number of active customers
            and that each implementation is tailored to the business. It does not say how an active customer is
            counted, whether there is a minimum or what each customer costs. So a FieldRoutes bill follows the
            size of your customer list, while a Jobber bill follows the number of people who log in. A route
            business with a small crew and a long list of recurring accounts should ask FieldRoutes how the
            count works before comparing. See{' '}
            <Link href="/pricing/fieldroutes" className={A}>FieldRoutes pricing</Link>.
          </p>
          <p>
            One stated conflict on the FieldRoutes side: its pricing page lists Sentricon, the tech mobile app
            and the customer payment portal on both plans, while its pest control page lists Sentricon System
            Integration, the FieldRoutes Mobile App and FieldRoutes Payments as add-ons, along with QuickBooks
            Online Integration, Commercial and Multi-Unit Pest Control, WDO Inspection Reporting for California
            Branch 3, Marketing Pro and Fleet Pro. No add-on price is published. Ask which ones your quote
            includes.
          </p>

          <h2 id="cost-examples">What Jobber costs for pest and lawn crews</h2>
          <p>
            Arithmetic on Jobber’s published annual-prepaid prices only, using Connect, the first plan with
            route optimization, automatic payments and QuickBooks Online, or Grow where job costing is needed.
            FieldRoutes publishes no prices, so there is no FieldRoutes figure to set beside these.
          </p>
          <ul>
            <li><strong>Solo technician:</strong> Connect for one user at $99 a month, paid as $1,188 upfront for the year, or $139 a month ($1,668 a year) with no commitment.</li>
            <li><strong>Owner plus two technicians (three users):</strong> the Connect 5-user band at $149 a month ($1,788 a year), less than one user plus two $29 seats ($157).</li>
            <li><strong>Eight-person crew that needs job costing:</strong> the Grow 10-user band at $299 a month ($3,588 a year), less than the 5-user band plus three seats ($229 + 3 × $29 = $316).</li>
            <li><strong>Fifteen users on Grow:</strong> the 15-user band at $399 a month ($4,788 a year). A sixteenth user means contacting Jobber sales.</li>
          </ul>
          <p>
            Jobber’s published price does not depend on how many customers you serve; its pricing page sets it
            by plan, users and billing option. Add card and bank fees on top (see payments below).
          </p>

          <h2 id="trades">Pest and lawn tools: what each documents</h2>
          <p>
            FieldRoutes is built mainly for pest control. Its pest control page lists inventory management for
            pesticides and chemicals, routes optimized by the best days, times and stop sequences, and add-ons
            such as Commercial and Multi-Unit Pest Control, Sentricon System Integration and WDO Inspection
            Reporting for California Branch 3. A FieldRoutes blog post from April 2024 says technicians
            document chemical usage in the mobile app and office staff can pull state chemical reports, without
            naming states or listing fields. Its lawn care page lists intelligent routing, a dynamic scheduler,
            interactive dashboards, an API, a mobile app and payment processing with autopayments.
          </p>
          <p>
            Jobber is a generalist. It lists landscaping and lawn care among its industries and has a pest
            control page, but its lawn care and landscaping pages blocked our checks, so we claim no
            lawn-specific Jobber feature. Its chemical tracking page says it records the chemicals and
            pesticides used on each job with registration numbers and target pests; its help center says the
            feature is on select plans, without naming them, and is entered on jobber.com, not in the mobile
            app. Recurring jobs repeat visits on a schedule. Neither vendor’s sources, as we read them, name a
            specific state report. Our{' '}
            <Link href="/guides/pesticide-application-record-software" className={A}>pesticide application record software</Link>{' '}
            guide compares what each tool stores, and our{' '}
            <Link href="/by-industry/pest-control" className={A}>pest control</Link> and{' '}
            <Link href="/by-industry/landscaping" className={A}>landscaping</Link> pages cover more tools.
          </p>

          <h2 id="routing">Route optimization and branches</h2>
          <p>
            Jobber’s help center lists route optimization on Connect, Grow and Plus. It reorders
            &ldquo;anytime&rdquo; visits by driving distance, runs on the web app rather than the mobile app,
            and only admins can run it; GPS tracking also starts on Connect. FieldRoutes lists route
            optimization on both plans, and its Terms list a usage charge of $0.50 per route optimized per
            technician, stated as of December 1, 2023 and subject to revision. See our{' '}
            <Link href="/guides/route-optimization-software" className={A}>route optimization software</Link>{' '}
            guide.
          </p>
          <p>
            For several offices, FieldRoutes’ enterprise page lists Multi-Branch Management and reporting that
            compares performance across offices, without naming the plan, and its Terms charge the Marketing Pro
            add-on separately for each office or location. We found no branch or franchise feature for Jobber in
            the sources we could read. See our{' '}
            <Link href="/guides/multi-location-field-service-software" className={A}>multi-location field service software</Link>{' '}
            guide.
          </p>

          <h2 id="payments">Recurring billing, payments and QuickBooks</h2>
          <p>
            Jobber starts automatic payments on Connect. They work on recurring jobs, charge the customer’s card
            or bank account, and are attempted only once, so a failed charge is yours to collect. Jobber
            Payments lists 2.9% + 30¢ for cards paid online, 2.7% + 30¢ for Tap to Pay, 1% for US bank (ACH)
            payments and an extra 1% for instant payouts.
          </p>
          <p>
            FieldRoutes’ payments page lists AutoPay, batch payments, automatic reminders and a card updater
            for lost, stolen, expired and closed cards, but no processing rates. Its Terms require a separate
            payment processing agreement, with you registered as a sub-merchant, and that provider must handle
            all electronic payments in the software. Its Right to Your Data page says it will not charge to
            extract payment tokens from FieldRoutes Payments and will do it within 10 business days. Our{' '}
            <Link href="/guides/recurring-billing-software-for-service-businesses" className={A}>recurring billing software</Link>{' '}
            guide compares both with other tools.
          </p>
          <p>
            For accounting, Jobber syncs with QuickBooks Online and Xero from Connect and lists no QuickBooks
            Desktop. FieldRoutes’ pest page lists a QuickBooks Online Integration as an add-on with no published
            price. See our <Link href="/quickbooks" className={A}>QuickBooks guide</Link>.
          </p>

          <h2 id="contracts">Contracts, renewals and leaving</h2>
          <p>
            Jobber sells each plan three ways: annual prepaid (paid upfront and non-refundable), a one-year
            commitment billed monthly that keeps billing until the term ends, or no commitment at a higher rate
            that you can cancel at any time, ending after the current billing period. Its pricing page says
            plans renew automatically unless set to non-renew, and its Terms of Service (last updated September
            22, 2026) ask you to cancel 30 days before renewal. You can upgrade at any time and downgrade at the
            end of a billing cycle. We did not record the governing law in Jobber’s terms.
          </p>
          <p>
            FieldRoutes’ Terms of Service (last updated June 13, 2025), with Field Service Holdings, LLC as the
            contracting party, set a two-year initial term from the Effective Date unless your Order Form says
            otherwise, then renew for one-year periods. Notice of non-renewal must reach its legal department in
            writing at least 90 days before the term ends. Renewal pricing rises by the greater of 5% or its then
            current list prices unless the Order Form says otherwise, so 5% is a floor, not a cap. Leaving early
            brings a termination fee equal to all the remaining payments. Fees are in U.S. Dollars and
            non-refundable, late amounts carry 1.5% a month, onboarding is billed on a time and materials or per
            project basis, and disputes go to binding individual arbitration under Delaware law. Our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            compares these clauses across vendors.
          </p>
          <p>
            Getting your data out also differs. Jobber says data in a closed account is no longer retrievable,
            and client export as CSV or vCard is on select plans. FieldRoutes offers a self-serve CSV export of
            names, addresses, emails, balances and more at any time, and its Terms promise commercially
            reasonable efforts to export in Microsoft SQL Server backup format (.BAK), with no duty to keep data
            more than 60 days after termination. Export before you leave either one.
          </p>

          <h2 id="which-to-choose">Which should you choose?</h2>
          <ul>
            <li><strong>Small pest or lawn crew that wants known costs:</strong> Jobber, from Connect at $99 for one user or $149 for the 5-user band billed annually, with a trial first.</li>
            <li><strong>Want to avoid a long contract:</strong> Jobber’s no-commitment option; FieldRoutes’ default first term is two years.</li>
            <li><strong>Pest-focused platform with Sentricon, termite reporting add-ons and chemical inventory:</strong> FieldRoutes, by quote.</li>
            <li><strong>Several branches or offices:</strong> FieldRoutes documents multi-branch management; we found no Jobber branch feature.</li>
            <li><strong>ACH payments at a published rate:</strong> Jobber, at 1% in the US; FieldRoutes publishes no rates.</li>
            <li><strong>Large customer list, small team:</strong> get a FieldRoutes quote on your active customer count and set it beside Jobber’s band for your headcount.</li>
          </ul>
          <p>
            Looking wider? See <Link href="/compare/jobber-alternatives" className={A}>Jobber alternatives</Link>{' '}
            and <Link href="/compare/fieldroutes-alternatives" className={A}>FieldRoutes alternatives</Link>, or
            related pairs: <Link href="/compare/jobber-vs-gorilladesk" className={A}>Jobber vs GorillaDesk</Link>,{' '}
            <Link href="/compare/jobber-vs-service-autopilot" className={A}>Jobber vs Service Autopilot</Link>,{' '}
            <Link href="/compare/gorilladesk-vs-fieldroutes" className={A}>GorillaDesk vs FieldRoutes</Link>,{' '}
            <Link href="/compare/fieldroutes-vs-pestpac" className={A}>FieldRoutes vs PestPac</Link>,{' '}
            <Link href="/compare/servicetitan-vs-fieldroutes" className={A}>ServiceTitan vs FieldRoutes</Link>,{' '}
            <Link href="/compare/housecall-pro-vs-fieldroutes" className={A}>Housecall Pro vs FieldRoutes</Link> and{' '}
            <Link href="/compare/jobber-vs-pestpac" className={A}>Jobber vs PestPac</Link>.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: Jobber vs FieldRoutes">
            Jobber publishes user-band prices, offers a trial and a no-commitment option, and covers pest and
            lawn work as a generalist with chemical tracking on select plans. FieldRoutes is quote only, priced
            on active customers, built for pest control and lawn care, and defaults to a two-year term with
            renewal increases of at least 5%. Price Jobber from its bands, get a FieldRoutes quote on your real
            customer count, and read the term before you sign. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains why we show only prices
            vendors publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/pricing/jobber" className="text-orange-600 hover:text-orange-800">Jobber pricing →</Link>
            <Link href="/pricing/fieldroutes" className="text-orange-600 hover:text-orange-800">FieldRoutes pricing →</Link>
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
