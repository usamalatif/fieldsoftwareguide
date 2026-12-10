import Link from 'next/link'
import { buildMetadata } from '@/lib/seo'
import { Breadcrumb } from '@/components/Breadcrumb'
import { AnswerBlock } from '@/components/AnswerBlock'
import { FAQSection } from '@/components/FAQSection'
import { CalloutBox } from '@/components/CalloutBox'
import { AuthorBio } from '@/components/AuthorBio'
import { BreadcrumbJsonLd, FAQJsonLd, ArticleJsonLd } from '@/components/JsonLd'
import { articleDates } from '@/content/articles'

/**
 * /pricing/salesforce-field-service: targets "salesforce field service" (DataForSEO US 2,400/mo,
 * KD 11), "salesforce field service pricing" (70) and "salesforce field service mobile app" (140);
 * keyword research 2026-12-05.
 *
 * Sources: Salesforce's Field Service pricing page and Field Service product page, read 2026-12-05.
 * Prices are the USD figures Salesforce shows, per user per month, billed annually, on Enterprise
 * Edition. The mobile app page returned 404, so mobile facts come from the product page. Agentforce
 * pricing and help.salesforce.com were not read. Nothing tested hands-on.
 */

const PATH = '/pricing/salesforce-field-service'
// firstPublished is set on the day of the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Salesforce Field Service Pricing (2026): Editions and Features'
const DESCRIPTION =
  'Salesforce Field Service pricing: Dispatcher and Technician $175, Field Service+ from $250 per user a month billed annually, prerequisites, mobile app and AI.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'pricing/salesforce-field-service',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Salesforce Field Service Pricing', href: PATH },
]

const editions: { name: string; price: string; includes: string }[] = [
  { name: 'Frontline Workforce Management', price: '$30', includes: 'Demand forecasting, capacity planning, a shift scheduling agent and the Slack Frontline and Shift Management app.' },
  { name: 'Contractor+', price: '$80 per user, or $32 per login', includes: 'A contractor portal and mobile app access for outside contractors, cross-sell and upsell tools and performance tracking. Monthly login-based licenses are also offered.' },
  { name: 'Dispatcher', price: '$175', includes: 'AI scheduling and route optimization, real-time field visibility, and job assignment and reallocation.' },
  { name: 'Technician', price: '$175', includes: 'Offline work order access, quoting and payment collection in the field, and custom mobile experiences.' },
  { name: 'Field Service+ Core', price: '$250', includes: 'Everything in Dispatcher and Technician, plus Slack Business+ with Slackbot and 500,000 Flex Credits per org.' },
  { name: 'Field Service+ Advanced', price: '$450', includes: 'Core plus Field Service Intelligence, Customer Signals Intelligence, and Data Detect and Security Center, with 1 million Flex Credits.' },
  { name: 'Field Service Max', price: '$650', includes: 'Advanced plus the full AI suite, Visual Remote Assistant, Asset Service Lifecycle Management, Connected Assets, contact center digital channels and 2.75 million Flex Credits per org per year.' },
]

const faqs = [
  {
    question: 'How much does Salesforce Field Service cost?',
    answer:
      'Salesforce lists Dispatcher and Technician licenses at $175 per user a month, Field Service+ Core at $250, Advanced at $450 and Max at $650, all billed annually on Enterprise Edition. Contractor+ is $80 per user or $32 per login, and Frontline Workforce Management is $30. Per-user products require an annual contract.',
  },
  {
    question: 'Do I need Service Cloud to use Salesforce Field Service?',
    answer:
      'Yes. Salesforce says Field Service requires at least one Service Cloud user license, and technicians and contractors need at least one Dispatcher license in the org to use scheduling. The Field Service and Operations Plus bundle also meets the requirement.',
  },
  {
    question: 'Does the Salesforce Field Service mobile app work offline?',
    answer:
      'Salesforce describes its Android and iOS app as offline-first, with access to thousands of records without an internet connection, offline forms and maps, and quotes, signatures and payments in the field.',
  },
  {
    question: 'Is there a free trial of Salesforce Field Service?',
    answer:
      'The pricing page offers a 30-day free trial of Service Cloud with no credit card. It does not describe a separate Field Service trial.',
  },
  {
    question: 'Is Salesforce Field Service right for a small contractor?',
    answer:
      'It can work for any size, but you pay for Service Cloud plus a Dispatcher and Technician licenses on an annual contract. A small home service business usually finds a tool with published prices from $29 to $59 a month, such as Jobber or Housecall Pro, simpler to start with.',
  },
]

const sources = [
  { name: 'Salesforce Field Service pricing (editions, prerequisites, Flex Credits, annual contract)', url: 'https://www.salesforce.com/service/field-service-management/pricing/', checked: '2026-12-05' },
  { name: 'Salesforce Field Service product page (features, mobile app, AI, industries)', url: 'https://www.salesforce.com/field-service/', checked: '2026-12-05' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function SalesforceFieldServicePricingPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="pricing/salesforce-field-service"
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
            Salesforce Field Service pricing (2026): <span className="text-orange-400">editions, prerequisites and features</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Every published license price, what you must already own, and what the platform includes, from
            Salesforce&rsquo;s own pricing and product pages, checked December 5, 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            Salesforce Field Service is sold per user per month, billed annually, on top of Service Cloud.
            <strong> Dispatcher</strong> and <strong>Technician</strong> licenses are $175 each, and the
            bundles are <strong>Field Service+ Core</strong> at $250, <strong>Advanced</strong> at $450 and{' '}
            <strong>Max</strong> at $650. Outside contractors can use <strong>Contractor+</strong> at $80 per
            user or $32 per login. You need at least one Service Cloud license and one Dispatcher license,
            per-user products require an annual contract, and AI scheduling uses Flex Credits. It is built
            for larger service organizations in telecom, utilities, manufacturing, healthcare and the trades.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="editions">
          <h2 className={H2}>Salesforce Field Service editions and prices</h2>
          <p className={SUB}>
            USD per user per month, billed annually, as listed on Enterprise Edition. Salesforce says the page
            is for information only and recommends contacting sales for detailed pricing.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Edition</th>
                  <th scope="col" className="p-3.5">Price</th>
                  <th scope="col" className="p-3.5">What it includes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {editions.map((e) => (
                  <tr key={e.name} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{e.name}</th>
                    <td className="whitespace-nowrap p-3.5">{e.price}</td>
                    <td className="p-3.5">{e.includes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[13px] text-slate-500 dark:text-slate-400">
            On Unlimited Edition, the pricing page lists $330 per user a month for Dispatcher and Technician and
            $380 for Field Service and Operations Plus.
          </p>
        </section>

        <div className="prose-body mt-12">
          <h2 id="prerequisites">What you need before you buy</h2>
          <ul>
            <li>At least one <strong>Service Cloud</strong> user license: Salesforce says Field Service and Operations requires one.</li>
            <li>At least one <strong>Dispatcher</strong> license: technicians and contractors need one in the org to use the scheduling tool.</li>
            <li>An <strong>annual contract</strong>: per-user products require one.</li>
            <li><strong>Flex Credits</strong> for the Scheduling Agent: Dispatcher, Technician and Contractor+ require them; Core includes 500,000, Advanced 1 million and Max 2.75 million per org.</li>
          </ul>
          <p>
            Dispatcher and Technician licenses cannot be used for contact center, call center or case
            management apps; Field Service and Operations Plus can. A Standard Success Plan is included with all
            licenses, and Premier with Core, Advanced and Max.
          </p>

          <h2 id="features">What Salesforce Field Service includes</h2>
          <p>
            Salesforce lists Enhanced Scheduling and Optimization, which automates workforce scheduling, reduces
            travel time and helps meet service-level agreements, plus a unified dispatch console, intelligent
            clustering and forecasting. Work orders are created, assigned, completed and debriefed in the
            platform. Asset Service Management tracks equipment and preventive maintenance, and Appointment
            Assistant lets customers schedule themselves and get real-time updates.
          </p>
          <p>
            Its mobile app for Android and iOS is described as offline-first, with thousands of records
            available without a connection, offline forms and maps, and quotes, signatures and payments in the
            field. AI features named on the product page include Scheduling Agent 2.0, Agentforce for Field
            Service and Operations, Agentforce for Mobile Workers and for Dispatchers, and Asset Service
            Prediction. Agentforce, Visual Remote Assistant, Appointment Assistant and Connected Assets are
            also sold as add-ons with separate pricing.
          </p>

          <h2 id="who-for">Who it is for</h2>
          <p>
            Salesforce names telecommunications, utilities and energy, manufacturing, healthcare, HVAC, plumbing
            and construction, and says companies of every size and industry use it. The license structure, with
            Service Cloud, Dispatcher licenses, an annual contract and Flex Credits, suits organizations that
            already run Salesforce or have a dedicated dispatch team. For a small home service business,
            compare tools with published monthly prices in our{' '}
            <Link href="/pricing" className={A}>field service software pricing</Link> guide, such as{' '}
            <Link href="/pricing/jobber" className={A}>Jobber</Link> or{' '}
            <Link href="/pricing/housecall-pro" className={A}>Housecall Pro</Link>.
          </p>

          <h2 id="cost-example">What a small team would pay (calculated)</h2>
          <p>
            Arithmetic on the listed prices, not a quote: one Dispatcher and four Technicians on Enterprise
            Edition is 5 × $175 = $875 a month, or $10,500 a year on the annual contract, before the Service
            Cloud license, Flex Credits and any add-ons. The same five users on Field Service+ Core would be
            5 × $250 = $1,250 a month. Confirm totals with Salesforce.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line on Salesforce Field Service pricing">
            Salesforce publishes its Field Service prices: $175 per Dispatcher or Technician, or $250 to $650
            for the Field Service+ bundles, per user a month on an annual contract. Budget for the Service Cloud
            prerequisite and Flex Credits too. It fits organizations already on Salesforce; smaller trade
            businesses usually start with simpler tools. See also{' '}
            <Link href="/pricing/dynamics-365-field-service" className={A}>Dynamics 365 Field Service pricing</Link>.
          </CalloutBox>
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/pricing" className="text-orange-600 hover:text-orange-800">FSM software pricing →</Link>
            <Link href="/guides/multi-location-field-service-software" className="text-orange-600 hover:text-orange-800">Multi-location software →</Link>
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare FSM software →</Link>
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
