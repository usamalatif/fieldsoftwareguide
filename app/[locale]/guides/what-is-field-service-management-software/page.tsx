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
 * /guides/what-is-field-service-management-software: targets "what is field service management
 * software", "field service management software basics", "choosing fsm software" and "what is
 * hvac software".
 *
 * GSC (export of 2026-12-03, last 3 months, site level, no page on this topic yet): field service
 * management software basics 29 impressions at 39.5; choosing fsm software 6 at 92.5; what is
 * hvac software 6 at 79.2. The homepage answers "what is FSM software" in one FAQ only; this
 * page is the full explainer and links out to the feature guides instead of repeating them.
 *
 * Prices and pricing models are the ones already published on this site's vendor pricing pages,
 * each checked on the vendor's own pricing page on the date in `sources`. Quote-only vendors get
 * no price: no third-party estimates. Nothing installed or tested.
 */

const PATH = '/guides/what-is-field-service-management-software'
// firstPublished is set on the day of the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'What Is Field Service Management Software? Features and Costs'
const DESCRIPTION =
  'Field service management software explained: what it does, core features, who uses it, how vendors price it, and published 2026 prices from $29 a month.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'guides/what-is-field-service-management-software',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'What is field service management software', href: PATH },
]

const steps: { name: string; text: string }[] = [
  { name: 'Request', text: 'A customer calls, texts or books online, and the request lands in one inbox with the customer’s address and history.' },
  { name: 'Quote', text: 'The office or a technician sends an estimate, often with options, that the customer can approve and sign online.' },
  { name: 'Schedule and dispatch', text: 'The job goes on a calendar or dispatch board and is assigned to a technician or crew, with a route for the day.' },
  { name: 'Do the work', text: 'The technician opens the job on a phone or tablet: notes, checklists, photos, parts used and the customer’s signature.' },
  { name: 'Invoice and get paid', text: 'An invoice is created from the job, and the customer pays by card or bank transfer in the field or online.' },
  { name: 'Sync and report', text: 'Invoices and payments sync to accounting software such as QuickBooks or Xero, and reports show revenue, jobs and technician time.' },
]

const features: { feature: string; what: string; href: string; label: string }[] = [
  { feature: 'Scheduling and dispatch', what: 'A shared calendar or dispatch board to book jobs and assign technicians', href: '/guides/field-service-scheduling-software', label: 'Scheduling software' },
  { feature: 'Work orders', what: 'One record per job with the address, tasks, notes, parts and status', href: '/guides/work-order-management-software', label: 'Work order management' },
  { feature: 'Quotes and estimates', what: 'Estimates with options, approvals and e-signature, turned into jobs', href: '/guides/field-service-quoting-software', label: 'Quoting software' },
  { feature: 'Invoicing and payments', what: 'Invoices from completed jobs, card and ACH payments, reminders', href: '/guides/field-service-invoicing-software', label: 'Invoicing software' },
  { feature: 'Technician mobile app', what: 'Jobs, maps, checklists, photos and signatures on a phone', href: '/guides/field-service-mobile-app', label: 'Mobile apps' },
  { feature: 'Customer records (CRM)', what: 'Customers, properties, job history and follow-ups in one place', href: '/guides/field-service-crm-software', label: 'Field service CRM' },
  { feature: 'Routing and GPS', what: 'Route planning between jobs and live technician location', href: '/guides/route-optimization-software', label: 'Route optimization' },
  { feature: 'Recurring service', what: 'Maintenance plans, repeat visits and recurring billing', href: '/guides/recurring-billing-software-for-service-businesses', label: 'Recurring billing' },
  { feature: 'Inventory', what: 'Parts in the warehouse and on each truck, used on jobs', href: '/guides/field-service-inventory-management-software', label: 'Inventory management' },
  { feature: 'Reporting', what: 'Revenue, job, technician and marketing reports', href: '/guides/field-service-reporting-software', label: 'Reporting' },
  { feature: 'Accounting sync', what: 'Invoices, payments and customers sent to QuickBooks or Xero', href: '/guides/field-service-software-integrations', label: 'Integrations' },
]

const pricing: { vendor: string; from: string; model: string; href: string }[] = [
  { vendor: 'Jobber', from: '$29 a month (Core, 1 user) billed annually', model: 'Plans sold by team size', href: '/pricing/jobber' },
  { vendor: 'ServiceM8', from: 'Free plan (1 user, 30 jobs); Starter $29 a month', model: 'By jobs a month, unlimited users', href: '/pricing/servicem8' },
  { vendor: 'Synchroteam', from: '$39 per user a month billed annually ($49 monthly)', model: 'Per user', href: '/pricing/synchroteam' },
  { vendor: 'Tradify', from: '$47 per user a month (Lite)', model: 'Per user', href: '/pricing/tradify' },
  { vendor: 'GorillaDesk', from: '$49 a month for the first route (Basic)', model: 'Per route, unlimited office users', href: '/pricing/gorilladesk' },
  { vendor: 'Housecall Pro', from: '$59 a month (Basic, 1 user) billed annually', model: 'Plans sold by team size', href: '/pricing/housecall-pro' },
  { vendor: 'Kickserv', from: '$60 a month for 5 users (Start)', model: 'Plans sold by team size', href: '/pricing/kickserv' },
  { vendor: 'Service Fusion', from: '$220 a month billed annually (Starter)', model: 'Flat monthly price, unlimited users', href: '/pricing/service-fusion' },
]

const quoteOnly: { vendor: string; href: string }[] = [
  { vendor: 'ServiceTitan', href: '/pricing/servicetitan' },
  { vendor: 'FieldEdge', href: '/pricing/fieldedge' },
  { vendor: 'Workiz', href: '/pricing/workiz' },
  { vendor: 'FieldPulse', href: '/pricing/fieldpulse' },
  { vendor: 'Zuper', href: '/pricing/zuper' },
]

const faqs = [
  {
    question: 'What is field service management software?',
    answer:
      'Field service management (FSM) software runs the work a service business does at customers’ homes and sites. It schedules and dispatches jobs, gives technicians the job details on a mobile app, and turns completed work into invoices and payments, with customer records and reports in one system.',
  },
  {
    question: 'What does FSM stand for?',
    answer:
      'FSM stands for field service management: organizing technicians, crews and jobs that happen away from the office. FSM software is the app that does it. You will also see it called job management software, field service software or, for a single trade, HVAC, plumbing or pest control software.',
  },
  {
    question: 'What is the difference between FSM software and a CRM?',
    answer:
      'A CRM tracks customers, leads and sales. FSM software includes customer records too, but its center is the job: scheduling, dispatch, the technician app, work orders, invoicing and payments. A small service business can often use the customer records built into its FSM software instead of a separate CRM.',
  },
  {
    question: 'How much does field service management software cost?',
    answer:
      'Published starting prices on vendor sites, checked November and December 2026, run from $29 a month for one user on Jobber billed annually, or ServiceM8’s Starter plan, to $220 a month on Service Fusion with unlimited users. ServiceTitan, FieldEdge, Workiz, FieldPulse and Zuper publish no prices and quote instead.',
  },
  {
    question: 'Is there free field service management software?',
    answer:
      'Some vendors have a free plan with limits. ServiceM8’s Free plan covers one user and 30 jobs a month. Many others offer a free trial instead, from 7 days on Workiz to 30 days on Kickserv. Our free field service software guide lists what is actually free on each vendor’s site.',
  },
  {
    question: 'What is HVAC software?',
    answer:
      'HVAC software is field service management software set up for heating and cooling work: service agreements, installed equipment history, flat-rate price books, dispatch and refrigerant records. Many general FSM tools are used by HVAC businesses; our HVAC page compares them by price and features.',
  },
  {
    question: 'How do I choose field service management software?',
    answer:
      'Write down how a job moves from request to payment, then check each tool for those steps on the plan you can afford. Compare how it charges (per user, per route, per job or a flat price) for your team size, confirm your accounting sync, try the mobile app on a free trial, and read the cancellation terms.',
  },
]

const sources = [
  { name: 'Jobber pricing (Core plan, annual and monthly billing)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
  { name: 'Housecall Pro pricing (Basic plan, annual billing)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'ServiceM8 pricing (US plans by jobs, Free plan)', url: 'https://www.servicem8.com/us/pricing', checked: '2026-11-24' },
  { name: 'Synchroteam pricing (per user, annual and monthly)', url: 'https://www.synchroteam.com/pricing.php', checked: '2026-11-28' },
  { name: 'Tradify pricing (per user plans)', url: 'https://www.tradifyhq.com/pricing', checked: '2026-12-02' },
  { name: 'GorillaDesk pricing (per route, unlimited users)', url: 'https://gorilladesk.com/pricing/', checked: '2026-12-03' },
  { name: 'Kickserv pricing (plans by team size, 30-day trial)', url: 'https://www.kickserv.com/pricing', checked: '2026-11-24' },
  { name: 'Service Fusion pricing (unlimited users, annual billing)', url: 'https://www.servicefusion.com/pricing', checked: '2026-11-24' },
  { name: 'ServiceTitan pricing (no published prices)', url: 'https://www.servicetitan.com/pricing', checked: '2026-11-24' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function WhatIsFieldServiceManagementSoftwarePage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="guides/what-is-field-service-management-software"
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
            What is field service management software? <span className="text-orange-400">Features, users and costs</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            How FSM software runs a job from request to payment, the features that matter, who uses it,
            and what vendors charge, from published pricing pages checked November and December 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            <strong>Field service management (FSM) software</strong> is the system a service business
            uses to run work done at customers’ homes and sites. It takes in requests, sends quotes,
            schedules and dispatches technicians, puts each job on a mobile app, and turns finished
            work into invoices and payments, with customer records and reports in one place. HVAC,
            plumbing, electrical, cleaning, lawn care and pest control businesses are typical users.
            Published starting prices run from <strong>$29 a month</strong> for one user to{' '}
            <strong>$220 a month</strong> with unlimited users, and several large vendors quote only.
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="how-it-works">How field service management software works</h2>
          <p>
            Every FSM tool follows the life of a job. The names differ by vendor, but the steps are the
            same, and each step replaces a piece of paper, a spreadsheet or a phone call:
          </p>
          <ol>
            {steps.map((s) => (
              <li key={s.name}>
                <strong>{s.name}.</strong> {s.text}
              </li>
            ))}
          </ol>
          <p>
            The office works in a web app, and technicians work in a phone or tablet app. Because both
            see the same job record, the office can see when a job is finished without a phone call, and
            an invoice can be created from the job as soon as the work is done.
          </p>
        </div>

        <section className="mt-12" id="features">
          <h2 className={H2}>Core features of FSM software</h2>
          <p className={SUB}>
            What each feature does, with our guide that compares it by vendor and plan.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">What it does</th>
                  <th scope="col" className="p-3.5">Compare by plan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {features.map((f) => (
                  <tr key={f.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{f.feature}</th>
                    <td className="p-3.5">{f.what}</td>
                    <td className="p-3.5">
                      <Link href={f.href} className={A}>{f.label}</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="who-uses-it">Who uses field service management software</h2>
          <p>
            Any business whose work happens at the customer’s location. The largest groups are home
            and commercial trades such as{' '}
            <Link href="/by-industry/hvac" className={A}>HVAC</Link>,{' '}
            <Link href="/by-industry/plumbing" className={A}>plumbing</Link> and{' '}
            <Link href="/by-industry/electrical" className={A}>electrical</Link>; route-based services
            such as <Link href="/by-industry/pest-control" className={A}>pest control</Link>,{' '}
            <Link href="/by-industry/landscaping" className={A}>landscaping</Link> and{' '}
            <Link href="/by-industry/pool-service" className={A}>pool service</Link>; cleaning crews; and
            project trades such as <Link href="/by-industry/roofing" className={A}>roofing</Link>. Each
            trade weights the features differently. A pest control route needs recurring visits and
            chemical records, while an HVAC shop needs service agreements and equipment history. Our{' '}
            <Link href="/by-industry" className={A}>software by industry</Link> pages compare tools trade
            by trade.
          </p>
          <p>
            Team size matters as much as trade. A one-person business mostly needs quotes, a calendar
            and invoices; our <Link href="/for-small-business" className={A}>small business guide</Link>{' '}
            covers that end. Larger companies add dispatch boards, multiple branches and payroll
            reporting; see <Link href="/guides/multi-location-field-service-software" className={A}>multi-location software</Link>.
          </p>

          <h2 id="fsm-vs-crm-erp">FSM software vs CRM and ERP</h2>
          <p>
            A <strong>CRM</strong> is built around customers and sales: leads, follow-ups and deals.
            An <strong>ERP</strong> is built around the whole company’s finances, stock and purchasing.
            <strong> FSM software</strong> is built around the job and the technician. Most FSM tools
            include basic customer records, and many sync invoices to accounting software instead of
            replacing it. Some ERP systems add field service modules; our{' '}
            <Link href="/guides/open-source-field-service-software" className={A}>open source guide</Link>{' '}
            covers Odoo, Dolibarr, ERPNext and Axelor, which work that way.
          </p>
        </div>

        <section className="mt-12" id="cost">
          <h2 className={H2}>How much field service management software costs</h2>
          <p className={SUB}>
            Lowest published plan on each vendor’s own pricing page. Dates are in the sources at the end
            of this page; plans and limits are on each pricing page we link.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Vendor</th>
                  <th scope="col" className="p-3.5">Lowest published price</th>
                  <th scope="col" className="p-3.5">How it is priced</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {pricing.map((p) => (
                  <tr key={p.vendor} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">
                      <Link href={p.href} className={A}>{p.vendor}</Link>
                    </th>
                    <td className="p-3.5">{p.from}</td>
                    <td className="p-3.5">{p.model}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-10">
          <p>
            Some vendors publish no prices and give a quote after a demo:{' '}
            {quoteOnly.map((q, i) => (
              <span key={q.vendor}>
                <Link href={q.href} className={A}>{q.vendor}</Link>
                {i < quoteOnly.length - 2 ? ', ' : i === quoteOnly.length - 2 ? ' and ' : ''}
              </span>
            ))}
            . We do not show estimates for them.
          </p>
          <p>
            The pricing model changes the bill more than the headline number. A per-user price grows
            with every technician; a per-route price charges for each technician’s schedule but not
            for office staff; a per-job price charges by volume; and a flat price with unlimited users
            costs more at the start but nothing extra per hire. Card fees, phone systems, texting and
            setup can add to the monthly price. Our{' '}
            <Link href="/pricing" className={A}>pricing guide</Link> works out costs for 1 to 15 users,
            and the <Link href="/guides/field-service-software-onboarding-costs" className={A}>onboarding costs</Link>{' '}
            guide covers setup fees.
          </p>

          <h2 id="how-to-choose">How to choose field service management software</h2>
          <ol>
            <li>
              <strong>Map one job from request to payment.</strong> List the steps you actually do today,
              and mark the ones that cost you the most time.
            </li>
            <li>
              <strong>Check the plan, not the product.</strong> A feature you need is often on a higher
              plan than the lowest advertised price; the feature guides above show the plan for each tool.
            </li>
            <li>
              <strong>Price it for your team size.</strong> Compare per-user, per-route, per-job and flat
              pricing for the number of technicians and office staff you will have next year.
            </li>
            <li>
              <strong>Confirm the accounting sync.</strong> See our{' '}
              <Link href="/quickbooks" className={A}>QuickBooks guide</Link> and{' '}
              <Link href="/guides/field-service-software-xero" className={A}>Xero guide</Link> for which
              edition each tool supports.
            </li>
            <li>
              <strong>Test the technician app on a trial.</strong> Run real jobs through it; our{' '}
              <Link href="/guides/field-service-software-free-trial" className={A}>free trial guide</Link>{' '}
              lists trial lengths and card requirements.
            </li>
            <li>
              <strong>Read the terms before you sign.</strong> Contract length, auto-renewal and data
              export are in our{' '}
              <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>.
            </li>
          </ol>
          <p>
            When you have two or three names, our <Link href="/compare" className={A}>comparisons</Link>{' '}
            put them side by side, for example{' '}
            <Link href="/compare/jobber-vs-housecall-pro" className={A}>Jobber vs Housecall Pro</Link>.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line on field service management software">
            FSM software runs a service job from the first request to the payment, with a technician app
            in the middle. Start from how your jobs move today, compare the plan that has the features
            you need, and price it for next year’s team. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains how we check prices
            and features against vendor sources.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/pricing" className="text-orange-600 hover:text-orange-800">FSM software pricing →</Link>
            <Link href="/for-small-business" className="text-orange-600 hover:text-orange-800">Small business picks →</Link>
            <Link href="/by-industry" className="text-orange-600 hover:text-orange-800">Software by industry →</Link>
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
