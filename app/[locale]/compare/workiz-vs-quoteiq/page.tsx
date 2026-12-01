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
 * /compare/workiz-vs-quoteiq: targets "workiz vs quoteiq". No GSC data for this topic yet.
 *
 * Workiz facts reuse /pricing/workiz (pricing page, Genius Answering, Workiz Pay, card readers,
 * financing and QuickBooks pages checked 2026-11-24; Terms of Service v1.9, last updated 2026-11-02,
 * billing, increase, refund, phone usage and chargeback clauses read 2026-11-24, the 12-month term with
 * 30 days' notice read 2026-11-21), /compare/workiz-vs-markate and b35/notes_workiz-vs-markate.md
 * (invoicing page 2026-11-20, mobile app page 2026-11-21, client portal 2026-11-26, Linxup GPS page
 * 2026-11-30), and the newer guides: phone system page checked 2026-12-01
 * (/guides/contractor-phone-system), online booking page 2026-12-01
 * (/guides/online-booking-software-for-contractors), Genius Marketing page 2026-11-30
 * (/guides/contractor-review-management-software), service plans page 2026-12-01
 * (/guides/recurring-billing-software-for-service-businesses), multi-location page 2026-12-01
 * (/guides/multi-location-field-service-software) and consumer financing on every plan re-read on the
 * pricing page 2026-11-30 (/guides/contractor-financing-software). Lawn care and landscaping pages
 * per /by-industry/landscaping (checked 2026-11-21). Workiz publishes no prices, so no Workiz cost
 * arithmetic is shown. Workiz's governing law was not found in the part of its terms we read (per
 * /guides/field-service-software-contract-terms), so it is not stated.
 * QuoteIQ facts reuse /pricing/quoteiq and b23/research_quoteiq.md (pricing page, help center pricing
 * article, Terms & Conditions last updated November 6, 2026, Payments Terms v2.2 and home page, all
 * checked 2026-11-28), plus ClientHub (2026-11-30, /guides/contractor-phone-system), InstaSchedule help
 * (2026-12-01, online booking guide), Review Multiplier help (2026-11-30, review guide), window cleaning
 * and mosquito pages (2026-11-23, recurring billing guide), EmployeeHub GPS help (2026-11-30,
 * /guides/field-service-gps-tracking-software) and chemical tracking page (2026-11-30,
 * /guides/pesticide-application-record-software). Neither site was refetched.
 * Conflicts, all stated on the page: Workiz's pricing FAQ says a phone system comes with all plans while
 * its plan table lists Genius Phone as sold separately; its QuickBooks page says data flows one way while
 * its invoicing page calls the sync two-way; Genius Marketing is sold separately on the pricing page
 * while its feature page says it is ready from day one of the trial; franchise management is on
 * Ultimate while the multi-location page names no plan. QuoteIQ's pricing page names Stripe or Whop
 * for customer financing while its help center names Affirm, Klarna and Afterpay; its pricing page
 * lists "Google Business Profile reviews" on Essentials while the newer Review Multiplier article puts
 * automated email and SMS requests on Elite and Max only (newer, more detailed reading used); its
 * pricing page lists InstaSchedule on Elite while the help article says Elite and Max; it says "no
 * contracts" while its terms renew automatically; new Max subscriptions include 20 users while pre-October
 * 2026 Max subscribers keep 200. The site's landscaping page (2026-11-21) says Workiz lists QuickBooks
 * Online sync; the newer QuickBooks page reading (2026-11-24) names Online and Desktop and is used.
 * QuoteIQ's pricing page prints "$" with no currency code (said once).
 * Not used: help.workiz.com (blocked), Workiz's 90% off banner and "Most popular" label, any Workiz price
 * estimate, QuoteIQ's countdown offer, promo code and "Most Popular" label, QuoteIQ ACH, dispute and
 * payout figures (not stated), QuoteIQ call recording and per-minute phone charges (not documented),
 * QuoteIQ general offline use (no source), QuoteIQ multi-location features (none documented), QuoteIQ
 * lifetime plans, third-party price listings, ratings, and either vendor's claims about the other.
 * The QuoteIQ cost table is arithmetic on published prices; its lowest total is Essentials plus $25
 * extra users, shown beside the higher plans that carry the features Essentials lacks. No new fetches.
 * Nothing tested hands-on.
 */

const PATH = '/compare/workiz-vs-quoteiq'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Workiz vs QuoteIQ (2026): Quote-Only vs $29.99 to $699.99 Plans'
const DESCRIPTION =
  'Workiz quotes Standard, Pro and Ultimate on a 12-month renewing term; QuoteIQ lists five plans plus $25 per extra user. Phones, booking, reviews and terms.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/workiz-vs-quoteiq',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'Workiz vs QuoteIQ', href: PATH },
]

const rows: { feature: string; workiz: string; qiq: string }[] = [
  { feature: 'Published prices', workiz: 'None: Standard, Pro and Ultimate all show “Request pricing”; prices exclude sales tax', qiq: 'Essentials $29.99 (1 user), Beginner $99.99 (2), Pro $199.99 (4), Elite $299.99 (10), Max $699.99 (20) a month, billed monthly' },
  { feature: 'Adding people', workiz: 'No user limit or per-user price on the pricing page; set in your Sales Order', qiq: '$25 per additional user a month on any paid plan, up to 100 extra users; only people with logins count' },
  { feature: 'Yearly billing', workiz: 'An annual plan “can save $400 or more”; no monthly or annual price beside it', qiq: '12 months for the price of 10: $299.99 to $6,999.99 a year; extra users still billed monthly; annual plans prepaid and non-refundable' },
  { feature: 'Free trial', workiz: '7 days, no credit card; terms say fees become due when the trial ends', qiq: '14 days on the plan you pick, card required; converts to paid unless cancelled; changing plan during the trial ends it' },
  { feature: 'Term and renewal', workiz: 'Set in your Sales Order; standard 12 months, renewing for 12 months unless you give 30 days’ notice', qiq: 'Month to month, “no contracts or cancellation fees”; terms renew the subscription at the end of each billing period; cancel before the renewal date' },
  { feature: 'Price changes and refunds', workiz: 'Up to 10% a year with 30 days’ written notice; fees non-cancelable, payments non-refundable; 1.5% a month on late amounts', qiq: 'Price Lock Guarantee while the subscription is unbroken; changes start next billing cycle with email or in-app notice, no notice period stated; all fees non-refundable' },
  { feature: 'Data and law', workiz: 'You back up your own content; governing law not found in the part of the terms we read', qiq: 'Read-only for 30 days after cancelling, then deleted; export on all plans; Georgia law, AAA arbitration with a 30-day opt-out' },
  { feature: 'Phone system and texting', workiz: 'Every plan: calls recorded, summarized and searchable, call masking, numbers tracked from lead to job, 2-way texting; Genius Phone listed as sold separately, no price', qiq: 'ClientHub: calls and two-way texts from one business number on Pro, Elite and Max, not Essentials or Beginner; recording and per-minute charges not documented' },
  { feature: 'AI call answering', workiz: 'Genius Answering (AI agent in English and Spanish), sold separately, no price; some call types billed at different per-minute rates', qiq: 'AI Virtual Call Team on every plan at 125 IQ Credits a minute; 500 to 8,000 credits a month by plan; top-ups from $25 for 2,500' },
  { feature: 'Online booking', workiz: 'Every plan: available slots, booking windows, bookings as active jobs or pending leads, full or partial payment, Google Business Profile sync', qiq: 'Website contact form on Pro; InstaSchedule on Elite (help: Elite and Max) after an accepted estimate, held in a Schedule Request tab for approval' },
  { feature: 'Review requests', workiz: 'Reputation Manager inside Genius Marketing, sold separately, no price; how requests are sent not described', qiq: 'Review link and redirect after an invoice is paid on every plan; Google review replies with AI help on every paid plan; automated email and SMS requests on Elite and Max' },
  { feature: 'Recurring billing', workiz: 'Service plans on Ultimate schedule visits and generate invoices at your billing interval; automatic card charging not mentioned', qiq: 'Card on file billing on every plan (window cleaning page); season programs with a recurring invoice (mosquito page)' },
  { feature: 'Payments and financing', workiz: 'Workiz Pay rates not published; $25 non-refundable fee per chargeback; Wisetack and Sunbit on every plan, 0% to 35.9% APR', qiq: '3.9% + $0.30 per transaction through Whop (new accounts) or Stripe (legacy); ACH rate not stated; financing on every plan (pricing page: Stripe or Whop; help: Affirm, Klarna, Afterpay)' },
  { feature: 'QuickBooks and field tools', workiz: 'QuickBooks Online and Desktop on every plan, data one way (invoicing page says two-way); team location and Linxup fleet tracking on every plan; offline job updates', qiq: 'QuickBooks Online from Pro, Desktop not listed; chemical tracking from Pro; route optimization and EmployeeHub GPS on Elite; general offline use not documented' },
]

const costs: { team: string; low: string; pro: string; elite: string }[] = [
  { team: '1 user', low: 'Essentials: $29.99', pro: 'Pro: $199.99 (4 users included)', elite: 'Elite: $299.99 (10 users included)' },
  { team: '4 users', low: 'Essentials + 3 extra: $29.99 + (3 × $25) = $104.99', pro: 'Pro: $199.99', elite: 'Elite: $299.99' },
  { team: '10 users', low: 'Essentials + 9 extra: $29.99 + (9 × $25) = $254.99', pro: 'Elite: $299.99 (Pro + 6 extra would be $349.99)', elite: 'Elite: $299.99' },
  { team: '15 users', low: 'Essentials + 14 extra: $29.99 + (14 × $25) = $379.99', pro: 'Elite + 5 extra: $299.99 + $125 = $424.99', elite: 'Elite + 5 extra: $424.99 (Max, 20 users, is $699.99)' },
]

const faqs = [
  {
    question: 'Is QuoteIQ cheaper than Workiz?',
    answer:
      'We cannot say, because Workiz publishes no prices. QuoteIQ’s lowest monthly total for a team is Essentials plus extra users: $29.99 for one person, $104.99 for four and $254.99 for ten. That leaves out its phone, client portal, QuickBooks Online and online booking, which start on Pro ($199.99 for 4 users) or Elite ($299.99 for 10). Ask Workiz for a written quote for the same team and features and compare first-year totals.',
  },
  {
    question: 'Does Workiz or QuoteIQ have a contract?',
    answer:
      'Workiz does by default: its Terms of Service (version 1.9) set the term in your Sales Order, with a standard 12 months that renews for 12 months unless you give 30 days’ notice, and fees can rise up to 10% a year. QuoteIQ says all plans are month to month with no contracts or cancellation fees, though its terms renew the subscription automatically and you must cancel before the renewal date. Neither refunds fees already paid.',
  },
  {
    question: 'Which one includes a business phone system?',
    answer:
      'Workiz lists a phone system and 2-way texting on every plan and says every call is recorded, summarized and searchable, but its plan table also lists Genius Phone as sold separately, so get the phone features in your quote in writing. QuoteIQ’s ClientHub lets you call and text customers from one business number on Pro, Elite and Max; it is not on Essentials or Beginner, and recording is not documented.',
  },
  {
    question: 'Can customers book online with Workiz or QuoteIQ?',
    answer:
      'Workiz lists online booking on every plan: customers pick from available slots, and you choose whether bookings arrive as active jobs or pending leads, with optional full or partial payment. QuoteIQ adds a website contact form on Pro, and its InstaSchedule, on Elite and Max, lets a customer pick a time after accepting an estimate, with the booking held for your approval.',
  },
  {
    question: 'Which one asks customers for reviews?',
    answer:
      'QuoteIQ sends customers to your review link after they pay an invoice on every plan, lets you answer Google reviews with AI help on every paid plan, and sends automated email and SMS requests on Elite and Max. Workiz’s Reputation Manager sits in Genius Marketing, which its pricing page sells separately without a price.',
  },
  {
    question: 'What do card payments cost?',
    answer:
      'QuoteIQ’s Payments Terms list 3.9% + $0.30 per transaction, so a $500 card payment costs $19.80 in fees; no ACH rate is stated. Workiz does not publish Workiz Pay card or ACH rates, and its terms charge a non-refundable $25 for each chargeback. Ask Workiz for its rates in writing before you compare.',
  },
  {
    question: 'Which works with QuickBooks Desktop?',
    answer:
      'Workiz says it works with QuickBooks Online and Desktop on every plan, with data flowing one way to QuickBooks, though its invoicing page calls the sync two-way. QuoteIQ lists QuickBooks Online from Pro ($199.99 a month for 4 users) and does not list Desktop.',
  },
]

const sources = [
  { name: 'Workiz pricing plans (plans, features by plan, add-ons, trial, annual saving, phone FAQ; consumer financing on every plan re-read 2026-11-30)', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-11-24' },
  { name: 'Workiz Terms of Service v1.9 (last updated November 2, 2026): billing, increases, refunds, chargebacks, phone usage, backups; 12-month term and notice read 2026-11-21', url: 'https://www.workiz.com/terms-and-conditions/', checked: '2026-11-24' },
  { name: 'Workiz phone system (recording, call masking, number tracking)', url: 'https://www.workiz.com/features/phone-system/', checked: '2026-12-01' },
  { name: 'Workiz Genius Answering (AI agent, English and Spanish)', url: 'https://www.workiz.com/features/genius-answering/', checked: '2026-11-24' },
  { name: 'Workiz online booking (slots, active jobs or pending leads, payment, Google Business Profile)', url: 'https://www.workiz.com/features/online-booking/', checked: '2026-12-01' },
  { name: 'Workiz Genius Marketing (Reputation Manager)', url: 'https://www.workiz.com/features/genius-marketing/', checked: '2026-11-30' },
  { name: 'Workiz service plans (visits and invoices at a billing interval)', url: 'https://www.workiz.com/features/service-plans/', checked: '2026-12-01' },
  { name: 'Workiz client portal (payment methods including consumer financing)', url: 'https://www.workiz.com/features/client-portal/', checked: '2026-11-26' },
  { name: 'Workiz multi-location businesses (parent and child accounts)', url: 'https://www.workiz.com/features/multi-location-businesses/', checked: '2026-12-01' },
  { name: 'Workiz Pay', url: 'https://www.workiz.com/features/workiz-pay/', checked: '2026-11-24' },
  { name: 'Workiz consumer financing (Wisetack, Sunbit)', url: 'https://www.workiz.com/features/consumer-financing/', checked: '2026-11-24' },
  { name: 'Workiz QuickBooks integration (Online and Desktop, one way)', url: 'https://www.workiz.com/integrations/quickbooks/', checked: '2026-11-24' },
  { name: 'Workiz invoicing (two-way sync wording)', url: 'https://www.workiz.com/features/invoicing/', checked: '2026-11-20' },
  { name: 'Workiz mobile app (offline)', url: 'https://www.workiz.com/features/mobile-app/', checked: '2026-11-21' },
  { name: 'Workiz HVAC GPS tracking software (powered by Linxup)', url: 'https://www.workiz.com/industries/hvac/hvac-gps-tracking-software/', checked: '2026-11-30' },
  { name: 'Workiz lawn care software', url: 'https://www.workiz.com/industries/lawn-care/', checked: '2026-11-21' },
  { name: 'Workiz landscaping software', url: 'https://www.workiz.com/industries/landscaping/', checked: '2026-11-21' },
  { name: 'QuoteIQ pricing (plans, users, extra users, features by plan, yearly toggle, trial, FAQ)', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
  { name: 'QuoteIQ help: QuoteIQ Pricing Plans 2026 (yearly prices, IQ Credits, legacy Max users, financing)', url: 'https://intercom.help/quoteiq/en/articles/16152075-quoteiq-pricing-plans-2026', checked: '2026-11-28' },
  { name: 'QuoteIQ Terms & Conditions (last updated November 6, 2026)', url: 'https://myquoteiq.com/terms-conditions/', checked: '2026-11-28' },
  { name: 'QuoteIQ Payments Terms of Service (version 2.2)', url: 'https://myquoteiq.com/quoteiq-payments-terms-of-service/', checked: '2026-11-28' },
  { name: 'QuoteIQ ClientHub (business number, calls and two-way texting, plans)', url: 'https://myquoteiq.com/features/clienthub/', checked: '2026-11-30' },
  { name: 'QuoteIQ help: how to set up InstaSchedule (Elite and Max, Schedule Request tab)', url: 'https://intercom.help/quoteiq/en/articles/11370556-how-to-set-up-instaschedule', checked: '2026-12-01' },
  { name: 'QuoteIQ help: how to use the Review Multiplier (updated October 15, 2026)', url: 'https://intercom.help/quoteiq/en/articles/11174031-how-to-use-the-review-multiplier', checked: '2026-11-30' },
  { name: 'QuoteIQ window cleaning software (card on file billing on every plan)', url: 'https://myquoteiq.com/industries/window-cleaning/', checked: '2026-11-23' },
  { name: 'QuoteIQ mosquito control software (season programs, recurring invoice)', url: 'https://myquoteiq.com/industries/mosquito-control-software/', checked: '2026-11-23' },
  { name: 'QuoteIQ help: EmployeeHub GPS tracking (clocked in only, phone GPS)', url: 'https://intercom.help/quoteiq/en/articles/14442846-employeehub-gps-tracking-time-tracking-sales-amp-team-communication', checked: '2026-11-30' },
  { name: 'QuoteIQ chemical tracking (Pro and above)', url: 'https://myquoteiq.com/features/chemical-tracking/', checked: '2026-11-30' },
  { name: 'QuoteIQ home (trades served)', url: 'https://myquoteiq.com/', checked: '2026-11-28' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function WorkizVsQuoteIQPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/workiz-vs-quoteiq"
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
            Workiz vs QuoteIQ: <span className="text-orange-400">a quoted plan with the tools built in, or posted tiers that add them</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            How each sets its price, which plan carries phones, booking, reviews and recurring billing, and what
            the terms commit you to, from each vendor’s own pages, checked November and December 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            <strong>Workiz</strong> publishes no prices: Standard, Pro and Ultimate are quoted, the standard term
            is 12 months renewing for 12 months, and fees can rise up to 10% a year. Every plan lists a phone
            system, 2-way texting, online booking, a client portal, consumer financing and QuickBooks Online and
            Desktop, while
            service plans sit on Ultimate. <strong>QuoteIQ</strong> publishes five plans from $29.99 to $699.99 a
            month with 1 to 20 users, $25 for each extra user, yearly billing at 10 months’ price, and says there
            is no contract, though its terms renew automatically. Its cheapest plan covers estimates, invoices,
            card on file billing, review links and AI call answering; calling and texting from a business number,
            a client portal and QuickBooks Online start on Pro ($199.99), and customer self-booking and automated
            review requests on Elite ($299.99). QuoteIQ’s card fee is 3.9% + $0.30; Workiz publishes none.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Workiz vs QuoteIQ at a glance</h2>
          <p className={SUB}>
            Documented capabilities and published prices only, not a hands-on test or a score. Workiz publishes no
            prices; QuoteIQ’s pricing page shows a “$” sign but no currency code. Sources and check dates are at
            the end of this page.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">Workiz</th>
                  <th scope="col" className="p-3.5">QuoteIQ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.workiz}</td>
                    <td className="p-3.5">{r.qiq}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="pricing">Pricing: a Sales Order vs a tier you can pick yourself</h2>
          <p>
            Workiz shows “Request pricing” on Standard, Pro and Ultimate and gives no user limit or per-user
            price. The only figure on its pricing page is that an annual plan can save $400 or more, and it says
            subscription prices exclude sales tax. What you pay, and for how many people, is set in your Sales
            Order. Genius Phone, Genius Answering, Genius Marketing and card readers are listed as sold
            separately, also without prices. Our <Link href="/pricing/workiz" className={A}>Workiz pricing</Link>{' '}
            guide lists what each plan includes and what to ask for in a quote.
          </p>
          <p>
            QuoteIQ ties both users and features to the plan: Essentials $29.99 a month for 1 user, Beginner
            $99.99 for 2, Pro $199.99 for 4, Elite $299.99 for 10 and Max $699.99 for 20, each including everything
            in the plan before it. Extra users cost $25 a month each on any paid plan, up to 100, and only people
            with logins count. Its help center says these prices apply to new subscriptions from October 2026, and
            that Max subscribers from before then keep 200 users while new Max subscriptions include 20. AI
            features run on monthly IQ Credits (500 on Essentials to 8,000 on Max) that do not roll over. See{' '}
            <Link href="/pricing/quoteiq" className={A}>QuoteIQ pricing</Link>.
          </p>

          <h2 id="cost-by-team-size">What QuoteIQ costs by team size</h2>
          <p>
            Because Workiz publishes no prices, there is no side-by-side total here. On QuoteIQ’s side alone, and
            as arithmetic on its published monthly prices before IQ Credit top-ups, add-ons or card fees (not a
            quote): $25 extra users on any plan make Essentials plus extra users the lowest total at every team
            size. That total buys the fewest features, so the other columns show the cheapest QuoteIQ plans that
            carry the phone, portal, accounting, booking and review tools compared on this page.
          </p>
        </div>

        <div className="mt-4 overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
          <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th scope="col" className="p-3.5">Team</th>
                <th scope="col" className="p-3.5">Lowest total (Essentials + extra users)</th>
                <th scope="col" className="p-3.5">With business number calling and texting, client portal and QuickBooks Online (Pro or higher)</th>
                <th scope="col" className="p-3.5">Also with self-booking and automated review requests (Elite or higher)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
              {costs.map((c) => (
                <tr key={c.team} className="align-top">
                  <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{c.team}</th>
                  <td className="p-3.5">{c.low}</td>
                  <td className="p-3.5">{c.pro}</td>
                  <td className="p-3.5">{c.elite}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="prose-body mt-6">
          <p>
            What Essentials lacks: QuoteIQ’s ClientHub calling and two-way texting, the client portal, QuickBooks
            Online, job costing, email and text automation and chemical tracking (all from Pro), and InstaSchedule
            self-booking, automated email and SMS review requests, route optimization and EmployeeHub GPS tracking
            (from Elite). It does include estimates, invoices, scheduling, online payments, card on file billing,
            customer financing, a review link and the AI Virtual Call Team. On yearly billing, plans cost 10
            months’ price but extra users stay monthly: four users on Essentials come to $299.99 + (3 × $25 × 12) =
            $1,199.99 a year, against $1,999.99 for Pro billed yearly or $2,399.88 for twelve monthly Pro payments.
          </p>

          <h2 id="contracts">Contracts: a 12-month term vs month to month that still renews</h2>
          <p>
            Workiz’s Terms of Service (version 1.9, last updated November 2, 2026) make your Sales Order the
            source of the term. When we read them, the standard term was 12 months, renewing for another 12 unless
            you give 30 days’ notice, and billing cycles renew automatically. Fees are non-cancelable and payments
            non-refundable, Workiz may raise fees by up to 10% a year with at least 30 days’ written notice, and
            late amounts accrue 1.5% a month. You are responsible for backing up your own content. We did not
            find Workiz’s governing law in the part of its terms we read.
          </p>
          <p>
            QuoteIQ says all plans are month to month with “no contracts and no cancellation fees.” Its Terms
            (last updated November 6, 2026) say the subscription renews automatically at the end of each billing
            period and that you must cancel before your renewal date, keeping access to the end of the paid
            period. All fees are non-refundable, and annual plans are prepaid for their full term. A Price Lock
            Guarantee keeps your rate while your subscription is unbroken; any change takes effect at the next
            billing cycle with email or in-app notice, and no advance notice period is stated. After cancelling,
            your data is read-only for 30 days and then permanently deleted, so export it first. Disputes go to
            binding individual arbitration under Georgia law, with a 30-day opt-out. Our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            compares these clauses across vendors.
          </p>

          <h2 id="phones">Phone system, texting and AI answering</h2>
          <p>
            Workiz lists its phone system and 2-way texting on all three plans. Its phone page says every call is
            recorded, summarized and searchable, lets you set business hours, a greeting and who rings first,
            masks customer and technician numbers, and tracks each number from lead to job. The pricing FAQ says a
            phone system comes with all plans, while the plan table lists Genius Phone as sold separately with no
            price, so get the phone features in your quote in writing. Its terms bill some call types at
            different per-minute rates and make phone charges non-refundable.
          </p>
          <p>
            QuoteIQ’s ClientHub lets you call and text customers from one business number inside QuoteIQ on Pro,
            Elite and Max, not on Essentials or Beginner. You request a number with three area codes you would
            accept, and QuoteIQ says most numbers are ready within one business day. It does not document call
            recording or a per-minute charge. For AI answering, QuoteIQ’s AI Virtual Call Team is on every plan
            but runs on IQ Credits at 125 credits a minute; top-ups cost $25 for 2,500 credits. Workiz sells
            Genius Answering, an AI agent it calls Jessica that answers calls, emails and texts in English and
            Spanish, separately and without a price. See our{' '}
            <Link href="/guides/contractor-phone-system" className={A}>contractor phone system guide</Link> and{' '}
            <Link href="/guides/ai-answering-service-for-contractors" className={A}>AI answering guide</Link>.
          </p>

          <h2 id="booking-reviews">Online booking and review requests</h2>
          <p>
            <strong>Online booking.</strong> Workiz lists online booking on every plan. Clients choose only from
            available slots, with booking windows and minimum notice you set; new bookings enter as active jobs or
            as pending leads for review, you can require full or partial payment at booking, and slots and
            services sync with your Google Business Profile. QuoteIQ splits intake by plan: Pro adds a website
            contact form, and InstaSchedule lets a customer pick an open time from your calendar after accepting
            an estimate, with the booking held in a Schedule Request tab to approve, decline or reschedule. Its
            pricing page lists InstaSchedule on Elite, and the help article says Elite and Max. See our{' '}
            <Link href="/guides/online-booking-software-for-contractors" className={A}>online booking guide</Link>.
          </p>
          <p>
            <strong>Reviews.</strong> QuoteIQ’s Review Multiplier redirects customers to your review link right
            after they pay an invoice, on every plan. Connecting your Google Business Profile shows Google reviews
            in its Review Hub, where you can reply with AI help, on every paid plan. Automated email and SMS
            review requests are on Elite and Max only; its pricing page lists “Google Business Profile reviews” on
            Essentials without that split, so ask which parts your plan gets. Workiz’s Reputation Manager, “for
            managing and growing your Google reviews”, sits inside Genius Marketing, which its pricing page sells
            separately without a price while its feature page says it is ready from day one of the trial. See our{' '}
            <Link href="/guides/contractor-review-management-software" className={A}>review management guide</Link>.
          </p>

          <h2 id="recurring-payments">Recurring billing, payments and financing</h2>
          <p>
            QuoteIQ’s window cleaning page lists card on file billing on every plan, and its mosquito page
            describes season programs with a recurring invoice. Workiz puts service plans on Ultimate only; its
            service plans page says enrolled clients’ plans “automatically schedule visits and generate invoices”
            at the billing interval you set, but does not mention charging a saved card automatically, so ask for
            a demo of it. See our{' '}
            <Link href="/guides/recurring-billing-software-for-service-businesses" className={A}>recurring billing guide</Link>.
          </p>
          <p>
            On fees, QuoteIQ’s Payments Terms (version 2.2) list 3.9% plus $0.30 per transaction, deducted before
            payout, through Whop for new accounts or Stripe for legacy accounts; ACH is listed without a rate, and
            dispute charges may apply without amounts. Workiz Pay rates are not on Workiz’s website; Tap to Pay
            needs no card reader and is free to set up, and the terms charge a non-refundable $25 for each
            chargeback. For customer financing, Workiz lists Wisetack and Sunbit on every plan, with offers from
            0% to 35.9% APR based on credit and plans from 3 months to 10 years. QuoteIQ lists financing on every
            plan and says it is not the lender; its pricing page names Stripe or Whop buy now, pay later methods,
            while its help center names Affirm, Klarna and Afterpay. Neither publishes what the business pays per
            financed job. See our{' '}
            <Link href="/guides/contractor-financing-software" className={A}>contractor financing guide</Link>.
          </p>

          <h2 id="field">QuickBooks, field tools and trade fit</h2>
          <p>
            Workiz’s QuickBooks page names QuickBooks Online and Desktop on every plan, with data flowing one way
            to QuickBooks, while its invoicing page calls the sync two-way. QuoteIQ lists QuickBooks Online from
            Pro and does not list Desktop. See{' '}
            <Link href="/quickbooks" className={A}>FSM software that works with QuickBooks</Link>.
          </p>
          <p>
            In the field, Workiz lists team location and Linxup fleet tracking on every plan and says techs can
            update job details offline, synced later. QuoteIQ puts route optimization and EmployeeHub, which tracks
            location from the phone only while an employee is clocked in, on Elite; our sources do not document
            general offline use for QuoteIQ. QuoteIQ leans toward exterior and route work: satellite measuring on
            Beginner, chemical tracking that stores product, EPA registration number, rate and applicator license
            on Pro, and trades from lawn care, landscaping and pressure washing to pest control. Workiz has lawn
            care and landscaping pages too, and keeps service plans and equipment tracking on Ultimate. For more
            than one location, Workiz documents parent and child accounts with cross-location reports (its pricing
            page lists franchise management on Ultimate, while the multi-location page names no plan); QuoteIQ’s
            Max adds crew management and a Sales Team Tracker, and our sources document no multi-location feature
            for it. See
            our <Link href="/by-industry/landscaping" className={A}>landscaping software</Link> guide.
          </p>

          <h2 id="trials">Trying them first</h2>
          <p>
            Workiz offers a 7-day free trial with no credit card, and its terms say fees become due when the trial
            ends. QuoteIQ offers 14 days on every plan but needs a card, converts to a paid plan unless you cancel,
            and ends the trial at once if you upgrade or downgrade during it. A QuoteIQ trial unlocks only the
            plan you choose, so start on the plan whose features you need to test. Our{' '}
            <Link href="/guides/field-service-software-free-trial" className={A}>free trial guide</Link> compares
            trial terms.
          </p>

          <h2 id="which-to-choose">Which should you choose?</h2>
          <ul>
            <li><strong>You want a price before you talk to sales:</strong> QuoteIQ, which publishes every plan, the extra-user price and its card fee.</li>
            <li><strong>You want to avoid a 12-month term:</strong> QuoteIQ bills month to month or yearly; Workiz’s standard term is 12 months, renewing.</li>
            <li><strong>Phone, texting and online booking on the entry plan:</strong> Workiz lists all three on Standard; on QuoteIQ, calling and texting start on Pro and self-booking on Elite.</li>
            <li><strong>A solo operator on a tight budget:</strong> QuoteIQ Essentials at $29.99 a month covers estimates, invoices, card on file billing and a review link.</li>
            <li><strong>QuickBooks Desktop:</strong> Workiz names it; QuoteIQ lists QuickBooks Online only, from Pro.</li>
            <li><strong>Lawn, pest or mosquito programs with chemical records:</strong> QuoteIQ documents chemical tracking from Pro; we found none documented for Workiz.</li>
            <li><strong>Maintenance agreements or several locations:</strong> Workiz Ultimate, by quote.</li>
          </ul>
          <p>
            Looking wider? See <Link href="/compare/workiz-alternatives" className={A}>Workiz alternatives</Link>,{' '}
            <Link href="/compare/quoteiq-alternatives" className={A}>QuoteIQ alternatives</Link>,{' '}
            <Link href="/compare/workiz-vs-markate" className={A}>Workiz vs Markate</Link>,{' '}
            <Link href="/compare/markate-vs-quoteiq" className={A}>Markate vs QuoteIQ</Link>,{' '}
            <Link href="/compare/jobber-vs-quoteiq" className={A}>Jobber vs QuoteIQ</Link>,{' '}
            <Link href="/compare/kickserv-vs-quoteiq" className={A}>Kickserv vs QuoteIQ</Link>,{' '}
            <Link href="/compare/service-autopilot-vs-quoteiq" className={A}>Service Autopilot vs QuoteIQ</Link> and{' '}
            <Link href="/compare/housecall-pro-vs-workiz" className={A}>Housecall Pro vs Workiz</Link>.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: Workiz vs QuoteIQ">
            The split is how you buy features. QuoteIQ posts every tier, from $29.99 for one user to $699.99 for
            20, with $25 extra users and no fixed term, but its phone, client portal and QuickBooks Online start on
            Pro and self-booking and automated review requests on Elite. Workiz quotes every plan on a standard
            12-month renewing term with up to 10% yearly increases, and in return lists a phone system, texting,
            online booking and financing on every plan. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains why we show only prices vendors
            publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/pricing/workiz" className="text-orange-600 hover:text-orange-800">Workiz pricing →</Link>
            <Link href="/pricing/quoteiq" className="text-orange-600 hover:text-orange-800">QuoteIQ pricing →</Link>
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
