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
 * /compare/jobber-vs-markate: targets "jobber vs markate". No GSC data for this topic yet.
 *
 * Jobber facts come only from /pricing/jobber (Jobber pricing page and help center, checked
 * 2026-11-03) plus facts already on the live site: Terms of Service (last updated September 22,
 * 2026; cancel 30 days before renewal) read 2026-11-21 and the offline help article checked
 * 2026-11-19, both per /compare/jobber-vs-servicem8; the Jobber home page industries list checked
 * 2026-11-21 per /compare/jobber-vs-gorilladesk; "no business phone system documented" per
 * /compare/jobber-vs-servicem8. getjobber.com was not refetched. Jobber's governing law and
 * price-change notice are not recorded in our sources, so they are not stated.
 * Markate facts come only from /pricing/markate and the b26 Markate research notes (pricing page in
 * USD, home page, Terms and Conditions last updated March 2025, two Markate Academy help articles,
 * all checked 2026-11-29).
 * Conflicts, all stated on the page: Markate's pricing FAQ says "no contract" while its terms (5.2,
 * 6.4) renew subscriptions automatically; its FAQ says cancel by emailing support or letting payment
 * lapse while its terms (7.5) say cancel under My Accounts at least 1 day before a billing date; its
 * online payments article names Square and PayPal while its terms (14.10) also name Stripe,
 * Authorize.Net and Wisetack. Jobber's Receptionist article (30 conversations) vs its add-ons article
 * (100 a month); Jobber does not say whether extra seats bill on the same terms for annual and monthly
 * plans. Markate does not say whether the owner login is billed as an employee: cost examples assume
 * the base covers the owner and say what changes if it does not.
 * Not used: third-party price listings, Markate card rates (not published), Square or PayPal rates
 * (not fetched), Markate's Instant Payout fee (no figure), Jobber's ended introductory offer, ratings,
 * either vendor's claims about the other, Markate's termination-without-notice clause (section 16,
 * not on our pricing page). Cost examples are arithmetic on published prices. Nothing tested
 * hands-on.
 */

const PATH = '/compare/jobber-vs-markate'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Jobber vs Markate (2026): User Bands vs $5 per Employee'
const DESCRIPTION =
  'Jobber prices by user band from $29/month; Markate is $49.95 a month plus $5 per active employee. Compare team costs, add-ons, payment fees and terms.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/jobber-vs-markate',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'Jobber vs Markate', href: PATH },
]

const rows: { feature: string; jobber: string; markate: string }[] = [
  { feature: 'What sets the price', jobber: 'Plan (Core, Connect, Grow, Plus), team band (1, 5, 10 or 15 users) and billing option', markate: 'One base price per account plus $5 per active employee a month; Owner Operator and Team share one feature set' },
  { feature: 'Entry price', jobber: 'Core $29 a month billed annually, $39 on a 1-year commitment billed monthly, $49 with no commitment; one user plus at most one extra seat', markate: 'Owner Operator $49.95 a month, or $45.95 a month billed yearly as one payment of $551.40; user count not stated' },
  { feature: 'Adding people', jobber: 'Connect, Grow and Plus sold in 5, 10 and 15 user bands; extra seats $29 a month; 16 or more users: contact sales', markate: '$5 per active employee a month; inactive employees not charged; no employee limit stated' },
  { feature: 'Yearly billing', jobber: 'Annual prepaid, paid upfront; pricing page says “save up to 25%” against monthly', markate: 'Yearly billing “saves 8%”; add-ons for yearly members billed yearly' },
  { feature: 'In the base price', jobber: 'Core: client hub, online booking and request forms, scheduling, quotes, invoices, online payments, website; QuickBooks Online from Connect, job costing from Grow', markate: 'Scheduling and dispatch, estimates with options, job costing, QuickBooks integration, time and location tracking, team chat, offline app use, data migration' },
  { feature: 'Paid add-ons', jobber: 'Marketing Suite $99, Sales Pipeline $49, AI Receptionist $29 a month; all three included on Plus', markate: 'Most $10 a month each, including online booking, branded customer portal, phone number, review requests and Zapier; API $50 a month' },
  { feature: 'AI call answering', jobber: 'AI Receptionist $29 a month: 30 conversations then $0.79 each (Receptionist article) or 100 a month (add-ons article); unlimited on Plus', markate: 'Kate-AI Receptionist $1 per call, no setup' },
  { feature: 'Accounting', jobber: 'QuickBooks Online and Xero from Connect ($99 for one user, billed annually); no QuickBooks Desktop listed', markate: 'QuickBooks integration in the base price; the page does not say Online or Desktop' },
  { feature: 'Card fees', jobber: '2.9% + 30¢ online; 2.7% + 30¢ Tap to Pay; instant payout +1%', markate: 'Not published; payments run through processors such as Square and PayPal at their rates' },
  { feature: 'ACH payments', jobber: '1% (US only)', markate: 'Via Square: 1% with a $1 minimum as of March 2024 (help article); Markate says it charges no processing fees' },
  { feature: 'Free trial', jobber: '14 days on Grow, no credit card; add-ons not available during the trial', markate: '14 days, full access to all features, no credit card' },
  { feature: 'Contract and cancellation', jobber: 'No-commitment option cancels any time; 1-year commitment bills to term end; renews unless set to non-renew (terms: cancel 30 days before renewal)', markate: 'FAQ: no contract, cancel by email or let payment lapse. Terms: auto-renews, cancel under My Accounts at least 1 day before a billing date' },
  { feature: 'Refunds, price changes and law', jobber: 'Annual prepaid non-refundable; price-change notice and governing law not recorded in our sources', markate: 'No refunds or credits for partly used periods; 30 days’ notice of new prices; mediation, then binding arbitration, Arizona law' },
  { feature: 'Offline and trade focus', jobber: 'Offline: day’s schedule, timers, notes, checklists and visit completion, no invoicing. Generalist; lists landscaping and lawn care', markate: 'Offline app use listed, no detail given. Home service trades: cleaning, pressure washing, handyman, painting, landscaping, tree services and more' },
]

const faqs = [
  {
    question: 'Is Markate cheaper than Jobber?',
    answer:
      'On subscription price, usually yes once you have a second person. Five people cost $69.95 a month on Markate’s monthly billing (base plus four employees at $5), against $149 for Jobber’s Connect 5-user band billed annually or $199 with no commitment. A solo operator who only needs Jobber Core pays $29 a month billed annually, less than Markate’s $45.95 yearly rate. Add Markate add-ons and card fees before you decide. These are arithmetic on published prices, not quotes.',
  },
  {
    question: 'How does Markate’s $5 per employee compare with Jobber’s user bands?',
    answer:
      'Markate adds $5 a month for each active employee on top of one base price and does not charge for inactive employees. Jobber sells Connect, Grow and Plus in 5, 10 and 15 user bands, with extra seats at $29 a month and contact sales above 15 users; Core allows one extra seat. Markate does not say whether the owner login counts as a paid employee, so confirm that before you sign up.',
  },
  {
    question: 'What do the add-ons cost?',
    answer:
      'Markate lists most add-ons at $10 a month each, including online booking, a branded customer portal, a business phone number, automated review requests and Zapier, with API access at $50 a month and its Kate-AI Receptionist at $1 per call. Jobber’s add-ons are Marketing Suite at $99, Sales Pipeline at $49 and AI Receptionist at $29 a month, all included on Plus; online booking and the client hub are on every Jobber plan.',
  },
  {
    question: 'Which charges less to take card payments?',
    answer:
      'Only Jobber publishes card rates: 2.9% + 30¢ for cards paid online, 2.7% + 30¢ with Tap to Pay, 1% for US bank (ACH) payments and an extra 1% for instant payouts. Markate does not publish card rates; payments run through processors such as Square and PayPal at their own rates, and its March 2024 help article put Square ACH at 1% with a $1 minimum. Check your processor’s current fees.',
  },
  {
    question: 'Can I cancel Jobber or Markate at any time?',
    answer:
      'Jobber’s no-commitment monthly option can be cancelled at any time; a 1-year commitment keeps billing to the end of the term, annual prepaid is non-refundable, and its terms ask you to cancel 30 days before renewal. Markate’s pricing FAQ says there is no contract and you can email support or let payment lapse, but its terms say plans renew automatically, you must cancel under My Accounts at least 1 day before a billing date, and there are no refunds for partly used periods.',
  },
  {
    question: 'Which works with QuickBooks?',
    answer:
      'Both list QuickBooks. Markate includes a QuickBooks integration in its base price but its pricing page does not say whether that means QuickBooks Online or Desktop. Jobber syncs with QuickBooks Online and Xero from Connect, $99 a month billed annually for one user, and does not list QuickBooks Desktop.',
  },
]

const sources = [
  { name: 'Jobber pricing (plans, team-size bands, billing options, trial, add-ons, payment fees, FAQ)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-03' },
  { name: 'Jobber Terms of Service (last updated September 22, 2026)', url: 'https://www.getjobber.com/terms-of-service/', checked: '2026-11-21' },
  { name: 'Jobber home (industries list includes landscaping and lawn care)', url: 'https://www.getjobber.com/', checked: '2026-11-21' },
  { name: 'Jobber help: Manage Team (extra seats, Core one-seat limit)', url: 'https://help.getjobber.com/en/articles/manage-teamhow-to-add-manage-and-deactivate-team-members/', checked: '2026-11-03' },
  { name: 'Jobber help: AI Receptionist', url: 'https://help.getjobber.com/en/articles/receptionistpowered-by-jobber-ai/', checked: '2026-11-03' },
  { name: 'Jobber help: add-on features', url: 'https://help.getjobber.com/en/articles/add-on-features-to-your-jobber-plan-subscription/', checked: '2026-11-03' },
  { name: 'Jobber help: Jobber Payments payout window', url: 'https://help.getjobber.com/en/articles/jobber-payments-payout-window/', checked: '2026-11-03' },
  { name: 'Jobber help: bank payments (ACH)', url: 'https://help.getjobber.com/hc/en-us/articles/1500004781762-Bank-Payments-ACH', checked: '2026-11-03' },
  { name: 'Jobber help: Tap to Pay', url: 'https://help.getjobber.com/hc/en-us/articles/34647042014615-Tap-to-Pay', checked: '2026-11-03' },
  { name: 'Jobber help: use the Jobber app offline', url: 'https://help.getjobber.com/en/articles/use-the-jobber-app-offline/', checked: '2026-11-19' },
  { name: 'Markate pricing (plans, per-employee fee, yearly billing, add-ons, FAQ)', url: 'https://www.markate.com/pricing', checked: '2026-11-29' },
  { name: 'Markate home (trades served, 14-day trial)', url: 'https://www.markate.com/', checked: '2026-11-29' },
  { name: 'Markate Terms and Conditions (updated March 2025)', url: 'https://www.markate.com/terms-and-conditions', checked: '2026-11-29' },
  { name: 'Markate Academy: how to set up online payments', url: 'https://markate.freshdesk.com/support/solutions/articles/14000146546-how-to-set-up-online-payments', checked: '2026-11-29' },
  { name: 'Markate Academy: how to accept ACH payments via Square', url: 'https://markate.freshdesk.com/support/solutions/articles/14000149804-how-to-accept-ach-payments-via-square-', checked: '2026-11-29' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function JobberVsMarkatePage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/jobber-vs-markate"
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
            Jobber vs Markate: <span className="text-orange-400">user bands or a base price plus $5 per employee</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            What each charges as your team grows, what the add-ons cost, what payments cost and what the
            terms say, from each vendor’s own pages, checked November 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="November 2026">
          <p>
            <strong>Jobber</strong> prices each plan by team band (1, 5, 10 or 15 users) and billing option,
            from $29 a month billed annually for one user on Core, with QuickBooks Online on Connect and job
            costing on Grow. <strong>Markate</strong> has one feature set at $49.95 a month, or $45.95 billed
            yearly, plus $5 per active employee a month, and sells online booking, a customer portal, a phone
            number and most marketing tools as add-ons, mostly $10 a month each. On subscription price alone,
            Markate costs less from two people up and the gap grows with headcount; Jobber Core costs less for
            a solo operator who needs nothing beyond it. Jobber publishes its card fees (2.9% + 30¢ online) and
            ACH at 1%; Markate does not publish card rates. Both renew automatically, and neither refunds a
            prepaid period.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Jobber vs Markate at a glance</h2>
          <p className={SUB}>
            Documented capabilities and published prices only, not a hands-on test or a score. Both vendors
            price in US dollars. Sources and check dates are at the end of this page.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">Jobber</th>
                  <th scope="col" className="p-3.5">Markate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.jobber}</td>
                    <td className="p-3.5">{r.markate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="pricing">Two billing models: bands and tiers vs one base plus employees</h2>
          <p>
            Jobber charges for features and headcount together. Billed annually, Core is $29 for one user
            (one extra seat at most), Connect $99 and Grow $149 for one user, and Plus $399 from five users.
            Connect, Grow and Plus are sold in 5, 10 and 15 user bands: at 5 users Connect is $149 and Grow
            $229, at 10 users $229 and $299, and at 15 users $299 and $399. Extra seats are listed at $29 a
            month, and teams of 16 or more contact sales. No-commitment monthly billing costs more, for
            example $49 for Core and $199 for the Connect 5-user band. Jobber does not say whether extra
            seats bill on the same terms for annual and monthly plans. Every band is in our{' '}
            <Link href="/pricing/jobber" className={A}>Jobber pricing</Link> guide.
          </p>
          <p>
            Markate charges for headcount only. Its Owner Operator plan is $49.95 a month on monthly billing,
            or $45.95 a month billed yearly as one payment of $551.40, and the Team plan is the same base
            plus $5.00 a month per active employee. Both plans list one feature set, and you are not charged
            for employees set to inactive. The page does not state how many users Owner Operator covers or
            whether the owner login is billed as an employee. See{' '}
            <Link href="/pricing/markate" className={A}>Markate pricing</Link>.
          </p>

          <h2 id="cost-examples">What each costs by team size</h2>
          <p>
            Pure arithmetic on published prices, not quotes. Markate figures assume the base price covers the
            owner and every other person is a $5 active employee; if Markate bills the owner as an employee
            too, add $5. Jobber figures are the annual-prepaid rate, then the no-commitment rate. Add-ons and
            payment fees are extra on both.
          </p>
          <ul>
            <li><strong>Solo:</strong> Markate $49.95 monthly or $45.95 billed yearly. Jobber Core $29 or $49; Connect (QuickBooks Online) $99 or $139; Grow (job costing) $149 or $199.</li>
            <li><strong>Owner plus one helper:</strong> Markate $54.95 or $50.95. Jobber Core plus one extra seat at $58 on annual prepaid; Core allows no more.</li>
            <li><strong>Five people:</strong> Markate $69.95 or $65.95. Jobber Connect 5-user band $149 or $199; Grow $229 or $299.</li>
            <li><strong>Ten people:</strong> Markate $94.95 or $90.95. Jobber Connect 10-user band $229 or $299; Grow $299 or $399.</li>
            <li><strong>Fifteen people:</strong> Markate $119.95 or $115.95. Jobber Connect 15-user band $299 or $399; Grow $399 or $499.</li>
            <li><strong>Twenty people:</strong> Markate $144.95 or $140.95. Jobber contact sales above 15 users.</li>
          </ul>
          <p>
            Two caveats keep this honest. First, the features differ by tier on Jobber and not on Markate:
            Markate’s base already lists job costing and a QuickBooks integration, which Jobber starts on Grow
            and Connect. Second, Markate sells several things as add-ons that Jobber includes from Core, such
            as online booking and a customer portal. A five-person Markate account with online booking and the
            branded customer portal is $69.95 + $10 + $10 = $89.95 a month on monthly billing, still below
            Jobber’s Connect 5-user band. Price the exact features you need on both.
          </p>

          <h2 id="add-ons">Add-ons: where the base prices stop</h2>
          <p>
            Markate lists over 20 paid features. At $10 a month each: online booking, a fully branded customer
            portal, an automated lead capture form, sales proposal templates, CompanyCam and Zapier
            integrations, a business phone number (or bringing your own, or call forwarding), automated review
            requests, NiceJob and Responsibid integrations, and deals and promotions. API and developer access
            is $50 a month. Messaging is metered: SMS drip campaigns at 10¢ per SMS, SMS blasts at $10 setup
            plus 5¢ per segment, email blasts at $10 per 2,000 emails, ringless voicemail at $10 setup plus 20¢
            each, and postcards at $1.10 each. The Kate-AI Receptionist is $1 per call with no setup. For
            yearly members, add-ons are billed yearly.
          </p>
          <p>
            Jobber has three add-ons below Plus: Marketing Suite at $99 a month (campaigns, reviews, referrals
            and more), Sales Pipeline at $49 and AI Receptionist at $29. Plus includes all three. Online
            booking, the client hub and a website are on every plan, Zapier arrives on Connect and API access
            on Plus. Jobber’s Receptionist help article says the $29 add-on covers 30 conversations per billing
            cycle, then $0.79 each, while its add-ons article says 100 a month. Jobber documents no business
            phone system. Our{' '}
            <Link href="/guides/ai-answering-service-for-contractors" className={A}>AI answering guide</Link>{' '}
            compares per-call and flat-fee receptionists.
          </p>

          <h2 id="payments">Payment fees</h2>
          <p>
            Jobber publishes 2.9% + 30¢ for cards paid online, 2.7% + 30¢ for Tap to Pay in the app (US and
            Canada), 1% for US bank (ACH) payments and an extra 1% for instant payouts. After the first payout,
            card payments follow a 2-business-day schedule. On a $1,000 invoice that is $29.30 online, $27.30
            tapped and $10 by ACH.
          </p>
          <p>
            Markate does not publish card rates. Its online payments help article says it integrates with
            Square and PayPal, while its terms also name Stripe, Authorize.Net and Wisetack (customer
            financing), so the processor’s own rates apply. Its ACH help article, dated March 2024, says Square
            ACH was 1% with a $1 minimum per transaction, took 3 to 5 business days, and that Markate itself
            charges no processing fees. An Instant Payout through Square is offered “for a small fee” with no
            figure. Check your processor’s current rates before comparing totals.
          </p>

          <h2 id="terms">Trials, contracts and cancellation</h2>
          <p>
            Both offer a 14-day trial with no credit card. Jobber’s runs on Grow, without add-ons; Markate’s
            gives full access to all features. Both say your data is kept if the trial ends before you add
            billing details.
          </p>
          <p>
            Jobber sells each plan three ways: annual prepaid (paid upfront and non-refundable), a one-year
            commitment billed monthly that bills until the term ends, or no commitment at a higher rate that
            you can cancel at any time. All renew automatically unless set to non-renew, and its Terms of
            Service (last updated September 22, 2026) ask you to cancel 30 days before renewal. We did not
            record Jobber’s governing law or price-change notice; read those clauses if they matter to you.
          </p>
          <p>
            Markate’s pricing FAQ says there is no contract and that you can pay month to month or yearly. Its
            Terms and Conditions (Markate Holdings, Inc., updated March 2025) say monthly and yearly plans
            renew automatically, with a renewal email 30 days before; new prices take at least 30 days’ notice
            and apply from the next billing cycle; plan or billing changes must be requested 15 days before
            the next billing date; and payments are non-refundable, with no credits for partly used periods.
            On cancelling, the FAQ says to email support@markate.com or let payment lapse, while the terms say
            to cancel under My Accounts at least 1 day before a billing date or be billed for that cycle. Use
            the account route before the billing date, and download your data as CSV or PDF first. Disputes go
            to mediation, then binding arbitration, under Arizona law. Our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            explains each clause.
          </p>

          <h2 id="features">Accounting, offline use and trade fit</h2>
          <p>
            Jobber syncs with QuickBooks Online and Xero from Connect and lists no QuickBooks Desktop sync.
            Markate lists a QuickBooks integration in its base price but does not say which edition, so ask
            before you rely on it. See{' '}
            <Link href="/quickbooks" className={A}>FSM software that works with QuickBooks</Link>. Jobber adds
            routing and GPS tracking on Connect; Markate’s pricing page lists scheduling, dispatch and time and
            location tracking but not route optimization.
          </p>
          <p>
            Offline, Jobber keeps the day’s schedule, timers, notes with photos, checklists and visit
            completion working, but not invoicing. Markate lists offline app use without saying what works.
            Jobber is a generalist that lists landscaping and lawn care among its industries. Markate calls
            itself a platform for home service professionals and lists cleaning, pressure washing, window and
            carpet cleaning, maid and janitorial, handyman, general contracting, electrical, painting, holiday
            lighting, snow plowing, landscaping, tree services and appliance repair. See our{' '}
            <Link href="/by-industry/cleaning" className={A}>cleaning software</Link> and{' '}
            <Link href="/by-industry/handyman" className={A}>handyman software</Link> guides.
          </p>

          <h2 id="which-to-choose">Which should you choose?</h2>
          <ul>
            <li><strong>Growing crew on a tight budget:</strong> Markate, at $5 a month per extra active employee.</li>
            <li><strong>Solo operator who only needs quotes, scheduling, invoices and online booking:</strong> Jobber Core at $29 billed annually.</li>
            <li><strong>More than 15 people who want a published price:</strong> Markate; Jobber is contact sales above 15.</li>
            <li><strong>Published card fees and ACH at a known rate:</strong> Jobber.</li>
            <li><strong>Many marketing tools a la carte:</strong> Markate’s $10 add-ons and metered messaging; Jobber bundles them in Marketing Suite at $99 or Plus.</li>
            <li><strong>Seasonal staff:</strong> Markate does not charge for inactive employees.</li>
          </ul>
          <p>
            Looking wider? See <Link href="/compare/jobber-alternatives" className={A}>Jobber alternatives</Link>,{' '}
            <Link href="/compare/jobber-vs-quoteiq" className={A}>Jobber vs QuoteIQ</Link> and{' '}
            <Link href="/compare/service-autopilot-alternatives" className={A}>Service Autopilot alternatives</Link>.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: Jobber vs Markate">
            The deciding numbers are headcount and add-ons. Markate charges one base price plus $5 per active
            employee for a single feature set, so it stays cheap as a crew grows, but online booking, a
            customer portal and phone tools cost extra and its card rates are not published. Jobber charges by
            plan and user band, includes more on its entry plan, publishes its payment fees and stops its
            public bands at 15 users. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains why we show only prices
            vendors publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/pricing/jobber" className="text-orange-600 hover:text-orange-800">Jobber pricing →</Link>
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
