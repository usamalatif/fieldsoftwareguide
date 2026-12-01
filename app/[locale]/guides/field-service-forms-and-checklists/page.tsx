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
 * /guides/field-service-forms-and-checklists: targets "field service checklist app", "custom forms
 * field service software" and "inspection forms software". No GSC data for this topic yet.
 *
 * Scope: the forms and checklists themselves. For each tool: which plan includes them, what fields a
 * form can hold (photos, signatures, choices), whether items or whole forms can be required and
 * whether that blocks closing the job, whether a completed form becomes a PDF the customer gets, and
 * how templates work. The wider job record (intake, status, recurring work, invoicing) stays on the
 * work order guide; chemical records and refrigerant logs stay on their own guides.
 *
 * Checked: plan placement and prices from the site's verified pricing, compare and guide pages
 * (2026-11-19 to 2026-11-30, dates in `sources`). New fetches on 2026-12-01, each once: ServiceM8
 * Forms overview (help), FieldPulse custom forms overview (help), Synchroteam reporting product tour,
 * Zuper docs on configuring job checklists, QuoteIQ help on creating a custom inspection form, Fergus
 * help on creating and managing forms. All returned content; no 403 or bot check.
 *
 * Conflicts: ServiceM8's pricing page lists forms and certificates from Growing, while its help center
 * calls Forms an add-on that needs "a plan that supports custom forms" without naming plans (both
 * stated; plan from the pricing page). Synchroteam's reporting page names no plan; its feature list
 * marks only route optimization as Premium, so job reports are placed on Standard. An older site page
 * (FieldPulse feature page, checked 2026-11-11) says custom forms can be filled in offline; the newer
 * help article (2026-12-01) narrows that to forms attached to Job and Project records, with limits on
 * how many are available offline (newer used). A search snippet gave a different QuoteIQ Beginner
 * price; snippets are never used, so the site's verified price (2026-11-28) stands.
 *
 * Not used: search snippets, review sites, ServiceTitan help pages (not fetched; servicetitan.com is
 * off limits this batch), Jobber and Housecall Pro help or marketing pages (not fetched), any
 * regulatory or record-keeping rule, vendor "most popular" labels, promotions. Kickserv, Workiz,
 * GorillaDesk and ServiceTitan are left out of the table: the sources we used do not document a form
 * or checklist builder for them. Nothing tested hands-on.
 */

const PATH = '/guides/field-service-forms-and-checklists'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Field Service Forms and Checklists: Which Plans Include Them (2026)'
const DESCRIPTION =
  'Custom forms and job checklists in 11 field service tools: which plan has them, required fields, photos, signatures, PDF copies and templates.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'guides/field-service-forms-and-checklists',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'Forms and checklists', href: PATH },
]

type Tool = {
  name: string
  href: string
  plan: string
  build: string
  required: string
  output: string
}

const tools: Tool[] = [
  {
    name: 'ServiceM8',
    href: '/pricing/servicem8',
    plan: 'Forms and certificates from Growing ($79 a month, 150 jobs, unlimited users); the help center calls Forms an add-on that needs a plan supporting custom forms',
    build: 'Form Editor with text, number, date, single and multi-answer multiple choice, signature and photo questions',
    required: 'Any question can be made compulsory; a form badge can be set as mandatory or optional. Whether that stops a job being completed is not stated',
    output: 'Completed forms convert to a PDF saved to the job diary, where they can be emailed; layout comes from a Microsoft Word template with merge fields',
  },
  {
    name: 'Synchroteam',
    href: '/pricing/synchroteam',
    plan: 'Standard ($39 per user a month billed annually, $49 monthly); only route optimization is held back for Premium',
    build: 'Custom job reports linked to job types, with photos, signatures and conditions; barcode scanning on Standard',
    required: 'Mandatory fields: a job cannot be completed until all mandatory information is collected',
    output: 'Customizable job templates with shared and repeatable blocks; private fields; customer PDF not described on the page we read',
  },
  {
    name: 'Zuper',
    href: '/pricing/zuper',
    plan: 'Prices not published; which plan includes checklists is not documented',
    build: 'Checklists set per job category status, on one page or several, with image, multiple image, signature and selection fields',
    required: 'Required fields block submitting the checklist; a signature can be required before job completion; an answer can block a status change',
    output: 'Answers can copy into job or customer fields; checklists can be cloned; PDF or customer copy not documented',
  },
  {
    name: 'FieldPulse',
    href: '/pricing/fieldpulse',
    plan: 'Custom Forms is a premium product on a seat-based quote; price on request, switched on per account by support',
    build: 'Build field by field or import an existing PDF and add fillable fields; fields can pull in record data; photos and signatures',
    required: 'Any field can be required for staff or customers; the form cannot be submitted until required fields are filled. Job closing not covered',
    output: 'Reusable templates; attach to jobs, estimates, invoices, customers, projects, maintenance agreements or assets; shared by email or on site',
  },
  {
    name: 'Fergus',
    href: '/pricing/fergus',
    plan: 'Checklists and forms on Professional (from $44 a month, US pricing page); certificates $30 (1 to 9 staff) or $80 (10+ staff)',
    build: 'Form builder in Settings with photo, signature, single choice and multiple choice fields; separate checklist templates',
    required: 'Required elements can’t be skipped on the form; a block on completing the job is not documented',
    output: 'Forms can be saved and shared as PDFs; templates stay in draft until published and can be archived',
  },
  {
    name: 'QuoteIQ',
    href: '/pricing/quoteiq',
    plan: 'Inspection forms from Beginner ($99.99 a month, 2 users); e-signatures (QuoteIQ Sign) from Pro ($199.99, 4 users)',
    build: 'Inspection points with text box, yes/no, checkbox, rating and dropdown answers; each point takes a photo',
    required: 'Not documented in the article we read',
    output: 'Several saved templates; points stay in the order added; duplicating a template not yet available',
  },
  {
    name: 'Jobber',
    href: '/pricing/jobber',
    plan: 'Checklists and custom fields from Connect ($99 a month for 1 user, billed annually)',
    build: 'Checklists (formerly called job forms) filled in on the mobile app, including offline',
    required: 'Not documented in the sources we used',
    output: 'Not documented in the sources we used',
  },
  {
    name: 'Housecall Pro',
    href: '/pricing/housecall-pro',
    plan: 'Checklist automations from Essentials ($149 a month billed annually, up to 5 users)',
    build: 'Photo reports and annotations also on Essentials; checklist fields not documented in sources we could read',
    required: 'Not documented in the sources we used',
    output: 'Not documented in the sources we used',
  },
  {
    name: 'Markate',
    href: '/pricing/markate',
    plan: 'Included: $45.95 a month billed yearly or $49.95 monthly, plus $5 per employee a month',
    build: 'Job checklists and photos, with e-signature, in the base price',
    required: 'Not documented',
    output: 'Not documented',
  },
  {
    name: 'Tradify',
    href: '/pricing/tradify',
    plan: 'Job tasks and job service reports on Plus ($61 per user a month; no currency code printed)',
    build: 'Tasks for each job and digital to-do lists; photos, videos and notes on jobs',
    required: 'Not documented',
    output: 'Job service reports on Plus; format not described on the pages we read',
  },
  {
    name: 'Service Fusion',
    href: '/pricing/service-fusion',
    plan: 'Custom documents and eSign on Pro ($552 a month billed annually, unlimited users); add-ons at unpublished prices on Starter and Plus',
    build: 'Tasks and checklists on jobs, editable offline since June 2026',
    required: 'Not documented',
    output: 'Not documented',
  },
]

const cols: { key: keyof Omit<Tool, 'name' | 'href'>; label: string }[] = [
  { key: 'plan', label: 'Plan and price' },
  { key: 'build', label: 'What a form can hold' },
  { key: 'required', label: 'Required items' },
  { key: 'output', label: 'Templates and output' },
]

const faqs = [
  {
    question: 'Which field service software lets you build custom forms?',
    answer:
      'Among the tools we checked, ServiceM8, Synchroteam, Zuper, FieldPulse, Fergus and QuoteIQ document a builder where you choose the field types yourself. Jobber, Housecall Pro, Markate, Tradify and Service Fusion list checklists, tasks or custom documents on their plans, but the sources we used do not describe what fields you can add.',
  },
  {
    question: 'Which plan do I need for forms and checklists?',
    answer:
      'Synchroteam includes custom job reports on Standard ($39 per user a month billed annually) and Markate includes job checklists in its base price ($45.95 a month billed yearly plus $5 per employee). Elsewhere they sit a plan up: ServiceM8 Growing ($79), Jobber Connect ($99 for one user, billed annually), Housecall Pro Essentials ($149), QuoteIQ Beginner ($99.99), Fergus Professional (from $44), Tradify Plus ($61 per user) and Service Fusion Pro ($552). FieldPulse sells Custom Forms as a premium product priced on request, and Zuper publishes no prices.',
  },
  {
    question: 'Can a form be required before a job is closed?',
    answer:
      'Synchroteam documents this most plainly: a job cannot be completed until all mandatory information in the job report is collected. Zuper can require a signature before job completion and can block a status change based on a checklist answer. ServiceM8, FieldPulse and Fergus let you make questions or fields required on the form itself, but the pages we read do not say whether that stops the job from being closed. Ask for a demo of exactly that.',
  },
  {
    question: 'Can forms capture photos and customer signatures?',
    answer:
      'Yes in the builders we read about. ServiceM8 forms take signature and photo questions, Fergus forms have photo and signature fields for the customer or staff, Zuper checklists have image and signature fields, FieldPulse forms can require photos and signatures, and Synchroteam job reports add photos and signatures in the field. QuoteIQ inspection points each take a photo, while its e-signatures (QuoteIQ Sign) start on Pro.',
  },
  {
    question: 'Do completed forms become a PDF the customer gets?',
    answer:
      'ServiceM8 converts each completed form to a PDF saved to the job diary, where it can be emailed. Fergus says forms can be saved and shared as PDFs, and FieldPulse shares forms by email or on site and lets you send one to the customer to fill out or view. Synchroteam, Zuper, QuoteIQ and the rest do not describe a customer PDF in the sources we used.',
  },
  {
    question: 'Do these tools include ready-made form templates?',
    answer:
      'None of the pages we read lists a library of ready-made templates with its contents or price. In each documented builder you make your own reusable template: ServiceM8 lays out its PDF from a Microsoft Word template, FieldPulse can turn an existing PDF into a fillable form, Fergus publishes a template after a draft stage, QuoteIQ keeps several saved inspection templates and Zuper lets you clone a checklist.',
  },
]

const sources = [
  { name: 'ServiceM8 help: Forms overview (question types, mandatory questions, badge requirement, PDF to job diary)', url: 'https://support.servicem8.com/help-center/servicem8-add-ons/forms/forms-overview.md', checked: '2026-12-01' },
  { name: 'ServiceM8 pricing (forms and certificates on Growing, job limits, unlimited users)', url: 'https://www.servicem8.com/us/pricing', checked: '2026-11-24' },
  { name: 'Synchroteam reporting product tour (custom job reports, mandatory fields, photos and signatures)', url: 'https://www.synchroteam.com/product-tour-reporting.php', checked: '2026-12-01' },
  { name: 'Synchroteam feature list (job templates with shared and repeatable blocks; only Route Optimization Premium)', url: 'https://www.synchroteam.com/product-tour-feature-list.php', checked: '2026-11-30' },
  { name: 'Synchroteam pricing (Standard and Premium)', url: 'https://www.synchroteam.com/pricing.php', checked: '2026-11-28' },
  { name: 'Zuper docs: configuring job checklist (fields, required, status restriction, field linking)', url: 'https://docs.zuper.co/Settings/Modules/Jobs/Configuring-job-checklist.md', checked: '2026-12-01' },
  { name: 'Zuper blog: dispatch software cost (plan names, no published prices)', url: 'https://www.zuper.co/blog/dispatch-software-cost', checked: '2026-11-28' },
  { name: 'FieldPulse help: custom forms overview (builder, PDF import, required fields, records, offline)', url: 'https://help.fieldpulse.com/features-add-ons/custom-forms/custom-forms-overview', checked: '2026-12-01' },
  { name: 'FieldPulse pricing (seat-based quote, Custom Forms premium product)', url: 'https://www.fieldpulse.com/pricing', checked: '2026-11-24' },
  { name: 'Fergus help: creating and managing forms (updated May 20, 2026)', url: 'https://help.fergus.com/en/articles/3667595-creating-and-managing-forms', checked: '2026-12-01' },
  { name: 'Fergus US pricing (checklists and forms on Professional, certificates)', url: 'https://fergus.com/us/pricing/', checked: '2026-11-25' },
  { name: 'QuoteIQ help: how to create a custom inspection form', url: 'https://intercom.help/quoteiq/en/articles/11333423-how-to-create-a-custom-inspection-form', checked: '2026-12-01' },
  { name: 'QuoteIQ pricing (inspection forms on Beginner, QuoteIQ Sign on Pro)', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
  { name: 'Jobber pricing (checklists and custom fields from Connect)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
  { name: 'Jobber help: use the Jobber app offline (checklists)', url: 'https://help.getjobber.com/en/articles/use-the-jobber-app-offline/', checked: '2026-11-19' },
  { name: 'Jobber help: app troubleshooting (checklists formerly called job forms)', url: 'https://help.getjobber.com/hc/en-us/articles/360037203234-Troubleshooting-Tips-How-to-Help-Us-Help-You', checked: '2026-11-07' },
  { name: 'Housecall Pro pricing (checklist automations, photo reports on Essentials)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'Markate pricing (job checklists, photos and e-signature included)', url: 'https://www.markate.com/pricing', checked: '2026-11-29' },
  { name: 'Tradify pricing (job tasks and job service reports on Plus)', url: 'https://www.tradifyhq.com/pricing', checked: '2026-11-25' },
  { name: 'Tradify job tracking software (tasks, to-do lists, photos and notes)', url: 'https://www.tradifyhq.com/features/job-tracking-software', checked: '2026-11-30' },
  { name: 'Service Fusion pricing (custom documents and eSign on Pro, add-ons below)', url: 'https://www.servicefusion.com/pricing', checked: '2026-11-24' },
  { name: 'Service Fusion blog: introducing offline mode (June 22, 2026)', url: 'https://www.servicefusion.com/blog/introducing-offline-mode', checked: '2026-11-24' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function FieldServiceFormsAndChecklistsPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="guides/field-service-forms-and-checklists"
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
            Field service forms and checklists: <span className="text-orange-400">which plans include them</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Eleven field service tools checked against their own pricing pages and help centers: which plan
            adds custom forms or job checklists, what a form can hold, whether it can be required, and what
            the customer gets afterwards.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            Most tools put forms a plan above their entry price: <strong>ServiceM8</strong> Growing ($79 a
            month), <strong>Jobber</strong> Connect ($99 billed annually), <strong>Housecall Pro</strong>{' '}
            Essentials ($149), <strong>QuoteIQ</strong> Beginner ($99.99) and <strong>Fergus</strong>{' '}
            Professional (from $44). <strong>Synchroteam</strong> includes custom job reports on Standard ($39
            per user billed annually) and is the clearest about enforcement: a job cannot be completed until
            every mandatory field is filled. <strong>Zuper</strong> can require a signature before job
            completion. <strong>ServiceM8</strong> turns each completed form into a PDF on the job that can
            be emailed.
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="what-to-check">Five things to check in a forms feature</h2>
          <ul>
            <li><strong>Plan</strong>: forms are often held back from the cheapest plan, and some vendors sell them as an add-on.</li>
            <li><strong>Field types</strong>: whether a form can take photos, signatures and choice answers, not just text.</li>
            <li><strong>Required items</strong>: whether a question can be required, and whether an unfinished form stops the job being closed.</li>
            <li><strong>Output</strong>: whether the completed form becomes a PDF on the job and can go to the customer.</li>
            <li><strong>Templates</strong>: whether you build reusable templates yourself or import an existing paper form.</li>
          </ul>
          <p>
            This guide covers only the forms and checklists. The wider job record, from request to invoice, is
            in our{' '}
            <Link href="/guides/work-order-management-software" className={A}>work order management software</Link>{' '}
            guide. Treatment records with product and rate fields are in{' '}
            <Link href="/guides/pesticide-application-record-software" className={A}>pesticide application record software</Link>,
            and refrigerant logs in{' '}
            <Link href="/guides/refrigerant-tracking-software" className={A}>refrigerant tracking software</Link>.
          </p>
        </div>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Forms and checklists compared by tool</h2>
          <p className={SUB}>
            Documented features and published prices only, not a hands-on test or a score. Prices are per month
            as each vendor prints them. Sources and check dates are at the end of this page.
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
          <h2 id="builders">Tools that document a form builder</h2>

          <h3>ServiceM8</h3>
          <p>
            ServiceM8&rsquo;s pricing page lists forms and certificates from Growing, $79 a month for 150 jobs
            with unlimited users. Its help center calls Forms an add-on and says custom forms need &ldquo;a plan
            that supports custom forms&rdquo;, so confirm the plan when you sign up. The Form Editor takes text,
            multi-line text, number, date, multiple choice (one answer or several), signature and photo
            questions, and any question can be made compulsory. A form badge on the job can be set as mandatory
            or optional; the article does not say whether a mandatory badge stops the job from being completed.
            Each completed form converts to a PDF saved to the job diary, where it can be emailed, and the PDF
            layout comes from a Microsoft Word template with merge fields. See{' '}
            <Link href="/pricing/servicem8" className={A}>ServiceM8 pricing</Link>.
          </p>

          <h3>Synchroteam</h3>
          <p>
            Synchroteam designs job reports in the back office and links them to job types. Its reporting page
            says you can define field types and conditions, add photos and signatures in the field, and set
            private fields, and that &ldquo;a job cannot be completed unless all mandatory information has been
            collected&rdquo;. Its feature list adds customizable job templates with shared and repeatable blocks
            and barcode scanning, and marks only route optimization as Premium, so all of this is on Standard:
            $39 per user a month billed annually or $49 monthly. The reporting page does not describe the PDF a
            customer receives. See <Link href="/pricing/synchroteam" className={A}>Synchroteam pricing</Link>{' '}
            and <Link href="/compare/jobber-vs-synchroteam" className={A}>Jobber vs Synchroteam</Link>.
          </p>

          <h3>Zuper</h3>
          <p>
            Zuper&rsquo;s documentation sets checklists per job category status, on a single page or across
            several pages. Fields include single and multiple images (for before and after photos), a signature
            from the technician or customer, and single or multiple selection. A required field stops the
            checklist being submitted, a signature can be required &ldquo;before job completion&rdquo;, and a
            restricted status update stops technicians changing the job status when a checklist answer does not
            meet your conditions. Answers can be copied into job or customer fields, and a checklist can be
            cloned. Zuper publishes no prices and the docs do not name a plan. See{' '}
            <Link href="/pricing/zuper" className={A}>Zuper pricing</Link>.
          </p>

          <h3>FieldPulse</h3>
          <p>
            FieldPulse lists Custom Forms as one of its premium products, on top of a seat-based quote, and its
            help center says to contact the team for pricing; support switches it on for each account. You build
            a reusable template field by field or import an existing PDF and lay fillable fields over it, and
            fields can pull in record details such as a billing address or an asset&rsquo;s serial number. Any
            field can be required for staff or for customers, and an installation checklist can require photos
            and signatures from both technician and customer before it can be submitted. Forms stand alone or
            attach to jobs, estimates, invoices, customers, projects, maintenance agreements or assets, and are
            shared by email or on site. Forms on Job and Project records can be edited offline, with a limit on
            how many are available. See <Link href="/pricing/fieldpulse" className={A}>FieldPulse pricing</Link>.
          </p>

          <h3>Fergus</h3>
          <p>
            Fergus puts checklists and forms on Professional, from $44 a month on its US pricing page, and sells
            certificates separately at $30 (1 to 9 staff) or $80 (10 or more). Form templates are built in
            Settings with photo, signature, single choice and multiple choice fields; a required element
            &ldquo;can&rsquo;t be skipped&rdquo;. A saved template stays in draft until you publish it, and
            completed forms &ldquo;can be saved and shared as PDF documents&rdquo;. Forms attach to jobs and job
            phases and can be assigned to staff. See <Link href="/pricing/fergus" className={A}>Fergus pricing</Link>{' '}
            and <Link href="/compare/jobber-vs-fergus" className={A}>Jobber vs Fergus</Link>.
          </p>

          <h3>QuoteIQ</h3>
          <p>
            QuoteIQ adds inspection forms with QuoteIQ Cam on Beginner, $99.99 a month for two users. Its help
            center builds a template from inspection points, each answered with a text box, yes or no, checkbox,
            rating or dropdown, and every point can take a photo. You can keep several templates, but points
            stay in the order you add them and duplicating a template is not yet available. E-signatures
            (QuoteIQ Sign) start on Pro at $199.99 for four users. See{' '}
            <Link href="/pricing/quoteiq" className={A}>QuoteIQ pricing</Link>.
          </p>

          <h2 id="plan-only">Tools that list checklists by plan</h2>
          <p>
            For these, the sources we used place the feature on a plan without describing the builder, so ask for
            a demo of a required field and the finished output.
          </p>
          <ul>
            <li><strong>Jobber</strong>: checklists and custom fields from Connect, $99 a month for one user billed annually (prices in USD). Its help center says checklists, formerly called job forms, can be filled in on the app without a connection.</li>
            <li><strong>Housecall Pro</strong>: checklist automations, photo reports and annotations from Essentials, $149 a month billed annually for up to five users.</li>
            <li><strong>Markate</strong>: job checklists, photos and e-signature in the base price of $45.95 a month billed yearly ($49.95 monthly), plus $5 per employee a month.</li>
            <li><strong>Tradify</strong>: job tasks and job service reports on Plus, $61 per user a month; its feature page describes tasks for each job and digital to-do lists.</li>
            <li><strong>Service Fusion</strong>: custom documents and eSign on Pro, $552 a month billed annually with unlimited users, and add-ons at unpublished prices on Starter and Plus. Its offline mode, since June 2026, lets technicians edit tasks and checklists.</li>
          </ul>

          <h2 id="required">Can a form be required before the job is closed?</h2>
          <p>
            Required questions are common; required forms that block the job are not. Synchroteam says a job
            cannot be completed until mandatory information is collected, and Zuper can require a signature
            before job completion and block a status change. ServiceM8, FieldPulse and Fergus make fields
            required inside the form, and ServiceM8 can mark a whole form as mandatory, but the pages we read
            stop short of saying the job cannot be closed without it. If that matters, try closing a job with an
            unfinished form during a{' '}
            <Link href="/guides/field-service-software-free-trial" className={A}>free trial</Link> or demo.
          </p>

          <h2 id="cost">What forms cost for a three-person team</h2>
          <p>
            Arithmetic on published prices only, for the cheapest plan that lists forms or checklists:
          </p>
          <ul>
            <li><strong>ServiceM8 Growing</strong>: $79 a month with unlimited users, capped at 150 jobs a month.</li>
            <li><strong>Synchroteam Standard</strong>: 3 mobile workers at $39 is $117 a month billed annually, or 3 at $49 is $147 billed monthly.</li>
            <li><strong>Housecall Pro Essentials</strong>: $149 a month billed annually, covering up to five users.</li>
            <li><strong>Tradify Plus</strong>: 3 users at $61 is $183 a month.</li>
          </ul>
          <p>
            FieldPulse and Zuper publish no prices, Markate adds $5 a month for each employee given app access to its $45.95 base, and Service Fusion&rsquo;s custom documents are priced only
            as part of Pro or as an unpriced add-on.
          </p>

          <h2 id="choose">How to choose</h2>
          <ul>
            <li><strong>Forms must be done before the job closes</strong>: Synchroteam (mandatory fields block completion) or Zuper (required signature and status restrictions).</li>
            <li><strong>A PDF report for the customer</strong>: ServiceM8 (PDF to the job diary, emailable) or Fergus (forms saved and shared as PDFs).</li>
            <li><strong>Turning existing paper forms into digital ones</strong>: FieldPulse imports a PDF and adds fillable fields.</li>
            <li><strong>Inspections with a photo on every item</strong>: QuoteIQ Beginner.</li>
            <li><strong>Checklists in the base price</strong>: Markate or Synchroteam Standard.</li>
          </ul>
          <p>
            Forms are usually filled in on the technician&rsquo;s phone, so check offline behavior in our{' '}
            <Link href="/guides/offline-field-service-app" className={A}>offline field service app</Link> guide and the
            rest of the app in the{' '}
            <Link href="/guides/field-service-mobile-app" className={A}>field service mobile app</Link> guide.
            Signatures on quotes are covered in{' '}
            <Link href="/guides/field-service-quoting-software" className={A}>field service quoting software</Link>.
            How we check vendors is on <Link href="/how-we-review" className={A}>how we review</Link>.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            Check three things before you pay for a forms plan: whether a form can block closing the job, whether
            it takes photos and signatures, and what the customer receives. Synchroteam and Zuper document the
            strongest enforcement, ServiceM8 and Fergus the clearest PDF output, and FieldPulse documents
            importing an existing PDF. For Jobber, Housecall Pro, Markate, Tradify and Service Fusion, see a required checklist
            working in a demo before you rely on it.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/guides/work-order-management-software" className="text-orange-600 hover:text-orange-800">Work order management software →</Link>
            <Link href="/guides/offline-field-service-app" className="text-orange-600 hover:text-orange-800">Offline field service app →</Link>
            <Link href="/guides/field-service-mobile-app" className="text-orange-600 hover:text-orange-800">Field service mobile app →</Link>
            <Link href="/guides/pesticide-application-record-software" className="text-orange-600 hover:text-orange-800">Pesticide application records →</Link>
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
