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
 * /guides/contractor-texting-software: targets "contractor texting software", "field service texting
 * software", "two-way texting for contractors" and "appointment reminder texts for service businesses".
 * No GSC data for this topic yet.
 *
 * Scope: business texting inside field service software: automated reminders and on-my-way texts,
 * two-way texting, business texting numbers, per-text fees and included allowances, and which plan or
 * add-on includes each. Marketing campaigns stay on /guides/field-service-crm-software and AI call
 * answering on /guides/ai-answering-service-for-contractors; both are linked.
 *
 * Checked: the site's verified pricing, compare and guide pages (dates in `sources`, 2026-11-19 to
 * 2026-11-30), plus six vendor pages fetched once each on 2026-11-30: Housecall Pro help (texting number;
 * SMS job reminders), ServiceM8 help (Two-Way SMS), Kickserv help (reminders), QuoteIQ ClientHub and
 * Service Fusion ServiceCall.ai. Jobber, Housecall Pro marketing-site, Workiz help and ServiceTitan
 * facts reuse the site's verified pages.
 *
 * Conflicts, stated on the page: FieldEdge MarketingEdge below Elite read "No" on 2026-11-24 and "Call for
 * Pricing" on 2026-11-30 (newer used); Kickserv's reminders article (last updated August 10, 2023) names
 * an older "Lite" plan while its pricing page lists reminders on Start (pricing page used for the plan);
 * Service Autopilot's Elite card lists two-way texting while its chart marks it "Call for Pricing".
 *
 * Deliberately not used: Housecall Pro Campaigns tier prices and limits (unclear whether add-on prices),
 * Workiz help-center texting details (seen only in search snippets), a ServiceM8 "free to activate" line
 * seen only in a snippet, QuoteIQ's statements about other vendors, time-limited offers, vendors'
 * statements about texting laws, review sites and ratings. Worked costs are arithmetic on published
 * prices. Nothing tested hands-on.
 */

const PATH = '/guides/contractor-texting-software'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Contractor Texting Software: Two-Way Texts, Numbers and Fees (2026)'
const DESCRIPTION =
  'Customer reminders, on-my-way texts, two-way texting, business numbers and per-text fees in 12 field service tools, and which plan or add-on includes each.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'guides/contractor-texting-software',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'Contractor texting software', href: PATH },
]

type Tool = {
  name: string
  automated: string
  twoWay: string
  number: string
  fees: string
}

const tools: Tool[] = [
  {
    name: 'ServiceM8',
    automated: 'Automatic on-my-way SMS with an ETA, arrival tracking and reminders on every plan, including Free ($0, 1 user, 30 jobs a month)',
    twoWay: 'Two-Way SMS: each text carries a “Reply here” link to a web portal; replies land in the job diary (plan not stated)',
    number: 'Not documented for texts; ServiceM8 Phone for calls from $19 a month, extra numbers $5',
    fees: '10¢ a text on Free; included on paid plans from Starter ($29)',
  },
  {
    name: 'Jobber',
    automated: 'Automated client reminders from Connect ($99, 1 user, billed annually)',
    twoWay: 'Two-way text messaging from Grow ($149, 1 user, billed annually)',
    number: 'No business phone system documented',
    fees: 'Not published',
  },
  {
    name: 'Housecall Pro',
    automated: 'Text when a job is scheduled and when the tech taps On my way; SMS job reminders (off by default, 160 characters max)',
    twoWay: 'Replies go to the Customer Inbox',
    number: 'Custom texting number on all plans after business registration; cannot be changed once chosen',
    fees: 'Not published; Voice (calls) is an add-on from $45 a month plus overages',
  },
  {
    name: 'Workiz',
    automated: 'On My Way texts with live location and ETA (plan not stated); 5, 10 or 30 automations by plan',
    twoWay: '2-way texting on Standard, Pro and Ultimate',
    number: 'Phone system and call flows on every plan; Genius Phone sold separately',
    fees: 'Not published; plans are request pricing; its Terms cover phone usage charges and auto-refill',
  },
  {
    name: 'GorillaDesk',
    automated: 'Email and SMS automations on every plan from Basic ($49 for the first route)',
    twoWay: 'Incoming texts are free',
    number: 'Local number $5 a month, forwards to your main line',
    fees: 'Prepaid credits: $50 for 1,000, $100 for 2,500, $200 for 8,000; credits never expire',
  },
  {
    name: 'QuoteIQ',
    automated: 'Email and text automation from Pro ($199.99, 4 users); On The Way texts from the schedule',
    twoWay: 'ClientHub two-way texting with photos and PDFs on Pro, Elite and Max',
    number: 'One ClientHub business number for calls and texts; pick three area codes; most ready within a business day',
    fees: 'Not published on the ClientHub page',
  },
  {
    name: 'Kickserv',
    automated: 'Automated email and text reminders from Start ($60, 5 users), sent 48 hours ahead',
    twoWay: 'Not documented',
    number: 'Not documented',
    fees: 'Not published',
  },
  {
    name: 'Service Fusion',
    automated: 'Text message alerts on Starter ($220, unlimited users, billed annually)',
    twoWay: 'Integrated voice and text from Plus ($339)',
    number: 'ServiceCall.ai add-on: local or toll-free numbers you can advertise as “text or call”; billed per user, price not published',
    fees: 'Not published',
  },
  {
    name: 'FieldEdge',
    automated: 'Integrated SMS texting on Select, Premier and Elite; automated ETA notifications by text, call or email',
    twoWay: 'MarketingEdge (email, two-way texting, forms, campaigns) included on Elite; call for pricing on Select and Premier',
    number: 'Not documented',
    fees: 'Not published; all plans are request pricing',
  },
  {
    name: 'Synchroteam',
    automated: 'Email notifications free; text notifications use credits',
    twoWay: 'Not documented',
    number: 'Not documented',
    fees: '10 free test credits; 50 for $12, 500 for $90, 2,000 for $180 (USD); one credit per 160 characters',
  },
  {
    name: 'FieldRoutes',
    automated: 'Automated communication and reminders on Growth and Corporate',
    twoWay: 'Not documented',
    number: 'Not documented',
    fees: '$0.05 per 160 characters, minimum $0.05 a message, as of December 1, 2023 and subject to revision; email $0.00',
  },
  {
    name: 'Fergus',
    automated: 'SMS alerts and reminders, listed for both plans',
    twoWay: 'Not documented',
    number: 'Not documented',
    fees: '$15 for 100 texts',
  },
]

const cols: { key: keyof Omit<Tool, 'name'>; label: string }[] = [
  { key: 'automated', label: 'Reminders and on-my-way texts' },
  { key: 'twoWay', label: 'Two-way texting' },
  { key: 'number', label: 'Business number' },
  { key: 'fees', label: 'Text fees and allowances' },
]

const faqs = [
  {
    question: 'What is contractor texting software?',
    answer:
      'It is the texting built into a field service tool: automatic appointment reminders, a text when the technician is on the way, and a shared inbox where customers can reply. Some tools include it in every plan, some put two-way texting on a higher plan, and some charge per text or sell a business number as an add-on.',
  },
  {
    question: 'Which field service software includes two-way texting on every plan?',
    answer:
      'Workiz lists 2-way texting on Standard, Pro and Ultimate, all request pricing. Housecall Pro’s help center says a texting number is available on all plans once you register, and customer replies go to its Customer Inbox. Jobber starts two-way texting on Grow ($149 a month billed annually), QuoteIQ on Pro ($199.99) and Service Fusion on Plus ($339 billed annually).',
  },
  {
    question: 'Which tools charge per text message?',
    answer:
      'FieldRoutes lists $0.05 per 160 characters in its Terms. GorillaDesk sells prepaid credits from $50 for 1,000 plus a $5 a month number, Synchroteam sells credit bundles from $12 for 50, and Fergus lists $15 for 100 texts. ServiceM8 charges 10¢ a text on its free plan and includes texts on paid plans. Most other tools do not publish a per-text price.',
  },
  {
    question: 'Do I get a separate business number for texting?',
    answer:
      'It depends on the tool. Housecall Pro gives you a randomly generated number in an area code you choose after you register your business, and it cannot be changed later. QuoteIQ’s ClientHub gives one number for calls and texts from Pro. GorillaDesk sells a local number for $5 a month, and Service Fusion sells numbers through its ServiceCall.ai add-on.',
  },
  {
    question: 'How long can a reminder text be?',
    answer:
      'Housecall Pro caps SMS job reminders at 160 characters, including variables. Synchroteam uses one credit per 160 characters, and FieldRoutes bills in 160-character steps, so a 200-character text costs $0.10 there. Keeping reminders short keeps them in one message.',
  },
  {
    question: 'Do I need to register my business before texting customers?',
    answer:
      'Some vendors require it. Housecall Pro says every organization must complete a registration process before choosing a custom texting number, and asks for your legal name, address and EIN. Ask each vendor what it needs from you, and check the texting rules that apply to your business.',
  },
]

const sources = [
  { name: 'ServiceM8 pricing (on-my-way texts on every plan; 10¢ texts on Free)', url: 'https://www.servicem8.com/us/pricing', checked: '2026-11-24' },
  { name: 'ServiceM8 help: how to use Two-Way SMS', url: 'https://support.servicem8.com/hc/en-us/articles/360001171696-How-to-use-ServiceM8-s-Two-Way-SMS', checked: '2026-11-30' },
  { name: 'ServiceM8 Phone (plans, extra numbers)', url: 'https://www.servicem8.com/us/phone', checked: '2026-11-24' },
  { name: 'Jobber pricing (reminders on Connect, two-way texting on Grow)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
  { name: 'Housecall Pro help: texting number', url: 'https://help.housecallpro.com/en/articles/887351-texting-number', checked: '2026-11-30' },
  { name: 'Housecall Pro help: setting up SMS job reminders', url: 'https://help.housecallpro.com/en/articles/8688152-setting-up-sms-job-reminders', checked: '2026-11-30' },
  { name: 'Housecall Pro help: customer notifications overview', url: 'https://help.housecallpro.com/en/articles/357613-customer-notifications-overview', checked: '2026-11-24' },
  { name: 'Housecall Pro help: using the customer portal (messages need a custom SMS number)', url: 'https://help.housecallpro.com/en/articles/8448657-using-the-customer-portal', checked: '2026-11-26' },
  { name: 'Housecall Pro help: Voice FAQs (pricing)', url: 'https://help.housecallpro.com/en/articles/6666356-voice-faqs', checked: '2026-11-21' },
  { name: 'Housecall Pro pricing (add-ons listed without prices)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'Workiz pricing plans (2-way texting and phone system on every plan)', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-11-24' },
  { name: 'Workiz Terms of Service (phone usage charges)', url: 'https://www.workiz.com/terms-and-conditions/', checked: '2026-11-24' },
  { name: 'Workiz for locksmiths (On My Way texts)', url: 'https://www.workiz.com/industries/locksmiths/', checked: '2026-11-21' },
  { name: 'GorillaDesk pricing (SMS automations, texting number and credits)', url: 'https://gorilladesk.com/pricing/', checked: '2026-11-25' },
  { name: 'QuoteIQ ClientHub (business number, two-way texting, plans)', url: 'https://myquoteiq.com/features/clienthub/', checked: '2026-11-30' },
  { name: 'QuoteIQ pricing (plans, users, text automation)', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
  { name: 'Kickserv pricing (reminders on Start)', url: 'https://www.kickserv.com/pricing', checked: '2026-11-24' },
  { name: 'Kickserv help: reminders (48 hours, email and text)', url: 'https://help.kickserv.com/article/34-reminders', checked: '2026-11-30' },
  { name: 'Service Fusion pricing (text alerts on Starter, voice and text on Plus)', url: 'https://www.servicefusion.com/pricing', checked: '2026-11-24' },
  { name: 'Service Fusion ServiceCall.ai (numbers, porting, minutes)', url: 'https://www.servicefusion.com/servicecall-call-tracker', checked: '2026-11-30' },
  { name: 'Service Fusion help: upgrading and adding add-ons (ServiceCall.ai per user)', url: 'https://servicefusion.zendesk.com/hc/en-us/articles/38056443351053-Upgrading-your-Service-Fusion-Subscription-and-Adding-Add-ons', checked: '2026-11-24' },
  { name: 'FieldEdge pricing (SMS texting, MarketingEdge)', url: 'https://fieldedge.com/pricing/', checked: '2026-11-30' },
  { name: 'FieldEdge scheduling and dispatching (ETA notifications)', url: 'https://fieldedge.com/field-service-software/scheduling-and-dispatching/', checked: '2026-11-24' },
  { name: 'Synchroteam pricing (plans)', url: 'https://www.synchroteam.com/pricing.php', checked: '2026-11-28' },
  { name: 'Synchroteam notifications (SMS credit bundles)', url: 'https://www.synchroteam.com/extension-notifications.php', checked: '2026-11-28' },
  { name: 'FieldRoutes pricing (Growth and Corporate features)', url: 'https://www.fieldroutes.com/company/pricing', checked: '2026-11-28' },
  { name: 'FieldRoutes Terms of Service (usage-based charges)', url: 'https://www.fieldroutes.com/terms-of-service', checked: '2026-11-28' },
  { name: 'Fergus US pricing (SMS alerts and reminders)', url: 'https://fergus.com/us/pricing/', checked: '2026-11-25' },
  { name: 'Markate pricing (business number and SMS add-ons)', url: 'https://www.markate.com/pricing', checked: '2026-11-29' },
  { name: 'FieldPulse Engage (phone and texting add-on)', url: 'https://www.fieldpulse.com/features/engage', checked: '2026-11-24' },
  { name: 'Service Autopilot pricing (plans and chart)', url: 'https://www.serviceautopilot.com/pricing/', checked: '2026-11-29' },
  { name: 'ServiceTitan help: text and email dispatch notifications', url: 'https://help.servicetitan.com/docs/enable-text-and-email-dispatch-notifications', checked: '2026-11-24' },
  { name: 'ServiceTitan pricing (packages)', url: 'https://www.servicetitan.com/pricing', checked: '2026-11-24' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function ContractorTextingSoftwarePage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="guides/contractor-texting-software"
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
            Contractor texting software: <span className="text-orange-400">who includes it, and who charges per text</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Twelve field service tools checked against their own pricing pages and help centers in November
            2026: reminders, on-my-way texts, two-way texting, business numbers and what each text costs.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="November 2026">
          <p>
            Most field service tools send automatic reminders, but two-way texting and per-text pricing vary.{' '}
            <strong>Workiz</strong> lists 2-way texting on every plan, and <strong>Housecall Pro</strong> gives
            every plan a texting number once you register your business. <strong>Jobber</strong> adds reminders
            on Connect ($99 a month billed annually) and two-way texting on Grow ($149). <strong>ServiceM8</strong>{' '}
            includes texts on paid plans and charges 10¢ each on its free plan. <strong>GorillaDesk</strong>,{' '}
            <strong>FieldRoutes</strong>, <strong>Synchroteam</strong> and <strong>Fergus</strong> publish per-text
            or credit prices, from $0.05 per 160 characters at FieldRoutes to $15 for 100 texts at Fergus.
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="what-it-covers">What this guide covers</h2>
          <ul>
            <li><strong>Automated texts</strong>: appointment reminders and the on-my-way text a technician sends before arriving.</li>
            <li><strong>Two-way texting</strong>: whether customers can reply, and where their replies land.</li>
            <li><strong>Business number</strong>: whether texts come from a dedicated number, and what it costs.</li>
            <li><strong>Fees and allowances</strong>: per-text prices, credit packs, and plans that include texts.</li>
          </ul>
          <p>
            Bulk text and email campaigns are covered in our{' '}
            <Link href="/guides/field-service-crm-software" className={A}>field service CRM software</Link> guide,
            and AI agents that answer calls and texts in our{' '}
            <Link href="/guides/ai-answering-service-for-contractors" className={A}>AI answering service</Link>{' '}
            guide. For dispatch boards and online booking, see{' '}
            <Link href="/guides/field-service-scheduling-software" className={A}>field service scheduling software</Link>.
          </p>
        </div>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Texting features and fees compared</h2>
          <p className={SUB}>
            Documented features and published prices only, not a hands-on test. Prices are per month, as each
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
          <h2 id="included">Texting included in the plan</h2>

          <h3>ServiceM8</h3>
          <p>
            ServiceM8&rsquo;s pricing page lists automatic on-my-way texts with an ETA, client arrival tracking and
            reminders on every plan. Texts cost 10¢ each on the free plan (one user, 30 jobs a month) and are
            included on paid plans from Starter at $29. Its Two-Way SMS adds a &ldquo;Reply here&rdquo; link to
            each message; the customer replies in a web portal, and the reply and any photos go to the job diary,
            with a push notification to the staff member who last texted them. ServiceM8 Phone, from $19 a month,
            is a separate calling plan. See <Link href="/pricing/servicem8" className={A}>ServiceM8 pricing</Link>.
          </p>

          <h3>Jobber</h3>
          <p>
            Jobber&rsquo;s pricing page puts automated client reminders on Connect ($99 a month billed annually for
            one user) and two-way text messaging on Grow ($149). Our sources document no business phone system and
            no per-text price. Its AI Receptionist, which answers calls and texts, is a separate add-on covered in
            our AI answering guide. See <Link href="/pricing/jobber" className={A}>Jobber pricing</Link>.
          </p>

          <h3>Housecall Pro</h3>
          <p>
            Housecall Pro&rsquo;s help center says a texting number is available on all plans once you complete
            registration, which asks for your legal company name, address and EIN. The number is randomly generated
            in an area code you choose and cannot be changed later. Customer replies go to the Customer Inbox, and
            the customer portal&rsquo;s message button only appears once you have the number and are registered.
            Customers get a text when a job is scheduled and when the tech taps On my way, and texts do not go to
            landlines. SMS job reminders are off by default, send at 9:00 AM one day before by default, cover jobs
            but not estimates, and are capped at 160 characters; customers can opt out. No per-text price is
            published. Voice, its calling add-on, is $45 a month for call tracking or $65 for VoIP, plus overages.
            See <Link href="/pricing/housecall-pro" className={A}>Housecall Pro pricing</Link>.
          </p>

          <h3>Workiz</h3>
          <p>
            Workiz lists a phone system, call flows and 2-way texting on Standard, Pro and Ultimate, with 5, 10 or 30
            automations by plan; every plan is request pricing. Its industry pages describe On My Way texts with
            the tech&rsquo;s live location and ETA. Its Terms say some call types are billed at different per-minute
            rates, accounts on auto-refill are charged when funds run out, and phone charges are non-refundable, so
            ask for the texting and calling rates in writing. See{' '}
            <Link href="/pricing/workiz" className={A}>Workiz pricing</Link>.
          </p>

          <h3>QuoteIQ</h3>
          <p>
            QuoteIQ&rsquo;s ClientHub gives each company one business number for calls and texts, with two-way
            texting and photo and PDF attachments up to 5 MB. It is on Pro ($199.99 a month, 4 users), Elite and
            Max, not on Essentials or Beginner. You request a number by naming three area codes, and QuoteIQ says
            most are ready within one business day. Email and text automation also starts on Pro. No per-text
            price is listed on the ClientHub page. See <Link href="/pricing/quoteiq" className={A}>QuoteIQ pricing</Link>.
          </p>

          <h3>Service Fusion, FieldEdge and Kickserv</h3>
          <p>
            <strong>Service Fusion</strong> includes text message alerts on Starter ($220 a month billed annually,
            unlimited users) and integrated voice and text from Plus ($339). Its ServiceCall.ai add-on sells local
            or toll-free numbers you can advertise as &ldquo;text or call&rdquo; numbers; porting an existing
            number typically takes 1 to 4 weeks, and the add-on is billed per user at a price not published.{' '}
            <strong>FieldEdge</strong> lists integrated SMS texting on all three plans and MarketingEdge, with
            two-way texting, as included on Elite and call for pricing on Select and Premier.{' '}
            <strong>Kickserv</strong> lists automated email and text reminders from Start ($60 a month for 5 users);
            its help center says the customer reminder goes out 48 hours ahead by email and text. See{' '}
            <Link href="/pricing/service-fusion" className={A}>Service Fusion</Link>,{' '}
            <Link href="/pricing/fieldedge" className={A}>FieldEdge</Link> and{' '}
            <Link href="/pricing/kickserv" className={A}>Kickserv</Link> pricing.
          </p>

          <h2 id="per-text">Tools that charge per text</h2>
          <p>
            <strong>GorillaDesk</strong> lists email and SMS automations on every plan from Basic ($49 for the first
            route). Texting needs a local number at $5 a month, which forwards to your main line, plus prepaid
            credits for outgoing texts: $50 for 1,000, $100 for 2,500 or $200 for 8,000. Credits never expire, and
            incoming texts are free. See <Link href="/pricing/gorilladesk" className={A}>GorillaDesk pricing</Link>.
          </p>
          <p>
            <strong>FieldRoutes</strong> includes automated communication and reminders on Growth and Corporate. Its
            Terms list texts at $0.05 per 160 characters, with a $0.05 minimum per message, as of December 1, 2023
            and subject to revision; email is $0.00 and usage is billed semi-monthly. See{' '}
            <Link href="/pricing/fieldroutes" className={A}>FieldRoutes pricing</Link> and{' '}
            <Link href="/compare/gorilladesk-vs-fieldroutes" className={A}>GorillaDesk vs FieldRoutes</Link>.
          </p>
          <p>
            <strong>Synchroteam</strong> sends email notifications free and sells text credits in US dollars: 10
            free test credits, then 50 for $12, 500 for $90 or 2,000 for $180, with one credit per 160 characters.
            Its plans are $39 or $64 per user a month billed annually. See{' '}
            <Link href="/pricing/synchroteam" className={A}>Synchroteam pricing</Link>.
          </p>
          <p>
            <strong>Fergus</strong> lists SMS alerts and reminders at $15 for 100 texts on both plans. See{' '}
            <Link href="/pricing/fergus" className={A}>Fergus pricing</Link>.
          </p>

          <h2 id="cost-example">Worked example: 300 texts a month</h2>
          <p>
            Pure arithmetic on published prices, assuming every text is 160 characters or fewer and uses one
            credit:
          </p>
          <ul>
            <li><strong>FieldRoutes</strong>: 300 × $0.05 = $15.</li>
            <li><strong>GorillaDesk</strong>: the smallest pack is 1,000 credits for $50 (5¢ each; credits never expire), plus the $5 a month number, so the first month costs $55 and 300 texts use $15 of the credits.</li>
            <li><strong>ServiceM8</strong>: $0 on paid plans; 300 × 10¢ = $30 on the free plan, though that plan allows only 30 jobs a month.</li>
            <li><strong>Fergus</strong>: 3 × $15 for 100 texts = $45.</li>
            <li><strong>Synchroteam</strong>: the 500-credit bundle at $90 (18¢ each) covers 300 texts, which use $54 of it; the 2,000-credit bundle is $180 (9¢ each).</li>
          </ul>
          <p>
            Longer texts cost more where billing is per 160 characters: at FieldRoutes a 200-character reminder is
            two increments, or $0.10.
          </p>

          <h2 id="others">Other tools</h2>
          <p>
            <strong>Markate</strong> sells a business phone number, bringing your own number and call forwarding at
            $10 a month each, with automated SMS drips at 10¢ per SMS; see{' '}
            <Link href="/pricing/markate" className={A}>Markate pricing</Link>. <strong>FieldPulse</strong> sells
            Engage, a phone and texting add-on with line and license-based pricing it does not publish; see{' '}
            <Link href="/pricing/fieldpulse" className={A}>FieldPulse pricing</Link>.{' '}
            <strong>Service Autopilot</strong>&rsquo;s Elite plan card lists two-way texting, while its comparison
            chart marks the row &ldquo;Call for Pricing&rdquo;, so ask which applies; see{' '}
            <Link href="/pricing/service-autopilot" className={A}>Service Autopilot pricing</Link>.{' '}
            <strong>ServiceTitan</strong> can text or email customers when the first technician is dispatched, and
            its Demand AI package includes voice and SMS agents; its packages are quote only. See{' '}
            <Link href="/pricing/servicetitan" className={A}>ServiceTitan pricing</Link>.
          </p>

          <h2 id="choose">How to choose</h2>
          <ul>
            <li><strong>Two-way texting without a plan upgrade</strong>: Workiz lists it on every plan, and Housecall Pro gives every plan a texting number after registration.</li>
            <li><strong>Predictable text costs</strong>: ServiceM8 includes texts on paid plans; FieldRoutes, GorillaDesk, Synchroteam and Fergus publish per-text or credit prices.</li>
            <li><strong>A dedicated number</strong>: Housecall Pro, QuoteIQ (from Pro) and GorillaDesk ($5 a month) document one; Service Fusion and Markate sell numbers as add-ons.</li>
            <li><strong>Registration and opt-outs</strong>: Housecall Pro requires business registration before texting and lets customers opt out. Ask each vendor what it needs, and check the texting rules that apply to your business.</li>
          </ul>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            Check two things before you buy: which plan unlocks two-way texting, and whether texts are included or
            billed per message. Workiz and Housecall Pro document two-way texting without a plan upgrade, Jobber
            starts it on Grow, and FieldRoutes, GorillaDesk, Synchroteam and Fergus publish what each text costs.
            Ask the rest for their texting fees in writing. Our method is explained on{' '}
            <Link href="/how-we-review" className={A}>how we review</Link>.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/guides/field-service-crm-software" className="text-orange-600 hover:text-orange-800">Field service CRM software →</Link>
            <Link href="/guides/ai-answering-service-for-contractors" className="text-orange-600 hover:text-orange-800">AI answering service →</Link>
            <Link href="/guides/field-service-scheduling-software" className="text-orange-600 hover:text-orange-800">Field service scheduling software →</Link>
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
