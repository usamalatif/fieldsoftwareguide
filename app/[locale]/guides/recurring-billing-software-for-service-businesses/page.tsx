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
 * /guides/recurring-billing-software-for-service-businesses: targets "recurring billing software for
 * service businesses", "autopay for service plans", "recurring billing for lawn care / pest control"
 * and "card on file billing software". No GSC data for this topic yet.
 *
 * Scope: getting recurring customers charged automatically (card on file, autopay, subscription
 * billing, recurring invoices) by vendor and plan, the processor each vendor names, and any fee the
 * vendor publishes. Recurring job scheduling lives on /guides/field-service-scheduling-software, HVAC
 * memberships and renewals on /guides/hvac-maintenance-agreement-software, card fees in general on
 * /guides/field-service-invoicing-software.
 *
 * Facts reuse the site's verified pricing, compare, guide and by-industry pages (dates in `sources`)
 * plus new reads on 2026-12-01: GorillaDesk help (automatic payments using invoice frequency; Stripe
 * and Square subscription billing), PestPac accounting and billing feature page, FieldPulse help
 * (recurring billing) and Workiz service plans page. A Service Autopilot client portal guide PDF URL
 * returned only a redirect navigation page (nothing used).
 *
 * Conflicts, all stated on the page: GorillaDesk's invoice-frequency article (dated November 21, 2024)
 * says that autopay is on Basic and Pro, while its subscription billing article and pricing page put
 * Stripe and Square subscription billing on Pro. ServiceM8 lists 3.10% + 30¢ on its payments page and
 * 3.05% + 30¢ in its help center. Markate's help article names Square and PayPal; its terms also name
 * Stripe and Authorize.Net. FieldRoutes' pricing page lists a customer payment portal on both plans
 * while its pest page lists FieldRoutes Payments as an add-on. Service Fusion's pricing page says month
 * to month while its Subscription Agreement auto-renews.
 *
 * Deliberately not used: search snippets (including Service Autopilot help-center and PDF snippets and
 * PestPac blog snippets), Service Fusion's "auto-bills" wording (source page not pinned down), card
 * network or payment compliance rules, surcharging rules, time-limited offers, review sites, Kickserv
 * (no recurring billing documented in our sources) and ServiceTitan memberships (covered on the HVAC
 * maintenance agreement guide). Nothing tested hands-on.
 */

const PATH = '/guides/recurring-billing-software-for-service-businesses'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Recurring Billing Software for Service Businesses: Autopay (2026)'
const DESCRIPTION =
  'Which field service tools charge a card on file automatically for service plans: plan, processor and published fees for 12 tools, from vendor docs.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'guides/recurring-billing-software-for-service-businesses',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'Recurring billing software', href: PATH },
]

type Tool = {
  name: string
  href: string
  plan: string
  how: string
  processor: string
  fees: string
}

const tools: Tool[] = [
  {
    name: 'Housecall Pro',
    href: '/pricing/housecall-pro',
    plan: 'Recurring Service Plans on MAX: $299/month billed annually or $329 month to month (up to 8 users). A paid add-on on some other plans (price not published)',
    how: 'Card on file charged monthly, quarterly, every 6 months or yearly; frequency cannot be changed once a plan is active',
    processor: 'Housecall Pro’s own payments; no outside processor named in our sources',
    fees: '3.49% for keyed or card on file payments; ACH 1% (“may vary based on your specific plan”)',
  },
  {
    name: 'Jobber',
    href: '/pricing/jobber',
    plan: 'Automatic payments from Connect: $99/month billed annually, $139 with no commitment (1 user)',
    how: 'Card or bank account charged automatically, on recurring jobs only; a failed payment is tried once',
    processor: 'Jobber Payments',
    fees: '2.9% + 30¢ card paid online, 1% ACH (US); no separate saved-card rate listed',
  },
  {
    name: 'ServiceM8',
    href: '/pricing/servicem8',
    plan: 'Auto-pay for recurring jobs from Starter: $29/month for 50 jobs, unlimited users (recurring jobs themselves on every plan)',
    how: 'Recurring jobs charged automatically; billing detail beyond that not documented in our sources',
    processor: 'ServiceM8 Pay, which runs on Stripe',
    fees: '3.10% + 30¢ US domestic cards (payments page); 3.05% + 30¢ (help center, current as of September 2024); no US ACH option found',
  },
  {
    name: 'GorillaDesk',
    href: '/pricing/gorilladesk',
    plan: 'Invoice-frequency autopay on Basic ($49) and Pro per a 2024 help article; Stripe and Square subscription billing on Pro ($99 for the first route). Growth ($149) includes Pro features',
    how: 'An invoice repeats on its own schedule and charges the card on file on the invoice date; or a fixed-price subscription at an interval you set',
    processor: 'Stripe or Square (one must be active, with the customer’s card stored)',
    fees: 'Stripe 2.9% + 30¢; Square 2.9% + 30¢ card not present (its 2025 help articles); no GorillaDesk fee on top mentioned',
  },
  {
    name: 'Markate',
    href: '/pricing/markate',
    plan: 'Card on file, recurring work orders and invoices and ACH in the base price: $49.95 USD a month, or $45.95 a month billed yearly; $5.00 per extra active employee',
    how: 'Automatic payments run daily at 12:00 PM, with up to 5 attempts per invoice (help article)',
    processor: 'Square and PayPal (help article); its terms also name Stripe and Authorize.Net',
    fees: 'No card rate published; Markate says it charges no processing fees itself. Square ACH was 1% with a $1 minimum as of March 2024',
  },
  {
    name: 'QuoteIQ',
    href: '/pricing/quoteiq',
    plan: 'Card on file billing on every plan, from Essentials at $29.99/month (1 user); extra users $25 each',
    how: 'Charges a customer’s saved card; season programs with a recurring invoice (mosquito page)',
    processor: 'Whop for new accounts; Stripe for legacy accounts until migrated',
    fees: '3.9% + $0.30 per transaction, deducted before payout; ACH rate not stated',
  },
  {
    name: 'Service Fusion',
    href: '/pricing/service-fusion',
    plan: 'Recurring invoicing on Pro: $552/month billed annually or $649 monthly, unlimited users. Add-on on Starter and Plus (price not published)',
    how: 'Recurring invoices; card on file listed on its payments page. Whether a recurring invoice charges the saved card automatically is not stated in our sources',
    processor: 'Service Fusion Payments, powered by PaySimple',
    fees: '2.90% + $0.30 per card, plus 1.00% when the card is not present; ACH 1.00% capped at $15; $0.75 batch fee per day with transactions',
  },
  {
    name: 'FieldPulse',
    href: '/pricing/fieldpulse',
    plan: 'Quote only, priced by seat; the recurring billing help article names no plan (an admin turns it on)',
    how: 'Invoices weekly, monthly, annually or other intervals, with “Automatically charge a credit card on file” or a payment link; can end after a set number of occurrences',
    processor: 'FieldPulse Payments (an add-on); the help article does not say it is required',
    fees: 'Not published',
  },
  {
    name: 'FieldRoutes',
    href: '/pricing/fieldroutes',
    plan: 'Quote only (Growth and Corporate, priced by active customers). Its pest page lists FieldRoutes Payments as an add-on',
    how: 'AutoPay, batch payments, automatic reminders and a card updater for lost, stolen, expired and closed cards',
    processor: 'FieldRoutes Payments, under a separate processing agreement with you as a sub-merchant',
    fees: 'Not published',
  },
  {
    name: 'PestPac',
    href: '/pricing/pestpac',
    plan: 'Quote only (Essential, Pro, Premium, Platinum); billing and payments in the core platform of every package. Its billing page names no package for autopay',
    how: 'Auto-pay with the card on file “charged automatically after service”; payment plans billed “at the desired frequency”; bulk monthly billing',
    processor: 'WorkWave Payments (card, ACH and contactless)',
    fees: 'Not published: “Processing rates vary based on your business’s annual volume”',
  },
  {
    name: 'Workiz',
    href: '/pricing/workiz',
    plan: 'Service plans on Ultimate only; all plans are “Request pricing”',
    how: 'Plans “automatically schedule visits and generate invoices” at the billing interval you set; automatic card charging not mentioned on its service plans page',
    processor: 'Workiz Pay for payments (the service plans page names none)',
    fees: 'Not published; $25 per chargeback in its terms',
  },
  {
    name: 'Service Autopilot',
    href: '/pricing/service-autopilot',
    plan: 'Invoicing and integrated payments from Startup: $49/month plus a sign-up fee (amount not published), on annual subscription rates',
    how: 'Stored cards that auto-update and invoice charging; autopay enrollment not documented on pages we could read',
    processor: 'Xplor Pay, a sister company under Xplor Technologies',
    fees: 'Not published',
  },
]

const cols: { key: keyof Omit<Tool, 'name' | 'href'>; label: string }[] = [
  { key: 'plan', label: 'Plan and published price' },
  { key: 'how', label: 'How it bills' },
  { key: 'processor', label: 'Processor named' },
  { key: 'fees', label: 'Published fees' },
]

const failed: { vendor: string; what: string }[] = [
  { vendor: 'Jobber', what: '“Automatic payments are only attempted once.” If the charge fails, you collect it yourself.' },
  { vendor: 'FieldPulse', what: 'Retries a failed card payment once right away, then on day 3, day 7 and day 14 while the invoice is unpaid. Later invoices are still created on schedule.' },
  { vendor: 'Markate', what: 'Automatic payments run daily at 12:00 PM, with up to 5 attempts per invoice.' },
  { vendor: 'GorillaDesk', what: 'Subscriptions with failed payments appear on a Failed Subscriptions tab; statuses include Past Due and Incomplete. Retry timing is not described.' },
  { vendor: 'Housecall Pro', what: 'If a plan lapses and is reactivated, payments due while it was inactive do not process automatically.' },
  { vendor: 'FieldRoutes, PestPac, Service Autopilot', what: 'Card updating: FieldRoutes lists a card updater, WorkWave Payments includes an Account Updater with its initial proposed rate, and Service Autopilot says stored cards auto-update.' },
]

const faqs = [
  {
    question: 'What is recurring billing software for a service business?',
    answer:
      'It is the part of a field service tool that charges repeat customers without anyone sending a bill by hand: it stores the customer’s card, then charges it after each visit, on a fixed schedule, or when a recurring invoice comes due. Lawn, pest, pool and cleaning companies use it for weekly, monthly or seasonal service plans.',
  },
  {
    question: 'Which field service software has autopay on the cheapest plan?',
    answer:
      'QuoteIQ lists card on file billing on every plan, from Essentials at $29.99 a month for one user. ServiceM8 adds auto-pay for recurring jobs on Starter at $29 a month for 50 jobs. GorillaDesk’s 2024 help article puts invoice autopay on Basic at $49 a month for the first route, though subscription billing needs Pro at $99. Markate includes card on file and recurring invoices in its $49.95 monthly base price. Processing fees apply on top.',
  },
  {
    question: 'What is the difference between autopay and subscription billing?',
    answer:
      'Autopay usually charges a card on file for each visit or invoice, so the amount follows the work done. Subscription billing charges a fixed amount on a set interval, whatever the visit count. GorillaDesk documents both: invoice-frequency autopay, and Stripe or Square subscriptions on Pro that generate an invoice every time the customer is charged.',
  },
  {
    question: 'What happens when a customer’s card is declined?',
    answer:
      'It depends on the tool. Jobber tries an automatic payment once and does not retry. FieldPulse retries right away and again on days 3, 7 and 14. Markate makes up to 5 attempts per invoice. FieldRoutes, WorkWave Payments (PestPac) and Service Autopilot describe card updating for expired or replaced cards.',
  },
  {
    question: 'Which tools publish the fee for charging a saved card?',
    answer:
      'Housecall Pro lists 3.49% for keyed and card on file payments. QuoteIQ lists 3.9% + $0.30 per transaction, Service Fusion 2.90% + $0.30 plus 1.00% when the card is not present, and GorillaDesk’s help center lists 2.9% + 30¢ through Stripe or Square. Jobber lists 2.9% + 30¢ for online card payments and ServiceM8 3.10% + 30¢. FieldPulse, FieldRoutes, PestPac, Workiz and Service Autopilot do not publish rates.',
  },
  {
    question: 'Can I keep customers’ saved cards if I switch software?',
    answer:
      'Ask before you sign. FieldRoutes says it will not charge to extract payment tokens from FieldRoutes Payments and does it within 10 business days. WorkWave’s Payments FAQ lists $3,000 per token migration request per merchant ID. The other vendors here do not document it in our sources, so customers may need to re-enter cards after a move.',
  },
]

const sources = [
  { name: 'Housecall Pro pricing (Recurring Service Plans on MAX, plan prices)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'Housecall Pro help: payment processing options and fees', url: 'https://help.housecallpro.com/en/articles/2046930-housecall-pro-payment-processing-options', checked: '2026-11-20' },
  { name: 'Housecall Pro help: how to sell a service plan', url: 'https://help.housecallpro.com/en/articles/2921514-how-to-sell-a-service-plan', checked: '2026-11-20' },
  { name: 'Housecall Pro help: service plans FAQs', url: 'https://help.housecallpro.com/en/articles/5485025-service-plans-faqs', checked: '2026-11-20' },
  { name: 'Housecall Pro help: HVAC package overview (normally paid add-ons)', url: 'https://help.housecallpro.com/en/articles/15935808-hvac-package-overview', checked: '2026-11-20' },
  { name: 'Jobber pricing (plans, payment fees)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-20' },
  { name: 'Jobber help: automatic payments', url: 'https://help.getjobber.com/hc/en-us/articles/360036931633-Automatic-Payments', checked: '2026-11-20' },
  { name: 'Jobber help: the Connect plan (automatic payments)', url: 'https://help.getjobber.com/hc/en-us/articles/12296620144919-The-Connect-Plan', checked: '2026-11-20' },
  { name: 'ServiceM8 pricing (plans, auto-pay for recurring jobs from Starter)', url: 'https://www.servicem8.com/us/pricing', checked: '2026-11-24' },
  { name: 'ServiceM8 Pay (US rates, Stripe)', url: 'https://www.servicem8.com/us/servicem8-pay', checked: '2026-11-24' },
  { name: 'ServiceM8 help: card processing fees and payout speed', url: 'https://support.servicem8.com/help-center/servicem8-add-ons/servicem8-pay/servicem8-pay-card-processing-fees-payout-speed', checked: '2026-11-24' },
  { name: 'GorillaDesk pricing (plans, routes, subscription billing on Pro)', url: 'https://gorilladesk.com/pricing/', checked: '2026-11-25' },
  { name: 'GorillaDesk help: automatic payments using invoice frequency', url: 'https://intercom.help/gorilladesk/en/articles/5963697-automatic-payments-using-invoice-frequency', checked: '2026-12-01' },
  { name: 'GorillaDesk help: Stripe and Square subscription billing', url: 'https://intercom.help/gorilladesk/en/articles/8927541-stripe-and-square-subscription-billing', checked: '2026-12-01' },
  { name: 'GorillaDesk help: Pro plan features and benefits', url: 'https://intercom.help/gorilladesk/en/collections/1383598-pro-plan-features-benefits-v3', checked: '2026-11-25' },
  { name: 'GorillaDesk help: Stripe FAQs', url: 'https://intercom.help/gorilladesk/en/articles/431652-stripe-faqs', checked: '2026-11-25' },
  { name: 'GorillaDesk help: Stripe vs Square', url: 'https://intercom.help/gorilladesk/en/articles/5342695-stripe-vs-square', checked: '2026-11-25' },
  { name: 'Markate pricing (plans, included features, USD)', url: 'https://www.markate.com/pricing', checked: '2026-11-29' },
  { name: 'Markate Terms and Conditions (payment tools, updated March 2025)', url: 'https://www.markate.com/terms-and-conditions', checked: '2026-11-29' },
  { name: 'Markate Academy: how to set up online payments (automatic payments)', url: 'https://markate.freshdesk.com/support/solutions/articles/14000146546-how-to-set-up-online-payments', checked: '2026-11-29' },
  { name: 'Markate Academy: how to accept ACH payments via Square', url: 'https://markate.freshdesk.com/support/solutions/articles/14000149804-how-to-accept-ach-payments-via-square-', checked: '2026-11-29' },
  { name: 'QuoteIQ pricing (plans, users)', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
  { name: 'QuoteIQ Payments Terms of Service (version 2.2)', url: 'https://myquoteiq.com/quoteiq-payments-terms-of-service/', checked: '2026-11-28' },
  { name: 'QuoteIQ window cleaning software (card on file billing on every plan)', url: 'https://myquoteiq.com/industries/window-cleaning/', checked: '2026-11-23' },
  { name: 'QuoteIQ mosquito control software (season programs, recurring invoice)', url: 'https://myquoteiq.com/industries/mosquito-control-software/', checked: '2026-11-23' },
  { name: 'Service Fusion pricing (plans, recurring invoicing on Pro, month-to-month FAQ)', url: 'https://www.servicefusion.com/pricing', checked: '2026-11-24' },
  { name: 'Service Fusion help: Service Fusion Payments fees (PaySimple)', url: 'https://servicefusion.zendesk.com/hc/en-us/articles/360058547171-Service-Fusion-Payments-Introduction', checked: '2026-11-24' },
  { name: 'Service Fusion Payments (card on file, payment follow-ups)', url: 'https://www.servicefusion.com/service-fusion-payments', checked: '2026-11-20' },
  { name: 'Service Fusion help: customer service agreement tracking', url: 'https://servicefusion.zendesk.com/hc/en-us/articles/360001110832-Customer-Service-Agreement-Tracking', checked: '2026-11-24' },
  { name: 'Service Fusion Subscription Agreement (auto-renewal)', url: 'https://www.servicefusion.com/subscription-agreement', checked: '2026-11-24' },
  { name: 'FieldPulse help: recurring billing', url: 'https://help.fieldpulse.com/estimates-invoices/recurring/recurring-billing', checked: '2026-12-01' },
  { name: 'FieldPulse Payments', url: 'https://www.fieldpulse.com/features/fieldpulse-payments', checked: '2026-11-20' },
  { name: 'FieldRoutes pricing: Growth and Corporate plans', url: 'https://www.fieldroutes.com/company/pricing', checked: '2026-11-28' },
  { name: 'FieldRoutes payments (AutoPay, card updater)', url: 'https://www.fieldroutes.com/operations-suite/payments', checked: '2026-11-28' },
  { name: 'FieldRoutes pest control software (add-ons)', url: 'https://www.fieldroutes.com/solutions/pest-control-software', checked: '2026-11-28' },
  { name: 'FieldRoutes Terms of Service (payment processing agreement)', url: 'https://www.fieldroutes.com/terms-of-service', checked: '2026-11-28' },
  { name: 'FieldRoutes right to your data (payment token extraction)', url: 'https://www.fieldroutes.com/company/right-to-your-data', checked: '2026-11-28' },
  { name: 'PestPac pricing: Essential, Pro, Premium and Platinum packages (per user, per year, five-user minimum)', url: 'https://www.pestpac.com/pricing', checked: '2026-12-10' },
  { name: 'PestPac accounting, billing and payments features', url: 'https://www.pestpac.com/features/accounting-software', checked: '2026-12-01' },
  { name: 'WorkWave Payments FAQ', url: 'https://www.workwave.com/fintech/faq', checked: '2026-11-29' },
  { name: 'Workiz pricing plans (service plans on Ultimate)', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-11-24' },
  { name: 'Workiz service plans', url: 'https://www.workiz.com/features/service-plans/', checked: '2026-12-01' },
  { name: 'Workiz Terms of Service v1.9 (chargeback fee)', url: 'https://www.workiz.com/terms-and-conditions/', checked: '2026-11-24' },
  { name: 'Service Autopilot pricing (plans, licenses)', url: 'https://www.serviceautopilot.com/pricing/', checked: '2026-11-29' },
  { name: 'Service Autopilot credit card processing (Xplor Pay)', url: 'https://www.serviceautopilot.com/credit-card-processing/', checked: '2026-11-29' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function RecurringBillingSoftwarePage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="guides/recurring-billing-software-for-service-businesses"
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
            Recurring billing software: <span className="text-orange-400">autopay for service plans, by tool and plan</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Twelve field service tools checked against their own pricing pages and help centers: which plan
            charges a card on file automatically, through which processor, and what each vendor says it costs.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            Automatic charging of a saved card often sits on a higher plan than basic invoicing. <strong>QuoteIQ</strong> lists card on file billing on every plan from $29.99 a month,{' '}
            <strong>ServiceM8</strong> adds auto-pay for recurring jobs on Starter ($29), and{' '}
            <strong>Markate</strong> includes card on file and recurring invoices in its $49.95 base price.{' '}
            <strong>Jobber</strong> starts automatic payments on Connect ($99 a month billed annually),{' '}
            <strong>GorillaDesk</strong> puts Stripe or Square subscription billing on Pro ($99 per route), and{' '}
            <strong>Housecall Pro</strong> includes Recurring Service Plans on MAX ($299). FieldPulse, FieldRoutes,
            PestPac, Workiz and Service Autopilot document recurring billing or autopay but publish neither
            prices nor processing rates.
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="three-ways">Three ways tools bill recurring customers</h2>
          <p>
            “Recurring billing” covers three different setups, and the tools here do not all offer the
            same one:
          </p>
          <ul>
            <li>
              <strong>Autopay after each visit.</strong> The card on file is charged when a recurring job is
              done, so the amount follows the work. Jobber’s automatic payments work this way on recurring
              jobs, ServiceM8 offers auto-pay for recurring jobs, and PestPac says the card on file is “charged
              automatically after service”.
            </li>
            <li>
              <strong>A fixed amount on a schedule.</strong> The customer pays the same price every month,
              quarter or season, whatever the visit count. GorillaDesk’s Stripe and Square subscriptions,
              Housecall Pro’s Recurring Service Plans work this way.
            </li>
            <li>
              <strong>Recurring invoices.</strong> The tool creates an invoice on a schedule and either
              charges a saved card or sends a payment link. FieldPulse lets you choose either, GorillaDesk
              can repeat an invoice on its own frequency and charge the card, and Service Fusion and Workiz
              generate recurring invoices.
            </li>
          </ul>
          <p>
            This guide covers only the billing side. Putting the recurring visits on the calendar is in our{' '}
            <Link href="/guides/field-service-scheduling-software" className={A}>field service scheduling software</Link>{' '}
            guide, HVAC memberships with renewals and member pricing in{' '}
            <Link href="/guides/hvac-maintenance-agreement-software" className={A}>HVAC maintenance agreement software</Link>,
            and card fees on one-off invoices in{' '}
            <Link href="/guides/field-service-invoicing-software" className={A}>field service invoicing software</Link>.
          </p>
        </div>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Recurring billing compared by tool</h2>
          <p className={SUB}>
            Documented features and published prices only, not a hands-on test or a ranking. Prices are per
            month as each vendor prints them. Sources and check dates are at the end of this page.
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
                {tools.map((t) => (
                  <tr key={t.name} className="align-top">
                    <th scope="row" className="p-3 font-semibold text-slate-900 dark:text-white">
                      <Link href={t.href} className="hover:text-orange-600">{t.name}</Link>
                    </th>
                    {cols.map((c) => <td key={c.key} className="p-3">{t[c.key]}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3.5 lg:hidden">
            {tools.map((t) => (
              <article key={t.name} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="text-[17px] font-bold text-slate-900 dark:text-white">
                  <Link href={t.href} className="hover:text-orange-600">{t.name}</Link>
                </h3>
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
        </section>

        <div className="prose-body mt-12">
          <h2 id="published-prices">Tools with published prices</h2>

          <h3>QuoteIQ</h3>
          <p>
            QuoteIQ’s window cleaning page lists card on file billing on every plan, so the lowest way in is
            Essentials at $29.99 a month for one user. Its mosquito page describes season programs with a
            recurring invoice. Extra users cost $25 a month each on any paid plan, but Essentials lacks
            QuickBooks Online (Pro), the client portal (Pro) and route optimization (Elite). Its Payments
            Terms name Whop as the processor for new accounts and Stripe for legacy accounts, with the same
            3.9% + $0.30 per transaction either way, deducted before payout. See{' '}
            <Link href="/pricing/quoteiq" className={A}>QuoteIQ pricing</Link>.
          </p>

          <h3>ServiceM8</h3>
          <p>
            ServiceM8 prices by jobs a month. Recurring jobs are on every plan, including Free, but auto-pay
            for recurring jobs starts on Starter at $29 a month for 50 jobs with unlimited users. ServiceM8 Pay runs on Stripe; its
            payments page lists 3.10% + 30¢ for US domestic cards and its help center 3.05% + 30¢ (current as
            of September 2024). Compare it in{' '}
            <Link href="/compare/housecall-pro-vs-servicem8" className={A}>Housecall Pro vs ServiceM8</Link>.
          </p>

          <h3>GorillaDesk</h3>
          <p>
            GorillaDesk charges per route: $49 on Basic, $99 on Pro and $149 on Growth for the first route,
            with five or more routes on Growth priced by asking GorillaDesk. It documents two billing tools,
            and its articles differ on plans. Its invoice-frequency article (dated November 21, 2024) says an
            invoice can repeat “on its own frequency, separate from your job’s frequency” and charge the card
            on file on the invoice date, and that this “is available for the Basic and Pro Plans”. Its
            subscription billing article and pricing page put Stripe and Square subscription billing on Pro:
            you set a price and interval, the default card is charged automatically, and a new invoice is
            generated each time. Both need Stripe or Square active and the customer’s card stored. Its help
            center lists Stripe at 2.9% + 30¢ and Square at 2.9% + 30¢ online. See{' '}
            <Link href="/pricing/gorilladesk" className={A}>GorillaDesk pricing</Link> or{' '}
            <Link href="/compare/gorilladesk-vs-markate" className={A}>GorillaDesk vs Markate</Link>.
          </p>

          <h3>Markate</h3>
          <p>
            Markate prices one base plan, $49.95 USD a month billed monthly or $45.95 a month billed yearly,
            plus $5.00 a month for each active employee on its Team plan. Card on file, recurring work orders
            and invoices, ACH and online payments are all listed in the base price. Its help article says
            automatic payments run daily at 12:00 PM with up to 5 attempts per invoice, and names Square and
            PayPal as its payment integrations; its terms also name Stripe and Authorize.Net. Markate says it
            charges no processing fees of its own, so your processor’s rates apply. See{' '}
            <Link href="/pricing/markate" className={A}>Markate pricing</Link>.
          </p>

          <h3>Jobber</h3>
          <p>
            Jobber has no separate membership module. Automatic payments start on Connect, $99 a month billed
            annually or $139 with no commitment, and they work only on recurring jobs. Jobber charges the
            customer’s card or bank account and says automatic payments are attempted only once. Its pricing
            page lists 2.9% + 30¢ for cards paid online and 1% for ACH in the US, with no separate rate for
            saved cards. See <Link href="/pricing/jobber" className={A}>Jobber pricing</Link> or{' '}
            <Link href="/compare/jobber-vs-quoteiq" className={A}>Jobber vs QuoteIQ</Link>.
          </p>

          <h3>Housecall Pro</h3>
          <p>
            Recurring Service Plans are included on MAX, $299 a month billed annually or $329 month to month
            for up to 8 users. Housecall Pro says Service Plans can be a paid add-on on some plans, without a
            published price. Plans charge a card on file monthly, quarterly, every 6 months or yearly, and the
            frequency cannot be changed once a plan is active. Keyed and card on file payments cost 3.49%, and
            ACH 1%, which Housecall Pro says may vary by plan. See{' '}
            <Link href="/pricing/housecall-pro" className={A}>Housecall Pro pricing</Link>.
          </p>

          <h3>Service Fusion</h3>
          <p>
            Recurring invoicing is included on Pro ($552 a month billed annually, $649 monthly, unlimited users)
            and sold as an add-on on Starter and Plus with no published price. Its help center says the amount
            on a service agreement is for reference only, so billing runs through recurring invoices. Service
            Fusion Payments, powered by PaySimple, lists 2.90% + $0.30 per card, an extra 1.00% when the card
            is not present, ACH at 1.00% capped at $15 and a $0.75 batch fee for each day with transactions.
            Its pricing page says month to month, while its Subscription Agreement says the ordered term
            renews automatically. See <Link href="/pricing/service-fusion" className={A}>Service Fusion pricing</Link>.
          </p>

          <h2 id="quote-only">Quote-only tools</h2>

          <h3>FieldPulse</h3>
          <p>
            FieldPulse documents the most detail on how recurring billing runs. Its help center says recurring
            billing “generates invoices on a schedule you set”, weekly, monthly, annually or at other
            intervals, with a payment option to “Automatically charge a credit card on file” or to include a
            payment link. A schedule can end after a set number of occurrences, for example a season of
            weekly visits, or on a date. An admin has to turn the feature on. FieldPulse is priced by seat
            and publishes no prices or processing rates. See{' '}
            <Link href="/pricing/fieldpulse" className={A}>FieldPulse pricing</Link>.
          </p>

          <h3>FieldRoutes and PestPac</h3>
          <p>
            <strong>FieldRoutes</strong> lists AutoPay, batch payments, automatic reminders and a card updater
            on its payments page, and its lawn care page lists payment processing with autopayments. Its terms
            require a separate processing agreement, with you registered as a sub-merchant. Its pricing page
            lists a customer payment portal on both plans, while its pest page lists FieldRoutes Payments as
            an add-on. <strong>PestPac</strong>’s billing page lists auto-pay with the card on file “charged
            automatically after service”, payment plans billed “at the desired frequency” and bulk monthly
            billing through WorkWave Payments, and says processing rates vary with annual volume. Compare them
            in <Link href="/compare/fieldroutes-vs-pestpac" className={A}>FieldRoutes vs PestPac</Link>, and see
            our <Link href="/by-industry/pest-control" className={A}>pest control software</Link> page.
          </p>

          <h3>Workiz and Service Autopilot</h3>
          <p>
            <strong>Workiz</strong> puts service plans on Ultimate only, and every plan is “Request pricing”.
            Its service plans page says enrolled clients’ plans “automatically schedule visits and generate
            invoices” at the billing interval you set, but it does not mention charging a card on file
            automatically, so ask for a demo of it. <strong>Service Autopilot</strong> includes invoicing and
            integrated payments from Startup ($49 a month plus a sign-up fee it does not publish, on annual
            subscription rates). Its Xplor Pay page says you can “auto-update credit cards, charge invoices,
            and run payments all in one software”; autopay enrollment is not documented on the pages we could
            read. See <Link href="/compare/housecall-pro-vs-service-autopilot" className={A}>Housecall Pro vs Service Autopilot</Link>.
          </p>
        </div>

        <div className="prose-body mt-12">
          <h2 id="failed-payments">Failed cards and expired cards</h2>
          <p>
            Recurring billing only saves time if declined cards get handled. The tools document this very
            differently:
          </p>
        </div>

        <div className="mt-5 overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
          <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th scope="col" className="p-3.5">Tool</th>
                <th scope="col" className="p-3.5">What its documentation says</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
              {failed.map((f) => (
                <tr key={f.vendor} className="align-top">
                  <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{f.vendor}</th>
                  <td className="p-3.5">{f.what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="prose-body mt-12">
          <h2 id="worked-example">What processing adds up to: a worked example</h2>
          <p>
            Take 100 customers on a $50 monthly plan, $5,000 charged to saved cards each month. Using each
            vendor’s published rate:
          </p>
          <ul>
            <li>Housecall Pro at 3.49% for card on file: $174.50.</li>
            <li>Jobber at its online card rate of 2.9% + 30¢: $145 plus $30, $175.</li>
            <li>GorillaDesk through Stripe at 2.9% + 30¢: $175.</li>
            <li>ServiceM8 at 3.10% + 30¢: $155 plus $30, $185.</li>
            <li>Service Fusion at 2.90% + $0.30: $175, or $225 if the 1.00% card-not-present charge applies.</li>
            <li>QuoteIQ at 3.9% + $0.30: $195 plus $30, $225.</li>
          </ul>
          <p>
            The same $5,000 by ACH costs $50 at Housecall Pro or Jobber (1%) and $50 at Service Fusion (1% of
            each $50 payment, well under its $15 cap). This is arithmetic on published rates, not a measured
            cost, and it leaves out the subscription itself. Which rate applies to an automatic charge on a
            saved card is not spelled out by every vendor, so confirm it before you move customers to
            autopay.
          </p>

          <h2 id="switching">Saved cards when you switch software</h2>
          <p>
            A recurring billing customer base lives in stored card tokens, so ask what happens to them if you
            leave. FieldRoutes says it will not charge to extract payment tokens from FieldRoutes Payments,
            does it within 10 business days, and will not end payment processing until you have moved.
            WorkWave’s Payments FAQ lists $3,000 per token migration request per merchant ID and a $500 early
            termination fee for WorkWave Payments. The other vendors here do not document token export in our
            sources. Our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            covers renewals and notice periods.
          </p>

          <h2 id="by-trade">Which tool fits your recurring work?</h2>
          <ul>
            <li>
              <strong>Lawn care and landscaping seasons:</strong> FieldPulse can end billing after a set number
              of occurrences; Jobber Connect charges recurring jobs automatically. See our{' '}
              <Link href="/by-industry/landscaping" className={A}>landscaping software</Link> page.
            </li>
            <li>
              <strong>Pest and mosquito programs:</strong> GorillaDesk (published per-route prices), QuoteIQ
              (season programs, card on file on every plan), or FieldRoutes and PestPac by quote. See{' '}
              <Link href="/by-industry/mosquito-control" className={A}>mosquito control software</Link>.
            </li>
            <li>
              <strong>Cleaning and pool routes:</strong> Markate lists maid and janitorial services among its
              trades and includes card on file in its base price, and ServiceM8 adds auto-pay for recurring
              jobs on Starter. See{' '}
              <Link href="/by-industry/pool-service" className={A}>pool service</Link> and{' '}
              <Link href="/by-industry/cleaning" className={A}>cleaning</Link> software.
            </li>
            <li>
              <strong>HVAC and plumbing memberships:</strong> use our{' '}
              <Link href="/guides/hvac-maintenance-agreement-software" className={A}>HVAC maintenance agreement</Link>{' '}
              guide, which covers renewals, member pricing and visit scheduling.
            </li>
          </ul>

          <h2 id="demo-checklist">What to test in a trial or demo</h2>
          <ol>
            <li>Save a test card through the customer portal or a payment link, then check the card shows on the customer record.</li>
            <li>Complete a recurring visit and confirm the charge runs without anyone opening the invoice.</li>
            <li>Set a fixed monthly price and check that a visit does not also create a second charge.</li>
            <li>Use a card that will decline and see what the tool does next: retry, alert or nothing.</li>
            <li>Ask for the rate on saved-card and ACH charges in writing, and what it costs to take card tokens with you.</li>
          </ol>
          <p>
            Customers who manage their own cards will use the portal; see our{' '}
            <Link href="/guides/customer-portal-software" className={A}>customer portal software</Link> guide.
            Free trials are compared in{' '}
            <Link href="/guides/field-service-software-free-trial" className={A}>field service software free trials</Link>,
            and accounting sync in our <Link href="/quickbooks" className={A}>QuickBooks guide</Link>.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            If you want autopay on a published price, QuoteIQ, ServiceM8, Markate and GorillaDesk start under
            $100 a month for one user or route, and Jobber offers it from Connect. Housecall Pro keeps service plans on MAX and
            Service Fusion keeps recurring invoicing on Pro. FieldPulse, FieldRoutes, PestPac, Workiz and
            Service Autopilot need a quote, so get the saved-card rate and the card token terms in writing.
            Our <Link href="/how-we-review" className={A}>review method</Link> explains why we show only what
            vendors publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/guides/field-service-invoicing-software" className="text-orange-600 hover:text-orange-800">Field service invoicing software →</Link>
            <Link href="/guides/hvac-maintenance-agreement-software" className="text-orange-600 hover:text-orange-800">HVAC maintenance agreements →</Link>
            <Link href="/guides/field-service-scheduling-software" className="text-orange-600 hover:text-orange-800">Field service scheduling software →</Link>
            <Link href="/pricing" className="text-orange-600 hover:text-orange-800">FSM software pricing →</Link>
            <Link href="/guides" className="text-orange-600 hover:text-orange-800">All guides →</Link>
          </div>
          <div className="mt-10 border-t border-slate-200 pt-6 dark:border-slate-800">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Sources</p>
            <ul className="mt-2 space-y-1 text-xs text-slate-500 dark:text-slate-400">
              {sources.map((s) => (
                <li key={s.name}>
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
