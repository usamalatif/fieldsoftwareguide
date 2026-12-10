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
 * /guides/field-service-crm-software: targets "field service CRM software", "field service CRM",
 * "CRM for field service" and "home service CRM". No GSC data for this topic yet.
 *
 * Scope: customer and property records, service history, leads and pipeline, follow-ups and
 * automations, marketing campaigns and review requests, and which plan includes each or sells it as
 * an add-on. Quote follow-up mechanics stay on /guides/field-service-quoting-software, the portal on
 * /guides/customer-portal-software and membership renewals on
 * /guides/hvac-maintenance-agreement-software.
 *
 * Checked: the site's verified pricing, compare and guide pages (dates in `sources`, 2026-11-03 to
 * 2026-11-29), plus five vendor pages fetched once each on 2026-11-30: Workiz Genius Marketing,
 * GorillaDesk Review Engine help, FieldEdge pricing, Housecall Pro Campaigns help and Service
 * Fusion's field service management page. Jobber, Housecall Pro marketing-site and ServiceTitan
 * facts reuse the site's verified pages.
 *
 * Conflicts, both stated on the page: FieldEdge MarketingEdge below Elite showed "No" on the site's
 * 2026-11-24 reading but "Call for Pricing" (and "can be added") on 2026-11-30, so the newer reading
 * is used; Workiz's pricing page sells Genius Marketing separately while its feature page says it is
 * ready from day one of the trial; Housecall Pro's pricing page lists Campaigns without a price while
 * its help article describes Campaigns tiers (figures not used: unclear if add-on prices) with message limits that its own FAQ
 * contradicts.
 *
 * Deliberately not used: Workiz's time-limited new-customer discount and customer-story revenue
 * figures, vendor ratings, review sites, search snippets, and any vendor's claims about other tools.
 * Worked costs are arithmetic on published prices. Nothing tested hands-on.
 */

const PATH = '/guides/field-service-crm-software'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Field Service CRM Software: Leads, Reviews and Plans (2026)'
const DESCRIPTION =
  'Customer records, leads, follow-ups and review requests in 12 field service tools: which plan includes each and who sells marketing as an add-on.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'guides/field-service-crm-software',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'Field service CRM software', href: PATH },
]

type Tool = {
  name: string
  records: string
  leads: string
  followups: string
  marketing: string
}

const tools: Tool[] = [
  {
    name: 'Jobber',
    records: 'Client manager from Core ($29, 1 user, billed annually); one client can hold several properties',
    leads: 'Sales Pipeline add-on, $49 a month; included on Plus',
    followups: 'Quote reminders on all plans; automated quote and invoice follow-ups from Connect ($99)',
    marketing: 'Marketing Suite add-on, $99 a month (campaigns, reviews, referrals); included on Plus ($399, 5 users)',
  },
  {
    name: 'Housecall Pro',
    records: 'Multiple addresses and sub-customers; property profiles hold equipment make, model and serial; equipment tracking listed on Essentials',
    leads: 'Pipeline add-on, no price on the pricing page',
    followups: 'Pipeline resends an estimate up to a third follow-up, then marks it declined',
    marketing: 'Review management on Basic ($59, 1 user); Campaigns listed as an add-on (see below)',
  },
  {
    name: 'ServiceTitan',
    records: 'One customer record with multiple locations, each with its own jobs, equipment and history',
    leads: 'Unsold estimates worked from an Opportunities follow-up screen',
    followups: 'Lists memberships expiring soon so CSRs can work renewals',
    marketing: 'Campaign automation in the Demand AI package; Marketing Pro is a Pro product, placement and price not published',
  },
  {
    name: 'Workiz',
    records: 'Client history and tags (named on its marketing page); equipment tracking on Ultimate',
    leads: 'Genius Leads (AI) on Pro and Ultimate',
    followups: 'Automations: 5 on Standard, 10 on Pro, 30 on Ultimate; two-way texting on every plan',
    marketing: 'Genius Marketing (email and SMS campaigns, Google review management) sold separately; no price published',
  },
  {
    name: 'FieldEdge',
    records: 'Not described on the pages we read',
    leads: 'Prospect tracking on Premier and Elite, not on Select',
    followups: 'Integrated SMS texting on every plan',
    marketing: 'MarketingEdge (email, two-way texting, forms, campaigns) included on Elite; call for pricing on Select and Premier',
  },
  {
    name: 'Service Fusion',
    records: 'Customer management on Starter ($220, unlimited users, billed annually); multiple contacts and service locations; customer history in the tech app',
    leads: 'Tracks referral sources (plan not named)',
    followups: 'Text message alerts on Starter; integrated voice and text from Plus ($339)',
    marketing: 'No marketing or review tool listed on its pricing page',
  },
  {
    name: 'GorillaDesk',
    records: 'Custom fields, custom job statuses and Smart Views on Growth',
    leads: 'Sales pipelines on Growth ($149 for the first route)',
    followups: 'Email and SMS automations on every plan from Basic ($49 for the first route)',
    marketing: 'Review Engine on Pro ($99 for the first route), switched on under Addons; no separate price given',
  },
  {
    name: 'QuoteIQ',
    records: 'ClientHub in-app calling and texting from Pro; Atlas property details sold per purchase ($99 per ZIP code)',
    leads: 'Up to 5 pipelines on Elite ($299.99, 10 users); unlimited pipelines and Sales Team Tracker on Max ($699.99, 20 users)',
    followups: 'Email and text automation from Pro ($199.99, 4 users)',
    marketing: 'Google Business Profile reviews from Essentials ($29.99, 1 user); mass text and email campaigns from Elite',
  },
  {
    name: 'Markate',
    records: 'Not described on its pricing page',
    leads: 'Leads pipeline included; automated lead capture contact form $10 a month',
    followups: 'Automated SMS drip campaigns, 10¢ per SMS',
    marketing: 'A la carte: Automated Ask for Review $10 a month, email blast $10 per 2,000 emails, postcards $1.10 each',
  },
  {
    name: 'Service Autopilot',
    records: 'Customer management on Startup ($49 a month plus a sign-up fee, annual rates)',
    leads: 'Lead tracking from PRO ($199)',
    followups: 'Email template builder on PRO; automation workflows on PRO PLUS ($499)',
    marketing: 'Two-way texting and email integration listed on Elite; its chart shows call for pricing',
  },
  {
    name: 'PestPac',
    records: 'Customer management in the core platform of every package',
    leads: 'Sales Center on Premium and Platinum; an add-on on Pro',
    followups: 'Communication Center on Premium and Platinum; an add-on on Pro',
    marketing: 'No marketing tool named on its pricing page; Online Reviews listed among WorkWave’s pest features; no prices published',
  },
  {
    name: 'FieldRoutes',
    records: 'Priced by number of active customers; CSV export of names, addresses, emails and balances',
    leads: 'Lead Management and mobile sales on both plans (Growth and Corporate)',
    followups: 'Automated communication and reminders on both plans; texts $0.05 per 160 characters, mailed letters $1.13',
    marketing: 'Marketing Pro (email and direct mail campaigns) billed separately for each office or location; no price published',
  },
]

const cols: { key: keyof Omit<Tool, 'name'>; label: string }[] = [
  { key: 'records', label: 'Customer and property records' },
  { key: 'leads', label: 'Leads and pipeline' },
  { key: 'followups', label: 'Follow-ups and automations' },
  { key: 'marketing', label: 'Marketing and review requests' },
]

const addOns: { tool: string; product: string; sold: string }[] = [
  { tool: 'Jobber', product: 'Marketing Suite; Sales Pipeline', sold: '$99 and $49 a month below Plus; both included on Plus' },
  { tool: 'Housecall Pro', product: 'Campaigns; Pipeline', sold: 'Listed as add-ons on the pricing page without prices' },
  { tool: 'Workiz', product: 'Genius Marketing', sold: 'Sold separately on every plan; no price published' },
  { tool: 'FieldEdge', product: 'MarketingEdge', sold: 'Included on Elite; call for pricing on Select and Premier' },
  { tool: 'ServiceTitan', product: 'Marketing Pro', sold: 'Pro product; package placement and price not published' },
  { tool: 'FieldRoutes', product: 'Marketing Pro', sold: 'Billed separately per office or location; no price published' },
  { tool: 'Markate', product: 'Review requests, blasts, postcards, lead form', sold: 'Priced item by item, mostly $10 a month or per message' },
]

const faqs = [
  {
    question: 'What does a field service CRM do?',
    answer:
      'It keeps the customer side of the business in one place: contact details, service addresses and properties, past jobs, equipment, and notes, plus the steps before and after a job, such as tracking leads, following up on quotes, asking for reviews and sending campaigns to past customers. In the tools we checked, customer records are built in, while marketing and pipeline features are often an add-on or a higher plan.',
  },
  {
    question: 'Which field service software includes review requests on the cheapest plan?',
    answer:
      'QuoteIQ lists Google Business Profile reviews on Essentials ($29.99 a month, 1 user), and Housecall Pro lists review management on Basic ($59 a month billed annually, 1 user). GorillaDesk’s Review Engine is on Pro ($99 a month for the first route). Markate sells Automated Ask for Review for $10 a month, and Jobber includes reviews in its $99 Marketing Suite add-on or on Plus.',
  },
  {
    question: 'Which field service tools sell marketing as an add-on?',
    answer:
      'Jobber (Marketing Suite, $99 a month, included on Plus), Housecall Pro (Campaigns, no price on its pricing page), Workiz (Genius Marketing, no price published), FieldEdge (MarketingEdge, call for pricing below Elite), FieldRoutes (Marketing Pro, billed per office), ServiceTitan (Marketing Pro) and Markate, which prices each marketing tool separately.',
  },
  {
    question: 'Which tools include a sales pipeline for leads?',
    answer:
      'Markate includes a leads pipeline in its base price. GorillaDesk puts sales pipelines on Growth, QuoteIQ on Elite (up to 5) and Max (unlimited), PestPac Sales Center on Premium (an add-on on Pro), Service Autopilot lead tracking on PRO and FieldEdge prospect tracking on Premier and Elite. FieldRoutes lists lead management on both plans. Jobber and Housecall Pro sell Pipeline as an add-on.',
  },
  {
    question: 'Can one customer have more than one property?',
    answer:
      'Yes in the tools that document it. A Jobber client can hold several properties, Housecall Pro supports multiple addresses and sub-customers billed to a different party, ServiceTitan keeps multiple locations under one customer with their own jobs, equipment and history, and Service Fusion manages multiple service locations and contacts per customer.',
  },
  {
    question: 'Is a field service CRM the same as a customer portal?',
    answer:
      'No. The CRM is the office’s record of the customer and the tools for winning and keeping them. A customer portal is what the customer logs into to approve quotes, pay and book. Our customer portal guide covers which plans include one.',
  },
]

const sources = [
  { name: 'Jobber pricing (client manager on Core, Marketing Suite and Sales Pipeline add-ons, Plus)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-03' },
  { name: 'Jobber help: properties', url: 'https://help.getjobber.com/en/articles/properties/', checked: '2026-11-19' },
  { name: 'Jobber help: quote approvals (reminders, follow-ups)', url: 'https://help.getjobber.com/en/articles/quote-approvals/', checked: '2026-11-20' },
  { name: 'Housecall Pro pricing (review management on Basic, equipment tracking on Essentials, add-ons)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'Housecall Pro help: multiple addresses per customer', url: 'https://help.housecallpro.com/en/articles/932653-add-multiple-addresses-to-a-customer', checked: '2026-11-19' },
  { name: 'Housecall Pro help: sub-customers (parent/child billing)', url: 'https://help.housecallpro.com/en/articles/910988-set-up-sub-customers-parent-child-billing', checked: '2026-11-19' },
  { name: 'Housecall Pro help: property profiles', url: 'https://help.housecallpro.com/en/articles/3703307-property-profile', checked: '2026-11-20' },
  { name: 'Housecall Pro help: getting started with Pipeline', url: 'https://help.housecallpro.com/en/articles/6185127-getting-started-with-pipeline', checked: '2026-11-20' },
  { name: 'Housecall Pro help: Campaigns overview and FAQ (dated July 17, 2026)', url: 'https://help.housecallpro.com/en/articles/7974676-campaigns-overview-and-faq', checked: '2026-11-30' },
  { name: 'ServiceTitan pricing (Core, Demand AI, Field AI, MAX; Pro products)', url: 'https://www.servicetitan.com/pricing', checked: '2026-11-24' },
  { name: 'ServiceTitan help: customer record and locations', url: 'https://help.servicetitan.com/docs/how-do-you-separate-locations-under-the-same-billing-profile', checked: '2026-11-19' },
  { name: 'ServiceTitan help: follow up on expiring memberships', url: 'https://help.servicetitan.com/docs/follow-up-on-expiring-memberships', checked: '2026-11-20' },
  { name: 'ServiceTitan Form 10-K, fiscal year ended January 31, 2026 (pricing by users)', url: 'https://www.sec.gov/Archives/edgar/data/1638826/000163882626000028/ttan-20260131.htm', checked: '2026-11-24' },
  { name: 'Workiz pricing plans (automations, Genius Leads, Genius Marketing sold separately)', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-11-24' },
  { name: 'Workiz Genius Marketing', url: 'https://www.workiz.com/features/genius-marketing/', checked: '2026-11-30' },
  { name: 'FieldEdge pricing (prospect tracking, MarketingEdge by plan, FAQ)', url: 'https://fieldedge.com/pricing/', checked: '2026-11-30' },
  { name: 'Service Fusion pricing (customer management, texting by plan)', url: 'https://www.servicefusion.com/pricing', checked: '2026-11-24' },
  { name: 'Service Fusion field service management software (contacts, locations, referral sources)', url: 'https://www.servicefusion.com/field-service-management-software', checked: '2026-11-30' },
  { name: 'Service Fusion mobile apps (customer history in the field)', url: 'https://www.servicefusion.com/mobile-apps-for-field-service', checked: '2026-11-24' },
  { name: 'GorillaDesk pricing (plans per route, automations, review engine, pipelines)', url: 'https://gorilladesk.com/pricing/', checked: '2026-11-25' },
  { name: 'GorillaDesk help: features available on the Growth plan', url: 'https://intercom.help/gorilladesk/en/articles/8569025-features-available-on-the-growth-plan', checked: '2026-11-25' },
  { name: 'GorillaDesk help: Review Engine (Pro plan)', url: 'https://intercom.help/gorilladesk/en/articles/8923191-review-engine', checked: '2026-11-30' },
  { name: 'QuoteIQ pricing (plans, features by plan)', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
  { name: 'QuoteIQ help: pricing plans 2026 (reviews, pipelines, Atlas property details)', url: 'https://intercom.help/quoteiq/en/articles/16152075-quoteiq-pricing-plans-2026', checked: '2026-11-28' },
  { name: 'Markate pricing (leads pipeline, marketing add-ons)', url: 'https://www.markate.com/pricing', checked: '2026-11-29' },
  { name: 'Service Autopilot pricing (plans, features, chart)', url: 'https://www.serviceautopilot.com/pricing/', checked: '2026-11-29' },
  { name: 'PestPac pricing: Essential, Pro, Premium and Platinum packages (per user, per year, five-user minimum)', url: 'https://www.pestpac.com/pricing', checked: '2026-12-10' },
  { name: 'WorkWave pest control software (online reviews, marketing automation)', url: 'https://www.workwave.com/industries/pest-control-software', checked: '2026-11-29' },
  { name: 'FieldRoutes pricing: Growth and Corporate plans', url: 'https://www.fieldroutes.com/company/pricing', checked: '2026-11-28' },
  { name: 'FieldRoutes Terms of Service (usage charges, Marketing Pro billing)', url: 'https://www.fieldroutes.com/terms-of-service', checked: '2026-11-28' },
  { name: 'FieldRoutes Marketing Pro', url: 'https://www.fieldroutes.com/pro/marketing', checked: '2026-11-28' },
  { name: 'FieldRoutes right to your data (CSV export)', url: 'https://www.fieldroutes.com/company/right-to-your-data', checked: '2026-11-28' },
  { name: 'Kickserv pricing (reminders, custom fields)', url: 'https://www.kickserv.com/pricing', checked: '2026-11-24' },
  { name: 'Commusoft field sales CRM', url: 'https://www.commusoft.com/en-us/features/field-sales-crm/', checked: '2026-11-20' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function FieldServiceCrmSoftwarePage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="guides/field-service-crm-software"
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
            Field service CRM software: <span className="text-orange-400">what each plan includes</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Customer and property records, leads, follow-ups, campaigns and review requests in 12 field
            service tools, checked against their own pricing pages and help centers in November 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            Where vendors document customer records, they sit on the entry plan; the differences are in
            leads, automation and marketing. <strong>Markate</strong> includes a leads pipeline in its base price,{' '}
            <strong>GorillaDesk</strong> puts sales pipelines on Growth and <strong>QuoteIQ</strong> on Elite.
            For review requests, <strong>QuoteIQ</strong> lists Google reviews on its $29.99 Essentials plan and{' '}
            <strong>Housecall Pro</strong> review management on Basic ($59 a month billed annually).{' '}
            <strong>Jobber</strong> sells Marketing Suite ($99 a month) and Sales Pipeline ($49) as add-ons,
            both included on Plus, and Workiz, FieldEdge, FieldRoutes and ServiceTitan sell their marketing
            products separately or on top tiers, mostly without published prices.
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="what-counts">What we counted as CRM</h2>
          <ul>
            <li><strong>Customer and property records</strong>: contacts, service addresses, properties, equipment and the history of past jobs.</li>
            <li><strong>Leads and pipeline</strong>: tracking enquiries and open quotes until they become booked work.</li>
            <li><strong>Follow-ups and automations</strong>: messages that go out without someone remembering to send them.</li>
            <li><strong>Marketing and review requests</strong>: campaigns to past customers and asking for online reviews.</li>
          </ul>
          <p>
            Two related topics have their own guides. What customers see when they log in to approve and pay
            is in our <Link href="/guides/customer-portal-software" className={A}>customer portal software</Link>{' '}
            guide, and quote options, approvals and quote follow-up timing are in{' '}
            <Link href="/guides/field-service-quoting-software" className={A}>field service quoting software</Link>.
          </p>
        </div>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>CRM features by vendor and plan</h2>
          <p className={SUB}>
            Documented features and published prices only, not a hands-on test. Prices are USD per month.
            Sources and check dates are at the end of this page.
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

        <section className="mt-12" id="add-ons">
          <h2 className={H2}>Where marketing costs extra</h2>
          <p className={SUB}>
            Marketing and pipeline products sold outside the base plan, as each vendor lists them.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full min-w-[620px] border-collapse text-left text-[13px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  {['Software', 'Product', 'How it is sold'].map((h) => (
                    <th key={h} scope="col" className="p-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {addOns.map((r) => (
                  <tr key={r.tool} className="align-top">
                    <th scope="row" className="p-3 font-semibold text-slate-900 dark:text-white">{r.tool}</th>
                    <td className="p-3">{r.product}</td>
                    <td className="p-3">{r.sold}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="records">Customer and property records</h2>
          <p>
            Jobber (client manager on Core), Service Fusion (Starter), Service Autopilot (Startup) and
            PestPac (Essential) list customer management on their entry plans. The useful question is
            how a tool handles customers with more than one address and how much history a technician can
            see. A <strong>Jobber</strong> client
            can hold several properties, and you can add a contact such as a property manager to many
            properties at once. <strong>Housecall Pro</strong> supports multiple addresses per customer and
            sub-customers billed to a different party, and its property profiles store equipment make, model
            and serial number; customer equipment tracking is listed on Essentials. <strong>ServiceTitan</strong>{' '}
            keeps multiple locations under one customer record, each with its own jobs, equipment and history.{' '}
            <strong>Service Fusion</strong> lists multiple contacts, multiple service locations and
            communication preferences per customer, and technicians can open customer history in its mobile
            app.
          </p>
          <p>
            For equipment-heavy trades, see our{' '}
            <Link href="/guides/hvac-maintenance-agreement-software" className={A}>HVAC maintenance agreement software</Link>{' '}
            guide, which covers agreements tied to the units they cover and renewal reminders.
          </p>

          <h2 id="leads">Leads and sales pipeline</h2>
          <p>
            A pipeline shows every enquiry and open quote on its way to a booked job. It is the CRM feature
            most often placed on a higher plan or sold separately:
          </p>
          <ul>
            <li><strong>Included in the base price</strong>: Markate lists a leads pipeline among the features with no price tag.</li>
            <li><strong>On a higher plan</strong>: GorillaDesk sales pipelines on Growth; QuoteIQ up to 5 pipelines on Elite and unlimited on Max; Service Autopilot lead tracking from PRO; FieldEdge prospect tracking on Premier and Elite; Workiz Genius Leads on Pro and Ultimate; PestPac Sales Center on Premium, or as an add-on on Pro.</li>
            <li><strong>On every plan</strong>: FieldRoutes lists lead management and mobile sales on both Growth and Corporate.</li>
            <li><strong>Add-on</strong>: Jobber Sales Pipeline ($49 a month, included on Plus) and Housecall Pro Pipeline (no price on its pricing page), which resends an estimate after a set number of days and declines it after the third follow-up.</li>
          </ul>

          <h2 id="follow-ups">Follow-ups and automations</h2>
          <p>
            <strong>GorillaDesk</strong> includes email and SMS automations on Basic. <strong>Jobber</strong>{' '}
            sends quote reminders on every plan and adds automated quote and invoice follow-ups on Connect.{' '}
            <strong>Workiz</strong> counts automations by plan: 5 on Standard, 10 on Pro and 30 on Ultimate.{' '}
            <strong>QuoteIQ</strong> adds email and text automation on Pro, and{' '}
            <strong>Service Autopilot</strong> adds automation workflows on PRO PLUS. On the usage side,{' '}
            <strong>FieldRoutes</strong> charges $0.05 per 160 characters for texts and $1.13 per mailed letter
            under its terms, with email at $0.00, and <strong>Markate</strong> charges 10¢ per SMS for drip
            campaigns.
          </p>

          <h2 id="reviews">Review requests</h2>
          <p>
            <strong>QuoteIQ</strong> lists Google Business Profile reviews on Essentials ($29.99 a month, 1
            user), and <strong>Housecall Pro</strong> lists review management on Basic ($59 a month billed
            annually). <strong>GorillaDesk</strong>&rsquo;s help center says its Review Engine is on the Pro plan
            and is switched on under Addons, with no separate price given. It sends a service rating after a
            completed job and a likely-to-recommend rating, which GorillaDesk suggests sending only every 60 to
            90 days, and both appear in its reports. <strong>Markate</strong> sells Automated Ask for Review at
            $10 a month and also lists NiceJob and Responsibid at $10 a month each.{' '}
            <strong>Jobber</strong> puts reviews in its Marketing Suite. <strong>Workiz</strong>&rsquo;s Genius
            Marketing includes a Reputation Manager for Google reviews.
          </p>

          <h2 id="marketing">Marketing campaigns</h2>
          <h3>Jobber</h3>
          <p>
            Marketing Suite costs $99 a month and covers campaigns, reviews, referrals, a job showcase, social
            posting and a marketing plan. It is included on Plus ($399 a month for 5 users, billed annually).
            See <Link href="/pricing/jobber" className={A}>Jobber pricing</Link>.
          </p>
          <h3>Housecall Pro</h3>
          <p>
            Its pricing page lists Campaigns as an add-on without a price. Its Campaigns help article, dated
            July 17, 2026, describes one-time SMS and email campaigns and campaign flows, says some email
            features are not available on Basic, and is limited to US businesses. It describes Campaigns tiers
            with monthly message limits, but its own FAQ gives different email limits, so get the Campaigns
            price and limits in writing. See{' '}
            <Link href="/pricing/housecall-pro" className={A}>Housecall Pro pricing</Link>.
          </p>
          <h3>Workiz</h3>
          <p>
            Genius Marketing combines a Campaign Manager for email and SMS campaigns with a Reputation
            Manager, and Workiz says it runs on your job data, client history and tags. The pricing page lists
            it as sold separately with no price, while the Genius Marketing page says it is ready from day one
            of the free trial. Ask whether it stays on after the trial and at what price. See{' '}
            <Link href="/pricing/workiz" className={A}>Workiz pricing</Link>.
          </p>
          <h3>FieldEdge</h3>
          <p>
            MarketingEdge covers email, two-way texting, forms and campaigns. It is included on Elite and
            shown as call for pricing on Select and Premier, and FieldEdge&rsquo;s FAQ says it can be added to
            those tiers. No plan prices are published. See{' '}
            <Link href="/pricing/fieldedge" className={A}>FieldEdge pricing</Link>.
          </p>
          <h3>ServiceTitan, FieldRoutes and PestPac</h3>
          <p>
            ServiceTitan&rsquo;s Demand AI package adds campaign automation and AI targeting on top of Core,
            and Marketing Pro is listed separately as a Pro product without a price. FieldRoutes Marketing Pro
            runs email and direct mail campaigns and, under FieldRoutes&rsquo; terms, is billed separately for
            each office or location based on active contacts, direct mail orders and features. PestPac&rsquo;s
            pricing page names no marketing tool, only Communication Center and Sales Center. None of the
            three publishes a price. See{' '}
            <Link href="/pricing/servicetitan" className={A}>ServiceTitan</Link>,{' '}
            <Link href="/pricing/fieldroutes" className={A}>FieldRoutes</Link> and{' '}
            <Link href="/pricing/pestpac" className={A}>PestPac</Link> pricing, or{' '}
            <Link href="/compare/fieldroutes-vs-pestpac" className={A}>FieldRoutes vs PestPac</Link>.
          </p>
          <h3>Markate and QuoteIQ</h3>
          <p>
            Markate prices marketing item by item: email blasts $10 per 2,000 emails, SMS blasts $10 setup plus
            5¢ per segment, postcards $1.10 each and Deals and Promotions at $10 a month. QuoteIQ includes mass
            text and email campaigns from Elite ($299.99 a month, 10 users). See{' '}
            <Link href="/pricing/markate" className={A}>Markate pricing</Link> and{' '}
            <Link href="/pricing/quoteiq" className={A}>QuoteIQ pricing</Link>.
          </p>

          <h2 id="costs">What the CRM extras add, on published prices</h2>
          <ul>
            <li><strong>Jobber, 5 users</strong>: Grow at $229 plus Marketing Suite ($99) and Sales Pipeline ($49) is $377 a month, against $399 for Plus, which includes both. Annual prepaid rates.</li>
            <li><strong>Jobber, 1 user</strong>: Connect at $99 plus both add-ons is $247 a month.</li>
            <li><strong>GorillaDesk, one route</strong>: Pro with the Review Engine is $99; Growth adds sales pipelines for $50 more, at $149.</li>
            <li><strong>Markate, owner only, billed yearly</strong>: $45.95 plus review requests ($10) and the lead capture form ($10) is $65.95 a month.</li>
          </ul>
          <p>
            Text and mail charges come on top wherever they are metered. Full plan prices are on each
            vendor&rsquo;s pricing page and in our{' '}
            <Link href="/pricing" className={A}>field service software pricing</Link> guide.
          </p>

          <h2 id="others">Also checked</h2>
          <p>
            <strong>Kickserv</strong> lists automated email and text reminders on Start ($60, 5 users) and
            custom fields on Run ($119, 10 users); its pricing page lists no marketing or pipeline product. <strong>Commusoft</strong>{' '}
            markets a field sales CRM with automated follow-up reminders and win/loss sales reports; its prices
            are quote only. See <Link href="/pricing/kickserv" className={A}>Kickserv pricing</Link> and{' '}
            <Link href="/pricing/commusoft" className={A}>Commusoft pricing</Link>.
          </p>

          <h2 id="choose">How to choose</h2>
          <ul>
            <li><strong>Reviews at the lowest entry price</strong>: QuoteIQ Essentials or Housecall Pro Basic.</li>
            <li><strong>A pipeline without an add-on</strong>: Markate, or GorillaDesk Growth and QuoteIQ Elite if you need their other features.</li>
            <li><strong>Marketing bundled into one plan</strong>: Jobber Plus includes Marketing Suite and Sales Pipeline; FieldEdge Elite includes MarketingEdge.</li>
            <li><strong>Multi-property and commercial customers</strong>: Jobber, Housecall Pro, ServiceTitan and Service Fusion document several properties or locations per customer.</li>
            <li><strong>Quote-only vendors</strong>: ask whether marketing is in the package or priced on top, and whether texts and mail are metered.</li>
          </ul>
          <p>
            For two common head-to-heads, see{' '}
            <Link href="/compare/jobber-vs-housecall-pro" className={A}>Jobber vs Housecall Pro</Link> and{' '}
            <Link href="/compare/jobber-vs-markate" className={A}>Jobber vs Markate</Link>. How we check vendor
            claims is explained on <Link href="/how-we-review" className={A}>how we review</Link>.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            Where vendors document customer records, they come on the entry plan; leads, automation and
            marketing are where plans and add-ons split. If reviews are the priority, QuoteIQ Essentials and Housecall Pro Basic include them at entry
            price. If you want a pipeline and campaigns, compare a vendor&rsquo;s top plan with its base plan plus
            add-ons, and get any unpublished marketing price in writing before you sign.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/guides/customer-portal-software" className="text-orange-600 hover:text-orange-800">Customer portal software →</Link>
            <Link href="/guides/field-service-quoting-software" className="text-orange-600 hover:text-orange-800">Field service quoting software →</Link>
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
