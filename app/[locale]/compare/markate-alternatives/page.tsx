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
 * /compare/markate-alternatives: targets "markate alternatives" and "markate competitors". No GSC
 * data for this topic yet. Pricing detail stays on /pricing/markate.
 *
 * Markate facts come only from /pricing/markate and the b26 Markate research notes (pricing page in
 * USD, home page, Terms and Conditions last updated March 2025, two Markate Academy help articles,
 * all checked 2026-11-29). Alternatives come from their /pricing pages: /pricing/jobber
 * (2026-11-03), /pricing/housecall-pro (plans re-checked 2026-11-19), /pricing/quoteiq
 * (2026-11-28), /pricing/kickserv (2026-11-24), /pricing/servicem8 (2026-11-24) and
 * /pricing/gorilladesk (2026-11-25); trade fit from /by-industry/handyman, /by-industry/cleaning and
 * /by-industry/landscaping (2026-11-19 to 2026-11-21); portal and booking facts from
 * /guides/customer-portal-software (2026-11-24 to 2026-11-26); Jobber extra seats, card fees and
 * renewal as already stated on /compare/jobber-vs-markate. No new fetches.
 * Conflicts, all stated on the page: Markate's pricing FAQ says "no contract" while its terms (5.2,
 * 6.4) renew subscriptions automatically, and its FAQ says cancel by emailing support or letting
 * payment lapse while its terms (7.5) say cancel under My Accounts at least 1 day before a billing
 * date; QuoteIQ Max is 20 users for new subscriptions while its help center says pre-October 2026
 * subscribers keep 200; ServiceM8 card fee (3.10% + 30c vs 3.05% + 30c) and cancellation (any time
 * vs 30 days' notice); GorillaDesk Basic extra routes ($50 for routes 2 to 3 and $30 from route 4
 * on the pricing page, $50 per added schedule in the help center; pricing page used); Kickserv does
 * not label whether its shown prices are monthly or annual.
 * Not used: third-party price listings, Markate card rates (not published), Markate route
 * optimization (not documented in our sources), whether the Markate owner login is billed as an
 * employee (not stated; cost rows assume the base covers the owner and say so), Housecall Pro
 * extra-user prices below MAX (not published), GorillaDesk Growth beyond four routes (ask
 * GorillaDesk), QuoteIQ's countdown offer and promo code, ratings, and any vendor's claims about
 * another. Currency: Markate names US dollars; QuoteIQ and GorillaDesk print no currency code, so
 * no currency is labeled for the alternatives. Cost rows are arithmetic on published prices and
 * match headcount only, not features. Nothing tested hands-on.
 */

const PATH = '/compare/markate-alternatives'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Markate Alternatives (2026): 6 Tools vs Per-Employee Pricing'
const DESCRIPTION =
  'Six Markate alternatives compared on how each bills (users, bands, jobs or routes), what is included vs paid add-ons, published prices, card fees and terms.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/markate-alternatives',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'Markate alternatives', href: PATH },
]

type Tool = {
  name: string
  price: string
  model: string
  booking: string
  trade: string
  cards: string
  terms: string
}

const tools: Tool[] = [
  {
    name: 'Markate (for reference)',
    price: '$49.95, or $45.95 billed yearly ($551.40), plus $5 per active employee',
    model: 'One base price per account plus $5 a month per active employee; inactive employees not charged',
    booking: 'Online booking add-on $10 a month; fully branded customer portal add-on $10 a month',
    trade: 'Lists cleaning, pressure washing, window and carpet cleaning, maid and janitorial, handyman, painting, landscaping and tree services',
    cards: 'Not published; payments run through processors such as Square and PayPal at their rates',
    terms: '14 days, no card; FAQ says no contract, terms auto-renew; no refunds; Arizona law',
  },
  {
    name: 'Jobber',
    price: 'Core $29 (1 user) billed annually, $49 no commitment; Connect $99 (1 user), $149 (5 users) billed annually',
    model: 'Plan and user band (1, 5, 10, 15 users); extra seats $29; 16 or more users: contact sales',
    booking: 'Online booking, request forms and client hub on every plan',
    trade: 'Industries list includes cleaning, handyman, landscaping and lawn care',
    cards: '2.9% + 30¢ online; 2.7% + 30¢ Tap to Pay; ACH 1%',
    terms: '14 days of Grow, no card; no-commitment monthly option; annual prepaid non-refundable; plans auto-renew',
  },
  {
    name: 'Housecall Pro',
    price: 'Basic $59 (1 user), Essentials $149 (up to 5), MAX $299 (up to 8) billed annually; $79, $189, $329 month to month',
    model: 'Plan and user limit; $35 per extra user on MAX; no extra-user price published below MAX',
    booking: 'Online booking from Basic; customer portal documented in its help center, plan not named',
    trade: 'Default job templates for home cleaning; route optimization and Recurring Service Plans on MAX',
    cards: '2.59% in person; 2.99% online invoice; 3.49% keyed in; ACH 1%',
    terms: '14-day trial of MAX; pricing FAQ says no long-term contracts',
  },
  {
    name: 'QuoteIQ',
    price: 'Essentials $29.99 (1 user), Beginner $99.99 (2), Pro $199.99 (4), Elite $299.99 (10), Max $699.99 (20)',
    model: 'Users bundled into each plan; $25 per extra user; yearly billing is 12 months for the price of 10',
    booking: 'Client portal from Pro; customer self-quoting and booking (InstaQuote, InstaSchedule) on Elite',
    trade: 'Lists lawn care, landscaping, irrigation, pressure washing and window cleaning, among other trades',
    cards: '3.9% + $0.30 per transaction',
    terms: '14 days, card required; month to month, auto-renews; fees non-refundable',
  },
  {
    name: 'Kickserv',
    price: 'Start $60 (5 users), Run $119 (10 users), Scale $199 (20 users); monthly or annual rate not labeled',
    model: 'Plan with a user cap; page says save 20% with an annual subscription',
    booking: 'Customer Center (plan not stated) where customers request work through a contact form',
    trade: 'Handyman and home improvement page; time and expense tracking from Start',
    cards: '2.9% Tap to Pay; 3.9% card not present; ACH 1% + $0.30',
    terms: '30 days; cancel with written notice, effective at end of term; fees non-refundable; Colorado law',
  },
  {
    name: 'ServiceM8',
    price: 'Free $0 (1 user, 30 jobs); Starter $29 (50 jobs); Growing $79 (150); Premium $149 (500); Premium Plus $349 (1,500+)',
    model: 'By jobs a month; unlimited users on paid plans',
    booking: 'Online booking on every plan, including Free; no client portal described',
    trade: 'Generalist; says it is built for sole traders up to 20 staff; no handyman page',
    cards: '3.10% + 30¢ (payments page) or 3.05% + 30¢ (help center)',
    terms: '14 days; free plan; help center: cancel any time; terms: 30 days’ notice',
  },
  {
    name: 'GorillaDesk',
    price: 'Basic $49, Pro $99, Growth $149 for the first route',
    model: 'Per route (one technician’s schedule); office and crew users free',
    booking: 'Online booking and Customer Portal on Pro',
    trade: 'Pest control software with templates for lawn care, landscaping, cleaning and other trades',
    cards: 'Via Stripe (2.9% + 30¢) or Square (2.9% + 30¢ online)',
    terms: '14 days, no card; no setup fees or contracts; payments not refunded',
  },
]

const cols: { key: keyof Omit<Tool, 'name'>; label: string }[] = [
  { key: 'price', label: 'Published price (per month)' },
  { key: 'model', label: 'How it charges' },
  { key: 'booking', label: 'Online booking and portal' },
  { key: 'trade', label: 'Cleaning, handyman and lawn fit (documented)' },
  { key: 'cards', label: 'Card fees' },
  { key: 'terms', label: 'Trial and terms' },
]

const costs: { tool: string; solo: string; five: string; ten: string }[] = [
  {
    tool: 'Markate',
    solo: '$49.95 monthly; $45.95 billed yearly',
    five: '$49.95 + (4 × $5) = $69.95 monthly; $65.95 billed yearly',
    ten: '$49.95 + (9 × $5) = $94.95 monthly; $90.95 billed yearly',
  },
  {
    tool: 'Jobber',
    solo: 'Core: $29 billed annually, $49 no commitment',
    five: 'Connect, 5-user band: $149 billed annually, $199 no commitment',
    ten: 'Connect, 10-user band: $229 billed annually, $299 no commitment',
  },
  {
    tool: 'Housecall Pro',
    solo: 'Basic: $59 billed annually, $79 month to month',
    five: 'Essentials (up to 5): $149 billed annually, $189 month to month',
    ten: 'MAX (8 users) + (2 × $35) = $369 billed annually',
  },
  {
    tool: 'QuoteIQ',
    solo: 'Essentials: $29.99',
    five: 'Essentials + 4 extra users: $129.99; Pro + 1 extra user (QuickBooks Online): $224.99',
    ten: 'Essentials + 9 extra users: $254.99; Elite (10 users, route optimization): $299.99',
  },
  {
    tool: 'Kickserv',
    solo: 'Start (5 users): $60',
    five: 'Start (5 users): $60',
    ten: 'Run (10 users): $119',
  },
  {
    tool: 'ServiceM8',
    solo: 'Free: $0 (30 jobs); Starter: $29 (50 jobs)',
    five: 'Set by jobs, not people: $29 (50 jobs), $79 (150) or $149 (500)',
    ten: 'Same as five people: priced by jobs',
  },
  {
    tool: 'GorillaDesk',
    solo: '1 route: Basic $49, Pro $99',
    five: 'Set by routes: 1 route $49 or $99; 2 routes $99 or $149 (Basic or Pro)',
    ten: '4 routes: Basic $179, Pro $249',
  },
]

const faqs = [
  {
    question: 'What is the best Markate alternative?',
    answer:
      'It depends on how your business counts. Jobber and Housecall Pro suit owners who want online booking in the base plan and published card rates, priced by user band or user limit. QuoteIQ bundles users into plans and leans toward lawn, landscaping and exterior cleaning. Kickserv covers up to 5 users for $60 and has a handyman page. ServiceM8 suits busy small teams that want unlimited users priced by jobs, and GorillaDesk suits route work with a large office team, since only routes are billed.',
  },
  {
    question: 'Is there a cheaper alternative to Markate?',
    answer:
      'For one person, yes: Jobber Core is $29 a month billed annually, QuoteIQ Essentials is $29.99 and ServiceM8 Free is $0 for 30 jobs a month, against Markate’s $45.95 billed yearly. For five people, Markate is $69.95 on monthly billing; Kickserv Start at $60 for 5 users is lower (Kickserv does not label whether that is the monthly or annual rate), as are ServiceM8 Starter ($29, 50 jobs) and GorillaDesk Basic ($49) if your job count or routes fit. Add any $10 Markate add-ons you need before comparing. This is arithmetic on published prices, not a quote.',
  },
  {
    question: 'Which alternatives include online booking without an add-on?',
    answer:
      'Jobber lists online booking, request forms and its client hub on every plan from Core. Housecall Pro includes online booking from Basic, and ServiceM8 includes it on every plan, including Free. GorillaDesk puts online booking and its Customer Portal on Pro ($99 for the first route), and QuoteIQ puts customer self-booking on Elite ($299.99). Markate sells online booking and a fully branded customer portal as add-ons at $10 a month each.',
  },
  {
    question: 'Does any alternative charge per employee like Markate?',
    answer:
      'None charges $5 per person. Jobber sells user bands with extra seats at $29 a month, Housecall Pro lists $35 per extra user on MAX, and QuoteIQ charges $25 per user beyond those included in each plan. Kickserv caps users per plan (5, 10 or 20). ServiceM8 has unlimited users on paid plans and prices by jobs, and GorillaDesk prices by route with office and crew users free.',
  },
  {
    question: 'Which alternatives publish card processing fees?',
    answer:
      'All six do. Jobber lists 2.9% + 30¢ online and 1% for ACH; Housecall Pro 2.59% in person and 2.99% on online invoices; QuoteIQ 3.9% + $0.30; Kickserv 2.9% with Tap to Pay and 3.9% card not present; ServiceM8 3.10% + 30¢ on its payments page or 3.05% + 30¢ in its help center; and GorillaDesk passes through Stripe or Square at 2.9% + 30¢ online. Markate does not publish card rates; payments run through processors such as Square and PayPal at their own rates.',
  },
  {
    question: 'Which alternatives work with QuickBooks Desktop?',
    answer:
      'Kickserv offers QuickBooks Desktop sync for $50 a month, listed on its Run plan, and Housecall Pro’s plan data lists Desktop on Essentials, though its QuickBooks page names no plan. Jobber, QuoteIQ and GorillaDesk list QuickBooks Online (Jobber from Connect, QuoteIQ from Pro, GorillaDesk on Pro), and ServiceM8 connects to QuickBooks Online, Xero and MYOB. Markate includes a QuickBooks integration in its base price but does not say Online or Desktop.',
  },
  {
    question: 'How do the contracts compare with Markate’s?',
    answer:
      'Markate’s pricing FAQ says there is no contract, but its terms renew plans automatically, give no refunds for partly used periods, and ask you to cancel under My Accounts at least 1 day before a billing date. Housecall Pro says it requires no long-term contracts, GorillaDesk says no contracts, and QuoteIQ is month to month but auto-renews. Jobber has a no-commitment option alongside a 1-year commitment and annual prepaid. Kickserv cancels at the end of the current term with written notice, and ServiceM8’s terms ask for 30 days’ notice.',
  },
]

const sources = [
  { name: 'Markate pricing (plans, per-employee fee, yearly billing, add-ons, FAQ)', url: 'https://www.markate.com/pricing', checked: '2026-11-29' },
  { name: 'Markate home (trades served, 14-day trial)', url: 'https://www.markate.com/', checked: '2026-11-29' },
  { name: 'Markate Terms and Conditions (updated March 2025)', url: 'https://www.markate.com/terms-and-conditions', checked: '2026-11-29' },
  { name: 'Markate Academy: how to set up online payments', url: 'https://markate.freshdesk.com/support/solutions/articles/14000146546-how-to-set-up-online-payments', checked: '2026-11-29' },
  { name: 'Jobber pricing (plans, team-size bands, billing options, trial, online booking and client hub, card fees)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-03' },
  { name: 'Jobber help: Manage Team (extra seats)', url: 'https://help.getjobber.com/en/articles/manage-teamhow-to-add-manage-and-deactivate-team-members/', checked: '2026-11-03' },
  { name: 'Jobber help: bank payments (ACH)', url: 'https://help.getjobber.com/hc/en-us/articles/1500004781762-Bank-Payments-ACH', checked: '2026-11-03' },
  { name: 'Jobber help: Tap to Pay', url: 'https://help.getjobber.com/hc/en-us/articles/34647042014615-Tap-to-Pay', checked: '2026-11-03' },
  { name: 'Jobber home (industries list includes cleaning, handyman, landscaping and lawn care)', url: 'https://www.getjobber.com/', checked: '2026-11-21' },
  { name: 'Housecall Pro pricing (plans, users, online booking from Basic, plan data, FAQ)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'Housecall Pro payment processing options (help center)', url: 'https://help.housecallpro.com/en/articles/2046930-housecall-pro-payment-processing-options', checked: '2026-10-24' },
  { name: 'Housecall Pro QuickBooks integration', url: 'https://www.housecallpro.com/quickbooks/', checked: '2026-10-24' },
  { name: 'Housecall Pro help: job templates (home cleaning)', url: 'https://help.housecallpro.com/en/articles/9101271-using-job-templates', checked: '2026-11-21' },
  { name: 'Housecall Pro help: optimize by drive time (MAX)', url: 'https://help.housecallpro.com/en/articles/14093813-optimize-by-drive-time', checked: '2026-11-21' },
  { name: 'Housecall Pro help: using the Customer Portal', url: 'https://help.housecallpro.com/en/articles/8448657-using-the-customer-portal', checked: '2026-11-26' },
  { name: 'QuoteIQ pricing (plans, users, extra users, trial, FAQ)', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
  { name: 'QuoteIQ help: QuoteIQ Pricing Plans 2026 (yearly prices, Max users)', url: 'https://intercom.help/quoteiq/en/articles/16152075-quoteiq-pricing-plans-2026', checked: '2026-11-28' },
  { name: 'QuoteIQ Terms & Conditions (last updated November 6, 2026)', url: 'https://myquoteiq.com/terms-conditions/', checked: '2026-11-28' },
  { name: 'QuoteIQ Payments Terms of Service (version 2.2)', url: 'https://myquoteiq.com/quoteiq-payments-terms-of-service/', checked: '2026-11-28' },
  { name: 'QuoteIQ home (trades served)', url: 'https://myquoteiq.com/', checked: '2026-11-28' },
  { name: 'Kickserv pricing (plans, users, annual saving, trial)', url: 'https://www.kickserv.com/pricing', checked: '2026-11-24' },
  { name: 'Kickserv help: online payment fees', url: 'https://help.kickserv.com/article/92-online-payment-fees', checked: '2026-11-24' },
  { name: 'Kickserv help: ACH payments (1% + $0.30)', url: 'https://help.kickserv.com/article/94-ach-payments', checked: '2026-11-24' },
  { name: 'Kickserv payments integration (Tap to Pay, card not present)', url: 'https://www.kickserv.com/integrations/payments', checked: '2026-11-24' },
  { name: 'Kickserv help: connect to QuickBooks Desktop ($50 a month)', url: 'https://help.kickserv.com/article/8-connect-to-quickbooks-desktop', checked: '2026-11-24' },
  { name: 'Kickserv help: the Customer Center', url: 'https://help.kickserv.com/article/80-the-customer-center', checked: '2026-11-24' },
  { name: 'Kickserv help: how to cancel (data deletion)', url: 'https://help.kickserv.com/article/61-how-do-i-cancel-my-account', checked: '2026-11-24' },
  { name: 'Kickserv Terms of Service (last modified August 21, 2024)', url: 'https://www.kickserv.com/terms', checked: '2026-11-24' },
  { name: 'Kickserv handyman and home improvement', url: 'https://www.kickserv.com/industries/handyman-and-home-improvement', checked: '2026-11-21' },
  { name: 'ServiceM8 pricing (US plans, job limits, online booking on every plan)', url: 'https://www.servicem8.com/us/pricing', checked: '2026-11-24' },
  { name: 'ServiceM8 home (sole traders up to 20 staff, 14-day trial)', url: 'https://www.servicem8.com/us', checked: '2026-11-24' },
  { name: 'ServiceM8 help: what does ServiceM8 cost (no contracts, cancel any time)', url: 'https://support.servicem8.com/help-center/tips-trick-more/more/what-does-servicem8-cost', checked: '2026-11-24' },
  { name: 'ServiceM8 Pay (US rates)', url: 'https://www.servicem8.com/us/servicem8-pay', checked: '2026-11-24' },
  { name: 'ServiceM8 help: card processing fees and payout speed', url: 'https://support.servicem8.com/help-center/servicem8-add-ons/servicem8-pay/servicem8-pay-card-processing-fees-payout-speed', checked: '2026-11-24' },
  { name: 'ServiceM8 help: connect to QuickBooks Online', url: 'https://support.servicem8.com/help-center/servicem8-add-ons/quickbooks/how-do-i-connect-servicem8-to-quickbooks-online', checked: '2026-11-24' },
  { name: 'ServiceM8 Terms of Service (30 days’ notice)', url: 'https://www.servicem8.com/us/terms-of-service', checked: '2026-11-24' },
  { name: 'GorillaDesk pricing (US plans, routes, users, trial, FAQ)', url: 'https://gorilladesk.com/pricing/', checked: '2026-12-02' },
  { name: 'GorillaDesk help: plans and pricing', url: 'https://intercom.help/gorilladesk/en/articles/431660-plans-pricing', checked: '2026-11-25' },
  { name: 'GorillaDesk help: Pro plan features and benefits', url: 'https://intercom.help/gorilladesk/en/collections/1383598-pro-plan-features-benefits-v3', checked: '2026-11-25' },
  { name: 'GorillaDesk help: Stripe FAQs', url: 'https://intercom.help/gorilladesk/en/articles/431652-stripe-faqs', checked: '2026-11-25' },
  { name: 'GorillaDesk help: Stripe vs Square', url: 'https://intercom.help/gorilladesk/en/articles/5342695-stripe-vs-square', checked: '2026-11-25' },
  { name: 'GorillaDesk Terms', url: 'https://gorilladesk.com/terms/', checked: '2026-11-25' },
  { name: 'GorillaDesk home (trade templates, team size)', url: 'https://gorilladesk.com/', checked: '2026-11-25' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'
const TH = 'px-4 py-[14px] text-[12px] font-bold uppercase tracking-[0.06em] text-slate-300 first:pl-[22px]'
const TD = 'px-4 py-[14px] text-[13.5px] text-slate-600 dark:text-slate-300'
const TD1 = 'py-[14px] pl-[22px] pr-4 text-[14px] font-semibold text-slate-900 dark:text-white'

export default function MarkateAlternativesPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/markate-alternatives"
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
            Markate alternatives: <span className="text-orange-400">six tools compared on how they bill and what they include</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            How six field service tools compare with Markate&rsquo;s base price plus $5 per employee on billing
            basis, published prices, online booking, card fees and terms, from each vendor&rsquo;s own pages,
            checked November 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="November 2026">
          <p>
            Markate charges $49.95 a month ($45.95 billed yearly) plus $5 per active employee, and sells online
            booking, a branded customer portal and a business phone number as $10 add-ons. The alternatives
            count differently: <strong>Jobber</strong> by user band (from $29 billed annually) and{' '}
            <strong>Housecall Pro</strong> by user limit (from $59 billed annually), both with online booking in
            the base plan; <strong>QuoteIQ</strong> bundles users into plans from $29.99;{' '}
            <strong>Kickserv</strong> covers 5 users for $60; <strong>ServiceM8</strong> charges by jobs with
            unlimited users; and <strong>GorillaDesk</strong> charges per route with office users free. On
            subscription price alone, Markate costs less than Jobber, Housecall Pro and QuoteIQ at five and ten
            people. Jobber, Housecall Pro and ServiceM8 include online booking in their entry plans, and all six
            alternatives publish card rates, which Markate does not.
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="when">When to look beyond Markate</h2>
          <ul>
            <li><strong>You want online booking and a portal in the base price</strong>: Markate charges $10 a month for each; Jobber, Housecall Pro and ServiceM8 include online booking from their entry plans.</li>
            <li><strong>You want published card rates</strong>: Markate does not publish card rates and runs payments through processors such as Square and PayPal; all six alternatives publish theirs.</li>
            <li><strong>You need route optimization</strong>: our Markate sources do not document it. Jobber has it from Connect, Housecall Pro on MAX, QuoteIQ on Elite and GorillaDesk on Pro.</li>
            <li><strong>You need QuickBooks Desktop specifically</strong>: Markate lists a QuickBooks integration without saying Online or Desktop; Kickserv sells Desktop sync at $50 a month.</li>
          </ul>
          <p>
            If none of these applies, Markate&rsquo;s base price plus $5 per person costs less than Jobber, Housecall
            Pro and QuoteIQ at five and ten people on our arithmetic below; see <Link href="/pricing/markate" className={A}>Markate pricing</Link> for every add-on.
          </p>
        </div>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Markate alternatives compared</h2>
          <p className={SUB}>
            Published prices and documented features only, not a hands-on test or a score. Markate states its
            prices in US dollars, as does GorillaDesk; QuoteIQ prints prices with no currency code. Figures are shown as
            each vendor prints them. Sources and check dates are at the end of this page.
          </p>
          <div className="hidden overflow-x-auto rounded-[18px] border border-slate-200 lg:block dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3">Software</th>
                  {cols.map((c) => <th key={c.key} scope="col" className="p-3">{c.label}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {tools.map((t, i) => (
                  <tr key={t.name} className={i === 0 ? 'bg-slate-50 align-top dark:bg-slate-900/60' : 'align-top'}>
                    <th scope="row" className="p-3 font-semibold text-slate-900 dark:text-white">{t.name}</th>
                    {cols.map((c) => <td key={c.key} className="p-3">{t[c.key]}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3.5 lg:hidden">
            {tools.map((t) => (
              <article key={t.name} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="text-[17px] font-bold text-slate-900 dark:text-white">{t.name}</h3>
                <dl className="mt-2 space-y-2 text-[14px] leading-[1.55]">
                  {cols.map((c) => (
                    <div key={c.key}>
                      <dt className="text-[12px] font-bold uppercase tracking-[0.06em] text-slate-400">{c.label}</dt>
                      <dd className="text-slate-700 dark:text-slate-300">{t[c.key]}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
          <p className="mt-3 text-[13px] text-slate-500 dark:text-slate-400">
            QuoteIQ Max includes 20 users for new subscriptions; its help center says Max subscribers from before
            October 2026 keep 200. Markate&rsquo;s pricing FAQ says to cancel by emailing support or letting
            payment lapse, while its terms say to cancel under My Accounts at least 1 day before a billing date.
          </p>
        </section>

        <section className="mt-12" id="costs">
          <h2 className={H2}>What each costs by team size</h2>
          <p className={SUB}>
            Arithmetic on published monthly prices, before add-ons, texts, phones and card fees. Not a quote, and
            plans are matched on headcount only, not features.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="tnum w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="bg-slate-900">
                  {['Software', '1 person', '5 people', '10 people'].map((h) => (
                    <th key={h} className={TH}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {costs.map((r) => (
                  <tr key={r.tool} className="border-t border-slate-100 align-top dark:border-slate-800">
                    <td className={TD1}>{r.tool}</td>
                    <td className={TD}>{r.solo}</td>
                    <td className={TD}>{r.five}</td>
                    <td className={TD}>{r.ten}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[13px] text-slate-500 dark:text-slate-400">
            Markate does not say whether the owner login is billed as an employee; these rows assume the base
            covers the owner, so add $5 if it does not. Adding Markate&rsquo;s online booking and branded customer
            portal adds $20 a month (five people: $89.95 on monthly billing). Kickserv does not label whether its
            prices are the monthly or annual rate. GorillaDesk Basic is $49, then $50 for routes 2 and 3 and $30
            from route 4 on its pricing page (its help center says $50 per added schedule); Pro is $99 plus $50
            per route. ServiceM8 depends on your monthly job count.
          </p>
        </section>

        <div className="prose-body mt-12">
          <h2 id="alternatives">The alternatives</h2>

          <h3>Jobber</h3>
          <p>
            <strong>What differs:</strong> Jobber prices by plan and user band (1, 5, 10 or 15 users) and
            includes online booking, request forms and its client hub on every plan, from Core at $29 a month
            billed annually for one user. Its industries list includes cleaning, handyman, landscaping and lawn
            care. Route optimization and QuickBooks Online and Xero start on Connect ($99 for one user, $149 for
            5 users, billed annually). It publishes card fees of 2.9% + 30¢ online and 1% for ACH.{' '}
            <strong>Watch for:</strong> Core allows at most one extra seat, extra seats are $29 a month, and
            annual prepaid billing is non-refundable. See{' '}
            <Link href="/pricing/jobber" className={A}>Jobber pricing</Link> and{' '}
            <Link href="/compare/jobber-vs-markate" className={A}>Jobber vs Markate</Link>.
          </p>

          <h3>Housecall Pro</h3>
          <p>
            <strong>What differs:</strong> published plans by user limit: Basic $59 for one user, Essentials $149
            for up to 5 and MAX $299 for up to 8, billed annually ($79, $189 and $329 month to month). Online
            booking is included from Basic, its help center sets up default job templates for home cleaning, and
            QuickBooks Online starts on Essentials (its plan data also lists Desktop there). Its pricing FAQ says
            no long-term contracts. <strong>Watch for:</strong> route optimization and Recurring Service Plans are
            on MAX only, and it publishes an extra-user price ($35) only for MAX. See{' '}
            <Link href="/pricing/housecall-pro" className={A}>Housecall Pro pricing</Link> and{' '}
            <Link href="/compare/housecall-pro-vs-markate" className={A}>Housecall Pro vs Markate</Link>.
          </p>

          <h3>QuoteIQ</h3>
          <p>
            <strong>What differs:</strong> users are bundled into five plans, from Essentials at $29.99 for one
            user to Max at $699.99 for 20, with $25 per extra user and yearly billing at 12 months for the price
            of 10. It lists lawn care, landscaping, irrigation, pressure washing and window cleaning among its
            trades. QuickBooks Online and a client portal start on Pro ($199.99, 4 users); route optimization and
            customer self-booking are on Elite ($299.99, 10 users). <strong>Watch for:</strong> the trial needs a
            card, plans auto-renew month to month, fees are non-refundable, and its payment processing is 3.9% +
            $0.30 per transaction. See <Link href="/pricing/quoteiq" className={A}>QuoteIQ pricing</Link> and{' '}
            <Link href="/compare/kickserv-vs-quoteiq" className={A}>Kickserv vs QuoteIQ</Link>.
          </p>

          <h3>Kickserv</h3>
          <p>
            <strong>What differs:</strong> three plans with a user cap: Start $60 for 5 users, Run $119 for 10 and
            Scale $199 for 20, with a 30-day trial. It has a handyman and home improvement page, time and expense
            tracking and QuickBooks Online from Start, and QuickBooks Desktop sync for $50 a month, listed on Run.
            Customers can view estimates and pay invoices in its Customer Center. <strong>Watch for:</strong> the
            pricing page does not label whether the shown prices are monthly or annual, card-not-present payments
            are 3.9%, and cancelling permanently deletes customer and job records, so export first. See{' '}
            <Link href="/pricing/kickserv" className={A}>Kickserv pricing</Link> and{' '}
            <Link href="/compare/kickserv-vs-quoteiq" className={A}>Kickserv vs QuoteIQ</Link>.
          </p>

          <h3>ServiceM8</h3>
          <p>
            <strong>What differs:</strong> ServiceM8 does not charge per person at all: paid plans have unlimited
            users and are priced by jobs a month, from a free plan for one user and 30 jobs to Starter at $29 for
            50 jobs and Growing at $79 for 150. Online booking and recurring jobs are on every plan, including
            Free, and it connects to QuickBooks Online, Xero and MYOB. <strong>Watch for:</strong> recurring
            cleaning or lawn visits can use up a job allowance quickly, it says it is built for teams up to 20
            staff, it has no handyman page, and its help center says cancel any time while its terms ask for 30
            days&rsquo; notice. See <Link href="/pricing/servicem8" className={A}>ServiceM8 pricing</Link>.
          </p>

          <h3>GorillaDesk</h3>
          <p>
            <strong>What differs:</strong> GorillaDesk charges per route (one technician&rsquo;s schedule), so
            office and crew users are free, and a crew that rides together can share one route. It calls itself
            pest control software but lists templates for lawn care, landscaping and cleaning. Online booking, a
            Customer Portal, route optimization and QuickBooks Online are on Pro ($99 for the first route).{' '}
            <strong>Watch for:</strong> each extra technician on their own schedule adds a route, Growth beyond
            four routes means asking GorillaDesk for a figure, and payments already made are not refunded. See{' '}
            <Link href="/pricing/gorilladesk" className={A}>GorillaDesk pricing</Link> and{' '}
            <Link href="/compare/gorilladesk-alternatives" className={A}>GorillaDesk alternatives</Link>.
          </p>

          <p>
            For trade-specific shortlists, see our{' '}
            <Link href="/by-industry/cleaning" className={A}>cleaning software guide</Link>,{' '}
            <Link href="/by-industry/handyman" className={A}>handyman software guide</Link> and{' '}
            <Link href="/by-industry/landscaping" className={A}>landscaping software guide</Link>. Our{' '}
            <Link href="/guides/customer-portal-software" className={A}>customer portal guide</Link> shows which
            plan includes a portal at each vendor.
          </p>

          <h2 id="switching">Switching checklist</h2>
          <ul>
            <li>Count active employees, office logins, monthly jobs and separate routes, so you can compare per-employee, per-user, per-job and per-route prices fairly.</li>
            <li>List the Markate add-ons you pay for today and check whether each alternative includes them or charges extra.</li>
            <li>Download your Markate data in CSV or PDF before cancelling, as its pricing FAQ advises; its terms say data is kept indefinitely after cancellation unless you email support to request deletion.</li>
            <li>Cancel under My Accounts at least 1 day before your billing date, since Markate&rsquo;s terms give no refunds for partly used periods; its FAQ says add-ons for yearly members are billed yearly.</li>
            <li>Check the new tool&rsquo;s terms before you prepay: annual prepaid is non-refundable at Jobber, and QuoteIQ and Kickserv fees are non-refundable.</li>
          </ul>
          <p>
            Check accounting fit in <Link href="/quickbooks" className={A}>FSM software that works with QuickBooks</Link>,
            read our <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>,
            and compare more options in <Link href="/compare/quoteiq-alternatives" className={A}>QuoteIQ alternatives</Link>{' '}
            and <Link href="/compare/jobber-alternatives" className={A}>Jobber alternatives</Link>.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            Stay with Markate if a low base price plus $5 per person suits your team and you need few add-ons.
            Look at Jobber or Housecall Pro if you want online booking in the base plan and published card rates,
            QuoteIQ for lawn and exterior work with users bundled into plans, Kickserv for a handyman crew of up
            to 5 at $60, ServiceM8 if you want unlimited users priced by jobs, and GorillaDesk if you run routes
            with a large office team.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/pricing/markate" className="text-orange-600 hover:text-orange-800">Markate pricing →</Link>
            <Link href="/compare/jobber-vs-markate" className="text-orange-600 hover:text-orange-800">Jobber vs Markate →</Link>
            <Link href="/compare/housecall-pro-vs-markate" className="text-orange-600 hover:text-orange-800">Housecall Pro vs Markate →</Link>
            <Link href="/by-industry/handyman" className="text-orange-600 hover:text-orange-800">Handyman software →</Link>
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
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
