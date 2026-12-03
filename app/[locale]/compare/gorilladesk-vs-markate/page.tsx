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
 * /compare/gorilladesk-vs-markate: targets "gorilladesk vs markate". No GSC data for this topic yet.
 *
 * GorillaDesk facts reuse /pricing/gorilladesk and the b25/b27 compare notes: pricing page, help center
 * (plans and pricing, Pro and Growth features, VoIP, Stripe FAQs, Stripe vs Square), freeze/cancel page,
 * Terms (effective March 5, 2020) and home page, all checked 2026-11-25; Material Usage add-on
 * 2026-11-23 (via content/industries/mosquito-control.ts); trial accounts and Review Engine help
 * 2026-11-30 (b33 notes); online booking help 2026-12-01 (b34 notes, /guides/online-booking-software-
 * for-contractors). Markate facts reuse /pricing/markate and b26/research_markate.md: pricing page,
 * home page, Terms (March 2025) and two Markate Academy payment articles, all checked 2026-11-29; Ask
 * for Review FAQ 2026-11-30 (b33 notes); online booking FAQs 2026-12-01 (b34 notes). No new fetches.
 *
 * Conflicts, all stated on the page: GorillaDesk's pricing page prices Basic route 4 and up at $30 while
 * its help center says $50 per added schedule (pricing page used, $50 case shown); its plans article
 * lists VoIP Basic at $65 "per user" while the VoIP article says $65 with one number. Markate's pricing
 * FAQ says "no contract" while its terms renew plans automatically; the FAQ says cancel by email or let
 * payment lapse while the terms say cancel under My Accounts at least 1 day before a billing date; its
 * payments help names Square and PayPal while its terms also name Stripe, Authorize.Net and Wisetack.
 * Currency: Markate's page names USD; GorillaDesk's prints no currency code (our older pricing page
 * says US dollars; not repeated here). GorillaDesk lists "device tracking" on Pro, while the newer GPS
 * guide (2026-12-01) found no GPS documentation for GorillaDesk; only the listed name is used. How
 * Markate counts an "active employee" (owner included or not) is not documented, so team totals assume
 * every team member is a billed active employee. Deliberately not used: any GorillaDesk price for five
 * or more routes (ask GorillaDesk), GorillaDesk yearly totals beyond one route, Markate card rates and
 * Instant Payout fee (not published), Markate's termination-without-notice clause, offline use for
 * GorillaDesk (not documented), third-party prices, ratings and either vendor's claims about the
 * other. Cost examples are arithmetic on published prices. Nothing tested hands-on.
 */

const PATH = '/compare/gorilladesk-vs-markate'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'GorillaDesk vs Markate (2026): Per-Route vs Per-Employee Pricing'
const DESCRIPTION =
  'GorillaDesk charges per route from $49 with free office users; Markate is $49.95 a month plus $5 per active employee. Compare costs, booking, fees and terms.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/gorilladesk-vs-markate',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'GorillaDesk vs Markate', href: PATH },
]

const rows: { feature: string; gd: string; mk: string }[] = [
  { feature: 'Who it says it is for', gd: 'Pest control companies with 1 to 20+ technicians, not 50+ technician commercial-only operations; templates for lawn care, landscaping, mosquito, termite, cleaning and pool', mk: 'Home service professionals: cleaning trades, pressure washing, handyman, electrical, painting, landscaping, tree, snow and more; pest control and pool are not in its trade list; no team size stated' },
  { feature: 'What you pay for', gd: 'Routes: one technician’s schedule; admin, manager, sales and crew users are free, and a crew riding together can share a route', mk: 'One base price per account plus $5.00 a month per active employee; inactive employees are not charged' },
  { feature: 'Entry price', gd: 'First route: Basic $49, Pro $99, Growth $149 a month (USD)', mk: '$49.95 a month, or $45.95 a month billed yearly as $551.40 (USD); the page does not say how many users the base covers' },
  { feature: 'Adding people', gd: 'Extra routes: Basic $50 for routes 2 to 3 and $30 from route 4; Pro $50 each; Growth $100 for route 2, $50 for routes 3 to 4; five or more routes on Growth: ask GorillaDesk', mk: '$5.00 a month for each additional active employee, on monthly or yearly billing' },
  { feature: 'Online booking', gd: 'On Pro: customers pick a service, day and time slot and can be asked to pay by card; bookings stay Pending until confirmed', mk: '$10 a month add-on: time slots, inquiries, optional deposit; confirmed once the deposit is paid; Reserve with Google once business details match' },
  { feature: 'Customer portal and reviews', gd: 'Customer Portal and Review Engine on Pro, no separate price', mk: 'Fully Branded Customer Portal $10 a month; Automated Ask for Review $10 a month; NiceJob integration $10 a month' },
  { feature: 'Routing and scheduling', gd: 'Route optimization on Pro; Drive Time route optimization, Best Available Time and Job Magnet on Growth', mk: 'Drag and drop scheduling and dispatch, recurring work orders and invoices; route optimization not listed on its pricing page' },
  { feature: 'Accounting and integrations', gd: 'QuickBooks Online and Zapier on Pro; Stripe or Square subscription billing on Pro; open API access on Pro', mk: 'A QuickBooks integration in the base price (edition not stated); Zapier $10 a month; API and developer access $50 a month' },
  { feature: 'Field records', gd: 'Material tracking on Basic; paid Material Usage add-on (price not stated) records EPA numbers, quantity, method, target pests and area; time clocking and device tracking listed on Pro; offline use not documented', mk: 'Job checklists and photos, e-signature, job costing, time and location tracking and offline app use in the base price; chemical tracking not documented' },
  { feature: 'Texting, phones and AI answering', gd: 'Texting: $5 a month number plus credits from $50 for 1,000; VoIP $65, $95 or $275 a month; AI agent 10¢ a call plus 13¢ a minute (local)', mk: 'Business phone number, your own number or call forwarding $10 a month each; Kate-AI Receptionist $1 a call; SMS drip 10¢ a text' },
  { feature: 'Card and bank payments', gd: 'Through Stripe (2.9% + 30¢; 2.7% + 5¢ with the card reader) or Square (2.9% + 30¢ online; 2.6% + 15¢ in person); ACH not documented', mk: 'Card rates not published; Square and PayPal (help center), terms also name Stripe, Authorize.Net and Wisetack; Square ACH 1%, $1 minimum (March 2024); financing in the base price' },
  { feature: 'Trial and setup', gd: '14 days, no card, data carries over to the paid plan; no setup fees; free data migration; free training noted for Basic', mk: '14 days of full access, no card, data not deleted if the trial lapses; no setup fee listed; data migration included' },
  { feature: 'Contract and cancellation', gd: 'No contracts or annual lock-in; monthly plans cancel any time without penalty; no renewal or price-change rule in its Terms', mk: 'FAQ: no contract. Terms: plans renew automatically, 30 days’ notice of price changes, cancel under My Accounts 1 day before billing' },
  { feature: 'Refunds, data and law', gd: 'Payments and SMS add-ons not refunded; data may be deleted any time after 30 days from termination; Florida law', mk: 'No refunds or credits for part periods; data kept indefinitely unless you ask for deletion; mediation then arbitration, Arizona law' },
]

const faqs = [
  {
    question: 'Is GorillaDesk or Markate cheaper?',
    answer:
      'It depends on how your crews run. Assuming every team member is a billed active employee on monthly billing, a solo owner pays $54.95 on Markate against $49 on GorillaDesk Basic, and three people sharing one route pay $64.95 against $49. With two technicians on separate routes plus one office person, Markate is $64.95 while GorillaDesk is $99 on Basic or $149 on Pro. Once you add online booking, a customer portal and review requests (all $10 add-ons on Markate, included on GorillaDesk Pro), Markate reaches $94.95 for the same three people. GorillaDesk Pro also includes route optimization, which Markate does not list.',
  },
  {
    question: 'Does GorillaDesk charge per user like Markate?',
    answer:
      'No. GorillaDesk prices per route, meaning one technician’s schedule, and admin, manager, sales and crew users are free; a crew that rides together can share one route. Markate charges a base price plus $5.00 a month for each active employee, so office staff count too if they are active employees.',
  },
  {
    question: 'Which includes online booking?',
    answer:
      'GorillaDesk includes online booking on Pro ($99 a month for the first route); every booking starts as Pending until a user confirms it. Markate sells Online Booking as a $10 a month add-on with optional deposits, a booking link, a Facebook Book Now button and Reserve with Google once your business details match.',
  },
  {
    question: 'Do GorillaDesk or Markate have a contract?',
    answer:
      'GorillaDesk’s pricing page says no setup fees, no contracts and no annual lock-in, and monthly plans can be cancelled at any time without penalty. Markate’s FAQ also says there is no contract, but its terms renew monthly and yearly plans automatically until you cancel under My Accounts at least 1 day before a billing date. Neither refunds payments already made.',
  },
  {
    question: 'What do card payments cost on each?',
    answer:
      'GorillaDesk connects to Stripe (2.9% + 30¢ online, 2.7% + 5¢ with the Stripe card reader) or Square (2.9% + 30¢ online, 2.6% + 15¢ in person), per help articles from 2025. Markate does not publish card rates; it uses processors such as Square and PayPal and says it charges no processing fees of its own. Its March 2024 article put Square ACH at 1% with a $1 minimum.',
  },
  {
    question: 'Which suits pest control, lawn or pool businesses?',
    answer:
      'GorillaDesk calls itself pest control software and lists templates for lawn care, landscaping, mosquito, termite, cleaning and pool. It documents material tracking on Basic and a Material Usage add-on that records EPA numbers and target pests. Markate’s trade list covers cleaning, landscaping and other home services but does not name pest control or pool service, and it documents no chemical tracking.',
  },
]

const sources = [
  { name: 'GorillaDesk pricing (US plans, routes, free users, add-ons, Zapier and open API on Pro, trial, FAQ)', url: 'https://gorilladesk.com/pricing/', checked: '2026-12-03' },
  { name: 'GorillaDesk help: plans and pricing', url: 'https://intercom.help/gorilladesk/en/articles/431660-plans-pricing', checked: '2026-11-25' },
  { name: 'GorillaDesk help: Pro plan features and benefits', url: 'https://intercom.help/gorilladesk/en/collections/1383598-pro-plan-features-benefits-v3', checked: '2026-11-25' },
  { name: 'GorillaDesk help: features available on the Growth plan', url: 'https://intercom.help/gorilladesk/en/articles/8569025-features-available-on-the-growth-plan', checked: '2026-11-25' },
  { name: 'GorillaDesk help: online booking (Pro plan, Pending until confirmed)', url: 'https://intercom.help/gorilladesk/en/articles/8396295-online-booking', checked: '2026-12-01' },
  { name: 'GorillaDesk help: Review Engine (Pro plan)', url: 'https://intercom.help/gorilladesk/en/articles/8923191-review-engine', checked: '2026-11-30' },
  { name: 'GorillaDesk help: trial accounts explained', url: 'https://intercom.help/gorilladesk/en/articles/431621-trial-accounts-explained', checked: '2026-11-30' },
  { name: 'GorillaDesk help: VoIP plans explained', url: 'https://intercom.help/gorilladesk/en/articles/10304062-voip-plans-explained', checked: '2026-11-25' },
  { name: 'GorillaDesk help: Stripe FAQs', url: 'https://intercom.help/gorilladesk/en/articles/431652-stripe-faqs', checked: '2026-11-25' },
  { name: 'GorillaDesk help: Stripe vs Square', url: 'https://intercom.help/gorilladesk/en/articles/5342695-stripe-vs-square', checked: '2026-11-25' },
  { name: 'GorillaDesk Academy: Material Usage add-on', url: 'https://gorilladesk.com/academy/gorilladesk-training/add-ons/material-usage/', checked: '2026-11-23' },
  { name: 'GorillaDesk: freeze or cancel your account', url: 'https://gorilladesk.com/not-using', checked: '2026-11-25' },
  { name: 'GorillaDesk Terms (effective March 5, 2020)', url: 'https://gorilladesk.com/terms/', checked: '2026-11-25' },
  { name: 'GorillaDesk home (trades served, team size)', url: 'https://gorilladesk.com/', checked: '2026-11-25' },
  { name: 'Markate pricing (plans, per-employee fee, included features, add-ons, FAQ)', url: 'https://www.markate.com/pricing', checked: '2026-11-29' },
  { name: 'Markate home (trades served, 14-day trial)', url: 'https://www.markate.com/', checked: '2026-11-29' },
  { name: 'Markate Terms and Conditions (updated March 2025)', url: 'https://www.markate.com/terms-and-conditions', checked: '2026-11-29' },
  { name: 'Markate Academy: online booking FAQs', url: 'https://markate.freshdesk.com/support/solutions/articles/14000159361-online-booking-faqs', checked: '2026-12-01' },
  { name: 'Markate Academy: Ask for Review FAQ', url: 'https://markate.freshdesk.com/support/solutions/articles/14000157745-ask-for-review-faq', checked: '2026-11-30' },
  { name: 'Markate Academy: how to set up online payments', url: 'https://markate.freshdesk.com/support/solutions/articles/14000146546-how-to-set-up-online-payments', checked: '2026-11-29' },
  { name: 'Markate Academy: how to accept ACH payments via Square', url: 'https://markate.freshdesk.com/support/solutions/articles/14000149804-how-to-accept-ach-payments-via-square-', checked: '2026-11-29' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function GorillaDeskVsMarkatePage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/gorilladesk-vs-markate"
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
            GorillaDesk vs Markate: <span className="text-orange-400">pay per route or per employee</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Billing basis, team costs, online booking, add-ons, payment fees and contract terms, from each
            vendor’s own pages, checked November and December 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            <strong>GorillaDesk</strong> charges per route, meaning one technician’s schedule, with office and
            crew users free: $49 a month for the first route on Basic, $99 on Pro and $149 on Growth.{' '}
            <strong>Markate</strong> charges $49.95 a month ($45.95 billed yearly) plus $5.00 for each active
            employee, and sells online booking, a customer portal and review requests as $10 a month add-ons
            that GorillaDesk includes on Pro. Markate’s base is usually cheaper once each technician runs a
            separate route, and GorillaDesk is cheaper when a crew shares one. GorillaDesk also documents
            pest-focused material records, and Pro adds route optimization. GorillaDesk has no contract, while
            Markate’s terms renew plans automatically. Count your routes and your active employees before you
            choose.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>GorillaDesk vs Markate at a glance</h2>
          <p className={SUB}>
            Documented capabilities and published prices only, not a hands-on test or a score. Markate prices
            are in US dollars, and GorillaDesk’s pricing page also lists USD. Sources and check dates are
            at the end of this page.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">GorillaDesk</th>
                  <th scope="col" className="p-3.5">Markate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.gd}</td>
                    <td className="p-3.5">{r.mk}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="pricing">Pricing: routes vs active employees</h2>
          <p>
            GorillaDesk’s pricing page says it is priced per route (schedule), not per user. A route is one
            technician running their own schedule, and a crew that rides together can share one. Only users
            assigned to a schedule need a paid seat; admin, manager, sales and crew users are free on every
            plan. The first route is $49 on Basic, $99 on Pro and $149 on Growth. Extra routes cost $50 each
            for routes 2 and 3 on Basic and $30 from route 4, $50 each on Pro, and on Growth $100 for route 2
            and $50 each for routes 3 and 4. For five or more routes on Growth, ask GorillaDesk. Its help
            center says $50 per added schedule on Basic, so confirm the route 4 price. See{' '}
            <Link href="/pricing/gorilladesk" className={A}>GorillaDesk pricing</Link>.
          </p>
          <p>
            Markate has one base price for the account: $49.95 a month on monthly billing, or $45.95 a month
            billed yearly as one payment of $551.40. Its Team plan adds $5.00 a month for each active employee,
            and inactive employees are not charged. The page does not say how many users the base covers, so
            ask whether the owner login is billed as an employee. Many growth features are $10 a month add-ons.
            See <Link href="/pricing/markate" className={A}>Markate pricing</Link>.
          </p>

          <h2 id="cost-examples">What each costs for a small crew</h2>
          <p>
            Arithmetic on published prices, before texts, phones and card fees. GorillaDesk is shown at
            monthly prices for one to four routes; Markate assumes every team member, owner included, is a
            billed active employee (take $5 off if the base turns out to cover the owner).
          </p>
          <ul>
            <li><strong>Solo owner on one route:</strong> GorillaDesk Basic $49 or Pro $99; Markate $49.95 + $5 = $54.95 a month ($50.95 at the yearly rate).</li>
            <li><strong>Three people riding together on one route:</strong> GorillaDesk Basic $49 or Pro $99, since crew users are free; Markate $49.95 + 3 × $5 = $64.95 a month.</li>
            <li><strong>Two technicians on their own routes plus one office person:</strong> GorillaDesk Basic $49 + $50 = $99, Pro $149, Growth $249; Markate $49.95 + 3 × $5 = $64.95 a month ($60.95 at the yearly rate).</li>
            <li><strong>Three technicians plus one office person:</strong> GorillaDesk Basic $149, Pro $199, Growth $299; Markate $49.95 + 4 × $5 = $69.95 a month ($65.95 at the yearly rate).</li>
            <li><strong>Four technicians plus two office staff:</strong> GorillaDesk Basic $49 + 2 × $50 + $30 = $179 (or $199 at the help center’s $50 rate), Pro $249, Growth $349; Markate $49.95 + 6 × $5 = $79.95 a month ($75.95 at the yearly rate).</li>
          </ul>
          <p>
            Those totals are not like for like. GorillaDesk Pro includes online booking, a customer portal and
            its Review Engine; on Markate those are three $10 add-ons. With them, the two-technician team above
            is $64.95 + $30 = $94.95 a month on Markate against $149 on GorillaDesk Pro, and the six-person team
            is $79.95 + $30 = $109.95 against $249. GorillaDesk Pro also includes route optimization, which
            Markate does not list. Markate includes job costing, checklists, customer financing and offline
            app use in its base price.
          </p>
          <p>
            On yearly billing, GorillaDesk gives one month free, billed up front, but does not publish the
            totals; eleven months of one route would be $539 on Basic, $1,089 on Pro and $1,639 on Growth.
            Markate’s yearly base is $551.40, plus $5 a month per active employee.
          </p>

          <h2 id="booking">Online booking, portal and review requests</h2>
          <p>
            GorillaDesk’s help center puts online booking on Pro. Customers choose a service, a day and a
            time slot, fill in their details and pay by card if you require it, and every new booking starts
            as Pending until a user confirms it. You add it to your website with an installation code. Pro
            also includes the Customer Portal and the Review Engine, which adds review shortcodes to your
            follow-up email and text templates: Service Reviews after a completed service, and Likely Reviews
            every 60 to 90 days.
          </p>
          <p>
            Markate’s Online Booking add-on ($10 a month) shows available time slots when you turn them on and
            also takes inquiries. Deposits are optional, as a percentage or a fixed amount, and need online
            payments enabled; once the deposit is paid, the booking is confirmed. You can embed it, share a
            link, add a Facebook Book Now button or use Reserve with Google. Automated Ask for Review ($10 a
            month) sends an email or text when an invoice is paid or a work order is completed, with up to
            three notifications and links for Google, Facebook, Yelp, Nextdoor and BBB. The branded customer
            portal is another $10. Our guides to{' '}
            <Link href="/guides/online-booking-software-for-contractors" className={A}>online booking software</Link>{' '}
            and{' '}
            <Link href="/guides/contractor-review-management-software" className={A}>review management software</Link>{' '}
            compare both with other vendors.
          </p>

          <h2 id="field">Routing, field records and trade fit</h2>
          <p>
            GorillaDesk adds route optimization on Pro, and Growth adds Drive Time route optimization, Best
            Available Time and Job Magnet scheduling, service plans and multi-branch. Basic includes material
            tracking, and a paid Material Usage add-on (price not stated) records EPA numbers, quantity,
            method, target pests and area. Pro lists time clocking and device tracking. GorillaDesk does not
            document offline use in our sources.
          </p>
          <p>
            Markate lists drag and drop scheduling and dispatch, recurring work orders and invoices, job
            checklists and photos, e-signature, job costing, expenses and mileage, time and location tracking
            and offline app use in its base price. Route optimization is not on its pricing page, and it
            documents no chemical or material tracking.
          </p>
          <p>
            GorillaDesk calls itself pest control software for companies with 1 to 20+ technicians and lists
            templates for lawn care, landscaping, mosquito, termite, cleaning and pool. Markate lists cleaning
            trades, pressure washing, handyman, electrical, painting, landscaping, tree services and snow
            plowing, among others. See our{' '}
            <Link href="/by-industry/pest-control" className={A}>pest control</Link>,{' '}
            <Link href="/by-industry/landscaping" className={A}>landscaping</Link> and{' '}
            <Link href="/by-industry/cleaning" className={A}>cleaning</Link> software guides.
          </p>

          <h2 id="accounting">Accounting, texting and phones</h2>
          <p>
            GorillaDesk syncs with QuickBooks Online and lists Zapier and open API access on Pro. Markate lists a QuickBooks
            integration in its base price without naming the edition, and sells Zapier for $10 a month and API
            access for $50. Neither documents Xero on the pages we read. If you need QuickBooks Desktop, see our{' '}
            <Link href="/quickbooks" className={A}>QuickBooks guide</Link>.
          </p>
          <p>
            For texts, GorillaDesk charges $5 a month for a local number plus prepaid credits ($50 for 1,000,
            $100 for 2,500 or $200 for 8,000) that never expire. Its VoIP plans are $65, $95 and $275 a month;
            its plans article lists the $65 plan &ldquo;per user&rdquo; while the VoIP article says $65 with
            one number, so ask which applies. Its AI agent costs 10¢ a call plus 13¢ a minute on a local
            number. Markate charges $10 a month each for a business number, your own number or call
            forwarding, $1 a call for its Kate-AI Receptionist, 10¢ a text for SMS drip campaigns, and $10
            setup plus 5¢ a segment for SMS blasts.
          </p>

          <h2 id="payments">Payment fees</h2>
          <p>
            GorillaDesk does not run its own processor. Its help articles, from 2025, list Stripe at 2.9% +
            30¢ per charge and 2.7% + 5¢ with the Stripe card reader, and Square at 2.9% + 30¢ online and 2.6% +
            15¢ in the field. On a $200 job paid online by card through Stripe, that is $5.80 + $0.30 = $6.10.
            They do not mention ACH or any GorillaDesk fee on top. Subscription billing through Stripe or
            Square is on Pro.
          </p>
          <p>
            Markate does not publish card rates. Its payments help article names Square and PayPal, while its
            terms also name Stripe, Authorize.Net and Wisetack. Its ACH article, dated March 2024, says Square
            ACH was 1% with a $1 minimum ($2 on a $200 job) and that Markate charges no processing fees itself.
            ACH and customer financing are in its base price. Check current rates with your processor.
          </p>

          <h2 id="contracts">Trials, contracts and cancellation</h2>
          <p>
            Both offer a 14-day trial without a card. GorillaDesk says the data you add carries over to the
            paid version; Markate says your data is not deleted if the trial lapses. Both list data migration
            as included.
          </p>
          <p>
            GorillaDesk’s pricing page says &ldquo;No setup fees, no contracts, no annual lock-in,&rdquo; and
            monthly plans can be cancelled at any time without penalty. Upgrades apply at once and downgrades at
            the end of the billing cycle. Its Terms (effective March 5, 2020, Florida law) say payments and SMS
            add-ons are not refunded and your data may be permanently deleted any time after 30 days from
            termination, and they set no renewal or price-change rule, so export your records before you
            cancel.
          </p>
          <p>
            Markate’s FAQ also says there is no contract, but its Terms (March 2025) renew monthly and yearly
            plans automatically, give at least 30 days’ notice of price changes, need plan changes 15 days
            before the next billing date, and allow no refunds or credits for part periods. The FAQ says to
            cancel by emailing support or letting payment lapse; the terms say to cancel under My Accounts at
            least 1 day before a billing date, which is the safer route. Data is kept indefinitely unless you
            ask for deletion, and disputes go to mediation, then arbitration, under Arizona law. Our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            covers what to check with any vendor.
          </p>

          <h2 id="which-to-choose">Which should you choose?</h2>
          <ul>
            <li><strong>Pest, mosquito or termite work with material records:</strong> GorillaDesk.</li>
            <li><strong>Crews that ride together, or several office staff:</strong> GorillaDesk, since only routes are billed.</li>
            <li><strong>A small cleaning or home services team on the lowest base price:</strong> Markate.</li>
            <li><strong>Online booking, a portal, review requests and route optimization in one price:</strong> GorillaDesk Pro.</li>
            <li><strong>Job costing, checklists, financing and offline use without a higher tier:</strong> Markate.</li>
            <li><strong>Published card rates:</strong> GorillaDesk, through Stripe or Square; Markate publishes none.</li>
            <li><strong>Five or more routes:</strong> get a written GorillaDesk quote for Growth before you compare.</li>
          </ul>
          <p>
            Looking wider? See{' '}
            <Link href="/compare/gorilladesk-alternatives" className={A}>GorillaDesk alternatives</Link>,{' '}
            <Link href="/compare/markate-alternatives" className={A}>Markate alternatives</Link>,{' '}
            <Link href="/compare/jobber-vs-gorilladesk" className={A}>Jobber vs GorillaDesk</Link>,{' '}
            <Link href="/compare/gorilladesk-vs-fieldroutes" className={A}>GorillaDesk vs FieldRoutes</Link>,{' '}
            <Link href="/compare/jobber-vs-markate" className={A}>Jobber vs Markate</Link>,{' '}
            <Link href="/compare/housecall-pro-vs-markate" className={A}>Housecall Pro vs Markate</Link>,{' '}
            <Link href="/compare/markate-vs-quoteiq" className={A}>Markate vs QuoteIQ</Link> and{' '}
            <Link href="/compare/workiz-vs-markate" className={A}>Workiz vs Markate</Link>.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: GorillaDesk vs Markate">
            The deciding numbers are routes and active employees. GorillaDesk bills per route with free office
            and crew users, includes booking, a portal, reviews and route optimization on Pro, and documents
            pest material records. Markate starts lower at $49.95 plus $5 per active employee, puts job
            costing and offline use in the base, and sells booking, portal and reviews as add-ons. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains why we show only prices
            vendors publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/pricing/gorilladesk" className="text-orange-600 hover:text-orange-800">GorillaDesk pricing →</Link>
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
