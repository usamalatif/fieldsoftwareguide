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
 * /guides/field-service-software-integrations: targets "field service software integrations",
 * "field service software with zapier", "field service software api" and "field service software
 * xero integration". No GSC data for this topic yet.
 *
 * Scope: accounting (QuickBooks Online and Desktop, Xero, Sage, MYOB), Zapier, open API or
 * developer access, payments and other named integrations, by plan, and which cost extra. QuickBooks
 * detail stays on /quickbooks (summarized and linked here); payment fees on
 * /guides/field-service-invoicing-software.
 *
 * Checked: the site's pricing, compare and guide pages (vendor pages checked 2026-10-24 to
 * 2026-11-30) plus six new fetches on 2026-11-30: FieldPulse help integrations index, Kickserv
 * integrations page, Housecall Pro help article on Zapier, ServiceM8 add-ons directory, Service
 * Fusion help article on Zapier and Workiz pricing plans. Jobber, ServiceTitan and the Housecall Pro
 * marketing site were not refetched; their facts reuse the site's verified pages. Rechecked
 * 2026-12-03: GorillaDesk pricing lists "Open API Access" on Pro; Fergus's official information
 * page (last updated April 2026) says it provides a public REST API; Commusoft's integrations page
 * lists a Zapier integration and a Private Application framework.
 *
 * Conflicts: Workiz's pricing page (2026-11-30) lists "QuickBooks online sync" only, while its
 * QuickBooks page (2026-11-24) says Online and Desktop, one way; both stated. Housecall Pro's Zapier
 * article names Essentials, "Essentials +" and Max, while its pricing page shows Basic, Essentials
 * and MAX; written as Essentials and MAX. Kickserv's help center prices QuickBooks Desktop at $50 a
 * month, listed on Run; its integrations page gives no price and no plan, so other plans are not
 * claimed. ServiceM8 lists Zapier in its add-ons directory without a plan; third-party add-ons
 * start on Starter, and the page says the plan is not stated. Fergus names neither the QuickBooks
 * edition nor the Zapier plan.
 *
 * Not used: search snippets (including third-party claims about Housecall Pro's API and an older
 * Housecall Pro Zapier price, and a third-party document about Service Fusion), review sites,
 * promotions. Nothing tested hands-on.
 */

const PATH = '/guides/field-service-software-integrations'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Field Service Software Integrations: QuickBooks, Zapier, API'
const DESCRIPTION =
  'Which field service tools connect to QuickBooks, Xero, Zapier and an open API, on which plan, and which charge extra. Twelve tools checked November 2026.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'guides/field-service-software-integrations',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'Software integrations', href: PATH },
]

type Tool = {
  name: string
  accounting: string
  zapier: string
  api: string
  payments: string
  extra: string
}

const tools: Tool[] = [
  {
    name: 'Jobber',
    accounting: 'QuickBooks Online and Xero from Connect ($99, 1 user, billed annually); no QuickBooks Desktop listed',
    zapier: 'From Connect, with Gusto',
    api: 'API access on Plus ($399, 5 users, billed annually)',
    payments: 'Jobber Payments, same rates on every plan',
    extra: 'No integration add-ons; the API needs the top plan',
  },
  {
    name: 'Housecall Pro',
    accounting: 'QuickBooks Online from Essentials ($149, up to 5 users, billed annually); Desktop supported, plan not named',
    zapier: 'Essentials and MAX, per its help center; webhooks need MAX and a premium Zapier account',
    api: 'Open API on MAX ($299, up to 8 users, billed annually)',
    payments: 'Built-in processing',
    extra: 'No integration fee stated; Basic has neither QuickBooks nor Zapier',
  },
  {
    name: 'ServiceTitan',
    accounting: 'QuickBooks Desktop (Pro, Premier, Enterprise), QuickBooks Online, Sage Intacct, Xero and CSV export, listed for all customers',
    zapier: 'Not documented on the pages we read',
    api: 'Not documented on the pages we read',
    payments: 'ServiceTitan Payments; rates not published',
    extra: 'No separate accounting price stated; plans are quote only',
  },
  {
    name: 'Workiz',
    accounting: 'QuickBooks Online sync on every plan; its QuickBooks page also names Desktop, one way into QuickBooks',
    zapier: 'Ultimate only',
    api: 'Open API on Ultimate only',
    payments: 'Workiz Pay on every plan; card readers sold separately',
    extra: 'Plans are “Request pricing”; Zapier and the API need the top plan',
  },
  {
    name: 'Service Fusion',
    accounting: 'QuickBooks Online and Desktop on every plan from Starter ($220 billed annually); Desktop tool is Windows only',
    zapier: 'Pro only',
    api: 'Open API on Pro only ($552 billed annually)',
    payments: 'Service Fusion Payments, powered by PaySimple',
    extra: 'Zapier and the API need Pro; unlimited users on every plan',
  },
  {
    name: 'FieldPulse',
    accounting: 'QuickBooks Online (two-way), Desktop 2024 or newer on Windows, and two-way Xero for Australia and New Zealand accounts only',
    zapier: 'Yes; plan not stated',
    api: 'Developer API with API keys; plan not stated',
    payments: 'FieldPulse Payments, a premium product',
    extra: 'Quote only; no integration fee stated',
  },
  {
    name: 'Kickserv',
    accounting: 'QuickBooks Online from Start ($60, 5 users); Desktop for $50 a month or $480 a year, listed on Run',
    zapier: 'Not mentioned on its integrations page',
    api: 'Open API; plan not stated',
    payments: 'Stripe, Tap to Pay, ACH',
    extra: 'QuickBooks Desktop $50 a month',
  },
  {
    name: 'Markate',
    accounting: 'A QuickBooks integration in the base price; edition not stated',
    zapier: '$10 a month add-on',
    api: 'Connect API and Developer Access, $50 a month add-on',
    payments: 'Square and PayPal, per its help center',
    extra: 'Zapier $10, API $50, CompanyCam $10, NiceJob $10, Responsibid $10 a month',
  },
  {
    name: 'ServiceM8',
    accounting: 'QuickBooks Online and Xero on every plan, including Free; MYOB; Desktop not mentioned',
    zapier: 'Listed in its add-ons directory; plan not stated',
    api: 'API from Starter ($29, 50 jobs a month)',
    payments: 'ServiceM8 Pay, on Stripe',
    extra: 'Third-party add-ons from Starter bill separately',
  },
  {
    name: 'Synchroteam',
    accounting: 'QuickBooks Online two-way sync, Xero and Sage connectors on both plans; Desktop not mentioned',
    zapier: 'Not documented on the pages we read',
    api: 'Free API and cloud connectors on both plans (from $39 a user, billed annually)',
    payments: 'Stripe',
    extra: 'None listed; it lists no setup or upgrade fees',
  },
  {
    name: 'Fergus',
    accounting: 'Xero, QuickBooks (edition not stated) and MYOB from Essentials (from $31)',
    zapier: 'Yes; plan not stated',
    api: 'Public REST API; plan not stated',
    payments: 'Fergus Pay, on Stripe',
    extra: 'Supplier integrations run manually on Essentials, automatically on Professional (from $44)',
  },
  {
    name: 'GorillaDesk',
    accounting: 'QuickBooks Online from Pro ($99); Desktop and Xero not documented',
    zapier: 'From Pro',
    api: 'Open API access on Pro ($99), to push in new customers, leads and jobs',
    payments: 'Stripe or Square; subscription billing from Pro',
    extra: 'No integration fee listed; Basic ($49) has no QuickBooks, Zapier or API',
  },
]

const cols: { key: keyof Omit<Tool, 'name'>; label: string }[] = [
  { key: 'accounting', label: 'Accounting' },
  { key: 'zapier', label: 'Zapier' },
  { key: 'api', label: 'API or developer access' },
  { key: 'payments', label: 'Payments' },
  { key: 'extra', label: 'What costs extra' },
]

const faqs = [
  {
    question: 'Which field service software integrates with Zapier?',
    answer:
      'Of the tools we checked, Jobber includes Zapier from Connect, Housecall Pro’s help center lists Essentials and MAX, GorillaDesk includes it from Pro, Workiz on Ultimate only and Service Fusion on Pro only. Markate sells it as a $10 a month add-on. FieldPulse, Fergus and ServiceM8 list a Zapier integration without naming a plan.',
  },
  {
    question: 'Which field service software has an open API without the top plan?',
    answer:
      'Synchroteam lists a free API on both of its plans, and ServiceM8 includes the API from Starter ($29 a month). Markate sells API and developer access for $50 a month on top of any plan. Jobber (Plus), Housecall Pro (MAX), Workiz (Ultimate) and Service Fusion (Pro) keep their API on the top plan. GorillaDesk lists open API access on Pro ($99 a month) for pushing in new customers, leads and jobs. Kickserv, FieldPulse and Fergus document an API without naming a plan.',
  },
  {
    question: 'Which field service software works with Xero?',
    answer:
      'Jobber from Connect, ServiceM8 on every plan, ServiceTitan, Synchroteam and Fergus all list Xero, and FieldPulse offers it to Australia and New Zealand accounts only. Commusoft and Tradify also list Xero integrations. Housecall Pro, Workiz, Service Fusion, Kickserv, Markate and GorillaDesk do not document Xero on the pages we read.',
  },
  {
    question: 'Which field service software works with MYOB or Sage?',
    answer:
      'ServiceM8 and Fergus list MYOB. For Sage, ServiceTitan lists Sage Intacct for all customers, Synchroteam lists a Sage connector, and ServiceTrade lists Sage among its accounting and ERP integrations, where it says extra fees may apply.',
  },
  {
    question: 'Does QuickBooks Desktop cost extra?',
    answer:
      'At Kickserv it does: $50 a month or $480 a year, listed on the Run plan. Service Fusion and FieldEdge include QuickBooks Desktop on every plan, ServiceTitan lists it for all customers, and FieldPulse states no separate fee. Housecall Pro supports Desktop without naming the plan. Our QuickBooks guide has the full comparison.',
  },
  {
    question: 'What is the difference between a Zapier integration and an open API?',
    answer:
      'Zapier connects apps through ready-made triggers and actions that you set up without code. Service Fusion’s, for example, lists triggers such as New Invoice and Job Status Updated and actions such as Create Job. An API lets a developer read and write data directly, which is more flexible but needs someone to build and maintain the connection.',
  },
]

const sources = [
  { name: 'Jobber pricing (QuickBooks Online, Xero, Zapier and Gusto on Connect; API on Plus)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-03' },
  { name: 'Housecall Pro pricing (QuickBooks Online on Essentials, open API on MAX)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-10-24' },
  { name: 'Housecall Pro QuickBooks integration (Online and Desktop)', url: 'https://www.housecallpro.com/quickbooks/', checked: '2026-10-24' },
  { name: 'Housecall Pro help: connecting Housecall Pro and Zapier (plans, webhooks on MAX)', url: 'https://help.housecallpro.com/en/articles/5452973-connecting-housecall-pro-and-zapier', checked: '2026-11-30' },
  { name: 'ServiceTitan help: accounting integrations overview', url: 'https://help.servicetitan.com/docs/accounting-integrations-overview', checked: '2026-11-24' },
  { name: 'ServiceTitan Payments', url: 'https://www.servicetitan.com/features/payments', checked: '2026-11-24' },
  { name: 'Workiz pricing plans (QuickBooks Online sync, Zapier and Open API on Ultimate, Workiz Pay)', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-11-30' },
  { name: 'Workiz QuickBooks integration (Online and Desktop, one way)', url: 'https://www.workiz.com/integrations/quickbooks/', checked: '2026-11-24' },
  { name: 'Service Fusion pricing (plans, QuickBooks on Starter, open API on Pro)', url: 'https://www.servicefusion.com/pricing', checked: '2026-11-24' },
  { name: 'Service Fusion help: Zapier (Pro Plan required)', url: 'https://servicefusion.zendesk.com/hc/en-us/articles/4404612613005-Zapier', checked: '2026-11-30' },
  { name: 'Service Fusion help: Open API (Pro only)', url: 'https://servicefusion.zendesk.com/hc/en-us/articles/360035145811-Open-API-Integration-Getting-Started', checked: '2026-11-24' },
  { name: 'Service Fusion help: QuickBooks Desktop setup (Windows only)', url: 'https://servicefusion.zendesk.com/hc/en-us/articles/360001111652-QuickBooks-Desktop-Setup-Instructions', checked: '2026-11-24' },
  { name: 'Service Fusion help: Service Fusion Payments', url: 'https://servicefusion.zendesk.com/hc/en-us/articles/360058547171-Service-Fusion-Payments-Introduction', checked: '2026-11-24' },
  { name: 'FieldPulse help: integrations index (Xero, developer API, Zapier, partner and supplier apps)', url: 'https://help.fieldpulse.com/_llms/en/home/integrations.txt', checked: '2026-11-30' },
  { name: 'FieldPulse help: QuickBooks Desktop', url: 'https://help.fieldpulse.com/integrations/accounting/quickbooks-desktop/overview.md', checked: '2026-11-24' },
  { name: 'FieldPulse pricing (premium products, including FieldPulse Payments)', url: 'https://www.fieldpulse.com/pricing', checked: '2026-11-24' },
  { name: 'FieldPulse help: Xero overview (Australia and New Zealand only)', url: 'https://help.fieldpulse.com/integrations-partners/accounting/xero', checked: '2026-12-02' },
  { name: 'Kickserv integrations (QuickBooks versions, open API, Stripe, Customer Lobby, Podium, Mailchimp, Google)', url: 'https://www.kickserv.com/integrations', checked: '2026-11-30' },
  { name: 'Kickserv pricing (plans, QuickBooks Online on Start)', url: 'https://www.kickserv.com/pricing', checked: '2026-11-24' },
  { name: 'Kickserv help: connect to QuickBooks Desktop ($50 a month or $480 a year)', url: 'https://help.kickserv.com/article/8-connect-to-quickbooks-desktop', checked: '2026-11-24' },
  { name: 'Kickserv payments integration (Tap to Pay)', url: 'https://www.kickserv.com/integrations/payments', checked: '2026-11-24' },
  { name: 'Kickserv help: ACH payments', url: 'https://help.kickserv.com/article/94-ach-payments', checked: '2026-11-24' },
  { name: 'Markate pricing (base price, Zapier and API add-ons)', url: 'https://www.markate.com/pricing', checked: '2026-11-29' },
  { name: 'Markate Academy: how to set up online payments', url: 'https://markate.freshdesk.com/support/solutions/articles/14000146546-how-to-set-up-online-payments', checked: '2026-11-29' },
  { name: 'ServiceM8 pricing (QuickBooks Online and Xero on Free, API from Starter)', url: 'https://www.servicem8.com/us/pricing', checked: '2026-11-24' },
  { name: 'ServiceM8 add-ons directory (Zapier, Xero, MYOB, QuickBooks Online)', url: 'https://www.servicem8.com/addons', checked: '2026-11-30' },
  { name: 'ServiceM8 Pay', url: 'https://www.servicem8.com/us/servicem8-pay', checked: '2026-11-24' },
  { name: 'Synchroteam pricing (QuickBooks Online sync, free API and cloud connectors on both plans)', url: 'https://www.synchroteam.com/pricing.php', checked: '2026-11-28' },
  { name: 'Synchroteam feature list (Xero, QuickBooks Online and Sage connectors)', url: 'https://www.synchroteam.com/product-tour-feature-list.php', checked: '2026-11-28' },
  { name: 'Synchroteam payment processing (Stripe)', url: 'https://www.synchroteam.com/extension-payment-processing.php', checked: '2026-11-28' },
  { name: 'Fergus US pricing (accounting on Essentials, supplier integrations by plan)', url: 'https://fergus.com/us/pricing/', checked: '2026-11-25' },
  { name: 'Fergus official information (Xero, QuickBooks, MYOB, Groundplan, Zapier, public REST API)', url: 'https://fergus.com/llm-info/', checked: '2026-12-03' },
  { name: 'Fergus help: business reporting (dashboard needs a Xero connection)', url: 'https://help.fergus.com/en/articles/10120857-business-reporting', checked: '2026-11-30' },
  { name: 'Fergus Pay', url: 'https://fergus.com/features/fergus-pay/', checked: '2026-11-25' },
  { name: 'GorillaDesk pricing (QuickBooks Online, Zapier, open API access and subscription billing on Pro)', url: 'https://gorilladesk.com/pricing/', checked: '2026-12-03' },
  { name: 'GorillaDesk help: Stripe vs Square', url: 'https://intercom.help/gorilladesk/en/articles/5342695-stripe-vs-square', checked: '2026-11-25' },
  { name: 'Commusoft integrations (QuickBooks Online, Xero, Stripe, GoCardless, Zapier, Private Application)', url: 'https://www.commusoft.com/en-us/integrations/', checked: '2026-12-03' },
  { name: 'Tradify pricing (Xero and QuickBooks Online sync on every plan)', url: 'https://www.tradifyhq.com/pricing', checked: '2026-12-02' },
  { name: 'ServiceTrade integrations (accounting and ERP, fees may apply)', url: 'https://servicetrade.com/integrations/', checked: '2026-11-25' },
  { name: 'ServiceTrade pricing (API access on Fire Premium)', url: 'https://servicetrade.com/pricing/', checked: '2026-11-25' },
  { name: 'FieldEdge pricing (QuickBooks Online and Desktop on every plan)', url: 'https://fieldedge.com/pricing/', checked: '2026-11-24' },
  { name: 'FieldEdge developer portal (customer API access by request)', url: 'https://docs-dev.fieldedge.com/', checked: '2026-11-24' },
  { name: 'FieldRoutes pricing (Premium API on both plans)', url: 'https://www.fieldroutes.com/company/pricing', checked: '2026-11-28' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function FieldServiceSoftwareIntegrationsPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="guides/field-service-software-integrations"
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
            Field service software integrations: <span className="text-orange-400">what each plan connects to</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Twelve field service tools checked against their own pricing pages, integration pages and help
            centers in November 2026: accounting, Zapier, API access and payments, by plan, and which ones
            cost extra.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            Most tools connect to QuickBooks Online, but the plan matters more than the logo list. Zapier and
            API access are often held back for upper plans: <strong>Jobber</strong> puts Zapier on Connect and
            its API on Plus, <strong>Housecall Pro</strong> its open API on MAX, <strong>Workiz</strong> both on
            Ultimate and <strong>Service Fusion</strong> both on Pro. <strong>Synchroteam</strong> includes its
            API on both plans, <strong>ServiceM8</strong> from Starter ($29) and <strong>GorillaDesk</strong> on
            Pro ($99), alongside Zapier. Two tools charge for
            integrations outright: <strong>Markate</strong> ($10 a month for Zapier, $50 for API access) and{' '}
            <strong>Kickserv</strong> ($50 a month for QuickBooks Desktop).
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="how-we-checked">What we checked</h2>
          <p>
            For each tool we looked for four kinds of integration on its own pages: accounting (QuickBooks
            Online and Desktop, Xero, Sage, MYOB), Zapier, an open API or developer access, and payments. We
            recorded the plan the vendor names and any price it prints. Where a vendor lists an integration
            without a plan, the table says so. Prices are as each vendor prints them, per month. Nothing here
            was tested hands-on; our method is on <Link href="/how-we-review" className={A}>how we review</Link>.
          </p>
          <p>
            QuickBooks has its own page: our{' '}
            <Link href="/quickbooks" className={A}>field service software that works with QuickBooks</Link>{' '}
            guide covers Online versus Desktop support and what syncs, so this page only summarizes it.
          </p>
        </div>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Integrations by tool and plan</h2>
          <p className={SUB}>
            Documented integrations and published prices only, as each vendor prints them. Sources and check
            dates are at the end of this page.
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
          <h2 id="accounting">Accounting: QuickBooks, Xero, Sage and MYOB</h2>
          <p>
            <strong>QuickBooks Online</strong> is the most common connection, but entry plans often leave it
            out. Jobber starts it on Connect and Housecall Pro on Essentials; GorillaDesk adds it on Pro.
            ServiceM8 includes it on its free plan, Kickserv on Start, Service Fusion on Starter, and
            Synchroteam on both plans. <strong>QuickBooks Desktop</strong> is rarer: Service Fusion (Windows
            only), FieldEdge, ServiceTitan and FieldPulse (2024 or newer on Windows) document it, Housecall Pro
            supports it without naming a plan, and Kickserv charges $50 a month for it. The details, including
            Mac support, are in our <Link href="/quickbooks" className={A}>QuickBooks guide</Link>.
          </p>
          <p>
            <strong>Xero</strong> is listed by Jobber (from Connect), ServiceM8 (every plan), ServiceTitan,
            FieldPulse (two-way, Australia and New Zealand accounts only), Synchroteam, Fergus, Commusoft and Tradify. Fergus says its Business
            Performance Dashboard needs an active Xero connection. <strong>MYOB</strong> appears at ServiceM8
            and Fergus. For <strong>Sage</strong>, ServiceTitan lists Sage Intacct for all customers and
            Synchroteam a Sage connector. What each tool sends to Xero and gets back is in our{' '}
            <Link href="/guides/field-service-software-xero" className={A}>field service software with Xero</Link>{' '}
            guide.
          </p>
          <p>
            Workiz is the one conflict worth checking: its pricing page lists QuickBooks Online sync on every
            plan, while its QuickBooks page says it also integrates with Desktop and that data flows one way,
            from Workiz to QuickBooks. Fergus says &ldquo;QuickBooks&rdquo; without naming the edition, and
            Markate lists &ldquo;a QuickBooks integration&rdquo; the same way. Tradify&rsquo;s pricing page names
            QuickBooks Online on every plan and does not mention Desktop.
          </p>

          <h2 id="zapier">Zapier</h2>
          <p>
            Zapier lets you connect a field service tool to other apps with triggers and actions instead of
            code. Where it sits varies widely:
          </p>
          <ul>
            <li><strong>Jobber</strong>: from Connect ($99 a month billed annually for 1 user), alongside a Gusto integration.</li>
            <li><strong>Housecall Pro</strong>: its help center lists Essentials and MAX. Zapier webhooks need a MAX plan and a premium Zapier account.</li>
            <li><strong>GorillaDesk</strong>: from Pro ($99).</li>
            <li><strong>Markate</strong>: a $10 a month add-on.</li>
            <li><strong>Workiz</strong>: Ultimate only.</li>
            <li><strong>Service Fusion</strong>: its help center says the account must be on the Pro Plan. Triggers include New Invoice, Job Status Updated and New Estimate; actions include Create Job and Create Customer.</li>
            <li><strong>FieldPulse, Fergus and ServiceM8</strong>: a Zapier integration is listed, without a plan.</li>
          </ul>
          <p>
            Kickserv&rsquo;s integrations page does not mention Zapier, and we found no Zapier documentation for
            ServiceTitan or Synchroteam on the pages we read.
          </p>

          <h2 id="api">Open API and developer access</h2>
          <p>
            An API lets a developer read and write your data directly, for example to feed a custom
            dashboard or connect software that has no ready-made integration. Four tools keep it on the top
            plan: Jobber (Plus, $399 a month billed annually for 5 users), Housecall Pro (MAX, $299 billed
            annually), Workiz (Ultimate) and Service Fusion (Pro, $552 billed annually). Four make it easier to
            reach: Synchroteam lists a free API and cloud connectors on both plans, ServiceM8 includes the API
            from Starter, GorillaDesk lists open API access on Pro ($99 a month) for pushing in new customers,
            leads and jobs, and Markate sells Connect API and Developer Access for $50 a month on any plan.
            Kickserv says it has an open API &ldquo;so you can build your own integrations&rdquo;, FieldPulse
            documents API keys and rate limits, and Fergus says it provides a public REST API, but none of the
            three names a plan.
          </p>
          <p>
            Among quote-only tools, FieldRoutes lists a Premium API on both plans, FieldEdge offers customer API
            access through a request form, and ServiceTrade lists API access on its Fire Premium suite.
            If you are comparing open source options because you want full control of the code, see{' '}
            <Link href="/guides/open-source-field-service-software" className={A}>open source field service software</Link>.
          </p>

          <h2 id="payments">Payments</h2>
          <p>
            Most tools run their own branded payments: Jobber Payments, Housecall Pro&rsquo;s built-in
            processing, ServiceTitan Payments, Workiz Pay, Service Fusion Payments (powered by PaySimple),
            FieldPulse Payments, ServiceM8 Pay and Fergus Pay (both on Stripe). Others connect to a processor
            you choose: GorillaDesk to Stripe or Square, Synchroteam and Kickserv to Stripe, and Markate to
            Square and PayPal according to its help center. Card and ACH rates are compared in our{' '}
            <Link href="/guides/field-service-invoicing-software" className={A}>field service invoicing software</Link>{' '}
            guide.
          </p>

          <h2 id="other">Other named integrations</h2>
          <ul>
            <li><strong>FieldPulse</strong> lists CompanyCam, Mailchimp, HighLevel, Angi, Thumbtack, NiceJob, QuickBooks Time, Google Calendar and Ruby Receptionist, plus supplier catalogs from City Electric Supply, The Granite Group, Winsupply and Reece.</li>
            <li><strong>Workiz</strong>&rsquo;s pricing page names Google Calendar, Yelp, Thumbtack, Angi Leads, CompanyCam and NiceJob, without saying which plans include them.</li>
            <li><strong>Kickserv</strong> lists Customer Lobby, Podium, Mailchimp and Google contacts and calendar.</li>
            <li><strong>Markate</strong> charges $10 a month each for CompanyCam, NiceJob and Responsibid integrations.</li>
            <li><strong>Fergus</strong> integrates with Groundplan for estimating and takeoff; its supplier integrations run manually on Essentials and automatically on Professional.</li>
            <li><strong>ServiceTrade</strong> lists Sage, NetSuite, Acumatica, Viewpoint Vista, Trimble Spectrum, Foundation and Microsoft Dynamics 365, and says setup, subscription, implementation or third-party fees may apply.</li>
            <li><strong>Commusoft</strong> lists QuickBooks Online, Xero, Stripe, GoCardless and a Zapier integration, plus a Private Application framework for custom integrations; it names no plan for them.</li>
          </ul>

          <h2 id="cost">What integrations add to the bill</h2>
          <p>Arithmetic on published prices only:</p>
          <ul>
            <li><strong>Markate</strong>, one user on monthly billing with Zapier and API access: $49.95 + $10 + $50 = $109.95 a month.</li>
            <li><strong>Kickserv</strong> Run with QuickBooks Desktop: $119 + $50 = $169 a month, or $480 a year for the Desktop sync on its own.</li>
            <li><strong>Service Fusion</strong>: Zapier and the open API need Pro at $552 a month billed annually, $332 more than Starter at $220.</li>
            <li><strong>Jobber</strong> for 5 users billed annually: Connect at $149 includes Zapier; Plus at $399 adds the API, a $250 a month difference.</li>
          </ul>

          <h2 id="choose">How to choose</h2>
          <ul>
            <li><strong>List the systems you must connect</strong> (accounting, payroll, marketing, suppliers) and check each against the plan you would actually buy, not the vendor&rsquo;s full integration list.</li>
            <li><strong>QuickBooks Desktop or Mac</strong>: confirm the edition first in our <Link href="/quickbooks" className={A}>QuickBooks guide</Link>.</li>
            <li><strong>Xero, MYOB or Sage</strong>: shortlist tools that name them, such as ServiceM8, Fergus, Synchroteam or ServiceTitan.</li>
            <li><strong>API on a budget</strong>: Synchroteam, ServiceM8 and GorillaDesk include it below the top plan; Markate sells it as an add-on.</li>
            <li><strong>Plan not stated</strong>: for FieldPulse, Fergus, Kickserv, Commusoft and ServiceM8&rsquo;s Zapier listing, ask which plan includes the integration and get it in writing.</li>
          </ul>
          <p>
            Related guides: <Link href="/guides/field-service-crm-software" className={A}>field service CRM software</Link>{' '}
            and <Link href="/guides/field-service-reporting-software" className={A}>field service reporting software</Link>.
            For full plan prices, see the <Link href="/pricing" className={A}>field service software pricing</Link> guide.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            Check integrations against the plan, not the logo wall. Zapier and API access often need an upper
            plan (Jobber, Housecall Pro, Workiz, Service Fusion), Synchroteam, ServiceM8 and GorillaDesk
            include an API lower down, and Markate and Kickserv charge separately for some connections. Where a vendor names
            no plan, ask before you sign.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/quickbooks" className="text-orange-600 hover:text-orange-800">FSM software with QuickBooks →</Link>
            <Link href="/guides/field-service-invoicing-software" className="text-orange-600 hover:text-orange-800">Field service invoicing software →</Link>
            <Link href="/pricing" className="text-orange-600 hover:text-orange-800">FSM software pricing →</Link>
            <Link href="/guides" className="text-orange-600 hover:text-orange-800">All guides →</Link>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <Link href="/pricing/jobber" className={A}>Jobber pricing</Link>
            <Link href="/pricing/housecall-pro" className={A}>Housecall Pro pricing</Link>
            <Link href="/pricing/servicetitan" className={A}>ServiceTitan pricing</Link>
            <Link href="/pricing/workiz" className={A}>Workiz pricing</Link>
            <Link href="/pricing/service-fusion" className={A}>Service Fusion pricing</Link>
            <Link href="/pricing/fieldpulse" className={A}>FieldPulse pricing</Link>
            <Link href="/pricing/kickserv" className={A}>Kickserv pricing</Link>
            <Link href="/pricing/markate" className={A}>Markate pricing</Link>
            <Link href="/pricing/servicem8" className={A}>ServiceM8 pricing</Link>
            <Link href="/pricing/synchroteam" className={A}>Synchroteam pricing</Link>
            <Link href="/pricing/fergus" className={A}>Fergus pricing</Link>
            <Link href="/pricing/gorilladesk" className={A}>GorillaDesk pricing</Link>
            <Link href="/compare/jobber-vs-markate" className={A}>Jobber vs Markate</Link>
            <Link href="/compare/jobber-vs-synchroteam" className={A}>Jobber vs Synchroteam</Link>
            <Link href="/compare/service-fusion-vs-kickserv" className={A}>Service Fusion vs Kickserv</Link>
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
