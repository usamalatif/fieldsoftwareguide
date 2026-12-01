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
 * /guides/contractor-phone-system: targets "contractor phone system", "voip for field service" and
 * "phone system for hvac business". No GSC data for this topic yet.
 *
 * Scope: calling inside field service software: VoIP calling, business numbers, call recording, call
 * tracking, caller ID and the customer record on calls, voicemail, routing, porting and minutes, with the
 * plan or add-on price each vendor publishes. Texting stays on /guides/contractor-texting-software and AI
 * answering on /guides/ai-answering-service-for-contractors; both are linked, not repeated.
 *
 * Checked: the site's verified pricing, compare and guide pages (dates in `sources`, 2026-11-19 to
 * 2026-11-30) plus six vendor pages fetched once each on 2026-12-01: ServiceM8 Phone, GorillaDesk VoIP
 * plans article (dated March 26, 2026), Workiz phone system page, FieldPulse Engage, and Markate's
 * Virtual Number and Call Forwarding FAQs. Housecall Pro Voice and ServiceTitan Phones Pro facts reuse the
 * site's verified pages (help.housecallpro.com and servicetitan.com not fetched).
 *
 * Conflicts, stated on the page: GorillaDesk's plans article lists VoIP Basic at $65 "per user" while its
 * VoIP article lists $65 with one number and unlimited users; Workiz's pricing FAQ says the phone system
 * is on all plans while its plan table lists Genius Phone as sold separately; FieldPulse described Engage
 * pricing as line and license-based on 2026-11-24, and the Engage page read 2026-12-01 shows no pricing.
 *
 * Deliberately not used: any call-recording consent or telecom rule, Workiz's time-limited banner, search
 * snippets, Markate's non-US number price, Housecall Pro porting advice (source unclear), FieldRoutes'
 * voicemail usage rate (unclear what it covers), AI answering detail beyond pointers, texting fees, review
 * sites and ratings. Nothing tested hands-on.
 */

const PATH = '/guides/contractor-phone-system'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Contractor Phone System: VoIP in Field Service Software (2026)'
const DESCRIPTION =
  'Which field service tools include a phone system: VoIP calling, business numbers, call recording and call tracking, the plan you need and each add-on price.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'guides/contractor-phone-system',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'Contractor phone system', href: PATH },
]

type Tool = {
  name: string
  href: string
  product: string
  calls: string
  records: string
  price: string
}

const tools: Tool[] = [
  {
    name: 'ServiceM8',
    href: '/pricing/servicem8',
    product: 'ServiceM8 Phone, an add-on that needs a ServiceM8 plan',
    calls: 'Calls on iPhone, iPad or online; rings several staff at once; after-hours calls divert to the on-call team member; voicemail; number porting',
    records: 'Recording and transcription on every phone plan, saved to the job card; caller ID shows the client’s name',
    price: '$19 a month (500 minutes), $32 (500 minutes plus AI Phone Agent), $119 (unlimited); 3¢ a minute over 500; extra numbers $5 a month; unlimited users',
  },
  {
    name: 'Housecall Pro',
    href: '/pricing/housecall-pro',
    product: 'Voice add-on, in two tiers: call tracking, or VoIP with call tracking',
    calls: 'Works in the mobile app; packages from 500 minutes',
    records: 'Not detailed in the sources we used',
    price: 'Call tracking from $45 a month, VoIP with call tracking from $65, plus overages; plans from $59 a month billed annually (Basic, 1 user)',
  },
  {
    name: 'GorillaDesk',
    href: '/pricing/gorilladesk',
    product: 'VoIP plans sold on top of a GorillaDesk plan',
    calls: 'Call forwarding; after-hours calls to voicemail or forwarded; Pro adds an auto-attendant and voicemail drop; technician seats call out from the mobile app only',
    records: 'Calls and recordings link to the customer’s account; Pro keeps recordings 90 days, Growth indefinitely; it identifies existing customers who call',
    price: 'VoIP Basic $65, Pro $95 ($10 call credit), Growth $275 ($25 credit) a month; calls billed from credit; plans article says Basic is “per user”',
  },
  {
    name: 'Workiz',
    href: '/pricing/workiz',
    product: 'Phone system and call flows; Genius Phone listed as sold separately',
    calls: 'Business hours, greeting and ring order; call masking hides customer and tech numbers; tracks each number from lead to job',
    records: 'Every call recorded, summarized and searchable, with transcripts',
    price: 'All plans “Request pricing”; Genius Phone price not published; terms bill some call types at different per-minute rates',
  },
  {
    name: 'FieldPulse',
    href: '/pricing/fieldpulse',
    product: 'Engage, a VoIP phone and messaging add-on',
    calls: 'Calls from the web app, mobile app or a SIP phone; custom call paths and ring order; voicemail across lines; port a number or buy one; numbers by team, technician or lead source',
    records: 'Listen to past calls and add notes; calls, texts and voicemails saved to the customer record',
    price: 'Not published; priced on request (FieldPulse described it as line and license-based)',
  },
  {
    name: 'Service Fusion',
    href: '/pricing/service-fusion',
    product: 'Integrated voice and text on Plus and Pro; ServiceCall.ai call tracking and VoIP add-on',
    calls: 'Buy local or toll-free numbers; porting “typically takes 1-4 weeks”; up to 2,000 minutes per user, pooled across users',
    records: 'Not detailed in the sources we used',
    price: 'Plus $339 a month billed annually (unlimited users); ServiceCall.ai priced per user, amount not published',
  },
  {
    name: 'QuoteIQ',
    href: '/pricing/quoteiq',
    product: 'ClientHub: call and text customers from one business number inside QuoteIQ',
    calls: 'Request a number with three preferred area codes; most numbers ready within one business day',
    records: 'Not documented',
    price: 'On Pro ($199.99 a month, 4 users), Elite ($299.99, 10) and Max ($699.99, 20); not on Essentials or Beginner',
  },
  {
    name: 'Markate',
    href: '/pricing/markate',
    product: 'Business phone number and call forwarding add-ons',
    calls: 'Number used for two-way texts and for Kate AI to answer calls; call forwarding sends calls from your existing line to the Markate number; bring your own Twilio number',
    records: 'Not documented; in-app calling not described in the articles we read',
    price: 'Number $10 a month, bring your own number $10, call forwarding $10, in USD; plan $45.95 a month billed yearly plus $5 per employee',
  },
  {
    name: 'FieldEdge',
    href: '/pricing/fieldedge',
    product: 'Phone integration, not a phone system of its own',
    calls: 'Pulls up caller details from its phone integration; which phone systems it supports is not stated',
    records: 'Outbound call recording on Elite only',
    price: 'All plans “Request Pricing”',
  },
  {
    name: 'ServiceTitan',
    href: '/pricing/servicetitan',
    product: 'Phones Pro, a separate subscription; call booking in every package',
    calls: 'Not detailed in the sources we used',
    records: 'Not detailed in the sources we used',
    price: 'Not published; ServiceTitan says Phones Pro pricing depends on what your business needs; packages priced by users',
  },
]

const cols: { key: keyof Omit<Tool, 'name' | 'href'>; label: string }[] = [
  { key: 'product', label: 'Phone product' },
  { key: 'calls', label: 'Calling features documented' },
  { key: 'records', label: 'Recording and caller ID' },
  { key: 'price', label: 'Plan and published price' },
]

const faqs = [
  {
    question: 'Which field service software has a built-in phone system?',
    answer:
      'Of the tools we checked, ServiceM8 (ServiceM8 Phone), Housecall Pro (Voice), GorillaDesk (VoIP plans), Workiz (phone system and Genius Phone), FieldPulse (Engage), Service Fusion (integrated voice on Plus and Pro, plus ServiceCall.ai) and ServiceTitan (Phones Pro) sell their own calling. QuoteIQ lets you call and text from a business number on Pro and above. Markate sells a business number and call forwarding, and FieldEdge connects to a phone system rather than providing one. Jobber and Kickserv document no business phone system.',
  },
  {
    question: 'How much does a phone system in field service software cost?',
    answer:
      'As each vendor prints them: ServiceM8 Phone is $19, $32 or $119 a month; Housecall Pro Voice starts at $45 a month for call tracking or $65 for VoIP, plus overages; GorillaDesk VoIP is $65, $95 or $275 a month plus calls billed from credit; Markate’s number and call forwarding are $10 a month each. Workiz, FieldPulse, ServiceTitan and Service Fusion’s ServiceCall.ai publish no phone price, and Service Fusion includes integrated voice on Plus ($339 a month billed annually).',
  },
  {
    question: 'Can I keep my existing business phone number?',
    answer:
      'Several vendors document it. ServiceM8 lists number porting on every phone plan, FieldPulse says you can port your number or buy one, and Service Fusion says porting to ServiceCall.ai typically takes 1 to 4 weeks. Markate offers a bring your own number add-on for $10 a month and a call forwarding add-on that forwards your existing line to its number. Ask any vendor how long a port takes and what happens to the number if you leave.',
  },
  {
    question: 'Which tools record calls?',
    answer:
      'ServiceM8 records and transcribes calls on every phone plan and saves them to the job card. Workiz says every call is recorded, summarized and searchable. GorillaDesk keeps recordings for 90 days on VoIP Pro and indefinitely on VoIP Growth. FieldPulse Engage lets you listen to past calls and add notes, and FieldEdge records outbound calls on Elite. None of these pages explains recording consent, so check the rules that apply where you and your customers are before you turn recording on.',
  },
  {
    question: 'Will the customer’s record come up when they call?',
    answer:
      'ServiceM8 says caller identification lets any team member greet clients by name. GorillaDesk says the system identifies a caller who is already a customer and lets you click their name to open the account. FieldEdge pulls up caller details from its phone integration, and FieldPulse saves calls, texts and voicemails to the customer record. Workiz’s phone page does not describe this.',
  },
  {
    question: 'What is the difference between call tracking and a VoIP phone system?',
    answer:
      'Call tracking measures where calls come from, such as which number or ad a customer dialed. A VoIP phone system lets your team make and take business calls through the software. Housecall Pro prices them separately: call tracking from $45 a month and VoIP with call tracking from $65. Workiz says it tracks each number from lead to job, and FieldPulse lets you set numbers by lead source.',
  },
  {
    question: 'Do these phone systems answer calls with AI?',
    answer:
      'Some do as an option. ServiceM8’s $32 and $119 phone plans include its AI Phone Agent, GorillaDesk charges 10¢ per call plus minutes for its VoIP AI agent, and Markate’s Kate AI answers calls to its number. Our AI answering guide compares those and the other vendors’ AI receptionists.',
  },
]

const sources = [
  { name: 'ServiceM8 Phone (plans, minutes, recording, caller ID, porting)', url: 'https://www.servicem8.com/us/phone', checked: '2026-12-01' },
  { name: 'ServiceM8 pricing (plans, users)', url: 'https://www.servicem8.com/us/pricing', checked: '2026-11-24' },
  { name: 'Housecall Pro help: Voice FAQs (pricing, minutes, mobile app)', url: 'https://help.housecallpro.com/en/articles/6666356-voice-faqs', checked: '2026-11-21' },
  { name: 'Housecall Pro pricing (plans, Voice listed as an add-on)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'GorillaDesk help: VoIP plans explained (March 26, 2026)', url: 'https://intercom.help/gorilladesk/en/articles/10304062-voip-plans-explained', checked: '2026-12-01' },
  { name: 'GorillaDesk help: plans and pricing (VoIP by plan, “per user”)', url: 'https://intercom.help/gorilladesk/en/articles/431660-plans-pricing', checked: '2026-11-25' },
  { name: 'GorillaDesk pricing (plans per route)', url: 'https://gorilladesk.com/pricing/', checked: '2026-11-25' },
  { name: 'Workiz phone system (recording, call flows, call masking)', url: 'https://www.workiz.com/features/phone-system/', checked: '2026-12-01' },
  { name: 'Workiz pricing plans (phone system by plan, Genius Phone sold separately, FAQ)', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-11-24' },
  { name: 'Workiz Terms of Service v1.9 (phone usage billing)', url: 'https://www.workiz.com/terms-and-conditions/', checked: '2026-11-24' },
  { name: 'FieldPulse Engage (VoIP, routing, voicemail, porting)', url: 'https://www.fieldpulse.com/features/engage', checked: '2026-12-01' },
  { name: 'FieldPulse pricing (seat-based quote; Engage priced on request)', url: 'https://www.fieldpulse.com/pricing', checked: '2026-11-24' },
  { name: 'Service Fusion pricing (integrated voice and text on Plus and Pro)', url: 'https://www.servicefusion.com/pricing', checked: '2026-11-24' },
  { name: 'Service Fusion help: upgrading and adding add-ons (ServiceCall.ai per user)', url: 'https://servicefusion.zendesk.com/hc/en-us/articles/38056443351053-Upgrading-your-Service-Fusion-Subscription-and-Adding-Add-ons', checked: '2026-11-24' },
  { name: 'Service Fusion ServiceCall.ai (numbers, porting, minutes)', url: 'https://www.servicefusion.com/servicecall-call-tracker', checked: '2026-11-30' },
  { name: 'QuoteIQ ClientHub (business number, plans)', url: 'https://myquoteiq.com/features/clienthub/', checked: '2026-11-30' },
  { name: 'QuoteIQ pricing (plans, users, in-app calling on Pro)', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
  { name: 'Markate pricing (phone number, call forwarding, USD)', url: 'https://www.markate.com/pricing', checked: '2026-11-29' },
  { name: 'Markate Academy: Virtual Number FAQ (August 3, 2025)', url: 'https://markate.freshdesk.com/support/solutions/articles/14000157671-virtual-number-faq', checked: '2026-12-01' },
  { name: 'Markate Academy: Call Forwarding FAQ (September 2, 2025)', url: 'https://markate.freshdesk.com/support/solutions/articles/14000159766-call-forwarding-faq', checked: '2026-12-01' },
  { name: 'FieldEdge pricing (outbound call recording on Elite)', url: 'https://fieldedge.com/pricing/', checked: '2026-11-24' },
  { name: 'FieldEdge scheduling and dispatching (caller details from phone integration)', url: 'https://fieldedge.com/field-service-software/scheduling-and-dispatching/', checked: '2026-11-24' },
  { name: 'ServiceTitan help: Phones Pro', url: 'https://help.servicetitan.com/docs/phones-pro-1', checked: '2026-11-21' },
  { name: 'ServiceTitan pricing (Core, Demand AI, Field AI, MAX; call booking)', url: 'https://www.servicetitan.com/pricing', checked: '2026-11-24' },
  { name: 'ServiceTitan Form 10-K (contracts based on number of users)', url: 'https://www.sec.gov/Archives/edgar/data/1638826/000163882626000028/ttan-20260131.htm', checked: '2026-11-24' },
  { name: 'Kickserv pricing (no phone features listed)', url: 'https://www.kickserv.com/pricing', checked: '2026-11-24' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function ContractorPhoneSystemPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="guides/contractor-phone-system"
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
            Contractor phone system: <span className="text-orange-400">VoIP inside field service software</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Ten field service tools checked against their own pricing pages, product pages and help centers
            between November 19 and December 1, 2026: what each phone product does, on which plan, and the
            price each vendor publishes.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            Four vendors publish a price for calling inside their software. <strong>ServiceM8 Phone</strong> is
            $19 a month for 500 minutes and unlimited users, with recording, transcripts and caller ID on every
            phone plan. <strong>Housecall Pro Voice</strong> starts at $45 a month for call tracking or $65 for
            VoIP, plus overages. <strong>GorillaDesk</strong> VoIP plans run $65 to $275 a month, and{' '}
            <strong>Markate</strong> sells a business number and call forwarding for $10 a month each.{' '}
            <strong>Service Fusion</strong> includes integrated voice on Plus ($339 a month billed annually).
            Workiz, FieldPulse and ServiceTitan sell phone systems without published prices.
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="what">What a phone system in field service software does</h2>
          <p>
            A phone system built into field service software puts business calls in the same place as your
            customers and jobs. The features vendors document fall into a few groups:
          </p>
          <ul>
            <li><strong>VoIP calling</strong>: staff make and take business calls in the app or browser instead of on a personal cell number.</li>
            <li><strong>Business numbers</strong>: a new local or toll-free number, or your existing number ported in.</li>
            <li><strong>Caller ID with the customer record</strong>: the caller’s name or account appears when the phone rings.</li>
            <li><strong>Call recording</strong>: recordings, and sometimes transcripts, saved against the job or customer.</li>
            <li><strong>Call tracking</strong>: which number or source a call came from, so you can see which ads bring work.</li>
            <li><strong>Routing and voicemail</strong>: ring order, business hours, after-hours rules and voicemail.</li>
          </ul>
          <p>
            This guide covers calls only. Texting customers, reminder texts and business texting numbers are in
            our <Link href="/guides/contractor-texting-software" className={A}>contractor texting software</Link>{' '}
            guide, and AI receptionists that answer calls for you are in the{' '}
            <Link href="/guides/ai-answering-service-for-contractors" className={A}>AI answering service</Link>{' '}
            guide.
          </p>
        </div>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Phone systems compared by tool</h2>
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
          <h2 id="published">Phone systems with published prices</h2>

          <h3>ServiceM8 Phone</h3>
          <p>
            ServiceM8 Phone needs a ServiceM8 subscription and comes in three plans: Connect at $19 a month with
            500 call minutes, Connect Plus at $32 with 500 minutes and the AI Phone Agent, and Unlimited at $119
            with unlimited minutes and the AI agent. All three list unlimited users, call recording and
            transcription, caller ID, voicemail and number porting. Extra minutes on the 500-minute plans cost 3¢
            each, and additional numbers are $5 a month each. ServiceM8 says recordings and transcripts save to
            the job card, staff can call from iPhone, iPad or online, calls can ring several staff at once, and
            after-hours calls divert to the team member on call. ServiceM8 offers a 1-month free trial of Phone
            with a subscription. See <Link href="/pricing/servicem8" className={A}>ServiceM8 pricing</Link>.
          </p>

          <h3>Housecall Pro Voice</h3>
          <p>
            Housecall Pro’s pricing page lists Voice as an add-on without a price. Its help center prices it in
            two tiers: call tracking from $45 a month, or VoIP with call tracking from $65, plus overages, with
            packages starting at 500 minutes, and says it works in the mobile app. The sources we used do not say
            which plans can add Voice or what the overage rate is, so get both in writing. Plans start at $59 a
            month billed annually for one user. See{' '}
            <Link href="/pricing/housecall-pro" className={A}>Housecall Pro pricing</Link> and{' '}
            <Link href="/compare/housecall-pro-vs-servicem8" className={A}>Housecall Pro vs ServiceM8</Link>.
          </p>

          <h3>GorillaDesk VoIP</h3>
          <p>
            GorillaDesk sells three VoIP plans on top of its software plans: VoIP Basic at $65 a month with one
            number, VoIP Pro at $95 with two numbers and $10 a month of call credit (about 4 hours), and VoIP
            Growth at $275 with two numbers and $25 of credit (about 8 hours). Calls are billed from credit:
            local numbers 4¢ a minute outgoing and 3¢ incoming, toll-free 4¢ outgoing and 7¢ incoming. Extra
            numbers are $5 a month local or $10 toll-free. Its VoIP article says calls and recordings link to the
            customer’s account, the system recognizes callers who are already customers, Pro adds an
            auto-attendant and voicemail drop, and recordings are kept 90 days on Pro and indefinitely on Growth.
            Technician seats can only make outbound calls, from the mobile app.
          </p>
          <p>
            GorillaDesk’s own articles word the price differently. Its plans and pricing article lists VoIP Basic
            for the Basic plan and VoIP Pro for Pro and Growth, at $65 &ldquo;per user&rdquo; for Basic; its VoIP
            article lists $65 a month with one number and unlimited users. Ask which applies to your team. See{' '}
            <Link href="/pricing/gorilladesk" className={A}>GorillaDesk pricing</Link>.
          </p>

          <h3>Markate</h3>
          <p>
            Markate’s pricing page lists a Business Phone Number via Markate, Bring Your Own Business Phone
            Number and Call Forwarding to Business Phone Number at $10 a month each, in USD. Its help center
            describes the number as the one used for two-way texting and for Kate, its AI receptionist, to answer
            calls, and the call forwarding add-on as a way to forward your existing cell, landline or VoIP line
            to that number. Bringing your own number works through a Twilio number. The articles we read do not
            describe calling customers from inside Markate or call recording. See{' '}
            <Link href="/pricing/markate" className={A}>Markate pricing</Link>.
          </p>

          <h2 id="quote-only">Phone systems priced on request or inside a plan</h2>

          <h3>Workiz</h3>
          <p>
            Workiz lists the phone system and call flows on all three plans, Standard, Pro and Ultimate, all
            marked &ldquo;Request pricing&rdquo;. Its phone page says every call is recorded, summarized and
            searchable, lets you set business hours, a greeting and who rings first, masks customer and
            technician numbers, and tracks each number from lead to job. Its pricing page also says two things at
            once: the FAQ says the phone system comes with all plans, while the plan table lists Genius Phone as
            sold separately with no price. Its terms bill some call types at different per-minute rates, charge
            an auto-refill when funds run out, and make phone charges non-refundable. Get the phone features and
            rates in your quote in writing. See <Link href="/pricing/workiz" className={A}>Workiz pricing</Link>{' '}
            and <Link href="/compare/workiz-alternatives" className={A}>Workiz alternatives</Link>.
          </p>

          <h3>FieldPulse Engage</h3>
          <p>
            Engage is FieldPulse’s VoIP phone and messaging add-on. Calls go through the web app, the iOS and
            Android app or a SIP phone; you can set call paths by department, role or person and a ring order,
            review voicemail across lines, listen to past calls and add notes, and use separate numbers by team,
            technician or lead source. Calls, texts and voicemails are saved to the customer record, and you can
            port your number or buy one through FieldPulse. FieldPulse publishes no price; on November 24, 2026
            it described Engage as line and license-based, and the Engage page we read on December 1 shows no
            pricing. See <Link href="/pricing/fieldpulse" className={A}>FieldPulse pricing</Link>.
          </p>

          <h3>Service Fusion</h3>
          <p>
            Service Fusion includes integrated voice and text on Plus, $339 a month billed annually with unlimited
            users, and on Pro ($552); Starter ($220) does not list it. It also sells ServiceCall.ai, a call
            tracking and VoIP add-on available on every plan and billed per user, with no published price. The
            ServiceCall.ai page says you can buy local or toll-free numbers, porting typically takes 1 to 4
            weeks, and the standard plan includes up to 2,000 minutes per user, pooled across active users,
            with charges added to your monthly subscription. See{' '}
            <Link href="/pricing/service-fusion" className={A}>Service Fusion pricing</Link>.
          </p>

          <h3>QuoteIQ</h3>
          <p>
            QuoteIQ’s ClientHub lets you call and text customers from one business number inside QuoteIQ. It is
            on Pro ($199.99 a month for 4 users), Elite ($299.99 for 10) and Max ($699.99 for 20), not on
            Essentials or Beginner. You request a number with three area codes you would accept, and QuoteIQ says
            most numbers are ready within one business day. It does not document recording or a per-minute
            charge. See <Link href="/pricing/quoteiq" className={A}>QuoteIQ pricing</Link>.
          </p>

          <h3>FieldEdge and ServiceTitan</h3>
          <p>
            <strong>FieldEdge</strong> does not sell its own phone system in the sources we used. It pulls up
            caller details from its phone integration, without naming which phone systems it supports, and its
            pricing table lists outbound call recording on Elite only; all plans are &ldquo;Request
            Pricing&rdquo;. <strong>ServiceTitan</strong> includes call booking in every package and sells Phones
            Pro as a separate subscription; its help center says the price depends on what your business needs.
            ServiceTitan’s packages (Core, Demand AI, Field AI and MAX) are priced by users, not published. See{' '}
            <Link href="/compare/servicetitan-vs-workiz" className={A}>ServiceTitan vs Workiz</Link>.
          </p>

          <h3>Jobber and Kickserv</h3>
          <p>
            Neither documents a business phone system in the sources we used. Jobber sells an AI Receptionist
            add-on, and Kickserv lists the Nexa live answering service as a partner; both are covered in the{' '}
            <Link href="/guides/ai-answering-service-for-contractors" className={A}>AI answering</Link> guide.
          </p>

          <h2 id="costs">Worked cost examples</h2>
          <p>
            Arithmetic on published prices only, per month, as each vendor prints them. Plan prices, taxes and
            texting are extra unless stated.
          </p>
          <ul>
            <li><strong>ServiceM8 Connect with a second number</strong>: $19 + $5 = $24 a month, on top of a ServiceM8 plan.</li>
            <li><strong>ServiceM8 Connect at 700 minutes</strong>: 200 extra minutes × 3¢ = $6, so $19 + $6 = $25 a month.</li>
            <li><strong>GorillaDesk VoIP Basic, 300 incoming local minutes</strong>: Basic has no included credit, so 300 × 3¢ = $9 and $65 + $9 = $74 a month, if the $65 is a single charge rather than per user.</li>
            <li><strong>GorillaDesk VoIP Pro, 300 incoming local minutes</strong>: 300 × 3¢ = $9, inside the $10 monthly credit, so $95 a month.</li>
            <li><strong>Housecall Pro Basic with Voice VoIP</strong>: $59 (billed annually) + $65 = from $124 a month, before overages.</li>
            <li><strong>Markate, owner only, billed yearly</strong>: $45.95 + $10 number + $10 call forwarding = $65.95 a month in USD.</li>
          </ul>

          <h2 id="recording">Recording calls</h2>
          <p>
            Recording is the feature that varies most. ServiceM8 records and transcribes calls on every phone
            plan, Workiz says every call is recorded, GorillaDesk sets how long recordings are kept by VoIP plan,
            FieldPulse lets you replay past calls, and FieldEdge records outbound calls on Elite. Housecall Pro,
            Service Fusion, QuoteIQ, Markate and ServiceTitan do not describe recording in the sources we used.
            None of the vendor pages we read explains when you need a caller’s consent to record, so check the
            rules that apply where you and your customers are before you switch recording on.
          </p>

          <h2 id="choose">How to choose</h2>
          <ul>
            <li><strong>A known monthly price with recording included</strong>: ServiceM8 Phone from $19, or GorillaDesk VoIP from $65.</li>
            <li><strong>Call tracking for marketing</strong>: Housecall Pro sells it alone from $45; Workiz and FieldPulse tie numbers to lead sources, priced on request.</li>
            <li><strong>Calling included in the plan</strong>: Service Fusion Plus and Pro, QuoteIQ Pro and above, and Workiz, whose quote should say whether Genius Phone is included.</li>
            <li><strong>Desk phones or a larger office</strong>: FieldPulse Engage works with SIP phones, and ServiceTitan sells Phones Pro by quote.</li>
            <li><strong>Keep your carrier</strong>: FieldEdge connects to a phone integration, and Markate forwards your existing line to its number.</li>
          </ul>
          <p>
            Before you port a number, ask how long the port takes, what it costs, and whether you can take the
            number with you if you leave. For other questions to settle before signing, see our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms</Link> and{' '}
            <Link href="/guides/field-service-software-free-trial" className={A}>free trial</Link> guides; for call
            booking on the dispatch board, the{' '}
            <Link href="/guides/field-service-scheduling-software" className={A}>scheduling software</Link> guide;
            and for HVAC call handling with dispatch, the{' '}
            <Link href="/guides/hvac-dispatch-software" className={A}>HVAC dispatch software</Link> guide. How we
            check vendors is on <Link href="/how-we-review" className={A}>how we review</Link>.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            If you want a phone system with a price you can check before a demo, ServiceM8 Phone, Housecall Pro
            Voice and GorillaDesk VoIP publish theirs, and Markate prices a number and call forwarding. Service
            Fusion includes voice on Plus and Pro. Workiz, FieldPulse and ServiceTitan sell full phone systems by
            quote, so get minutes, per-minute rates, recording and porting terms in writing.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/guides/contractor-texting-software" className="text-orange-600 hover:text-orange-800">Contractor texting software →</Link>
            <Link href="/guides/ai-answering-service-for-contractors" className="text-orange-600 hover:text-orange-800">AI answering service →</Link>
            <Link href="/guides/field-service-crm-software" className="text-orange-600 hover:text-orange-800">Field service CRM →</Link>
            <Link href="/compare/workiz-vs-markate" className="text-orange-600 hover:text-orange-800">Workiz vs Markate →</Link>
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
