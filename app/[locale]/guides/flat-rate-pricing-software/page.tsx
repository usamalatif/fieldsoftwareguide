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
 * /guides/flat-rate-pricing-software: targets "flat rate pricing software", "flat rate price book" and
 * "pricebook software for contractors". No GSC data for this topic yet.
 *
 * Scope: the price book behind quotes and invoices (flat-rate items, ready-made trade content, options,
 * markup and supplier price updates) and which plan includes it. E-signature, deposits, follow-ups and
 * financing stay on /guides/field-service-quoting-software, whose short price book section links here.
 *
 * Checked 2026-12-02 (fetched once each): FieldEdge flat rate pricing page and pricing (single-option
 * quotes on Select, multi-option on Premier and Elite); Service Fusion flat rate page (Profit Rhino
 * integration); Workiz Price Book Pro page; FieldPulse Pricebook overview (add-on); Fergus help on
 * automated and custom CSV price books; ServiceM8 US pricing. Reused from the site's verified pages with
 * their own dates: Housecall Pro pricing and Profit Rhino help, ServiceTitan pricing and Pricebook Pro,
 * Workiz pricing (flat rate on Ultimate), QuoteIQ trade pages (price book units and minimums), Fergus US
 * pricing, Service Fusion pricing, Jobber pricing and quote help.
 *
 * Deliberately not used: vendor savings and ticket-size claims (Service Fusion per-technician savings,
 * Workiz "up to 80%"), the FieldEdge "limited-time discounts" banner, Profit Rhino's own partner list,
 * search-snippet claims, any statement that flat rate is better than hourly for every business. Fergus
 * supplier examples on its help pages are Australian and New Zealand suppliers, so no US supplier is
 * named. Nothing tested hands-on.
 */

const PATH = '/guides/flat-rate-pricing-software'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Flat Rate Pricing Software: Price Books Compared (2026)'
const DESCRIPTION =
  'Which field service tools include a flat-rate price book, which sell ready-made HVAC and plumbing content, and how options, markup and supplier prices work.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'guides/flat-rate-pricing-software',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'Flat rate pricing software', href: PATH },
]

type Tool = {
  name: string
  href: string
  book: string
  content: string
  options: string
  plan: string
}

const tools: Tool[] = [
  {
    name: 'Housecall Pro',
    href: '/pricing/housecall-pro',
    book: 'Price book on Basic; flat-rate pricing with profit margins on Essentials',
    content: 'Profit Rhino HVAC, plumbing, drain cleaning and electrical price books, $199 a month extra',
    options: 'Multi-option estimates (plan not named); sales proposal tool on MAX',
    plan: 'Basic $59, Essentials $149 a month billed annually',
  },
  {
    name: 'ServiceTitan',
    href: '/pricing/servicetitan',
    book: 'Pricebook in its Core package',
    content: 'Pricebook Pro add-on: flat-rate content with one-click good, better and best templates; price not published',
    options: 'Good, better, best templates through Pricebook Pro',
    plan: 'Quote only, priced by users',
  },
  {
    name: 'FieldEdge',
    href: '/pricing/fieldedge',
    book: 'Price book and flat-rate pricing on every plan',
    content: 'FieldEdge Flat Rate: a pricing and repairs database for the fleet, on mobile, syncing with QuickBooks',
    options: 'Single-option quotes on Select; multi-option quotes on Premier and Elite',
    plan: 'Select, Premier and Elite all “Request Pricing”',
  },
  {
    name: 'Workiz',
    href: '/pricing/workiz',
    book: 'Price book on every plan; flat rate on Ultimate',
    content: 'Price Book Pro: thousands of preloaded HVAC, plumbing and electrical tasks, labor rates and parts with images; plan not stated',
    options: 'Margins adjustable in Price Book Pro; estimates with service tiers',
    plan: 'Every plan “Request pricing”',
  },
  {
    name: 'FieldPulse',
    href: '/pricing/fieldpulse',
    book: 'Pricebook is a paid add-on (Sales Suite)',
    content: 'None described; you build flat-rate jobs with labor hours, materials and markup',
    options: 'Good, Better, Best display; add-on lists for upsells; pricing by unit for glass, fencing, flooring or drywall',
    plan: 'Seat-based quote; add-on price not published',
  },
  {
    name: 'Service Fusion',
    href: '/pricing/service-fusion',
    book: 'Flat rate through an integration',
    content: 'Flat Rate integration powered by Profit Rhino: over 30,000 repair types, including common OEM parts; plan and price not stated',
    options: 'Estimate options on Plus and Pro',
    plan: 'Starter $220, Plus $339, Pro $552 a month billed annually, unlimited users',
  },
  {
    name: 'QuoteIQ',
    href: '/pricing/quoteiq',
    book: 'Price book on every plan',
    content: 'None; you set your own services',
    options: 'Rates per square foot, linear foot or stall with minimums, shown on its trade pages; options estimates',
    plan: 'Essentials $29.99 a month (1 user), billed monthly',
  },
  {
    name: 'ServiceM8',
    href: '/pricing/servicem8',
    book: 'Materials and labour on quotes and invoices on every plan',
    content: 'None described',
    options: 'Quote options on every plan; bundles from Growing; supplier invoice import from Starter; markup billing on Premium',
    plan: 'Free (30 jobs); Starter $29; Growing $79; Premium $149 a month, in USD',
  },
  {
    name: 'Fergus',
    href: '/pricing/fergus',
    book: 'Price books on Essentials',
    content: 'None; upload supplier price books by CSV or receive them by a supplier email feed',
    options: 'CSV needs product code, name and cost price (sell price optional); Professional adds automatic supplier integrations',
    plan: 'Essentials from $31, Professional from $40 a month (US pricing page)',
  },
  {
    name: 'Jobber',
    href: '/pricing/jobber',
    book: 'No dedicated flat-rate price book in our sources',
    content: 'None described',
    options: 'Optional line items customers can tick, from Grow',
    plan: 'Core from $29; Grow $149 a month billed annually (1 user)',
  },
]

const cols: { key: keyof Omit<Tool, 'name' | 'href'>; label: string }[] = [
  { key: 'book', label: 'Price book and flat rate' },
  { key: 'content', label: 'Ready-made content' },
  { key: 'options', label: 'Options, markup and supplier prices' },
  { key: 'plan', label: 'Plan and published price' },
]

const faqs = [
  {
    question: 'What is flat rate pricing software?',
    answer:
      'It is a price book inside field service software that stores a fixed price for each task, so every technician quotes the same amount for the same job. The price usually already includes labor, parts and your margin. Some tools add ready-made content, such as Profit Rhino or ServiceTitan’s Pricebook Pro, so you do not build every task yourself.',
  },
  {
    question: 'Which field service software includes flat-rate pricing?',
    answer:
      'FieldEdge includes a price book and flat-rate pricing on every plan. Housecall Pro adds flat-rate pricing on Essentials ($149 a month billed annually). Workiz lists flat rate on Ultimate, ServiceTitan includes its pricebook in Core, and FieldPulse sells its Pricebook as a paid add-on.',
  },
  {
    question: 'How much does a ready-made flat-rate price book cost?',
    answer:
      'Housecall Pro sells Profit Rhino’s HVAC, plumbing, drain cleaning and electrical price books for $199 a month on top of the plan. ServiceTitan’s Pricebook Pro, Workiz’s Price Book Pro, FieldEdge Flat Rate and Service Fusion’s Profit Rhino integration do not publish a price on the pages we read.',
  },
  {
    question: 'Can I show good, better and best options from the price book?',
    answer:
      'Yes in several tools. ServiceTitan’s Pricebook Pro has one-click good, better and best templates, FieldPulse can show Pricebook jobs as Good, Better, Best, FieldEdge has multi-option quotes on Premier and Elite, and ServiceM8 lists quote options on every plan.',
  },
  {
    question: 'How do I keep price book costs up to date?',
    answer:
      'Ready-made content providers say they update prices: Workiz says Price Book Pro adjusts for inflation, tariffs and cost changes, and FieldEdge calls its database always up to date. If you build your own, Fergus lets you upload supplier price books by CSV or receive them by email, and ServiceM8 imports supplier invoices from Starter.',
  },
  {
    question: 'Is flat rate pricing only for HVAC, plumbing and electrical?',
    answer:
      'The ready-made content is mostly for those trades: Profit Rhino, Pricebook Pro, Price Book Pro and FieldEdge Flat Rate all describe HVAC, plumbing and electrical work. Other trades usually build their own price book; QuoteIQ prices by square foot, linear foot or stall, and FieldPulse prices products like fencing or flooring by unit.',
  },
]

const sources = [
  { name: 'FieldEdge flat rate pricing software', url: 'https://fieldedge.com/flat-rate-pricing-software/', checked: '2026-12-02' },
  { name: 'FieldEdge pricing (single and multi-option quotes by plan)', url: 'https://fieldedge.com/pricing/', checked: '2026-12-02' },
  { name: 'FieldEdge pricing (flat-rate price book on every plan)', url: 'https://fieldedge.com/pricing/', checked: '2026-11-24' },
  { name: 'Service Fusion flat rate (Profit Rhino integration)', url: 'https://www.servicefusion.com/flat-rate', checked: '2026-12-02' },
  { name: 'Service Fusion pricing (plans; estimate options on Plus and Pro)', url: 'https://www.servicefusion.com/pricing', checked: '2026-11-24' },
  { name: 'Workiz Price Book Pro', url: 'https://www.workiz.com/features/price-book-pro/', checked: '2026-12-02' },
  { name: 'Workiz pricing plans (price book on every plan, flat rate on Ultimate)', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-11-19' },
  { name: 'Workiz estimates (service tiers)', url: 'https://www.workiz.com/features/estimates/', checked: '2026-11-20' },
  { name: 'FieldPulse help: Pricebook overview (add-on)', url: 'https://help.fieldpulse.com/add-ons/sales-suite/pricebook-overview.md', checked: '2026-12-02' },
  { name: 'FieldPulse pricing (seat-based quote)', url: 'https://www.fieldpulse.com/pricing', checked: '2026-12-02' },
  { name: 'Fergus help: automated price books', url: 'https://help.fergus.com/en/articles/10198235-automated-price-books', checked: '2026-12-02' },
  { name: 'Fergus help: upload a custom CSV price book', url: 'https://help.fergus.com/en/articles/10172627-upload-a-custom-csv-price-book', checked: '2026-12-02' },
  { name: 'Fergus US pricing (price books on Essentials, supplier integrations on Professional)', url: 'https://fergus.com/us/pricing/', checked: '2026-12-07' },
  { name: 'ServiceM8 US pricing (quote options, bundles, supplier invoice import, markup billing)', url: 'https://www.servicem8.com/us/pricing', checked: '2026-12-02' },
  { name: 'Housecall Pro pricing (price book, flat rate, sales proposal tool)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'Housecall Pro help: Profit Rhino overview', url: 'https://help.housecallpro.com/en/articles/8754493-profit-rhino-overview', checked: '2026-11-20' },
  { name: 'Housecall Pro help: multi-option estimates', url: 'https://help.housecallpro.com/en/articles/2883373-create-multi-option-estimates', checked: '2026-11-20' },
  { name: 'ServiceTitan pricing (Pricebook in Core)', url: 'https://www.servicetitan.com/pricing', checked: '2026-11-24' },
  { name: 'ServiceTitan Pricebook Pro', url: 'https://www.servicetitan.com/features/pricebook-pro', checked: '2026-11-20' },
  { name: 'QuoteIQ line striping software (price book rates and minimums, every plan)', url: 'https://myquoteiq.com/industries/line-striping-software/', checked: '2026-12-02' },
  { name: 'QuoteIQ sealcoating software (square-foot and linear-foot rates, options estimates)', url: 'https://myquoteiq.com/industries/sealcoating-software/', checked: '2026-12-02' },
  { name: 'QuoteIQ pricing (plans and users)', url: 'https://myquoteiq.com/pricing/', checked: '2026-12-02' },
  { name: 'Jobber pricing (plans)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
  { name: 'Jobber help: quote basics (optional line items on Grow)', url: 'https://help.getjobber.com/en/articles/quote-basics/', checked: '2026-11-20' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function FlatRatePricingSoftwarePage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="guides/flat-rate-pricing-software"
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
            Flat rate pricing software: <span className="text-orange-400">price books, ready-made content and options</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Ten field service tools checked against their own pricing, product and help pages between November
            19 and December 2, 2026: which plan includes a flat-rate price book, who sells ready-made trade
            content, and how options, markup and supplier prices work.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            Most field service tools include a price book, but flat-rate pricing and ready-made content sit on
            higher plans or add-ons. <strong>FieldEdge</strong> includes flat-rate pricing on every plan,{' '}
            <strong>Housecall Pro</strong> adds it on Essentials ($149 a month billed annually) and sells Profit
            Rhino&rsquo;s HVAC, plumbing, drain cleaning and electrical books for $199 a month,{' '}
            <strong>Workiz</strong> lists flat rate on Ultimate, and <strong>ServiceTitan</strong> sells
            Pricebook Pro with good, better and best templates on top of Core. <strong>FieldPulse</strong>{' '}
            sells its Pricebook as an add-on. Outside HVAC, plumbing and electrical, plan to build your own
            price book.
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="what">What a flat-rate price book does</h2>
          <p>
            With flat-rate pricing, each task has a fixed price that already covers labor, parts and margin, so
            the customer approves a number before work starts and every technician quotes the same. The price
            book is where those tasks live. The features vendors document fall into four groups:
          </p>
          <ul>
            <li><strong>The price book itself</strong>: tasks, parts and services with a set price, used on quotes and invoices.</li>
            <li><strong>Ready-made content</strong>: thousands of pre-priced trade tasks you load instead of building each one.</li>
            <li><strong>Options</strong>: good, better and best choices, or add-ons, shown to the customer on one quote.</li>
            <li><strong>Keeping costs current</strong>: markup or margin rules and supplier price updates.</li>
          </ul>
          <p>
            This guide covers the price book only. E-signatures, deposits, quote follow-ups and financing are in
            our <Link href="/guides/field-service-quoting-software" className={A}>field service quoting software</Link>{' '}
            guide, and actual job cost against the price you charged is in the{' '}
            <Link href="/guides/job-costing-software-for-contractors" className={A}>job costing</Link> guide.
          </p>
        </div>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Price books compared by tool</h2>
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
          <h2 id="ready-made">Ready-made content or build your own</h2>
          <p>
            Ready-made content saves the months it takes to price every task, but the products we found are
            written for HVAC, plumbing and electrical work:
          </p>
          <ul>
            <li><strong>Profit Rhino</strong>: Housecall Pro sells its HVAC, plumbing, drain cleaning and electrical price books for $199 a month. Service Fusion offers a Flat Rate integration powered by Profit Rhino with over 30,000 repair types, including common OEM parts, without a published price.</li>
            <li><strong>ServiceTitan Pricebook Pro</strong>: a flat-rate content service with one-click good, better and best templates, sold on top of the Core pricebook.</li>
            <li><strong>Workiz Price Book Pro</strong>: thousands of preloaded tasks, services, labor rates and parts with images, which Workiz says adjust for inflation, tariffs and cost changes. Its page does not name a plan or price.</li>
            <li><strong>FieldEdge Flat Rate</strong>: a pricing and repairs database the fleet reaches from the mobile app, with changes syncing to QuickBooks.</li>
          </ul>
          <p>
            For other trades, build your own. <strong>FieldPulse</strong>&rsquo;s Pricebook stores flat-rate
            jobs with labor hours, materials and markup, and prices products such as glass, fencing, flooring or
            drywall by unit. <strong>QuoteIQ</strong>&rsquo;s price book, on every plan, holds rates per square
            foot, linear foot or stall with minimums, as its sealcoating and line striping pages show. Our{' '}
            <Link href="/by-industry/plumbing" className={A}>plumbing</Link> and{' '}
            <Link href="/by-industry/hvac" className={A}>HVAC</Link> pages cover those trades in full.
          </p>

          <h2 id="options">Good, better, best options</h2>
          <p>
            Showing several options on one quote is where a price book pays off. ServiceTitan&rsquo;s Pricebook
            Pro has one-click good, better and best templates. FieldPulse can display Pricebook jobs as Good,
            Better, Best and offer add-on lists for upsells. FieldEdge offers single-option quotes on Select and
            multi-option quotes on Premier and Elite. ServiceM8 lists quote options on every plan, including its
            free plan, Housecall Pro documents multi-option estimates, and Jobber lets customers tick optional
            line items from Grow.
          </p>

          <h2 id="costs">Keeping costs and margins current</h2>
          <p>
            A flat price only protects your margin while the costs under it are right. Ready-made content
            providers say they keep prices updated: Workiz says Price Book Pro adjusts for cost changes, and
            FieldEdge calls its database always up to date. If you build your own, the supplier side matters
            more. <strong>Fergus</strong> lets you upload a supplier price book as a CSV (product code, name and
            cost price, up to 20MB, on the desktop version) or receive it automatically when a supplier emails it
            to a Fergus address; its examples are Australian and New Zealand suppliers, so ask which US suppliers
            are supported. <strong>ServiceM8</strong> imports supplier invoices from Starter ($29 a month) and
            adds markup billing on Premium ($149). In <strong>Workiz</strong> Price Book Pro you set margins and
            labor rates yourself.
          </p>

          <h2 id="choose">How to choose</h2>
          <ul>
            <li><strong>Flat rate on the entry plan</strong>: FieldEdge, by quote.</li>
            <li><strong>Published price with flat rate</strong>: Housecall Pro Essentials, $149 a month billed annually, plus Profit Rhino at $199 if you want ready-made content.</li>
            <li><strong>Good, better, best presentation</strong>: ServiceTitan with Pricebook Pro, or FieldPulse with its Pricebook add-on.</li>
            <li><strong>Trades priced by area or length</strong>: QuoteIQ from $29.99 a month, or FieldPulse unit pricing.</li>
            <li><strong>Supplier price files</strong>: Fergus, if your suppliers are supported.</li>
          </ul>
          <p>
            In a trial, load twenty of your most common tasks, price one with three options, change a supplier
            cost and check that the new price reaches the next quote. Compare plan prices in our{' '}
            <Link href="/pricing" className={A}>field service software pricing</Link> guide. How we check vendors
            is on <Link href="/how-we-review" className={A}>how we review</Link>.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            If you run HVAC, plumbing or electrical, compare the ready-made content first: Profit Rhino through
            Housecall Pro at a published $199 a month, or Pricebook Pro, Price Book Pro and FieldEdge Flat Rate by
            quote. In other trades, pick a tool whose own price book handles your units, such as QuoteIQ or
            FieldPulse, and plan time to build it.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/guides/field-service-quoting-software" className="text-orange-600 hover:text-orange-800">Quoting software →</Link>
            <Link href="/guides/job-costing-software-for-contractors" className="text-orange-600 hover:text-orange-800">Job costing →</Link>
            <Link href="/by-industry/plumbing" className="text-orange-600 hover:text-orange-800">Plumbing software →</Link>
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
