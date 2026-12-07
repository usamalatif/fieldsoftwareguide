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
 * /guides/ai-field-service-software: targets "AI field service software", "AI for contractors" and
 * "field service AI features". No GSC data for this topic yet.
 *
 * Scope: AI that field service tools ship inside the software: in-app assistants, AI estimates, AI
 * scheduling and dispatch suggestions, and AI for reviews and marketing, with the plan or price each
 * vendor states. AI receptionists stay on /guides/ai-answering-service-for-contractors (one pointer only).
 *
 * Checked 2026-12-02 (fetched once each): FieldPulse home and Maverick page, Workiz home, QuoteIQ home and
 * pricing, GorillaDesk home and AI agents page, Markate home and Kate AI Estimator page, Zuper home. Jobber,
 * Housecall Pro and ServiceTitan reuse the site's verified pages (getjobber.com, housecallpro.com and
 * servicetitan.com not fetched). QuoteIQ IQ Credits come from its help center via /pricing/quoteiq.
 *
 * Added 2026-12-07: ServiceM8 Office Agent, from ServiceM8's Office Agent announcement (September 2025,
 * read once), its help center getting-started article (read once) and the US pricing page (Office Agent
 * Standard from Starter, Office Agent Pro $39 a month; checked once in the 2026-12-07 price check). The
 * announcement's Early Access wording is dated, so it is attributed to 2025 and not stated as current.
 *
 * Deliberately not used: any time-saved, revenue, close-rate or rating figure; Workiz's time-limited
 * banner; any plan or price for GorillaDesk agents, Markate's estimator, Zuper agents, FieldPulse Operator
 * AI, Workiz Genius add-ons, Housecall Pro CSR AI or ServiceTitan packages (none published); Zuper's AR
 * agent (marked coming soon); claims about AI accuracy; legal or privacy claims about AI calls. Nothing
 * tested hands-on.
 */

const PATH = '/guides/ai-field-service-software'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'AI Field Service Software: What the AI Actually Does (2026)'
const DESCRIPTION =
  'AI estimates, assistants, scheduling and review replies in Jobber, FieldPulse, QuoteIQ, Workiz, ServiceTitan and more: which plan includes each, and the price.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'guides/ai-field-service-software',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'AI field service software', href: PATH },
]

type Tool = {
  name: string
  href: string
  assistant: string
  estimates: string
  scheduling: string
  plan: string
}

const tools: Tool[] = [
  {
    name: 'FieldPulse',
    href: '/pricing/fieldpulse',
    assistant: 'Maverick: drafts customers, jobs, estimates and invoices from typed or spoken requests; each record waits on a card for approval; answers questions on revenue, open invoices and jobs',
    estimates: 'Maverick drafts estimates for review',
    scheduling: 'Maverick finds open times with the right crew during a call',
    plan: 'Maverick included on all plans; Operator AI (AI dispatcher for calls) priced on request; plans not published',
  },
  {
    name: 'QuoteIQ',
    href: '/pricing/quoteiq',
    assistant: 'AI CoPilot edits an estimate or invoice by chat; AI Autopilot; AI reports',
    estimates: 'AI Estimator prices a quote from a photo or a description',
    scheduling: 'Not described as AI on the pages we read',
    plan: 'Listed on every plan ($29.99 to $699.99 a month), metered by IQ Credits; AI Website Builder $34.99 a month below Max',
  },
  {
    name: 'Jobber',
    href: '/pricing/jobber',
    assistant: 'Jobber AI Voice and Chat: admins ask business questions and take actions (voice in the mobile app only)',
    estimates: 'Not documented in the sources we used',
    scheduling: 'Not documented in the sources we used',
    plan: 'Voice and Chat on all plans (from $29 a month billed annually); AI Receptionist $29 a month add-on below Plus',
  },
  {
    name: 'ServiceM8',
    href: '/pricing/servicem8',
    assistant: 'Office Agent: chat or voice from the dashboard or a job; answers questions about your work and prepares actions such as chasing quotes, drafting replies or flagging overdue tasks for you to approve',
    estimates: 'Not documented in the sources we used',
    scheduling: 'Not documented in the sources we used',
    plan: 'Office Agent (Standard) on paid plans from Starter ($29 a month); Office Agent Pro $39 a month on paid plans',
  },
  {
    name: 'Workiz',
    href: '/pricing/workiz',
    assistant: 'Not documented in the sources we used',
    estimates: 'Not documented in the sources we used',
    scheduling: 'Genius Scheduling turns inquiries into scheduled jobs',
    plan: 'Genius Leads and Genius Scheduling on Pro and Ultimate; Genius Answering, Phone and Marketing sold separately; all “Request pricing”',
  },
  {
    name: 'ServiceTitan',
    href: '/pricing/servicetitan',
    assistant: 'Field AI lists multi-modal job assistance and AI job prep',
    estimates: 'Field AI lists AI estimates and presentations',
    scheduling: 'Demand AI lists smart dispatching and online scheduling',
    plan: 'Packages Core, Demand AI, Field AI and MAX; “Get Pricing”, priced by users',
  },
  {
    name: 'Zuper',
    href: '/pricing/zuper',
    assistant: 'Zuper Sense for analytics; Field Agent fills checklists, files photos and writes summaries; Agent Studio',
    estimates: 'Intelligent Quoting builds priced proposals from visit data and pricing rules',
    scheduling: 'Dispatch Assistant recommends a crew for the office to approve; Weather Agent',
    plan: 'No plan or price published',
  },
  {
    name: 'GorillaDesk',
    href: '/pricing/gorilladesk',
    assistant: 'Kong AI operational analyst; SMS, web chat and client portal agents',
    estimates: 'Not documented in the sources we used',
    scheduling: 'Mantis AI route optimizer',
    plan: 'Plan not stated; usage rates of $1.00 per completed static and $1.75 per completed dynamic conversation',
  },
  {
    name: 'Markate',
    href: '/pricing/markate',
    assistant: 'Not documented beyond the estimator and receptionist',
    estimates: 'Kate AI Estimator drafts a quote from job details or job-site photos and suggests add-ons',
    scheduling: 'Not documented in the sources we used',
    plan: 'Estimator usage-based, price on request; Kate AI Receptionist $1 per call, in USD',
  },
  {
    name: 'Housecall Pro',
    href: '/pricing/housecall-pro',
    assistant: 'Not documented in the sources we used',
    estimates: 'Not documented in the sources we used',
    scheduling: 'Not documented in the sources we used',
    plan: 'CSR AI listed as an add-on without a price; plans from $59 a month billed annually',
  },
]

const cols: { key: keyof Omit<Tool, 'name' | 'href'>; label: string }[] = [
  { key: 'assistant', label: 'In-app assistant' },
  { key: 'estimates', label: 'AI estimates' },
  { key: 'scheduling', label: 'AI scheduling and dispatch' },
  { key: 'plan', label: 'Plan and published price' },
]

const faqs = [
  {
    question: 'Which field service software has AI built in?',
    answer:
      'FieldPulse includes its Maverick assistant on all plans, QuoteIQ lists its AI tools on every plan, Jobber offers Jobber AI Voice and Chat on all plans, and ServiceM8 includes its Office Agent on paid plans. Workiz includes Genius Scheduling on Pro and Ultimate, ServiceTitan sells Demand AI and Field AI packages by quote, and Zuper, GorillaDesk and Markate describe AI agents or estimators without plan prices.',
  },
  {
    question: 'Can AI write a quote for a contractor?',
    answer:
      'Several tools say so. QuoteIQ’s AI Estimator prices a quote from a photo or a description, Markate’s Kate AI Estimator drafts one from job details or photos, Zuper’s Intelligent Quoting uses visit data and your pricing rules, FieldPulse’s Maverick drafts estimates for review, and ServiceTitan lists AI estimates in Field AI. Check every AI quote before it goes to a customer.',
  },
  {
    question: 'Is AI in field service software free?',
    answer:
      'Some of it is included in the plan: FieldPulse Maverick on all plans, Jobber AI Voice and Chat on all plans, ServiceM8 Office Agent on paid plans (Office Agent Pro is $39 a month), and Workiz Genius Scheduling on Pro and Ultimate. QuoteIQ includes its AI tools but meters them with IQ Credits, 500 to 8,000 a month by plan, with top-ups from $25 for 2,500. GorillaDesk lists per-conversation rates, and several AI add-ons are priced on request.',
  },
  {
    question: 'Can AI schedule or dispatch jobs?',
    answer:
      'Workiz Genius Scheduling turns inquiries into scheduled jobs on Pro and Ultimate, Zuper’s Dispatch Assistant recommends a crew for the office to approve, FieldPulse’s Maverick finds open times with the right crew, GorillaDesk lists a Mantis AI route optimizer, and ServiceTitan’s Demand AI lists smart dispatching.',
  },
  {
    question: 'Does AI field service software answer phone calls?',
    answer:
      'Many vendors sell an AI receptionist, such as Jobber’s AI Receptionist, Workiz Genius Answering, FieldPulse Operator AI, QuoteIQ’s Virtual Call Team and Markate’s Kate. Our AI answering service guide compares them, so this guide does not repeat it.',
  },
  {
    question: 'Should I choose field service software for its AI?',
    answer:
      'Choose on scheduling, quoting, invoicing and price first, then compare AI. The AI features change often, many are new, and several have no published price, so ask for the plan, usage limits and price of each AI feature in writing.',
  },
]

const sources = [
  { name: 'FieldPulse home (Maverick on all plans, Operator AI)', url: 'https://www.fieldpulse.com/', checked: '2026-12-02' },
  { name: 'FieldPulse Maverick', url: 'https://www.fieldpulse.com/features/maverick', checked: '2026-12-02' },
  { name: 'FieldPulse pricing (seat-based quote; Operator AI priced on request)', url: 'https://www.fieldpulse.com/pricing', checked: '2026-11-24' },
  { name: 'QuoteIQ home (AI Estimator, AI CoPilot)', url: 'https://myquoteiq.com/', checked: '2026-12-02' },
  { name: 'QuoteIQ pricing (AI tools by plan, AI Website Builder add-on)', url: 'https://myquoteiq.com/pricing/', checked: '2026-12-02' },
  { name: 'QuoteIQ help: pricing plans 2026 (IQ Credits)', url: 'https://intercom.help/quoteiq/en/articles/16152075-quoteiq-pricing-plans-2026', checked: '2026-11-28' },
  { name: 'Jobber AI Voice and Chat (help center)', url: 'https://help.getjobber.com/en/articles/jobber-ai-voice-and-chat-beta/', checked: '2026-11-03' },
  { name: 'Jobber pricing (AI Receptionist add-on)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-03' },
  { name: 'ServiceM8 Office Agent announcement (AI assistant, example tasks, Early Access, September 2025)', url: 'https://www.servicem8.com/za/updates/servicem8-office-agent', checked: '2026-12-07' },
  { name: 'ServiceM8 help: how to get started with Office Agent', url: 'https://support.servicem8.com/help-center/servicem8-add-ons/office-agent/how-to-get-started-with-office-agent', checked: '2026-12-07' },
  { name: 'ServiceM8 pricing (Office Agent Standard and Pro, US plans)', url: 'https://www.servicem8.com/us/pricing', checked: '2026-12-07' },
  { name: 'Workiz home (Genius Scheduling, Answering, Marketing)', url: 'https://www.workiz.com/', checked: '2026-12-02' },
  { name: 'Workiz pricing plans (Genius features by plan)', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-11-24' },
  { name: 'ServiceTitan pricing (Core, Demand AI, Field AI, MAX)', url: 'https://www.servicetitan.com/pricing', checked: '2026-11-24' },
  { name: 'ServiceTitan Form 10-K (contracts based on number of users)', url: 'https://www.sec.gov/Archives/edgar/data/1638826/000163882626000028/ttan-20260131.htm', checked: '2026-11-24' },
  { name: 'Zuper home (AI agents)', url: 'https://www.zuper.co/', checked: '2026-12-02' },
  { name: 'GorillaDesk AI agents (agents, usage rates)', url: 'https://gorilladesk.com/features/ai-agents/', checked: '2026-12-02' },
  { name: 'GorillaDesk pricing (plans per route)', url: 'https://gorilladesk.com/pricing/', checked: '2026-11-25' },
  { name: 'Markate Kate AI Estimator', url: 'https://www.markate.com/solutions/kate-ai-estimator', checked: '2026-12-02' },
  { name: 'Markate pricing (Kate AI Receptionist, USD)', url: 'https://www.markate.com/pricing', checked: '2026-11-29' },
  { name: 'Housecall Pro pricing (add-ons listed without prices)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function AiFieldServiceSoftwarePage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="guides/ai-field-service-software"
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
            AI field service software: <span className="text-orange-400">what the AI actually does</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Ten field service tools checked against their own product, pricing and help pages between November 3
            and December 7, 2026: which AI features they ship for quotes, scheduling and the office, on which
            plan, and what is priced.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            Four vendors include an AI assistant in the plan. <strong>FieldPulse</strong> includes Maverick on
            all plans; it drafts jobs, estimates and invoices for you to approve. <strong>QuoteIQ</strong> lists
            its AI Estimator, CoPilot and other AI tools on every plan ($29.99 to $699.99 a month), metered by IQ
            Credits. <strong>Jobber</strong> offers Jobber AI Voice and Chat on all plans (from $29 a month billed
            annually), and <strong>ServiceM8</strong> includes its Office Agent on paid plans from $29 a month,
            with Office Agent Pro at $39 a month. <strong>Workiz</strong> includes Genius Scheduling on Pro and Ultimate, and{' '}
            <strong>ServiceTitan</strong> sells Demand AI and Field AI packages by quote. Zuper, GorillaDesk and
            Markate describe AI agents or estimators without publishing plan prices.
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="what">What AI in field service software does</h2>
          <p>Vendors use the word AI for very different features. The ones they document fall into four groups:</p>
          <ul>
            <li><strong>In-app assistants</strong>: ask a question about your business or ask the assistant to create a record, then approve it.</li>
            <li><strong>AI estimates</strong>: a priced quote drafted from a photo, a description or visit data.</li>
            <li><strong>AI scheduling and dispatch</strong>: suggested times, crews or routes for the office to confirm.</li>
            <li><strong>AI for reviews and marketing</strong>: replies to reviews and automated campaigns.</li>
          </ul>
          <p>
            AI receptionists that answer calls and texts are the fifth group, and the one most vendors charge for
            separately. They are compared in our{' '}
            <Link href="/guides/ai-answering-service-for-contractors" className={A}>AI answering service</Link>{' '}
            guide and not repeated here.
          </p>
        </div>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>AI features compared by tool</h2>
          <p className={SUB}>
            Documented features and published prices only, not a hands-on test of the AI. Prices are as each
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
          <h2 id="assistants">In-app assistants</h2>
          <p>
            <strong>FieldPulse Maverick</strong> works from your live FieldPulse data. You type or say what you
            need, and it drafts customers, jobs, estimates, invoices and other records; each one stops on a card
            you review and approve. It also answers questions about revenue, open invoices and jobs, breaks down
            completed jobs and hours by technician, and can email reports on a schedule. FieldPulse says Maverick
            is included on all plans; its plans are priced by quote. See{' '}
            <Link href="/pricing/fieldpulse" className={A}>FieldPulse pricing</Link>.
          </p>
          <p>
            <strong>Jobber AI Voice and Chat</strong> is on all Jobber plans: admins can ask business questions
            and take actions, with voice in the mobile app only, and other users can use it for product support.
            It is separate from Jobber’s paid AI Receptionist. See{' '}
            <Link href="/pricing/jobber" className={A}>Jobber pricing</Link>.
          </p>
          <p>
            <strong>ServiceM8 Office Agent</strong> is what ServiceM8 calls an AI assistant that handles routine
            admin inside ServiceM8. Its announcement gives chasing quotes, drafting replies and flagging overdue
            tasks as examples, with notifications and suggested actions you approve or decline. Its help center
            says you open it from the Online Dashboard or by tapping Chat on a job in the mobile app, where you
            can speak your request, and that managing tasks needs the Business Owner role. ServiceM8’s US
            pricing page lists Office Agent (Standard) on paid plans from Starter at $29 a month and Office Agent
            Pro at $39 a month. The 2025 announcement said it would reach a limited number of customers first
            through Early Access, so ask whether it is switched on for your account. See{' '}
            <Link href="/pricing/servicem8" className={A}>ServiceM8 pricing</Link>.
          </p>
          <p>
            <strong>QuoteIQ</strong> lists AI CoPilot, which edits an estimate or invoice through chat, AI
            Autopilot and AI reports on every plan. <strong>Zuper</strong> describes Zuper Sense for analytics, a
            Field Agent that fills checklists, files photos and writes job summaries, and Agent Studio for
            building agents, without plan prices. <strong>GorillaDesk</strong> lists Kong AI as an operational
            analyst among its new agents.
          </p>

          <h2 id="estimates">AI estimates</h2>
          <p>
            <strong>QuoteIQ’s AI Estimator</strong> turns a photo or a description of the job into a priced quote,
            and is listed on every plan. <strong>Markate’s Kate AI Estimator</strong> drafts an estimate from job
            details or job-site photos, sends it by text and email and suggests add-ons; Markate calls it
            usage-based and asks you to contact it for pricing. <strong>Zuper’s Intelligent Quoting</strong> builds
            priced proposals from visit data and your pricing rules, and <strong>ServiceTitan’s Field AI</strong>{' '}
            package lists AI estimates and presentations. FieldPulse’s Maverick drafts estimates for approval.
            Whatever the tool, check the price book the AI draws on and review each quote before it is sent. Our{' '}
            <Link href="/guides/field-service-quoting-software" className={A}>quoting software</Link> guide covers
            the rest of quoting.
          </p>

          <h2 id="scheduling">AI scheduling and dispatch</h2>
          <p>
            <strong>Workiz Genius Scheduling</strong> turns inquiries into scheduled jobs and is included on Pro
            and Ultimate, not Standard; Workiz publishes no plan prices. <strong>Zuper’s Dispatch Assistant</strong>{' '}
            recommends the best-fit crew for the office to approve, and its Weather Agent watches conditions.{' '}
            <strong>GorillaDesk</strong> lists Mantis AI as a route optimizer, <strong>FieldPulse Maverick</strong>{' '}
            finds open times with the right crew during a call, and <strong>ServiceTitan’s Demand AI</strong>{' '}
            package lists smart dispatching and online scheduling. For scheduling without AI, see our{' '}
            <Link href="/guides/field-service-scheduling-software" className={A}>scheduling software</Link> and{' '}
            <Link href="/guides/route-optimization-software" className={A}>route optimization</Link> guides.
          </p>

          <h2 id="reviews">AI for reviews and marketing</h2>
          <p>
            QuoteIQ lists AI replies to Google Business Profile reviews on every plan, Workiz sells Genius
            Marketing for automated campaigns separately, and Zuper describes a Reputation Agent that matches
            reviews to customers and jobs. ServiceTitan’s Demand AI lists AI targeting and campaign automation.
            Our <Link href="/guides/contractor-review-management-software" className={A}>review management</Link>{' '}
            guide compares review tools in full.
          </p>

          <h2 id="cost">What the AI costs</h2>
          <ul>
            <li><strong>Included in the plan</strong>: FieldPulse Maverick (all plans), Jobber AI Voice and Chat (all plans), ServiceM8 Office Agent Standard (paid plans from Starter), Workiz Genius Leads and Genius Scheduling (Pro and Ultimate).</li>
            <li><strong>Paid upgrade with a published price</strong>: ServiceM8 Office Agent Pro at $39 a month on paid plans.</li>
            <li><strong>Included but metered</strong>: QuoteIQ’s AI runs on IQ Credits. Its help center lists 500 to 8,000 credits a month by plan, resetting each cycle with no rollover, and top-ups from 2,500 credits for $25; the AI Virtual Call Team uses 125 credits a minute.</li>
            <li><strong>Per use</strong>: GorillaDesk’s AI agents page lists $1.00 per completed static conversation and $1.75 per completed dynamic one, without saying which plans can use them. Markate’s Kate AI Receptionist is $1 per call in USD.</li>
            <li><strong>Add-on or package, price on request</strong>: FieldPulse Operator AI, Workiz Genius Answering, Phone and Marketing, ServiceTitan Demand AI and Field AI, Housecall Pro CSR AI, Markate’s estimator and Zuper’s agents.</li>
          </ul>

          <h2 id="choose">How to choose</h2>
          <ul>
            <li><strong>An assistant included in the price</strong>: FieldPulse Maverick, Jobber AI Voice and Chat, or ServiceM8 Office Agent.</li>
            <li><strong>AI quotes from photos</strong>: QuoteIQ’s AI Estimator on every plan, or Markate’s Kate AI Estimator by usage.</li>
            <li><strong>AI help with scheduling</strong>: Workiz Pro or Ultimate, or Zuper’s Dispatch Assistant.</li>
            <li><strong>A large operation buying AI as a package</strong>: ServiceTitan’s Demand AI and Field AI, by quote.</li>
          </ul>
          <p>
            Pick the software for scheduling, quoting, invoicing and price first; AI features change quickly and
            many are new. Ask each vendor for the plan, any usage limit and the price of every AI feature in
            writing, and test it in a{' '}
            <Link href="/guides/field-service-software-free-trial" className={A}>free trial</Link>. How we check
            vendors is on <Link href="/how-we-review" className={A}>how we review</Link>.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            FieldPulse Maverick, Jobber AI Voice and Chat, ServiceM8 Office Agent and QuoteIQ’s AI tools come with the plan, though
            QuoteIQ meters its AI with credits. Workiz puts Genius Scheduling on Pro and Ultimate. Most other AI,
            from ServiceTitan’s packages to Zuper’s agents and the AI receptionists, is priced on request or per
            use, so get the price in writing before you count on it.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/guides/ai-answering-service-for-contractors" className="text-orange-600 hover:text-orange-800">AI answering service →</Link>
            <Link href="/guides/field-service-quoting-software" className="text-orange-600 hover:text-orange-800">Quoting software →</Link>
            <Link href="/guides/field-service-scheduling-software" className="text-orange-600 hover:text-orange-800">Scheduling software →</Link>
            <Link href="/pricing/fieldpulse" className="text-orange-600 hover:text-orange-800">FieldPulse pricing →</Link>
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
