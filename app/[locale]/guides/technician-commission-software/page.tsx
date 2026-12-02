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
 * /guides/technician-commission-software: targets "technician commission software", "field service
 * commission tracking" and "performance pay for technicians". No GSC data for this topic yet.
 *
 * Scope: commission and performance pay for technicians and sales reps inside field service software
 * (how it is calculated, when it is earned, splits, reports and payroll hand-off) and which plan includes
 * it. Hours and timesheets stay on /guides/contractor-time-tracking-software, commission as a job cost on
 * /guides/job-costing-software-for-contractors and technician reports on
 * /guides/field-service-reporting-software; all three are linked, not repeated.
 *
 * Checked 2026-12-02 (fetched once each): Workiz pricing plans (Performance pay on Pro and Ultimate) and
 * its commission management page; FieldPulse help articles on invoice-level and flat-rate job
 * commissions; FieldEdge pricing (Performance & Commission on Premier and Elite); GorillaDesk commission
 * tracking training page and plan comparison; QuoteIQ Sales Tracker page and pricing; Kickserv help article
 * on the jobs page (Allocations widget, updated September 3, 2025); Markate pricing. Reused from the site's
 * verified pages with their own dates: ServiceTitan pricing (payroll and commission tracking in Core),
 * Housecall Pro pricing and payroll and job costing help, Jobber pricing (Gusto from Connect).
 *
 * Deliberately not used: help.workiz.com (not fetched; its deduction and split rules are not stated),
 * search-snippet claims, Service Fusion and Zuper (no commission feature found on their own pages), any
 * wage, overtime or tax rule, any claim that commissions raise sales. Nothing tested hands-on.
 */

const PATH = '/guides/technician-commission-software'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Technician Commission Software: Performance Pay Compared (2026)'
const DESCRIPTION =
  'Which field service tools calculate technician commissions, on sales, margin or flat per job, which plan includes it, and how payouts reach payroll.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'guides/technician-commission-software',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'Technician commission software', href: PATH },
]

type Tool = {
  name: string
  href: string
  rules: string
  split: string
  payroll: string
  plan: string
}

const tools: Tool[] = [
  {
    name: 'Workiz',
    href: '/pricing/workiz',
    rules: 'Performance pay: flat or percentage rules by job type, service category or service; rates by service type, tech role or business unit; upsell rules',
    split: 'Splits between team members; calculated when a job is marked completed; techs see their own earnings in the app',
    payroll: 'Commission reports export for payroll, broken down by employee, job and rule',
    plan: 'Pro and Ultimate, not Standard; every plan “Request pricing”',
  },
  {
    name: 'FieldPulse',
    href: '/pricing/fieldpulse',
    rules: 'Per estimate or invoice: percentage of gross sales, percentage of gross margin or a flat amount; company default with per-user rates',
    split: 'Paid to the record author, the work order assignees (split equally) or the customer’s assignee; editable on the Cost Basis tab',
    payroll: 'Commission report; no payroll export described in the articles we read',
    plan: 'Seat-based quote; flat-rate job commissions need the Pricebook (Sales Suite add-on)',
  },
  {
    name: 'FieldEdge',
    href: '/pricing/fieldedge',
    rules: 'Performance & Commission listed on its pricing page',
    split: 'Not detailed on its pricing page',
    payroll: 'Not detailed on its pricing page',
    plan: 'Premier and Elite, not Select; all plans “Request Pricing”',
  },
  {
    name: 'ServiceTitan',
    href: '/pricing/servicetitan',
    rules: 'Commission tracking listed in Core',
    split: 'Not detailed in our sources',
    payroll: 'Configurable payroll listed in Core',
    plan: 'Quote only, priced by users',
  },
  {
    name: 'GorillaDesk',
    href: '/pricing/gorilladesk',
    rules: 'Commission Tracking: a percentage or set amount on each line item, per user',
    split: 'Calculated from paid invoice line items; Superadmin access only, per its training page',
    payroll: 'Time Clocking for payroll-ready time entries on Pro and Growth',
    plan: 'Pro and Growth on its plan comparison (its training page says Pro); Pro from $99 a month for the first route, billed monthly, in USD',
  },
  {
    name: 'QuoteIQ',
    href: '/pricing/quoteiq',
    rules: 'Sales Tracker: one commission % per employee, applied to revenue from paid invoices',
    split: 'Shows earned, due and paid per rep; recording a payout does not move money',
    payroll: 'You pay reps through your own payroll or bank, then record it',
    plan: 'Max only: $699.99 a month for 20 users, billed monthly',
  },
  {
    name: 'Kickserv',
    href: '/pricing/kickserv',
    rules: 'Allocations widget on the job for revenue sharing and commission arrangements; calculates percentages',
    split: 'Optional fixed amount withheld for the business; no other detail in the article',
    payroll: 'Not documented in the article',
    plan: 'Plan not stated; Start is $60 a month for 5 users',
  },
  {
    name: 'Housecall Pro',
    href: '/pricing/housecall-pro',
    rules: 'No commission rules in our sources; job costing counts commissions as a job cost',
    split: 'Not documented in our sources',
    payroll: 'Payroll add-on (price not published); Sync Hours to Payroll on Payroll Advanced and Advanced Plus',
    plan: 'Basic $59 a month billed annually (1 user); Payroll priced separately',
  },
  {
    name: 'Markate',
    href: '/pricing/markate',
    rules: 'No commission feature listed on its pricing page',
    split: 'Not applicable',
    payroll: 'Payroll reports with time and wages per employee, in the base plan',
    plan: '$45.95 a month billed yearly plus $5 per employee, in USD',
  },
  {
    name: 'Jobber',
    href: '/pricing/jobber',
    rules: 'Not covered in the Jobber sources we use; ask Jobber in a demo',
    split: 'Not documented in our sources',
    payroll: 'Gusto payroll integration from Connect',
    plan: 'Connect $99 a month billed annually (1 user)',
  },
]

const cols: { key: keyof Omit<Tool, 'name' | 'href'>; label: string }[] = [
  { key: 'rules', label: 'How commission is set' },
  { key: 'split', label: 'When it is earned and who gets it' },
  { key: 'payroll', label: 'Reports and payroll' },
  { key: 'plan', label: 'Plan and published price' },
]

const faqs = [
  {
    question: 'Which field service software tracks technician commissions?',
    answer:
      'Workiz (Performance pay on Pro and Ultimate), FieldPulse (per-invoice commission), FieldEdge (Premier and Elite), ServiceTitan (Core), GorillaDesk (Pro and Growth) and QuoteIQ (Sales Tracker on Max) document it. Kickserv has an Allocations widget for revenue sharing. Housecall Pro and Jobber document payroll tools rather than commission rules in our sources.',
  },
  {
    question: 'Can I pay commission on gross margin instead of sales?',
    answer:
      'FieldPulse can: its default can be a percentage of gross sales, a percentage of gross margin or a flat amount, and margin needs unit costs on line items. Workiz lets you set flat or percentage rules by job type or service. GorillaDesk and QuoteIQ work from invoice amounts.',
  },
  {
    question: 'Is commission earned when the job is done or when the customer pays?',
    answer:
      'It depends on the tool. Workiz says commissions are calculated as soon as a job is marked completed. GorillaDesk calculates from paid invoice line items, and QuoteIQ counts revenue once an invoice is marked Paid. FieldPulse adjusts percentage commissions at payment when card fee recovery is on.',
  },
  {
    question: 'Can two technicians split a commission?',
    answer:
      'Workiz lets you split commissions between team members. FieldPulse can pay the commission to everyone assigned to the work order and splits it equally among them, and it can also pay the customer’s assigned rep instead of the record author.',
  },
  {
    question: 'Does commission software pay my technicians?',
    answer:
      'Usually not. QuoteIQ says recording a payout does not move money; you pay through your own payroll or bank. Workiz exports commission reports for payroll. ServiceTitan lists configurable payroll in Core, and Housecall Pro sells a Payroll add-on without a published price.',
  },
  {
    question: 'How much does technician commission software cost?',
    answer:
      'GorillaDesk includes commission tracking from Pro, $99 a month for the first route. QuoteIQ’s Sales Tracker needs Max at $699.99 a month for 20 users. Workiz, FieldPulse, FieldEdge and ServiceTitan are quote only, so ask for the plan that includes commissions in writing.',
  },
]

const sources = [
  { name: 'Workiz pricing plans (Performance pay on Pro and Ultimate)', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-12-02' },
  { name: 'Workiz commission management (rules, splits, export)', url: 'https://www.workiz.com/features/commision-management/', checked: '2026-12-02' },
  { name: 'FieldPulse help: setting up invoice-level commission', url: 'https://help.fieldpulse.com/en/articles/1229248-automatic-commission-calculations', checked: '2026-12-02' },
  { name: 'FieldPulse help: flat-rate job commissions (Pricebook, Sales Suite add-on)', url: 'https://help.fieldpulse.com/payments/commissions/flat-rate-job-commissions', checked: '2026-12-02' },
  { name: 'FieldPulse pricing (seat-based quote)', url: 'https://www.fieldpulse.com/pricing', checked: '2026-12-02' },
  { name: 'FieldEdge pricing (Performance & Commission on Premier and Elite)', url: 'https://fieldedge.com/pricing/', checked: '2026-12-02' },
  { name: 'ServiceTitan pricing (payroll and commission tracking in Core)', url: 'https://www.servicetitan.com/pricing', checked: '2026-11-24' },
  { name: 'GorillaDesk training: commission tracking', url: 'https://gorilladesk.com/academy/gorilladesk-training/add-ons/commission-tracking/', checked: '2026-12-02' },
  { name: 'GorillaDesk plan comparison (commission tracking and time clocking)', url: 'https://gorilladesk.com/pricing/compare/', checked: '2026-12-02' },
  { name: 'QuoteIQ Sales Tracker (commission basis, Max plan)', url: 'https://myquoteiq.com/features/sales-tracker/', checked: '2026-12-02' },
  { name: 'QuoteIQ pricing (plans and users)', url: 'https://myquoteiq.com/pricing/', checked: '2026-12-02' },
  { name: 'Kickserv help: new jobs page (Allocations widget, updated September 3, 2025)', url: 'https://help.kickserv.com/article/103-new-kickserv-jobs-page', checked: '2026-12-02' },
  { name: 'Kickserv pricing', url: 'https://www.kickserv.com/pricing', checked: '2026-12-02' },
  { name: 'Housecall Pro pricing (plans, Payroll add-on)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'Housecall Pro help: how to run payroll using time tracking', url: 'https://help.housecallpro.com/en/articles/8594391-how-to-run-payroll-using-time-tracking', checked: '2026-11-26' },
  { name: 'Housecall Pro help: using job costing (commissions as a cost)', url: 'https://help.housecallpro.com/en/articles/6536636-using-job-costing', checked: '2026-11-23' },
  { name: 'Markate pricing (base price and add-ons, no commission feature listed)', url: 'https://www.markate.com/pricing', checked: '2026-12-02' },
  { name: 'Markate pricing (payroll reports in the base plan)', url: 'https://www.markate.com/pricing', checked: '2026-11-29' },
  { name: 'Jobber pricing (Gusto integration from Connect)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function TechnicianCommissionSoftwarePage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="guides/technician-commission-software"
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
            Technician commission software: <span className="text-orange-400">who calculates it, and on which plan</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Ten field service tools checked against their own pricing, product and help pages between November
            19 and December 2, 2026: how commission is set, when it is earned, how splits work and how payouts
            reach payroll.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            Six of the ten field service tools we checked document commission tracking, and the plan decides
            whether you get it. <strong>Workiz</strong> puts Performance pay, with flat or percentage rules and split commissions,
            on Pro and Ultimate. <strong>FieldPulse</strong> calculates commission on each invoice as a share of
            sales, a share of margin or a flat amount. <strong>GorillaDesk</strong> tracks commission per line
            item from Pro ($99 a month for the first route), and <strong>QuoteIQ</strong>&rsquo;s Sales Tracker
            is on Max ($699.99 a month). <strong>FieldEdge</strong> (Premier and Elite) and{' '}
            <strong>ServiceTitan</strong> (Core) are quote only. Housecall Pro and Jobber document payroll tools,
            not commission rules, in our sources.
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="what">What commission software in field service does</h2>
          <p>
            Commission software works out what each technician or sales rep earns on the work they sell or
            complete, so nobody rebuilds it in a spreadsheet at the end of the pay period. The vendors we checked
            describe five building blocks:
          </p>
          <ul>
            <li><strong>The basis</strong>: a percentage of the sale, a percentage of the margin, or a flat amount per job or item (often called a spiff).</li>
            <li><strong>Who earns it</strong>: the person who wrote the estimate, the technicians on the job, or the rep assigned to the customer.</li>
            <li><strong>When it is earned</strong>: when the job is marked complete, or only when the customer pays.</li>
            <li><strong>Splits</strong>: how one commission is shared when two technicians work the same job.</li>
            <li><strong>The hand-off</strong>: a commission report, a payroll export, or payroll inside the same tool.</li>
          </ul>
          <p>
            This guide covers commission only. Hours and timesheets are in our{' '}
            <Link href="/guides/contractor-time-tracking-software" className={A}>contractor time tracking</Link>{' '}
            guide, commission as a cost of the job is in the{' '}
            <Link href="/guides/job-costing-software-for-contractors" className={A}>job costing</Link> guide, and
            technician scorecards are in the{' '}
            <Link href="/guides/field-service-reporting-software" className={A}>field service reporting</Link>{' '}
            guide.
          </p>
        </div>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Commission features compared by tool</h2>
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
          <h2 id="tools">Commission tools, one by one</h2>

          <h3>Workiz</h3>
          <p>
            Workiz calls it Performance pay. Its commission page says you can create flat-rate or
            percentage-based rules by job type, service category or specific service, set different rates by
            service type, tech role or business unit, reward upsells and add-on services, and split commissions
            between team members. Commissions are calculated as soon as a job is marked completed, technicians can
            see their own earnings in the mobile app, and reports export for payroll with a breakdown by employee,
            job and rule. Its pricing page lists Performance pay on Pro and Ultimate, not Standard, and every plan
            is &ldquo;Request pricing&rdquo;. See <Link href="/pricing/workiz" className={A}>Workiz pricing</Link>.
          </p>

          <h3>FieldPulse</h3>
          <p>
            FieldPulse calculates commission on each estimate or invoice. The company default can be a percentage
            of gross sales, a percentage of gross margin (which needs unit costs on line items) or a flat dollar
            amount, and each eligible team member can have a custom rate. The commission goes to the record
            author by default, or to everyone assigned to the work order, split equally, or to the customer&rsquo;s
            assigned rep, and it can be edited on the record&rsquo;s Cost Basis tab. A setting decides whether
            commission is figured before or after discounts, and percentage commissions are adjusted at payment
            when card fee recovery is on. A fixed commission on a flat-rate job needs the Pricebook, part of the
            Sales Suite add-on. FieldPulse prices by seat on a quote. See{' '}
            <Link href="/pricing/fieldpulse" className={A}>FieldPulse pricing</Link>.
          </p>

          <h3>FieldEdge and ServiceTitan</h3>
          <p>
            <strong>FieldEdge</strong>&rsquo;s pricing page lists Performance &amp; Commission on Premier and
            Elite, not Select, and all three plans are &ldquo;Request Pricing&rdquo;. <strong>ServiceTitan</strong>{' '}
            lists commission tracking and configurable payroll in its Core package; it is quote only and priced
            by users. Neither page explains how rules or splits work, so ask for a demo of a real pay period. See{' '}
            <Link href="/pricing/fieldedge" className={A}>FieldEdge pricing</Link> and{' '}
            <Link href="/pricing/servicetitan" className={A}>ServiceTitan pricing</Link>.
          </p>

          <h3>GorillaDesk</h3>
          <p>
            GorillaDesk&rsquo;s Commission Tracking lets you assign a percentage or a set amount to each line
            item, for each user, and reports commission calculated from paid invoice line items. Its training page
            says it is on the Pro plan and only Superadmin users can open it; its plan comparison shows it on Pro
            and Growth. Time Clocking, for payroll-ready time entries, is on the same two plans. Pro starts at $99
            a month for the first route, billed monthly. See{' '}
            <Link href="/pricing/gorilladesk" className={A}>GorillaDesk pricing</Link>.
          </p>

          <h3>QuoteIQ</h3>
          <p>
            QuoteIQ&rsquo;s Sales Tracker multiplies each rep&rsquo;s revenue from paid invoices by the commission
            percentage set in their employee profile, and shows what each rep earned, what is still due and what
            you have paid. Recording a payout keeps the history but does not move money; you still pay through
            your own payroll or bank. The Sales Tracker is on Max only, $699.99 a month for 20 users. See{' '}
            <Link href="/pricing/quoteiq" className={A}>QuoteIQ pricing</Link>.
          </p>

          <h3>Kickserv, Housecall Pro, Markate and Jobber</h3>
          <p>
            <strong>Kickserv</strong>&rsquo;s jobs page has an Allocations widget for revenue sharing and
            commission arrangements that calculates percentages, with an optional fixed amount withheld for the
            business; its help article does not say which plan includes it. <strong>Housecall Pro</strong>{' '}
            counts commissions as a job cost in job costing and sells a Payroll add-on, without a published
            price, that can sync tracked hours. <strong>Markate</strong> includes payroll reports with time and
            wages per employee but lists no commission feature. For <strong>Jobber</strong>, our sources cover a
            Gusto payroll integration from Connect but not commission rules, so ask Jobber to show it.
          </p>

          <h2 id="when-earned">Paid on completion or on payment: check this first</h2>
          <p>
            The tools differ on when a commission counts. Workiz calculates it when a job is marked completed.
            GorillaDesk works from paid invoice line items, and QuoteIQ counts revenue once an invoice is marked
            Paid. FieldPulse calculates on the estimate or invoice and adjusts percentage commissions at payment
            when card fee recovery is on. If you only want to pay on money collected, or you take back commission
            on refunds, test that exact case in the demo; none of the pages we read describes clawbacks.
          </p>

          <h2 id="choose">How to choose</h2>
          <ul>
            <li><strong>Commission on margin, not sales</strong>: FieldPulse, with unit costs on line items.</li>
            <li><strong>Rules by service, role or upsell, with splits</strong>: Workiz Pro or Ultimate.</li>
            <li><strong>Simple per-item commission at a published price</strong>: GorillaDesk Pro, $99 a month for the first route.</li>
            <li><strong>Sales rep commission on cash collected</strong>: QuoteIQ Max, $699.99 a month.</li>
            <li><strong>Commission and payroll in one larger system</strong>: ServiceTitan Core or FieldEdge Premier, both by quote.</li>
          </ul>
          <p>
            Before you sign, run one real pay period in a trial or demo: a job split between two technicians, an
            upsell, a discount and a card payment, then export the report your payroll needs. Compare the plans
            in our <Link href="/pricing" className={A}>field service software pricing</Link> guide. How we check
            vendors is on <Link href="/how-we-review" className={A}>how we review</Link>.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            If commissions drive your pay plan, pick the tool by how it calculates them, not only by price.
            FieldPulse handles margin-based commission, Workiz Pro adds rules by service and splits, and GorillaDesk
            Pro is the lowest published price with per-item commission. Check whether commission is earned on
            completion or on payment before you switch.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/guides/contractor-time-tracking-software" className="text-orange-600 hover:text-orange-800">Time tracking →</Link>
            <Link href="/guides/job-costing-software-for-contractors" className="text-orange-600 hover:text-orange-800">Job costing →</Link>
            <Link href="/guides/field-service-reporting-software" className="text-orange-600 hover:text-orange-800">Reporting →</Link>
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
