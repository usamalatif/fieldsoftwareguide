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
 * /guides/work-order-management-software: targets "work order management software", "field service
 * work order software" and "work order app for contractors". No GSC data for this topic yet.
 *
 * Scope: the life of a work order (request or quote in, assign, checklists and forms, photos and
 * signatures, status, recurring work, hand-off to the invoice) and which plan includes each piece.
 * Scheduling boards, quote options and payment fees stay on the scheduling, quoting and invoicing
 * guides, which this page links to.
 *
 * Checked: plan grids from the site's verified pricing pages (2026-11-19 to 2026-11-29). New fetches
 * on 2026-11-30: ServiceM8 job status article, GorillaDesk completing a job article, Fergus job card
 * article, Housecall Pro automatic job creation article, Synchroteam feature list, Tradify job
 * tracking page.
 *
 * Conflicts: Fergus's help article shows a Files and Photos area on the job card without naming a
 * plan, while its US pricing page lists files and photos on Professional; the page uses the pricing
 * page placement and says so. GorillaDesk's completing-a-job article names only Pro (for devices);
 * work order and e-signature plan placement follows the pricing page.
 *
 * Not used: search snippets (for example claims that ServiceM8 statuses are fixed or that Tradify
 * converts accepted quotes automatically, which the pages we read did not say), review sites,
 * third-party prices, vendor "most popular" labels, promotions. Nothing tested hands-on.
 */

const PATH = '/guides/work-order-management-software'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Work Order Management Software: Which Plan Includes What (2026)'
const DESCRIPTION =
  'Which plan of Jobber, Housecall Pro, ServiceM8, Fergus and six more turns quotes into jobs and adds checklists, photos, signatures and recurring work.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'guides/work-order-management-software',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'Work order management software', href: PATH },
]

type Tool = {
  name: string
  href: string
  price: string
  intake: string
  forms: string
  proof: string
  after: string
}

const tools: Tool[] = [
  {
    name: 'ServiceM8',
    href: '/pricing/servicem8',
    price: 'Free $0 (1 user, 30 jobs a month); Starter $29 (50 jobs); Growing $79 (150 jobs); unlimited users on paid plans',
    intake: 'Online booking on every plan; a job sits in Quote until the client gives the go ahead, then becomes a Work Order',
    forms: 'Forms and certificates from Growing ($79)',
    proof: 'Notes and photos saved on jobs, even offline, on every plan; on-site and remote signatures on quotes on every plan',
    after: 'Recurring jobs on Free; Completed means “ready to be invoiced”; progress invoices and auto-pay for recurring jobs from Starter',
  },
  {
    name: 'Jobber',
    href: '/pricing/jobber',
    price: 'Core $29 (1 user), Connect $99 (1 user), Grow $149 (1 user), Plus $399 (5 users), billed annually',
    intake: 'Online booking and request forms on Core; clients approve quotes in the client hub with a drawn or typed signature',
    forms: 'Checklists and custom fields from Connect',
    proof: 'Notes with photos or videos in the app; photo and video library on Plus; quote signatures on every plan',
    after: 'Recurring jobs with repeating visits (plan not stated); invoices on Core; automated invoice follow-ups from Connect',
  },
  {
    name: 'Housecall Pro',
    href: '/pricing/housecall-pro',
    price: 'Basic $59 (1 user), Essentials $149 (up to 5), MAX $299 (up to 8), billed annually',
    intake: 'Online booking from Basic; jobs created automatically from approved estimates on all plans (off by default)',
    forms: 'Checklist automations from Essentials',
    proof: 'Photo reports and annotations from Essentials; e-signature on estimates on every plan',
    after: 'Recurring jobs (plan not stated); Recurring Service Plans on MAX; invoicing on Basic',
  },
  {
    name: 'Fergus',
    href: '/pricing/fergus',
    price: 'Essentials from $31, Professional from $44 a month (US pricing page)',
    intake: 'Enquiries convert into jobs; a quoted job’s job card stays inactive until the quote is accepted',
    forms: 'Checklists and forms on Professional; certificates add-on $30 (1 to 9 staff) or $80 (10+)',
    proof: 'Files and photos listed on Professional; signatures not documented on the pages we read',
    after: 'Recurring jobs on Essentials; invoices created from the job card',
  },
  {
    name: 'Synchroteam',
    href: '/pricing/synchroteam',
    price: 'Standard $39, Premium $64 per user a month billed annually ($49 and $79 monthly); first admin free',
    intake: 'Converting estimates to jobs, an online booking form and a customer portal, all on Standard',
    forms: 'Customizable job templates with shared and repeatable blocks, customizable reports (Standard)',
    proof: 'Photos with annotation, signature capture and barcode scanning (Standard)',
    after: 'Automated recurring jobs and contracts; quotes, invoices and credit notes (Standard)',
  },
  {
    name: 'GorillaDesk',
    href: '/pricing/gorilladesk',
    price: 'Basic $49, Pro $99, Growth $149 a month for the first route; office users free',
    intake: 'Unlimited estimates and work orders on Basic; online booking and Customer Portal from Pro',
    forms: 'Custom fields on Growth; checklists not documented on the pages we read',
    proof: 'E-signatures from Pro; work orders printed or emailed to the customer without a bill',
    after: 'Marking a job Complete unlocks the next recurring job; unlimited invoices on Basic; service plans on Growth',
  },
  {
    name: 'Tradify',
    href: '/pricing/tradify',
    price: 'Lite $47, Pro $51, Plus $61 per user a month (no currency code printed)',
    intake: 'Turns inquiries into quotes, jobs and invoices; inquiry form and email inbox on Pro',
    forms: 'Job tasks and job service reports on Plus',
    proof: 'Photos, videos and notes on jobs (plan not named); signatures not documented on the pages we read',
    after: 'Recurring jobs on Pro; bulk invoicing on Plus',
  },
  {
    name: 'Service Fusion',
    href: '/pricing/service-fusion',
    price: 'Starter $220, Plus $339, Pro $552 a month billed annually; unlimited users',
    intake: 'Estimates and jobs from Starter; customer web portal on Pro (add-on below)',
    forms: 'Custom documents on Pro (add-on below); tasks and checklists editable offline',
    proof: 'Job photo uploads from Plus (add-on on Starter); eSign on Pro (add-on below)',
    after: 'Repeating jobs (plan not stated); recurring invoicing on Pro (add-on below)',
  },
  {
    name: 'Markate',
    href: '/pricing/markate',
    price: '$45.95 a month billed yearly or $49.95 monthly, plus $5 per employee a month',
    intake: 'Leads pipeline and estimates included; online booking is a $10 a month add-on',
    forms: 'Job checklists included',
    proof: 'Photos and e-signatures included; CompanyCam $10 a month add-on',
    after: 'Recurring work orders and recurring invoices included',
  },
  {
    name: 'QuoteIQ',
    href: '/pricing/quoteiq',
    price: 'Essentials $29.99 (1 user), Beginner $99.99 (2), Pro $199.99 (4) a month',
    intake: 'Estimates and scheduling on Essentials; website contact form and client portal on Pro',
    forms: 'Inspection forms from Beginner',
    proof: 'QuoteIQ Cam photos from Beginner; e-signatures (QuoteIQ Sign) from Pro',
    after: 'Invoices on Essentials; mass invoicing from Beginner; recurring jobs not documented on the pages we read',
  },
]

const cols: { key: keyof Omit<Tool, 'name' | 'href'>; label: string }[] = [
  { key: 'price', label: 'Published prices' },
  { key: 'intake', label: 'Request or quote to work order' },
  { key: 'forms', label: 'Checklists and forms' },
  { key: 'proof', label: 'Photos and signatures' },
  { key: 'after', label: 'Recurring work and invoicing' },
]

const faqs = [
  {
    question: 'What is work order management software?',
    answer:
      'It tracks a job from the first request to the invoice: it turns a request or approved quote into a job, assigns it to a technician, gives the technician checklists or forms to fill in, records photos and the customer’s signature, shows the job’s status, repeats recurring work and hands the finished job to invoicing. In most field service tools a work order is simply called a job.',
  },
  {
    question: 'Which tools create a work order automatically when a quote is approved?',
    answer:
      'Housecall Pro creates a job as soon as a customer approves an estimate in its Customer Portal, on all plans, once you turn the setting on (it is off by default). Synchroteam lists converting estimates to jobs on its Standard plan. In Fergus a quoted job’s job card becomes active when the quote is accepted, and ServiceM8 moves a job from Quote to Work Order once the client gives the go ahead.',
  },
  {
    question: 'Which plan do I need for checklists and forms?',
    answer:
      'It varies: Jobber lists checklists from Connect ($99 a month billed annually), Housecall Pro checklist automations from Essentials ($149), ServiceM8 forms from Growing ($79), Fergus checklists and forms on Professional, QuoteIQ inspection forms from Beginner ($99.99) and Tradify job tasks and service reports on Plus ($61 per user). Synchroteam and Markate include them in their base plan.',
  },
  {
    question: 'Can customers sign on the technician’s phone?',
    answer:
      'Synchroteam lists signature capture on Standard, and Markate includes e-signatures. GorillaDesk adds e-signatures on Pro, QuoteIQ on Pro and Service Fusion on Pro (an add-on on lower plans). Jobber, Housecall Pro and ServiceM8 document customer signatures on quotes and estimates on every plan. We did not find signatures documented for Fergus or Tradify.',
  },
  {
    question: 'What job statuses do field service tools use?',
    answer:
      'ServiceM8 uses four: Quote, Work Order, Completed (ready to be invoiced) and Unsuccessful. GorillaDesk adds custom job statuses on Growth, and marking a job Complete unlocks the next recurring job. Tradify advertises customizable job statuses, and Housecall Pro color-codes job statuses on its dispatch board on every plan.',
  },
  {
    question: 'Is there free work order management software?',
    answer:
      'ServiceM8’s Free plan covers one user and 30 jobs a month, with quotes, invoicing, online booking and recurring jobs. Forms need its Growing plan at $79 a month. None of the other nine tools here lists a free plan in the plan grids we checked.',
  },
]

const sources = [
  { name: 'ServiceM8 help: what does job status mean', url: 'https://support.servicem8.com/hc/en-us/articles/115005715963-What-does-Job-Status-mean', checked: '2026-11-30' },
  { name: 'ServiceM8 pricing (plans, job limits, recurring jobs, forms on Growing, quote signatures)', url: 'https://www.servicem8.com/us/pricing', checked: '2026-11-24' },
  { name: 'ServiceM8 help: working offline (notes and photos on synced jobs)', url: 'https://support.servicem8.com/questions/mobile/does-servicem8-work-offline-without-mobile-coverage-or-internet', checked: '2026-11-24' },
  { name: 'Jobber pricing (request forms, checklists, custom fields, photo library by plan)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
  { name: 'Jobber help: quote basics (client hub signature)', url: 'https://help.getjobber.com/en/articles/quote-basics/', checked: '2026-11-20' },
  { name: 'Jobber help: create a recurring job', url: 'https://help.getjobber.com/hc/en-us/articles/115009542848-Create-a-Recurring-Job', checked: '2026-11-19' },
  { name: 'Jobber help: use the Jobber app offline (notes with photos, checklists)', url: 'https://help.getjobber.com/en/articles/use-the-jobber-app-offline/', checked: '2026-11-19' },
  { name: 'Housecall Pro help: automate job creation from approved estimates (updated July 13, 2026)', url: 'https://help.housecallpro.com/en/articles/12119814-automate-job-creation-from-approved-estimates', checked: '2026-11-30' },
  { name: 'Housecall Pro pricing (checklist automations, photo reports, Recurring Service Plans by plan)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'Housecall Pro dispatching software (color-coded job statuses)', url: 'https://www.housecallpro.com/features/dispatching-software/', checked: '2026-11-19' },
  { name: 'Housecall Pro help: e-signatures on estimates', url: 'https://help.housecallpro.com/en/articles/10040275-e-signatures-on-estimates', checked: '2026-11-20' },
  { name: 'Housecall Pro help: create a recurring job', url: 'https://help.housecallpro.com/en/articles/2789168-create-a-recurring-job', checked: '2026-11-23' },
  { name: 'Fergus US pricing (plans, checklists, forms, files and photos, certificates)', url: 'https://fergus.com/us/pricing/', checked: '2026-11-25' },
  { name: 'Fergus help: how to create a job and maintain its job card (November 3, 2025)', url: 'https://help.fergus.com/en/articles/1895381-how-to-create-a-job-and-maintain-its-job-card', checked: '2026-11-30' },
  { name: 'Synchroteam pricing (Standard and Premium)', url: 'https://www.synchroteam.com/pricing.php', checked: '2026-11-28' },
  { name: 'Synchroteam feature list (only Route Optimization marked Premium)', url: 'https://www.synchroteam.com/product-tour-feature-list.php', checked: '2026-11-30' },
  { name: 'GorillaDesk pricing (work orders, e-signatures, custom job statuses by plan)', url: 'https://gorilladesk.com/pricing/', checked: '2026-11-25' },
  { name: 'GorillaDesk help: completing a job on desktop and mobile (May 22, 2025)', url: 'https://intercom.help/gorilladesk/en/articles/5624512-completing-a-job-on-desktop-and-mobile', checked: '2026-11-30' },
  { name: 'Tradify pricing (plans and features by plan)', url: 'https://www.tradifyhq.com/pricing', checked: '2026-11-25' },
  { name: 'Tradify job tracking software', url: 'https://www.tradifyhq.com/features/job-tracking-software', checked: '2026-11-30' },
  { name: 'Service Fusion pricing (plans, included features and add-ons)', url: 'https://www.servicefusion.com/pricing', checked: '2026-11-24' },
  { name: 'Service Fusion scheduling software (repeating jobs)', url: 'https://www.servicefusion.com/field-service-scheduling-software', checked: '2026-11-24' },
  { name: 'Service Fusion blog: introducing offline mode (June 22, 2026)', url: 'https://www.servicefusion.com/blog/introducing-offline-mode', checked: '2026-11-24' },
  { name: 'Markate pricing (plans, included features, add-ons)', url: 'https://www.markate.com/pricing', checked: '2026-11-29' },
  { name: 'QuoteIQ pricing (plans and features by plan)', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
  { name: 'QuoteIQ help: pricing plans 2026', url: 'https://intercom.help/quoteiq/en/articles/16152075-quoteiq-pricing-plans-2026', checked: '2026-11-28' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function WorkOrderManagementSoftwarePage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="guides/work-order-management-software"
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
            Work order management software: <span className="text-orange-400">which plan covers each step</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Ten field service tools checked against their own pricing pages and help centers in November 2026:
            how a request or quote becomes a job, where checklists, photos and signatures start, and how the
            finished job reaches the invoice.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="November 2026">
          <p>
            Every tool here creates and tracks jobs on its entry plan, but the field paperwork is often a plan up.
            <strong> Synchroteam</strong> ($39 per user a month billed annually) and <strong>Markate</strong>{' '}
            ($45.95 a month billed yearly, plus $5 per employee) include checklists or job templates, photos and
            signatures in their base price. Elsewhere, checklists start on <strong>Jobber</strong> Connect ($99),{' '}
            <strong>Housecall Pro</strong> Essentials ($149), <strong>ServiceM8</strong> Growing ($79) and{' '}
            <strong>Fergus</strong> Professional (from $44). Housecall Pro can create a job automatically when a
            customer approves an estimate, on all plans.
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="what-it-covers">What work order management covers</h2>
          <p>
            Most field service tools call a work order a job. Managing it means six steps, and each tool gates them
            differently:
          </p>
          <ul>
            <li><strong>Intake</strong>: a booking, request form or approved quote becomes a job without retyping.</li>
            <li><strong>Assignment</strong>: the job goes to a technician and onto the schedule.</li>
            <li><strong>Checklists and forms</strong>: the steps and readings the technician must record.</li>
            <li><strong>Photos and signatures</strong>: proof of the work and the customer&rsquo;s sign-off.</li>
            <li><strong>Status</strong>: where each job stands, from quoted to completed.</li>
            <li><strong>Recurring work and invoicing</strong>: repeat visits, and the finished job handed to billing.</li>
          </ul>
          <p>
            This guide covers what happens on the job itself. Dispatch boards and booking are compared in our{' '}
            <Link href="/guides/field-service-scheduling-software" className={A}>field service scheduling software</Link>{' '}
            guide, quote options and deposits in{' '}
            <Link href="/guides/field-service-quoting-software" className={A}>field service quoting software</Link>, and
            payment fees and reminders in{' '}
            <Link href="/guides/field-service-invoicing-software" className={A}>field service invoicing software</Link>.
          </p>
        </div>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Work order features by plan</h2>
          <p className={SUB}>
            Documented features and published prices only, not a hands-on test or a score. Prices are per month as
            each vendor prints them. Sources and check dates are at the end of this page.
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
        </section>

        <div className="prose-body mt-12">
          <h2 id="intake">From request or quote to work order</h2>
          <p>
            <strong>Housecall Pro</strong> documents the most automatic hand-off. Its help center says that, once you
            turn the setting on, a new job is created as soon as a customer approves an estimate in the Customer
            Portal, and a &ldquo;Copy to job&rdquo; box appears when you approve one in the app. It is included on
            all plans and is off by default. <strong>Synchroteam</strong> lists converting estimates to jobs, an online
            booking form and a customer portal on Standard, since only route optimization is held back for Premium.
          </p>
          <p>
            <strong>ServiceM8</strong> keeps quote and job as one record: a job sits in the Quote status until the
            client gives the go ahead, then becomes a Work Order. <strong>Fergus</strong> converts connected enquiries
            into jobs, and for quoted work the job card stays inactive until the quote is accepted; a Charge-Up job
            can be invoiced without a quote at all. <strong>Tradify</strong> says it turns inquiries into quotes, jobs
            and invoices, with its inquiry form on Pro. <strong>Jobber</strong> includes request forms and online
            booking on Core, and clients approve quotes in the client hub with a drawn or typed signature.
          </p>
          <p>
            Assigning the job is part of every tool here. How the dispatch board, crew scheduling and technician
            suggestions differ by plan is in the{' '}
            <Link href="/guides/field-service-scheduling-software" className={A}>scheduling guide</Link>, and stop
            order in{' '}
            <Link href="/guides/route-optimization-software" className={A}>route optimization software</Link>.
          </p>

          <h2 id="forms">Checklists, forms, photos and signatures</h2>
          <p>
            This is where plans split most. <strong>Jobber</strong> adds checklists and custom fields on Connect ($99 a
            month billed annually for one user) and a photo and video library on Plus; its app saves notes with
            photos or videos and fills checklists even offline. <strong>Housecall Pro</strong> adds checklist
            automations and photo reports with annotations on Essentials ($149 for up to five users).{' '}
            <strong>ServiceM8</strong> adds forms and certificates on Growing ($79 for 150 jobs), while signatures on
            quotes are on every plan. <strong>Fergus</strong> lists checklists, forms, and files and photos on
            Professional; its help article shows a Files and Photos area on the job card without naming a plan, so
            confirm which plan you need.
          </p>
          <p>
            <strong>QuoteIQ</strong> adds QuoteIQ Cam photos and inspection forms on Beginner ($99.99 for two users)
            and e-signatures on Pro ($199.99 for four). <strong>Tradify</strong> adds job tasks and job service
            reports on Plus ($61 per user) and says photos, videos and notes can be added to jobs.{' '}
            <strong>Service Fusion</strong> adds job photo uploads on Plus and custom documents and eSign on Pro, each
            sold as an add-on on lower plans at prices it does not publish. <strong>GorillaDesk</strong> adds
            e-signatures on Pro, and its work orders can be printed or emailed to show the customer job details
            without a bill.
          </p>
          <p>
            Two tools put all of this in the base price. <strong>Synchroteam</strong> Standard lists customizable
            job templates with shared and repeatable blocks, photos with annotation, signature capture and barcode
            scanning. <strong>Markate</strong> includes job checklists, photos and e-signatures, with CompanyCam as a
            $10 a month add-on.
          </p>

          <h2 id="status">Status tracking</h2>
          <p>
            <strong>ServiceM8</strong> defines four job statuses: Quote, Work Order, Completed (&ldquo;ready to be
            invoiced&rdquo;) and Unsuccessful (the quote was not accepted or the job was cancelled).{' '}
            <strong>GorillaDesk</strong> adds custom job statuses on Growth, and its help center says changing a job to
            Complete is what unlocks the next recurring job. <strong>Tradify</strong> advertises customizable job
            statuses and job dashboards, and <strong>Housecall Pro</strong> color-codes job statuses on its dispatch
            board on every plan. If technicians work without signal, check the{' '}
            <Link href="/guides/offline-field-service-app" className={A}>offline field service app</Link> guide:
            Service Fusion&rsquo;s offline mode, for example, does not yet let technicians change job status.
          </p>

          <h2 id="recurring">Recurring work orders and the hand-off to invoicing</h2>
          <p>
            Recurring jobs are on <strong>ServiceM8</strong> Free, <strong>Fergus</strong> Essentials and{' '}
            <strong>Tradify</strong> Pro. <strong>Markate</strong> includes recurring work orders and recurring invoices,
            and <strong>Synchroteam</strong> Standard automates recurring jobs and contracts. <strong>Housecall
            Pro</strong> and <strong>Jobber</strong> document recurring jobs without naming a plan; Housecall Pro&rsquo;s
            Recurring Service Plans, for memberships, are on MAX. <strong>Service Fusion</strong> repeats jobs and
            includes recurring invoicing on Pro. For maintenance contracts with billing schedules, see{' '}
            <Link href="/guides/hvac-maintenance-agreement-software" className={A}>maintenance agreement software</Link>.
          </p>
          <p>
            Every tool here invoices on its entry plan. What changes by plan is the billing around it: progress
            invoices and auto-pay for recurring jobs on ServiceM8 Starter, bulk invoicing on Tradify Plus, mass
            invoicing on QuoteIQ Beginner and automated invoice follow-ups on Jobber Connect. Fees and reminders are
            compared in the{' '}
            <Link href="/guides/field-service-invoicing-software" className={A}>invoicing guide</Link>, and cost
            tracking per work order in{' '}
            <Link href="/guides/job-costing-software-for-contractors" className={A}>job costing software</Link>.
          </p>

          <h2 id="cost">What forms and photos cost: worked examples</h2>
          <p>Arithmetic on published prices only, for a team of three technicians who need checklists or forms:</p>
          <ul>
            <li><strong>ServiceM8 Growing</strong>: $79 a month for up to 150 jobs, users unlimited.</li>
            <li><strong>Synchroteam Standard</strong>: 3 &times; $39 = $117 a month billed annually (3 &times; $49 = $147 monthly), with the first admin login free.</li>
            <li><strong>Tradify Plus</strong>: 3 &times; $61 = $183 a month.</li>
            <li><strong>Housecall Pro Essentials</strong>: $149 a month billed annually for up to five users.</li>
          </ul>
          <p>
            Fergus and Markate depend on how they count staff on your account, and Jobber Connect is priced in team
            bands, so get those figures from each pricing page:{' '}
            <Link href="/pricing/fergus" className={A}>Fergus pricing</Link>,{' '}
            <Link href="/pricing/markate" className={A}>Markate pricing</Link> and{' '}
            <Link href="/pricing/jobber" className={A}>Jobber pricing</Link>.
          </p>

          <h2 id="choose">How to choose</h2>
          <ul>
            <li><strong>Paperwork in the base price</strong>: Synchroteam Standard or Markate.</li>
            <li><strong>Approved quotes that become jobs on their own</strong>: Housecall Pro on any plan, once the setting is on.</li>
            <li><strong>Quote and job as one record</strong>: ServiceM8, from its Free plan; forms need Growing.</li>
            <li><strong>Already on Jobber or Housecall Pro</strong>: budget for Connect or Essentials if technicians need checklists.</li>
            <li><strong>Route-based service</strong>: GorillaDesk prices by route and adds e-signatures on Pro.</li>
          </ul>
          <p>
            For head-to-head detail, see{' '}
            <Link href="/compare/jobber-vs-housecall-pro" className={A}>Jobber vs Housecall Pro</Link>,{' '}
            <Link href="/compare/jobber-vs-synchroteam" className={A}>Jobber vs Synchroteam</Link>,{' '}
            <Link href="/compare/servicem8-vs-fergus" className={A}>ServiceM8 vs Fergus</Link> and{' '}
            <Link href="/compare/jobber-vs-markate" className={A}>Jobber vs Markate</Link>. How we check vendor claims is
            on <Link href="/how-we-review" className={A}>how we review</Link>.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            Creating and tracking jobs is on every entry plan here; checklists, forms and photo reports are what
            push you up a plan in Jobber, Housecall Pro, ServiceM8, Fergus, QuoteIQ and Tradify. If field paperwork is
            the reason you are buying, price the plan that includes it, or look at Synchroteam and Markate, which
            include it in the base price.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/guides/field-service-scheduling-software" className="text-orange-600 hover:text-orange-800">Field service scheduling software →</Link>
            <Link href="/guides/field-service-quoting-software" className="text-orange-600 hover:text-orange-800">Field service quoting software →</Link>
            <Link href="/guides/field-service-invoicing-software" className="text-orange-600 hover:text-orange-800">Field service invoicing software →</Link>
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
