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
 * /guides/field-service-software-onboarding-costs: targets "field service software onboarding cost",
 * "field service software setup fee", "field service software implementation cost" and "field
 * service software data migration". No GSC data for this topic yet. Subscription prices stay on each
 * /pricing page (one line per vendor here); contract length, renewal and exit terms stay on
 * /guides/field-service-software-contract-terms.
 *
 * Every fact reuses the site's own verified pricing pages and the batch research notes (dates in
 * `sources`): ServiceTitan (10-K, pricing, Pro products), FieldEdge, Service Fusion, Workiz, Commusoft,
 * FieldPulse and ServiceM8 checked 2026-11-24; ServiceTrade, GorillaDesk, Fergus and Tradify
 * 2026-11-25; FieldRoutes, Zuper, QuoteIQ and Synchroteam 2026-11-28; Service Autopilot, PestPac
 * (WorkWave MSA Rev 1/1/2025 and Payments FAQ) and Markate 2026-11-29; Housecall Pro pricing
 * 2026-11-19 and its Force help article 2026-11-24. No new fetches were needed for this page.
 *
 * Conflicts, all stated on the page: Fergus's price table lists setup and training "From $0" while its
 * FAQ says there are no setup fees; FieldEdge, Service Fusion and Workiz show no onboarding fee without
 * saying there is none; QuoteIQ's Done For You setup prices appear only in its help center, not on its
 * pricing page; Zuper's implementation clause comes from its April 2024 Standard Terms (a newer April
 * 2026 version exists; /pricing/zuper states both); FieldRoutes' pricing page says each
 * implementation is tailored while its terms bill onboarding on time and materials or per project;
 * the Service Autopilot chart's "Call for Pricing" rows could not all be matched to plans, so only the
 * plan cards are used for what each plan includes. PestPac's MSA file read is v4 (the terms index links
 * v4a, same date).
 *
 * Deliberately not used: any third-party estimate of onboarding or setup fees, review sites, search
 * snippets, time-limited offers (QuoteIQ countdown and promo code), the Service Autopilot "Academy"
 * chart row, Jobber's and Kickserv's onboarding (nothing in our sources either way), and any reason
 * customers move between tools. Prices are as each vendor prints them; only vendors whose pages name
 * the currency are called US dollars. Nothing tested hands-on.
 */

const PATH = '/guides/field-service-software-onboarding-costs'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Field Service Software Onboarding Costs and Setup Fees (2026)'
const DESCRIPTION =
  'Setup, sign-up, onboarding, training, data migration and hardware costs for 12 field service tools: what is published, what is free and what is quote-only.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'guides/field-service-software-onboarding-costs',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'Field service software onboarding costs', href: PATH },
]

type Tool = {
  name: string
  href: string
  subscription: string
  setup: string
  onboarding: string
  migration: string
  hardware: string
}

const tools: Tool[] = [
  {
    name: 'ServiceTitan',
    href: '/pricing/servicetitan',
    subscription: 'Quote only; priced by users (10-K); packages Core, Demand AI, Field AI and MAX',
    setup: 'Not published',
    onboarding: 'Quote only: professional services, principally onboarding and training, are generally invoiced separately (10-K)',
    migration: 'Not documented in our sources',
    hardware: 'Fleet Pro vehicle tracking is a Pro product; price not published',
  },
  {
    name: 'FieldRoutes',
    href: '/pricing/fieldroutes',
    subscription: 'Request Pricing; monthly subscription based on the number of active customers',
    setup: 'Not published',
    onboarding: 'Quote only: time and materials or per project, at Order Form or standard hourly rates; fixed-fee work charged in advance',
    migration: 'Not documented; the pricing page says each implementation is tailored',
    hardware: 'Fleet Pro (Azuga) hardware: shipping charged; return it within 15 days after the subscription ends or pay retail price',
  },
  {
    name: 'PestPac',
    href: '/pricing/pestpac',
    subscription: 'No prices; Small Business, Professional and Enterprise packages built with a consultant',
    setup: 'Quote only: one-time initial fees set in the Order Form and billed at signing with the first month',
    onboarding: 'Quote only: Professional Services, including training, set in the Order Form; remote unless it says otherwise; travel costs where the Order Form specifies',
    migration: 'Not published; ask for it on the Order Form',
    hardware: 'Mobile Terminal card reader available; no price listed',
  },
  {
    name: 'ServiceTrade',
    href: '/pricing/servicetrade',
    subscription: 'Request pricing; Select, Premium and Enterprise suites; you pay for technicians',
    setup: 'Quote only: a standard setup fee is referred to, amount not published',
    onboarding: 'Time and materials at your Professional Services Order Form rate, invoiced monthly in arrears; onsite travel within the continental US included',
    migration: 'Extra charges if your data does not meet its requirements; integration needs found after the first two weeks cost extra',
    hardware: 'Tap to Pay on iPhone and Android at no additional cost',
  },
  {
    name: 'Zuper',
    href: '/pricing/zuper',
    subscription: 'No published subscription prices; plans named Starter, Core and Premium',
    setup: 'None published',
    onboarding: 'Implementation only if your Order Form includes it; extra hours at hourly consultation rates (not published)',
    migration: 'Card record migration: $2,000 up to 10,000 records, $4,000 for 10,001 to 20,000, custom above',
    hardware: 'Stripe terminal $59 then a recurring device charge; M2 terminal $4 a month per device',
  },
  {
    name: 'Service Autopilot',
    href: '/pricing/service-autopilot',
    subscription: 'Startup $49, Pro $199, Pro Plus $499 a month on annual rates; Elite contact for pricing',
    setup: 'Sign-up fee on every priced plan; amount not published',
    onboarding: 'Onboarding and training specialists listed on Elite; Pro Plus adds software trainings and interactive learning content',
    migration: 'Not documented',
    hardware: 'FleetSharp GPS integration marked “Call for Pricing”',
  },
  {
    name: 'FieldEdge',
    href: '/pricing/fieldedge',
    subscription: 'Request Pricing; Select, Premier and Elite annual memberships',
    setup: 'None shown, but FieldEdge does not say there is none',
    onboarding: 'Onboarding specialist on every plan; onsite training at a daily rate plus airfare, two-day minimum; Power Hour free',
    migration: 'FAQ says the onboarding team transfers your business data; fee not stated',
    hardware: 'FleetSharp GPS through a partner, billed separately',
  },
  {
    name: 'QuoteIQ',
    href: '/pricing/quoteiq',
    subscription: 'Essentials $29.99 (1 user) to Max $699.99 (20 users) a month',
    setup: 'None listed for the plans; optional Done For You setup sold separately',
    onboarding: 'Optional one-time Done For You Plus package, $999.99 (help center)',
    migration: 'Optional one-time Done For You data import, $299.99 (help center)',
    hardware: 'Not documented',
  },
  {
    name: 'Markate',
    href: '/pricing/markate',
    subscription: 'Owner Operator $49.95 a month ($45.95 billed yearly) plus $5 per employee a month, in USD',
    setup: 'None listed',
    onboarding: 'Not documented; US-based support by chat, phone and email included',
    migration: 'Listed as included',
    hardware: 'Not documented; SMS Blast and Ringless Voicemail add-ons each carry a $10 setup',
  },
  {
    name: 'GorillaDesk',
    href: '/pricing/gorilladesk',
    subscription: 'First route $49 (Basic), $99 (Pro) or $149 (Growth) a month on its US pricing page',
    setup: '“No setup fees”',
    onboarding: 'Not named; its FAQ notes free training on Basic',
    migration: 'Free: contacts, service and billing addresses, notes and starting balances; not full past service or billing history',
    hardware: 'Card readers through Stripe or Square; GorillaDesk lists no reader price',
  },
  {
    name: 'Synchroteam',
    href: '/pricing/synchroteam',
    subscription: '$39 or $64 per user a month billed annually ($49 or $79 monthly), in US dollars',
    setup: 'No setup, hosting or upgrade fees',
    onboarding: 'Free setup and training on both plans',
    migration: 'One-click data import and export on both plans',
    hardware: 'Payment module has no activation or maintenance charge',
  },
  {
    name: 'Fergus',
    href: '/pricing/fergus',
    subscription: 'Essentials from $31, Professional from $44 a month; no currency code printed',
    setup: 'FAQ: no setup fees; price table lists setup and training “From $0”',
    onboarding: 'Free 1-hour onboarding session',
    migration: 'Not documented',
    hardware: 'Tap to Pay in the Fergus Go app without extra hardware; Fergus Pay has no setup fee',
  },
]

const cols: { key: keyof Omit<Tool, 'name' | 'href'>; label: string }[] = [
  { key: 'subscription', label: 'Subscription (one line)' },
  { key: 'setup', label: 'Setup or sign-up fee' },
  { key: 'onboarding', label: 'Onboarding and training' },
  { key: 'migration', label: 'Data migration' },
  { key: 'hardware', label: 'Hardware and other one-time items' },
]

const faqs = [
  {
    question: 'Does field service software charge a setup fee?',
    answer:
      'It depends on how the tool is sold. Most tools with published monthly prices list no setup fee: GorillaDesk, Synchroteam, ServiceM8 and Fergus say so, and Markate and QuoteIQ list none for their plans. Quote-only tools usually put one-time fees in the order form: PestPac bills one-time initial fees at signing, ServiceTrade refers to a standard setup fee and Service Autopilot adds a sign-up fee. None of those three publishes the amount.',
  },
  {
    question: 'How much does ServiceTitan onboarding cost?',
    answer:
      'ServiceTitan does not publish it. Its Form 10-K says fees for professional services, principally onboarding and training, are generally invoiced separately from the subscription. Ask for the onboarding and training fee in writing as part of your quote.',
  },
  {
    question: 'What is the Service Autopilot sign-up fee?',
    answer:
      'Service Autopilot’s pricing page shows “+ sign up fee” next to the Startup, Pro and Pro Plus prices but does not publish the amount, and Elite is contact for pricing. Ask for the fee and whether it is refundable before you sign.',
  },
  {
    question: 'Which field service tools include free data migration?',
    answer:
      'GorillaDesk lists data migration as free, though it imports contacts, addresses, notes and starting balances rather than full past service or billing history. Markate lists data migration as included, and Synchroteam lists one-click data import on both plans. FieldEdge says its onboarding team transfers your data but does not state a fee. QuoteIQ sells a Done For You data import for $299.99 as an option.',
  },
  {
    question: 'Is training included with field service software?',
    answer:
      'Some tools say so: Synchroteam lists free setup and training, Fergus a free 1-hour onboarding session, Tradify free one-on-one training, and FieldEdge an onboarding specialist on every plan. Paid training is usually quote only. FieldEdge charges onsite training at a daily rate plus airfare with a two-day minimum, and ServiceTitan, FieldRoutes, PestPac, ServiceTrade and Zuper bill onboarding or professional services under the order form.',
  },
  {
    question: 'Do I need to buy hardware for field service software?',
    answer:
      'In the tools we checked, hardware comes up for card readers and vehicle GPS. Some take card payments on a phone with Tap to Pay, such as ServiceTrade at no additional cost and Fergus without extra hardware. Zuper prints a $59 Stripe terminal plus a recurring device charge. Vehicle tracking is an add-on or partner product in the tools we checked, and FieldRoutes and FieldPulse want the hardware back when the subscription ends.',
  },
]

const sources = [
  { name: 'ServiceTitan Form 10-K, fiscal year ended January 31, 2026 (users, onboarding and training invoiced separately)', url: 'https://www.sec.gov/Archives/edgar/data/1638826/000163882626000028/ttan-20260131.htm', checked: '2026-11-24' },
  { name: 'ServiceTitan pricing (Core, Demand AI, Field AI, MAX)', url: 'https://www.servicetitan.com/pricing', checked: '2026-11-24' },
  { name: 'ServiceTitan Pro products (Fleet Pro)', url: 'https://www.servicetitan.com/features/pro', checked: '2026-11-24' },
  { name: 'FieldRoutes pricing (active customers, tailored implementation)', url: 'https://www.fieldroutes.com/company/pricing', checked: '2026-11-28' },
  { name: 'FieldRoutes Terms of Service, last updated June 13, 2025 (onboarding billing, Fleet Pro hardware)', url: 'https://www.fieldroutes.com/terms-of-service', checked: '2026-11-28' },
  { name: 'FieldRoutes right to your data (payment token extraction)', url: 'https://www.fieldroutes.com/company/right-to-your-data', checked: '2026-11-28' },
  { name: 'PestPac pricing (packages)', url: 'https://www.pestpac.com/pricing', checked: '2026-11-29' },
  { name: 'WorkWave Master Services Agreement, Rev Date 1/1/2025 (one-time initial fees, Professional Services, travel)', url: 'https://documents.workwave.com/workwave/general-terms-and-conditions/workwave-msa_1-1-25_v4.pdf', checked: '2026-11-29' },
  { name: 'WorkWave Payments FAQ (Mobile Terminal, token migration)', url: 'https://www.workwave.com/fintech/faq', checked: '2026-11-29' },
  { name: 'ServiceTrade pricing (suites)', url: 'https://servicetrade.com/pricing/', checked: '2026-11-25' },
  { name: 'ServiceTrade request pricing (pay for technicians)', url: 'https://servicetrade.com/request-pricing/', checked: '2026-11-25' },
  { name: 'ServiceTrade Professional Services Schedule (setup fee, time and materials, data requirements)', url: 'https://servicetrade.com/company/terms/sps/', checked: '2026-11-25' },
  { name: 'ServiceTrade Master Services Agreement, updated August 10, 2026 (professional services invoiced in arrears)', url: 'https://servicetrade.com/company/terms/msa-aug2026/', checked: '2026-11-25' },
  { name: 'ServiceTrade integrations (setup and implementation fees may apply)', url: 'https://servicetrade.com/integrations/', checked: '2026-11-25' },
  { name: 'ServiceTrade Tap to Pay announcement (July 21, 2026)', url: 'https://servicetrade.com/company-news/servicetrade-launches-tap-to-pay-for-commercial-service-contractors-powered-by-stripe/', checked: '2026-11-25' },
  { name: 'Zuper Standard Terms, effective April 2024 (implementation, consultation rates)', url: 'https://info.zuper.co/en/standard-terms', checked: '2026-11-28' },
  { name: 'Zuper Pay fee structure, effective January 2025 (terminals, card migration)', url: 'https://info.zuper.co/en/zuperpay-fee', checked: '2026-11-28' },
  { name: 'Zuper blog: dispatch software cost (plan names)', url: 'https://www.zuper.co/blog/dispatch-software-cost', checked: '2026-11-28' },
  { name: 'Service Autopilot pricing (plans, sign-up fee, chart)', url: 'https://www.serviceautopilot.com/pricing/', checked: '2026-11-29' },
  { name: 'FieldEdge pricing (onboarding specialist, FAQ)', url: 'https://fieldedge.com/pricing/', checked: '2026-11-24' },
  { name: 'FieldEdge member training (onsite daily rate, Power Hour)', url: 'https://fieldedge.com/member-training/', checked: '2026-11-24' },
  { name: 'FieldEdge partners (FleetSharp)', url: 'https://fieldedge.com/partners/', checked: '2026-11-24' },
  { name: 'QuoteIQ pricing (plans, no setup fee listed)', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
  { name: 'QuoteIQ help: QuoteIQ Pricing Plans 2026 (Done For You setup)', url: 'https://intercom.help/quoteiq/en/articles/16152075-quoteiq-pricing-plans-2026', checked: '2026-11-28' },
  { name: 'Markate pricing (data migration included, add-on setup charges)', url: 'https://www.markate.com/pricing', checked: '2026-11-29' },
  { name: 'GorillaDesk pricing (no setup fees, free data migration, free training on Basic)', url: 'https://gorilladesk.com/pricing/', checked: '2026-12-03' },
  { name: 'GorillaDesk help: Stripe vs Square', url: 'https://intercom.help/gorilladesk/en/articles/5342695-stripe-vs-square', checked: '2026-11-25' },
  { name: 'Synchroteam pricing (free setup and training, data import)', url: 'https://www.synchroteam.com/pricing.php', checked: '2026-11-28' },
  { name: 'Synchroteam payment processing (no activation charge)', url: 'https://www.synchroteam.com/extension-payment-processing.php', checked: '2026-11-28' },
  { name: 'Fergus US pricing (setup and training, FAQ)', url: 'https://fergus.com/us/pricing/', checked: '2026-11-25' },
  { name: 'Fergus Pay (no setup fee, Tap to Pay)', url: 'https://fergus.com/features/fergus-pay/', checked: '2026-11-25' },
  { name: 'Housecall Pro pricing (dedicated onboarding on MAX)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'Housecall Pro help: vehicle GPS tracking (Force)', url: 'https://help.housecallpro.com/en/articles/6060351-vehicle-gps-tracking-overview', checked: '2026-11-24' },
  { name: 'Service Fusion pricing (personalized onboarding)', url: 'https://www.servicefusion.com/pricing', checked: '2026-11-24' },
  { name: 'Commusoft onboarding and implementation', url: 'https://www.commusoft.com/en-us/onboarding-implementation/', checked: '2026-11-24' },
  { name: 'Commusoft Fleet+ fleet management', url: 'https://www.commusoft.com/en-us/features/fleet-management-software/', checked: '2026-11-24' },
  { name: 'FieldPulse vs Housecall Pro page (implementation manager and migration statements about itself)', url: 'https://www.fieldpulse.com/comparison/housecall-pro', checked: '2026-11-24' },
  { name: 'FieldPulse Terms of Service (Fleet Tracking hardware return)', url: 'https://www.fieldpulse.com/terms-of-service', checked: '2026-11-24' },
  { name: 'Workiz pricing plans', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-11-24' },
  { name: 'Workiz card readers and Tap to Pay', url: 'https://www.workiz.com/features/card-readers/', checked: '2026-11-24' },
  { name: 'ServiceM8 help: what does ServiceM8 cost', url: 'https://support.servicem8.com/help-center/tips-trick-more/more/what-does-servicem8-cost', checked: '2026-11-24' },
  { name: 'Tradify home (free one-on-one training)', url: 'https://www.tradifyhq.com/', checked: '2026-11-25' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function OnboardingCostsPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="guides/field-service-software-onboarding-costs"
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
            Field service software onboarding costs: <span className="text-orange-400">what you pay before the first job</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Setup and sign-up fees, onboarding, training, data migration and hardware for 12 field service
            tools, from their own pricing pages, help centers and terms in November 2026: what is published,
            what is free and what you only learn from a quote.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            Tools with published monthly prices mostly list <strong>no setup fee</strong>: GorillaDesk (free
            data migration, and free training on Basic), Synchroteam (free setup and training), Fergus (a free 1-hour onboarding
            session) and Markate (data migration included). QuoteIQ sells optional Done For You setup for
            $299.99 or $999.99. Quote-only tools put one-time costs in the order form, and none publishes the
            amount: <strong>ServiceTitan</strong> invoices onboarding and training separately,{' '}
            <strong>FieldRoutes</strong> bills onboarding on time and materials, <strong>PestPac</strong> bills
            one-time initial fees at signing, <strong>ServiceTrade</strong> charges a standard setup fee,{' '}
            <strong>Zuper</strong> charges for implementation you order, and <strong>Service Autopilot</strong>{' '}
            adds a sign-up fee to every priced plan.
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="what-counts">What counts as a one-time cost</h2>
          <ul>
            <li><strong>Setup or sign-up fee</strong>: a fixed charge to open the account, separate from the subscription.</li>
            <li><strong>Onboarding and implementation</strong>: someone from the vendor configures the account with you, often billed by the hour or by project.</li>
            <li><strong>Training</strong>: live sessions for office staff and technicians, remote or onsite.</li>
            <li><strong>Data migration</strong>: moving customers, jobs, invoices and saved cards from your old system.</li>
            <li><strong>Hardware</strong>: card readers and vehicle GPS devices, sometimes with shipping or return rules.</li>
          </ul>
          <p>
            We sorted each item as <strong>published</strong> (an amount is printed), <strong>free</strong> (the
            vendor says there is no charge) or <strong>quote only</strong> (the vendor says a fee exists or bills
            under an order form, but prints no amount). &ldquo;Not documented&rdquo; means we found nothing on the
            vendor&rsquo;s own pages either way. How long you are then locked in is covered in our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>field service software contract terms</Link>{' '}
            guide.
          </p>
        </div>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>One-time costs compared</h2>
          <p className={SUB}>
            Documented terms and published amounts only, not a hands-on test. Prices are as each vendor prints
            them. Sources and check dates are at the end of this page.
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
          <h2 id="quote-only">Quote-only onboarding: fees set in the order form</h2>
          <p>
            These vendors sell through a sales call and an order form. Each one says one-time charges exist or
            can apply, but none prints an amount, so the only way to compare them is to get every line in writing.
          </p>

          <h3>ServiceTitan</h3>
          <p>
            ServiceTitan&rsquo;s Form 10-K says fees for professional services, principally onboarding and
            training, are generally invoiced separately from the subscription. Its pricing page publishes no
            figure for either. Vehicle tracking is sold as Fleet Pro, one of its Pro products. See{' '}
            <Link href="/pricing/servicetitan" className={A}>ServiceTitan pricing</Link>.
          </p>

          <h3>FieldRoutes</h3>
          <p>
            FieldRoutes&rsquo; pricing page says each implementation is tailored to the business. Its Terms of
            Service bill onboarding on a time and materials or per project basis, at the rates in your Order Form
            or its standard hourly rates, with fixed-fee work charged in advance. Fleet Pro hardware from Azuga
            carries shipping fees, and bundled hardware must be returned within 15 days after the subscription
            ends or you pay its retail price. See <Link href="/pricing/fieldroutes" className={A}>FieldRoutes pricing</Link>.
          </p>

          <h3>PestPac</h3>
          <p>
            WorkWave&rsquo;s Master Services Agreement, which covers PestPac, says upfront billing consists of any
            one-time initial fees and the first month of recurring billing, invoiced when the Order Form is signed.
            Professional Services, which the agreement defines to include training, are delivered remotely unless
            the Order Form says otherwise, and where the Order Form specifies it you reimburse reasonable travel and
            living expenses. WorkWave&rsquo;s Payments FAQ lists a Mobile Terminal card reader with no price. See{' '}
            <Link href="/pricing/pestpac" className={A}>PestPac pricing</Link> and{' '}
            <Link href="/compare/fieldroutes-vs-pestpac" className={A}>FieldRoutes vs PestPac</Link>.
          </p>

          <h3>ServiceTrade</h3>
          <p>
            ServiceTrade&rsquo;s Professional Services Schedule refers to a standard setup fee and bills
            time-and-materials work at the rate on your Professional Services Order Form, invoiced monthly in
            arrears. It adds charges if your data does not meet its requirements, fees for integration needs
            identified after the first two weeks, and a new order form for new scope. Reasonable travel, lodging
            and meals within the continental United States are included for onsite work, but cancelling or moving
            an onsite date within two weeks may bring penalties. Its integrations page says setup, subscription,
            implementation or third-party fees may apply per integration. See{' '}
            <Link href="/pricing/servicetrade" className={A}>ServiceTrade pricing</Link>.
          </p>

          <h3>Zuper</h3>
          <p>
            Zuper&rsquo;s April 2024 Standard Terms say implementation help is provided only if your Order Form
            includes it, with extra hours at its then-current hourly consultation rates. No setup fee or hourly
            rate is published. Its Zuper Pay fee structure is the one place it prints one-time amounts: card record
            migration at $2,000 for up to 10,000 records and $4,000 for 10,001 to 20,000, and a Stripe terminal at
            $59 plus a recurring device charge. See <Link href="/pricing/zuper" className={A}>Zuper pricing</Link>.
          </p>

          <h3>Service Autopilot</h3>
          <p>
            Every priced Service Autopilot plan shows &ldquo;+ sign up fee&rdquo; next to the monthly figure, and
            the amount is not published. Onboarding and training specialists are listed on Elite, which is contact
            for pricing, and Pro Plus adds software trainings and interactive learning content. Its contract
            terms are not documented on the pages we could read. See{' '}
            <Link href="/pricing/service-autopilot" className={A}>Service Autopilot pricing</Link> and{' '}
            <Link href="/compare/service-autopilot-alternatives" className={A}>Service Autopilot alternatives</Link>.
          </p>

          <h3>FieldEdge</h3>
          <p>
            FieldEdge does not offer a free trial; every plan includes an onboarding specialist instead, and its FAQ
            says the onboarding team transfers your business data and trains your staff. The pricing page shows no
            onboarding fee but does not say there is none. Onsite training is charged at a daily rate plus airfare
            with a two-day minimum; the live Power Hour sessions are free. See{' '}
            <Link href="/pricing/fieldedge" className={A}>FieldEdge pricing</Link>.
          </p>

          <h2 id="published">Published or free onboarding</h2>

          <h3>GorillaDesk</h3>
          <p>
            GorillaDesk&rsquo;s pricing page says &ldquo;No setup fees&rdquo; and lists data migration as
            free; its FAQ also notes free training on the Basic plan. The import covers contact details, service and billing addresses, notes and
            starting balances, not full past service or billing history, so export old job records separately if
            you need them. See <Link href="/pricing/gorilladesk" className={A}>GorillaDesk pricing</Link>.
          </p>

          <h3>Synchroteam</h3>
          <p>
            Synchroteam lists free setup and training, no setup, hosting or upgrade fees, and one-click data import
            and export on both plans. Its payment module has no activation or maintenance charge. See{' '}
            <Link href="/pricing/synchroteam" className={A}>Synchroteam pricing</Link>.
          </p>

          <h3>Fergus</h3>
          <p>
            Fergus&rsquo;s US pricing page lists setup and training &ldquo;From $0&rdquo; with a free 1-hour
            onboarding session, and its FAQ says there are no setup fees. The page does not say what, if
            anything, costs more than $0, so ask what is included beyond the free hour. Tap to Pay works in the Fergus Go app
            without extra hardware. See <Link href="/pricing/fergus" className={A}>Fergus pricing</Link>.
          </p>

          <h3>Markate</h3>
          <p>
            Markate&rsquo;s pricing page lists no setup fee for its plans and includes data migration among the
            features with no price tag. Two marketing add-ons carry their own setup charge: SMS Blast and Ringless
            Voicemail Blast, each $10. See <Link href="/pricing/markate" className={A}>Markate pricing</Link>.
          </p>

          <h3>QuoteIQ</h3>
          <p>
            QuoteIQ lists no setup fee for its plans. Its help center, but not its pricing page, offers optional
            one-time Done For You setup: a data import for $299.99 or a Plus package for $999.99. The Plus package
            costs $700 more than the import alone ($999.99 minus $299.99). See{' '}
            <Link href="/pricing/quoteiq" className={A}>QuoteIQ pricing</Link>.
          </p>

          <h2 id="others">Other tools in brief</h2>
          <ul>
            <li>
              <strong>Housecall Pro</strong> lists a dedicated onboarding specialist on MAX and states no separate
              fee. See <Link href="/pricing/housecall-pro" className={A}>Housecall Pro pricing</Link>.
            </li>
            <li>
              <strong>Service Fusion</strong> lists personalized onboarding and shows no setup fee, without saying
              there is none. See <Link href="/pricing/service-fusion" className={A}>Service Fusion pricing</Link>.
            </li>
            <li>
              <strong>Commusoft</strong> lists onboarding as part of the package: a dedicated trainer, tailored
              sessions and a follow-up about eight weeks after the last session. It states no fee and its onboarding
              page does not mention data migration. See <Link href="/pricing/commusoft" className={A}>Commusoft pricing</Link>.
            </li>
            <li>
              <strong>FieldPulse</strong> says a dedicated implementation manager can guide setup and its team can
              help migrate customer records, job history, estimates and invoices, without saying whether that
              carries a fee. See <Link href="/pricing/fieldpulse" className={A}>FieldPulse pricing</Link>.
            </li>
            <li>
              <strong>Workiz</strong> shows no setup or onboarding fee on its pricing page, but fees are defined in
              each customer&rsquo;s Sales Order. Card readers are sold separately. See{' '}
              <Link href="/pricing/workiz" className={A}>Workiz pricing</Link>.
            </li>
            <li>
              <strong>ServiceM8</strong>&rsquo;s help center says there are no setup fees. See{' '}
              <Link href="/pricing/servicem8" className={A}>ServiceM8 pricing</Link>.
            </li>
            <li>
              <strong>Tradify</strong> says it offers free one-on-one training. See{' '}
              <Link href="/pricing/tradify" className={A}>Tradify pricing</Link>.
            </li>
          </ul>

          <h2 id="hardware">Hardware: card readers and vehicle GPS</h2>
          <p>
            Which phones and tablets each app supports is covered in our{' '}
            <Link href="/guides/field-service-mobile-app" className={A}>field service mobile app</Link> guide. Two
            kinds of hardware come up in onboarding costs:
          </p>
          <ul>
            <li>
              <strong>Card readers.</strong> Tap to Pay on a phone avoids a reader: ServiceTrade offers it at no
              additional cost and Fergus without extra hardware. Zuper prints a $59 Stripe terminal plus a
              recurring device charge, and $4 a month per device for M2 terminals. Workiz sells readers
              separately, and PestPac and GorillaDesk list no reader price.
            </li>
            <li>
              <strong>Vehicle GPS.</strong> In the tools we checked, sold as an add-on or partner product: Housecall
              Pro&rsquo;s Force tracking is $20 per vehicle a month, while ServiceTitan Fleet Pro, FieldEdge&rsquo;s
              FleetSharp partner and Commusoft Fleet+ publish no price. Watch the return rules: FieldRoutes wants
              Fleet Pro hardware back within 15 days after the subscription ends or charges retail price, and
              FieldPulse&rsquo;s terms keep charging the Fleet Tracking subscription until all hardware is returned.
            </li>
          </ul>

          <h2 id="saved-cards">Moving saved customer cards</h2>
          <p>
            Saved customer cards are held by the payment processor, and a few vendors print what moving them costs.
            Zuper charges $2,000 to $4,000 for card record migration depending on volume. WorkWave&rsquo;s Payments
            FAQ charges $3,000 per token migration request per merchant ID to move tokens out of WorkWave Payments,
            which can take up to six weeks. FieldRoutes says it does not charge to extract payment tokens from
            FieldRoutes Payments and does so within 10 business days. Ask both your old and new vendor about
            tokens before you switch, or plan for customers to re-enter cards.
          </p>

          <h2 id="what-to-ask">What to ask in a quote</h2>
          <ul>
            <li>Is there a setup, sign-up or activation fee? How much, and is it refundable?</li>
            <li>Is onboarding included, a fixed fee, or billed by the hour? If hourly, what is the rate and is there a cap on hours without your written approval?</li>
            <li>How many training sessions are included, for whom, and are they remote or onsite? Who pays travel?</li>
            <li>Does the vendor import your data? Which records (customers, addresses, balances, job history, invoices, price book) and in what format must you supply them?</li>
            <li>What happens, and what it costs, if your data does not meet their import requirements?</li>
            <li>Can saved customer cards be moved in, at what cost, and how long does it take?</li>
            <li>Which integrations carry their own setup or implementation fee?</li>
            <li>Which hardware do you need to buy or rent, who pays shipping, and what must be returned at the end?</li>
            <li>When is each one-time fee invoiced: at signing, at go-live, or monthly as work is done?</li>
            <li>Are all of the above written into the order form, not only the sales proposal?</li>
          </ul>
          <p>
            Then check the term length, renewal and notice rules in the{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms</Link> guide, and
            compare subscription prices on the{' '}
            <Link href="/pricing" className={A}>field service software pricing</Link> hub.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            If you want to know your one-time costs before a sales call, tools such as GorillaDesk, Synchroteam,
            Fergus and Markate document free or included setup, and QuoteIQ prints its optional setup prices. With
            ServiceTitan, FieldRoutes, PestPac, ServiceTrade, Zuper and Service Autopilot, setup, onboarding and
            training are real line items with no published amount, so get each one written into the order form.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/guides/field-service-software-contract-terms" className="text-orange-600 hover:text-orange-800">Field service software contracts →</Link>
            <Link href="/pricing" className="text-orange-600 hover:text-orange-800">FSM software pricing →</Link>
            <Link href="/how-we-review" className="text-orange-600 hover:text-orange-800">How we review →</Link>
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
