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
 * /compare/housecall-pro-vs-quoteiq: targets "housecall pro vs quoteiq" and "quoteiq vs housecall
 * pro". No GSC data for this topic yet.
 *
 * Housecall Pro facts reuse the site's verified pages only: /pricing/housecall-pro (pricing page,
 * payment help article and QuickBooks page, 2026-10-24) and /compare/housecall-pro-vs-tradify,
 * /housecall-pro-vs-servicem8 and /housecall-pro-vs-service-fusion (pricing page and plan data
 * 2026-11-19; help center 2026-11-17 to 2026-11-24; HVAC page 2026-11-20; pest control page
 * 2026-07-08). www.housecallpro.com and help.housecallpro.com were not refetched. QuoteIQ facts
 * reuse /pricing/quoteiq and the b23 research notes: pricing page, help center "QuoteIQ Pricing
 * Plans 2026", Terms & Conditions (last updated November 6, 2026), Payments Terms of Service
 * (version 2.2) and home page, all checked 2026-11-28. QuoteIQ prints "$" with no currency code;
 * stated once.
 * Conflicts, stated on the page: Housecall Pro QuickBooks Desktop plan (October QuickBooks page
 * names no plan, November plan data lists it on Essentials; newer used, flagged "confirm"); QuoteIQ
 * Max users (20 for new subscriptions, 200 kept by Max subscribers from before October 2026);
 * QuoteIQ financing providers (pricing page: Stripe or Whop; help center: Affirm, Klarna and
 * Afterpay). Not used: QuoteIQ's countdown offer and promo code, Housecall Pro introductory offers,
 * Housecall Pro add-on prices it does not publish, HVAC package prices, CSR AI cost (help articles
 * disagree), Housecall Pro refund terms and governing law (not in our sources), QuoteIQ offline use,
 * ACH rate, dispute fees and payout timing (not stated), ratings, third-party listings and any
 * vendor's claims about the other. Team-size totals are arithmetic on published prices. No new URLs
 * fetched. Nothing tested hands-on.
 */

const PATH = '/compare/housecall-pro-vs-quoteiq'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Housecall Pro vs QuoteIQ (2026): User Caps and Extra-User Costs'
const DESCRIPTION =
  'Housecall Pro caps users at 1, 5 or 8, with $35 per extra on MAX; QuoteIQ bundles 1 to 20 users, $25 per extra. Team costs, add-ons, card fees, terms.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/housecall-pro-vs-quoteiq',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'Housecall Pro vs QuoteIQ', href: PATH },
]

const rows: { feature: string; hcp: string; qiq: string }[] = [
  { feature: 'Users included', hcp: 'Basic 1 user, Essentials up to 5, MAX up to 8', qiq: 'Essentials 1, Beginner 2, Pro 4, Elite 10, Max 20; only people with logins count' },
  { feature: 'Adding a user past the cap', hcp: '$35 a month per user over 8, on MAX only; no extra-user price published for Basic or Essentials', qiq: '$25 per additional user a month on any paid plan, up to 100 extra users, billed monthly' },
  { feature: 'Plan prices', hcp: 'Basic $59, Essentials $149, MAX $299 a month billed annually; $79, $189 and $329 month to month', qiq: 'Essentials $29.99, Beginner $99.99, Pro $199.99, Elite $299.99, Max $699.99 a month' },
  { feature: 'Annual billing', hcp: 'Lower monthly rate on every plan: $708, $1,788 or $3,588 a year', qiq: '12 months for the price of 10: $299.99 to $6,999.99 a year; annual plans prepaid and non-refundable' },
  { feature: 'Trial', hcp: '14 days with MAX features, no credit card; data kept if the trial expires', qiq: '14 days on the plan you pick, card required; converts to paid unless cancelled; upgrading ends the trial' },
  { feature: 'Contract and renewal', hcp: 'Says it does not require long-term contracts; refund terms not documented in our sources', qiq: 'Month to month, no cancellation fees; renews automatically; fees non-refundable; Georgia law and arbitration' },
  { feature: 'QuickBooks', hcp: 'QuickBooks Online from Essentials; plan data lists Desktop on Essentials too (confirm)', qiq: 'QuickBooks Online from Pro; Desktop not documented' },
  { feature: 'Routing and GPS', hcp: 'Routes and employee GPS from Essentials; Optimize by Drive Time on MAX; vehicle GPS via Force $20 a vehicle a month', qiq: 'Route optimization and EmployeeHub with GPS tracking on Elite' },
  { feature: 'Online booking and quoting', hcp: 'Online booking, estimates and price book on Basic; sales proposal tool on MAX', qiq: 'Estimates and price book on Essentials; customer self-quoting and booking (InstaQuote, InstaSchedule) on Elite' },
  { feature: 'Phones and AI answering', hcp: 'Voice from $45 (call tracking) or $65 (VoIP) plus overages; CSR AI listed as an add-on without a price', qiq: 'AI Virtual Call Team on every plan, 125 IQ Credits a minute; in-app calling and texting from Pro' },
  { feature: 'Other priced add-ons', hcp: 'Tap to Pay on Mobile $5 per active device a month; Payroll, Websites and others listed without prices', qiq: 'IQ Credit top-ups from $25 for 2,500; AI Website Builder $34.99 below Max; storage from $9.99; setup from $299.99' },
  { feature: 'Card and bank fees', hcp: '2.59% in person, 2.99% online invoice, 3.49% keyed, saved or Amex; ACH 1%; instant payout +1%', qiq: '3.9% + $0.30 per transaction through Whop (new accounts) or Stripe (legacy); ACH listed with no rate' },
  { feature: 'Trade focus', hcp: 'Home services, with a separate, higher-priced HVAC package and a pest control page', qiq: 'Home service contractors, from lawn care, pressure washing and window cleaning to pest control, HVAC and roofing' },
  { feature: 'Data when you leave', hcp: 'Admins can export Customers and Jobs lists, sent by email', qiq: 'Export on all plans; data kept read-only for 30 days after cancelling, then deleted' },
]

const teamCosts: { team: string; hcp: string; qiqLow: string; qiqQbo: string }[] = [
  { team: '1 user', hcp: 'Basic $59 ($79 month to month); Essentials $149 for QuickBooks Online', qiqLow: 'Essentials $29.99', qiqQbo: 'Pro $199.99' },
  { team: '2 users', hcp: 'Essentials $149 ($189); no second-user price on Basic', qiqLow: '$29.99 + $25 = $54.99', qiqQbo: 'Pro $199.99' },
  { team: '3 users', hcp: 'Essentials $149 ($189)', qiqLow: '$29.99 + (2 × $25) = $79.99', qiqQbo: 'Pro $199.99' },
  { team: '5 users', hcp: 'Essentials $149 ($189)', qiqLow: '$29.99 + (4 × $25) = $129.99', qiqQbo: 'Pro $199.99 + $25 = $224.99' },
  { team: '6 users', hcp: 'MAX $299 ($329); no sixth-user price on Essentials', qiqLow: '$29.99 + (5 × $25) = $154.99', qiqQbo: 'Pro $199.99 + (2 × $25) = $249.99' },
  { team: '8 users', hcp: 'MAX $299 ($329)', qiqLow: '$29.99 + (7 × $25) = $204.99', qiqQbo: 'Elite $299.99' },
  { team: '10 users', hcp: 'MAX $299 + (2 × $35) = $369', qiqLow: '$29.99 + (9 × $25) = $254.99', qiqQbo: 'Elite $299.99' },
  { team: '20 users', hcp: 'MAX $299 + (12 × $35) = $719', qiqLow: '$29.99 + (19 × $25) = $504.99', qiqQbo: 'Elite $299.99 + (10 × $25) = $549.99' },
]

const faqs = [
  {
    question: 'Is QuoteIQ cheaper than Housecall Pro?',
    answer:
      'On published prices it depends on QuickBooks. Without it, QuoteIQ is cheaper: $29.99 a month for one user against $59 for Housecall Pro Basic billed annually, and $129.99 for five users (Essentials plus four $25 logins) against $149. With QuickBooks Online, Housecall Pro Essentials at $149 for up to 5 users beats QuoteIQ Pro at $199.99 for 4 or $224.99 for 5. At six or seven users QuoteIQ Pro plus logins is cheaper than Housecall Pro MAX at $299, and past eight QuoteIQ stays cheaper. That is arithmetic, not a quote.',
  },
  {
    question: 'How do the two count users?',
    answer:
      'Both bundle a set number of users into each plan price. Housecall Pro caps Basic at 1 user, Essentials at 5 and MAX at 8, and publishes an extra-user price ($35 a month) only for MAX. QuoteIQ includes 1 to 20 users depending on the plan, counts only people with logins, and sells extra users at $25 a month on any paid plan, up to 100 extra users.',
  },
  {
    question: 'What does a second or sixth user cost on Housecall Pro?',
    answer:
      'Housecall Pro does not publish one. Its pricing page lists $35 a month per extra user on MAX only, so a second user on Basic or a sixth on Essentials may mean moving to the next plan. Ask Housecall Pro before you hire. On QuoteIQ, any extra user on any plan is $25 a month.',
  },
  {
    question: 'Which includes QuickBooks on the cheaper plan?',
    answer:
      'Housecall Pro starts QuickBooks Online sync on Essentials, $149 a month billed annually for up to 5 users; its plan data lists QuickBooks Desktop on Essentials too, while its QuickBooks page names no plan, so confirm it. QuoteIQ starts QuickBooks Online on Pro, $199.99 a month for 4 users, and does not document Desktop.',
  },
  {
    question: 'What are the card fees on a $1,000 invoice?',
    answer:
      'Arithmetic on published rates: Housecall Pro charges $25.90 for a card in person, $29.90 for a card entered on an online invoice, $34.90 for a keyed, saved or American Express card and $10 for a bank (ACH) payment. QuoteIQ’s Payments Terms list 3.9% plus $0.30, so $39.30, and give no ACH rate.',
  },
  {
    question: 'Can I cancel either at any time?',
    answer:
      'Housecall Pro says it does not require long-term contracts; our sources do not record its refund terms, so ask before choosing annual billing. QuoteIQ says plans are month to month with no cancellation fees, but its Terms say subscriptions renew automatically, fees are non-refundable, annual plans are prepaid and non-refundable, and your data is kept read-only for 30 days after cancelling, then deleted.',
  },
]

const sources = [
  { name: 'Housecall Pro pricing (plans, users, MAX extra users, monthly rates, trial, contracts, add-ons, plan data)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'Housecall Pro QuickBooks integration (Online and Desktop)', url: 'https://www.housecallpro.com/quickbooks/', checked: '2026-10-24' },
  { name: 'Housecall Pro help: payment processing options and fees (including Tap to Pay on Mobile)', url: 'https://help.housecallpro.com/en/articles/2046930-housecall-pro-payment-processing-options', checked: '2026-11-20' },
  { name: 'Housecall Pro help: Instapay FAQ', url: 'https://help.housecallpro.com/en/articles/1801050-instapay-faq', checked: '2026-11-20' },
  { name: 'Housecall Pro help: Voice FAQs (pricing)', url: 'https://help.housecallpro.com/en/articles/6666356-voice-faqs', checked: '2026-11-21' },
  { name: 'Housecall Pro help: CSR AI overview', url: 'https://help.housecallpro.com/en/articles/9740104-csr-ai-overview', checked: '2026-11-24' },
  { name: 'Housecall Pro help: vehicle GPS tracking (Force, $20 per vehicle a month)', url: 'https://help.housecallpro.com/en/articles/6060351-vehicle-gps-tracking-overview', checked: '2026-11-24' },
  { name: 'Housecall Pro help: Optimize by Drive Time (MAX)', url: 'https://help.housecallpro.com/en/articles/14093813-optimize-by-drive-time', checked: '2026-11-24' },
  { name: 'Housecall Pro help: offline mode on mobile', url: 'https://help.housecallpro.com/en/articles/17032352-offline-mode-on-mobile', checked: '2026-11-17' },
  { name: 'Housecall Pro help: import and export jobs and customers', url: 'https://help.housecallpro.com/en/articles/6797101-how-to-import-export-jobs-and-customers', checked: '2026-11-21' },
  { name: 'Housecall Pro HVAC software (separate HVAC package)', url: 'https://www.housecallpro.com/industries/hvac-software/', checked: '2026-11-20' },
  { name: 'Housecall Pro pest control software', url: 'https://www.housecallpro.com/industries/pest-control-software/', checked: '2026-07-08' },
  { name: 'QuoteIQ pricing (plans, users, extra users, add-ons, trial, FAQ)', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
  { name: 'QuoteIQ help: QuoteIQ Pricing Plans 2026 (yearly prices, IQ Credits, setup, legacy Max users)', url: 'https://intercom.help/quoteiq/en/articles/16152075-quoteiq-pricing-plans-2026', checked: '2026-11-28' },
  { name: 'QuoteIQ Terms & Conditions (last updated November 6, 2026)', url: 'https://myquoteiq.com/terms-conditions/', checked: '2026-11-28' },
  { name: 'QuoteIQ Payments Terms of Service (version 2.2)', url: 'https://myquoteiq.com/quoteiq-payments-terms-of-service/', checked: '2026-11-28' },
  { name: 'QuoteIQ home (trades served)', url: 'https://myquoteiq.com/', checked: '2026-11-28' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function HousecallProVsQuoteIQPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/housecall-pro-vs-quoteiq"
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
            Housecall Pro vs QuoteIQ: <span className="text-orange-400">what each extra user costs</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            User caps, team-size costs, add-ons, card fees and terms, from each vendor’s own pages,
            checked November 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="November 2026">
          <p>
            Both put a user cap on each plan, but the caps and the cost of going past them differ.{' '}
            <strong>Housecall Pro</strong> covers 1 user on Basic ($59 a month billed annually), up to 5 on
            Essentials ($149) and up to 8 on MAX ($299), and publishes an extra-user price, $35 a month, only for
            MAX. <strong>QuoteIQ</strong> covers 1 to 20 users across five plans from $29.99 to $699.99 a month
            and adds any extra login for $25 a month on any plan. Without accounting sync, QuoteIQ costs less
            at every team size we worked out. If you need QuickBooks Online, Housecall Pro Essentials ($149 for
            up to 5 users) undercuts QuoteIQ Pro ($199.99 for 4), and from six users QuoteIQ costs less or about
            the same. Housecall Pro has lower card fees (from 2.59%, ACH 1%) than QuoteIQ’s 3.9% plus $0.30.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Housecall Pro vs QuoteIQ at a glance</h2>
          <p className={SUB}>
            Documented capabilities and published prices only, not a hands-on test or a score. Housecall Pro
            states USD; QuoteIQ prints “$” with no currency code. Sources and check dates are at the end of this
            page.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">Housecall Pro</th>
                  <th scope="col" className="p-3.5">QuoteIQ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.hcp}</td>
                    <td className="p-3.5">{r.qiq}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="user-caps">How each one counts users</h2>
          <p>
            Housecall Pro sells three plans with fixed caps: Basic for 1 user, Essentials for up to 5 and MAX for
            up to 8. Its pricing page lists $35 a month for each user over 8 on MAX and lists no extra-user price
            for Basic or Essentials. So the bill stays flat inside a plan, then steps up: a second person on Basic
            or a sixth on Essentials has no published price and may mean the next plan. Full detail is in our{' '}
            <Link href="/pricing/housecall-pro" className={A}>Housecall Pro pricing</Link> guide.
          </p>
          <p>
            QuoteIQ sells five plans, each with a set number of users: Essentials 1, Beginner 2, Pro 4, Elite 10
            and Max 20. It counts only people with logins and charges “$25 per additional user per month, on any
            paid plan, up to 100 extra users,” billed monthly and separately from the plan. That means you can
            stay on a lower plan and pay for logins instead of upgrading, as long as that plan has the features
            you need. QuoteIQ’s help center says Max subscribers from before October 2026 keep 200 users, while
            new Max subscriptions include 20. See{' '}
            <Link href="/pricing/quoteiq" className={A}>QuoteIQ pricing</Link>.
          </p>

          <h2 id="team-costs">Monthly cost by team size</h2>
          <p>
            Arithmetic on published prices, before add-ons, IQ Credit top-ups and card fees. Housecall Pro figures
            use its annual-billing rates (month-to-month in brackets); its pricing page does not say whether the
            $35 extra-user rate differs by billing term, so treat those rows as estimates to confirm. QuoteIQ
            figures are its monthly prices. QuoteIQ allows extra users on any plan, so its lowest total adds logins
            to Essentials, which lacks QuickBooks, job costing and route optimization; the last column uses the
            cheapest QuoteIQ setup with QuickBooks Online.
          </p>
        </div>

        <div className="mt-4 overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
          <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th scope="col" className="p-3.5">Team</th>
                <th scope="col" className="p-3.5">Housecall Pro, billed annually (QuickBooks Online from Essentials)</th>
                <th scope="col" className="p-3.5">QuoteIQ lowest total (Essentials plus extra users)</th>
                <th scope="col" className="p-3.5">QuoteIQ with QuickBooks Online (Pro or Elite plus extra users)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
              {teamCosts.map((r) => (
                <tr key={r.team} className="align-top">
                  <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.team}</th>
                  <td className="p-3.5">{r.hcp}</td>
                  <td className="p-3.5">{r.qiqLow}</td>
                  <td className="p-3.5">{r.qiqQbo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="prose-body mt-8">
          <p>
            The pattern depends on accounting. If you do not need a QuickBooks sync, QuoteIQ Essentials plus $25
            logins costs less than Housecall Pro at every size in the table. If you do, Housecall Pro Essentials
            holds one to five people for $149 with QuickBooks Online, routes and employee GPS, against $199.99 to
            $224.99 on QuoteIQ Pro. At six and seven users Housecall Pro must move to MAX ($299), so QuoteIQ Pro
            plus logins is cheaper; at eight the two meet ($299 against $299.99). Past eight, every Housecall Pro
            user adds $35 while QuoteIQ Elite already includes 10 and adds $25 after that, so the gap widens with
            each hire.
          </p>

          <h2 id="billing">Annual billing and trials</h2>
          <p>
            Housecall Pro’s annual billing lowers the monthly rate on every plan: Basic is $708 a year against
            $948 month to month, Essentials $1,788 against $2,268 and MAX $3,588 against $3,948. QuoteIQ’s yearly
            billing is 12 months for the price of 10: $299.99, $999.99, $1,999.99, $2,999.99 and $6,999.99 from
            Essentials to Max. Extra users on QuoteIQ stay on monthly billing.
          </p>
          <p>
            Both have a 14-day trial, but they work differently. Housecall Pro’s trial gives MAX features with no
            credit card and keeps your data if it expires. QuoteIQ’s trial needs a card, unlocks only the plan you
            chose, converts to a paid plan unless you cancel, and ends at once if you upgrade or downgrade during
            it. Pick the QuoteIQ plan you expect to keep before you start.
          </p>

          <h2 id="add-ons">Add-ons and metered extras</h2>
          <p>
            Housecall Pro prices a few add-ons in its help center: vehicle GPS through Force at $20 per vehicle a
            month, Voice from $45 a month for call tracking or $65 for VoIP plus overages, and Tap to Pay on
            Mobile at $5 per active device a month. Its pricing page lists CSR AI, Payroll, Websites, Campaigns
            and others without prices, and its help articles disagree on what CSR AI costs, so get add-on prices
            in writing. A separate, higher-priced HVAC package also exists.
          </p>
          <p>
            QuoteIQ meters its AI features with IQ Credits: plans include 500 to 8,000 a month, they reset each
            billing cycle and do not roll over, and top-ups start at 2,500 credits for $25. The AI Virtual Call
            Team uses 125 credits a minute, so an hour of AI call answering uses 7,500 credits, more than Elite’s
            allowance. Other priced extras: the AI Website Builder at $34.99 a month below Max (included on Max),
            extra storage from $9.99 a month and optional Done For You setup at $299.99 or $999.99.
          </p>

          <h2 id="payments">Card fees, bank payments and financing</h2>
          <p>
            Housecall Pro charges 2.59% for cards in person, 2.99% for cards entered on an online invoice, 3.49%
            for keyed, saved, American Express and commercial cards, and 1% for bank (ACH) payments; instant
            payout adds 1%. QuoteIQ’s Payments Terms list 3.9% plus $0.30 per transaction, deducted before payout,
            through Whop for new accounts or Stripe for legacy accounts. They list ACH as a method but give no
            rate, and say dispute and reserve charges may apply without amounts. On a $1,000 invoice paid online,
            that is $29.90 on Housecall Pro against $39.30 on QuoteIQ.
          </p>
          <p>
            Both offer customer financing. Housecall Pro’s starts at 3.9%. QuoteIQ’s two pages disagree on the
            providers: the pricing page names Stripe or Whop buy now, pay later methods, while the help center
            names Affirm, Klarna and Afterpay. Ask QuoteIQ which applies to your account.
          </p>

          <h2 id="terms">Contracts, renewal and your data</h2>
          <p>
            Housecall Pro’s pricing FAQ says it does not require long-term contracts. The sources we rely on do
            not record its refund terms or governing law, so ask before you prepay a year. Admins can export
            Customers and Jobs lists, which arrive by email.
          </p>
          <p>
            QuoteIQ says all plans are month to month with no contracts and no cancellation fees. Its Terms (last
            updated November 6, 2026) add that subscriptions renew automatically, you must cancel before the
            renewal date, all fees are non-refundable, and annual plans are prepaid and non-refundable. A Price
            Lock Guarantee keeps your rate while the subscription is uninterrupted. After you cancel, data stays
            read-only for 30 days and is then permanently deleted, so export first. Disputes go to binding
            individual arbitration under Georgia law, with a 30-day opt-out. Our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            compares these clauses across vendors.
          </p>

          <h2 id="features">QuickBooks, routing and trade fit</h2>
          <p>
            QuickBooks Online starts on Housecall Pro Essentials ($149, up to 5 users) and on QuoteIQ Pro
            ($199.99, 4 users). Housecall Pro’s plan data lists QuickBooks Desktop on Essentials, while its
            QuickBooks page names no plan, so confirm it; QuoteIQ does not document Desktop. See our{' '}
            <Link href="/quickbooks" className={A}>QuickBooks guide</Link>.
          </p>
          <p>
            Housecall Pro adds routes and employee GPS on Essentials and Optimize by Drive Time on MAX. QuoteIQ
            puts route optimization, GPS tracking and customer self-quoting and booking on Elite, and adds
            satellite measuring on Beginner and chemical tracking on Pro. That plan mix leans toward exterior and
            route work such as lawn care, pressure washing and window cleaning, while Housecall Pro sells a
            separate HVAC package and has a pest control page. See our{' '}
            <Link href="/by-industry/pressure-washing" className={A}>pressure washing software</Link> and{' '}
            <Link href="/by-industry/landscaping" className={A}>landscaping software</Link> guides. Offline use
            on QuoteIQ is not documented in our sources; Housecall Pro’s app is view only offline.
          </p>

          <h2 id="which-to-choose">Which should you choose?</h2>
          <ul>
            <li><strong>Small team that does not need accounting sync:</strong> QuoteIQ Essentials plus $25 logins.</li>
            <li><strong>One to five people who need QuickBooks Online:</strong> Housecall Pro Essentials at $149 billed annually.</li>
            <li><strong>Six to 20 people:</strong> QuoteIQ Pro or Elite plus logins, since $25 logins cost less than moving to MAX and paying $35 per user past 8.</li>
            <li><strong>Lower card fees or ACH at a known rate:</strong> Housecall Pro.</li>
            <li><strong>Satellite measuring, chemical tracking or customer self-booking:</strong> QuoteIQ.</li>
            <li><strong>Trial without a credit card:</strong> Housecall Pro.</li>
          </ul>
          <p>
            Looking wider? See{' '}
            <Link href="/compare/housecall-pro-alternatives" className={A}>Housecall Pro alternatives</Link>,{' '}
            <Link href="/compare/quoteiq-alternatives" className={A}>QuoteIQ alternatives</Link> and{' '}
            <Link href="/compare/jobber-vs-quoteiq" className={A}>Jobber vs QuoteIQ</Link>.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: Housecall Pro vs QuoteIQ">
            Count your logins, then decide whether you need QuickBooks. QuoteIQ adds any login for $25 on any plan,
            so it costs less without accounting sync and for teams of six or more. Housecall Pro Essentials is the
            better value for one to five people who need QuickBooks Online, and its card fees and ACH rate are
            lower. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains why we show only prices
            vendors publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/pricing/housecall-pro" className="text-orange-600 hover:text-orange-800">Housecall Pro pricing →</Link>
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
