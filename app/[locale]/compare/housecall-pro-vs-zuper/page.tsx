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
 * /compare/housecall-pro-vs-zuper: targets "housecall pro vs zuper" and "zuper vs housecall pro". No
 * GSC data for this topic yet.
 *
 * Housecall Pro prices and plan facts come only from /pricing/housecall-pro (pricing page, payment
 * help article and QuickBooks page, 2026-10-24) and the plan data recorded on the site's newer
 * Housecall Pro compare pages (pricing page 2026-11-19, same prices). Help center facts reuse the
 * site's verified pages: payment fees and Instapay 2026-11-20, Wisetack financing 2026-11-20, property
 * profiles 2026-11-20, Voice 2026-11-21, export 2026-11-21, proposals, deposits and progress invoicing
 * 2026-11-21, Force vehicle GPS and Optimize by Drive Time 2026-11-24, offline mode 2026-11-17, HVAC
 * page 2026-11-20. Housecall Pro's pricing page states USD, excluding sales tax.
 * Zuper facts come only from /pricing/zuper and the b23 Zuper research notes (pricing URL 404, home
 * page, dispatch software cost blog of August 8, 2025, Hover doc, Zuper Pay fees effective January
 * 2025 in USD, Support and Availability policy effective April 2026, Standard Terms effective April
 * 2026 and April 2024, all checked 2026-11-28), plus Zuper docs reused from newer guides: assets
 * (2026-11-30), job checklists, Wisetack and financing settings (2026-12-01).
 *
 * Conflicts, all stated on the page: Zuper's April 2026 terms allow fee changes at renewal on 30
 * days' notice and give a 30-day export window, while its April 2024 terms have neither and ask for 14
 * days' notice of billing changes. Zuper's blog says providers "like Zuper typically" charge per user,
 * reported as written, not as Zuper's confirmed basis. Zuper's blog lists "live technician tracking"
 * on Starter, while the site's GPS guide records no GPS documentation for Zuper; the blog's words are
 * quoted and the tracking method is called not documented. Housecall Pro's QuickBooks page names no
 * plan for Desktop while its newer plan data lists Desktop on Essentials (newer used, flagged
 * "confirm"). Housecall Pro does not say whether the $35 extra-user rate differs by billing term.
 *
 * Deliberately not used: any Zuper subscription price (none published) and any Zuper cost or fee
 * arithmetic, third-party Zuper prices and trial claims, an "unlimited employees" line seen only in a
 * search snippet, the G2 page on a Zuper subdomain, Zuper's blog posts about competitors, Housecall Pro
 * introductory offers, unpublished add-on prices, CSR AI cost (its help articles disagree), HVAC
 * package prices, ratings and either vendor's claims about the other. Housecall Pro's refund terms,
 * price-change notice and governing law, and Zuper's accounting integrations, online booking and
 * offline use, are not documented in our sources, so none is stated. The only cost arithmetic is on
 * Housecall Pro's published prices. No new URLs fetched. Nothing tested hands-on.
 */

const PATH = '/compare/housecall-pro-vs-zuper'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Housecall Pro vs Zuper (2026): User-Capped Plans vs Quote-Only'
const DESCRIPTION =
  'Housecall Pro: $59 for 1 user, $149 for up to 5, $299 for up to 8 billed annually. Zuper is quote only. Compare team fit, payment fees and renewal terms.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/housecall-pro-vs-zuper',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'Housecall Pro vs Zuper', href: PATH },
]

const rows: { feature: string; hcp: string; zuper: string }[] = [
  { feature: 'What sets the price', hcp: 'The plan, and each plan includes a set number of users: Basic 1, Essentials up to 5, MAX up to 8', zuper: 'A quote after a demo; user or usage limits are written into your Order Form. Its blog says providers like Zuper typically charge per user' },
  { feature: 'Published prices', hcp: 'Basic $59, Essentials $149, MAX $299 a month billed annually; $79, $189 and $329 month to month; USD, sales tax excluded', zuper: 'Not published: pricing URL returned a 404 and the home page offers a demo. Plans named Starter, Core and Premium' },
  { feature: 'Adding people', hcp: '$35 a month per user over 8, on MAX only; no extra-user price published for Basic or Essentials', zuper: 'Overage charges above the user or usage limits on your Order Form; a user is not defined' },
  { feature: 'Billing', hcp: 'Annual ($708, $1,788 or $3,588 a year) or month to month', zuper: 'Invoiced in advance per your Order Form, payable in US dollars within 15 days' },
  { feature: 'Free trial', hcp: '14 days with full MAX access, no credit card; data kept if the trial expires', zuper: 'None on the pages we checked; demo only' },
  { feature: 'Term and cancellation', hcp: 'Pricing FAQ: no long-term contracts required, cancelling is simple', zuper: 'First term set in your Order Form; renews for the same length unless notice at least 30 days before it ends; no termination for convenience' },
  { feature: 'Refunds, price changes and law', hcp: 'Not documented in our sources', zuper: 'Fees non-cancellable and non-refundable; April 2026 terms allow fee changes at renewal on 30 days’ notice; Washington State law' },
  { feature: 'Routing and dispatch', hcp: 'Routes and employee GPS tracking from Essentials; Optimize by Drive Time on MAX; vehicle GPS through Force $20 per vehicle a month', zuper: 'Starter: “live technician tracking”, travel time, routes. Core: route optimization, recurring routes, territories. Premium: rules-based dispatch board' },
  { feature: 'Checklists and equipment', hcp: 'Checklist automations and photo reports from Essentials; property profiles hold equipment make, model and serial (no plan named)', zuper: 'Checklists with photo and signature fields that can block job completion; asset records with QR codes and maintenance schedules (no plan named)' },
  { feature: 'QuickBooks and integrations', hcp: 'QuickBooks Online from Essentials; plan data lists Desktop on Essentials too (confirm); open API on MAX', zuper: 'Accounting integrations not documented in our sources; Hover on Core and Premium only' },
  { feature: 'Card fees and Tap to Pay', hcp: '2.59% in person, 2.99% online invoice, 3.49% keyed, saved, Amex or commercial; Tap to Pay on Mobile $5 per active device a month', zuper: '2.9% card present, 3.2% card not present, 2% extra on international cards; Tap to Pay $4 a month per user; $15 per dispute' },
  { feature: 'ACH, payouts and financing', hcp: 'ACH 1%, no cap listed; Instapay +1%; Wisetack financing on estimates and invoices on every plan, from 3.9%', zuper: 'ACH 1% capped at $5; payout timing not listed; Wisetack on quotes and invoices, turned on through your account manager' },
  { feature: 'Support and onboarding', hcp: 'Live phone and chat support on every plan; dedicated onboarding and escalated phone support on MAX', zuper: 'Core Support 24 hours a day, Monday to Friday; Premium Support 24/7 only if on your Order Form; implementation only if ordered (prices not published)' },
  { feature: 'Trade focus and leaving', hcp: 'Home services, with a separate, higher-priced HVAC package. Admins can export Customers and Jobs lists, sent by email', zuper: 'Service, roofing and exteriors businesses. April 2026 terms: 30 days after the agreement ends to export, then deletion' },
]

const faqs = [
  {
    question: 'Is Housecall Pro cheaper than Zuper?',
    answer:
      'We cannot say, because Zuper does not publish subscription prices. Housecall Pro does: billed annually, Basic is $59 a month for one user, Essentials $149 for up to five and MAX $299 for up to eight, plus $35 a month for each user over eight. To compare, ask Zuper for a written quote for the same number of users, the plan you need (Starter, Core or Premium) and the length of the first term.',
  },
  {
    question: 'How many users does each plan include?',
    answer:
      'Housecall Pro prints it: Basic includes 1 user, Essentials up to 5 and MAX up to 8, with $35 a month per extra user on MAX only. It publishes no price for a second user on Basic or a sixth on Essentials. Zuper writes user or usage limits into your Order Form and charges overages above them, but does not publish the limits or define a user, so ask.',
  },
  {
    question: 'Which charges less to take payments?',
    answer:
      'It depends on how customers pay. Housecall Pro lists 2.59% for cards in person and 2.99% on an online invoice, against Zuper’s 2.9% card present and 3.2% card not present. Keyed, saved, American Express and commercial cards are 3.49% on Housecall Pro; Zuper adds 2% for international cards. Both charge 1% for bank (ACH) payments, but Zuper caps it at $5 and Housecall Pro lists no cap.',
  },
  {
    question: 'Can I cancel Housecall Pro or Zuper at any time?',
    answer:
      'Housecall Pro’s pricing FAQ says it does not require long-term contracts and that cancelling is simple; our sources do not record its refund terms, so ask before you pay for a year. Zuper’s Standard Terms set the first term in your Order Form, renew it for the same length unless either side gives notice at least 30 days before it ends, make fees non-refundable and allow no termination for convenience.',
  },
  {
    question: 'Which works with QuickBooks?',
    answer:
      'Housecall Pro syncs with QuickBooks Online from Essentials ($149 a month billed annually), not on Basic. Its plan data lists QuickBooks Desktop on Essentials too, while its QuickBooks page names no plan, so confirm Desktop before you buy. Zuper’s accounting integrations are not documented in the sources we use; ask Zuper which QuickBooks version it supports and on which plan.',
  },
  {
    question: 'Does either offer a free trial?',
    answer:
      'Housecall Pro offers a 14-day free trial with full access to MAX, no credit card required, and keeps your data if the trial expires. We found no Zuper free trial: its home page offers a demo and its pricing URL returned a 404 when we checked.',
  },
  {
    question: 'Which suits roofing and exteriors work?',
    answer:
      'Zuper markets itself to service, roofing and exteriors businesses and supports Hover measurements on Core and Premium. Housecall Pro’s help center covers good-better-best proposals, deposits on estimates and progress invoicing, at published prices. Our roofing software guide compares roofing-specific tools as well.',
  },
]

const sources = [
  { name: 'Housecall Pro pricing (plans, user caps, MAX extra users, monthly rates, trial, contracts, add-ons, plan data)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'Housecall Pro QuickBooks integration (Online and Desktop)', url: 'https://www.housecallpro.com/quickbooks/', checked: '2026-10-24' },
  { name: 'Housecall Pro help: payment processing options and fees (Tap to Pay on Mobile, financing from 3.9%)', url: 'https://help.housecallpro.com/en/articles/2046930-housecall-pro-payment-processing-options', checked: '2026-11-20' },
  { name: 'Housecall Pro help: Instapay FAQ', url: 'https://help.housecallpro.com/en/articles/1801050-instapay-faq', checked: '2026-11-20' },
  { name: 'Housecall Pro help: consumer financing on invoices and estimates (Wisetack)', url: 'https://help.housecallpro.com/en/articles/3538947-consumer-financing-invoices-estimates', checked: '2026-11-20' },
  { name: 'Housecall Pro help: Voice FAQs (pricing)', url: 'https://help.housecallpro.com/en/articles/6666356-voice-faqs', checked: '2026-11-21' },
  { name: 'Housecall Pro help: vehicle GPS tracking (Force, $20 per vehicle a month)', url: 'https://help.housecallpro.com/en/articles/6060351-vehicle-gps-tracking-overview', checked: '2026-11-24' },
  { name: 'Housecall Pro help: Optimize by Drive Time (MAX)', url: 'https://help.housecallpro.com/en/articles/14093813-optimize-by-drive-time', checked: '2026-11-24' },
  { name: 'Housecall Pro help: property profiles (make, model, serial)', url: 'https://help.housecallpro.com/en/articles/3703307-property-profile', checked: '2026-11-20' },
  { name: 'Housecall Pro help: sales proposal tool on mobile (good-better-best)', url: 'https://help.housecallpro.com/en/articles/7834798-sales-proposal-tool-on-mobile', checked: '2026-11-21' },
  { name: 'Housecall Pro help: collect deposits on estimates', url: 'https://help.housecallpro.com/en/articles/12151673-collect-deposits-on-estimates', checked: '2026-11-21' },
  { name: 'Housecall Pro help: important updates to invoices (progress invoicing)', url: 'https://help.housecallpro.com/en/articles/9342740-important-updates-to-invoices', checked: '2026-11-21' },
  { name: 'Housecall Pro help: offline mode on mobile', url: 'https://help.housecallpro.com/en/articles/17032352-offline-mode-on-mobile', checked: '2026-11-17' },
  { name: 'Housecall Pro help: import and export jobs and customers', url: 'https://help.housecallpro.com/en/articles/6797101-how-to-import-export-jobs-and-customers', checked: '2026-11-21' },
  { name: 'Housecall Pro HVAC software (separate HVAC package)', url: 'https://www.housecallpro.com/industries/hvac-software/', checked: '2026-11-20' },
  { name: 'Zuper pricing URL (returned 404)', url: 'https://www.zuper.co/pricing', checked: '2026-11-28' },
  { name: 'Zuper home (audience, demo, no published prices)', url: 'https://www.zuper.co/', checked: '2026-11-28' },
  { name: 'Zuper blog: dispatch software cost (Starter, Core, Premium features; per-user wording)', url: 'https://www.zuper.co/blog/dispatch-software-cost', checked: '2026-11-28' },
  { name: 'Zuper docs: Hover integration (Core and Premium only)', url: 'https://docs.zuper.co/Integrations/Measurements_and_estimations/Zuper_Hover', checked: '2026-11-28' },
  { name: 'Zuper docs: configuring job checklists (fields, required, status restriction)', url: 'https://docs.zuper.co/Settings/Modules/Jobs/Configuring-job-checklist.md', checked: '2026-12-01' },
  { name: 'Zuper docs: managing assets (QR codes, warranty status, maintenance schedules)', url: 'https://docs.zuper.co/Contracts_and_Assets_Management/Assets/managing_assets.md', checked: '2026-11-30' },
  { name: 'Zuper docs: Wisetack integration', url: 'https://docs.zuper.co/Integrations/Accounting_and_payments/Zuper_Wisetack', checked: '2026-12-01' },
  { name: 'Zuper docs: custom financing configuration (dealer fee, dealer markup)', url: 'https://docs.zuper.co/Settings/Modules/Quotes-Invoices/Financing.md', checked: '2026-12-01' },
  { name: 'Zuper Pay fee structure (effective January 2025)', url: 'https://info.zuper.co/en/zuperpay-fee', checked: '2026-11-28' },
  { name: 'Zuper Support and Availability (effective April 2026)', url: 'https://info.zuper.co/-support-and-availability', checked: '2026-11-28' },
  { name: 'Zuper Standard Terms on zuper.co (effective April 2026)', url: 'https://www.zuper.co/terms-conditions', checked: '2026-11-28' },
  { name: 'Zuper Standard Terms on info.zuper.co (effective April 2024)', url: 'https://info.zuper.co/en/standard-terms', checked: '2026-11-28' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function HousecallProVsZuperPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/housecall-pro-vs-zuper"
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
            Housecall Pro vs Zuper: <span className="text-orange-400">a price for your headcount or a quote</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Plan prices by team size, dispatch tiers, payment fees, financing and contract terms, from each
            vendor’s own pages, checked November and December 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            <strong>Housecall Pro</strong> publishes three plans, each with a set number of users: Basic $59 a
            month billed annually for 1 user, Essentials $149 for up to 5 and MAX $299 for up to 8, plus $35 for
            each user over 8. It offers a 14-day trial and says no long-term contract is required.{' '}
            <strong>Zuper</strong> publishes no subscription prices: Starter, Core and Premium are sold by quote
            after a demo, with user limits in your Order Form and terms that renew for the length of your first
            term unless you give 30 days’ notice. Both publish payment fees; Zuper caps ACH at $5. Pick Housecall
            Pro to know the cost up front for a team of up to eight; get a Zuper quote if its dispatch tiers or
            Hover integration fit your roofing or exteriors work.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Housecall Pro vs Zuper at a glance</h2>
          <p className={SUB}>
            Documented capabilities and published prices only, not a hands-on test or a score. Housecall Pro
            prices and Zuper Pay fees are in US dollars. Sources and check dates are at the end of this page.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">Housecall Pro</th>
                  <th scope="col" className="p-3.5">Zuper</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.hcp}</td>
                    <td className="p-3.5">{r.zuper}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="pricing">Pricing: plans with a user count vs an Order Form</h2>
          <p>
            Housecall Pro prints every plan price, in USD excluding sales tax. Billed annually, Basic is $59 a
            month for 1 user, Essentials $149 for up to 5 users and MAX $299 for up to 8; month to month the same
            plans are $79, $189 and $329. Over a year, annual billing comes to $708, $1,788 or $3,588. The price
            is set by the plan, not by each person: a team of two and a team of five pay the same $149 on
            Essentials. Its pricing page lists add-ons such as Voice, CSR AI, Payroll and vehicle GPS without
            prices; its help center prices Voice from $45 a month and Force vehicle GPS at $20 per vehicle a
            month. Every plan is in our{' '}
            <Link href="/pricing/housecall-pro" className={A}>Housecall Pro pricing</Link> guide.
          </p>
          <p>
            Zuper prints none of this. Its pricing URL returned a 404 when we checked, its home page offers a demo,
            and its own cost article tells readers to contact Zuper or book a demo for pricing. That article names
            three plans, Starter, Core and Premium, and describes the dispatch features each adds, without a
            price. Zuper’s Standard Terms then refer to “any user or usage limitations set forth on an Order Form”
            and charge overages above them. So with Zuper, the plan, the user limit and the first-term length are
            all things you agree in writing, not things you can look up. See{' '}
            <Link href="/pricing/zuper" className={A}>Zuper pricing</Link> for what its pages do say.
          </p>

          <h2 id="team-size">Team-size fit</h2>
          <p>
            Arithmetic on Housecall Pro’s published prices, billed annually:
          </p>
          <ul>
            <li><strong>1 person:</strong> Basic at $59, or Essentials at $149 if you need QuickBooks Online sync.</li>
            <li><strong>2 to 5 people:</strong> Essentials at $149, since no second-user price is published for Basic.</li>
            <li><strong>6 to 8 people:</strong> MAX at $299, since no sixth-user price is published for Essentials.</li>
            <li><strong>10 people:</strong> $299 + (2 × $35) = $369, if the $35 rate applies to your billing term.</li>
            <li><strong>15 people:</strong> $299 + (7 × $35) = $544, on the same assumption.</li>
          </ul>
          <p>
            Housecall Pro does not say whether the $35 extra-user rate differs on month-to-month billing, so
            confirm it. Its steps matter most at the edges: a sixth person can move you from $149 to $299.
          </p>
          <p>
            There is no Zuper column to fill in. Its blog says providers like Zuper typically charge per user,
            which is not the same as Zuper stating its own basis, and Tap to Pay is priced per user at $4 a month.
            Before you compare, ask Zuper:
          </p>
          <ul>
            <li>How a user is counted, and whether office and field staff cost the same.</li>
            <li>Whether there is a minimum number of users or a minimum term.</li>
            <li>What adding a person costs mid-term, since overages apply above your Order Form limits.</li>
            <li>The price of Starter, Core and Premium at your team size, in writing.</li>
          </ul>

          <h2 id="features">Dispatch, routing and field work</h2>
          <p>
            Zuper’s documented plan differences are about dispatch. Its blog lists “live technician tracking”,
            travel time between jobs and routes on Starter; route optimization, recurring routes and service
            territories on Core; and rules-based dispatch board configuration, such as custom colors and icons,
            on Premium. It does not say how technicians are tracked. Housecall Pro adds routes and employee GPS
            tracking on Essentials and Optimize by Drive Time, its route optimization, on MAX only, and sells
            vehicle GPS through Force at $20 per vehicle a month. Our{' '}
            <Link href="/guides/route-optimization-software" className={A}>route optimization guide</Link>{' '}
            compares how other tools handle it.
          </p>
          <p>
            For on-site paperwork, Zuper’s docs describe checklists set per job status, with photo, signature and
            selection fields; a signature can be required before job completion, and a checklist answer can block
            a status change. Its asset records hold warranty status, last service date and location, print QR
            codes and carry maintenance schedules. Neither doc names a plan. Housecall Pro lists checklist
            automations and photo reports on Essentials, and its property profiles store equipment make, model
            and serial number. Offline, its app is view only, for today and the next 2 days, while
            Zuper’s offline use is not documented in our sources. See our{' '}
            <Link href="/guides/field-service-forms-and-checklists" className={A}>forms and checklists guide</Link>.
          </p>

          <h2 id="trade-fit">Trade focus: home services or roofing and exteriors</h2>
          <p>
            Zuper markets itself to service, roofing and exteriors businesses, and its Hover integration, for
            measurements, works only on Core and Premium. Housecall Pro is built around home services, with a
            separate, higher-priced HVAC package, and online booking and review management on every plan. For
            roofing-style jobs its help center covers good-better-best proposals, deposits on estimates and
            progress invoicing; the Sales Proposal Tool is included on MAX. Our{' '}
            <Link href="/by-industry/roofing" className={A}>roofing software</Link> page compares
            roofing-specific tools too.
          </p>

          <h2 id="payments">Payment fees and customer financing</h2>
          <p>
            Both publish their rates, and the differences sit in specific payment types. Housecall Pro lists 2.59%
            for cards in person (card reader or Tap to Pay), 2.99% for a card entered on an online invoice, 3.49%
            for keyed, saved, American Express and commercial cards, 1% for bank (ACH) payments with no cap
            listed, and an extra 1% for Instapay instant payouts. Tap to Pay on Mobile costs $5 per active device
            a month.
          </p>
          <p>
            Zuper Pay’s fee structure (effective January 2025) lists 2.9% card present and 3.2% card not present,
            with no fixed per-transaction fee printed, 2% extra on international cards, ACH at 1% capped at $5
            and $15 per dispute. Tap to Pay costs $4 a month per user. It lists no payout timing. If customers pay
            large invoices by bank transfer, the $5 cap is the line to note; for cards on site, Housecall Pro’s
            2.59% is the lower printed rate.
          </p>
          <p>
            Both name Wisetack for consumer financing. Housecall Pro offers it on estimates and invoices on every
            plan, with its payment article listing financing from 3.9%. Zuper’s docs put pre-qualification on
            quotes and let customers opt in on invoices, with Wisetack turned on through your account manager;
            Wisetack releases the amount once the job is complete and the customer approves completion. Zuper also lets you
            add a dealer fee or markup that applies only when the customer chooses financing. See our{' '}
            <Link href="/guides/contractor-financing-software" className={A}>contractor financing guide</Link>.
          </p>

          <h2 id="contracts">Trials, contracts and leaving</h2>
          <p>
            Housecall Pro offers a 14-day free trial with full MAX access and no credit card, keeps your data if
            the trial expires, and says it does not require long-term contracts and that cancelling is simple.
            Our sources do not record its refund terms, price-change notice or governing law, so ask before you
            prepay a year. Admins can export Customers and Jobs lists, which arrive by email.
          </p>
          <p>
            Zuper offers a demo; we found no free trial. Its Standard Terms (April 2026) set the first term in your
            Order Form without stating a length, then renew it for the same length unless either side gives notice
            at least 30 days before it ends. Fees are invoiced in advance, due within 15 days, non-cancellable and
            non-refundable, and there is no termination for convenience. Zuper can change fees for a renewal term
            on 30 days’ written notice, and you get 30 days after the agreement ends to export your data before
            deletion, with export help billed. An older April 2024 copy of the terms has no renewal price clause or
            export window and asks for 14 days’ notice of billing changes, so ask which version your Order Form
            references. Zuper’s terms are governed by Washington State law. Our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            explains what to check before you sign.
          </p>

          <h2 id="accounting-support">QuickBooks, support and onboarding</h2>
          <p>
            Housecall Pro syncs with QuickBooks Online from Essentials, so a solo operator who needs it pays $149,
            not $59. Its plan data lists QuickBooks Desktop on Essentials too, while its QuickBooks page names no
            plan, so confirm Desktop for your plan. Zuper’s accounting integrations are not documented in the
            sources we use; ask which system it syncs with and on which plan. Our{' '}
            <Link href="/quickbooks" className={A}>QuickBooks guide</Link> covers other tools.
          </p>
          <p>
            Housecall Pro includes live phone and chat support on every plan, and a dedicated onboarding
            specialist and escalated phone support on MAX. Zuper gives every customer Core Support, 24 hours a day
            Monday to Friday excluding holidays, and Premium Support around the clock only if your Order Form
            includes it, at a price it does not publish. Its terms provide implementation help only if your Order
            Form includes it, with extra hours at hourly consultation rates that are not published.
          </p>

          <h2 id="which-to-choose">Which should you choose?</h2>
          <ul>
            <li><strong>You want the price before a sales call:</strong> Housecall Pro.</li>
            <li><strong>A team of up to eight:</strong> Housecall Pro prints a price for you; Zuper needs a quote.</li>
            <li><strong>You want to cancel without waiting for a term to end:</strong> Housecall Pro says no long-term contract is required; Zuper renews for your full first-term length.</li>
            <li><strong>Hover measurements or rules-based dispatch tiers:</strong> get a Zuper quote for Core or Premium.</li>
            <li><strong>Large invoices paid by bank transfer:</strong> Zuper caps ACH at $5; Housecall Pro charges 1% with no cap listed.</li>
            <li><strong>QuickBooks sync confirmed before you sign:</strong> Housecall Pro from Essentials; ask Zuper.</li>
          </ul>
          <p>
            Looking wider? See{' '}
            <Link href="/compare/housecall-pro-alternatives" className={A}>Housecall Pro alternatives</Link>,{' '}
            <Link href="/compare/zuper-alternatives" className={A}>Zuper alternatives</Link>,{' '}
            <Link href="/compare/jobber-vs-zuper" className={A}>Jobber vs Zuper</Link> and{' '}
            <Link href="/compare/servicetitan-vs-zuper" className={A}>ServiceTitan vs Zuper</Link>, where both
            tools are quote only. For Housecall Pro against another quote-only platform, read{' '}
            <Link href="/compare/housecall-pro-vs-servicetitan" className={A}>Housecall Pro vs ServiceTitan</Link>.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: Housecall Pro vs Zuper">
            Housecall Pro lets you price a team of up to eight today, from $59 a month for one user, with a free
            trial and no long-term contract required. Zuper sells Starter, Core and Premium by quote, writes your
            user limits into an Order Form and renews for your full first term unless you give 30 days’ notice.
            Get Zuper’s price, user count and term in writing before you compare. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains why we show only prices
            vendors publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/pricing/housecall-pro" className="text-orange-600 hover:text-orange-800">Housecall Pro pricing →</Link>
            <Link href="/pricing/zuper" className="text-orange-600 hover:text-orange-800">Zuper pricing →</Link>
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
