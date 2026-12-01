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
 * /guides/field-service-software-free-trial: targets "field service software free trial", "fsm
 * software free trial" and vendor-trial queries such as "jobber free trial", answered generically
 * across vendors. No GSC data for this topic yet. Free plans stay on /free; setup, onboarding and
 * migration fees stay on /guides/field-service-software-onboarding-costs; contract and renewal terms
 * on /guides/field-service-software-contract-terms. This page covers only how each vendor lets you
 * try before paying: trial length, card requirement, which plan, and what happens when it ends.
 *
 * Facts reuse the site's verified pricing and compare pages (dates in `sources`): Housecall Pro
 * pricing 2026-11-19; Jobber pricing 2026-11-21; ServiceM8, Workiz, FieldEdge, FieldPulse, Service
 * Fusion and ServiceTitan 2026-11-24; Tradify, Fergus, GorillaDesk and ServiceTrade 2026-11-25;
 * QuoteIQ, Synchroteam, Zuper and FieldRoutes 2026-11-28; Markate, PestPac and Service Autopilot
 * 2026-11-29. New fetches 2026-11-30: ServiceM8 help (trial, no card), GorillaDesk help (trial
 * accounts), Kickserv pricing (30 days on each plan) and Commusoft plans (trial named, no terms).
 *
 * Conflicts, handled on the page: Workiz is quote-only yet offers a 7-day no-card trial, so it sits
 * in the trial table, not the demo-only list. Commusoft's plans page says "Start your free trial
 * today" without length or conditions, while most of its pages offer a demo; both stated. GorillaDesk's
 * help article does not mention a card while its pricing page says no card; the pricing page is used.
 * ServiceM8's help says payment details are needed only to continue onto a paid plan; it has a
 * separate free plan, but no page we read says a lapsed trial drops to it, so that is not claimed.
 *
 * Deliberately not used: review sites, third-party trial claims (including Kickserv card claims seen
 * only off-site), search snippets, any extended trial, discount or signup offer (Workiz banner,
 * QuoteIQ countdown), vendor claims about each other and any reason customers switch. Prices are as
 * each vendor prints them. Nothing tested hands-on.
 */

const PATH = '/guides/field-service-software-free-trial'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Field Service Software Free Trials Compared (2026)'
const DESCRIPTION =
  'Trial length, card rules, which plan you get and what happens when it ends, for 12 field service tools, plus the 9 that only offer a demo.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'guides/field-service-software-free-trial',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'Field service software free trials', href: PATH },
]

type Tool = {
  name: string
  href: string
  length: string
  card: string
  plan: string
  ends: string
}

const tools: Tool[] = [
  {
    name: 'Jobber',
    href: '/pricing/jobber',
    length: '14 days',
    card: 'No card required',
    plan: 'Grow plan, full access; add-ons are not available during the trial',
    ends: 'Nothing is deleted if the trial expires before you add billing details',
  },
  {
    name: 'Housecall Pro',
    href: '/pricing/housecall-pro',
    length: '14 days',
    card: 'No card required',
    plan: 'MAX plan, full access',
    ends: 'Data is kept; resume later by adding billing details',
  },
  {
    name: 'ServiceM8',
    href: '/pricing/servicem8',
    length: '14 days',
    card: 'No card to start; payment details only if you continue onto a paid plan',
    plan: 'Paid features (separate from its permanent free plan)',
    ends: 'Not documented beyond the payment step',
  },
  {
    name: 'Tradify',
    href: '/pricing/tradify',
    length: '14 days',
    card: 'No card required (home page)',
    plan: 'All features',
    ends: 'Not documented on the pages we read',
  },
  {
    name: 'Fergus',
    href: '/pricing/fergus',
    length: '14 days',
    card: 'No card required',
    plan: 'Essentials plan',
    ends: 'If you add a card during the trial, no charge until the end of the first calendar month after it',
  },
  {
    name: 'GorillaDesk',
    href: '/pricing/gorilladesk',
    length: '14 days, after the account is approved (usually the same business day)',
    card: 'No card required',
    plan: 'All functions, unlimited usage',
    ends: 'The app prompts you to upgrade; data you added carries over to the paid version',
  },
  {
    name: 'Markate',
    href: '/pricing/markate',
    length: '14 days',
    card: 'No card required',
    plan: 'All features, full access',
    ends: 'Data is not deleted if the trial ends before you enter billing details',
  },
  {
    name: 'Synchroteam',
    href: '/pricing/synchroteam',
    length: '14 days',
    card: 'No card required',
    plan: 'Not stated',
    ends: 'Account is suspended until you add payment details (Terms 5.1)',
  },
  {
    name: 'QuoteIQ',
    href: '/pricing/quoteiq',
    length: '14 days, on every plan',
    card: 'Credit or debit card required',
    plan: 'Only the plan you choose; 250 IQ Credits instead of the plan’s monthly allowance',
    ends: 'Converts to a paid plan unless you cancel first; changing plans during the trial ends it',
  },
  {
    name: 'Kickserv',
    href: '/pricing/kickserv',
    length: '30 days, on Start, Run and Scale',
    card: 'Not documented',
    plan: 'The plan you pick',
    ends: 'Not documented',
  },
  {
    name: 'Workiz',
    href: '/pricing/workiz',
    length: '7 days',
    card: 'No card required',
    plan: 'Not named on the pricing page',
    ends: 'Its Terms of Service say fees become due when the trial ends',
  },
  {
    name: 'Commusoft',
    href: '/pricing/commusoft',
    length: 'Not stated',
    card: 'Not stated',
    plan: 'Not stated',
    ends: 'Not stated; the plans page says “Start your free trial today” with no terms',
  },
]

const cols: { key: keyof Omit<Tool, 'name' | 'href'>; label: string }[] = [
  { key: 'length', label: 'Trial length' },
  { key: 'card', label: 'Card' },
  { key: 'plan', label: 'What you can try' },
  { key: 'ends', label: 'When the trial ends' },
]

const demoOnly: { name: string; href: string; note: string }[] = [
  { name: 'ServiceTitan', href: '/pricing/servicetitan', note: 'No free trial on its pricing, demo or Pro pages; offers a personalized demo and an interactive demo.' },
  { name: 'FieldEdge', href: '/pricing/fieldedge', note: 'Its pricing page says it does not offer a free trial and pairs new members with an onboarding team instead.' },
  { name: 'FieldPulse', href: '/pricing/fieldpulse', note: 'Advertises free demos rather than a free trial on its pricing and comparison pages.' },
  { name: 'Service Fusion', href: '/pricing/service-fusion', note: 'Its pricing page offers a free demo and does not mention a free trial.' },
  { name: 'Zuper', href: '/pricing/zuper', note: 'Home page offers a demo; no trial terms or published prices on the pages we read.' },
  { name: 'FieldRoutes', href: '/pricing/fieldroutes', note: 'Its pricing page says it does not offer a free trial because the software is highly customizable, and offers a demo.' },
  { name: 'PestPac', href: '/pricing/pestpac', note: 'Its home page FAQ says to request a demo; no trial on the pages we checked.' },
  { name: 'ServiceTrade', href: '/pricing/servicetrade', note: 'Offers a demo and a pricing request; no trial on the pages we checked.' },
  { name: 'Service Autopilot', href: '/pricing/service-autopilot', note: 'No free trial on its pricing page; offers a demo, and its FAQ suggests one to choose the right number of licenses.' },
]

const faqs = [
  {
    question: 'Which field service software has a free trial?',
    answer:
      'Of the 21 tools we track, 12 advertise a trial: Jobber, Housecall Pro, ServiceM8, Tradify, Fergus, GorillaDesk, Markate, Synchroteam and QuoteIQ for 14 days, Kickserv for 30 days, Workiz for 7 days, and Commusoft without stating a length. ServiceTitan, FieldEdge, FieldPulse, Service Fusion, Zuper, FieldRoutes, PestPac, ServiceTrade and Service Autopilot offer a demo instead.',
  },
  {
    question: 'Do I need a credit card to start a field service software trial?',
    answer:
      'Usually not. Jobber, Housecall Pro, ServiceM8, Tradify, Fergus, GorillaDesk, Markate, Synchroteam and Workiz say no card is required. QuoteIQ requires a credit or debit card, and its terms say the trial converts to a paid plan unless you cancel before it ends. Kickserv and Commusoft do not say either way.',
  },
  {
    question: 'Does Jobber have a free trial?',
    answer:
      'Yes. Jobber offers a 14-day free trial with full access to the Grow plan and no credit card required. Add-ons are not available during the trial, and its FAQ says nothing is deleted if the trial expires before you add billing details. See our Jobber pricing page for what each plan costs after the trial.',
  },
  {
    question: 'What happens to my data when a free trial ends?',
    answer:
      'It depends on the vendor. Jobber, Housecall Pro and Markate say your data is kept if the trial lapses, and GorillaDesk says it carries over to the paid version. Synchroteam suspends the account until you add payment details. QuoteIQ converts to a paid plan unless you cancel. Tradify, Kickserv and Commusoft do not say, so ask before you enter real customer records.',
  },
  {
    question: 'Which field service software has the longest free trial?',
    answer:
      'Kickserv, with 30 days on each of its Start, Run and Scale plans. Most others give 14 days, and Workiz gives 7. Length is only part of it: check which plan the trial unlocks, since Fergus trials Essentials while Housecall Pro trials MAX.',
  },
  {
    question: 'Is a free trial the same as a free plan?',
    answer:
      'No. A trial gives you a paid plan for a set number of days; a free plan stays free with limits. ServiceM8 has both: a 14-day trial of its paid features and a permanent free plan. Our free field service software page covers the free plans.',
  },
]

const sources = [
  { name: 'Jobber pricing (14-day Grow trial, no card, FAQ on expiry, add-ons not in trial)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
  { name: 'Housecall Pro pricing (14-day MAX trial, no card, data kept)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'ServiceM8 help: free trial and credit card', url: 'https://support.servicem8.com/questions/general/does-servicem8-offer-a-free-trial-and-do-i-need-a-credit-card', checked: '2026-11-30' },
  { name: 'ServiceM8 home (14-day trial)', url: 'https://www.servicem8.com/us', checked: '2026-11-24' },
  { name: 'Tradify home (14-day trial, no credit card)', url: 'https://www.tradifyhq.com/', checked: '2026-11-25' },
  { name: 'Tradify pricing (trial)', url: 'https://www.tradifyhq.com/pricing', checked: '2026-11-25' },
  { name: 'Fergus US pricing (Essentials trial, no card, FAQ on charging)', url: 'https://fergus.com/us/pricing/', checked: '2026-11-25' },
  { name: 'GorillaDesk pricing (14-day trial, no card)', url: 'https://gorilladesk.com/pricing/', checked: '2026-11-25' },
  { name: 'GorillaDesk help: trial accounts explained', url: 'https://intercom.help/gorilladesk/en/articles/431621-trial-accounts-explained', checked: '2026-11-30' },
  { name: 'Markate home (14-day trial, no card)', url: 'https://www.markate.com/', checked: '2026-11-29' },
  { name: 'Markate pricing (FAQ: data on trial expiry)', url: 'https://www.markate.com/pricing', checked: '2026-11-29' },
  { name: 'Synchroteam pricing (14-day trial, no card)', url: 'https://www.synchroteam.com/pricing.php', checked: '2026-11-28' },
  { name: 'Synchroteam Terms and Conditions (section 5.1, trial suspension)', url: 'https://www.synchroteam.com/terms-and-conditions.php', checked: '2026-11-28' },
  { name: 'QuoteIQ pricing (14-day trial, card required)', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
  { name: 'QuoteIQ help: pricing plans 2026 (plan changes during trial, trial credits)', url: 'https://intercom.help/quoteiq/en/articles/16152075-quoteiq-pricing-plans-2026', checked: '2026-11-28' },
  { name: 'QuoteIQ Terms & Conditions (Section 07, Trial Terms)', url: 'https://myquoteiq.com/terms-conditions/', checked: '2026-11-28' },
  { name: 'Kickserv pricing (30 days on Start, Run and Scale)', url: 'https://www.kickserv.com/pricing', checked: '2026-11-30' },
  { name: 'Workiz pricing plans (7-day trial, no card)', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-11-24' },
  { name: 'Workiz Terms of Service v1.9 (fees due at trial end)', url: 'https://www.workiz.com/terms-and-conditions/', checked: '2026-11-24' },
  { name: 'Commusoft plans (“Start your free trial today”, 6 or more staff)', url: 'https://www.commusoft.com/en-us/plans/', checked: '2026-11-30' },
  { name: 'ServiceTitan demo (personalized and interactive demo)', url: 'https://www.servicetitan.com/demo', checked: '2026-11-24' },
  { name: 'ServiceTitan pricing', url: 'https://www.servicetitan.com/pricing', checked: '2026-11-24' },
  { name: 'FieldEdge pricing (no free trial, onboarding team)', url: 'https://fieldedge.com/pricing/', checked: '2026-11-24' },
  { name: 'FieldPulse pricing (free demos)', url: 'https://www.fieldpulse.com/pricing', checked: '2026-11-24' },
  { name: 'Service Fusion pricing (free demo)', url: 'https://www.servicefusion.com/pricing', checked: '2026-11-24' },
  { name: 'Zuper home (demo)', url: 'https://www.zuper.co/', checked: '2026-11-28' },
  { name: 'FieldRoutes pricing (no free trial, demo)', url: 'https://www.fieldroutes.com/company/pricing', checked: '2026-11-28' },
  { name: 'PestPac home page (pricing FAQ, request a demo)', url: 'https://www.pestpac.com/', checked: '2026-11-29' },
  { name: 'ServiceTrade pricing (demo and pricing request)', url: 'https://servicetrade.com/pricing/', checked: '2026-11-25' },
  { name: 'Service Autopilot pricing (demo, FAQ)', url: 'https://www.serviceautopilot.com/pricing/', checked: '2026-11-29' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function FieldServiceSoftwareFreeTrialPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="guides/field-service-software-free-trial"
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
            Field service software free trials: <span className="text-orange-400">what you can try before you pay</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Trial length, card rules, which plan you get and what happens on the last day, for 21 field service
            tools, checked against their own pricing pages, help centers and terms in November 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            Twelve of the 21 tools we track advertise a free trial. Most run <strong>14 days with no card</strong>:
            Jobber (Grow plan), Housecall Pro (MAX), ServiceM8, Tradify, Fergus (Essentials), GorillaDesk, Markate
            and Synchroteam. <strong>Kickserv</strong> gives 30 days, <strong>Workiz</strong> 7 days with no card,
            and <strong>QuoteIQ</strong> 14 days with a card that is charged unless you cancel. Commusoft names a
            trial without terms. Nine tools, including ServiceTitan, FieldEdge and FieldPulse, offer a demo only.
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="trial-vs-demo">Trial, demo or free plan</h2>
          <p>
            A <strong>free trial</strong> lets you sign up and use a paid plan on your own for a set number of days.
            A <strong>demo</strong> is a sales-led walkthrough, sometimes with an interactive tour, and is how most
            quote-only tools work. A <strong>free plan</strong> stays free with limits; those are covered on our{' '}
            <Link href="/free" className={A}>free field service software</Link> page, and setup or migration fees
            after you buy are in the{' '}
            <Link href="/guides/field-service-software-onboarding-costs" className={A}>onboarding costs</Link> guide.
          </p>
        </div>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Free trials compared</h2>
          <p className={SUB}>
            What each vendor documents, not a hands-on test. &ldquo;Not documented&rdquo; means we found nothing
            either way on the vendor&rsquo;s own pages. Sources and check dates are at the end of this page.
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
          <h2 id="which-plan">Which plan the trial actually gives you</h2>
          <p>
            A trial on a higher plan shows features you may not pay for later, and a trial on a lower plan hides
            ones you might need. Check which one you are on:
          </p>
          <ul>
            <li>
              <strong>Jobber</strong> runs its trial on <strong>Grow</strong>, and add-ons are not available during
              it. Core and Connect cost less and include less, so compare the plan you would actually buy on{' '}
              <Link href="/pricing/jobber" className={A}>Jobber pricing</Link>.
            </li>
            <li>
              <strong>Housecall Pro</strong> gives full access to <strong>MAX</strong>, its highest published plan.
              Basic and Essentials lack some MAX features; see{' '}
              <Link href="/pricing/housecall-pro" className={A}>Housecall Pro pricing</Link>.
            </li>
            <li>
              <strong>Fergus</strong> trials <strong>Essentials</strong>, so Professional features such as
              checklists, forms, purchase orders and reporting are not part of it. See{' '}
              <Link href="/pricing/fergus" className={A}>Fergus pricing</Link>.
            </li>
            <li>
              <strong>QuoteIQ</strong> unlocks only the plan you chose. Its help center says any upgrade or
              downgrade during the trial ends the trial and charges your card at once, with no second trial, and
              trials get 250 IQ Credits for AI features rather than the plan&rsquo;s monthly allowance. See{' '}
              <Link href="/pricing/quoteiq" className={A}>QuoteIQ pricing</Link>.
            </li>
            <li>
              <strong>Tradify</strong>, <strong>Markate</strong> and <strong>GorillaDesk</strong> describe full or
              all-feature access. <strong>ServiceM8</strong>&rsquo;s trial covers its paid features and is separate
              from its permanent free plan. <strong>Kickserv</strong> offers 30 days on each of Start, Run and Scale.
            </li>
          </ul>

          <h2 id="trial-ends">What happens when the trial ends</h2>
          <p>
            This is where trials differ most, and it matters if you have already entered real customers and jobs.
          </p>
          <ul>
            <li>
              <strong>Data kept, nothing charged</strong>: Jobber&rsquo;s FAQ says nothing is deleted if the trial
              expires before you add billing details. Housecall Pro says your data is kept and you can resume by
              adding billing details. Markate says your data is not deleted. GorillaDesk prompts you to upgrade and
              says the data you added carries over to the paid version.
            </li>
            <li>
              <strong>Account suspended</strong>: Synchroteam&rsquo;s terms (section 5.1) say an account with no
              payment details at the end of the trial is suspended until you add them.
            </li>
            <li>
              <strong>Charged automatically</strong>: QuoteIQ takes a card up front, and its terms say the trial
              converts to a paid plan if you do not cancel before it expires. Workiz needs no card to start, but its
              Terms of Service say fees become due when the trial ends.
            </li>
            <li>
              <strong>Charged later</strong>: Fergus says that if you add a card during the trial, you are not
              charged until the end of the first calendar month after the trial.
            </li>
            <li>
              <strong>Not documented</strong>: ServiceM8 says payment details are needed only if you continue onto
              a paid plan, without saying what happens to a lapsed trial. Tradify, Kickserv and Commusoft do not say
              on the pages we read. Ask before you import customer lists.
            </li>
          </ul>
          <p>
            Once you pay, cancellation, renewal and data export rules take over. Those are compared in our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms</Link> guide.
          </p>

          <h2 id="demo-only">Tools that offer a demo instead of a trial</h2>
          <p>
            These nine tools ask you to talk to sales. Most are quote-only too, so the demo is also where you get
            a price.
          </p>
          <ul>
            {demoOnly.map((d) => (
              <li key={d.name}>
                <Link href={d.href} className={A}>{d.name}</Link>: {d.note}
              </li>
            ))}
          </ul>
          <p>
            <strong>Workiz</strong> is the exception among quote-only tools: it does not publish prices but does
            offer a 7-day trial with no card. <strong>Commusoft</strong> sits in between: its plans page says
            &ldquo;Start your free trial today&rdquo; without a length or conditions, most of its pages offer a
            demo, and it says it is designed for businesses with 6 or more staff.
          </p>
          <p>
            In a demo, the vendor drives. Ask to see your own job types, not a prepared script, and ask for a
            sandbox or a follow-up session if you need longer.
          </p>

          <h2 id="checklist">What to test during a trial</h2>
          <p>
            A trial goes quickly. These are suggestions for using it well, not a record of our own testing:
          </p>
          <ol>
            <li><strong>Run a real job end to end</strong>: request, quote, schedule, complete on the phone, invoice and take a payment.</li>
            <li><strong>Use the mobile app in the field</strong>, ideally where signal is weak; see our <Link href="/guides/field-service-mobile-app" className={A}>mobile app</Link> and <Link href="/guides/offline-field-service-app" className={A}>offline</Link> guides for what each vendor documents.</li>
            <li><strong>Connect your accounting</strong> and check what syncs; our <Link href="/quickbooks" className={A}>QuickBooks</Link> page and <Link href="/guides/field-service-software-integrations" className={A}>integrations</Link> guide list which plan includes it.</li>
            <li><strong>Import a sample of customers</strong>, not the whole list, until you know what happens to data when the trial ends.</li>
            <li><strong>Add a second user</strong> to see permissions and what a technician can see.</li>
            <li><strong>Note the features you used</strong>, then check they are on the plan you would buy, not only the trial plan.</li>
            <li><strong>Diary the end date</strong>, especially where a card is on file or fees fall due when the trial ends.</li>
          </ol>
          <p>
            For how we read vendor pages and what we do not do, see{' '}
            <Link href="/how-we-review" className={A}>how we review</Link>.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            If you want to try before you pay, most published-price tools give 14 days with no card, Kickserv gives
            30, and QuoteIQ needs a card that is charged unless you cancel. Check which plan the trial unlocks and
            what happens to your data on the last day. For ServiceTitan, FieldEdge, FieldPulse and other quote-only
            tools, plan on a demo instead.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/free" className="text-orange-600 hover:text-orange-800">Free field service software →</Link>
            <Link href="/guides/field-service-software-onboarding-costs" className="text-orange-600 hover:text-orange-800">Onboarding costs →</Link>
            <Link href="/guides/field-service-software-contract-terms" className="text-orange-600 hover:text-orange-800">Contract terms →</Link>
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
