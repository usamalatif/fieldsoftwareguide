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
 * /pricing/markate: targets "markate pricing", "markate cost" and "markate plans". No GSC data for
 * this topic yet.
 *
 * Every figure was checked on 2026-11-29 on Markate's pricing page (USD), home page, Terms and
 * Conditions (last updated March 2025) and two Markate Academy help articles (online payments; ACH
 * via Square, modified March 2024). Conflicts, all stated on the page: the pricing FAQ says to cancel
 * by emailing support or letting payment lapse, while the terms (section 7.5) say to cancel under My
 * Accounts at least 1 day before the billing date; the pricing FAQ says "no contract" while the terms
 * (5.2, 6.4) say subscriptions renew automatically; the online payments help article lists Square and
 * PayPal only, while the terms (14.10) also name Stripe, Authorize.Net and Wisetack.
 * Deliberately not used: third-party price listings found in search, card processing rates (Markate
 * does not publish them), and any user count for Owner Operator (the page does not state one).
 * The worked cost example is arithmetic on published prices. Nothing tested hands-on.
 */

const PATH = '/pricing/markate'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Markate Pricing (2026): Plans, Per-Employee Fees & Add-ons'
const DESCRIPTION =
  'Markate pricing for 2026: $49.95 a month or $45.95 billed yearly, plus $5 per active employee, add-on prices, payment fees and contract terms.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'pricing/markate',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Markate Pricing', href: PATH },
]

const plans: { plan: string; monthly: string; yearly: string; basis: string; highlight?: boolean }[] = [
  {
    plan: 'Owner Operator',
    monthly: '$49.95 a month',
    yearly: '$45.95 a month, billed as one payment of $551.40',
    basis: 'Per account. The page does not state how many users this includes.',
    highlight: true,
  },
  {
    plan: 'Team',
    monthly: '$49.95 base + $5.00 per employee a month',
    yearly: '$45.95 base + $5.00 per employee a month',
    basis: 'Base price plus $5.00 per active employee. Inactive employees are not charged.',
  },
]

const addons: { name: string; price: string }[] = [
  { name: 'Kate-AI Receptionist', price: '$1 per call, no setup' },
  { name: 'Employee Access to the App', price: '$5 per employee a month' },
  { name: 'Online Booking', price: '$10 a month' },
  { name: 'Fully Branded Customer Portal', price: '$10 a month' },
  { name: 'Automated Lead Capture Contact Form', price: '$10 a month' },
  { name: 'Winning Sales Proposal Templates', price: '$10 a month' },
  { name: 'CompanyCam Integration', price: '$10 a month' },
  { name: 'Zapier Integration', price: '$10 a month' },
  { name: 'Business Phone Number via Markate', price: '$10 a month' },
  { name: 'Bring Your Own Business Phone Number', price: '$10 a month' },
  { name: 'Call Forwarding to Business Phone Number', price: '$10 a month' },
  { name: 'Automated Ask for Review', price: '$10 a month' },
  { name: 'NiceJob.com Review Integration', price: '$10 a month' },
  { name: 'Responsibid Booking Integration', price: '$10 a month' },
  { name: 'Run Deals & Promotions', price: '$10 a month' },
  { name: 'Connect API & Developer Access', price: '$50 a month' },
  { name: 'Automated SMS Drip Campaign', price: '10¢ per SMS' },
  { name: 'SMS Blast on Demand', price: '$10 setup + 5¢ per SMS segment' },
  { name: 'Email Blast on Demand', price: '$10 per 2,000 emails' },
  { name: 'Ringless Voicemail Blast', price: '$10 setup + 20¢ per voicemail' },
  { name: 'Postcard on Demand and Customer Finder 360', price: '$1.10 per jumbo postcard' },
]

const faqs = [
  {
    question: 'How much does Markate cost?',
    answer:
      'Markate’s Owner Operator plan is $49.95 a month on monthly billing, or $45.95 a month billed yearly as one payment of $551.40. The Team plan is the same base price plus $5.00 a month for each active employee. Prices are in US dollars.',
  },
  {
    question: 'Does Markate charge per user?',
    answer:
      'Partly. There is a base price per account, and the pricing FAQ says each additional employee costs $5.00 a month. You are only charged for active employees, so setting an employee to inactive stops that charge.',
  },
  {
    question: 'Does Markate have a contract?',
    answer:
      'Its pricing FAQ says there is no contract and you can pay month to month or yearly. Its terms say subscriptions renew automatically at the end of each billing cycle, monthly or yearly, until you cancel, and that payments are non-refundable with no credits for partly used periods.',
  },
  {
    question: 'How do I cancel Markate?',
    answer:
      'The pricing FAQ says to email support@markate.com or let your payment lapse. The terms say to cancel under My Accounts at least 1 day before a billing date, or you will be billed for that cycle. Doing it in the account before the billing date is the safer route, and download your data in CSV or PDF first.',
  },
  {
    question: 'What are Markate’s payment processing fees?',
    answer:
      'Markate does not publish card rates. Payments run through processors such as Square and PayPal, so their rates apply. Its ACH help article (March 2024) says Square ACH was 1% with a $1 minimum per transaction, says to check Square for current fees, and says Markate itself charges no processing fees.',
  },
  {
    question: 'Is there a Markate free trial?',
    answer:
      'Yes. Markate offers 14 days of full access to all features with no credit card required, and its FAQ says your data is not deleted if the trial ends before you enter billing details.',
  },
]

const sources = [
  { name: 'Markate pricing (plans, billing, add-ons, FAQ)', url: 'https://www.markate.com/pricing', checked: '2026-11-29' },
  { name: 'Markate home (trades served, 14-day trial)', url: 'https://www.markate.com/', checked: '2026-11-29' },
  { name: 'Markate Terms and Conditions (updated March 2025)', url: 'https://www.markate.com/terms-and-conditions', checked: '2026-11-29' },
  { name: 'Markate Academy: how to set up online payments', url: 'https://markate.freshdesk.com/support/solutions/articles/14000146546-how-to-set-up-online-payments', checked: '2026-11-29' },
  { name: 'Markate Academy: how to accept ACH payments via Square', url: 'https://markate.freshdesk.com/support/solutions/articles/14000149804-how-to-accept-ach-payments-via-square-', checked: '2026-11-29' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const TH = 'px-4 py-[14px] text-[12px] font-bold uppercase tracking-[0.06em] text-slate-300 first:pl-[22px]'
const TD = 'px-4 py-[14px] text-[13.5px] text-slate-600 dark:text-slate-300'
const TD1 = 'py-[14px] pl-[22px] pr-4 text-[14px] font-semibold text-slate-900 dark:text-white'
const TABLE_WRAP = 'overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800'
const ROW = 'border-t border-slate-100 dark:border-slate-800'

export default function MarkatePricingPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="pricing/markate"
        datePublished={firstPublished}
        dateModified={contentUpdated}
        authorName="Usama Latif"
      />
      <BreadcrumbJsonLd items={crumbs} />
      <FAQJsonLd items={faqs} />

      <section className="hero-band">
        <div className="mx-auto max-w-[1100px] px-5 py-16 md:px-10 md:py-20">
          <Breadcrumb items={crumbs} />
          <h1 className="mt-4 max-w-[820px] text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white md:text-[46px]">
            Markate pricing (2026): <span className="text-orange-400">plans, per-employee fees &amp; add-ons</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            The base price, employee charge, paid add-ons, payment fees and terms, taken from Markate&rsquo;s own
            pricing page, help center and terms on November 29, 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[900px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="November 2026">
          <p>
            Markate has one base price: <strong>$49.95 a month</strong> on monthly billing, or{' '}
            <strong>$45.95 a month billed yearly</strong> as one payment of $551.40 (the page says this saves 8%).
            That is the <strong>Owner Operator</strong> plan. The <strong>Team</strong> plan adds{' '}
            <strong>$5.00 a month per active employee</strong> on top of the base. Many marketing and integration
            features are paid add-ons, mostly $10 a month each. Markate says there is no contract, but its terms
            renew plans automatically and allow no refunds. Prices are in US dollars.
          </p>
        </AnswerBlock>

        <section className="mt-12">
          <h2 className={H2}>Markate plans and prices</h2>
          <p className={SUB}>US dollar prices from Markate&rsquo;s pricing page on November 29, 2026.</p>
          <div className={TABLE_WRAP}>
            <table className="tnum w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="bg-slate-900">
                  {['Plan', 'Monthly billing', 'Yearly billing', 'Billing basis'].map((h) => (
                    <th key={h} className={TH}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {plans.map((r) => (
                  <tr key={r.plan} className={r.highlight ? 'bg-orange-50 dark:bg-orange-500/10' : ROW}>
                    <td className={`py-[14px] pl-[22px] pr-4 text-[14.5px] font-bold text-slate-900 dark:text-white ${r.highlight ? 'border-l-[3px] border-orange-500' : ''}`}>
                      {r.plan}
                    </td>
                    <td className={TD}>{r.monthly}</td>
                    <td className={TD}>{r.yearly}</td>
                    <td className={TD}>{r.basis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[13px] text-slate-500 dark:text-slate-400">
            Owner Operator is highlighted because it is the base every account pays. The pricing page lists one
            feature set for both plans and lists no setup fee; data migration is listed as included.
          </p>
        </section>

        <div className="prose-body mt-12">
          <h2>What the base price includes</h2>
          <p>
            Features listed without a price on Markate&rsquo;s pricing page include the leads pipeline, scheduling
            and dispatch with a drag and drop calendar, estimates with options and packages, recurring work orders
            and invoices, e-signatures, job checklists and photos, job costing, online invoicing and payments, card
            on file, tips, ACH payments, customer financing, a QuickBooks integration, expenses and mileage, time
            and location tracking, team chat, payroll reports, reporting, offline app use, Google Calendar and iCal
            sync, data migration and US-based support by chat, phone and email.
          </p>

          <h2>How the employee charge works</h2>
          <p>
            The pricing FAQ says you can add employees as you need, that each additional employee costs $5.00 a
            month, and that you are only charged for active employees. The paid features list also shows
            &ldquo;Employee Access to the App&rdquo; at $5 per employee a month, which appears to be the same
            charge. The page does not say how many users the Owner Operator price covers, so confirm whether the
            owner login counts as one of the paid employees.
          </p>
          <p>
            <strong>Worked example (arithmetic on published prices only):</strong> an owner plus four additional
            active employees on monthly billing is $49.95 + (4 × $5.00) = $69.95 a month. On yearly billing it is
            $45.95 + $20.00 = $65.95 a month. Add-ons for yearly members are billed yearly, according to the FAQ.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Markate paid add-ons</h2>
          <p className={SUB}>Listed as paid features on Markate&rsquo;s pricing page, not included in the base price.</p>
          <div className={TABLE_WRAP}>
            <table className="tnum w-full border-collapse text-left">
              <thead>
                <tr className="bg-slate-900">
                  {['Add-on', 'Price'].map((h) => (
                    <th key={h} className={TH}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {addons.map((r) => (
                  <tr key={r.name} className={ROW}>
                    <td className={TD1}>{r.name}</td>
                    <td className={TD}>{r.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[13px] text-slate-500 dark:text-slate-400">
            Online booking, a branded customer portal and a business phone number are all add-ons, so a typical
            setup can cost more than the base price. For Australia, Markate says subscription pricing does not
            include SMS charges. Our{' '}
            <Link href="/guides/ai-answering-service-for-contractors" className="text-orange-600 hover:text-orange-800 dark:text-orange-400">AI answering guide</Link>{' '}
            covers per-call AI receptionists like Kate.
          </p>
        </section>

        <div className="prose-body mt-12">
          <h2>Payment processing fees</h2>
          <p>
            Markate does not publish card processing rates. Its pricing page mentions &ldquo;competitive payment
            processing rates&rdquo; and an Instant Payout through Square &ldquo;for a small fee&rdquo;, without
            figures. Its online payments help article says Markate currently integrates with Square and PayPal,
            while its terms also name Stripe, Authorize.Net and Wisetack (customer financing). Its ACH help article,
            dated March 2024, says Square ACH was 1% with a $1 minimum per transaction, takes 3 to 5 business days,
            and that Markate itself does not charge processing fees. Check your processor&rsquo;s current rates.
            Markate&rsquo;s terms also make you responsible for any surcharge you add being legal.
          </p>

          <h2>Trial, contract and cancellation</h2>
          <p>
            Markate offers a 14-day trial with full access and no credit card. The pricing FAQ says there is no
            contract. The Terms and Conditions (Markate Holdings, Inc., updated March 2025) add the detail:
          </p>
          <ul>
            <li><strong>Automatic renewal</strong> (sections 5.2 and 6.4): monthly and yearly subscriptions renew automatically until cancelled, with a renewal notice by email 30 days before renewal.</li>
            <li><strong>Price changes</strong> (section 5.1): at least 30 days&rsquo; notice, effective from the next billing cycle.</li>
            <li><strong>Plan changes</strong> (section 6.6): upgrades or billing frequency changes must be requested at least 15 days before the next billing date.</li>
            <li><strong>No refunds</strong> (sections 4.2 and 7.3): payments are non-refundable, with no credits for partly used periods; access continues to the end of the paid period.</li>
            <li><strong>Cancellation</strong> (section 7.5): cancel under My Accounts at least 1 day before a billing date. The pricing FAQ instead says to email support@markate.com or let payment lapse.</li>
            <li><strong>Data</strong> (section 8.4): data is kept indefinitely after cancellation unless you email support to request deletion. The pricing FAQ says to download your data in CSV or PDF before cancelling.</li>
            <li><strong>Disputes</strong> (sections 29 and 30): mediation, then binding arbitration, under Arizona law.</li>
          </ul>
          <p>
            See our <Link href="/guides/field-service-software-contract-terms">contract terms guide</Link> for what to
            check before you sign up with any vendor.
          </p>

          <h2>Who Markate is priced for</h2>
          <p>
            Markate calls itself a platform for home service professionals. Its site lists cleaning, pressure
            washing, window and carpet cleaning, maid and janitorial, handyman, general contracting, electrical,
            painting, holiday lighting, snow plowing, landscaping, tree services and appliance repair. See our
            guides for <Link href="/by-industry/cleaning">cleaning</Link>,{' '}
            <Link href="/by-industry/handyman">handyman</Link> and{' '}
            <Link href="/by-industry/landscaping">landscaping</Link> businesses.
          </p>

          <h2>How Markate compares on price</h2>
          <p>
            Markate charges one base price plus a small per-employee fee, and puts many growth features behind
            add-ons. Other vendors bundle users and features into tiers instead. Compare{' '}
            <Link href="/pricing/jobber">Jobber pricing</Link>,{' '}
            <Link href="/pricing/kickserv">Kickserv pricing</Link>,{' '}
            <Link href="/pricing/quoteiq">QuoteIQ pricing</Link> and{' '}
            <Link href="/pricing/gorilladesk">GorillaDesk pricing</Link>, and see{' '}
            <Link href="/how-we-review">how we review</Link>.
          </p>

          <h2>What to confirm before you sign up</h2>
          <ul>
            <li>Whether the owner login is included in the base price or billed as an employee.</li>
            <li>Which add-ons you need (online booking, customer portal, phone number) and their total monthly cost.</li>
            <li>Your processor&rsquo;s current card and ACH rates, since Markate does not publish them.</li>
            <li>How to cancel so that it takes effect before your next billing date.</li>
          </ul>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line on Markate pricing">
            Markate&rsquo;s base price is $49.95 a month, or $45.95 billed yearly, plus $5.00 per active employee.
            Add up the add-ons you need before comparing it with tiered vendors, check your processor&rsquo;s fees,
            and note that plans renew automatically with no refunds.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/pricing/jobber" className="text-orange-600 hover:text-orange-800">Jobber pricing →</Link>
            <Link href="/pricing/kickserv" className="text-orange-600 hover:text-orange-800">Kickserv pricing →</Link>
            <Link href="/pricing/quoteiq" className="text-orange-600 hover:text-orange-800">QuoteIQ pricing →</Link>
            <Link href="/pricing" className="text-orange-600 hover:text-orange-800">All FSM software pricing →</Link>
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
