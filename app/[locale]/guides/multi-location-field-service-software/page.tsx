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
 * /guides/multi-location-field-service-software: targets "multi location field service software",
 * "field service software for franchises" and "multi-branch field service software". No GSC data
 * for this topic yet.
 *
 * Scope: which tools document running your own branches, franchise locations or business units in
 * one system, on which plan, whether reports split or roll up by location, what each location keeps
 * separately where documented, and how pricing works. Customers with many sites stay on
 * /guides/field-service-crm-software; general reports on /guides/field-service-reporting-software.
 *
 * Checked: the site's pricing, compare and guide pages (vendor pages checked 2026-11-19 to
 * 2026-11-30) plus six new fetches on 2026-12-01: GorillaDesk Branch Manager help article, Workiz
 * multi-location page, FieldRoutes enterprise page, FieldEdge scheduling and dispatching page, Zuper
 * private equity page (all OK) and Service Autopilot's comparison chart URL, which returned only a
 * navigation menu and was not used. ServiceTitan facts come only from the site's verified pages.
 *
 * Conflicts: Workiz's pricing page lists franchise management on Ultimate only, while its
 * multi-location page names no plan (both stated). GorillaDesk's pricing page lists multi-branch on
 * Growth, and its help article says Growth is needed for the primary branch while other branches can
 * be on Basic or Pro (both stated). The site's by-size page describes ServiceTitan as priced per
 * technician; its 10-K says contracts are generally based on users, which is used here.
 *
 * Deliberately not used: search snippets (including help.workiz.com franchise articles and Service
 * Autopilot comparison pages about other vendors), Workiz's time-limited discount banner, customer
 * testimonials and counts, franchise or tax law, and any Jobber or Housecall Pro branch feature (none
 * in the sources we could read). The GorillaDesk cost example is pure arithmetic on published route
 * prices. Nothing tested hands-on.
 */

const PATH = '/guides/multi-location-field-service-software'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Multi-Location Field Service Software: Branches and Franchises (2026)'
const DESCRIPTION =
  'Which field service tools document branches, franchises or business units, on which plan, how reports roll up by location, and how each one is priced.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'guides/multi-location-field-service-software',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'Multi-location software', href: PATH },
]

type Tool = {
  name: string
  href: string
  feature: string
  perLocation: string
  reporting: string
  plan: string
  pricing: string
}

const tools: Tool[] = [
  {
    name: 'GorillaDesk',
    href: '/pricing/gorilladesk',
    feature: 'Branch Manager (multi-branch): each branch is created from the primary account with its own company name, email and phone, copying a template from the primary account',
    perLocation: 'Each branch picks its own plan and is billed separately; users keep one login and the same role and permissions in every branch',
    reporting: 'Not covered in the Branch Manager article',
    plan: 'Growth required for the primary branch; other branches can be on Basic or Pro',
    pricing: 'Per route: Basic $49, Pro $99, Growth $149 a month for the first route; no separate branch fee published',
  },
  {
    name: 'Workiz',
    href: '/pricing/workiz',
    feature: 'Parent and child accounts: each location gets an account “with its own books, reports, and controls”',
    perLocation: 'Price book, estimate templates, checklists and follow-up sequences set at the top and run in every location; each manager sees their own location’s jobs, techs and numbers',
    reporting: 'Revenue, margin, win rate, lead cost and ticket size compared across locations on one screen; drill into any location',
    plan: 'Pricing page lists franchise management on Ultimate only; the multi-location page names no plan',
    pricing: 'Request pricing on every plan; no prices published',
  },
  {
    name: 'FieldRoutes',
    href: '/pricing/fieldroutes',
    feature: 'Enterprise page for managing multiple branches and teams, centralized or decentralized; lists Multi-Branch Management',
    perLocation: 'Not documented',
    reporting: 'Real-time reporting to “measure and compare performance across offices”',
    plan: 'Not stated; Growth and Corporate (“Perfect for scaling”) show the same feature list',
    pricing: 'Quote only, based on active customers; Marketing Pro add-on fees charged separately for each office or location',
  },
  {
    name: 'PestPac',
    href: '/pricing/pestpac',
    feature: 'Premium package for growth and multi-branch companies; Platinum for enterprise and multi-brand companies; built for multi-location companies and franchisors',
    perLocation: 'Not documented',
    reporting: 'Data Factory included on Platinum; reporting by branch not documented',
    plan: 'Premium or Platinum',
    pricing: 'Quote only, based on users and features; usage basis set in your Order Form and may include office locations',
  },
  {
    name: 'ServiceTitan',
    href: '/pricing/servicetitan',
    feature: 'Pricing page targets contractors from four trucks in a single shop to thousands across multiple locations; pest page aimed at multi-truck and multi-branch operations',
    perLocation: 'Not documented in the sources we used',
    reporting: 'Reporting in Core and advanced business owner analytics in MAX; reporting by location not documented in our sources',
    plan: 'Core, Demand AI, Field AI and MAX; which covers multiple locations is not stated',
    pricing: 'Quote only; contracts generally based on the number of users',
  },
  {
    name: 'Service Autopilot',
    href: '/pricing/service-autopilot',
    feature: 'Multi-location management',
    perLocation: 'Not documented',
    reporting: 'Custom reports from Pro; reporting by location not documented',
    plan: 'Elite only (not Startup, Pro or Pro Plus)',
    pricing: 'Elite: contact for pricing, with 2 office users and 8 mobile licenses',
  },
  {
    name: 'ServiceTrade',
    href: '/pricing/servicetrade',
    feature: 'Multi-brand and multi-region operations (commercial and fire suites)',
    perLocation: 'Not documented',
    reporting: 'AI business insights on Enterprise; reporting by region not documented',
    plan: 'Enterprise',
    pricing: 'Quote only, based mainly on the number of technicians; Select includes unlimited office users',
  },
  {
    name: 'FieldEdge',
    href: '/pricing/fieldedge',
    feature: 'Coordinates technicians, trucks and schedules across business units and locations; work orders across all business units',
    perLocation: 'Dispatch boards can be organized by team, specialty or service area',
    reporting: 'Dashboards with real-time visibility across business units and locations',
    plan: 'Not stated',
    pricing: 'Request pricing; no prices published',
  },
  {
    name: 'Zuper',
    href: '/pricing/zuper',
    feature: 'Private equity page for multi-entity, multi-location service businesses on one platform; service territories on Core',
    perLocation: 'Says it keeps how each business sells, prices and delivers work; users and settings per business not stated',
    reporting: 'Visibility into performance, margins and operational risk across every company in a portfolio',
    plan: 'No plan named; “Portfolio pricing” offered',
    pricing: 'No prices published',
  },
]

const cols: { key: keyof Omit<Tool, 'name' | 'href'>; label: string }[] = [
  { key: 'feature', label: 'What is documented' },
  { key: 'perLocation', label: 'What each location keeps' },
  { key: 'reporting', label: 'Reporting across locations' },
  { key: 'plan', label: 'Plan' },
  { key: 'pricing', label: 'Pricing basis' },
]

const faqs = [
  {
    question: 'Which field service software supports multiple locations or branches?',
    answer:
      'In the sources we checked, GorillaDesk (Branch Manager, Growth), Workiz (parent and child accounts; franchise management on Ultimate), FieldRoutes (multi-branch management), PestPac (Premium and Platinum), Service Autopilot (Elite), ServiceTrade (multi-brand and multi-region on Enterprise), FieldEdge (business units and locations) and Zuper (multi-entity, multi-location) document it. ServiceTitan’s pricing page targets contractors from four trucks in one shop to thousands across multiple locations. We found no branch feature for Jobber or Housecall Pro in the sources we could read.',
  },
  {
    question: 'Which multi-location field service software publishes its prices?',
    answer:
      'Only GorillaDesk publishes plan prices among the tools here: $149 a month for the first route on Growth, which its help center says the primary branch needs, with other branches on Basic ($49) or Pro ($99) and billed separately. Workiz, FieldRoutes, PestPac, ServiceTitan, ServiceTrade, FieldEdge and Zuper are quote only, and Service Autopilot’s Elite plan is contact for pricing.',
  },
  {
    question: 'Can I see reports for each location and for the whole company?',
    answer:
      'Workiz documents both: each location has its own reports, and the parent account compares revenue, margin, win rate, lead cost and ticket size across locations. FieldRoutes says its reporting compares performance across offices, FieldEdge describes dashboards across business units and locations, and Zuper describes visibility across every company in a portfolio. GorillaDesk, PestPac, Service Autopilot and ServiceTrade do not document reporting by location in the sources we used.',
  },
  {
    question: 'Do franchise locations get their own price book and settings?',
    answer:
      'Workiz says headquarters sets the price book, estimate templates, checklists and follow-up sequences and runs them in every location, while each location keeps its own books, reports and controls. GorillaDesk copies a template from the primary account into each new branch, with its own company name, email and phone. Zuper says it preserves how each business prices its work. The other tools here do not document what each location keeps, so ask in a demo.',
  },
  {
    question: 'How is multi-location field service software priced?',
    answer:
      'It varies. GorillaDesk prices each branch by route and bills branches separately. ServiceTitan contracts are generally based on users, ServiceTrade on technicians, FieldRoutes on active customers, and PestPac on users and features, with an Order Form that may count office locations. FieldRoutes also charges its Marketing Pro add-on separately for each office or location. Ask every vendor whether a new branch changes the price.',
  },
  {
    question: 'Is a customer with many sites the same as a multi-location business?',
    answer:
      'No. This guide covers running your own branches or franchise locations. Holding many sites under one customer, such as a property manager or a commercial account, is a customer record feature; ServiceTitan, Service Fusion, Jobber, Housecall Pro and Commusoft document versions of it, and our field service CRM guide covers it.',
  },
]

const sources = [
  { name: 'GorillaDesk help: Branch Manager for multibranch (plans, billing, logins, templates)', url: 'https://intercom.help/gorilladesk/en/articles/8693675-branch-manager-for-multibranch', checked: '2026-12-01' },
  { name: 'GorillaDesk help: features available on the Growth plan (multi-branch)', url: 'https://intercom.help/gorilladesk/en/articles/8569025-features-available-on-the-growth-plan', checked: '2026-11-25' },
  { name: 'GorillaDesk pricing (per-route plans, extra routes, free office users)', url: 'https://gorilladesk.com/pricing/', checked: '2026-11-25' },
  { name: 'Workiz multi-location businesses (parent and child accounts, reporting)', url: 'https://www.workiz.com/features/multi-location-businesses/', checked: '2026-12-01' },
  { name: 'Workiz pricing plans (franchise management on Ultimate, Request pricing)', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-11-24' },
  { name: 'FieldRoutes enterprise (multiple branches, reporting across offices)', url: 'https://www.fieldroutes.com/solutions/enterprise', checked: '2026-12-01' },
  { name: 'FieldRoutes pricing: Growth and Corporate plans (active customers)', url: 'https://www.fieldroutes.com/company/pricing', checked: '2026-11-28' },
  { name: 'FieldRoutes Terms of Service (Marketing Pro fees per office or location)', url: 'https://www.fieldroutes.com/terms-of-service', checked: '2026-11-28' },
  { name: 'PestPac pricing: Essential, Pro, Premium and Platinum packages (per user, per year, five-user minimum)', url: 'https://www.pestpac.com/pricing', checked: '2026-12-10' },
  { name: 'PestPac home page (pricing FAQ, multi-location companies and franchisors)', url: 'https://www.pestpac.com/', checked: '2026-11-29' },
  { name: 'WorkWave Master Services Agreement (usage basis, Rev Date 1/1/2025)', url: 'https://documents.workwave.com/workwave/general-terms-and-conditions/workwave-msa_1-1-25_v4.pdf', checked: '2026-11-29' },
  { name: 'ServiceTitan pricing (Core, Demand AI, Field AI, MAX; audience)', url: 'https://www.servicetitan.com/pricing', checked: '2026-11-24' },
  { name: 'ServiceTitan pest control software (multi-truck and multi-branch operations)', url: 'https://www.servicetitan.com/industries/pest-control-software', checked: '2026-11-20' },
  { name: 'ServiceTitan Form 10-K, fiscal year ended January 31, 2026 (pricing by users)', url: 'https://www.sec.gov/Archives/edgar/data/1638826/000163882626000028/ttan-20260131.htm', checked: '2026-11-24' },
  { name: 'ServiceTitan help: reports and dashboards (custom reports by package)', url: 'https://help.servicetitan.com/docs/measure-performance-and-make-decisions', checked: '2026-11-17' },
  { name: 'ServiceTitan help: customer record and locations', url: 'https://help.servicetitan.com/docs/how-do-you-separate-locations-under-the-same-billing-profile', checked: '2026-11-19' },
  { name: 'Service Autopilot pricing (multi-location management on Elite, licenses)', url: 'https://www.serviceautopilot.com/pricing/', checked: '2026-11-29' },
  { name: 'ServiceTrade pricing: Select, Premium and Enterprise suites', url: 'https://servicetrade.com/pricing/', checked: '2026-11-25' },
  { name: 'FieldEdge scheduling and dispatching (business units and locations)', url: 'https://fieldedge.com/field-service-software/scheduling-and-dispatching/', checked: '2026-12-01' },
  { name: 'FieldEdge pricing (Request Pricing)', url: 'https://fieldedge.com/pricing/', checked: '2026-11-24' },
  { name: 'Zuper for private equity (multi-entity, multi-location)', url: 'https://www.zuper.co/private-equity', checked: '2026-12-01' },
  { name: 'Zuper blog: dispatch software cost (Starter, Core, Premium; service territories)', url: 'https://www.zuper.co/blog/dispatch-software-cost', checked: '2026-11-28' },
  { name: 'Jobber help: properties', url: 'https://help.getjobber.com/en/articles/properties/', checked: '2026-11-19' },
  { name: 'Housecall Pro help: sub-customers (parent/child billing)', url: 'https://help.housecallpro.com/en/articles/910988-set-up-sub-customers-parent-child-billing', checked: '2026-11-19' },
  { name: 'Service Fusion field service management software (multiple service locations)', url: 'https://www.servicefusion.com/field-service-management-software', checked: '2026-11-30' },
  { name: 'Commusoft service contract management (master contracts across sites)', url: 'https://www.commusoft.com/en-us/features/service-contract-management-software/', checked: '2026-11-19' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function MultiLocationFieldServiceSoftwarePage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="guides/multi-location-field-service-software"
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
            Multi-location field service software: <span className="text-orange-400">branches and franchises</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Nine field service tools checked against their own pricing, feature and help pages: which document
            branches, franchise locations or business units, on which plan, how reports roll up and how each is
            priced.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            <strong>Workiz</strong> documents the most: a parent account over child accounts, each location with
            its own books, reports and controls, and cross-location reports; its pricing page puts franchise
            management on Ultimate. <strong>GorillaDesk</strong> is the only one with published prices: Branch
            Manager needs Growth ($149 a month for the first route) on the primary branch, and each branch is
            billed separately on its own plan. <strong>FieldRoutes</strong>, <strong>PestPac</strong> (Premium),{' '}
            <strong>Service Autopilot</strong> (Elite), <strong>ServiceTrade</strong> (Enterprise),{' '}
            <strong>FieldEdge</strong>, <strong>Zuper</strong> and <strong>ServiceTitan</strong> name multiple
            locations or branches but are quote only.
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="what-it-means">What multi-location support means here</h2>
          <p>
            This guide is about running more than one branch, franchise location or business unit of your own
            company in one system. For each tool we looked for four things in its own pages: whether it documents
            locations at all and on which plan, what each location keeps separately (books, users, price book,
            company details), whether reports split by location or roll up to the whole company, and what the
            price is based on.
          </p>
          <p>
            Holding many sites under one customer, such as a property manager, is a different feature covered in
            our <Link href="/guides/field-service-crm-software" className={A}>field service CRM software</Link>{' '}
            guide. Which reports each tool offers in general is in{' '}
            <Link href="/guides/field-service-reporting-software" className={A}>field service reporting software</Link>.
          </p>
        </div>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Multi-location support compared by tool</h2>
          <p className={SUB}>
            Documented features and published prices only, not a hands-on test. Prices are per month as each
            vendor prints them. Sources and check dates are at the end of this page.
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
                {tools.map((t) => (
                  <tr key={t.name} className="align-top">
                    <th scope="row" className="p-3 font-semibold text-slate-900 dark:text-white">
                      <Link href={t.href} className="hover:text-orange-600">{t.name}</Link>
                    </th>
                    {cols.map((c) => <td key={c.key} className="p-3">{t[c.key]}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3.5 lg:hidden">
            {tools.map((t) => (
              <article key={t.name} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="text-[17px] font-bold text-slate-900 dark:text-white">
                  <Link href={t.href} className="hover:text-orange-600">{t.name}</Link>
                </h3>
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
            Not in the table: we found no branch or franchise feature for Jobber or Housecall Pro in the sources
            we could read.
          </p>
        </section>

        <div className="prose-body mt-12">
          <h2 id="documented">Tools that document how locations work</h2>

          <h3>Workiz</h3>
          <p>
            Workiz&rsquo;s multi-location page describes parent and child accounts: &ldquo;Each location gets an
            account with its own books, reports, and controls&rdquo;, and the parent account can drill into any
            location or see them all together. Headquarters sets the price book, estimate templates, checklists
            and follow-up sequences and runs them in every location, each manager sees their own location&rsquo;s
            jobs, techs and numbers, and price changes are logged with the name of whoever made them. Reports
            compare revenue, margin, win rate, lead cost and ticket size across locations on one screen. That page
            names no plan; the Workiz pricing page lists &ldquo;open API and franchise management&rdquo; on
            Ultimate only, with every plan behind &ldquo;Request pricing&rdquo;, so ask for an Ultimate quote and
            confirm which plan covers your setup. See{' '}
            <Link href="/pricing/workiz" className={A}>Workiz pricing</Link>.
          </p>

          <h3>GorillaDesk</h3>
          <p>
            GorillaDesk lists multi-branch on Growth. Its Branch Manager help article says Growth is required
            for the primary branch, while other branches can be on Basic or Pro, and that the main branch and
            other branches are billed separately. Only the SuperAdmin of the primary branch can create branches,
            on the desktop app; each new branch gets its own company name, email and phone and copies a template
            from the primary account. Assigned users keep one username and password and the same role and
            permissions in every branch, and can switch branches on desktop (each opens in a new tab) or in the
            mobile app. The article does not cover reporting across branches or whether customers, price lists
            or tax settings are kept per branch.
          </p>
          <p>
            GorillaDesk prices per route, not per user, and a crew riding together can share one route. Growth is
            $149 a month for the first route, $100 for the second and $50 each for routes three and four; for five
            or more routes on Growth, ask GorillaDesk. Arithmetic on those prices, assuming each branch pays its
            plan&rsquo;s listed price: a primary branch on Growth with one route ($149) plus a second branch on Pro
            with one route ($99) comes to $248 a month. GorillaDesk publishes no separate branch fee, so confirm the
            total in writing. See <Link href="/pricing/gorilladesk" className={A}>GorillaDesk pricing</Link>.
          </p>

          <h2 id="quote-only">Tools that name multiple locations, priced by quote</h2>
          <ul>
            <li>
              <strong>FieldRoutes</strong>: its enterprise page is aimed at managing multiple branches and teams,
              says you can &ldquo;manage centralized and decentralized operations&rdquo;, lists Multi-Branch
              Management and describes reporting that compares performance across offices. It does not say which
              plan includes this. Pricing is by quote and based on active customers, and its Terms charge Marketing
              Pro subscription fees separately for each office or location. See{' '}
              <Link href="/pricing/fieldroutes" className={A}>FieldRoutes pricing</Link>.
            </li>
            <li>
              <strong>PestPac</strong>: the Premium package is aimed at growth and multi-branch companies and
              Platinum at enterprise and multi-brand companies, and the API is an add-on from Pro. PestPac says it
              is built for pest control businesses with growing teams, including multi-location companies and
              franchisors. Price depends on users and features, and WorkWave&rsquo;s agreement says the usage basis
              in your Order Form may include office locations, users, technicians or devices. See{' '}
              <Link href="/pricing/pestpac" className={A}>PestPac pricing</Link>.
            </li>
            <li>
              <strong>ServiceTitan</strong>: its pricing page targets contractors &ldquo;with four trucks in a
              single shop, to thousands across multiple locations&rdquo;, and its pest control page is aimed at
              established multi-truck and multi-branch operations. The sources we used do not say which package
              covers multiple locations or how reports split by location. Its 10-K says contracts are generally
              based on the number of users. See{' '}
              <Link href="/pricing/servicetitan" className={A}>ServiceTitan pricing</Link>.
            </li>
            <li>
              <strong>Service Autopilot</strong>: multi-location management is listed only on Elite, which is
              contact for pricing and comes with two office users and eight mobile licenses. The lower plans
              (Startup $49, Pro $199 and Pro Plus $499 a month on annual rates, plus a sign-up fee) do not include
              it. See <Link href="/pricing/service-autopilot" className={A}>Service Autopilot pricing</Link>.
            </li>
            <li>
              <strong>ServiceTrade</strong>: Enterprise adds multi-brand and multi-region operations to both its
              commercial and fire suites. Pricing is by quote, based mainly on the number of technicians, and
              Select includes unlimited office users. See{' '}
              <Link href="/pricing/servicetrade" className={A}>ServiceTrade pricing</Link>.
            </li>
            <li>
              <strong>FieldEdge</strong>: its scheduling page describes coordinating technicians, trucks and
              schedules across business units and locations, dashboards with real-time visibility across them, and
              dispatch boards organized by team, specialty or service area. No plan is named and prices are not
              published. See <Link href="/pricing/fieldedge" className={A}>FieldEdge pricing</Link>.
            </li>
            <li>
              <strong>Zuper</strong>: its private equity page says it powers multi-entity, multi-location service
              businesses on one platform, with visibility across every company in a portfolio, while
              &ldquo;preserving how each business sells, prices, and delivers work&rdquo;. It offers portfolio
              pricing without figures, and its Core plan adds service territories. See{' '}
              <Link href="/pricing/zuper" className={A}>Zuper pricing</Link>.
            </li>
          </ul>

          <h2 id="pricing">How pricing changes when you add a location</h2>
          <p>
            No vendor here publishes a per-location fee for the software itself, but the pricing basis tells you
            what to ask. GorillaDesk bills each branch separately by route. ServiceTitan contracts are generally
            based on users, ServiceTrade on technicians and FieldRoutes on active customers, so a new branch adds
            cost through its people or customers. PestPac&rsquo;s Order Form may count office locations directly,
            and FieldRoutes charges Marketing Pro per office or location. Several of these vendors use auto-renewing
            contracts, and PestPac and ServiceTrade do not let you reduce quantities mid-term; see our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms</Link> guide
            before you sign for a branch you might close.
          </p>

          <h2 id="choose">How to choose</h2>
          <ul>
            <li><strong>Each location with its own books and a company-wide view</strong>: Workiz documents parent and child accounts with cross-location reports; confirm the plan.</li>
            <li><strong>Published prices for a small multi-branch pest or lawn business</strong>: GorillaDesk, Growth on the primary branch and Basic or Pro on the others.</li>
            <li><strong>Pest control branches or franchises with a quote-based system</strong>: PestPac Premium or Platinum, or FieldRoutes; compare them in{' '}
              <Link href="/compare/fieldroutes-vs-pestpac" className={A}>FieldRoutes vs PestPac</Link> and{' '}
              <Link href="/compare/gorilladesk-vs-pestpac" className={A}>GorillaDesk vs PestPac</Link>.</li>
            <li><strong>Large trade contractors across many locations</strong>: ServiceTitan or FieldEdge, both by quote; see{' '}
              <Link href="/compare/servicetitan-vs-fieldroutes" className={A}>ServiceTitan vs FieldRoutes</Link>.</li>
            <li><strong>Commercial or fire companies with several brands or regions</strong>: ServiceTrade Enterprise.</li>
            <li><strong>Already on Service Autopilot and adding a location</strong>: Elite is the only plan that lists multi-location management.</li>
          </ul>
          <p>
            In every demo, ask the same questions: which plan covers multiple locations, whether each location has
            its own phone number, users, price book and tax settings, whether reports split and roll up, and
            whether adding a branch changes the price. If you are still deciding whether you have outgrown a
            small-business tool, see our{' '}
            <Link href="/by-size" className={A}>software by business size</Link> page and{' '}
            <Link href="/for-small-business" className={A}>small business</Link> guide. How we check vendors is on{' '}
            <Link href="/how-we-review" className={A}>how we review</Link>.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            Workiz documents the fullest multi-location setup, with per-location books and cross-location reports,
            and GorillaDesk is the only tool here with published prices for branches. FieldRoutes, PestPac,
            ServiceTitan, Service Autopilot, ServiceTrade, FieldEdge and Zuper name multiple locations but are
            quote only, so get the plan, what each location keeps and the price of adding a branch in writing.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/guides/field-service-reporting-software" className="text-orange-600 hover:text-orange-800">Field service reporting software →</Link>
            <Link href="/guides/field-service-crm-software" className="text-orange-600 hover:text-orange-800">Field service CRM software →</Link>
            <Link href="/guides/field-service-software-contract-terms" className="text-orange-600 hover:text-orange-800">Contract terms →</Link>
            <Link href="/by-size" className="text-orange-600 hover:text-orange-800">Software by business size →</Link>
            <Link href="/guides" className="text-orange-600 hover:text-orange-800">All guides →</Link>
          </div>
          <div className="mt-10 border-t border-slate-200 pt-6 dark:border-slate-800">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Sources</p>
            <ul className="mt-2 space-y-1 text-xs text-slate-500 dark:text-slate-400">
              {sources.map((s) => (
                <li key={s.name}>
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
