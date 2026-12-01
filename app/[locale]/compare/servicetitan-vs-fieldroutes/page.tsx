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
 * /compare/servicetitan-vs-fieldroutes: targets "servicetitan vs fieldroutes" (and the reversed
 * word order). No GSC data for this topic yet.
 *
 * ServiceTitan facts reuse /pricing/servicetitan: pricing page, Terms of Use (last updated
 * 2026-09-16), demo and payments pages checked 2026-11-24, and its Form 10-K for the year ended
 * 2026-01-31 (checked 2026-11-24); accounting integrations help page (2026-11-24). Trade pages come
 * from site pages: pest control page (2026-11-20, via /by-industry/pest-control and
 * /compare/fieldroutes-alternatives), lawn care page (2026-11-21, via /by-industry/landscaping),
 * chemical tracking help page (2026-11-07), HVAC maintenance agreements page (2026-11-20, via
 * /guides/hvac-maintenance-agreement-software), plumbing page (2026-07-08, via
 * /by-industry/plumbing), electrical page (2026-10-27, via /by-industry/electrical) and dispatch page
 * (2026-11-19, via /guides/route-optimization-software). The 10-K says contracts are "generally
 * based on the number of users", so this page never says "per technician" for ServiceTitan.
 * FieldRoutes facts reuse /pricing/fieldroutes and the b23 FieldRoutes research notes, all checked
 * 2026-11-28 (pricing page, Terms of Service last updated June 13, 2025, payments, Right to Your
 * Data, pest control and lawn care pages), plus its about us page (2026-11-21, via
 * /by-industry/landscaping and /compare/fieldroutes-alternatives) for the ServiceTitan family link.
 * Conflict, stated on the page: FieldRoutes' pricing page lists Sentricon, the tech mobile app and
 * the customer payment portal on both plans, while its pest control page lists Sentricon System
 * Integration, the FieldRoutes Mobile App and FieldRoutes Payments as add-ons. Both vendors are
 * quote only, so there is no cost arithmetic and no estimate. Deliberately not used: ServiceTitan's
 * pest page statement about which pest businesses suit FieldRoutes (one vendor's claim about the
 * other), FieldRoutes' PCT Top 100 claim, ServiceTitan demo gifts, review sites, third-party price
 * estimates and search snippets. No new fetching. Nothing tested hands-on.
 */

const PATH = '/compare/servicetitan-vs-fieldroutes'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'ServiceTitan vs FieldRoutes (2026): Pricing Basis, Trades, Contracts'
const DESCRIPTION =
  'Neither ServiceTitan nor FieldRoutes publishes prices. Compare user vs active-customer pricing, trade focus, contract length, renewal terms and usage fees.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/servicetitan-vs-fieldroutes',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'ServiceTitan vs FieldRoutes', href: PATH },
]

const rows: { feature: string; st: string; fr: string }[] = [
  { feature: 'Price', st: 'Not published: Core, Demand AI, Field AI and MAX each say “Get Pricing”', fr: 'Not published: Growth and Corporate each say “Request Pricing”' },
  { feature: 'Packages or plans', st: 'Four packages built on Core, plus Pro products sold on top', fr: 'Growth (“Ideal for small businesses”) and Corporate (“Perfect for scaling”), with the same feature list on the pricing page' },
  { feature: 'What the price is based on', st: 'Package features; contracts “generally based on the number of users” (10-K)', fr: 'The number of active customers; how they are counted and any minimum are not stated' },
  { feature: 'Trade pages', st: 'Residential and commercial trades; pages for HVAC, plumbing, electrical, pest control and lawn care, among others', fr: 'Pest control and lawn care solution pages; no HVAC, plumbing or electrical page in our sources' },
  { feature: 'Free trial', st: 'No; personalized and interactive demos', fr: 'No (“highly customizable”); demo instead' },
  { feature: 'First term', st: 'Set in the Order Form; the 10-K says new customers typically sign 12 to 36 months', fr: 'Two years from the Effective Date unless the Order Form says otherwise' },
  { feature: 'Renewal and notice', st: 'Renews automatically unless cancelled in advance; without an Order Form, month to month with 30 days’ written notice', fr: 'Renews for one year at a time; non-renewal notice at least 90 days before the term ends, in writing to its legal department' },
  { feature: 'Price at renewal', st: 'May change fees for features of the service; no cap stated', fr: 'Rises by the greater of 5% or its then current list prices, unless the Order Form says otherwise' },
  { feature: 'Leaving early and refunds', st: 'Termination fee equal to all remaining payments; fees non-refundable', fr: 'Termination fee equal to all remaining payments; fees non-cancelable and non-refundable' },
  { feature: 'Onboarding', st: 'Generally invoiced separately (10-K); amount not published', fr: 'Time and materials or per project, at Order Form or standard hourly rates; amount not published' },
  { feature: 'Usage charges', st: 'Rates not published; the 10-K says some Pro product revenue is billed monthly in arrears on consumption', fr: 'Published in its Terms as of December 1, 2023: texts $0.05 per 160 characters, voicemail $0.06, one-page letter $1.13' },
  { feature: 'Route optimization', st: 'Dispatch page lists single-technician route optimization; Dispatch Pro sold as a Pro product', fr: 'Listed on both plans; Terms charge $0.50 per route optimized per technician' },
  { feature: 'QuickBooks', st: 'QuickBooks Online and Desktop, plus Sage Intacct and Xero, listed for all customers', fr: 'QuickBooks Online Integration listed as an add-on on its pest control page' },
  { feature: 'Data at exit', st: 'Export on request (fees may apply); data not kept more than 60 days after termination', fr: 'Self-serve CSV export at any time; .BAK export at the end; data not kept more than 60 days after termination' },
]

const faqs = [
  {
    question: 'Is ServiceTitan or FieldRoutes cheaper?',
    answer:
      'We cannot say, because neither publishes prices. ServiceTitan shows “Get Pricing” on all four packages and FieldRoutes shows “Request Pricing” on both plans. They also price on different units, users for ServiceTitan and active customers for FieldRoutes, so ask each for a written quote for your real team and customer count, with onboarding, add-ons and term length included.',
  },
  {
    question: 'How does each one charge?',
    answer:
      'ServiceTitan’s Form 10-K says pricing depends on the features in the package and that customer contracts are “generally based on the number of users”. FieldRoutes’ pricing page says the monthly subscription is based on the number of active customers. Neither says exactly how its unit is counted, so ask which users, or which customers, are billed.',
  },
  {
    question: 'How long are ServiceTitan and FieldRoutes contracts?',
    answer:
      'ServiceTitan’s 10-K says new customers typically sign 12 to 36 months, renewing automatically, and your Order Form sets the term. FieldRoutes’ Terms of Service set a two-year initial term unless the Order Form says otherwise, then renew for one year at a time unless you give notice at least 90 days before the term ends.',
  },
  {
    question: 'Can either raise prices at renewal?',
    answer:
      'Yes. FieldRoutes’ Terms say renewal pricing rises by the greater of 5% or its then current list prices, unless your Order Form says otherwise, so 5% is a floor, not a cap. ServiceTitan’s Terms of Use say it may change fees for features of the service and state no cap. Ask both to put renewal pricing in the Order Form.',
  },
  {
    question: 'Which fits pest control or lawn care, and which fits HVAC, plumbing or electrical?',
    answer:
      'FieldRoutes’ own solution pages cover pest control and lawn care, and we found no HVAC, plumbing or electrical page in our sources. ServiceTitan has pages for HVAC, plumbing and electrical work, and also for pest control (aimed at established multi-truck and multi-branch operations) and lawn care. For pest or lawn work, compare both in a demo with your own routes and treatments.',
  },
  {
    question: 'Are ServiceTitan and FieldRoutes the same company?',
    answer:
      'They are related but sold separately. FieldRoutes’ about us page places it in the ServiceTitan family, and its pest control page lists Marketing Pro and Fleet Pro “from ServiceTitan” as add-ons. FieldRoutes has its own pricing page, plans and Terms of Service, with Field Service Holdings, LLC as the contracting party.',
  },
  {
    question: 'Do ServiceTitan or FieldRoutes offer a free trial?',
    answer:
      'No. ServiceTitan offers a personalized demo and an interactive demo. FieldRoutes’ pricing page says it does not offer a free trial because the software is highly customizable, and offers a demo instead.',
  },
]

const sources = [
  { name: 'ServiceTitan pricing (Core, Demand AI, Field AI and MAX; Get Pricing; Pro products; target audience)', url: 'https://www.servicetitan.com/pricing', checked: '2026-11-24' },
  { name: 'ServiceTitan Form 10-K, fiscal year ended January 31, 2026 (pricing basis, contract length, renewal, billing, onboarding, usage billing)', url: 'https://www.sec.gov/Archives/edgar/data/1638826/000163882626000028/ttan-20260131.htm', checked: '2026-11-24' },
  { name: 'ServiceTitan Terms of Use (last updated September 16, 2026)', url: 'https://www.servicetitan.com/legal/terms-of-use', checked: '2026-11-24' },
  { name: 'ServiceTitan demo (personalized and interactive demo)', url: 'https://www.servicetitan.com/demo', checked: '2026-11-24' },
  { name: 'ServiceTitan Payments (rates not published)', url: 'https://www.servicetitan.com/features/payments', checked: '2026-11-24' },
  { name: 'ServiceTitan help: accounting integrations overview', url: 'https://help.servicetitan.com/docs/accounting-integrations-overview', checked: '2026-11-24' },
  { name: 'ServiceTitan dispatch software (single-technician route optimization)', url: 'https://www.servicetitan.com/features/dispatch-software', checked: '2026-11-19' },
  { name: 'ServiceTitan Dispatch Pro (assignments by skill, location and performance)', url: 'https://www.servicetitan.com/features/pro/dispatch', checked: '2026-11-19' },
  { name: 'ServiceTitan pest control software (multi-truck and multi-branch operations)', url: 'https://www.servicetitan.com/industries/pest-control-software', checked: '2026-11-20' },
  { name: 'ServiceTitan lawn care software (memberships, bulk booking)', url: 'https://www.servicetitan.com/industries/lawn-care-software', checked: '2026-11-21' },
  { name: 'ServiceTitan landscaping page (Aspire)', url: 'https://www.servicetitan.com/industries/landscape-business-software', checked: '2026-11-21' },
  { name: 'ServiceTitan chemical tracking overview (limited rollout, Purchasing module required)', url: 'https://help.servicetitan.com/v1/docs/chemical-tracking-overview', checked: '2026-11-07' },
  { name: 'ServiceTitan HVAC maintenance agreements', url: 'https://www.servicetitan.com/industries/hvac-software/maintenance-agreements', checked: '2026-11-20' },
  { name: 'ServiceTitan plumbing software', url: 'https://www.servicetitan.com/industries/plumbing-software', checked: '2026-07-08' },
  { name: 'ServiceTitan electrical software', url: 'https://www.servicetitan.com/industries/electrical-software', checked: '2026-10-27' },
  { name: 'FieldRoutes pricing: Growth and Corporate plans (active customers, no free trial)', url: 'https://www.fieldroutes.com/company/pricing', checked: '2026-11-28' },
  { name: 'FieldRoutes Terms of Service (last updated June 13, 2025)', url: 'https://www.fieldroutes.com/terms-of-service', checked: '2026-11-28' },
  { name: 'FieldRoutes payments', url: 'https://www.fieldroutes.com/operations-suite/payments', checked: '2026-11-28' },
  { name: 'FieldRoutes right to your data', url: 'https://www.fieldroutes.com/company/right-to-your-data', checked: '2026-11-28' },
  { name: 'FieldRoutes pest control software (add-ons, chemical inventory)', url: 'https://www.fieldroutes.com/solutions/pest-control-software', checked: '2026-11-28' },
  { name: 'FieldRoutes lawn care software', url: 'https://www.fieldroutes.com/solutions/lawn-care-software', checked: '2026-11-28' },
  { name: 'FieldRoutes about us (ServiceTitan family)', url: 'https://www.fieldroutes.com/company/about-us', checked: '2026-11-21' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function ServiceTitanVsFieldRoutesPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/servicetitan-vs-fieldroutes"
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
            ServiceTitan vs FieldRoutes: <span className="text-orange-400">priced by users or by active customers</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Two quote-only platforms compared on what each charges for, which trades each documents, and
            what each contract commits you to, from their own pages, terms and filings, checked between July and November 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            Neither publishes prices, so compare what each bills on, which trades it covers and how its
            contract works. <strong>ServiceTitan</strong> sells four packages (Core, Demand AI, Field AI
            and MAX), and its 10-K says contracts are generally based on the number of users, with new
            customers typically signing for 12 to 36 months. It documents pages for HVAC, plumbing and
            electrical work as well as pest control and lawn care. <strong>FieldRoutes</strong> sells two
            plans (Growth and Corporate) priced on the number of active customers, focuses on pest control
            and lawn care, and its Terms set a two-year default term, 90 days’ non-renewal notice and
            renewal increases of at least 5%. Leaving either early costs all the remaining payments.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>ServiceTitan vs FieldRoutes at a glance</h2>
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
                  <th scope="col" className="p-3.5">FieldRoutes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.st}</td>
                    <td className="p-3.5">{r.fr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="pricing-basis">What each one charges for</h2>
          <p>
            The biggest structural difference is the billing unit. ServiceTitan’s Form 10-K, for the year
            ended January 31, 2026, says subscription pricing is driven by the features in the package and
            that customer contracts are “generally based on the number of users”, with customers often
            adding users as they hire. Its pricing page lists <strong>Core</strong>,{' '}
            <strong>Demand AI</strong>, <strong>Field AI</strong> and <strong>MAX</strong>, each behind
            “Get Pricing”, and Pro products such as Dispatch Pro, Scheduling Pro, Fleet Pro and Pricebook
            Pro sold on top. So a ServiceTitan quote turns on how many users you have and which package you pick.
          </p>
          <p>
            FieldRoutes’ pricing page says the monthly subscription is based on the number of active
            customers, and that each implementation is tailored to the business. Its two plans,{' '}
            <strong>Growth</strong> and <strong>Corporate</strong>, show the same feature list (route
            optimization, a mobile app for techs, automated communication and reminders, a customer payment
            portal, Sentricon and more) and do not say how they differ beyond who they are aimed at. It does
            not say how an active customer is counted or whether there is a minimum. So a FieldRoutes bill
            is tied to the size of your customer list rather than your headcount.
          </p>
          <p>
            One stated conflict: FieldRoutes’ pricing page lists Sentricon, the tech mobile app and the
            customer payment portal on both plans, while its pest control page lists Sentricon System
            Integration, the FieldRoutes Mobile App and FieldRoutes Payments as add-ons. Ask which of these
            your quote includes. Because neither vendor publishes a price, we show no cost example; see{' '}
            <Link href="/pricing/servicetitan" className={A}>ServiceTitan pricing</Link> and{' '}
            <Link href="/pricing/fieldroutes" className={A}>FieldRoutes pricing</Link> for the full detail.
          </p>

          <h2 id="trades">Trade fit: pest and lawn vs HVAC, plumbing and electrical</h2>
          <p>
            ServiceTitan’s pricing page targets residential and commercial trade contractors “with four
            trucks in a single shop, to thousands across multiple locations”. Its own pages cover HVAC
            (including maintenance agreements), plumbing (with flat-rate pricing) and electrical work, among
            other trades. Its pest control page is aimed at established multi-truck and multi-branch
            operations, and its lawn care page sells memberships for lawn treatment plans with bulk booking
            and routing optimization, without naming the package. Its chemical tracking for pest, lawn and
            pool accounts is in limited rollout and needs its Purchasing module. Its landscaping page sells
            Aspire, a separate product.
          </p>
          <p>
            FieldRoutes is built mainly for pest control. Its pest control page lists inventory management
            for pesticides and chemicals, routes optimized by the best days, times and stop sequences, and
            add-ons such as Commercial and Multi-Unit Pest Control and WDO Inspection Reporting for
            California Branch 3. Its lawn care page lists routing, a drag-and-drop scheduler, dashboards, an
            API and autopay. We found no FieldRoutes page for HVAC, plumbing or electrical work in our
            sources, so for those trades its fit is not documented.
          </p>
          <p>
            The two are related: FieldRoutes’ about us page places it in the ServiceTitan family, and its
            pest control page lists Marketing Pro and Fleet Pro “from ServiceTitan” as add-ons. They are
            still sold separately, with separate pricing pages and terms. Compare more trade-specific tools
            in our <Link href="/by-industry/pest-control" className={A}>pest control software</Link> and{' '}
            <Link href="/by-industry/landscaping" className={A}>landscaping software</Link> guides.
          </p>

          <h2 id="contracts">Contracts, renewals and leaving early</h2>
          <p>
            ServiceTitan’s Terms of Use (last updated September 16, 2026) say your Order Form sets the
            term; its 10-K says new customers typically sign 12 to 36 months and that contracts renew
            automatically unless cancelled in advance. Without an Order Form, subscriptions run month to
            month and renew unless you give at least 30 days’ written notice. If the subscription ends
            early, you owe a termination fee equal to all the remaining payments, and fees paid are
            non-refundable. Billing is generally monthly, in advance.
          </p>
          <p>
            FieldRoutes’ Terms of Service (last updated June 13, 2025) set a two-year initial term from the
            Effective Date unless your Order Form says otherwise, then renew for one-year periods. Notice of
            non-renewal must reach its legal department in writing at least 90 days before the term ends.
            Renewal pricing rises by the greater of 5% or its then current list prices, unless the Order
            Form says otherwise, and other changes need 30 days’ notice. Leaving early brings a termination
            fee equal to all the remaining payments. The subscription is invoiced monthly in advance, fees
            are in U.S. Dollars and non-refundable, and late amounts carry 1.5% a month. Our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            compares these clauses across vendors.
          </p>

          <h2 id="extras">Costs on top of the subscription</h2>
          <ul>
            <li><strong>Onboarding:</strong> ServiceTitan’s 10-K says onboarding and training are generally invoiced separately. FieldRoutes bills onboarding on a time and materials or per project basis at Order Form or standard hourly rates. Neither publishes an amount.</li>
            <li><strong>Usage:</strong> FieldRoutes’ Terms list usage charges as of December 1, 2023, subject to revision: email $0.00, texts $0.05 per 160 characters, voicemail $0.06, a one-page letter $1.13, route optimization $0.50 per route optimized per technician and answering machine detection $0.01, billed semi-monthly. ServiceTitan publishes no usage rates; its 10-K says some Pro product revenue is billed monthly in arrears on consumption.</li>
            <li><strong>Payments:</strong> ServiceTitan says processing fees vary by payment method and transaction type and publishes no rates. FieldRoutes requires a separate processing agreement, with you registered as a sub-merchant, and its payments page lists AutoPay, batch payments, a customer portal and card updating without rates.</li>
            <li><strong>Add-ons:</strong> ServiceTitan’s Pro products and FieldRoutes’ add-ons (including Marketing Pro, billed per office, and Fleet Pro on Azuga hardware) have no published prices.</li>
          </ul>

          <h2 id="routing-accounting">Routing and accounting</h2>
          <p>
            FieldRoutes lists route optimization on both plans, with a usage charge per route optimized per
            technician in its Terms. ServiceTitan’s dispatch page lists single-technician route
            optimization, and Dispatch Pro, a Pro product, recommends assignments by skill, location and
            performance; see our{' '}
            <Link href="/guides/route-optimization-software" className={A}>route optimization software</Link>{' '}
            guide. For accounting, ServiceTitan’s help center lists QuickBooks Online and Desktop, Sage
            Intacct and Xero for all customers, while FieldRoutes’ pest control page lists a QuickBooks
            Online Integration as an add-on. Our <Link href="/quickbooks" className={A}>QuickBooks guide</Link>{' '}
            covers more tools.
          </p>

          <h2 id="data">Getting your data out</h2>
          <p>
            ServiceTitan’s terms say it will export your data on request, that fees may apply, and that it
            does not have to keep the data more than 60 days after termination. FieldRoutes’ Terms promise
            commercially reasonable efforts to export in Microsoft SQL Server backup format (.BAK), with the
            same 60-day limit, and its Right to Your Data page adds a self-serve CSV export at any time and
            free extraction of FieldRoutes Payments tokens within 10 business days of a request. With
            either, export before the term ends.
          </p>

          <h2 id="which-to-choose">Which should you choose?</h2>
          <ul>
            <li><strong>HVAC, plumbing or electrical shop with several trucks:</strong> ServiceTitan, which documents those trades; FieldRoutes does not in our sources.</li>
            <li><strong>Pest control or lawn care company with a large recurring customer list:</strong> shortlist both, since FieldRoutes prices on active customers and ServiceTitan on users, and compare quotes for your actual numbers.</li>
            <li><strong>Want a shorter first commitment:</strong> ask both for the term in writing; FieldRoutes’ default is two years and ServiceTitan’s typical range is 12 to 36 months.</li>
            <li><strong>Want published prices and a trial:</strong> see <Link href="/compare/servicetitan-alternatives" className={A}>ServiceTitan alternatives</Link> and <Link href="/compare/fieldroutes-alternatives" className={A}>FieldRoutes alternatives</Link>, or pest-focused pairs such as <Link href="/compare/gorilladesk-vs-fieldroutes" className={A}>GorillaDesk vs FieldRoutes</Link>, <Link href="/compare/fieldroutes-vs-pestpac" className={A}>FieldRoutes vs PestPac</Link> and <Link href="/compare/fieldroutes-vs-service-autopilot" className={A}>FieldRoutes vs Service Autopilot</Link>.</li>
          </ul>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: ServiceTitan vs FieldRoutes">
            Both are quote only and both charge all remaining payments if you leave early. ServiceTitan
            prices generally by users across four packages and documents HVAC, plumbing and electrical as
            well as pest and lawn work. FieldRoutes prices by active customers, centers on pest control and
            lawn care, and defaults to a two-year term with renewal increases of at least 5%. Get written
            quotes on your real user and customer counts, and diary each renewal notice date. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains why we show only prices
            vendors publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/compare/servicetitan-vs-fieldedge" className="text-orange-600 hover:text-orange-800">ServiceTitan vs FieldEdge →</Link>
            <Link href="/compare/servicetitan-vs-zuper" className="text-orange-600 hover:text-orange-800">ServiceTitan vs Zuper →</Link>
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
