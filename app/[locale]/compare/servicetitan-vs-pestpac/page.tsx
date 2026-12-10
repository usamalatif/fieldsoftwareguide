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
 * /compare/servicetitan-vs-pestpac: targets "servicetitan vs pestpac" (and the reversed word
 * order). No GSC data for this topic yet.
 *
 * ServiceTitan facts reuse /pricing/servicetitan: pricing page (packages, audience, in-home
 * residential note), Terms of Use (last updated 2026-09-16), demo and payments pages checked
 * 2026-11-24, and its Form 10-K for the year ended 2026-01-31 (checked 2026-11-24); accounting
 * integrations help page (2026-11-24). Pest and multi-branch facts come from site pages: pest control
 * page (2026-11-20, via /by-industry/pest-control, /compare/fieldroutes-alternatives and
 * /guides/multi-location-field-service-software), chemical tracking help page (2026-11-07, via
 * /guides/pesticide-application-record-software), dispatch page and Dispatch Pro (2026-11-19, via
 * /guides/route-optimization-software). The 10-K says contracts are "generally based on the number
 * of users", so this page never says "per technician" for ServiceTitan.
 * PestPac facts reuse /pricing/pestpac and the b26 PestPac research notes, all checked 2026-11-29
 * (pestpac.com home page, pricing page, WorkWave pest control page, WorkWave general terms index,
 * the WorkWave Master Services Agreement PDF Rev Date 1/1/2025 file named v4, WorkWave Payments
 * FAQ), plus the PestPac chemical tracking page (2026-11-30, via
 * /guides/pesticide-application-record-software) and the PestPac accounting and billing page
 * (2026-12-01, via /guides/recurring-billing-software-for-service-businesses). FieldRoutes' about us
 * page (2026-11-21) is used once, worded as FieldRoutes' own statement.
 * Conflicts, stated on the page: WorkWave's terms index links an MSA file named v4a while the copy
 * read is v4 (both dated January 1, 2025). PestPac's 5% renewal limit is not a hard cap (60 days'
 * notice of other pricing overrides it). /by-industry/pest-control (July 2026) says PestPac builds in
 * a New York report; the newer chemical tracking check (2026-11-30) names California and Arizona only,
 * so New York is not claimed. Both vendors are quote only, so there is no cost arithmetic and no
 * estimate. Deliberately not used: ServiceTitan's pest page statement about which pest businesses
 * suit FieldRoutes (one vendor's claim about another), any WorkWave claim about other vendors,
 * ServiceTitan demo gifts, WorkWave blog posts and press releases, any statement of pesticide record
 * rules in our own voice, review sites, third-party price estimates and search snippets. No new
 * fetching. Nothing tested hands-on.
 */

const PATH = '/compare/servicetitan-vs-pestpac'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'ServiceTitan vs PestPac (2026): Pest Features, Branches, Contracts'
const DESCRIPTION =
  'Neither ServiceTitan nor PestPac publishes prices. Compare pricing basis, chemical records, multi-branch packages, contract length and renewal rules.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/servicetitan-vs-pestpac',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'ServiceTitan vs PestPac', href: PATH },
]

const rows: { feature: string; st: string; pp: string }[] = [
  { feature: 'Price', st: 'Not published: Core, Demand AI, Field AI and MAX each say “Get Pricing”', pp: 'Not published: the pricing page asks you to speak with a consultant' },
  { feature: 'Packages', st: 'Four packages built on Core, plus Pro products sold on top', pp: 'Essential, Pro, Premium and Platinum, each per user per year with a five-user minimum and its own feature list' },
  { feature: 'What the price is based on', st: 'Package features; contracts “generally based on the number of users” (10-K)', pp: 'Size and needs of the business, including users and features; the MSA lets the Order Form count users, office locations, technicians or devices' },
  { feature: 'Who it is built for', st: 'Residential and commercial trades; its pest page is aimed at established multi-truck and multi-branch operations', pp: 'Residential and commercial pest control businesses with growing teams, including multi-location companies and franchisors' },
  { feature: 'Multiple branches', st: 'Pricing page targets contractors from four trucks in a single shop to thousands across multiple locations; package for this not stated in our sources', pp: 'Premium is for growth and multi-branch companies and Platinum for enterprise and multi-brand companies; the API is an add-on from Pro' },
  { feature: 'Chemical records', st: 'Product, amount, dilution and technician license number in the mobile app; limited rollout, needs the Purchasing module; no registration-number field listed', pp: 'EPA registration number, concentration and undiluted quantity for every chemical; EPA numbers fill in on the mobile app; package not stated' },
  { feature: 'State reports', st: 'Not documented', pp: 'Its FAQ names California Material, California Cal-Ag and Arizona TARF reports as built in' },
  { feature: 'Routing', st: 'Dispatch page lists single-technician route optimization; Dispatch Pro sold as a Pro product', pp: 'Scheduling in every package; Advanced Routing and Technician Tracker from Pro, Advanced Routing an add-on on Essential' },
  { feature: 'Free trial', st: 'No; personalized and interactive demos', pp: 'None on the pages we checked; demo instead. The MSA allows a trial only if an Order Form sets one' },
  { feature: 'First term', st: 'Set in the Order Form; the 10-K says new customers typically sign 12 to 36 months', pp: 'Set in the Order Form; 12 months if it says nothing' },
  { feature: 'Renewal and notice', st: 'Renews automatically unless cancelled in advance; without an Order Form, month to month with 30 days’ written notice', pp: 'Renews for the expiring term or 12 months, whichever is shorter; email cancel@workwave.com at least 30 days before the end, effective once acknowledged' },
  { feature: 'Price at renewal', st: 'May change fees for features of the service; no cap stated', pp: 'Up to 5% over the prior term, unless WorkWave gives 60 days’ notice of different pricing; promotional pricing renews at list' },
  { feature: 'Leaving early and refunds', st: 'Termination fee equal to all remaining payments; fees non-refundable', pp: 'Early termination fees if you decrease services mid-term (amount not published); fees non-refundable; quantities cannot drop mid-term' },
  { feature: 'Card processing', st: 'ServiceTitan Payments; rates not published, vary by payment method and transaction type', pp: 'WorkWave Payments: one flat rate set by card volume, not published; $500 early termination fee' },
]

const faqs = [
  {
    question: 'Is ServiceTitan or PestPac cheaper for a pest control company?',
    answer:
      'We cannot say, because neither publishes prices. ServiceTitan shows “Get Pricing” on all four packages, and PestPac asks you to speak with a consultant about its Essential, Pro, Premium and Platinum packages. Ask both for a written quote for the same team, branches, features and term, with onboarding and payment processing included, and compare the total over the full term.',
  },
  {
    question: 'How does each one price its software?',
    answer:
      'ServiceTitan’s Form 10-K says pricing depends on the features in the package and that customer contracts are “generally based on the number of users”. PestPac’s home page says price is based on the size and needs of your business, including the number of users and the features you need, and WorkWave’s Master Services Agreement lets your Order Form count concurrent users, named users, office locations, technicians or devices. Ask each exactly what is counted.',
  },
  {
    question: 'Which handles several pest control branches?',
    answer:
      'PestPac names it: its Premium package is aimed at growth and multi-branch companies, Platinum at enterprise and multi-brand companies, and the API is an add-on from Pro. ServiceTitan’s pricing page targets contractors from four trucks in one shop to thousands across multiple locations, and its pest page is aimed at multi-truck and multi-branch operations, but the sources we used do not say which package covers multiple locations.',
  },
  {
    question: 'Which documents pesticide records and state reports?',
    answer:
      'PestPac’s chemical tracking page says every chemical carries its EPA registration number, concentration and undiluted quantity, and its FAQ names California Material, California Cal-Ag and Arizona TARF reports as built in. ServiceTitan’s help center describes chemical tracking with product, amount, dilution and the technician’s license number, in limited rollout and needing its Purchasing module, with no registration-number field or state report documented. Check your state’s rules and ask each vendor to show your report in a demo.',
  },
  {
    question: 'How long are ServiceTitan and PestPac contracts?',
    answer:
      'ServiceTitan’s 10-K says new customers typically sign 12 to 36 months, renewing automatically, and your Order Form sets the exact term. WorkWave’s agreement for PestPac uses the term in your Order Form, or 12 months if it says nothing, and renews for the expiring term or 12 months, whichever is shorter, unless you email cancel@workwave.com at least 30 days before the end.',
  },
  {
    question: 'Can either raise prices at renewal?',
    answer:
      'Yes. WorkWave limits a PestPac renewal increase to 5% over the prior term unless it gives notice of different pricing at least 60 days before the term ends, so 5% is not a hard cap. ServiceTitan’s Terms of Use say it may change fees for features of the service and state no cap. Ask both to write renewal pricing into the Order Form.',
  },
  {
    question: 'Do ServiceTitan or PestPac offer a free trial?',
    answer:
      'Neither advertises one. ServiceTitan offers a personalized demo and an interactive demo. PestPac’s home page says to request a demo, and WorkWave’s agreement allows a trial only for a term set in an Order Form.',
  },
]

const sources = [
  { name: 'ServiceTitan pricing (Core, Demand AI, Field AI and MAX; Get Pricing; Pro products; audience)', url: 'https://www.servicetitan.com/pricing', checked: '2026-11-24' },
  { name: 'ServiceTitan Form 10-K, fiscal year ended January 31, 2026 (pricing basis, contract length, renewal, billing, onboarding, usage billing)', url: 'https://www.sec.gov/Archives/edgar/data/1638826/000163882626000028/ttan-20260131.htm', checked: '2026-11-24' },
  { name: 'ServiceTitan Terms of Use (last updated September 16, 2026)', url: 'https://www.servicetitan.com/legal/terms-of-use', checked: '2026-11-24' },
  { name: 'ServiceTitan demo (personalized and interactive demo)', url: 'https://www.servicetitan.com/demo', checked: '2026-11-24' },
  { name: 'ServiceTitan Payments (rates not published)', url: 'https://www.servicetitan.com/features/payments', checked: '2026-11-24' },
  { name: 'ServiceTitan help: accounting integrations overview', url: 'https://help.servicetitan.com/docs/accounting-integrations-overview', checked: '2026-11-24' },
  { name: 'ServiceTitan pest control software (multi-truck and multi-branch operations)', url: 'https://www.servicetitan.com/industries/pest-control-software', checked: '2026-11-20' },
  { name: 'ServiceTitan chemical tracking overview (limited rollout, Purchasing module required)', url: 'https://help.servicetitan.com/v1/docs/chemical-tracking-overview', checked: '2026-11-07' },
  { name: 'ServiceTitan dispatch software (single-technician route optimization)', url: 'https://www.servicetitan.com/features/dispatch-software', checked: '2026-11-19' },
  { name: 'ServiceTitan Dispatch Pro (assignments by skill, location and performance)', url: 'https://www.servicetitan.com/features/pro/dispatch', checked: '2026-11-19' },
  { name: 'PestPac pricing: Essential, Pro, Premium and Platinum packages (per user, per year, five-user minimum)', url: 'https://www.pestpac.com/pricing', checked: '2026-12-10' },
  { name: 'PestPac home page (pricing FAQ, audience, request a demo)', url: 'https://www.pestpac.com/', checked: '2026-11-29' },
  { name: 'PestPac chemical tracking (EPA numbers, California and Arizona reports)', url: 'https://www.pestpac.com/features/chemical-tracking-software', checked: '2026-11-30' },
  { name: 'PestPac accounting, billing and payments features (auto-pay, payment plans)', url: 'https://www.pestpac.com/features/accounting-software', checked: '2026-12-01' },
  { name: 'WorkWave pest control software (QuickBooks integration, GPS vehicle tracking)', url: 'https://www.workwave.com/industries/pest-control-software', checked: '2026-11-29' },
  { name: 'WorkWave general terms and conditions (last updated January 1, 2025)', url: 'https://www.workwave.com/general-terms-and-conditions', checked: '2026-11-29' },
  { name: 'WorkWave Master Services Agreement (Rev Date 1/1/2025)', url: 'https://documents.workwave.com/workwave/general-terms-and-conditions/workwave-msa_1-1-25_v4.pdf', checked: '2026-11-29' },
  { name: 'WorkWave Payments FAQ', url: 'https://www.workwave.com/fintech/faq', checked: '2026-11-29' },
  { name: 'FieldRoutes about us (ServiceTitan family)', url: 'https://www.fieldroutes.com/company/about-us', checked: '2026-11-21' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function ServiceTitanVsPestPacPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/servicetitan-vs-pestpac"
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
            ServiceTitan vs PestPac: <span className="text-orange-400">a multi-trade platform or a pest control specialist</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Two quote-only systems compared for pest control companies: how each prices, what each documents
            for chemical records and branches, and what each contract commits you to, from their own pages,
            terms and filings, checked between November 7 and December 1, 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            Neither publishes prices, so the choice turns on fit and contract terms. <strong>ServiceTitan</strong>{' '}
            serves many trades with four packages (Core, Demand AI, Field AI and MAX); its 10-K says contracts
            are generally based on the number of users and new customers typically sign for 12 to 36 months,
            and its pest page is aimed at established multi-truck and multi-branch operations.{' '}
            <strong>PestPac</strong> is built for pest control, with Essential, Pro, Premium and
            Platinum packages priced on users and features. It documents EPA numbers on chemical records,
            names California and Arizona reports, and aims Premium at multi-branch companies. WorkWave’s agreement
            defaults to 12 months with 30 days’ notice. Leaving ServiceTitan early costs all the remaining
            payments.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>ServiceTitan vs PestPac at a glance</h2>
          <p className={SUB}>
            Documented facts only, not a hands-on test or a score. Neither vendor publishes subscription
            prices. Sources and check dates are at the end of this page.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">ServiceTitan</th>
                  <th scope="col" className="p-3.5">PestPac</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.st}</td>
                    <td className="p-3.5">{r.pp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="pricing-basis">How each one builds a quote</h2>
          <p>
            ServiceTitan’s Form 10-K, for the year ended January 31, 2026, says subscription pricing is driven
            by the features in the package and that customer contracts are “generally based on the number of
            users”, with customers often adding users as they hire. Its pricing page lists{' '}
            <strong>Core</strong>, <strong>Demand AI</strong>, <strong>Field AI</strong> and{' '}
            <strong>MAX</strong>, each behind “Get Pricing”, with Pro products such as Dispatch Pro, Fleet Pro
            and Marketing Pro sold on top. It says all packages are available for in-home residential
            customers, with MAX pilots launching for other business types, so a company with commercial pest
            accounts should ask which package applies.
          </p>
          <p>
            PestPac’s pricing page lists <strong>Essential</strong>, <strong>Pro</strong>,{' '}
            <strong>Premium</strong> and <strong>Platinum</strong> with no prices and says each is priced per
            user, per year, with a five-user minimum, and its home page says price depends on the size and
            needs of your business, including the number of users and the features you need. WorkWave’s Master
            Services Agreement (Rev Date 1/1/2025) leaves the billing unit to your Order Form: concurrent users,
            named users, office locations, technicians or devices. You can add users mid-term at your existing
            pricing, prorated, but you cannot reduce quantities until renewal.
          </p>
          <p>
            Because neither vendor publishes a price, we show no cost example. The full detail is on{' '}
            <Link href="/pricing/servicetitan" className={A}>ServiceTitan pricing</Link> and{' '}
            <Link href="/pricing/pestpac" className={A}>PestPac pricing</Link>.
          </p>

          <h2 id="pest-features">Pest control features each one documents</h2>
          <p>
            <strong>Chemical records.</strong> PestPac’s chemical tracking page says every chemical carries its
            EPA registration number, concentration and undiluted quantity, that EPA numbers fill in when
            technicians log materials in the mobile app, and that you can set dilution methods and link targets
            to methods, equipment and rates. Its FAQ names California Material, California Cal-Ag and Arizona
            TARF reports as built in; it does not say which package includes chemical tracking. ServiceTitan’s
            help center describes chemical tracking for pest, lawn and pool accounts that logs product, amount,
            dilution and the technician’s license number in the mobile app. It is rolling out to a limited
            number of accounts, needs the Purchasing module, lists no registration-number field and documents no
            state report. We do not state what your state requires; our{' '}
            <Link href="/guides/pesticide-application-record-software" className={A}>pesticide application record software</Link>{' '}
            guide compares what each vendor documents.
          </p>
          <p>
            <strong>Pest workflows by package.</strong> PestPac puts termite inspection and a customer portal
            in the core platform of every package, adds Commercial Management for multi-unit buildings and
            Custom Forms Manager on Pro, and adds Sales Center for leads and Communication Center on Premium. ServiceTitan’s pest page is aimed at established multi-truck and
            multi-branch operations; our sources do not list its pest features by package.
          </p>
          <p>
            <strong>Routing.</strong> PestPac includes scheduling in every package, and Advanced Routing
            and Technician Tracker (live vehicle locations) from Pro, with Advanced Routing an add-on on
            Essential. ServiceTitan’s dispatch page lists single-technician route
            optimization, and Dispatch Pro, a Pro product, recommends assignments by skill, location and
            performance.
          </p>
          <p>
            <strong>Recurring billing.</strong> ServiceTitan’s Core package includes customizable memberships.
            PestPac’s billing page lists auto-pay with the card on file “charged automatically after service”,
            payment plans billed “at the desired frequency” and bulk monthly billing. Our{' '}
            <Link href="/guides/recurring-billing-software-for-service-businesses" className={A}>recurring billing guide</Link>{' '}
            covers more tools.
          </p>

          <h2 id="branches">Running several branches</h2>
          <p>
            PestPac is explicit: its Premium package is aimed at growth and multi-branch companies, Platinum at
            enterprise and multi-brand companies, and the API is an add-on from Pro, and its home page
            names multi-location companies and franchisors among the businesses it is built for. Because WorkWave’s agreement can
            count office locations, a new branch may change the price directly. ServiceTitan’s pricing page
            targets contractors “with four trucks in a single shop, to thousands across multiple locations”, but
            the sources we used do not say which package covers several locations or how reports split by
            branch; with contracts based on users, a new branch adds cost through its people. Our{' '}
            <Link href="/guides/multi-location-field-service-software" className={A}>multi-location field service software</Link>{' '}
            guide compares branch features across vendors.
          </p>

          <h2 id="contracts">Contracts, renewals and leaving early</h2>
          <p>
            ServiceTitan’s Terms of Use (last updated September 16, 2026) say your Order Form sets the term; its
            10-K says new customers typically sign 12 to 36 months and that contracts renew automatically unless
            cancelled in advance. Without an Order Form, subscriptions run month to month and renew unless you
            give at least 30 days’ written notice. Ending early brings a termination fee equal to all the
            remaining payments, fees paid are non-refundable, and billing is generally monthly, in advance.
          </p>
          <p>
            WorkWave’s agreement for PestPac uses the term in your Order Form, or 12 months if it says nothing,
            and renews for the expiring term or 12 months, whichever is shorter. Notice must be emailed to
            cancel@workwave.com at least 30 days before the end and counts only once WorkWave acknowledges it in
            writing. Renewal increases are limited to 5% unless WorkWave gives notice of different pricing at
            least 60 days before the term ends, so 5% is not a hard cap, and promotional pricing renews at list
            price. Fees are non-refundable, quantities cannot drop mid-term, early termination fees apply if you
            decrease services, fees are payable in US dollars and Delaware law applies. WorkWave’s terms page
            links an MSA file labelled v4a; the copy we read is labelled v4, and both carry the January 1, 2025
            date. Our <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            compares these clauses across vendors.
          </p>

          <h2 id="extras">Costs on top of the subscription</h2>
          <ul>
            <li><strong>Onboarding:</strong> ServiceTitan’s 10-K says onboarding and training are generally invoiced separately. WorkWave sets one-time initial fees and Professional Services in the Order Form, delivered remotely unless it says otherwise. Neither publishes an amount.</li>
            <li><strong>Usage:</strong> ServiceTitan’s 10-K says some Pro product revenue is billed monthly in arrears on consumption. WorkWave’s agreement says additional usage charges may apply above Order Form limits. Neither publishes rates.</li>
            <li><strong>Payments:</strong> ServiceTitan says processing fees vary by payment method and transaction type. WorkWave Payments charges one flat rate for all card types, set by your card volume, with a $500 early termination fee and $3,000 per request to move card tokens out. Neither publishes its card rate.</li>
            <li><strong>Paying the vendor:</strong> WorkWave may charge a $25.00 handling fee per transaction if you pay by a non-automatic method. ServiceTitan documents no such fee in our sources.</li>
          </ul>

          <h2 id="accounting-data">Accounting and getting your data out</h2>
          <p>
            ServiceTitan’s help center lists QuickBooks Online and Desktop, Sage Intacct and Xero as available
            to all customers. WorkWave’s pest page lists QuickBooks without saying Online or Desktop, and PestPac
            includes accounting in the core platform of every package; see our{' '}
            <Link href="/quickbooks" className={A}>QuickBooks guide</Link>. At exit, ServiceTitan exports your
            data on request, fees may apply, and it need not keep the data more than 60 days after termination.
            WorkWave provides a backup on request within 30 days after termination at its then-current fee.
            With either, export before the term ends.
          </p>

          <h2 id="which-to-choose">Which should you choose?</h2>
          <ul>
            <li><strong>Pest control company that files California or Arizona reports:</strong> PestPac names those reports; ServiceTitan documents none.</li>
            <li><strong>Pest company with several branches or franchise locations:</strong> PestPac aims Premium at multi-branch companies; ask ServiceTitan which package covers your locations, and get both quotes for the same branch count.</li>
            <li><strong>Company running pest work alongside other trades:</strong> ServiceTitan covers many trades in one system; PestPac is built for pest control.</li>
            <li><strong>Want the shortest default commitment:</strong> PestPac’s agreement defaults to 12 months if the Order Form is silent; ServiceTitan’s typical range is 12 to 36 months. Get the term in writing from both.</li>
            <li><strong>Want published prices and a trial:</strong> see <Link href="/compare/servicetitan-alternatives" className={A}>ServiceTitan alternatives</Link>, <Link href="/compare/pestpac-alternatives" className={A}>PestPac alternatives</Link>, <Link href="/compare/gorilladesk-vs-pestpac" className={A}>GorillaDesk vs PestPac</Link> or <Link href="/compare/jobber-vs-pestpac" className={A}>Jobber vs PestPac</Link>.</li>
          </ul>
          <p>
            FieldRoutes’ about us page places FieldRoutes in the ServiceTitan family; it is sold separately, and
            we compare it in <Link href="/compare/servicetitan-vs-fieldroutes" className={A}>ServiceTitan vs FieldRoutes</Link>{' '}
            and <Link href="/compare/fieldroutes-vs-pestpac" className={A}>FieldRoutes vs PestPac</Link>. For more
            pest tools, see our <Link href="/by-industry/pest-control" className={A}>pest control software</Link> guide.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: ServiceTitan vs PestPac">
            Both are quote only, with no published price or free trial. PestPac is the pest specialist: it
            documents EPA numbers on chemical records, names California and Arizona reports, and aims
            Premium at multi-branch companies, under a WorkWave agreement that defaults to 12 months with 30 days’
            notice. ServiceTitan serves many trades, prices generally by users, typically signs new customers for
            12 to 36 months and charges all remaining payments if you leave early. Get written quotes for the
            same team and branches, and diary each renewal notice date. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains why we show only prices
            vendors publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/compare/servicetitan-vs-fieldroutes" className="text-orange-600 hover:text-orange-800">ServiceTitan vs FieldRoutes →</Link>
            <Link href="/compare/fieldroutes-vs-pestpac" className="text-orange-600 hover:text-orange-800">FieldRoutes vs PestPac →</Link>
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
