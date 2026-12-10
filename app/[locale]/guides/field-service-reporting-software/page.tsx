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
 * /guides/field-service-reporting-software: targets "field service reporting software", "field
 * service reports" and "field service analytics". No GSC data for this topic yet.
 *
 * Scope: which reports and dashboards each vendor documents (revenue, jobs, technicians,
 * receivables, sales), custom reports, exports and the plan that unlocks them. Job profit and cost
 * tracking stay on /guides/job-costing-software-for-contractors; pipelines on
 * /guides/field-service-crm-software; quote conversion on /guides/field-service-quoting-software.
 *
 * Checked: the site's pricing, compare and guide pages (vendor pages checked 2026-11-17 to
 * 2026-11-30) plus six new fetches on 2026-11-30: Kickserv reports help article, Workiz reports
 * feature page, Service Fusion Reports Center help article, Housecall Pro managing reports help
 * article, FieldEdge reporting page and Fergus business reporting help article. Jobber,
 * ServiceTitan and Housecall Pro marketing sites were not refetched; their facts reuse the site's
 * verified pages.
 *
 * Conflicts: Kickserv's reports article (September 2023) uses older plan names (Lite, Standard);
 * its pricing page (2026-11-24) puts over 20 reports on Start and custom reports on Run, and the
 * pricing page is used for plans. Older site pages place ServiceTitan Advanced Reporting in The
 * Works; its 2026-11-24 pricing page lists reporting in Core and advanced business owner analytics
 * in MAX, and the newest is used. Fergus's help article names no plan while its pricing page puts
 * reporting on Professional; both are stated. Housecall Pro's reporting article names no plan, and
 * the page says so.
 *
 * Not used: search snippets (including a Workiz report count, Workiz help center export articles and
 * Service Fusion report names seen only in snippets), a time-limited Workiz promotion, ServiceM8
 * reporting add-ons (snippet only), review sites. Nothing tested hands-on.
 */

const PATH = '/guides/field-service-reporting-software'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Field Service Reporting Software: Reports by Plan (2026)'
const DESCRIPTION =
  'Which revenue, job, technician and receivables reports 12 field service tools document, which plan adds custom reports, and how exports work.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'guides/field-service-reporting-software',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'Field service reporting software', href: PATH },
]

type Tool = {
  name: string
  builtIn: string
  custom: string
  staff: string
  money: string
  exports: string
}

const tools: Tool[] = [
  {
    name: 'Housecall Pro',
    builtIn: 'Up to 40 reports across jobs, estimates, leads, service plans and payments; metrics include revenue, average ticket and conversion',
    custom: 'Build, filter and save custom reports; the help article names no plan limit',
    staff: 'Not a named report type; reporting access is a per-employee permission',
    money: 'Payments report type',
    exports: 'Saved reports shared or scheduled daily, weekly, monthly or once as a PDF; admins export customer and job lists by email',
  },
  {
    name: 'Kickserv',
    builtIn: 'Over 20 reports from Start ($60, 5 users): revenue by service, tag and charge type, jobs completed, marketing sources, sales activity',
    custom: 'Custom reports from Run ($119, 10 users)',
    staff: 'Productivity per employee, expenses by tech, timecards',
    money: 'Account aging, customer balances, payments, sales tax',
    exports: 'Data export in account settings; report file formats not stated',
  },
  {
    name: 'Jobber',
    builtIn: 'Built-in reports from Core ($29, 1 user, billed annually); quotes report with conversion rate; revenue goals on Plus',
    custom: 'Custom Report Builder on Plus only ($399 for 5 users, billed annually); only admins create custom reports',
    staff: 'Not documented on the pages we checked',
    money: 'Not documented on the pages we checked',
    exports: 'Reports export as CSV; client list as CSV or vCard on select plans',
  },
  {
    name: 'ServiceTitan',
    builtIn: 'Reporting in Core; advanced business owner analytics in MAX; prices by quote',
    custom: 'Custom reports depend on your package',
    staff: 'Technician scorecards',
    money: 'Not documented on the pages we checked',
    exports: 'Any report to XLSX or PDF; customer list to Excel',
  },
  {
    name: 'FieldEdge',
    builtIn: 'Dashboards for overview, company performance (revenue), tech and CSR performance and marketing profitability; prices by quote',
    custom: 'Saved reports: none on Select, 10 on Premier, unlimited on Elite',
    staff: 'Compares technicians across trucks; performance and commission tracking on Premier and Elite',
    money: 'Not documented on the pages we checked',
    exports: 'Not documented on the pages we checked',
  },
  {
    name: 'Service Fusion',
    builtIn: 'Reporting on every plan (Starter $220 billed annually, unlimited users); Sales Revenue and Estimates reports',
    custom: 'Reports Center: pick any job or estimate field, save reports and mark favorites',
    staff: 'Not documented in the article we read',
    money: 'Snapshot of invoice data in Reports Center',
    exports: 'Reports export to Excel; a full data export at termination is a paid service',
  },
  {
    name: 'Fergus',
    builtIn: 'Business, staff and financial reporting on Professional (from $40); dashboard shows gross profit, net profit, chargeable hours and material margins',
    custom: 'Not documented',
    staff: 'Staff reporting on Professional',
    money: 'Business Activity Report covers labour, materials, invoicing and payments',
    exports: 'Not documented; the dashboard and overview report need a Xero connection',
  },
  {
    name: 'Workiz',
    builtIn: 'Built-in reports on Standard; prices by quote',
    custom: 'Custom reports on Pro and Ultimate',
    staff: 'Not documented on the pages we read',
    money: 'Not documented on the pages we read',
    exports: 'Not documented on the pages we read',
  },
  {
    name: 'Tradify',
    builtIn: 'Profit, financial and productivity reports (plan not stated); job service reports on Plus ($61 per user)',
    custom: 'Not documented',
    staff: 'Staff activity history on Plus',
    money: 'Financial reports named without detail',
    exports: 'Not documented on the pages we read',
  },
  {
    name: 'Synchroteam',
    builtIn: 'Not itemized on the pages we read',
    custom: 'Customizable reports on Standard ($39 per user billed annually, $49 monthly)',
    staff: 'Not documented',
    money: 'Not documented',
    exports: 'One-click data import and export on all plans',
  },
  {
    name: 'PestPac',
    builtIn: 'Reporting in the core platform of every package; prices by quote',
    custom: 'Decision Intelligence add-on from Pro; Data Factory exports data to your own tools (included on Platinum)',
    staff: 'Not documented',
    money: 'Not documented',
    exports: 'Data Factory moves data into your own reporting tools (included on Platinum, an add-on on Pro and Premium)',
  },
  {
    name: 'Service Autopilot',
    builtIn: 'Not itemized on its pricing page',
    custom: 'Custom reports on Pro ($199 a month plus a sign-up fee)',
    staff: 'Not documented',
    money: 'Not documented',
    exports: 'Not documented on its pricing page',
  },
]

const cols: { key: keyof Omit<Tool, 'name'>; label: string }[] = [
  { key: 'builtIn', label: 'Built-in reports and plan' },
  { key: 'custom', label: 'Custom reports' },
  { key: 'staff', label: 'Technician and staff' },
  { key: 'money', label: 'Receivables and payments' },
  { key: 'exports', label: 'Export and sharing' },
]

const faqs = [
  {
    question: 'What reports should field service software include?',
    answer:
      'At minimum: revenue by period and by service, jobs completed, technician productivity, money owed by customers (an aging report) and how many quotes turn into jobs. Kickserv’s help center lists the first four by name; most other vendors document only some of them, so ask for the exact report list in a demo.',
  },
  {
    question: 'Which field service software has custom reports on the cheapest plan?',
    answer:
      'Synchroteam lists customizable reports on Standard, $39 per user a month billed annually. Kickserv puts custom reports on Run ($119 for 10 users) and Service Autopilot on Pro ($199 plus a sign-up fee). Jobber limits its Custom Report Builder to Plus ($399 for 5 users billed annually), and Workiz to Pro and Ultimate, which are priced by quote. Housecall Pro’s help article describes custom reports without naming a plan.',
  },
  {
    question: 'Can I export field service reports to Excel or PDF?',
    answer:
      'Several vendors document it. ServiceTitan exports any report to XLSX or PDF, Service Fusion’s Reports Center exports to Excel, Jobber reports export as CSV, and Housecall Pro sends saved reports as a PDF on a daily, weekly, monthly or one-time schedule. We did not find report export formats documented for FieldEdge, Workiz, Kickserv or Fergus.',
  },
  {
    question: 'Which tools show accounts receivable or an aging report?',
    answer:
      'Kickserv lists Account Aging, Customer Balances and Payments reports. Housecall Pro has a Payments report type, Fergus’s Business Activity Report covers invoicing and payments, and Service Fusion’s Reports Center includes invoice data. We did not find an aging report documented for the other tools in the table.',
  },
  {
    question: 'Which tools report on technician performance?',
    answer:
      'ServiceTitan documents technician scorecards. FieldEdge has a Tech and CSR Performance dashboard and puts performance and commission tracking on Premier and Elite. Kickserv lists productivity per employee, expenses by tech and timecards, and Fergus lists staff reporting on Professional.',
  },
  {
    question: 'Do I still need accounting software for profit reports?',
    answer:
      'Often, yes. Fergus says its Business Performance Dashboard and Business Overview Report need an active Xero connection. Field service reports show jobs, revenue and payments well, but your accounting system remains the place for the full profit and loss. For profit on each job, see our job costing guide.',
  },
]

const sources = [
  { name: 'Housecall Pro help: managing reports (up to 40 reports, custom, share and schedule)', url: 'https://help.housecallpro.com/en/articles/7336458-managing-reports', checked: '2026-11-30' },
  { name: 'Housecall Pro help: conversion rate reporting', url: 'https://help.housecallpro.com/en/articles/6499730-conversion-rate-reporting', checked: '2026-11-20' },
  { name: 'Housecall Pro help: service plan reporting', url: 'https://help.housecallpro.com/en/articles/7068257-service-plan-reporting', checked: '2026-11-20' },
  { name: 'Housecall Pro help: import and export jobs and customers', url: 'https://help.housecallpro.com/en/articles/6797101-how-to-import-export-jobs-and-customers', checked: '2026-11-21' },
  { name: 'Housecall Pro pricing (plans, users)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'Kickserv help: reports (default report list)', url: 'https://help.kickserv.com/article/40-reports', checked: '2026-11-30' },
  { name: 'Kickserv pricing (reports on Start, custom reports on Run)', url: 'https://www.kickserv.com/pricing', checked: '2026-11-24' },
  { name: 'Kickserv help: settings (data export)', url: 'https://help.kickserv.com/article/38-settings', checked: '2026-11-24' },
  { name: 'Jobber pricing (built-in reports on Core; custom report builder and revenue goals on Plus; Sales Pipeline add-on)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
  { name: 'Jobber help: Custom Report Builder (Plus plan)', url: 'https://help.getjobber.com/en/articles/create-a-custom-report-with-jobber-ai/', checked: '2026-11-19' },
  { name: 'Jobber help: quotes report (conversion rate)', url: 'https://help.getjobber.com/en/articles/quotes-report/', checked: '2026-11-20' },
  { name: 'Jobber help: export client information (CSV, vCard, report export)', url: 'https://help.getjobber.com/en/articles/export-client-information/', checked: '2026-11-21' },
  { name: 'ServiceTitan pricing (Core, Demand AI, Field AI, MAX)', url: 'https://www.servicetitan.com/pricing', checked: '2026-11-24' },
  { name: 'ServiceTitan help: reports and dashboards (custom reports by package)', url: 'https://help.servicetitan.com/docs/measure-performance-and-make-decisions', checked: '2026-11-17' },
  { name: 'ServiceTitan help: run, filter and export reports', url: 'https://help.servicetitan.com/commercial/docs/run-filter-and-export-reports', checked: '2026-11-21' },
  { name: 'ServiceTitan help: export customers to Excel', url: 'https://help.servicetitan.com/v1/docs/what-is-the-process-for-exporting-a-list-of-customers-to-exc', checked: '2026-11-21' },
  { name: 'FieldEdge reporting dashboards', url: 'https://fieldedge.com/field-service-software/reporting', checked: '2026-11-30' },
  { name: 'FieldEdge pricing (saved reports and performance tracking by plan)', url: 'https://fieldedge.com/pricing/', checked: '2026-11-24' },
  { name: 'Service Fusion help: Reports Center', url: 'https://servicefusion.zendesk.com/hc/en-us/articles/360055956492-Reports-Center', checked: '2026-11-30' },
  { name: 'Service Fusion pricing (reporting on all plans)', url: 'https://www.servicefusion.com/pricing', checked: '2026-11-24' },
  { name: 'Service Fusion Subscription Agreement (paid data export)', url: 'https://www.servicefusion.com/subscription-agreement', checked: '2026-11-26' },
  { name: 'Fergus help: business reporting', url: 'https://help.fergus.com/en/articles/10120857-business-reporting', checked: '2026-11-30' },
  { name: 'Fergus US pricing (reporting on Professional)', url: 'https://fergus.com/us/pricing/', checked: '2026-12-07' },
  { name: 'Workiz reports feature page', url: 'https://www.workiz.com/features/reports/', checked: '2026-11-30' },
  { name: 'Workiz pricing plans (reports by plan)', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-11-24' },
  { name: 'Tradify pricing (Plus: staff activity history, job service reports)', url: 'https://www.tradifyhq.com/pricing', checked: '2026-11-25' },
  { name: 'Tradify job costing software (profit, financial and productivity reports)', url: 'https://www.tradifyhq.com/features/job-costing-software', checked: '2026-11-26' },
  { name: 'Tradify job tracking software (job dashboards and reporting)', url: 'https://www.tradifyhq.com/features/job-tracking-software', checked: '2026-11-30' },
  { name: 'Synchroteam pricing (Standard and Premium, data import and export)', url: 'https://www.synchroteam.com/pricing.php', checked: '2026-11-28' },
  { name: 'Synchroteam feature list (customisable reports)', url: 'https://www.synchroteam.com/product-tour-feature-list.php', checked: '2026-11-30' },
  { name: 'PestPac pricing (reporting by package)', url: 'https://www.pestpac.com/pricing', checked: '2026-11-29' },
  { name: 'Service Autopilot pricing (custom reports on Pro)', url: 'https://www.serviceautopilot.com/pricing/', checked: '2026-11-29' },
  { name: 'QuoteIQ pricing (advanced analytics on Beginner)', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
  { name: 'GorillaDesk pricing (material tracking and reporting on Basic)', url: 'https://gorilladesk.com/pricing/', checked: '2026-11-25' },
  { name: 'Commusoft analytics (Analytics+)', url: 'https://www.commusoft.com/en-us/features/analytics/', checked: '2026-11-24' },
  { name: 'Commusoft field sales CRM (win/loss sales reports)', url: 'https://www.commusoft.com/en-us/features/field-sales-crm/', checked: '2026-11-20' },
  { name: 'FieldRoutes pricing (trend and real-time data reporting)', url: 'https://www.fieldroutes.com/company/pricing', checked: '2026-11-28' },
  { name: 'ServiceTrade pricing (business insights by suite)', url: 'https://servicetrade.com/pricing/', checked: '2026-11-25' },
  { name: 'Markate pricing (reporting and payroll reports included)', url: 'https://www.markate.com/pricing', checked: '2026-11-29' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function FieldServiceReportingSoftwarePage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="guides/field-service-reporting-software"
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
            Field service reporting software: <span className="text-orange-400">which reports each plan really includes</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Twelve field service tools checked against their own help centers and pricing pages in November
            2026: which revenue, job, technician and receivables reports they document, where custom reports
            start, and how you get the numbers out.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            Most tools here list some reporting on every plan, but custom reports usually sit on a higher one.{' '}
            <strong>Kickserv</strong> lists the longest set of named reports we found, including account aging, from
            Start ($60 for 5 users), with custom reports on Run. <strong>Housecall Pro</strong> lists up to 40
            reports and scheduled PDF reports. <strong>Jobber</strong> keeps its Custom Report Builder for
            Plus, <strong>Workiz</strong> for Pro and Ultimate, and <strong>FieldEdge</strong> limits saved
            reports by plan. <strong>ServiceTitan</strong> documents technician scorecards and XLSX or PDF
            exports, with custom reports depending on the package. <strong>Synchroteam</strong> lists
            customizable reports on its Standard plan.
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="how-we-checked">What we looked for</h2>
          <ul>
            <li><strong>Built-in reports</strong>: ready-made reports or dashboards, and the plan that includes them.</li>
            <li><strong>Custom reports</strong>: building your own report from chosen fields, filters and columns, and saving it.</li>
            <li><strong>Technician and staff</strong>: productivity, scorecards, hours and commissions by person.</li>
            <li><strong>Receivables and payments</strong>: who owes you money and what has been paid.</li>
            <li><strong>Export and sharing</strong>: getting a report out as a file, or sending it on a schedule.</li>
          </ul>
          <p>
            This guide is about reporting across the business. Profit on each job, labor and material costs
            are covered in our{' '}
            <Link href="/guides/job-costing-software-for-contractors" className={A}>job costing software</Link>{' '}
            guide, and lead pipelines in the{' '}
            <Link href="/guides/field-service-crm-software" className={A}>field service CRM</Link> guide.
            Our method is on <Link href="/how-we-review" className={A}>how we review</Link>.
          </p>
        </div>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Reporting compared by vendor and plan</h2>
          <p className={SUB}>
            Documented features and published prices only, not a hands-on test. Prices are per month as each
            vendor prints them. &ldquo;Not documented&rdquo; means we did not find it on the vendor&rsquo;s
            pages we read, not that the feature is missing. Sources and check dates are at the end of this
            page.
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
                    <th scope="row" className="p-3 font-semibold text-slate-900 dark:text-white">{t.name}</th>
                    {cols.map((c) => <td key={c.key} className="p-3">{t[c.key]}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3.5 lg:hidden">
            {tools.map((t) => (
              <article key={t.name} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="text-[17px] font-bold text-slate-900 dark:text-white">{t.name}</h3>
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
        </section>

        <div className="prose-body mt-12">
          <h2 id="detailed">Tools with the most documented reporting</h2>

          <h3>Housecall Pro</h3>
          <p>
            Housecall Pro&rsquo;s help center, updated July 2026, describes up to 40 out-of-the-box reports
            grouped by jobs, estimates, leads, service plans and payments, with revenue, average ticket size and
            conversion among the metrics. You can build a custom report by choosing the type, date range,
            columns and graph, filter it and save it. Saved reports can be shared or scheduled daily, weekly,
            monthly or once, and arrive as a PDF. Employees need the Access Reporting permission to see the
            Reporting tab. The article names no plan restriction, so confirm what your plan includes; plans
            start at $59 a month billed annually for one user. Its conversion rate divides approved estimates
            by all estimates, including open ones. See{' '}
            <Link href="/pricing/housecall-pro" className={A}>Housecall Pro pricing</Link>.
          </p>

          <h3>Kickserv</h3>
          <p>
            Kickserv&rsquo;s reports article lists 25 default reports in three groups. Sales and marketing:
            marketing sources, customers, revenue by service, by tag and by charge type, and sales activity.
            Work: delivery rate, agenda, jobs completed, expenses by tech and by vendor, and productivity per
            employee. Finance: account aging, customer balances, payments, sales tax by city and by tax code,
            and timecards. That article dates from September 2023 and uses older plan names; the current
            pricing page lists over 20 reports on Start ($60 for 5 users) and custom reports on Run ($119 for 10
            users). See <Link href="/pricing/kickserv" className={A}>Kickserv pricing</Link>.
          </p>

          <h3>Jobber</h3>
          <p>
            Jobber includes built-in reports from Core ($29 a month billed annually for one user). Its quotes
            report compares quotes sent in a calendar month with quotes converted that month. The Custom Report
            Builder and revenue goals are on Plus only ($399 a month for 5 users billed annually), and only admins
            can create custom reports. Reports export as CSV. Sales Pipeline is a $49 a month add-on below Plus.
            See <Link href="/pricing/jobber" className={A}>Jobber pricing</Link>.
          </p>

          <h3>ServiceTitan</h3>
          <p>
            ServiceTitan&rsquo;s pricing page lists reporting in its Core package and advanced business owner
            analytics in MAX. Its help center describes dashboards, technician scorecards and custom reports, but
            says &ldquo;the ability to create custom reports depends on the ServiceTitan package your company is
            subscribed to.&rdquo; Any report can be exported to XLSX or PDF. Prices are by quote, and its annual
            report says contracts are generally based on the number of users. See{' '}
            <Link href="/pricing/servicetitan" className={A}>ServiceTitan pricing</Link> and{' '}
            <Link href="/compare/housecall-pro-vs-servicetitan" className={A}>Housecall Pro vs ServiceTitan</Link>.
          </p>

          <h3>FieldEdge</h3>
          <p>
            FieldEdge&rsquo;s reporting page shows four dashboard views: an overview with upcoming and expiring
            service agreements, company performance with total revenue, tech and CSR performance that compares
            technicians across trucks, and marketing profitability for return on marketing spend. Its pricing
            page sets saved reports at none on Select, 10 on Premier and unlimited on Elite, and puts
            performance, commission and prospect tracking on Premier and Elite. All plans are priced by quote.
            See <Link href="/pricing/fieldedge" className={A}>FieldEdge pricing</Link>.
          </p>

          <h3>Service Fusion</h3>
          <p>
            Service Fusion lists reporting on every plan, from Starter at $220 a month billed annually with
            unlimited users. Its Reports Center lets you build job and estimate reports from any related field,
            save them, mark favorites and change columns later, with a Sales Revenue Report, an Estimates Report
            and a snapshot of invoice data. Reports export to Excel. Separately, its Subscription Agreement treats
            a full data export at the end of your contract as a paid professional service. See{' '}
            <Link href="/pricing/service-fusion" className={A}>Service Fusion pricing</Link>.
          </p>

          <h3>Fergus</h3>
          <p>
            Fergus lists business, staff and financial reporting on Professional, from $40 a month; it publishes
            no per-user amount. Its help center describes a Business Performance Dashboard with gross profit, net
            profit, chargeable hours and material margins, a Business Overview Report and a Business Activity
            Report covering labour, materials, invoicing and payments. The dashboard and the overview report need
            an active Xero connection. That help article names no plan, so confirm which reports Essentials
            includes. See <Link href="/pricing/fergus" className={A}>Fergus pricing</Link>.
          </p>

          <h2 id="plan-only">Tools that document reporting mainly by plan</h2>
          <p>
            <strong>Workiz</strong> lists built-in reports on Standard and custom reports on Pro and Ultimate,
            all priced by quote, and its feature page mentions dashboards and custom reports without naming
            reports. <strong>Tradify</strong> names profit, financial and productivity reports on its job costing
            page and lists job service reports and staff activity history on Plus ($61 per user a month).{' '}
            <strong>Synchroteam</strong> lists customizable reports on Standard ($39 per user a month billed
            annually) and one-click data export on all plans. <strong>PestPac</strong> puts reporting in
            the core platform of every package, sells Decision Intelligence as an add-on from Pro, and includes
            Data Factory, which moves PestPac data into your own reporting tools, on Platinum. <strong>Service Autopilot</strong> lists custom reports on
            Pro ($199 a month plus a sign-up fee). See{' '}
            <Link href="/pricing/workiz" className={A}>Workiz</Link>,{' '}
            <Link href="/pricing/tradify" className={A}>Tradify</Link>,{' '}
            <Link href="/pricing/synchroteam" className={A}>Synchroteam</Link>,{' '}
            <Link href="/pricing/pestpac" className={A}>PestPac</Link> and{' '}
            <Link href="/pricing/service-autopilot" className={A}>Service Autopilot</Link> pricing.
          </p>

          <h2 id="sales">Sales and pipeline reports</h2>
          <p>
            Several tools report on the sales side. Housecall Pro has leads and estimates report types, Jobber a
            quotes report with conversion rate, Kickserv marketing source and sales activity reports, Service
            Fusion an Estimates Report, and FieldEdge a marketing profitability dashboard. Commusoft&rsquo;s
            field sales CRM page mentions win/loss sales reports. Vendors calculate conversion differently, so
            compare like with like; our{' '}
            <Link href="/guides/field-service-quoting-software" className={A}>field service quoting software</Link>{' '}
            guide covers follow-ups, and the{' '}
            <Link href="/guides/field-service-crm-software" className={A}>field service CRM</Link> guide covers
            pipelines by plan.
          </p>

          <h2 id="others">Other tools</h2>
          <p>
            <strong>QuoteIQ</strong> lists advanced analytics from Beginner ($99.99 a month, 2 users).{' '}
            <strong>GorillaDesk</strong> lists material tracking and reporting on Basic ($49 a month for the
            first route). <strong>Commusoft</strong> shows Analytics+, an add-on with unlimited dashboards, as
            coming soon. <strong>FieldRoutes</strong> lists commercial trend reporting and real-time data
            reporting on both its plans, priced by quote. <strong>ServiceTrade</strong> adds business insights on
            Premium and AI business insights on Enterprise, priced by quote. <strong>Markate</strong> includes
            reporting and payroll reports in its base price ($45.95 a month billed yearly, plus $5 per employee).
          </p>

          <h2 id="choose">How to choose</h2>
          <ul>
            <li><strong>Named finance reports on a low plan</strong>: Kickserv lists account aging, customer balances and payments from Start.</li>
            <li><strong>Reports emailed on a schedule</strong>: Housecall Pro documents scheduled PDF reports.</li>
            <li><strong>Custom reports without a top plan</strong>: Synchroteam Standard, Kickserv Run or Service Autopilot Pro.</li>
            <li><strong>Technician scorecards and dashboards for larger teams</strong>: ServiceTitan or FieldEdge, both by quote.</li>
            <li><strong>Profit figures from your books</strong>: Fergus on Professional with Xero connected.</li>
          </ul>
          <p>
            Before you sign, ask for the report list on your plan, whether custom reports are included, and the
            file formats for exports. If you plan to switch later, check how you get your data out; see{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms</Link>.
            For hours by technician, see{' '}
            <Link href="/guides/contractor-time-tracking-software" className={A}>contractor time tracking software</Link>.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            Most tools here include some built-in reports, but custom reports and saved reports are often a
            plan upgrade. Ask each vendor for the named report list on your plan, check that it covers revenue,
            technicians and money owed, and confirm the export format before you commit.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/guides/job-costing-software-for-contractors" className="text-orange-600 hover:text-orange-800">Job costing software →</Link>
            <Link href="/guides/field-service-crm-software" className="text-orange-600 hover:text-orange-800">Field service CRM software →</Link>
            <Link href="/pricing" className="text-orange-600 hover:text-orange-800">FSM software pricing →</Link>
            <Link href="/guides" className="text-orange-600 hover:text-orange-800">All guides →</Link>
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
