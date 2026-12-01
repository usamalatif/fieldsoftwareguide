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
 * /compare/workiz-vs-markate: targets "workiz vs markate". No GSC data for this topic yet.
 *
 * Workiz facts reuse /pricing/workiz (pricing page, Genius Answering, Workiz Pay, card readers,
 * financing and QuickBooks pages checked 2026-11-24; Terms of Service v1.9, last updated 2026-11-02,
 * billing, increase, refund and chargeback clauses read 2026-11-24, the 12-month term with 30 days'
 * notice read 2026-11-21), the site's Workiz compare pages (phone system and mobile app pages checked
 * 2026-11-21, invoicing page 2026-11-20, per /compare/workiz-vs-kickserv) and the newer guides: online
 * booking page checked 2026-12-01 (/guides/online-booking-software-for-contractors), client portal page
 * 2026-11-26 (/guides/customer-portal-software), Genius Marketing page 2026-11-30
 * (/guides/contractor-review-management-software), HVAC GPS (Linxup) page 2026-11-30 and team
 * location and fleet tracking on every plan from the pricing page read 2026-11-21
 * (/guides/field-service-gps-tracking-software), and consumer financing on every plan re-read on the
 * pricing page 2026-11-30 (/guides/contractor-financing-software). Workiz publishes no prices, so no
 * Workiz cost arithmetic is shown. Workiz's governing law was not found in the part of its terms we
 * read (per /guides/field-service-software-contract-terms), so it is not stated.
 * Markate facts reuse /pricing/markate and b26/research_markate.md (pricing page in USD, home page,
 * Terms and Conditions last updated March 2025, online payments and ACH help articles, all checked
 * 2026-11-29), plus the online booking FAQ checked 2026-12-01 and the Ask for Review FAQ checked
 * 2026-11-30, both per the guides above.
 * Conflicts, all stated on the page: Workiz's pricing FAQ says a phone system comes with all plans while
 * its plan table lists Genius Phone as sold separately; its QuickBooks page says data flows one way while
 * its invoicing page calls the sync two-way; its Genius Marketing page says it is ready from day one of
 * the trial while the pricing page sells it separately. Markate's pricing FAQ says "no contract" while
 * its terms (5.2, 6.4) renew plans automatically; its FAQ says cancel by emailing support or letting
 * payment lapse while its terms (7.5) say cancel under My Accounts at least 1 day before a billing date;
 * its online payments article names Square and PayPal while its terms (14.10) also name Stripe,
 * Authorize.Net and Wisetack. Markate does not say how an "active employee" is counted or whether the
 * owner login is billed: the one team total assumes every team member, owner included, is a billed
 * active employee.
 * Not used: help.workiz.com (blocked), Workiz's time-limited new-customer discount and its "Most popular"
 * label, any price estimate for Workiz, third-party price listings, Markate card rates (not published),
 * Square or PayPal rates (not fetched), Markate's Instant Payout fee (no figure), Markate's
 * termination-without-notice clause (section 16), ratings, and either vendor's claims about the other.
 * No new fetches. Nothing tested hands-on.
 */

const PATH = '/compare/workiz-vs-markate'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Workiz vs Markate (2026): Sales Quote vs $49.95 + $5 per Employee'
const DESCRIPTION =
  'Workiz quotes every plan on a 12-month renewing term; Markate lists $49.95 a month plus $5 per active employee. Compare add-ons, booking, payments and terms.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/workiz-vs-markate',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'Workiz vs Markate', href: PATH },
]

const rows: { feature: string; workiz: string; markate: string }[] = [
  { feature: 'Published prices', workiz: 'None: Standard, Pro and Ultimate all show “Request pricing”; prices exclude sales tax', markate: '$49.95 a month on monthly billing, or $45.95 a month billed yearly as one payment of $551.40, in US dollars' },
  { feature: 'What sets the price', workiz: 'Plan and your Sales Order; no user limit or per-user price on the pricing page', markate: 'One base price plus $5.00 per active employee a month; inactive employees not charged; Owner Operator and Team list one feature set' },
  { feature: 'Yearly billing', workiz: 'An annual plan “can save $400 or more”; no monthly or annual price beside it', markate: 'Yearly billing “saves 8%”; add-ons for yearly members are billed yearly' },
  { feature: 'Free trial', workiz: '7 days, no credit card; terms say fees become due when the trial ends', markate: '14 days, full access to all features, no credit card; data kept if the trial ends before billing details are entered' },
  { feature: 'Term and renewal', workiz: 'Set in your Sales Order; standard 12 months, renewing for 12 months unless you give 30 days’ notice', markate: 'FAQ: “no contract”, month to month or yearly. Terms: monthly and yearly plans renew automatically, renewal email 30 days before' },
  { feature: 'Price changes and refunds', workiz: 'Up to 10% a year with 30 days’ written notice; fees non-cancelable, payments non-refundable; 1.5% a month on late amounts', markate: 'New prices with at least 30 days’ notice, from the next billing cycle; no refunds or credits for partly used periods' },
  { feature: 'Cancelling, data and law', workiz: '30 days’ notice before the term ends; you back up your own content; governing law not found in the part of the terms we read', markate: 'FAQ: email support or let payment lapse. Terms: cancel under My Accounts at least 1 day before a billing date. Data kept unless you ask for deletion; Arizona law' },
  { feature: 'Phones and AI answering', workiz: 'Phone system that records, summarizes and searches calls, and 2-way texting; Genius Phone and Genius Answering (AI agent in English and Spanish) sold separately, no prices', markate: 'Business phone number, your own number or call forwarding at $10 a month each; Kate-AI Receptionist $1 per call, no setup' },
  { feature: 'Online booking', workiz: 'Every plan: available slots, booking windows, bookings as active jobs or pending leads, full or partial payment, Google Business Profile sync', markate: '$10 a month add-on: time slots or inquiries, optional deposit, Reserve with Google, Facebook Book Now button' },
  { feature: 'Client portal and reviews', workiz: 'Client portal on every plan; Reputation Manager inside Genius Marketing, sold separately, no price', markate: 'Fully Branded Customer Portal $10 a month; Automated Ask for Review $10 a month' },
  { feature: 'Payment fees', workiz: 'Workiz Pay card and ACH rates not published; $25 non-refundable fee per chargeback; Tap to Pay free to set up', markate: 'Not published; Square or PayPal rates apply (help article); Square ACH 1% with a $1 minimum as of March 2024' },
  { feature: 'Customer financing', workiz: 'Wisetack and Sunbit on every plan; offers from 0% to 35.9% APR, 3 months to 10 years; business cost not published', markate: 'Listed in the base price; partner not named on the pricing page; terms list Wisetack; business cost not published' },
  { feature: 'QuickBooks', workiz: 'Every plan; Online and Desktop, data one way (invoicing page says two-way)', markate: 'QuickBooks integration in the base price; the page does not say Online or Desktop' },
  { feature: 'Field and maintenance tools', workiz: 'Team location and Linxup fleet tracking on every plan; offline job updates sync later; service plans and equipment tracking on Ultimate', markate: 'Time and location tracking; offline app use with no detail; recurring work orders and invoices, job checklists and photos in the base price' },
]

const faqs = [
  {
    question: 'Is Markate cheaper than Workiz?',
    answer:
      'We cannot say, because Workiz publishes no prices. Markate lists $49.95 a month, or $45.95 a month billed yearly, plus $5.00 for each active employee and paid add-ons. Ask Workiz for a written quote for the same team on monthly and annual billing, with any Genius add-ons you need, and compare first-year totals.',
  },
  {
    question: 'Does Workiz or Markate have a contract?',
    answer:
      'Workiz does by default: its Terms of Service (version 1.9) set the term in your Sales Order, with a standard 12 months that renews for 12 months unless you give 30 days’ notice, and fees can rise up to 10% a year. Markate’s pricing FAQ says there is no contract, but its terms renew monthly and yearly plans automatically. Neither refunds fees already paid.',
  },
  {
    question: 'Which one includes online booking?',
    answer:
      'Workiz lists online booking on every plan, with booking windows, minimum notice, a choice of active jobs or pending leads, and optional full or partial payment at booking. Markate sells Online Booking as a $10 a month add-on, with time slots or inquiries, an optional deposit and Reserve with Google.',
  },
  {
    question: 'Which has AI call answering?',
    answer:
      'Both. Workiz sells Genius Answering, an AI agent it calls Jessica that answers calls, emails and texts in English and Spanish, as an add-on with no published price, and its terms bill some call types at different per-minute rates. Markate charges $1 per call for its Kate-AI Receptionist, with no setup fee.',
  },
  {
    question: 'What do card payments cost?',
    answer:
      'Neither publishes card rates. Workiz Pay rates are not on Workiz’s website, and its terms charge a non-refundable $25 for each chargeback. Markate runs payments through processors such as Square and PayPal at their rates; its March 2024 help article put Square ACH at 1% with a $1 minimum and says Markate adds no processing fee.',
  },
  {
    question: 'Can customers finance a job with Workiz or Markate?',
    answer:
      'Workiz lists consumer financing through Wisetack and Sunbit on every plan, with offers from 0% to 35.9% APR based on credit, and its client portal accepts financing as a payment method. Markate lists customer financing in its base price without naming a partner on the pricing page; its terms list Wisetack. Neither publishes what the business pays per financed job.',
  },
  {
    question: 'Do they work with QuickBooks Desktop?',
    answer:
      'Workiz says yes: its QuickBooks page names Online and Desktop on every plan, with data flowing one way to QuickBooks, though its invoicing page calls the sync two-way. Markate lists a QuickBooks integration in its base price without saying which edition, so ask before you rely on Desktop.',
  },
]

const sources = [
  { name: 'Workiz pricing plans (plans, features by plan, add-ons, trial, annual saving, phone FAQ; consumer financing on every plan re-read 2026-11-30)', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-11-24' },
  { name: 'Workiz Terms of Service v1.9 (last updated November 2, 2026): billing, increases, refunds, chargebacks, phone usage, backups; 12-month term and notice read 2026-11-21', url: 'https://www.workiz.com/terms-and-conditions/', checked: '2026-11-24' },
  { name: 'Workiz phone system', url: 'https://www.workiz.com/features/phone-system/', checked: '2026-11-21' },
  { name: 'Workiz Genius Answering (AI agent, English and Spanish)', url: 'https://www.workiz.com/features/genius-answering/', checked: '2026-11-24' },
  { name: 'Workiz online booking (slots, active jobs or pending leads, payment, Google Business Profile)', url: 'https://www.workiz.com/features/online-booking/', checked: '2026-12-01' },
  { name: 'Workiz client portal (payment methods including consumer financing)', url: 'https://www.workiz.com/features/client-portal/', checked: '2026-11-26' },
  { name: 'Workiz Genius Marketing (Reputation Manager)', url: 'https://www.workiz.com/features/genius-marketing/', checked: '2026-11-30' },
  { name: 'Workiz Pay', url: 'https://www.workiz.com/features/workiz-pay/', checked: '2026-11-24' },
  { name: 'Workiz card readers and Tap to Pay', url: 'https://www.workiz.com/features/card-readers/', checked: '2026-11-24' },
  { name: 'Workiz consumer financing (Wisetack, Sunbit)', url: 'https://www.workiz.com/features/consumer-financing/', checked: '2026-11-24' },
  { name: 'Workiz QuickBooks integration (Online and Desktop, one way)', url: 'https://www.workiz.com/integrations/quickbooks/', checked: '2026-11-24' },
  { name: 'Workiz invoicing (two-way sync wording)', url: 'https://www.workiz.com/features/invoicing/', checked: '2026-11-20' },
  { name: 'Workiz mobile app (offline)', url: 'https://www.workiz.com/features/mobile-app/', checked: '2026-11-21' },
  { name: 'Workiz HVAC GPS tracking software (powered by Linxup)', url: 'https://www.workiz.com/industries/hvac/hvac-gps-tracking-software/', checked: '2026-11-30' },
  { name: 'Markate pricing (plans, per-employee fee, yearly billing, included features, add-ons, FAQ)', url: 'https://www.markate.com/pricing', checked: '2026-11-29' },
  { name: 'Markate home (trades served, 14-day trial)', url: 'https://www.markate.com/', checked: '2026-11-29' },
  { name: 'Markate Terms and Conditions (updated March 2025)', url: 'https://www.markate.com/terms-and-conditions', checked: '2026-11-29' },
  { name: 'Markate Academy: how to set up online payments', url: 'https://markate.freshdesk.com/support/solutions/articles/14000146546-how-to-set-up-online-payments', checked: '2026-11-29' },
  { name: 'Markate Academy: how to accept ACH payments via Square', url: 'https://markate.freshdesk.com/support/solutions/articles/14000149804-how-to-accept-ach-payments-via-square-', checked: '2026-11-29' },
  { name: 'Markate help: online booking FAQs (time slots, deposits, Reserve with Google, website integration)', url: 'https://markate.freshdesk.com/support/solutions/articles/14000159361-online-booking-faqs', checked: '2026-12-01' },
  { name: 'Markate help: Ask for Review FAQ (modified May 6, 2025)', url: 'https://markate.freshdesk.com/support/solutions/articles/14000157745-ask-for-review-faq', checked: '2026-11-30' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function WorkizVsMarkatePage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/workiz-vs-markate"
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
            Workiz vs Markate: <span className="text-orange-400">a quote on a yearly term, or a posted price plus $5 per employee</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            How each sets its price, what the contracts say, what is included and what costs extra, and how
            payments and financing work, from each vendor’s own pages, checked November and December 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            <strong>Workiz</strong> publishes no prices: Standard, Pro and Ultimate are quoted, the standard
            term is 12 months renewing for 12 months, and fees can rise up to 10% a year. In exchange, every
            plan lists a phone system, 2-way texting, online booking, a client portal, consumer financing and
            QuickBooks, with AI answering sold separately. <strong>Markate</strong> publishes one price, $49.95
            a month or $45.95 billed yearly, plus $5.00 per active employee, and says there is no contract,
            though its terms renew plans automatically. Online booking, the customer portal, a phone number and
            review requests are $10 a month add-ons, and its AI receptionist is $1 per call. Neither publishes
            card rates or refunds fees already paid.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Workiz vs Markate at a glance</h2>
          <p className={SUB}>
            Documented capabilities and published prices only, not a hands-on test or a score. Markate prices
            are in US dollars; Workiz publishes none. Sources and check dates are at the end of this page.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">Workiz</th>
                  <th scope="col" className="p-3.5">Markate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.workiz}</td>
                    <td className="p-3.5">{r.markate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="pricing">Pricing: a sales quote vs a price list you can add up</h2>
          <p>
            Workiz shows “Request pricing” on Standard, Pro and Ultimate and gives no user limit or per-user
            price. The only figure on its pricing page is that an annual plan can save $400 or more, and it
            says subscription prices exclude sales tax. What you pay is set in your Sales Order. Genius Phone,
            Genius Answering, Genius Marketing and card readers are sold separately, also without prices. Our{' '}
            <Link href="/pricing/workiz" className={A}>Workiz pricing</Link> guide lists what each plan includes
            and what to ask for in a quote.
          </p>
          <p>
            Markate’s Owner Operator plan is $49.95 a month on monthly billing, or $45.95 a month billed yearly
            as one payment of $551.40 (the page says this saves 8%). The Team plan is the same base plus $5.00
            a month per active employee, and both list one feature set. You are not charged for employees set
            to inactive. The page does not say how an active employee is counted or whether the owner login is
            billed as one. See <Link href="/pricing/markate" className={A}>Markate pricing</Link>.
          </p>
          <p>
            Because Workiz publishes no prices, there is no side-by-side total here. On Markate’s side alone,
            and as pure arithmetic on its published prices: a five-person team, assuming every team member
            (owner included) is a billed active employee, is $49.95 + (5 × $5.00) = $74.95 a month on monthly
            billing, or $45.95 + $25.00 = $70.95 a month on yearly billing. Add the Online Booking, Fully
            Branded Customer Portal and Business Phone Number add-ons, three things Workiz lists on every plan,
            and it is $104.95 a month, or $100.95 on yearly billing, with Kate-AI calls at $1 each on top. If
            the base covers the owner, subtract $5. Ask Workiz to quote the same team and features in writing.
          </p>

          <h2 id="contracts">Contracts: a 12-month term vs “no contract” that still renews</h2>
          <p>
            Workiz’s Terms of Service (version 1.9, last updated November 2, 2026) make your Sales Order the
            source of the term. When we read them, the standard term was 12 months, renewing for another 12
            unless you give 30 days’ notice, and billing cycles renew automatically. Fees are non-cancelable and
            payments non-refundable, Workiz may raise fees by up to 10% a year with at least 30 days’ written
            notice, and late amounts accrue 1.5% a month. You are responsible for backing up your own content.
            We did not find Workiz’s governing law in the part of its terms we read.
          </p>
          <p>
            Markate’s pricing FAQ says there is no contract and you can pay month to month or yearly. Its Terms
            and Conditions (Markate Holdings, Inc., updated March 2025) say monthly and yearly plans renew
            automatically, with a renewal email 30 days before; new prices take at least 30 days’ notice and
            apply from the next billing cycle; plan or billing changes must be requested 15 days before the next
            billing date; and there are no refunds or credits for partly used periods. On cancelling, the FAQ
            says to email support@markate.com or let payment lapse, while the terms say to cancel under My
            Accounts at least 1 day before a billing date or be billed for that cycle. Use the account route,
            and download your data as CSV or PDF first; the terms keep data indefinitely unless you ask for
            deletion. Disputes go to mediation, then binding arbitration, under Arizona law. Our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            compares these clauses across vendors.
          </p>

          <h2 id="included">Included on every plan vs sold as add-ons</h2>
          <p>
            This is where the two models differ most. Workiz lists online booking, a client portal, 2-way
            texting, team location tracking, consumer financing and QuickBooks on Standard, so every plan has
            them, with 5, 10 or 30 automations by plan. Service plans, flat rate, sales proposals, equipment
            tracking, inventory and the open API are on Ultimate only. Markate’s base price lists scheduling and
            dispatch, estimates with options, recurring work orders and invoices, e-signatures, job checklists
            and photos, job costing, card on file, ACH, customer financing, QuickBooks, time and location
            tracking, team chat and data migration, then sells more than 20 features separately.
          </p>
          <p>
            <strong>Online booking.</strong> Workiz’s online booking page says clients choose only from
            available slots, with booking windows and minimum notice you set; new bookings enter as active jobs
            or as pending leads for review, and you can require full or partial payment at booking. Slots and
            services sync with your Google Business Profile. Markate’s Online Booking add-on ($10 a month) shows
            time slots when you turn them on or takes an inquiry, can take an optional percentage or fixed
            deposit when online payments are enabled, and works with Reserve with Google and a Facebook Book
            Now button. See our{' '}
            <Link href="/guides/online-booking-software-for-contractors" className={A}>online booking guide</Link>.
          </p>
          <p>
            <strong>Customer portal and reviews.</strong> Workiz’s client portal lets clients approve estimates,
            pay by card, ACH, Google Pay, Apple Pay or financing, book again and see job history and service
            plans. Markate’s Fully Branded Customer Portal is $10 a month. For reviews, Markate’s Automated Ask
            for Review ($10 a month) sends an email or SMS when an invoice is paid or a work order is completed,
            with up to three notifications. Workiz’s Reputation Manager sits in Genius Marketing, which its
            pricing page sells separately without a price while its feature page says it is ready from day one
            of the trial. See our{' '}
            <Link href="/guides/customer-portal-software" className={A}>customer portal guide</Link>.
          </p>

          <h2 id="phones">Phones and AI answering</h2>
          <p>
            Workiz has a phone system that records, summarizes and makes calls searchable, and lists 2-way
            texting on every plan. Its pricing FAQ says a phone system comes with all plans, while the plan
            table lists Genius Phone as sold separately, so get the phone features in your quote in writing.
            Genius Answering, voiced by an AI agent Workiz calls Jessica, answers calls, emails and texts 24/7 in
            English and Spanish and is also sold separately. Workiz’s terms bill some call types at different
            per-minute rates or multipliers and make phone charges non-refundable.
          </p>
          <p>
            Markate prices its phone tools one by one: a business phone number through Markate, bringing your
            own number, or call forwarding at $10 a month each, and the Kate-AI Receptionist at $1 per call with
            no setup. Markate does not document what Kate can do beyond the price in the sources we used. Our{' '}
            <Link href="/guides/ai-answering-service-for-contractors" className={A}>AI answering guide</Link>{' '}
            compares per-call and add-on receptionists.
          </p>

          <h2 id="payments">Payments and customer financing</h2>
          <p>
            Neither vendor publishes card rates. Workiz Pay rates are not on Workiz’s website; Tap to Pay needs
            no card reader and is free to set up, Workiz card readers work only with Workiz Pay, and the terms
            charge a non-refundable $25 for each chargeback whatever the outcome. Markate’s online payments help
            article names Square and PayPal, while its terms also name Stripe, Authorize.Net and Wisetack, so the
            processor’s rates apply. Its March 2024 ACH article put Square ACH at 1% with a $1 minimum and says
            Markate charges no processing fee of its own. Ask for current rates in writing before you compare.
          </p>
          <p>
            For larger jobs, Workiz lists consumer financing through Wisetack and Sunbit on every plan, with
            offers from 0% to 35.9% APR based on credit and plans from 3 months to 10 years. Markate lists
            customer financing in its base price without naming a partner on its pricing page; its terms list
            Wisetack among its payment tools. Neither says what the business pays per financed job or when funds
            arrive. See our{' '}
            <Link href="/guides/contractor-financing-software" className={A}>contractor financing guide</Link>.
          </p>

          <h2 id="field">QuickBooks, field tools and trade fit</h2>
          <p>
            Workiz’s QuickBooks page says it works with QuickBooks Online and Desktop and that data flows one
            way, from Workiz to QuickBooks, while its invoicing page calls the sync two-way. Markate lists a
            QuickBooks integration in its base price without saying which edition. See{' '}
            <Link href="/quickbooks" className={A}>FSM software that works with QuickBooks</Link>.
          </p>
          <p>
            In the field, Workiz lists team location tracking and fleet tracking powered by Linxup on every plan,
            and says techs can view and update job details offline, with changes synced later. Markate lists
            time and location tracking and offline app use, with no further detail. Markate calls itself a
            platform for home service professionals and lists cleaning, pressure washing, handyman, painting,
            landscaping, tree services and appliance repair among its trades. Workiz puts its maintenance tools
            (service plans, equipment tracking) on Ultimate. See our{' '}
            <Link href="/by-industry/cleaning" className={A}>cleaning software</Link> and{' '}
            <Link href="/by-industry/handyman" className={A}>handyman software</Link> guides.
          </p>

          <h2 id="trials">Trying them first</h2>
          <p>
            Workiz offers a 7-day free trial with no credit card, unusual for a quote-only tool, and its terms
            say fees become due when the trial ends. Markate offers 14 days of full access with no credit card
            and says your data is not deleted if the trial ends before you add billing details.
          </p>

          <h2 id="which-to-choose">Which should you choose?</h2>
          <ul>
            <li><strong>You want a price before you talk to sales:</strong> Markate, which publishes its base price, employee fee and add-on prices.</li>
            <li><strong>You want to avoid a 12-month term:</strong> Markate bills month to month or yearly; Workiz’s standard term is 12 months, renewing.</li>
            <li><strong>Calls, texts and booking in one plan:</strong> Workiz lists a phone system, 2-way texting and online booking on every plan; on Markate each is a separate charge.</li>
            <li><strong>Maintenance agreements and equipment records:</strong> Workiz Ultimate, by quote.</li>
            <li><strong>Seasonal crews:</strong> Markate does not charge for inactive employees.</li>
            <li><strong>Spanish-speaking callers:</strong> Workiz states English and Spanish for Genius Answering; Markate does not state languages for Kate.</li>
          </ul>
          <p>
            Looking wider? See <Link href="/compare/workiz-alternatives" className={A}>Workiz alternatives</Link>,{' '}
            <Link href="/compare/markate-alternatives" className={A}>Markate alternatives</Link>,{' '}
            <Link href="/compare/housecall-pro-vs-markate" className={A}>Housecall Pro vs Markate</Link>,{' '}
            <Link href="/compare/jobber-vs-markate" className={A}>Jobber vs Markate</Link>,{' '}
            <Link href="/compare/markate-vs-quoteiq" className={A}>Markate vs QuoteIQ</Link> and{' '}
            <Link href="/compare/housecall-pro-vs-workiz" className={A}>Housecall Pro vs Workiz</Link>.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: Workiz vs Markate">
            The split is how you find out the price and how long you commit. Markate posts everything: $49.95 a
            month or $45.95 billed yearly, $5.00 per active employee and $10 add-ons for booking, the portal,
            phones and reviews, with no fixed term but automatic renewal. Workiz quotes every plan on a standard
            12-month renewing term with up to 10% yearly increases, and in return lists phones, texting, booking,
            a client portal and financing on every plan. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains why we show only prices
            vendors publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/pricing/workiz" className="text-orange-600 hover:text-orange-800">Workiz pricing →</Link>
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
