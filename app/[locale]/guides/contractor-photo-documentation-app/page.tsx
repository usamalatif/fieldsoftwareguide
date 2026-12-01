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
 * /guides/contractor-photo-documentation-app: targets "contractor photo app", "job site photo
 * documentation" and "CompanyCam alternatives in field service software". No GSC data for this topic yet.
 *
 * Scope: job photos inside field service software (where photos attach, markup, before and after,
 * photo reports and sharing), which plan includes them, and when a separate photo app such as CompanyCam
 * is worth adding. Checklists and forms stay on /guides/field-service-forms-and-checklists and the work
 * order flow on /guides/work-order-management-software; both are linked, not repeated.
 *
 * Checked 2026-12-02 (fetched once each): CompanyCam pricing and integrations pages, QuoteIQ home page
 * (QuoteIQ Cam), Markate pricing, Workiz integrations. Everything else reuses the site's verified pages
 * with their own check dates (Jobber pricing and offline help, Housecall Pro pricing and its CompanyCam
 * help article, ServiceM8 offline help and pricing, Synchroteam, Service Fusion, Fergus, Tradify, Workiz
 * painting page).
 *
 * Deliberately not used: which CompanyCam plan includes markup, before and afters or integrations (not
 * clear on its pricing page), its annual saving figure and Marketing Suite figures, any vendor not shown
 * on CompanyCam's partial integrations list, privacy, storage, evidence or insurance claims, time-saved
 * claims. QuoteIQ's AI after-photo tool is described as a preview, not a record of work. Nothing tested
 * hands-on.
 */

const PATH = '/guides/contractor-photo-documentation-app'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Contractor Photo Documentation: Job Photo Apps Compared (2026)'
const DESCRIPTION =
  'Which field service tools store job photos, markup and before and afters, on which plan, and when a separate photo app like CompanyCam is worth paying for.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'guides/contractor-photo-documentation-app',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'Contractor photo documentation', href: PATH },
]

type Tool = {
  name: string
  href: string
  photos: string
  extras: string
  companycam: string
  price: string
}

const tools: Tool[] = [
  {
    name: 'Jobber',
    href: '/pricing/jobber',
    photos: 'Notes with photos or videos in the app, saved even offline',
    extras: 'Photo and video library on Plus',
    companycam: 'CompanyCam’s integrations page lists Jobber',
    price: 'Core from $29 a month billed annually (1 user); Plus $399 (from 5 users)',
  },
  {
    name: 'Housecall Pro',
    href: '/pricing/housecall-pro',
    photos: 'Not detailed beyond its pricing page',
    extras: 'Photo reports and annotations from Essentials',
    companycam: 'CompanyCam integration in its help center',
    price: 'Essentials $149 a month billed annually (up to 5 users)',
  },
  {
    name: 'QuoteIQ',
    href: '/pricing/quoteiq',
    photos: 'QuoteIQ Cam: photos taken in the app attach to the customer record; albums and team uploads',
    extras: 'Before and after layouts, inspection reports shared by a texted link, photo editor',
    companycam: 'None documented; QuoteIQ Cam is its own photo tool',
    price: 'Beginner $99.99 a month (2 users); not on Essentials',
  },
  {
    name: 'Markate',
    href: '/pricing/markate',
    photos: 'Job photos and checklists included in the base plan',
    extras: 'Not documented beyond job photos',
    companycam: 'CompanyCam integration add-on, $10 a month',
    price: '$45.95 a month billed yearly plus $5 per employee, in USD',
  },
  {
    name: 'Workiz',
    href: '/pricing/workiz',
    photos: 'Not detailed in the sources we used',
    extras: 'Its painting page describes before and after images with CompanyCam',
    companycam: 'Listed on its integrations page; plan not stated',
    price: 'All plans “Request pricing”',
  },
  {
    name: 'ServiceM8',
    href: '/pricing/servicem8',
    photos: 'Notes and photos on jobs, even offline, on every plan',
    extras: 'Forms with photo and signature questions on Growing',
    companycam: 'Not documented in the sources we used',
    price: 'Free for 30 jobs a month; Growing $79 (150 jobs)',
  },
  {
    name: 'Synchroteam',
    href: '/pricing/synchroteam',
    photos: 'Photos on jobs and in job reports',
    extras: 'Photos with annotation on Standard',
    companycam: 'Not documented in the sources we used',
    price: 'Standard $39 per user a month billed annually ($49 monthly)',
  },
  {
    name: 'Service Fusion',
    href: '/pricing/service-fusion',
    photos: 'Job photo uploads from Plus; an add-on on Starter',
    extras: 'Not documented beyond uploads',
    companycam: 'Not documented in the sources we used',
    price: 'Plus $339 a month billed annually, unlimited users',
  },
  {
    name: 'Fergus',
    href: '/pricing/fergus',
    photos: 'Files and photos on the job card, listed on Professional',
    extras: 'Forms with photo fields',
    companycam: 'Not documented in the sources we used',
    price: 'Professional from $44 a month (US pricing page)',
  },
  {
    name: 'CompanyCam (separate photo app)',
    href: '#companycam',
    photos: 'Timestamped photos and videos, organized by project',
    extras: 'Photo reports on Core; checklists and auto-generated reports on Crew; markup and before and afters listed (plan not stated)',
    companycam: 'Its page lists Jobber, ServiceTitan, AccuLynx, JobNimbus, JobTread and others',
    price: 'Core $63, Crew $129, Scale $199 a month billed annually, in USD; extra users $29 each',
  },
]

const cols: { key: keyof Omit<Tool, 'name' | 'href'>; label: string }[] = [
  { key: 'photos', label: 'Built-in photos' },
  { key: 'extras', label: 'Markup, before and after, reports' },
  { key: 'companycam', label: 'CompanyCam connection' },
  { key: 'price', label: 'Plan and published price' },
]

const faqs = [
  {
    question: 'Do I need a separate photo app if I use field service software?',
    answer:
      'Not always. If your photos mostly go on jobs, forms and invoices, the built-in photos in tools like ServiceM8, QuoteIQ (from Beginner), Housecall Pro (reports from Essentials) or Synchroteam may be enough. A separate app such as CompanyCam makes sense when photos are the main record of a project and you want photo-first reports, templates and project timelines.',
  },
  {
    question: 'How much does CompanyCam cost?',
    answer:
      'CompanyCam’s pricing page lists Core at $63 a month with 1 user (2-user limit), Crew at $129 and Scale at $199 with 3 users each, billed annually in USD, with extra users at $29 each. Enterprise is priced on request. That is on top of your field service software.',
  },
  {
    question: 'Which field service software works with CompanyCam?',
    answer:
      'CompanyCam’s integrations page lists Jobber and ServiceTitan among others. Housecall Pro documents a CompanyCam integration in its help center, Workiz lists it on its integrations page, and Markate sells it as a $10 a month add-on. CompanyCam’s list loads in pages, so check it for your tool.',
  },
  {
    question: 'Which field service apps mark up photos or make before and after images?',
    answer:
      'Housecall Pro lists photo reports and annotations from Essentials, Synchroteam lists photos with annotation on Standard, and QuoteIQ Cam has before and after layouts from Beginner. CompanyCam lists markup and before and afters, but its pricing page does not say which plan includes them.',
  },
  {
    question: 'Can I share job photos with the customer?',
    answer:
      'QuoteIQ says a saved inspection can be texted to the customer as a link to their report, and Housecall Pro lists photo reports from Essentials. CompanyCam turns job photos into reports. Check what the customer sees before you rely on it.',
  },
  {
    question: 'Do job photos work offline?',
    answer:
      'ServiceM8 saves notes and photos on synced jobs without a connection, and Jobber’s app saves notes with photos or videos offline. Our offline field service app guide covers the other tools.',
  },
]

const sources = [
  { name: 'CompanyCam pricing (plans, users, billed annually, USD)', url: 'https://companycam.com/pricing', checked: '2026-12-02' },
  { name: 'CompanyCam integrations (CRM and FSM list, partial)', url: 'https://companycam.com/integrations', checked: '2026-12-02' },
  { name: 'QuoteIQ home page (QuoteIQ Cam, Beginner and above)', url: 'https://myquoteiq.com/', checked: '2026-12-02' },
  { name: 'QuoteIQ pricing (plans and users)', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
  { name: 'Markate pricing (job photos, CompanyCam add-on, USD)', url: 'https://www.markate.com/pricing', checked: '2026-12-02' },
  { name: 'Workiz integrations (CompanyCam)', url: 'https://www.workiz.com/integrations/', checked: '2026-12-02' },
  { name: 'Workiz painting contractor software (before and after images with CompanyCam)', url: 'https://www.workiz.com/industries/painting/', checked: '2026-11-23' },
  { name: 'Workiz pricing plans', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-11-24' },
  { name: 'Jobber pricing (photo library by plan)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
  { name: 'Jobber help: use the Jobber app offline (notes with photos)', url: 'https://help.getjobber.com/en/articles/use-the-jobber-app-offline/', checked: '2026-11-19' },
  { name: 'Housecall Pro pricing (photo reports and annotations by plan)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'Housecall Pro help: CompanyCam integration', url: 'https://help.housecallpro.com/en/articles/5138242-companycam-integration-overview', checked: '2026-11-21' },
  { name: 'ServiceM8 help: working offline (notes and photos on synced jobs)', url: 'https://support.servicem8.com/questions/mobile/does-servicem8-work-offline-without-mobile-coverage-or-internet', checked: '2026-11-24' },
  { name: 'ServiceM8 pricing (plans, forms on Growing)', url: 'https://www.servicem8.com/us/pricing', checked: '2026-11-24' },
  { name: 'Synchroteam pricing (Standard and Premium)', url: 'https://www.synchroteam.com/pricing.php', checked: '2026-11-28' },
  { name: 'Synchroteam reporting product tour (photos and signatures in job reports)', url: 'https://www.synchroteam.com/product-tour-reporting.php', checked: '2026-12-01' },
  { name: 'Service Fusion pricing (job photo uploads by plan)', url: 'https://www.servicefusion.com/pricing', checked: '2026-11-24' },
  { name: 'Fergus US pricing (files and photos on Professional)', url: 'https://fergus.com/us/pricing/', checked: '2026-11-25' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function ContractorPhotoDocumentationPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="guides/contractor-photo-documentation-app"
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
            Contractor photo documentation: <span className="text-orange-400">built-in photos or a separate app</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Nine field service tools and CompanyCam checked against their own pricing, product and help pages
            between November 19 and December 2, 2026: where job photos live, which plan adds markup and photo
            reports, and what a separate photo app costs.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            Most field service tools store job photos, but markup and photo reports sit on higher plans.{' '}
            <strong>Housecall Pro</strong> adds photo reports and annotations on Essentials ($149 a month billed
            annually for up to 5 users), <strong>QuoteIQ Cam</strong> adds before and after layouts and texted
            inspection reports from Beginner ($99.99 a month for 2 users), and <strong>Synchroteam</strong> lists
            photos with annotation on Standard ($39 per user a month billed annually). <strong>ServiceM8</strong>{' '}
            keeps photos on jobs on every plan, even offline. A separate app such as <strong>CompanyCam</strong>{' '}
            starts at $63 a month billed annually; Markate connects it for $10 a month, and CompanyCam lists
            Jobber and ServiceTitan among its integrations.
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="what">What photo documentation in field service software covers</h2>
          <p>
            Contractors take photos for three reasons: to show the customer what was found and what was done, to
            give the office and the next technician a record of the site, and to back up a quote or an invoice.
            The features vendors document fall into a few groups:
          </p>
          <ul>
            <li><strong>Photos on the job</strong>: taken in the mobile app and saved to the job or customer record.</li>
            <li><strong>Markup</strong>: arrows, notes or drawings on a photo to point out a problem.</li>
            <li><strong>Before and after</strong>: two photos side by side to show the result.</li>
            <li><strong>Photo reports</strong>: photos gathered into a report or inspection the customer can open.</li>
            <li><strong>Photos in forms</strong>: a checklist item that needs a photo before it can be completed.</li>
          </ul>
          <p>
            This guide covers photos only. Checklists and required fields are in our{' '}
            <Link href="/guides/field-service-forms-and-checklists" className={A}>forms and checklists</Link>{' '}
            guide, signatures and the path from request to invoice are in the{' '}
            <Link href="/guides/work-order-management-software" className={A}>work order management</Link>{' '}
            guide, and working without signal is in the{' '}
            <Link href="/guides/offline-field-service-app" className={A}>offline field service app</Link> guide.
          </p>
        </div>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Job photos compared by tool</h2>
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
        </section>

        <div className="prose-body mt-12">
          <h2 id="built-in">Built-in photos, tool by tool</h2>

          <h3>Housecall Pro</h3>
          <p>
            Housecall Pro’s pricing page lists photo reports and annotations from Essentials, $149 a month billed
            annually for up to five users; Basic ($59 for one user) does not list them. Its help center also
            documents a CompanyCam integration. See{' '}
            <Link href="/pricing/housecall-pro" className={A}>Housecall Pro pricing</Link>.
          </p>

          <h3>QuoteIQ Cam</h3>
          <p>
            QuoteIQ says photos taken in its app attach to the customer record automatically, and QuoteIQ Cam
            groups them into job forms, inspections, before and afters and albums, with team uploads in one place.
            A saved inspection can be texted to the customer as a link to their report. QuoteIQ Cam is on Beginner
            ($99.99 a month for two users) and above, not on Essentials. QuoteIQ also has an AI tool that
            generates a picture of the finished work from a before photo; that is a sales preview, not a record of
            work done. See <Link href="/pricing/quoteiq" className={A}>QuoteIQ pricing</Link>.
          </p>

          <h3>Jobber</h3>
          <p>
            Jobber’s app saves notes with photos or videos on a visit, even offline, and its pricing page lists a
            photo and video library on Plus ($399 a month billed annually, from five users). CompanyCam’s
            integrations page lists Jobber. Jobber starts at $29 a month billed annually for one user. See{' '}
            <Link href="/pricing/jobber" className={A}>Jobber pricing</Link>.
          </p>

          <h3>ServiceM8, Synchroteam, Service Fusion and Fergus</h3>
          <p>
            <strong>ServiceM8</strong> keeps notes and photos on jobs on every plan, including offline, and its
            forms on Growing ($79 a month for 150 jobs) can ask for photos and signatures.{' '}
            <strong>Synchroteam</strong> Standard ($39 per user a month billed annually) lists photos with
            annotation, and its job reports can include photos and signatures. <strong>Service Fusion</strong>{' '}
            includes job photo uploads from Plus ($339 a month billed annually, unlimited users) and sells them as
            an add-on on Starter. <strong>Fergus</strong> lists files and photos on Professional (from $44 a month
            on its US pricing page), and its forms have photo fields.
          </p>

          <h3>Markate and Workiz</h3>
          <p>
            <strong>Markate</strong> includes job photos and checklists in its base plan ($45.95 a month billed
            yearly plus $5 per employee, in USD) and sells a CompanyCam integration for $10 a month.{' '}
            <strong>Workiz</strong> lists CompanyCam on its integrations page, and its painting page describes
            before and after images with CompanyCam; it does not say which plan includes the integration, and all
            Workiz plans are &ldquo;Request pricing&rdquo;.
          </p>

          <h2 id="companycam">CompanyCam: when a separate photo app is worth it</h2>
          <p>
            CompanyCam is a photo documentation app, not field service software. Its pricing page lists Core at
            $63 a month with one user and a two-user limit, Crew at $129 and Scale at $199 with three users each,
            billed annually in USD, with extra users at $29 each; Enterprise, for 50 or more users, is priced on
            request. Core lists timestamped photos and videos and turning job photos into reports; Crew adds
            standard checklists across teams and auto-generated job reports; Scale adds unlimited reports and
            templates. The page also lists markup, before and afters, captions, text scanning and video, without
            saying which plan includes each.
          </p>
          <p>
            Its integrations page lists Jobber, ServiceTitan, AccuLynx, JobNimbus, JobTread, LeadPerfection,
            HighLevel and CQ under CRM and field service; the list loads in pages, so check it for your tool.
            From the other side, Housecall Pro documents a CompanyCam integration, Workiz lists one, and Markate
            charges $10 a month for it.
          </p>
          <p>A separate app tends to make sense when:</p>
          <ul>
            <li>photos are the main record of a project, for example on roofing or restoration jobs;</li>
            <li>you want photo-first reports or templates for customers, adjusters or general contractors;</li>
            <li>people outside the field service tool, such as sales reps or subcontractors, need to add photos.</li>
          </ul>
          <p>
            If photos mostly support a job, a form or an invoice, check what your field service plan already
            includes before paying for a second app.
          </p>

          <h2 id="choose">How to choose</h2>
          <ul>
            <li><strong>Photos on the job at the lowest price</strong>: ServiceM8 keeps them on every plan, including the free plan.</li>
            <li><strong>Annotated photo reports inside your field service tool</strong>: Housecall Pro Essentials or Synchroteam Standard.</li>
            <li><strong>Before and after images and customer inspection reports</strong>: QuoteIQ Cam from Beginner.</li>
            <li><strong>Photo-first project records</strong>: CompanyCam, connected to Jobber, ServiceTitan, Housecall Pro, Workiz or Markate.</li>
          </ul>
          <p>
            Test it in a trial: take ten photos on a job, mark one up, build a report and send it to yourself as
            the customer. Our{' '}
            <Link href="/guides/field-service-mobile-app" className={A}>field service mobile app</Link> guide
            compares the rest of what technicians do in the app, and the{' '}
            <Link href="/guides/field-service-software-integrations" className={A}>integrations</Link> guide lists
            other add-on connections. How we check vendors is on{' '}
            <Link href="/how-we-review" className={A}>how we review</Link>.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            For most service businesses, the photos built into field service software are enough once you are on
            the right plan: Housecall Pro Essentials, QuoteIQ Beginner or Synchroteam Standard for markup and
            reports, or ServiceM8 for photos on every plan. Add CompanyCam, from $63 a month billed annually, when
            photos are the main record of a project.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/guides/field-service-forms-and-checklists" className="text-orange-600 hover:text-orange-800">Forms and checklists →</Link>
            <Link href="/guides/work-order-management-software" className="text-orange-600 hover:text-orange-800">Work order management →</Link>
            <Link href="/guides/field-service-mobile-app" className="text-orange-600 hover:text-orange-800">Field service mobile apps →</Link>
            <Link href="/by-industry/roofing" className="text-orange-600 hover:text-orange-800">Roofing software →</Link>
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
