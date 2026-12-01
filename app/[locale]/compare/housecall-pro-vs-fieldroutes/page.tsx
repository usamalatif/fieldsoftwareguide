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
 * /compare/housecall-pro-vs-fieldroutes: targets "housecall pro vs fieldroutes" (and the reversed word
 * order). No GSC data for this topic yet.
 *
 * Housecall Pro prices and plan facts come only from /pricing/housecall-pro (pricing page, payment help
 * article and QuickBooks page, 2026-10-24; the pricing page states USD, excluding sales tax) and the plan
 * data recorded on the site's newer Housecall Pro pages (pricing page 2026-11-19). Plans include a set
 * number of users (1, up to 5, up to 8); Housecall Pro is never described as priced per technician. Help
 * center facts reuse the site's verified pages: payment fees and Instapay 2026-11-20, Voice 2026-11-21
 * (via /guides/contractor-phone-system), Force vehicle GPS and Optimize by Drive Time 2026-11-24 (via
 * /guides/field-service-gps-tracking-software and /compare/housecall-pro-vs-service-autopilot), service
 * plan articles 2026-11-20 (via /guides/recurring-billing-software-for-service-businesses), material
 * reports 2026-11-23 (via /guides/pesticide-application-record-software), offline mode 2026-11-17, export
 * 2026-11-21, HVAC page 2026-11-20, pest control industry page 2026-07-08 (via /by-industry/pest-control).
 * /by-industry/landscaping (corrected 2026-11-30) confirms no lawn feature for Housecall Pro.
 * FieldRoutes facts reuse /pricing/fieldroutes and the b23 FieldRoutes research notes, all checked
 * 2026-11-28 (pricing page, Terms of Service last updated June 13, 2025, payments, Right to Your Data,
 * pest control and lawn care pages), plus its enterprise page (2026-12-01, via
 * /guides/multi-location-field-service-software) and an April 2024 blog post used only for what
 * FieldRoutes says about its own product (2026-11-30, via /guides/pesticide-application-record-software).
 * Conflicts, stated on the page: FieldRoutes' pricing page lists Sentricon, the tech mobile app and the
 * customer payment portal on both plans, while its pest control page lists Sentricon System Integration,
 * the FieldRoutes Mobile App and FieldRoutes Payments as add-ons. Housecall Pro's QuickBooks page names no
 * plan for Desktop while its newer plan data lists Desktop on Essentials (newer used, flagged "confirm").
 * Housecall Pro lists Recurring Service Plans on MAX and says Service Plans can be a paid add-on on some
 * other plans (price not published); both stated.
 * Not used: any FieldRoutes cost figure or usage arithmetic (no subscription price is published), the
 * PCT Top 100 claim, ServiceTitan's statements about FieldRoutes, Housecall Pro introductory offers,
 * add-on prices it does not publish, CSR AI cost, HVAC package prices, Voice overage rates and plan
 * eligibility (not in our sources), refund terms and governing law for Housecall Pro (not in our
 * sources), any regulatory statement about chemical records, ratings, review sites, third-party prices
 * and either vendor's claims about the other. Cost examples are arithmetic on Housecall Pro's published
 * prices only. No new URLs fetched. Nothing tested hands-on.
 */

const PATH = '/compare/housecall-pro-vs-fieldroutes'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Housecall Pro vs FieldRoutes (2026): User Caps vs Active Customers'
const DESCRIPTION =
  'Housecall Pro: $59 for 1 user to $299 for up to 8, billed annually. FieldRoutes: quote only, by active customers. Compare add-ons, usage fees and contracts.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/housecall-pro-vs-fieldroutes',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'Housecall Pro vs FieldRoutes', href: PATH },
]

const rows: { feature: string; hcp: string; fr: string }[] = [
  { feature: 'What sets the price', hcp: 'The plan, with a set number of users: Basic 1 user, Essentials up to 5, MAX up to 8', fr: 'The number of active customers (pricing page); how they are counted and any minimum are not stated' },
  { feature: 'Published prices', hcp: 'Basic $59, Essentials $149, MAX $299 a month billed annually; $79, $189 and $329 month to month; USD, excluding sales tax', fr: 'Not published: Growth (“Ideal for small businesses”) and Corporate (“Perfect for scaling”) each say “Request Pricing”' },
  { feature: 'Going past the user cap', hcp: '$35 a month per user over 8, on MAX only; no extra-user price published for Basic or Essentials', fr: 'Not a stated pricing unit; the pricing page ties the subscription to active customers, not users' },
  { feature: 'Free trial', hcp: '14 days with MAX features, no credit card; data kept if the trial expires', fr: 'No (“highly customizable”); demo instead' },
  { feature: 'Contract length and renewal', hcp: 'Says it does not require long-term contracts and cancelling is simple; annual or month-to-month billing', fr: 'Two years from the Effective Date unless the Order Form says otherwise; renews for one year at a time; 90 days’ written notice to its legal department' },
  { feature: 'Renewal price, leaving early, refunds', hcp: 'Not documented in our sources', fr: 'Renewal rises by the greater of 5% or its list prices; termination fee equal to all remaining payments; fees non-cancelable and non-refundable' },
  { feature: 'Priced add-ons', hcp: 'Voice from $45 a month (call tracking) or $65 (VoIP), plus overages; vehicle GPS through Force $20 a vehicle a month; Tap to Pay on Mobile $5 per active device a month', fr: 'None priced: QuickBooks Online Integration, Payments, Mobile App, Sentricon, Commercial and Multi-Unit Pest Control, California Branch 3 WDO reporting, Marketing Pro and Fleet Pro listed as add-ons on its pest page' },
  { feature: 'Usage charges', hcp: 'Voice overages (rate not in our sources); no other usage charges in our sources', fr: 'In its Terms as of December 1, 2023, subject to revision: texts $0.05 per 160 characters, voicemail $0.06, one-page letter $1.13, $0.50 per route optimized per technician, email $0.00; billed semi-monthly' },
  { feature: 'Trade focus', hcp: 'Home service trades; a pest control industry page and a separate, higher-priced HVAC package; no lawn feature confirmed in our sources', fr: 'Pest control and lawn care solution pages; pest add-ons for Sentricon, commercial and multi-unit work and California WDO reporting' },
  { feature: 'Recurring service and autopay', hcp: 'Recurring Service Plans on MAX (a paid add-on on some other plans, price not published); card on file charged monthly, quarterly, every 6 months or yearly', fr: 'AutoPay, batch payments, automatic reminders and a card updater; customer payment portal listed on both plans' },
  { feature: 'Routing and GPS', hcp: 'Routes and employee GPS from Essentials; Optimize by Drive Time on MAX reorders one tech’s day; vehicle GPS through Force', fr: 'Route optimization on both plans, charged per route optimized per technician; Fleet Pro add-on on Azuga hardware' },
  { feature: 'Chemical and material records', hcp: 'Material reports show quantities used on jobs; no EPA number fields documented', fr: 'Inventory for pesticides and chemicals; its blog says techs log chemical usage in the mobile app; registration-number field not documented' },
  { feature: 'QuickBooks', hcp: 'QuickBooks Online from Essentials, not on Basic; plan data lists Desktop on Essentials too (confirm)', fr: 'QuickBooks Online Integration listed as an add-on on its pest page; Desktop not mentioned' },
  { feature: 'Card and bank fees', hcp: '2.59% in person, 2.99% online invoice, 3.49% keyed, saved, Amex or commercial; ACH 1%; Instapay +1%', fr: 'Not published; a separate processing agreement, with you registered as a sub-merchant' },
]

const faqs = [
  {
    question: 'Is Housecall Pro cheaper than FieldRoutes?',
    answer:
      'We cannot say, because FieldRoutes publishes no prices. Housecall Pro costs $59 a month for one user, $149 for up to 5 users and $299 for up to 8, billed annually. FieldRoutes shows “Request Pricing” on both of its plans and bases the monthly subscription on your number of active customers, with usage charges for texts, mail and route optimization on top. Get a written FieldRoutes quote for your real customer count and compare it with the Housecall Pro plan that covers your team.',
  },
  {
    question: 'How many users does each Housecall Pro plan include?',
    answer:
      'Basic includes 1 user, Essentials up to 5 and MAX up to 8, with $35 a month for each user over 8 on MAX. Housecall Pro publishes no extra-user price for Basic or Essentials, so a second user on Basic or a sixth on Essentials means asking Housecall Pro or moving up a plan. FieldRoutes does not price by user at all: its pricing page says the subscription is based on active customers.',
  },
  {
    question: 'What costs extra on top of the subscription?',
    answer:
      'Housecall Pro prices some add-ons in its help center: Voice from $45 a month for call tracking or $65 for VoIP, plus overages, and vehicle GPS through Force at $20 a vehicle a month. Other add-ons on its pricing page have no published price. FieldRoutes publishes no add-on prices, but its Terms list usage charges as of December 1, 2023: $0.05 per 160 characters of text, $0.06 per voicemail, $1.13 per one-page letter and $0.50 per route optimized per technician.',
  },
  {
    question: 'Which is better for pest control or lawn care?',
    answer:
      'FieldRoutes is built around pest control and lawn care: it has solution pages for both, pest add-ons such as Sentricon System Integration and California Branch 3 WDO reporting, and inventory for pesticides and chemicals. Housecall Pro serves home service trades generally; it has a pest control industry page, puts Recurring Service Plans and Optimize by Drive Time on MAX, and documents material quantity reports without EPA number fields. Ask each vendor to show your own treatment records in a demo.',
  },
  {
    question: 'Can I cancel Housecall Pro or FieldRoutes at any time?',
    answer:
      'Housecall Pro’s pricing FAQ says it does not require long-term contracts and that cancelling is simple, and you can pay month to month. FieldRoutes’ Terms set a two-year initial term unless your Order Form says otherwise, renew for one year at a time unless you give written notice at least 90 days before the term ends, and charge a termination fee equal to all remaining payments if you leave early.',
  },
  {
    question: 'Do both handle recurring treatments and autopay?',
    answer:
      'Yes, as each documents it. Housecall Pro includes Recurring Service Plans on MAX ($299 a month billed annually), charging a card on file monthly, quarterly, every 6 months or yearly; the frequency cannot be changed once a plan is active. FieldRoutes lists AutoPay, batch payments, automatic reminders and a card updater, but needs a separate payment processing agreement and publishes no rates.',
  },
]

const sources = [
  { name: 'Housecall Pro pricing (plans, users included, MAX extra users, monthly rates, trial, contracts, add-ons, plan data)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'Housecall Pro QuickBooks integration (Online and Desktop)', url: 'https://www.housecallpro.com/quickbooks/', checked: '2026-10-24' },
  { name: 'Housecall Pro help: payment processing options and fees', url: 'https://help.housecallpro.com/en/articles/2046930-housecall-pro-payment-processing-options', checked: '2026-11-20' },
  { name: 'Housecall Pro help: Instapay FAQ', url: 'https://help.housecallpro.com/en/articles/1801050-instapay-faq', checked: '2026-11-20' },
  { name: 'Housecall Pro help: Voice FAQs (pricing)', url: 'https://help.housecallpro.com/en/articles/6666356-voice-faqs', checked: '2026-11-21' },
  { name: 'Housecall Pro help: vehicle GPS tracking (Force, $20 per vehicle a month)', url: 'https://help.housecallpro.com/en/articles/6060351-vehicle-gps-tracking-overview', checked: '2026-11-24' },
  { name: 'Housecall Pro help: Optimize by Drive Time (MAX)', url: 'https://help.housecallpro.com/en/articles/14093813-optimize-by-drive-time', checked: '2026-11-24' },
  { name: 'Housecall Pro help: how to sell a service plan', url: 'https://help.housecallpro.com/en/articles/2921514-how-to-sell-a-service-plan', checked: '2026-11-20' },
  { name: 'Housecall Pro help: service plans FAQs', url: 'https://help.housecallpro.com/en/articles/5485025-service-plans-faqs', checked: '2026-11-20' },
  { name: 'Housecall Pro help: material inventory tracking (material reports)', url: 'https://help.housecallpro.com/en/articles/7119757-material-inventory-detail-tracking', checked: '2026-11-23' },
  { name: 'Housecall Pro help: offline mode on mobile', url: 'https://help.housecallpro.com/en/articles/17032352-offline-mode-on-mobile', checked: '2026-11-17' },
  { name: 'Housecall Pro help: import and export jobs and customers', url: 'https://help.housecallpro.com/en/articles/6797101-how-to-import-export-jobs-and-customers', checked: '2026-11-21' },
  { name: 'Housecall Pro HVAC software (separate HVAC package)', url: 'https://www.housecallpro.com/industries/hvac-software/', checked: '2026-11-20' },
  { name: 'Housecall Pro pest control software', url: 'https://www.housecallpro.com/industries/pest-control-software/', checked: '2026-07-08' },
  { name: 'FieldRoutes pricing: Growth and Corporate plans (active customers, no free trial)', url: 'https://www.fieldroutes.com/company/pricing', checked: '2026-11-28' },
  { name: 'FieldRoutes Terms of Service (last updated June 13, 2025)', url: 'https://www.fieldroutes.com/terms-of-service', checked: '2026-11-28' },
  { name: 'FieldRoutes payments (AutoPay, card updater)', url: 'https://www.fieldroutes.com/operations-suite/payments', checked: '2026-11-28' },
  { name: 'FieldRoutes right to your data', url: 'https://www.fieldroutes.com/company/right-to-your-data', checked: '2026-11-28' },
  { name: 'FieldRoutes pest control software (add-ons, chemical inventory, routing)', url: 'https://www.fieldroutes.com/solutions/pest-control-software', checked: '2026-11-28' },
  { name: 'FieldRoutes lawn care software', url: 'https://www.fieldroutes.com/solutions/lawn-care-software', checked: '2026-11-28' },
  { name: 'FieldRoutes enterprise (multiple branches, reporting across offices)', url: 'https://www.fieldroutes.com/solutions/enterprise', checked: '2026-12-01' },
  { name: 'FieldRoutes blog: pesticide usage tracking (April 2024; statements about FieldRoutes only)', url: 'https://fieldroutes.com/blog/pest-control-pesticide-usage-tracking-apps', checked: '2026-11-30' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function HousecallProVsFieldRoutesPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/housecall-pro-vs-fieldroutes"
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
            Housecall Pro vs FieldRoutes: <span className="text-orange-400">user caps or active customers</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            How each one charges, what costs extra, which trades each documents, and what you sign, from
            each vendor’s own pages. Check dates are listed under Sources.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            <strong>Housecall Pro</strong> publishes three plans, each with a set number of users: Basic
            $59 a month for 1 user, Essentials $149 for up to 5 and MAX $299 for up to 8, billed annually,
            with $35 a month per extra user on MAX only. It prices some add-ons, such as Voice from $45 a
            month and vehicle GPS through Force at $20 a vehicle, and says it needs no long-term contract.{' '}
            <strong>FieldRoutes</strong> publishes no prices: its Growth and Corporate plans are quote only
            and priced by your number of active customers, with usage charges for texts, mail and route
            optimization on top. It is built around pest control and lawn care, and its Terms set a two-year
            initial term unless your Order Form says otherwise. Pick by team size and trade, then compare a
            FieldRoutes quote against the Housecall Pro plan that covers your headcount.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Housecall Pro vs FieldRoutes at a glance</h2>
          <p className={SUB}>
            Documented capabilities and published prices only, not a hands-on test or a score. US prices.
            Sources and check dates are at the end of this page.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">Housecall Pro</th>
                  <th scope="col" className="p-3.5">FieldRoutes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.hcp}</td>
                    <td className="p-3.5">{r.fr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="pricing">Pricing: user caps per plan vs active customers</h2>
          <p>
            Housecall Pro sells each plan with a set number of users, not a price per technician. Billed
            annually, Basic is $59 a month for 1 user, Essentials $149 for up to 5 and MAX $299 for up to 8;
            month to month they are $79, $189 and $329. Its pricing page states USD, excluding sales tax. The
            only extra-user price it publishes is $35 a month per user over 8, on MAX. There is none for Basic
            or Essentials, so the user cap usually decides the plan: a second person pushes you off Basic, and
            a sixth pushes you off Essentials. Every plan and fee is in our{' '}
            <Link href="/pricing/housecall-pro" className={A}>Housecall Pro pricing</Link> guide.
          </p>
          <p>
            FieldRoutes’ pricing page shows two plans, Growth and Corporate, each with a “Request Pricing”
            button and the same feature list, and says the monthly subscription is based on the number of
            active customers. It does not say how an active customer is counted, whether there is a minimum,
            or what Corporate adds. Its Terms say fees are set in your Order Form, invoiced monthly in
            advance and due on receipt, in U.S. Dollars. So your FieldRoutes bill follows your customer list,
            while your Housecall Pro bill follows your headcount. See{' '}
            <Link href="/pricing/fieldroutes" className={A}>FieldRoutes pricing</Link>.
          </p>

          <h2 id="cost-examples">What Housecall Pro costs at each team size</h2>
          <p>
            Arithmetic on Housecall Pro’s published prices, billed annually. FieldRoutes publishes no
            subscription price, so there is no FieldRoutes figure to set beside these.
          </p>
          <ul>
            <li><strong>One person:</strong> Basic at $59 a month, or $708 a year.</li>
            <li><strong>Two to five people:</strong> Essentials at $149 a month, or $1,788 a year, since Basic covers one user and no extra-user price is published for it.</li>
            <li><strong>Six to eight people:</strong> MAX at $299 a month, or $3,588 a year.</li>
            <li><strong>Ten people:</strong> MAX at $299 plus 2 × $35 = $369 a month, if that extra-user rate applies to your billing term.</li>
            <li><strong>Five people with three trucks on Force and Voice call tracking:</strong> $149 + (3 × $20) + $45 = from $254 a month before Voice overages, assuming Essentials can add both; our sources do not say which plans can.</li>
          </ul>
          <p>
            Housecall Pro also lists add-ons with no published price, including CSR AI, Payroll, Campaigns
            and Websites, so get those quoted in writing before you count them in.
          </p>

          <h2 id="add-ons">Add-ons and usage charges</h2>
          <p>
            Housecall Pro prices two add-ons in its help center. Voice starts at $45 a month for call tracking
            or $65 for VoIP with call tracking, plus overages; the rate for overages is not in our sources.
            Vehicle GPS runs through Force at $20 per vehicle a month. Tap to Pay on Mobile is $5 per active
            device a month. Employee GPS on the phone app is included from Essentials. Our{' '}
            <Link href="/guides/contractor-phone-system" className={A}>contractor phone system</Link> and{' '}
            <Link href="/guides/field-service-gps-tracking-software" className={A}>GPS tracking software</Link>{' '}
            guides compare these with other vendors.
          </p>
          <p>
            FieldRoutes’ pest control page lists add-ons without prices: QuickBooks Online Integration,
            FieldRoutes Payments, Commercial and Multi-Unit Pest Control, the FieldRoutes Mobile App,
            Sentricon System Integration, WDO Inspection Reporting for California Branch 3, Marketing Pro and
            Fleet Pro. Its pricing page, though, lists Sentricon, the mobile app for techs and the customer
            payment portal on both plans, so ask which of these your quote includes. Its Terms add usage
            charges, stated as of December 1, 2023 and subject to revision: email $0.00, texts $0.05 per 160
            characters (minimum $0.05 a message), voicemail $0.06, a one-page letter $1.13, route
            optimization $0.50 per route optimized per technician and answering machine detection $0.01, all
            billed semi-monthly. Marketing Pro fees are charged separately for each office or location, and
            Fleet Pro uses Azuga hardware that must go back within 15 days after the subscription ends or you
            pay its retail price. Onboarding is billed on a time and materials or per project basis, with no
            amount published.
          </p>

          <h2 id="trades">Pest control, lawn care and other trades</h2>
          <p>
            FieldRoutes is built around pest control, with a lawn care page as well. Its pest control page
            lists inventory for pesticides and chemicals and routes optimized by the best days, times and stop
            sequences; its lawn care page lists routing, a drag-and-drop scheduler, dashboards, an API and
            autopay. A FieldRoutes blog post says technicians document chemical usage in the mobile app and
            office staff can pull state chemical reports, without naming states or listing fields. Its
            enterprise page lists Multi-Branch Management and reporting that compares performance across
            offices.
          </p>
          <p>
            Housecall Pro serves home service trades generally. It has a pest control industry page and a
            separate, higher-priced HVAC package, but our sources show no lawn or landscaping feature for it,
            and we found no branch or franchise feature in the sources we could read. Its material reports show quantities used on jobs, without EPA
            number fields. We do not state what any regulator requires; if you keep application records, ask
            each vendor to produce one in a demo. See our{' '}
            <Link href="/guides/pesticide-application-record-software" className={A}>pesticide application record software</Link>{' '}
            guide, plus <Link href="/by-industry/pest-control" className={A}>pest control software</Link> and{' '}
            <Link href="/by-industry/landscaping" className={A}>landscaping software</Link>.
          </p>

          <h2 id="recurring">Recurring service, routing and payments</h2>
          <p>
            Housecall Pro includes Recurring Service Plans on MAX and says Service Plans can be a paid add-on
            on some other plans, without a published price. Plans charge a card on file monthly, quarterly,
            every 6 months or yearly, and the frequency cannot be changed once a plan is active. Routes and
            employee GPS start on Essentials; Optimize by Drive Time, on MAX, reorders a single tech’s day
            using live traffic and does not move jobs across days or techs. FieldRoutes lists AutoPay, batch
            payments, automatic reminders and a card updater, and lists route optimization on both plans, with
            the per-route usage charge above.
          </p>
          <p>
            Housecall Pro publishes its payment fees: 2.59% for cards in person, 2.99% for cards entered on
            an online invoice, 3.49% for keyed, saved, American Express and commercial cards, 1% for ACH and
            1% more for Instapay instant payouts. FieldRoutes publishes no processing rates and requires a
            separate payment processing agreement, with you registered as a sub-merchant. Our{' '}
            <Link href="/guides/recurring-billing-software-for-service-businesses" className={A}>recurring billing software</Link>{' '}
            guide compares autopay across vendors.
          </p>

          <h2 id="contracts">Contracts, renewals and your data</h2>
          <p>
            Housecall Pro’s pricing FAQ says it does not require long-term contracts and that cancelling is
            simple; you can pay month to month at a higher rate or annually at a lower one. Its 14-day trial
            gives MAX features without a credit card. Its refund terms, price-change notice and governing law
            are not in our sources. Admins can export Customers and Jobs lists, which are sent by email.
          </p>
          <p>
            FieldRoutes has no free trial and offers a demo. Its Terms of Service (last updated June 13, 2025)
            name Field Service Holdings, LLC as the contracting party and let a signed Order Form override
            them. They set a two-year initial term, then one-year renewals unless written notice reaches its
            legal department at least 90 days before the term ends. Renewal pricing rises by the greater of 5%
            or its then current list prices, so 5% is a floor, not a cap. Fees are non-cancelable and
            non-refundable, and leaving early brings a termination fee equal to all the remaining payments. Its
            Right to Your Data page offers a self-serve CSV export at any time and free extraction of
            FieldRoutes Payments tokens within 10 business days; the Terms add a .BAK export and no duty to
            keep data more than 60 days after termination. Our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            compares these clauses across vendors.
          </p>

          <h2 id="accounting">QuickBooks and offline use</h2>
          <p>
            Housecall Pro syncs with QuickBooks Online from Essentials, not on Basic. Its newer plan data lists
            QuickBooks Desktop on Essentials too, while its QuickBooks page names no plan for Desktop, so
            confirm Desktop for your plan. FieldRoutes lists a QuickBooks Online Integration as an add-on on
            its pest page and does not mention Desktop. See our{' '}
            <Link href="/quickbooks" className={A}>QuickBooks guide</Link>. Offline, Housecall Pro’s app is view
            only for today and the next 2 days; FieldRoutes does not document offline use in our sources.
          </p>

          <h2 id="which-to-choose">Which should you choose?</h2>
          <ul>
            <li><strong>Up to 8 people who want a price before a demo:</strong> Housecall Pro, at $59, $149 or $299 a month billed annually by user cap.</li>
            <li><strong>Want no long-term contract:</strong> Housecall Pro; FieldRoutes’ default first term is two years.</li>
            <li><strong>Pest control company that needs Sentricon, commercial multi-unit work or California WDO reporting:</strong> FieldRoutes, which lists those as add-ons.</li>
            <li><strong>Several branches or offices:</strong> FieldRoutes documents multi-branch management and reporting across offices; ask how a new branch changes the quote, since Marketing Pro is charged per office or location.</li>
            <li><strong>Call tracking or vehicle GPS at a known price:</strong> Housecall Pro Voice and Force publish starting prices; FieldRoutes’ add-ons do not.</li>
            <li><strong>Lawn care:</strong> FieldRoutes has a lawn care page; Housecall Pro has no lawn feature confirmed in our sources. Also see <Link href="/compare/fieldroutes-vs-service-autopilot" className={A}>FieldRoutes vs Service Autopilot</Link> and <Link href="/compare/housecall-pro-vs-service-autopilot" className={A}>Housecall Pro vs Service Autopilot</Link>.</li>
          </ul>
          <p>
            Looking wider? See <Link href="/compare/housecall-pro-alternatives" className={A}>Housecall Pro alternatives</Link>,{' '}
            <Link href="/compare/fieldroutes-alternatives" className={A}>FieldRoutes alternatives</Link>, and pest-focused
            pairs such as <Link href="/compare/housecall-pro-vs-gorilladesk" className={A}>Housecall Pro vs GorillaDesk</Link>,{' '}
            <Link href="/compare/gorilladesk-vs-fieldroutes" className={A}>GorillaDesk vs FieldRoutes</Link>,{' '}
            <Link href="/compare/fieldroutes-vs-pestpac" className={A}>FieldRoutes vs PestPac</Link>,{' '}
            <Link href="/compare/servicetitan-vs-fieldroutes" className={A}>ServiceTitan vs FieldRoutes</Link> and{' '}
            <Link href="/compare/jobber-vs-fieldroutes" className={A}>Jobber vs FieldRoutes</Link>.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: Housecall Pro vs FieldRoutes">
            Housecall Pro sells published plans capped by users (1, up to 5, up to 8), prices Voice and Force
            vehicle GPS, and needs no long-term contract, which suits small home service teams. FieldRoutes is
            quote only, priced by active customers, built around pest control and lawn care, and adds unpriced
            add-ons, usage charges and a two-year default term. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains why we show only prices
            vendors publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/pricing/housecall-pro" className="text-orange-600 hover:text-orange-800">Housecall Pro pricing →</Link>
            <Link href="/pricing/fieldroutes" className="text-orange-600 hover:text-orange-800">FieldRoutes pricing →</Link>
            <Link href="/pricing" className="text-orange-600 hover:text-orange-800">FSM software pricing →</Link>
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
