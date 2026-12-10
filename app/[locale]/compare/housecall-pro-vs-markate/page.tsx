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
 * /compare/housecall-pro-vs-markate: targets "housecall pro vs markate" and "markate vs housecall
 * pro". No GSC data for this topic yet.
 *
 * Housecall Pro prices and plan facts come only from /pricing/housecall-pro (pricing page, payment
 * help article and QuickBooks page, 2026-10-24) and the plan data recorded on the site's newer
 * Housecall Pro compare pages (pricing page 2026-11-19, per /compare/housecall-pro-vs-quoteiq and the
 * b24 notes). Help center facts reuse those pages: payment fees and Instapay 2026-11-20, Voice
 * 2026-11-21, CSR AI, Force vehicle GPS and Optimize by Drive Time 2026-11-24, offline mode
 * 2026-11-17, export 2026-11-21, customer portal 2026-11-26 (b21 notes), HVAC page 2026-11-20.
 * www.housecallpro.com and help.housecallpro.com were not refetched.
 * Markate facts come only from /pricing/markate and the b26 Markate research notes (pricing page in
 * USD, home page, Terms and Conditions last updated March 2025, two Markate Academy help articles,
 * all checked 2026-11-29). Both vendors state US dollars.
 * Conflicts, all stated on the page: Housecall Pro's QuickBooks page names no plan for Desktop while
 * its newer plan data lists Desktop on Essentials (newer used, flagged "confirm"); Housecall Pro does
 * not say whether the $35 extra-user rate differs by billing term (month-to-month figures above 8
 * users marked "if the same rate applies"); Markate's pricing FAQ says "no contract" while its terms
 * (5.2, 6.4) renew automatically; its FAQ says cancel by emailing support or letting payment lapse
 * while its terms (7.5) say cancel under My Accounts at least 1 day before a billing date; its online
 * payments article names Square and PayPal while its terms (14.10) also name Stripe, Authorize.Net
 * and Wisetack. Markate does not say whether the owner login is billed as an employee: cost figures
 * assume the base covers the owner and say to add $5 if it does not.
 * Not used: Housecall Pro introductory offers, add-on prices it does not publish, CSR AI cost (help
 * articles disagree), HVAC package prices, refund terms and governing law (not in our sources);
 * Markate card rates (not published), Square or PayPal rates (not fetched), Instant Payout fee (no
 * figure), Markate's termination-without-notice clause; ratings, third-party listings and either
 * vendor's claims about the other. Feature names differ, so rows compare named features, not proven
 * equivalents. Cost figures are arithmetic on published prices. No new URLs fetched. Nothing tested
 * hands-on.
 */

const PATH = '/compare/housecall-pro-vs-markate'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Housecall Pro vs Markate (2026): Plan Caps vs $5 per Employee'
const DESCRIPTION =
  'Housecall Pro: $59 for 1 user, $149 for 5, $299 for 8 billed annually. Markate: $45.95 billed yearly plus $5 per active employee. Costs, add-ons, terms.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/housecall-pro-vs-markate',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'Housecall Pro vs Markate', href: PATH },
]

const rows: { feature: string; hcp: string; markate: string }[] = [
  { feature: 'What sets the price', hcp: 'The plan, and each plan has a user cap: Basic 1 user, Essentials up to 5, MAX up to 8', markate: 'One base price per account plus $5 a month for each active employee; Owner Operator and Team list one feature set' },
  { feature: 'Published prices', hcp: 'Basic $59, Essentials $149, MAX $299 a month billed annually; $79, $189 and $329 month to month; sales tax excluded', markate: '$49.95 a month on monthly billing, or $45.95 a month billed yearly as one payment of $551.40; plus $5.00 per active employee' },
  { feature: 'Adding a person', hcp: '$35 a month per user over 8, on MAX only; no extra-user price published for Basic or Essentials', markate: '$5 per active employee a month; inactive employees not charged; no employee limit stated; owner login not stated' },
  { feature: 'Yearly billing', hcp: 'Lower monthly rate on every plan: $708, $1,788 or $3,588 a year', markate: '“Save 8%”; add-ons for yearly members are billed yearly' },
  { feature: 'Free trial', hcp: '14 days with MAX features, no credit card; data kept if the trial expires', markate: '14 days, full access to all features, no credit card; data kept if the trial ends before billing details are entered' },
  { feature: 'On the entry price', hcp: 'Basic: online booking, scheduling and dispatch, estimates, invoicing, payments, price book, job costing, review management', markate: 'Scheduling and dispatch, estimates with options, recurring work orders and invoices, job costing, QuickBooks integration, time and location tracking, team chat' },
  { feature: 'Priced add-ons', hcp: 'Vehicle GPS through Force $20 per vehicle a month; Voice from $45 (call tracking) or $65 (VoIP) plus overages; Tap to Pay on Mobile $5 per active device a month; others listed without prices', markate: 'Most $10 a month each (online booking, branded customer portal, phone number, review requests, Zapier, proposal templates); API $50 a month; messaging metered' },
  { feature: 'AI call answering', hcp: 'CSR AI listed as an add-on without a published price', markate: 'Kate-AI Receptionist $1 per call, no setup' },
  { feature: 'Card and bank fees', hcp: '2.59% in person, 2.99% online invoice, 3.49% keyed, saved, Amex or commercial; ACH 1%; Instapay +1%', markate: 'Card rates not published; payments run through Square or PayPal at their rates; Square ACH 1% with a $1 minimum as of March 2024' },
  { feature: 'QuickBooks', hcp: 'QuickBooks Online from Essentials, not on Basic; plan data lists Desktop on Essentials too (confirm)', markate: 'QuickBooks integration in the base price; the page does not say Online or Desktop' },
  { feature: 'Routing, GPS and offline', hcp: 'Routes and employee GPS from Essentials; Optimize by Drive Time on MAX; app offline is view only (today and the next 2 days)', markate: 'Time and location tracking listed; route optimization not listed; offline app use listed with no detail' },
  { feature: 'Contract and cancellation', hcp: 'Says it does not require long-term contracts and cancelling is simple; refund terms not documented in our sources', markate: 'FAQ: no contract, cancel by email or let payment lapse. Terms: auto-renews, cancel under My Accounts at least 1 day before a billing date' },
  { feature: 'Refunds, price changes and law', hcp: 'Not documented in our sources', markate: 'No refunds or credits for partly used periods; 30 days’ notice of new prices; mediation, then binding arbitration, Arizona law' },
  { feature: 'Trade focus and leaving', hcp: 'Home services, with a separate, higher-priced HVAC package. Admins can export Customers and Jobs lists, sent by email', markate: 'Home service trades from cleaning and pressure washing to handyman, painting and tree services. Data download in CSV or PDF; kept after cancelling unless deletion is requested' },
]

const teamCosts: { team: string; hcpAnnual: string; hcpMonthly: string; mkYearly: string; mkMonthly: string }[] = [
  { team: '1 person', hcpAnnual: 'Basic $59 (Essentials $149 for QuickBooks Online)', hcpMonthly: 'Basic $79', mkYearly: '$45.95', mkMonthly: '$49.95' },
  { team: '2 people', hcpAnnual: 'Essentials $149 (no second-user price on Basic)', hcpMonthly: 'Essentials $189', mkYearly: '$45.95 + $5 = $50.95', mkMonthly: '$49.95 + $5 = $54.95' },
  { team: '3 people', hcpAnnual: 'Essentials $149', hcpMonthly: 'Essentials $189', mkYearly: '$45.95 + (2 × $5) = $55.95', mkMonthly: '$49.95 + (2 × $5) = $59.95' },
  { team: '5 people', hcpAnnual: 'Essentials $149', hcpMonthly: 'Essentials $189', mkYearly: '$45.95 + (4 × $5) = $65.95', mkMonthly: '$49.95 + (4 × $5) = $69.95' },
  { team: '6 people', hcpAnnual: 'MAX $299 (no sixth-user price on Essentials)', hcpMonthly: 'MAX $329', mkYearly: '$45.95 + (5 × $5) = $70.95', mkMonthly: '$49.95 + (5 × $5) = $74.95' },
  { team: '8 people', hcpAnnual: 'MAX $299', hcpMonthly: 'MAX $329', mkYearly: '$45.95 + (7 × $5) = $80.95', mkMonthly: '$49.95 + (7 × $5) = $84.95' },
  { team: '10 people', hcpAnnual: '$299 + (2 × $35) = $369', hcpMonthly: '$329 + (2 × $35) = $399, if the same rate applies', mkYearly: '$45.95 + (9 × $5) = $90.95', mkMonthly: '$49.95 + (9 × $5) = $94.95' },
  { team: '15 people', hcpAnnual: '$299 + (7 × $35) = $544', hcpMonthly: '$329 + (7 × $35) = $574, if the same rate applies', mkYearly: '$45.95 + (14 × $5) = $115.95', mkMonthly: '$49.95 + (14 × $5) = $119.95' },
  { team: '20 people', hcpAnnual: '$299 + (12 × $35) = $719', hcpMonthly: '$329 + (12 × $35) = $749, if the same rate applies', mkYearly: '$45.95 + (19 × $5) = $140.95', mkMonthly: '$49.95 + (19 × $5) = $144.95' },
]

const included: { feature: string; hcp: string; markate: string }[] = [
  { feature: 'Online booking', hcp: 'Included from Basic', markate: '$10 a month' },
  { feature: 'Review requests', hcp: 'Review management included from Basic', markate: 'Automated Ask for Review $10 a month; NiceJob integration $10 a month' },
  { feature: 'Customer portal', hcp: 'Documented in the help center (view bookings, approve estimates, pay invoices); plan not stated', markate: 'Fully Branded Customer Portal $10 a month' },
  { feature: 'Sales proposals', hcp: 'Sales Proposal Tool included on MAX; listed as an add-on without a price otherwise', markate: 'Winning Sales Proposal Templates $10 a month' },
  { feature: 'Recurring work', hcp: 'Recurring Service Plans on MAX; a paid add-on on some other plans, price not published', markate: 'Recurring work orders and invoices in the base price' },
  { feature: 'QuickBooks', hcp: 'From Essentials ($149 billed annually)', markate: 'In the base price' },
  { feature: 'Business phone', hcp: 'Voice from $45 a month (call tracking) or $65 (VoIP), plus overages', markate: 'Business phone number $10 a month; bring your own number $10; call forwarding $10' },
  { feature: 'AI call answering', hcp: 'CSR AI, no published price', markate: 'Kate-AI Receptionist $1 per call' },
  { feature: 'Route optimization', hcp: 'Routes from Essentials; Optimize by Drive Time on MAX', markate: 'Not listed' },
  { feature: 'Vehicle GPS', hcp: 'Force $20 per vehicle a month', markate: 'Time and location tracking in the base price; no vehicle GPS listed' },
  { feature: 'API access', hcp: 'Open API on MAX', markate: 'Connect API & Developer Access $50 a month' },
  { feature: 'Marketing messages', hcp: 'Campaigns listed as an add-on without a price', markate: 'SMS drip 10¢ per SMS; SMS blast $10 setup + 5¢ per segment; email blast $10 per 2,000 emails' },
]

const faqs = [
  {
    question: 'Is Markate cheaper than Housecall Pro?',
    answer:
      'On subscription price alone, yes, at every team size we worked out: one person is $45.95 a month on Markate’s yearly rate against $59 for Housecall Pro Basic billed annually, five people are $65.95 against $149, and ten are $90.95 against $369. The gap shrinks once you add Markate’s $10 add-ons for features Housecall Pro includes on Basic: a solo operator who wants online booking and automated review requests pays $65.95 on Markate’s yearly rate, more than $59 for Basic. That is arithmetic on published prices, not a quote.',
  },
  {
    question: 'What does a sixth or ninth person cost?',
    answer:
      'On Housecall Pro, Essentials covers up to 5 users and no sixth-user price is published, so a sixth person may mean moving to MAX at $299 a month billed annually. MAX covers 8, and each user after that is $35 a month. On Markate, every extra active employee is $5 a month on top of the base, with no employee limit stated. Markate does not say whether the owner login is billed as an employee, so confirm that before you sign up.',
  },
  {
    question: 'What does Housecall Pro include that Markate sells as an add-on?',
    answer:
      'Housecall Pro Basic includes online booking and review management; Markate charges $10 a month each for online booking and automated review requests. Markate also sells a branded customer portal, proposal templates, Zapier and a business phone number at $10 a month each, and API access at $50. The other way round, Markate’s base price lists a QuickBooks integration and recurring work orders, which Housecall Pro starts on Essentials and MAX.',
  },
  {
    question: 'Which charges less to take card payments?',
    answer:
      'Only Housecall Pro publishes its rates: 2.59% for cards in person, 2.99% on an online invoice, 3.49% for keyed, saved, American Express and commercial cards, 1% for bank (ACH) payments, and an extra 1% for Instapay. Markate does not publish card rates; payments run through processors such as Square and PayPal, and its March 2024 help article put Square ACH at 1% with a $1 minimum. Check your processor’s current fees before comparing.',
  },
  {
    question: 'Can I cancel Housecall Pro or Markate at any time?',
    answer:
      'Housecall Pro’s pricing FAQ says it does not require long-term contracts and that cancelling is simple; our sources do not record its refund terms, so ask before you pay for a year. Markate’s FAQ says there is no contract and you can email support or let payment lapse, but its terms say plans renew automatically, you must cancel under My Accounts at least 1 day before a billing date, and there are no refunds for partly used periods.',
  },
  {
    question: 'Which works with QuickBooks?',
    answer:
      'Both list QuickBooks. Markate includes a QuickBooks integration in its base price, but its pricing page does not say whether that means QuickBooks Online or Desktop. Housecall Pro starts QuickBooks Online sync on Essentials ($149 a month billed annually), not on Basic; its plan data lists QuickBooks Desktop on Essentials too, while its QuickBooks page names no plan, so confirm Desktop before you buy.',
  },
]

const sources = [
  { name: 'Housecall Pro pricing (plans, user caps, MAX extra users, monthly rates, trial, contracts, add-ons, plan data)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'Housecall Pro QuickBooks integration (Online and Desktop)', url: 'https://www.housecallpro.com/quickbooks/', checked: '2026-10-24' },
  { name: 'Housecall Pro help: payment processing options and fees (including Tap to Pay on Mobile)', url: 'https://help.housecallpro.com/en/articles/2046930-housecall-pro-payment-processing-options', checked: '2026-11-20' },
  { name: 'Housecall Pro help: Instapay FAQ', url: 'https://help.housecallpro.com/en/articles/1801050-instapay-faq', checked: '2026-11-20' },
  { name: 'Housecall Pro help: Voice FAQs (pricing)', url: 'https://help.housecallpro.com/en/articles/6666356-voice-faqs', checked: '2026-11-21' },
  { name: 'Housecall Pro help: CSR AI overview', url: 'https://help.housecallpro.com/en/articles/9740104-csr-ai-overview', checked: '2026-11-24' },
  { name: 'Housecall Pro help: vehicle GPS tracking (Force, $20 per vehicle a month)', url: 'https://help.housecallpro.com/en/articles/6060351-vehicle-gps-tracking-overview', checked: '2026-11-24' },
  { name: 'Housecall Pro help: Optimize by Drive Time (MAX)', url: 'https://help.housecallpro.com/en/articles/14093813-optimize-by-drive-time', checked: '2026-11-24' },
  { name: 'Housecall Pro help: using the customer portal', url: 'https://help.housecallpro.com/en/articles/8448657-using-the-customer-portal', checked: '2026-11-26' },
  { name: 'Housecall Pro help: offline mode on mobile', url: 'https://help.housecallpro.com/en/articles/17032352-offline-mode-on-mobile', checked: '2026-11-17' },
  { name: 'Housecall Pro help: import and export jobs and customers', url: 'https://help.housecallpro.com/en/articles/6797101-how-to-import-export-jobs-and-customers', checked: '2026-11-21' },
  { name: 'Housecall Pro HVAC software (separate HVAC package)', url: 'https://www.housecallpro.com/industries/hvac-software/', checked: '2026-11-20' },
  { name: 'Markate pricing (plans, per-employee fee, yearly billing, add-ons, FAQ)', url: 'https://www.markate.com/pricing', checked: '2026-11-29' },
  { name: 'Markate home (trades served, 14-day trial)', url: 'https://www.markate.com/', checked: '2026-11-29' },
  { name: 'Markate Terms and Conditions (updated March 2025)', url: 'https://www.markate.com/terms-and-conditions', checked: '2026-11-29' },
  { name: 'Markate Academy: how to set up online payments', url: 'https://markate.freshdesk.com/support/solutions/articles/14000146546-how-to-set-up-online-payments', checked: '2026-11-29' },
  { name: 'Markate Academy: how to accept ACH payments via Square', url: 'https://markate.freshdesk.com/support/solutions/articles/14000149804-how-to-accept-ach-payments-via-square-', checked: '2026-11-29' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function HousecallProVsMarkatePage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/housecall-pro-vs-markate"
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
            Housecall Pro vs Markate: <span className="text-orange-400">plan caps or a price per employee</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Cost by team size, what each sells as an add-on, card fees and how to leave, from each vendor’s
            own pages, checked November 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="November 2026">
          <p>
            <strong>Housecall Pro</strong> sells three plans with user caps: Basic for 1 user ($59 a month
            billed annually), Essentials for up to 5 ($149) and MAX for up to 8 ($299), plus $35 a month for
            each user over 8. <strong>Markate</strong> charges one base price, $49.95 a month or $45.95 billed
            yearly, plus $5 for each active employee. On subscription arithmetic Markate costs less at every
            team size we worked out, and the gap widens each time Housecall Pro steps up a plan: five people are
            $65.95 against $149, and six are $70.95 against $299.
            Markate sells more as $10 add-ons, though, including online booking and review requests that
            Housecall Pro includes on Basic. Housecall Pro publishes its card fees (from 2.59%, ACH 1%);
            Markate does not. Both say there is no long-term contract, but Markate’s terms renew plans
            automatically with no refunds.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Housecall Pro vs Markate at a glance</h2>
          <p className={SUB}>
            Documented capabilities and published prices only, not a hands-on test or a score. Both vendors
            state US dollars. Sources and check dates are at the end of this page.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">Housecall Pro</th>
                  <th scope="col" className="p-3.5">Markate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.hcp}</td>
                    <td className="p-3.5">{r.markate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="steps-vs-slope">Steps or a slope: how each bill grows</h2>
          <p>
            Housecall Pro’s bill moves in steps. Each plan covers a fixed number of users: 1 on Basic, up to 5
            on Essentials and up to 8 on MAX. Inside a plan the price stays flat, so a team of two and a team of
            five pay the same $149 on Essentials. Its pricing page lists an extra-user price, $35 a month, only
            for MAX, so a second person on Basic or a sixth on Essentials has no published price and may mean
            the next plan up. The plans also add features as they step: QuickBooks Online, routes and employee
            GPS on Essentials; Recurring Service Plans, Optimize by Drive Time and an open API on MAX. Every
            plan and annual total is in our{' '}
            <Link href="/pricing/housecall-pro" className={A}>Housecall Pro pricing</Link> guide.
          </p>
          <p>
            Markate’s bill moves in a gentle slope. The Owner Operator plan is $49.95 a month, or $45.95 a
            month billed yearly as one payment of $551.40, and the Team plan is that base plus $5.00 a month
            per active employee. Both list one feature set, so hiring never unlocks or requires a different
            plan, and employees set to inactive are not charged. The page does not say how many users Owner
            Operator covers or whether the owner login is billed as an employee. See{' '}
            <Link href="/pricing/markate" className={A}>Markate pricing</Link>.
          </p>

          <h2 id="team-costs">Monthly cost by team size</h2>
          <p>
            Pure arithmetic on published prices, before add-ons and card fees, not quotes. Markate figures
            assume the base price covers the owner and every other person is a $5 active employee; if Markate
            bills the owner as an employee too, add $5 to each Markate figure. Markate’s yearly column is the
            monthly equivalent of its yearly rate. Housecall Pro does not say whether its $35 extra-user rate
            differs by billing term, so the month-to-month figures above 8 people assume it does not.
          </p>
        </div>

        <div className="mt-4 overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
          <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th scope="col" className="p-3.5">Team</th>
                <th scope="col" className="p-3.5">Housecall Pro, billed annually</th>
                <th scope="col" className="p-3.5">Housecall Pro, month to month</th>
                <th scope="col" className="p-3.5">Markate, billed yearly</th>
                <th scope="col" className="p-3.5">Markate, monthly</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
              {teamCosts.map((r) => (
                <tr key={r.team} className="align-top">
                  <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.team}</th>
                  <td className="p-3.5">{r.hcpAnnual}</td>
                  <td className="p-3.5">{r.hcpMonthly}</td>
                  <td className="p-3.5">{r.mkYearly}</td>
                  <td className="p-3.5">{r.mkMonthly}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="prose-body mt-8">
          <p>
            The subscription gap is smallest for one person ($45.95 against $59 on yearly and annual billing)
            and grows with every step on Housecall Pro: at six people Housecall Pro must move to MAX at $299
            while Markate is $70.95, and at 20 people it is $719 against $140.95. But the two price different
            things. Housecall Pro’s price buys a feature tier, and Markate’s base leaves many features to $10
            add-ons, so the next section matters as much as this table.
          </p>

          <h2 id="included-vs-add-ons">Included on one, sold separately on the other</h2>
          <p>
            Feature names differ between the two, so this lists named features from each vendor’s own pages,
            not proven equivalents.
          </p>
        </div>

        <div className="mt-4 overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
          <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th scope="col" className="p-3.5">Feature</th>
                <th scope="col" className="p-3.5">Housecall Pro</th>
                <th scope="col" className="p-3.5">Markate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
              {included.map((r) => (
                <tr key={r.feature} className="align-top">
                  <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                  <td className="p-3.5">{r.hcp}</td>
                  <td className="p-3.5">{r.markate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="prose-body mt-8">
          <p>
            Two worked examples, arithmetic on published prices only. A solo operator who wants online booking
            and automated review requests pays Markate $45.95 + $10 + $10 = $65.95 a month on yearly billing,
            more than Housecall Pro Basic at $59 billed annually; on monthly billing it is $69.95 against $79. A
            five-person team adding the same two features plus the branded customer portal pays Markate $65.95 +
            $30 = $95.95 a month on yearly billing, still below Housecall Pro Essentials at $149, which also
            brings QuickBooks Online and routes. Markate’s FAQ says add-ons for yearly members are billed yearly.
          </p>
          <p>
            Housecall Pro publishes prices for only a few add-ons, all in its help center: vehicle GPS through
            Force at $20 per vehicle a month, Voice from $45 a month for call tracking or $65 for VoIP plus
            overages, and Tap to Pay on Mobile at $5 per active device a month. Its pricing page lists CSR AI,
            Payroll, Websites, Campaigns, Business Coaching and others without prices, so get those in writing.
            Markate prices every add-on on its pricing page, including its Kate-AI Receptionist at $1 per call.
            Our <Link href="/guides/contractor-texting-software" className={A}>contractor texting guide</Link>{' '}
            and <Link href="/guides/ai-answering-service-for-contractors" className={A}>AI answering guide</Link>{' '}
            compare phone, texting and AI answering costs across vendors.
          </p>

          <h2 id="card-fees">Card fees on a $1,000 invoice</h2>
          <p>
            Housecall Pro’s help center lists its rates, so the arithmetic is simple: $25.90 for a card in
            person, $29.90 for a card the customer enters on an online invoice, $34.90 for a keyed, saved,
            American Express or commercial card, and $10 for a bank (ACH) payment. Instapay adds 1%, another
            $10, and customer financing starts at 3.9%.
          </p>
          <p>
            Markate does not publish card rates, so we cannot do the same sum. Its online payments help article
            says it integrates with Square and PayPal, while its terms also name Stripe, Authorize.Net and
            Wisetack (customer financing). Its ACH help article, dated March 2024, put Square ACH at 1% with a
            $1 minimum per transaction (so $10 on $1,000 at that rate), says to check Square for current fees,
            and says Markate itself charges no processing fees. An Instant Payout through Square is available
            “for a small fee”, with no figure. Check your processor’s current rates before comparing.
          </p>

          <h2 id="terms">Signing up and leaving</h2>
          <p>
            Both offer a 14-day trial without a credit card. Housecall Pro’s trial gives MAX features and keeps
            your data if it expires; Markate’s gives full access and does not delete your data if the trial ends
            before you enter billing details.
          </p>
          <p>
            Housecall Pro’s pricing FAQ says it does not require long-term contracts and that cancelling is
            simple. The sources we rely on do not record its refund terms or governing law, so ask before you
            choose annual billing. Admins can export Customers and Jobs lists, which arrive by email.
          </p>
          <p>
            Markate’s pricing FAQ also says there is no contract. Its Terms and Conditions (Markate Holdings,
            Inc., updated March 2025) add more detail:
          </p>
          <ul>
            <li><strong>Renewal:</strong> monthly and yearly subscriptions renew automatically until cancelled, with a renewal notice by email 30 days before renewal.</li>
            <li><strong>Cancelling:</strong> under My Accounts at least 1 day before a billing date, or you are billed for that cycle. The pricing FAQ instead says to email support@markate.com or let payment lapse; cancelling in the account is the safer route.</li>
            <li><strong>Refunds:</strong> none, and no credits for partly used periods; access runs to the end of the paid period.</li>
            <li><strong>Price and plan changes:</strong> at least 30 days’ notice of new prices; upgrades or billing changes must be requested at least 15 days before the next billing date.</li>
            <li><strong>Data:</strong> download it in CSV or PDF before you cancel; the terms say it is kept indefinitely afterwards unless you ask support to delete it.</li>
            <li><strong>Disputes:</strong> mediation, then binding arbitration, under Arizona law.</li>
          </ul>
          <p>
            Our <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            compares these clauses across vendors.
          </p>

          <h2 id="fit">QuickBooks, field use and trade fit</h2>
          <p>
            Markate lists a QuickBooks integration in its base price but does not say whether that is QuickBooks
            Online or Desktop. Housecall Pro starts QuickBooks Online on Essentials; its plan data lists Desktop
            on Essentials too, while its QuickBooks page names no plan, so confirm it. See our{' '}
            <Link href="/quickbooks" className={A}>QuickBooks guide</Link>.
          </p>
          <p>
            In the field, Housecall Pro adds routes and employee GPS on Essentials and Optimize by Drive Time on
            MAX; its app works offline in view-only mode for today and the next 2 days. Markate lists time and
            location tracking and offline app use without detail, and does not list route optimization.
            Housecall Pro sells to home services and has a separate, higher-priced HVAC package. Markate lists
            home service trades such as cleaning, pressure washing, window cleaning, handyman, painting,
            landscaping and tree services. See our{' '}
            <Link href="/by-industry/cleaning" className={A}>cleaning software</Link> and{' '}
            <Link href="/by-industry/handyman" className={A}>handyman software</Link> guides.
          </p>

          <h2 id="which-to-choose">Choosing by headcount and needs</h2>
          <ul>
            <li><strong>Solo, few extras:</strong> Markate at $45.95 billed yearly, unless you want online booking and review requests, where Housecall Pro Basic at $59 costs less than Markate with both add-ons.</li>
            <li><strong>Two to five people who need QuickBooks and routes:</strong> compare Housecall Pro Essentials at $149 with Markate plus the add-ons you would buy; Markate has no route optimization listed.</li>
            <li><strong>Six to 20 people on a tight budget:</strong> Markate, where each hire adds $5 against a step to MAX and then $35 per user past 8.</li>
            <li><strong>Published card and ACH rates:</strong> Housecall Pro.</li>
            <li><strong>Recurring work without the top plan:</strong> Markate lists recurring work orders and invoices in its base price.</li>
            <li><strong>HVAC shops:</strong> Housecall Pro has a separate HVAC package; Markate does not list HVAC among its trades.</li>
          </ul>
          <p>
            Looking wider? See{' '}
            <Link href="/compare/housecall-pro-alternatives" className={A}>Housecall Pro alternatives</Link>,{' '}
            <Link href="/compare/markate-alternatives" className={A}>Markate alternatives</Link>,{' '}
            <Link href="/compare/jobber-vs-markate" className={A}>Jobber vs Markate</Link> and{' '}
            <Link href="/compare/jobber-vs-housecall-pro" className={A}>Jobber vs Housecall Pro</Link>.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: Housecall Pro vs Markate">
            Count your people, then list the features you need. Markate’s base plus $5 per employee costs less
            at every team size on subscription alone, and the gap widens past each Housecall Pro cap, but online booking,
            review requests, a customer portal and a phone number are $10 add-ons. Housecall Pro bundles more
            into each capped plan, publishes its card fees and has route optimization, but steps up in price at
            two, six and nine users. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains why we show only prices
            vendors publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/pricing/housecall-pro" className="text-orange-600 hover:text-orange-800">Housecall Pro pricing →</Link>
            <Link href="/pricing/markate" className="text-orange-600 hover:text-orange-800">Markate pricing →</Link>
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
