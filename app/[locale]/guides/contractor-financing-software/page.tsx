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
 * /guides/contractor-financing-software: targets "customer financing for contractors",
 * "contractor financing software" and "offer financing to customers". No GSC data for this topic yet.
 *
 * Scope: which field service tools let a customer pay over time from a quote or invoice, the lending
 * partner each vendor names (as it prints it), plan placement, any fee the vendor itself publishes,
 * and when the contractor is paid if the vendor documents it. Card and ACH fees live on
 * /guides/field-service-invoicing-software; quote options and deposits on
 * /guides/field-service-quoting-software.
 *
 * Facts reuse the site's verified pricing, compare and guide pages (dates in `sources`) plus six new
 * reads on 2026-12-01: Zuper docs (Wisetack; custom financing configuration), a Kickserv blog post
 * (January 11, 2023), FieldEdge's OPTIMUS partner page, FieldPulse's financing help article and Service
 * Fusion's Acorn financing page.
 *
 * Conflicts: QuoteIQ's pricing page names Stripe or Whop buy now, pay later methods while its help
 * center names Affirm, Klarna and Afterpay (both stated). Jobber's help center says Wisetack is on
 * every plan except Lite, which is not one of the four plans on its pricing page (both stated). Older
 * site pages say no current FieldEdge financing partner was confirmed; FieldEdge's partners page
 * (2026-12-01) lists OPTIMUS, so the newer source is used. FieldPulse's Dynamic Proposals help (11-20)
 * and its financing overview (12-01) both used: proposals, estimates and invoices.
 *
 * Deliberately not used: any APR, promo or "0%" rate, loan amount range, repayment term, approval
 * speed or eligibility claim (lender offers), consumer-credit or lending law, Housecall Pro's older
 * Klarna/PayPal pay-later mention (not re-checked since July), FieldEdge's 2022 GreenSky blog post,
 * ServiceTitan financing partners seen only in search results, vendor claims about closing rates or
 * ticket size, and search snippets. help.housecallpro.com and servicetitan.com were not fetched.
 * Nothing tested hands-on.
 */

const PATH = '/guides/contractor-financing-software'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Customer Financing for Contractors: 12 Field Service Tools (2026)'
const DESCRIPTION =
  'Which field service tools let customers pay over time: the lending partner each vendor names, which plans include it and any fee to you, from vendor pages.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'guides/contractor-financing-software',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'Customer financing for contractors', href: PATH },
]

type Tool = {
  name: string
  href: string
  partner: string
  where: string
  plan: string
  fee: string
  paid: string
}

const tools: Tool[] = [
  {
    name: 'Jobber',
    href: '/pricing/jobber',
    partner: 'Wisetack',
    where: 'Quotes, for US residential clients',
    plan: 'Every plan except Lite, per its help center; the pricing page lists Core, Connect, Grow and Plus (Core $29 a month billed annually)',
    fee: 'Flat 3.9% of each financed amount',
    paid: 'Not documented in the sources we used',
  },
  {
    name: 'Housecall Pro',
    href: '/pricing/housecall-pro',
    partner: 'Wisetack',
    where: 'Estimates and invoices',
    plan: 'Every plan (Basic $59, Essentials $149, MAX $299 a month billed annually)',
    fee: 'From 3.9%, per its payment processing help article',
    paid: 'Not documented in the sources we could read',
  },
  {
    name: 'Workiz',
    href: '/pricing/workiz',
    partner: 'Wisetack and Sunbit',
    where: 'Listed with Workiz Pay; the client portal accepts consumer financing as a payment method',
    plan: 'Every plan (Standard, Pro, Ultimate); prices not published',
    fee: 'Not published',
    paid: 'Not documented',
  },
  {
    name: 'FieldPulse',
    href: '/pricing/fieldpulse',
    partner: 'Wisetack or Acorn Finance, one at a time',
    where: 'Estimates and invoices; also inside Dynamic Proposals',
    plan: 'FieldPulse Financing is a premium product; seat-based quote pricing',
    fee: 'Not published',
    paid: 'Not documented',
  },
  {
    name: 'Service Fusion',
    href: '/pricing/service-fusion',
    partner: 'Acorn Finance',
    where: 'Estimate, job or invoice stage; customers apply by link or QR code',
    plan: 'Not stated on its financing page (plans from $220 a month billed annually, unlimited users)',
    fee: '$0 dealer fees, it says',
    paid: 'Says “You get paid” with no timeline; you are notified when funding is approved',
  },
  {
    name: 'ServiceTitan',
    href: '/pricing/servicetitan',
    partner: 'Service Finance, integrated into online estimates',
    where: 'Online estimates, once enabled',
    plan: 'Not documented; quote only, priced by users',
    fee: 'No additional fees beyond a dealer cost on each funded loan; that cost is not published',
    paid: 'Not documented',
  },
  {
    name: 'QuoteIQ',
    href: '/pricing/quoteiq',
    partner: 'Pricing page: Stripe or Whop buy now, pay later; help center: Affirm, Klarna and Afterpay',
    where: 'Customer payments; QuoteIQ says it is not the lender',
    plan: 'Every plan at no extra subscription cost (Essentials $29.99 a month)',
    fee: 'Buy now, pay later processing fees that “vary by account”',
    paid: 'Full amount up front, minus those fees, per its help center',
  },
  {
    name: 'Markate',
    href: '/pricing/markate',
    partner: 'Not named on its pricing page; its terms list Wisetack among integrated payment tools',
    where: 'Not documented',
    plan: 'Listed in the base price of both plans (Owner Operator $49.95 a month)',
    fee: 'Not published',
    paid: 'Not documented',
  },
  {
    name: 'Zuper',
    href: '/pricing/zuper',
    partner: 'Wisetack',
    where: 'Pre-qualification on quotes; customers can opt in on invoices',
    plan: 'Not documented; Zuper publishes no prices. Enabled through your account manager',
    fee: 'Not documented. You can add a dealer fee or dealer markup that applies only when the customer picks financing',
    paid: 'Wisetack releases the amount once the job is complete and the customer approves completion',
  },
  {
    name: 'FieldEdge',
    href: '/pricing/fieldedge',
    partner: 'OPTIMUS, EGIA’s finance platform, listed on its partners page',
    where: 'Not documented',
    plan: 'Not documented; prices not published',
    fee: 'No enrollment cost; other fees not stated',
    paid: 'Funds direct-deposited in 1 to 2 business days',
  },
  {
    name: 'Kickserv',
    href: '/pricing/kickserv',
    partner: 'Klarna, per a January 2023 Kickserv blog post',
    where: 'Not documented',
    plan: 'Not documented',
    fee: 'Not documented',
    paid: 'Entire payment up front, per that post',
  },
  {
    name: 'Commusoft',
    href: '/pricing/commusoft',
    partner: 'Not named',
    where: 'At the quote stage',
    plan: 'Part of the Sales+ add-on; Commusoft publishes no prices',
    fee: 'Not published',
    paid: 'Not documented',
  },
]

const cols: { key: keyof Omit<Tool, 'name' | 'href'>; label: string }[] = [
  { key: 'partner', label: 'Financing partner (as printed)' },
  { key: 'where', label: 'Where customers see it' },
  { key: 'plan', label: 'Plans' },
  { key: 'fee', label: 'Fee to you (as published)' },
  { key: 'paid', label: 'When you get paid' },
]

const faqs = [
  {
    question: 'Which field service software lets customers pay over time?',
    answer:
      'Of the tools we checked, Jobber, Housecall Pro, Workiz, FieldPulse, Zuper and Markate name Wisetack (Workiz adds Sunbit, and FieldPulse offers Acorn Finance instead if you choose). Service Fusion uses Acorn Finance, ServiceTitan integrates Service Finance into online estimates, QuoteIQ offers buy now, pay later options, FieldEdge lists OPTIMUS on its partners page, Kickserv named Klarna in a 2023 blog post, and Commusoft includes financing in its Sales+ add-on.',
  },
  {
    question: 'How much does offering customer financing cost the contractor?',
    answer:
      'Few vendors publish it. Jobber says Wisetack costs the business a flat 3.9% of each financed amount, so an $8,000 financed job costs $312. Housecall Pro lists consumer financing from 3.9%. Service Fusion says its Acorn financing has $0 dealer fees. ServiceTitan says there are no fees beyond a dealer cost on each funded loan, which it does not publish, and QuoteIQ says buy now, pay later fees vary by account.',
  },
  {
    question: 'When does the contractor get paid on a financed job?',
    answer:
      'Only some vendors document it. Zuper says Wisetack releases the amount once the job is complete and the customer approves completion. FieldEdge’s OPTIMUS partner page says funds are direct-deposited in 1 to 2 business days. QuoteIQ’s help center says you receive the full amount up front minus processing fees, and a 2023 Kickserv blog post says the same about Klarna. The others do not say in the sources we used.',
  },
  {
    question: 'Can customers see financing on the quote before they say yes?',
    answer:
      'In several tools, yes. Jobber offers Wisetack on quotes, Housecall Pro and FieldPulse on estimates and invoices, ServiceTitan on online estimates, Service Fusion at the estimate, job or invoice stage, Zuper through pre-qualification on quotes, and Commusoft at the quote stage through Sales+.',
  },
  {
    question: 'Is customer financing included in the plan or an add-on?',
    answer:
      'It varies. Housecall Pro, Workiz and QuoteIQ list it on every plan, Markate lists it in the base price, and Jobber’s help center says every plan except Lite. FieldPulse sells it as a premium product and Commusoft as part of Sales+. Service Fusion, ServiceTitan, Zuper, FieldEdge and Kickserv do not say which plans include it in the sources we used.',
  },
  {
    question: 'What interest rate will my customer pay?',
    answer:
      'That is set by the lender for each customer, not by the field service software, so we do not list rates, terms or approval odds. Ask the lending partner for its current terms in writing, and check the rules that apply to offering credit where you work.',
  },
]

const sources = [
  { name: 'Jobber pricing (plans Core, Connect, Grow, Plus)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-03' },
  { name: 'Jobber help: Wisetack consumer financing (3.9%, all plans except Lite)', url: 'https://help.getjobber.com/en/articles/jobber-and-wisetack-consumer-financing-integration/', checked: '2026-11-20' },
  { name: 'Housecall Pro pricing (consumer financing on every plan)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'Housecall Pro help: payment processing options (consumer financing from 3.9%)', url: 'https://help.housecallpro.com/en/articles/2046930-housecall-pro-payment-processing-options', checked: '2026-10-24' },
  { name: 'Housecall Pro help: consumer financing on invoices and estimates (Wisetack)', url: 'https://help.housecallpro.com/en/articles/3538947-consumer-financing-invoices-estimates', checked: '2026-11-20' },
  { name: 'Workiz pricing plans (consumer financing on every plan)', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-11-30' },
  { name: 'Workiz consumer financing (Wisetack, Sunbit)', url: 'https://www.workiz.com/features/consumer-financing/', checked: '2026-11-24' },
  { name: 'Workiz client portal (consumer financing as a payment method)', url: 'https://www.workiz.com/features/client-portal/', checked: '2026-11-26' },
  { name: 'FieldPulse pricing (FieldPulse Financing premium product)', url: 'https://www.fieldpulse.com/pricing', checked: '2026-11-24' },
  { name: 'FieldPulse help: financing overview (one partner at a time, estimates and invoices)', url: 'https://help.fieldpulse.com/payments/financing/overview.md', checked: '2026-12-01' },
  { name: 'FieldPulse help: Dynamic Proposals', url: 'https://help.fieldpulse.com/en/articles/5918607-dynamic-proposal', checked: '2026-11-20' },
  { name: 'Service Fusion Acorn homeowner financing ($0 dealer fees, link or QR code)', url: 'https://www.servicefusion.com/acorn-homeowner-financing', checked: '2026-12-01' },
  { name: 'Service Fusion pricing (plans, unlimited users)', url: 'https://www.servicefusion.com/pricing', checked: '2026-11-24' },
  { name: 'ServiceTitan customer financing (dealer cost per funded loan)', url: 'https://www.servicetitan.com/features/customer-financing', checked: '2026-11-24' },
  { name: 'ServiceTitan help: loans through online estimates (Service Finance)', url: 'https://help.servicetitan.com/docs/offer-loans-through-online-estimates', checked: '2026-11-20' },
  { name: 'ServiceTitan pricing (Core, Demand AI, Field AI, MAX; Get Pricing)', url: 'https://www.servicetitan.com/pricing', checked: '2026-11-24' },
  { name: 'QuoteIQ pricing (customer financing on every plan; Stripe or Whop)', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
  { name: 'QuoteIQ help: QuoteIQ Pricing Plans 2026 (Affirm, Klarna, Afterpay)', url: 'https://intercom.help/quoteiq/en/articles/16152075-quoteiq-pricing-plans-2026', checked: '2026-11-28' },
  { name: 'Markate pricing (customer financing in the base price)', url: 'https://www.markate.com/pricing', checked: '2026-11-29' },
  { name: 'Markate Terms and Conditions (section 14.10, Wisetack)', url: 'https://www.markate.com/terms-and-conditions', checked: '2026-11-29' },
  { name: 'Zuper docs: Wisetack integration', url: 'https://docs.zuper.co/Integrations/Accounting_and_payments/Zuper_Wisetack', checked: '2026-12-01' },
  { name: 'Zuper docs: custom financing configuration (dealer fee, dealer markup)', url: 'https://docs.zuper.co/Settings/Modules/Quotes-Invoices/Financing.md', checked: '2026-12-01' },
  { name: 'FieldEdge partners: OPTIMUS', url: 'https://fieldedge.com/partners/optimus/', checked: '2026-12-01' },
  { name: 'FieldEdge pricing (Request Pricing)', url: 'https://fieldedge.com/pricing/', checked: '2026-11-24' },
  { name: 'Kickserv blog: how to offer customer financing (January 11, 2023)', url: 'https://www.kickserv.com/blog/offer-customer-financing', checked: '2026-12-01' },
  { name: 'Commusoft estimating and quoting (Sales+)', url: 'https://www.commusoft.com/en-us/features/estimating-and-quoting-software/', checked: '2026-11-24' },
  { name: 'Commusoft plans (US): add-ons', url: 'https://www.commusoft.com/en-us/plans/', checked: '2026-11-24' },
  { name: 'ServiceM8 pricing (financing not mentioned)', url: 'https://www.servicem8.com/us/pricing', checked: '2026-11-20' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function ContractorFinancingSoftwarePage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="guides/contractor-financing-software"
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
            Customer financing for contractors: <span className="text-orange-400">which field service tools offer it</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Twelve field service tools checked against their own pricing pages, help centers and partner
            pages: the lender each one names, which plans include it, what it costs you and when you get paid.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            The field service tools we checked offer customer financing through a lending partner rather than
            lending themselves. <strong>Wisetack</strong> is the partner named most often: <strong>Jobber</strong>,{' '}
            <strong>Housecall Pro</strong>, <strong>Workiz</strong>, <strong>FieldPulse</strong> and{' '}
            <strong>Zuper</strong> use it, and Markate’s terms list it. <strong>Service Fusion</strong> uses
            Acorn Finance and <strong>ServiceTitan</strong> integrates Service Finance. Only a few publish the cost
            to you: Jobber charges a flat 3.9% of each financed amount, Housecall Pro lists financing from 3.9%,
            and Service Fusion says $0 dealer fees. Interest rates and terms come from the lender, so ask the
            lender, not the software vendor.
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="scope">What this guide covers</h2>
          <p>
            Customer financing lets a homeowner pay for a job over time while you are paid by a lender. Inside
            field service software, it usually shows up as a financing option on the quote or invoice that
            links to the lender’s application. This guide compares only that: the partner each vendor names,
            where the customer sees it, which plans include it, any fee the vendor publishes and when you get
            paid, where the vendor says.
          </p>
          <p>
            We do not list interest rates, promotional offers, loan amounts, repayment terms or approval odds.
            Those are the lender’s offers to each customer, set by the lender rather than the software vendor. Card and
            ACH fees are in our{' '}
            <Link href="/guides/field-service-invoicing-software" className={A}>field service invoicing software</Link>{' '}
            guide, and quote options, deposits and e-signature in{' '}
            <Link href="/guides/field-service-quoting-software" className={A}>field service quoting software</Link>.
          </p>
        </div>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Customer financing compared by tool</h2>
          <p className={SUB}>
            Documented features and published fees only, not a hands-on test. Prices are per month as each
            vendor prints them. Sources and check dates are at the end of this page.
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
          <h2 id="cost">What financing costs you</h2>
          <p>
            Some lenders charge the business a fee on each financed job. Only three vendors publish a figure
            for it:
          </p>
          <ul>
            <li><strong>Jobber</strong>: its help center says Wisetack costs the business a flat 3.9% of each financed amount.</li>
            <li><strong>Housecall Pro</strong>: its payment processing help article lists consumer financing from 3.9%, so 3.9% is the lowest rate it shows.</li>
            <li><strong>Service Fusion</strong>: its Acorn Finance page says the financing is free for you, with &ldquo;$0 dealer fees&rdquo;.</li>
          </ul>
          <p>
            The rest give partial answers. ServiceTitan says customer financing has no additional fees beyond a
            dealer cost on each funded loan, which it does not publish. QuoteIQ’s help center says you receive
            the full amount &ldquo;minus standard BNPL processing fees, which vary by account.&rdquo; FieldEdge’s
            OPTIMUS page says there is no enrollment cost. Workiz, FieldPulse, Markate, Zuper, Kickserv and
            Commusoft publish no financing fee.
          </p>
          <p>
            A worked example on the published rates: on an $8,000 job a customer finances, Jobber’s flat 3.9%
            is $312. At Housecall Pro’s lowest listed rate of 3.9% it is also $312, and more if a higher rate
            applies to your account. Service Fusion’s stated dealer fee is $0. Payment processing on the rest of
            the invoice is a separate cost, covered in the{' '}
            <Link href="/guides/field-service-invoicing-software" className={A}>invoicing guide</Link>.
          </p>
          <p>
            Zuper documents one more option: in its financing settings you can add a dealer fee, shown to the
            customer below the subtotal, or a dealer markup built into each line item’s price, and either
            applies only when the customer chooses financing. If you plan to pass a fee on, check your lender
            agreement and the rules that apply where you work first.
          </p>

          <h2 id="partners">Which lending partners each tool uses</h2>
          <h3>Wisetack</h3>
          <p>
            Jobber and Housecall Pro both name Wisetack. Jobber’s help center ties it to quotes for US
            residential clients on every plan except Lite (its pricing page lists Core, Connect, Grow and Plus),
            and Housecall Pro offers it on estimates and invoices on every plan. Workiz lists consumer financing
            on every plan with both Wisetack and Sunbit. FieldPulse offers Wisetack or Acorn Finance, and its
            help center says only one can be enabled at a time. Zuper’s docs describe a Wisetack integration
            turned on through your account manager, with a review of up to 5 business days. Markate’s pricing
            page lists customer financing without naming a partner, while its terms list Wisetack among the
            payment tools it integrates.
          </p>
          <p>
            Comparing these by plan: <Link href="/compare/jobber-vs-housecall-pro" className={A}>Jobber vs Housecall Pro</Link>,{' '}
            <Link href="/compare/housecall-pro-vs-workiz" className={A}>Housecall Pro vs Workiz</Link> and{' '}
            <Link href="/compare/jobber-vs-fieldpulse" className={A}>Jobber vs FieldPulse</Link>.
          </p>

          <h3>Acorn Finance, Service Finance and OPTIMUS</h3>
          <p>
            <strong>Service Fusion</strong> offers homeowner financing &ldquo;powered by Acorn Finance&rdquo;.
            Customers apply through a link or QR code, and financing appears on supported standard documents
            at the estimate, job or invoice stage. <strong>ServiceTitan</strong>’s help center describes a
            Service Finance integration that adds loans to online estimates once it is enabled.{' '}
            <strong>FieldEdge</strong> lists OPTIMUS, which it describes as EGIA’s all-in-one finance platform,
            on its partners page; the page does not say how financing appears on FieldEdge estimates or
            invoices.
          </p>

          <h3>Buy now, pay later and others</h3>
          <p>
            <strong>QuoteIQ</strong> lists customer financing on every plan at no extra subscription cost and
            says it is not the lender. Its pages differ on providers: the pricing page names Stripe or Whop buy
            now, pay later methods, while the help center names Affirm, Klarna and Afterpay. Ask QuoteIQ which
            apply to your account. <strong>Kickserv</strong> said in a January 2023 blog post that it offers
            financing through Klarna; that is the only Kickserv source we found, so confirm it is still
            offered. <strong>Commusoft</strong> includes financing at the quote stage in its Sales+ add-on and
            does not name a partner. ServiceM8’s pricing page does not mention financing.
          </p>

          <h2 id="paid">When you get paid</h2>
          <p>
            Payout timing matters on big jobs, and few vendors document it. Zuper says Wisetack releases the
            amount to the business once the job is complete and the customer approves completion, and the
            status in Zuper then changes to Amount Settled. FieldEdge’s OPTIMUS page says funds are
            direct-deposited in 1 to 2 business days. QuoteIQ’s help center says you receive the full amount up
            front, minus processing fees. Kickserv’s 2023 post says you get the entire payment up front while
            Klarna handles collections. Service Fusion says &ldquo;You get paid&rdquo; and that you are
            notified when funding is approved, without a timeline. Jobber, Housecall Pro, Workiz, FieldPulse,
            ServiceTitan, Markate and Commusoft do not say in the sources we used, so ask before you rely on
            it for cash flow.
          </p>

          <h2 id="where">Where the customer sees the offer</h2>
          <p>
            Most tools put financing on the quote, so the customer sees a monthly option before saying yes:
            Jobber on quotes, ServiceTitan on online estimates, Zuper through pre-qualification on quotes,
            Commusoft at the quote stage and FieldPulse inside Dynamic Proposals. Housecall Pro and FieldPulse
            also show it on invoices, Service Fusion at the estimate, job or invoice stage, and Workiz’s client
            portal accepts consumer financing as a way to pay. For how quotes, portals and invoices work in each
            tool, see{' '}
            <Link href="/guides/field-service-quoting-software" className={A}>quoting software</Link>,{' '}
            <Link href="/guides/customer-portal-software" className={A}>customer portal software</Link> and{' '}
            <Link href="/guides/field-service-invoicing-software" className={A}>invoicing software</Link>.
          </p>

          <h2 id="ask">What to ask before you switch it on</h2>
          <ul>
            <li>Which lending partner your account will use, and whether you can choose or switch.</li>
            <li>The fee you pay on each financed job, in writing, and whether it changes by the plan the customer picks.</li>
            <li>When the lender pays you: on approval, on job completion or after the customer signs off.</li>
            <li>Whether financing is on your plan or a separate add-on, and any setup or review step.</li>
            <li>Who answers the customer’s questions about their loan: you, the vendor or the lender.</li>
          </ul>
          <p>
            If you want to try a vendor’s financing setup before you commit, our{' '}
            <Link href="/guides/field-service-software-free-trial" className={A}>free trial guide</Link> lists
            which tools offer a trial. How we check vendors is on{' '}
            <Link href="/how-we-review" className={A}>how we review</Link>.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            Most of the tools we checked can put a financing option on your quotes, often through Wisetack, but
            only Jobber, Housecall Pro and Service Fusion publish what it costs you, and only a few say when you
            are paid. Get the per-job fee and the payout timing in writing, and leave rates and terms to the
            lender.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/guides/field-service-quoting-software" className="text-orange-600 hover:text-orange-800">Field service quoting software →</Link>
            <Link href="/guides/field-service-invoicing-software" className="text-orange-600 hover:text-orange-800">Field service invoicing software →</Link>
            <Link href="/guides/customer-portal-software" className="text-orange-600 hover:text-orange-800">Customer portal software →</Link>
            <Link href="/guides/field-service-software-free-trial" className="text-orange-600 hover:text-orange-800">Free trials →</Link>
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
