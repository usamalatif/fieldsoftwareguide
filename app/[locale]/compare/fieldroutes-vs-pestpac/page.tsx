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
 * /compare/fieldroutes-vs-pestpac: targets "fieldroutes vs pestpac" (and the reversed word order).
 * No GSC data for this topic yet.
 *
 * FieldRoutes facts reuse /pricing/fieldroutes and the b23 FieldRoutes research notes, all checked
 * 2026-11-28: pricing page (Growth and Corporate, "Request Pricing", active-customer basis, no free
 * trial), Terms of Service (last updated June 13, 2025), payments page, Right to Your Data page, pest
 * control page (add-ons) and lawn care page. PestPac facts reuse /pricing/pestpac and the b26 PestPac
 * research notes, all checked 2026-11-29: pestpac.com home page (pricing FAQ, audience), pricing page
 * (then Small Business, Professional, Enterprise; rechecked 2026-12-10: now Essential, Pro, Premium,
 * Platinum, per user per year, five-user minimum), WorkWave pest control page, WorkWave general terms
 * index, the WorkWave Master Services Agreement PDF (Rev Date 1/1/2025, file named v4) and the
 * WorkWave Payments FAQ. Conflicts, stated on the page: FieldRoutes' pricing page lists Sentricon, the
 * tech mobile app and the customer payment portal on both plans while its pest control page lists
 * them as add-ons; WorkWave's terms index links an MSA file named v4a while the copy read is v4 (both
 * dated January 1, 2025). PestPac's 5% renewal limit is not a hard cap (60 days' notice of other
 * pricing overrides it) and FieldRoutes' 5% is a floor; both are worded that way. FieldRoutes' usage
 * rates are "as of December 1, 2023" and subject to revision; the route optimization example is pure
 * arithmetic on that published rate. Deliberately not used: FieldRoutes' PCT Top 100 claim, any
 * ServiceTitan or WorkWave claim about the other vendor, WorkWave blog posts and press releases, the
 * WorkWave Marketplace rebate program, review sites, search snippets and third-party price
 * estimates. Neither vendor publishes subscription prices, so none are shown. Nothing tested
 * hands-on.
 */

const PATH = '/compare/fieldroutes-vs-pestpac'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'FieldRoutes vs PestPac (2026): Pricing Basis, Terms and Renewals'
const DESCRIPTION =
  'Neither FieldRoutes nor PestPac publishes prices. Compare what drives each quote, two-year vs 12-month terms, 90 vs 30 days’ notice, renewal rules and exit.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/fieldroutes-vs-pestpac',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'FieldRoutes vs PestPac', href: PATH },
]

const rows: { feature: string; fr: string; pp: string }[] = [
  { feature: 'Price', fr: 'Not published: both plans say “Request Pricing”', pp: 'Not published: the pricing page asks you to speak with a consultant' },
  { feature: 'Plans or packages', fr: 'Growth (“Ideal for small businesses”) and Corporate (“Perfect for scaling”), with the same listed features', pp: 'Essential, Pro, Premium and Platinum, each per user per year with a five-user minimum and its own feature list' },
  { feature: 'What it says drives the price', fr: 'The number of active customers', pp: 'The number of users and the features you need; the MSA lets the Order Form use users, locations, technicians or devices' },
  { feature: 'Who it targets', fr: 'Pest control first, with a lawn care page', pp: 'Residential and commercial pest control with growing teams, including multi-location companies and franchisors' },
  { feature: 'Free trial', fr: 'No; its pricing page says the software is too customizable for one', pp: 'None on the pages we checked; the MSA allows a trial only if an Order Form sets one' },
  { feature: 'Initial term', fr: 'Two years unless the Order Form says otherwise', pp: 'Set by the Order Form; 12 months if it says nothing' },
  { feature: 'Renewal and notice', fr: 'Renews for one year at a time; written notice to its legal department at least 90 days before the term ends', pp: 'Renews for the expiring term or 12 months, whichever is shorter; email cancel@workwave.com at least 30 days before, effective once acknowledged' },
  { feature: 'Renewal price', fr: 'Rises by the greater of 5% or its then current list prices (5% is a floor)', pp: 'Up to 5% over the prior term, unless WorkWave gives 60 days’ notice of different pricing; promotional pricing renews at list' },
  { feature: 'Leaving early and refunds', fr: 'Termination fee equal to all remaining payments; fees non-refundable', pp: 'Early termination fees if you decrease services mid-term (amount not published); fees non-refundable; quantities cannot drop mid-term' },
  { feature: 'Billing', fr: 'Subscription monthly in advance, usage semi-monthly, due on receipt, in US dollars', pp: 'In advance at the Order Form’s billing frequency, due on receipt, in US dollars; one-time fees and the first month at signing' },
  { feature: 'Usage fees', fr: 'Published: texts $0.05 per 160 characters, voicemail $0.06, one-page letter $1.13, route optimization $0.50 per route per technician', pp: 'May apply above Order Form limits; amounts not published' },
  { feature: 'Setup and onboarding', fr: 'Time and materials or per project, at Order Form or standard hourly rates; not published', pp: 'One-time initial fees and Professional Services set in the Order Form, delivered remotely by default; not published' },
  { feature: 'Card processing', fr: 'Separate processing agreement as a sub-merchant, used for all electronic payments; rates not published', pp: 'WorkWave Payments: one flat rate set by card volume, not published; $500 early termination fee' },
  { feature: 'Data at exit', fr: 'Self-serve CSV export any time; .BAK export; data kept up to 60 days; free payment token extraction', pp: 'Backup on request within 30 days at the then-current fee; $3,000 per card token migration request' },
]

const faqs = [
  {
    question: 'Is FieldRoutes cheaper than PestPac?',
    answer:
      'We cannot say, because neither publishes subscription prices. FieldRoutes shows “Request Pricing” on its Growth and Corporate plans, and PestPac asks you to speak with a consultant about its Essential, Pro, Premium and Platinum packages. Get written quotes for the same customer count, users, features and term, then compare totals over the full term.',
  },
  {
    question: 'How do FieldRoutes and PestPac price their software?',
    answer:
      'FieldRoutes says its monthly subscription is based on the number of active customers. PestPac says its price is based on the size and needs of your business, including the number of users and the features you need, and WorkWave’s Master Services Agreement lets the Order Form count concurrent users, named users, office locations, technicians or devices. Ask each how the count is made.',
  },
  {
    question: 'How long are FieldRoutes and PestPac contracts?',
    answer:
      'FieldRoutes’ Terms of Service set a two-year initial term unless your Order Form says otherwise, then renew for one year at a time. WorkWave’s agreement for PestPac uses the term in your Order Form, or 12 months if it says nothing, and renews for the expiring term or 12 months, whichever is shorter.',
  },
  {
    question: 'How much notice do I need to give to cancel?',
    answer:
      'FieldRoutes needs written notice of non-renewal at least 90 days before the term ends, sent to its legal department. PestPac needs written notice at least 30 days before the term ends, emailed to cancel@workwave.com, and it counts as received only once WorkWave acknowledges it in writing.',
  },
  {
    question: 'Can either raise prices at renewal?',
    answer:
      'Yes, both. FieldRoutes’ renewal pricing rises by the greater of 5% or its then current list prices, so 5% is the minimum. WorkWave limits a PestPac renewal increase to 5% unless it gives notice of different pricing at least 60 days before the term ends, so 5% is not a hard cap. Either can be changed in your Order Form, so ask for a written cap.',
  },
  {
    question: 'What does it cost to leave early?',
    answer:
      'FieldRoutes charges a termination fee equal to all the remaining payments. WorkWave’s agreement applies early termination fees if you decrease services during the term, without publishing the amount, and WorkWave Payments adds a $500 early termination fee. Fees are non-refundable with both.',
  },
  {
    question: 'How do I get my data out of each?',
    answer:
      'FieldRoutes offers a self-serve CSV export of names, addresses, emails and account balances at any time, exports in .BAK format on termination, keeps data no more than 60 days and extracts FieldRoutes Payments tokens free within 10 business days. WorkWave provides a backup on request within 30 days after termination at its then-current fee, and charges $3,000 per card token migration request.',
  },
]

const sources = [
  { name: 'FieldRoutes pricing: Growth and Corporate plans (active-customer basis, no free trial)', url: 'https://www.fieldroutes.com/company/pricing', checked: '2026-11-28' },
  { name: 'FieldRoutes Terms of Service (last updated June 13, 2025)', url: 'https://www.fieldroutes.com/terms-of-service', checked: '2026-11-28' },
  { name: 'FieldRoutes payments', url: 'https://www.fieldroutes.com/operations-suite/payments', checked: '2026-11-28' },
  { name: 'FieldRoutes right to your data', url: 'https://www.fieldroutes.com/company/right-to-your-data', checked: '2026-11-28' },
  { name: 'FieldRoutes pest control software (add-ons)', url: 'https://www.fieldroutes.com/solutions/pest-control-software', checked: '2026-11-28' },
  { name: 'FieldRoutes lawn care software', url: 'https://www.fieldroutes.com/solutions/lawn-care-software', checked: '2026-11-28' },
  { name: 'PestPac pricing: Essential, Pro, Premium and Platinum packages (per user, per year, five-user minimum)', url: 'https://www.pestpac.com/pricing', checked: '2026-12-10' },
  { name: 'PestPac home page (pricing FAQ, audience)', url: 'https://www.pestpac.com/', checked: '2026-11-29' },
  { name: 'WorkWave pest control software (QuickBooks integration, sales form)', url: 'https://www.workwave.com/industries/pest-control-software', checked: '2026-11-29' },
  { name: 'WorkWave general terms and conditions (last updated January 1, 2025)', url: 'https://www.workwave.com/general-terms-and-conditions', checked: '2026-11-29' },
  { name: 'WorkWave Master Services Agreement (Rev Date 1/1/2025)', url: 'https://documents.workwave.com/workwave/general-terms-and-conditions/workwave-msa_1-1-25_v4.pdf', checked: '2026-11-29' },
  { name: 'WorkWave Payments FAQ', url: 'https://www.workwave.com/fintech/faq', checked: '2026-11-29' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function FieldRoutesVsPestPacPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/fieldroutes-vs-pestpac"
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
            FieldRoutes vs PestPac: <span className="text-orange-400">two quote-only pest control tools, term by term</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            What each says drives the price, how long you sign for, how renewal works, what leaving early
            costs, and what extra fees are written down, from each vendor’s own pages and terms, checked
            November 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            Neither publishes prices, so the real difference is in the contract.{' '}
            <strong>FieldRoutes</strong> prices by <strong>active customers</strong>, defaults to a{' '}
            <strong>two-year first term</strong>, needs <strong>90 days’ notice</strong> before renewal, raises
            renewal prices by at least 5%, and charges all remaining payments if you leave early. It publishes its
            usage fees for texts, mail and route optimization.{' '}
            <strong>PestPac</strong> (by WorkWave) prices by <strong>users and features</strong>, defaults to{' '}
            <strong>12 months</strong> if your Order Form is silent, needs <strong>30 days’ notice</strong>, and
            limits renewal increases to 5% unless WorkWave gives 60 days’ notice of a different price. Both bill in
            advance and keep fees non-refundable.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>FieldRoutes vs PestPac at a glance</h2>
          <p className={SUB}>
            Documented terms and fees only, not a hands-on test or a score. Neither vendor publishes
            subscription prices. Sources and check dates are at the end of this page.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">FieldRoutes</th>
                  <th scope="col" className="p-3.5">PestPac</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.fr}</td>
                    <td className="p-3.5">{r.pp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="pricing-basis">What each says drives the price</h2>
          <p>
            FieldRoutes’ pricing page, checked November 28, 2026, says the monthly subscription is based on{' '}
            <strong>the number of active customers</strong>, and that each implementation is tailored to the
            business. It does not say how an active customer is counted, whether there is a minimum, or the price
            per customer. So a quote should move with the size of your customer list, not with how many
            technicians or office staff log in.
          </p>
          <p>
            PestPac’s home page, checked November 29, 2026, says pricing is based on the size and needs of your
            business, <strong>including the number of users and the features you need</strong>. WorkWave’s
            Master Services Agreement (Rev Date 1/1/2025), which covers PestPac, leaves the usage basis to your
            Order Form and lists concurrent users, named users, office locations, technicians and hardware devices
            as options. If the basis is concurrent users, only that number can be logged in at once. You can add
            users mid-term at your existing pricing, prorated, but quantities cannot be reduced until renewal.
            WorkWave’s pest control sales form also asks for employee count and fleet size, without saying how
            either affects the price.
          </p>

          <h2 id="plans">Plans, packages and who each targets</h2>
          <p>
            FieldRoutes lists two plans: <strong>Growth</strong>, “Ideal for small businesses”, and{' '}
            <strong>Corporate</strong>, “Perfect for scaling”. Both show the same features, including route
            optimization, a mobile app for techs, automated reminders, lead management, a customer payment portal,
            Premium API and Sentricon. Its pest control page, though, lists Sentricon System Integration, the
            FieldRoutes Mobile App and FieldRoutes Payments as add-ons, alongside QuickBooks Online Integration,
            Commercial and Multi-Unit Pest Control, WDO Inspection Reporting for California Branch 3, Marketing
            Pro and Fleet Pro. The two pages differ, and no add-on price is published, so ask which are in your
            quote. FieldRoutes is built mainly for pest control, with a separate lawn care page. See{' '}
            <Link href="/pricing/fieldroutes" className={A}>FieldRoutes pricing</Link>.
          </p>
          <p>
            PestPac’s four packages step up in features, and its pricing page says each is priced per user, per
            year, with a five-user minimum. <strong>Essential</strong> has the core platform and mobile app
            (customer management, scheduling, the technician app, termite inspection, billing and payments,
            accounting, reporting and a customer portal) with payment processing, and sells Advanced Routing
            and Commercial Management as add-ons. <strong>Pro</strong> includes Advanced Routing, Technician
            Tracker, Custom Forms Manager and Commercial Management for commercial accounts and multi-unit
            buildings. <strong>Premium</strong>, for growth and multi-branch companies, adds Communication
            Center and Sales Center. <strong>Platinum</strong>, for enterprise and multi-brand companies, adds
            Platinum Support, Data Factory, a migration lead, a sandbox and corporate SSO. The API is an add-on
            from Pro. PestPac says it is built for
            residential and commercial pest control businesses with growing teams, including multi-location
            companies and franchisors. See <Link href="/pricing/pestpac" className={A}>PestPac pricing</Link>.
          </p>
          <p>
            One practical difference: route optimization is on both FieldRoutes plans but billed per use (below),
            while PestPac includes Advanced Routing from Pro and sells it as an add-on on Essential. Our{' '}
            <Link href="/guides/route-optimization-software" className={A}>route optimization guide</Link> covers
            what to compare.
          </p>

          <h2 id="contracts">Initial term, renewal and notice</h2>
          <p>
            FieldRoutes’ Terms of Service (last updated June 13, 2025) set a <strong>two-year initial term</strong>{' '}
            from the Effective Date unless your Order Form says otherwise, then renew automatically for one-year
            periods. To stop renewal, you must give written notice at least <strong>90 days</strong> before the
            term ends, delivered to FieldRoutes’ legal department. The contracting party is Field Service
            Holdings, LLC, and a signed Order Form overrides the Terms where they conflict.
          </p>
          <p>
            WorkWave’s agreement uses the term in your Order Form and <strong>defaults to 12 months</strong> if it
            says nothing. Subscriptions renew automatically for a period equal to the expiring term or 12 months,
            whichever is shorter, unless either side gives notice at least <strong>30 days</strong> before the end.
            Notice must be emailed to cancel@workwave.com and counts as received only once WorkWave acknowledges it
            in writing. WorkWave’s terms page links an agreement file labelled v4a; the copy we read is labelled v4,
            and both carry the January 1, 2025 date, so ask for the version attached to your Order Form. Our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            explains what to check in either.
          </p>

          <h2 id="renewal-price">Renewal price rules</h2>
          <p>
            The two 5% figures work in opposite directions. FieldRoutes’ section 9.A says renewal pricing
            increases by <strong>the greater of 5% or its then current list prices</strong>, unless the Order Form
            says otherwise, so 5% is a minimum. It can also give 30 days’ notice of other changes or added charges,
            and pass on third-party fee increases immediately.
          </p>
          <p>
            WorkWave’s section 8.2 limits a renewal increase to <strong>5% over the prior term</strong>, unless it
            notifies you of different pricing at least 60 days before the term ends, so 5% is not a hard cap.
            Promotional pricing renews at list price. With either vendor, ask for a renewal cap written into the
            Order Form.
          </p>

          <h2 id="early-exit">Leaving early, refunds and late payment</h2>
          <p>
            FieldRoutes charges a termination fee equal to <strong>all the remaining payments</strong> if the
            agreement ends early, and its fees are non-cancelable and non-refundable, with a pro-rated refund only
            if it permanently discontinues the service. Late invoices carry 1.5% a month interest, and service can
            be suspended at 30 or more days past due. Disputes go to binding individual arbitration in Dallas,
            Texas, under Delaware law.
          </p>
          <p>
            WorkWave’s agreement makes fees non-refundable, does not allow quantities to drop during the term, and
            applies <strong>early termination fees</strong> if you decrease services mid-term or WorkWave
            terminates for cause. The amount is not published. Payments more than 30 days late carry 1.5% a month,
            and WorkWave may accelerate the rest of the term’s fees and charge reactivation fees. Delaware law
            applies, with courts in Wilmington, Delaware.
          </p>

          <h2 id="usage-fees">Usage and setup fees</h2>
          <p>
            FieldRoutes publishes its usage charges in section 5.A(ii) of its Terms, stated “as of December 1,
            2023” and subject to revision: email $0.00, text $0.05 per 160 characters (minimum $0.05 a message),
            voicemail $0.06, a one-page letter $1.13, route optimization <strong>$0.50 per route optimized per
            technician</strong> and answering machine detection $0.01 a message. Usage is billed semi-monthly.
            Arithmetic on the published rate only: five technicians each with one optimized route a day for 20
            working days is 100 routes, or $50 for that period. Onboarding is billed on time and materials or per
            project, at hourly rates not published.
          </p>
          <p>
            WorkWave’s agreement says additional usage charges may apply if you exceed your Order Form limits, but
            publishes no amounts. One-time initial fees and Professional Services are set in the Order Form and
            delivered remotely unless it says otherwise; none are published. Paying WorkWave by a non-automatic
            method can bring a $25.00 handling fee per transaction, and paying by card means paying the card
            processing fee WorkWave discloses first.
          </p>

          <h2 id="payments">Payment processing fees</h2>
          <p>
            Neither publishes a card rate. FieldRoutes’ Terms require a separate payment processing agreement, with
            you registered as a sub-merchant, and that provider must handle all electronic payments in the
            software. Its payments page lists AutoPay, batch payments, a customer portal and card updating.
          </p>
          <p>
            WorkWave Payments charges one flat rate for all card types, including American Express, based on your
            card volume. Its term runs alongside your WorkWave software agreement, with a{' '}
            <strong>$500 early termination fee</strong>. WorkWave’s pest control page lists QuickBooks as an
            integration without saying Online or Desktop; FieldRoutes lists QuickBooks Online Integration as an
            add-on.
          </p>

          <h2 id="data">Data at exit</h2>
          <p>
            FieldRoutes’ Right to Your Data page offers a <strong>self-serve CSV export</strong> of names,
            addresses, emails, account balances and more at any time, <strong>free extraction of payment
            tokens</strong> from FieldRoutes Payments within 10 business days, and a promise not to cut off payment
            processing until you have moved to another provider. Its Terms add an export in Microsoft SQL Server
            backup format (.BAK) and no duty to keep data beyond 60 days after termination.
          </p>
          <p>
            WorkWave provides a backup on request within 30 days after termination, at its then-current fee and
            only if all fees are paid, with no duty to keep your content after that. Moving card tokens out of
            WorkWave Payments costs <strong>$3,000 per token migration request</strong> per merchant ID and can
            take up to six weeks.
          </p>

          <h2 id="quote-questions">What to ask in each quote</h2>
          <p><strong>FieldRoutes</strong></p>
          <ul>
            <li>How active customers are counted, the price per band, and any minimum.</li>
            <li>The price of Growth and Corporate, and what Corporate adds.</li>
            <li>Whether Sentricon, the mobile app, FieldRoutes Payments and QuickBooks Online are included or extra.</li>
            <li>A shorter initial term than two years, and the date the 90-day notice window opens.</li>
            <li>A renewal cap, since the Terms make 5% the minimum increase.</li>
            <li>Current usage rates, usage limits, onboarding hours and the card and ACH processing rates.</li>
          </ul>
          <p><strong>PestPac</strong></p>
          <ul>
            <li>The usage basis on your Order Form (named users, concurrent users, technicians, branches or devices).</li>
            <li>The price of the package you want and the ones above and below it, and which features cost extra.</li>
            <li>The initial term and billing frequency in writing, and the date the 30-day notice window opens.</li>
            <li>Whether the Order Form limits renewal increases beyond the agreement’s 5% rule.</li>
            <li>One-time setup, data migration and training fees, and the amount of any early termination fee.</li>
            <li>A written WorkWave Payments rate, and the data backup fee at exit.</li>
          </ul>

          <h2 id="which-to-choose">Which should you choose?</h2>
          <ul>
            <li><strong>Many technicians or office users serving a modest customer list:</strong> FieldRoutes’ active-customer basis may suit you, since users are not what it says it prices; confirm in the quote.</li>
            <li><strong>A large recurring customer base with a small team:</strong> PestPac’s user and feature basis may suit you better; ask which usage basis your Order Form uses.</li>
            <li><strong>You want a shorter commitment and a shorter notice window:</strong> PestPac’s 12-month default and 30 days’ notice, against FieldRoutes’ two years and 90 days.</li>
            <li><strong>You want usage costs known before you sign, or free payment token extraction:</strong> FieldRoutes, which publishes both.</li>
            <li><strong>Multiple branches or a franchise:</strong> PestPac names that audience, aims Premium at multi-branch companies and Platinum at multi-brand ones.</li>
          </ul>
          <p>
            Want published prices instead? Compare{' '}
            <Link href="/compare/fieldroutes-alternatives" className={A}>FieldRoutes alternatives</Link>,{' '}
            <Link href="/compare/pestpac-alternatives" className={A}>PestPac alternatives</Link>,{' '}
            <Link href="/compare/gorilladesk-vs-fieldroutes" className={A}>GorillaDesk vs FieldRoutes</Link> and{' '}
            <Link href="/compare/gorilladesk-vs-pestpac" className={A}>GorillaDesk vs PestPac</Link>, or see our{' '}
            <Link href="/by-industry/pest-control" className={A}>pest control software</Link> page.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: FieldRoutes vs PestPac">
            Both are quote-only pest control tools that bill in advance and keep fees non-refundable. FieldRoutes
            prices by active customers and publishes its usage fees and more data exit options, but defaults to two
            years, needs 90 days’ notice, raises renewals by at least 5% and charges all remaining payments to leave
            early. PestPac prices by users and features, defaults to 12 months with 30 days’ notice and limits
            renewal increases to 5% unless it gives 60 days’ notice, but publishes fewer fees and charges for
            backups and token moves at exit. Get both quotes in writing for the same scope and term. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains why we show only prices
            vendors publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/pricing/fieldroutes" className="text-orange-600 hover:text-orange-800">FieldRoutes pricing →</Link>
            <Link href="/pricing/pestpac" className="text-orange-600 hover:text-orange-800">PestPac pricing →</Link>
            <Link href="/by-industry/pest-control" className="text-orange-600 hover:text-orange-800">Pest control software →</Link>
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
