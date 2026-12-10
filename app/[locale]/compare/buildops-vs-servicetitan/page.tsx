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
 * /compare/buildops-vs-servicetitan: targets "buildops vs servicetitan" (DataForSEO US, 40/mo, KD 0,
 * CPC $64.96; keyword research 2026-12-05).
 *
 * Sources: ServiceTitan facts reuse /pricing/servicetitan and /compare/servicetitan-vs-servicetrade
 * (pricing page, Form 10-K, Terms of Use last updated 2026-09-16, help center; checked 2026-11-19 to
 * 2026-11-24); servicetitan.com is not refetched. BuildOps facts from buildops.com pages read
 * 2026-12-05 (home, pricing, platform, technician mobile app, OpsAI, integrations, implementation
 * process). BuildOps self-reported benchmark figures are not repeated. Neither publishes prices.
 * Nothing tested hands-on.
 */

const PATH = '/compare/buildops-vs-servicetitan'
// firstPublished is set on the day of the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'BuildOps vs ServiceTitan (2026): Commercial Contractor Software'
const DESCRIPTION =
  'Both are quote only. Compare who each is built for, how each counts users, contracts, onboarding, offline mobile apps, accounting integrations and AI tools.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/buildops-vs-servicetitan',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'BuildOps vs ServiceTitan', href: PATH },
]

const rows: { feature: string; bo: string; st: string }[] = [
  { feature: 'Price', bo: 'Not published: “There’s no one-size-fits-all number”; quote after a demo', st: 'Not published: Core, Demand AI, Field AI and MAX all say “Get Pricing”' },
  { feature: 'What is counted', bo: 'Field and office users: pricing “is based on the number of field and office users on your account”', st: 'Users: the 10-K says contracts are “generally based on the number of users”' },
  { feature: 'Who it targets', bo: 'Commercial contractors only: HVAC and mechanical, electrical, plumbing, fire and life safety, refrigeration', st: 'Residential and commercial trades, from four trucks in one shop to thousands across locations' },
  { feature: 'Free trial', bo: 'Not mentioned; demo and weekly live demo', st: 'No; personalized and interactive demos' },
  { feature: 'Contract term', bo: 'Not stated on the pages we read', st: 'Order Form sets it; the 10-K says new customers typically sign 12 to 36 months, renewing automatically' },
  { feature: 'Onboarding', bo: 'Implementation and onboarding support included with every plan; most customers live in 8 to 12 weeks, per BuildOps', st: 'Generally invoiced separately (10-K); amount not published' },
  { feature: 'Service and projects', bo: 'Service management and project management (budgets, crews, documents, procurement to closeout) in one platform', st: 'Separate commercial and residential solutions; progress billing with an application for payment and continuation sheet once configured' },
  { feature: 'Service agreements', bo: 'Recurring visits generated from service agreements, with margin tracking per contract', st: 'Customizable memberships in Core; recurring service events scheduled ahead' },
  { feature: 'Equipment records', bo: 'Service history per asset; Nameplate Scanner reads equipment data plates', st: 'Installed equipment history; multiple locations per customer, each with its own jobs and equipment' },
  { feature: 'Technician app', bo: 'Offline-first: data saves locally and syncs when signal returns; iPhone, iPad and Android', st: 'Mobile estimates and job tools in Core; offline use not covered in our sources' },
  { feature: 'Accounting', bo: 'QuickBooks, Sage, NetSuite, Viewpoint Spectrum and Viewpoint Vista (editions not stated)', st: 'QuickBooks Desktop and Online, Sage Intacct, Xero and CSV export, for all customers' },
  { feature: 'Work order networks', bo: 'ServiceChannel two-way sync', st: 'ServiceChannel integration that can pass not-to-exceed values to the job' },
  { feature: 'AI', bo: 'OpsAI: Smart Dispatch, Visit Summaries, Revenue Finder, document scanners; Revenue, Service Coordinator and Collections agents', st: 'Demand AI and Field AI packages; MAX adds office automation such as AI payments collections' },
  { feature: 'Leaving early', bo: 'Not stated on the pages we read', st: 'Termination fee equal to all remaining payments; fees non-refundable' },
]

const faqs = [
  {
    question: 'Is BuildOps cheaper than ServiceTitan?',
    answer:
      'We cannot say, because neither publishes prices. Both price by users: BuildOps counts field and office users, and ServiceTitan’s 10-K says contracts are generally based on the number of users. BuildOps says implementation and onboarding are included with every plan, while ServiceTitan generally invoices onboarding separately, so ask both for a total that includes setup.',
  },
  {
    question: 'Is BuildOps only for commercial contractors?',
    answer:
      'Yes, by its own description: BuildOps calls itself software for commercial contractors and names HVAC and mechanical, electrical, plumbing, fire and life safety, and refrigeration. ServiceTitan covers both residential and commercial work.',
  },
  {
    question: 'Does BuildOps work offline?',
    answer:
      'BuildOps says its technician app is built offline-first: data saves locally and syncs when signal returns, on iPhone, iPad and Android. We do not have a comparable statement for ServiceTitan in our sources, so ask for a demo in a no-signal area.',
  },
  {
    question: 'How long does it take to switch to BuildOps?',
    answer:
      'BuildOps says most businesses are running within 8 to 12 weeks, and that the timeline depends on scope, integrations and complexity. Its process has four phases: planning, build out, readiness and testing, and go live with hypercare.',
  },
  {
    question: 'Which accounting systems do they connect to?',
    answer:
      'BuildOps lists QuickBooks, Sage, NetSuite, Viewpoint Spectrum and Viewpoint Vista without naming editions. ServiceTitan’s help center lists QuickBooks Desktop, QuickBooks Online, Sage Intacct, Xero and CSV export for all customers.',
  },
]

const sources = [
  { name: 'BuildOps home (commercial contractors, trades)', url: 'https://buildops.com/', checked: '2026-12-05' },
  { name: 'BuildOps pricing (users, implementation included, demo)', url: 'https://buildops.com/pricing/', checked: '2026-12-05' },
  { name: 'BuildOps platform (modules, go-live timeline)', url: 'https://buildops.com/platform/', checked: '2026-12-05' },
  { name: 'BuildOps technician mobile app (offline-first)', url: 'https://buildops.com/platform/technician-mobile-app', checked: '2026-12-05' },
  { name: 'BuildOps OpsAI', url: 'https://buildops.com/platform/opsai', checked: '2026-12-05' },
  { name: 'BuildOps integrations', url: 'https://buildops.com/platform/integrations', checked: '2026-12-05' },
  { name: 'BuildOps implementation process', url: 'https://buildops.com/implementation-process', checked: '2026-12-05' },
  { name: 'ServiceTitan pricing (Core, Demand AI, Field AI and MAX; Get Pricing)', url: 'https://www.servicetitan.com/pricing', checked: '2026-11-24' },
  { name: 'ServiceTitan Form 10-K, fiscal year ended January 31, 2026', url: 'https://www.sec.gov/Archives/edgar/data/1638826/000163882626000028/ttan-20260131.htm', checked: '2026-11-24' },
  { name: 'ServiceTitan Terms of Use (last updated September 16, 2026)', url: 'https://www.servicetitan.com/legal/terms-of-use', checked: '2026-11-24' },
  { name: 'ServiceTitan help: accounting integrations overview', url: 'https://help.servicetitan.com/docs/accounting-integrations-overview', checked: '2026-11-24' },
  { name: 'ServiceTitan commercial contractor software', url: 'https://www.servicetitan.com/market/commercial-contractor-software', checked: '2026-11-19' },
  { name: 'ServiceTitan help: application for payment and continuation sheet', url: 'https://help.servicetitan.com/docs/complete-application-for-payment-and-continuation-sheet', checked: '2026-11-19' },
  { name: 'ServiceTitan help: ServiceChannel integration (NTE)', url: 'https://help.servicetitan.com/docs/set-up-servicechannel-integration', checked: '2026-11-19' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function BuildOpsVsServiceTitanPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/buildops-vs-servicetitan"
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
            BuildOps vs ServiceTitan: <span className="text-orange-400">commercial-only platform or residential and commercial</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Who each is built for, what each counts, onboarding, mobile, accounting and AI, from each
            vendor’s own pages and terms, checked November and December 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            Both are quote only and both price by users. <strong>BuildOps</strong> is built only for
            commercial contractors (HVAC and mechanical, electrical, plumbing, fire and life safety,
            refrigeration), puts service and project management in one platform, says implementation and
            onboarding are included with every plan, and describes its technician app as offline-first.{' '}
            <strong>ServiceTitan</strong> covers residential and commercial work, typically signs new
            customers for 12 to 36 months, generally invoices onboarding separately and charges all
            remaining payments if you leave early. ServiceTitan lists more named accounting editions;
            BuildOps lists Viewpoint Spectrum and Vista.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>BuildOps vs ServiceTitan at a glance</h2>
          <p className={SUB}>
            Documented capabilities and terms only, not a hands-on test or a score. Neither vendor
            publishes prices. Sources and check dates are at the end of this page.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">BuildOps</th>
                  <th scope="col" className="p-3.5">ServiceTitan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.bo}</td>
                    <td className="p-3.5">{r.st}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="who-for">Who each is built for</h2>
          <p>
            BuildOps calls itself “Mission Control for Commercial Contractors” and names HVAC and
            mechanical, electrical, plumbing, fire and life safety, and refrigeration. It markets plans to
            small commercial contractors, enterprises and private equity backed groups, and says it offers
            plans for contractors who run service, projects or both. It does not describe residential
            work.
          </p>
          <p>
            ServiceTitan’s pricing page targets residential and commercial trade contractors “with four
            trucks in a single shop, to thousands across multiple locations”, and sells separate
            commercial and residential solutions. If you do both residential and commercial work,
            ServiceTitan is the one of the two that documents both.
          </p>

          <h2 id="pricing">Pricing, contracts and onboarding</h2>
          <p>
            Neither publishes a price. BuildOps says pricing is based on the number of field and office
            users on your account, that there are no hidden platform fees, and that implementation and
            onboarding support come with every plan; most contractors start with a demo to scope a plan.
            We did not find contract length or renewal terms on the BuildOps pages we read.
          </p>
          <p>
            ServiceTitan’s 10-K says contracts are generally based on the number of users and typically
            run 12 to 36 months for new customers, renewing automatically, with onboarding and training
            generally invoiced separately. Its Terms of Use charge a termination fee equal to all remaining
            payments if a subscription ends early. Full details are on our{' '}
            <Link href="/pricing/servicetitan" className={A}>ServiceTitan pricing</Link> page and{' '}
            <Link href="/reviews/servicetitan" className={A}>ServiceTitan review</Link>.
          </p>

          <h2 id="service-projects">Service, projects and equipment</h2>
          <p>
            BuildOps covers service work from dispatch to invoice and project work with budgets, crews and
            documents from procurement to closeout, with project financials for costs, billing and margins
            and time entries tied to cost codes. Service agreements generate recurring visits and track
            margin per contract, equipment records keep the service history of each unit, and its
            Nameplate Scanner reads equipment data plates into the asset record. Technicians can create
            purchase orders from the field.
          </p>
          <p>
            ServiceTitan keeps multiple locations under one customer, each with its own jobs, equipment and
            history, handles progress billing with an application for payment and continuation sheet once
            configured, and includes customizable memberships in Core. Our{' '}
            <Link href="/guides/commercial-hvac-software" className={A}>commercial HVAC software</Link>{' '}
            guide compares commercial features across more tools.
          </p>

          <h2 id="mobile-ai">Mobile app and AI</h2>
          <p>
            BuildOps says its technician app is offline-first, saving data locally and syncing when signal
            returns, on iPhone, iPad and Android, with photos, time and break tracking, daily reports, site
            documents and custom forms. Its OpsAI tools include Smart Dispatch, Visit Summaries, Revenue
            Finder and document scanners, and it lists Revenue, Service Coordinator and Collections agents,
            with Dispatch Agents and AP Automation marked as coming soon.
          </p>
          <p>
            ServiceTitan sells AI by package: Demand AI for marketing and booking, Field AI for sales
            coaching, AI estimates and job assistance, and MAX for office automation such as AI payments
            collections and AP approvals.
          </p>

          <h2 id="accounting">Accounting and integrations</h2>
          <p>
            BuildOps lists QuickBooks, Sage, NetSuite, Viewpoint Spectrum and Viewpoint Vista on its
            integrations page without naming editions, plus ServiceChannel, Inspect Point for fire
            inspections, Miter for payroll and Avalara for tax. ServiceTitan’s help center lists QuickBooks
            Desktop, QuickBooks Online, Sage Intacct, Xero and CSV export for all customers, and it
            documents a ServiceChannel integration that can pass not-to-exceed values to the job.
          </p>

          <h2 id="which-to-choose">Which should you choose?</h2>
          <ul>
            <li><strong>Commercial-only contractor running both service and construction projects:</strong> BuildOps, which puts both in one platform and includes onboarding.</li>
            <li><strong>Crews working where signal is poor:</strong> BuildOps documents an offline-first app; ask ServiceTitan to show offline use in a demo.</li>
            <li><strong>Mix of residential and commercial work:</strong> ServiceTitan, since BuildOps describes only commercial work.</li>
            <li><strong>Need Xero or a named QuickBooks Desktop edition:</strong> ServiceTitan lists them; BuildOps does not name editions.</li>
            <li><strong>Want other options:</strong> see <Link href="/compare/servicetitan-alternatives" className={A}>ServiceTitan alternatives</Link> and <Link href="/compare/servicetitan-vs-servicetrade" className={A}>ServiceTitan vs ServiceTrade</Link>.</li>
          </ul>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: BuildOps vs ServiceTitan">
            BuildOps is the commercial-only choice that combines service and projects, includes onboarding
            and documents an offline-first app. ServiceTitan covers residential and commercial work with
            wider named accounting support, but typically signs 12 to 36 months and bills onboarding
            separately. Neither publishes prices, so compare written quotes for the same users. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains why we show only prices
            vendors publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/reviews/servicetitan" className="text-orange-600 hover:text-orange-800">ServiceTitan review →</Link>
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
