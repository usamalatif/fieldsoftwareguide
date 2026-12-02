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
 * /guides/field-service-software-xero: targets "field service software xero", "job management software
 * xero integration" and "xero field service app". No GSC data for this topic yet.
 *
 * Scope: what each field service tool sends to Xero, what comes back, on which plan, and the limits the
 * vendors document. Which tools list QuickBooks, Zapier or an API stays on
 * /guides/field-service-software-integrations; QuickBooks detail stays on /quickbooks (measured page, not
 * edited). Both are linked.
 *
 * Checked 2026-12-02 (fetched once each): ServiceM8 help "How the sync with Xero works"; Fergus help
 * "Xero Integration"; FieldPulse help "Xero Overview" (Australia and New Zealand accounts only, enabled on
 * request); Tradify Xero add-on page; Synchroteam Xero connector page; Commusoft US Xero page (links the UK
 * Xero app listing). Reused from the site's verified pages with their own dates: ServiceM8, Tradify,
 * Fergus and Synchroteam pricing (plan availability), Jobber pricing (Xero from Connect), ServiceTitan
 * accounting integrations help (Xero for all customers), and the integrations guide's finding that
 * Housecall Pro, Workiz, Service Fusion, Kickserv, Markate and GorillaDesk do not document Xero.
 *
 * Deliberately not used: help.tradifyhq.com, help.getjobber.com, ServiceTitan pages and
 * support.synchroteam.com (not fetched), search-snippet claims, any tax, GST or bookkeeping advice. Nothing
 * tested hands-on.
 */

const PATH = '/guides/field-service-software-xero'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Field Service Software with Xero: What Syncs, by Tool (2026)'
const DESCRIPTION =
  'Which field service tools sync with Xero, on which plan, what goes to Xero and what comes back: invoices, payments, contacts, items and supplier bills.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'guides/field-service-software-xero',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'Field service software with Xero', href: PATH },
]

type Tool = {
  name: string
  href: string
  plan: string
  toXero: string
  fromXero: string
  limits: string
}

const tools: Tool[] = [
  {
    name: 'ServiceM8',
    href: '/pricing/servicem8',
    plan: 'Every plan, including Free ($0, 30 jobs a month); prices in USD',
    toXero: 'Invoices when approved; payments; new clients and materials with an approved invoice',
    fromXero: 'Payments within 30 minutes (invoice marked paid when settled); contacts and items as Materials; tax settings',
    limits: 'Invoices created in Xero do not come over; $0 invoices are not sent; edits update Xero only while no payment or credit is allocated there',
  },
  {
    name: 'Tradify',
    href: '/pricing/tradify',
    plan: 'From Lite, $47 per user a month in USD; no extra charge for Xero',
    toXero: 'Invoices, payments and supplier bills when you send them; customer changes made in Tradify',
    fromXero: 'Payments recorded automatically and invoices moved to paid',
    limits: 'Tradify calls it a two-way sync; its page does not list field mappings or sync timing',
  },
  {
    name: 'Fergus',
    href: '/pricing/fergus',
    plan: 'Essentials and up (from $31 a month, US pricing page)',
    toXero: 'Customer invoices on approval, using your account codes; supplier invoices or credits as bills, with the original file attached',
    fromXero: 'Payments recorded in Xero; financial data for its business reports',
    limits: 'Its Business Performance Dashboard needs an active Xero connection; contacts and wages are not covered in the article',
  },
  {
    name: 'Synchroteam',
    href: '/pricing/synchroteam',
    plan: 'Free connector on both plans; Standard $39 per user a month billed annually',
    toXero: 'Invoices from completed jobs; new customers created in Xero',
    fromXero: 'Not stated on its connector page',
    limits: 'Payments and items are not described on its connector page',
  },
  {
    name: 'Commusoft',
    href: '/pricing/commusoft',
    plan: 'Quote only; 12-month contracted licenses',
    toXero: 'Invoices, customers and credit notes',
    fromXero: 'Payments reconciled in Xero',
    limits: 'Its US page links to the UK Xero app listing; ask whether a US Xero organization is supported',
  },
  {
    name: 'Jobber',
    href: '/pricing/jobber',
    plan: 'From Connect, $99 a month billed annually (1 user)',
    toXero: 'Not detailed in the Jobber sources we use',
    fromXero: 'Not detailed in the Jobber sources we use',
    limits: 'Ask Jobber which records sync and in which direction',
  },
  {
    name: 'ServiceTitan',
    href: '/pricing/servicetitan',
    plan: 'Listed for all customers; quote only, priced by users',
    toXero: 'Not detailed in our sources',
    fromXero: 'Not detailed in our sources',
    limits: 'Ask for a demo of the Xero export with your chart of accounts',
  },
  {
    name: 'FieldPulse',
    href: '/pricing/fieldpulse',
    plan: 'Australia and New Zealand Xero accounts only; enabled on request; seat-based quote',
    toXero: 'Customers, line items, invoices and payments (two-way); estimates one way',
    fromXero: 'Customers, line items, invoices and payments',
    limits: 'Only the first 5 contacts per customer sync; credit adjustments and Xero credit notes do not sync',
  },
]

const cols: { key: keyof Omit<Tool, 'name' | 'href'>; label: string }[] = [
  { key: 'plan', label: 'Plan and price' },
  { key: 'toXero', label: 'Sent to Xero' },
  { key: 'fromXero', label: 'Comes back from Xero' },
  { key: 'limits', label: 'Limits and gaps' },
]

const faqs = [
  {
    question: 'Which field service software integrates with Xero?',
    answer:
      'ServiceM8 (every plan, including Free), Tradify (from Lite), Fergus (Essentials and up), Synchroteam (free connector), Commusoft, Jobber (from Connect) and ServiceTitan list Xero. FieldPulse offers Xero to Australia and New Zealand accounts only. Housecall Pro, Workiz, Service Fusion, Kickserv, Markate and GorillaDesk do not document Xero on the pages we read.',
  },
  {
    question: 'Is the Xero sync one-way or two-way?',
    answer:
      'It differs by tool and by record. ServiceM8 sends approved invoices to Xero and brings payments, contacts and items back. Tradify calls its sync two-way. Fergus sends invoices and supplier bills and gets payments and financial data back. Synchroteam’s page only describes invoices and new customers going to Xero.',
  },
  {
    question: 'Do payments recorded in Xero show up in my field service software?',
    answer:
      'In ServiceM8, payments recorded in Xero against an exported invoice sync back within 30 minutes and mark the invoice paid once settled. Tradify records Xero payments and moves invoices to paid, Commusoft syncs payments reconciled in Xero, and Fergus says Xero syncs payment information back.',
  },
  {
    question: 'Does FieldPulse work with Xero in the US?',
    answer:
      'Its help center says the Xero integration is available to customers in Australia and New Zealand only, needs a Xero account in one of those countries, and is enabled on request. US businesses on Xero should look at tools that document it without a region limit, such as ServiceM8, Tradify or Fergus.',
  },
  {
    question: 'Can supplier bills go from field service software to Xero?',
    answer:
      'Fergus sends supplier invoices or credits to Xero as bills, with the original file attached when it arrived as a file. Tradify sends bills when you are ready. ServiceM8’s Xero article covers invoices, payments, contacts and items, not bills.',
  },
  {
    question: 'Does Xero cost extra in field service software?',
    answer:
      'Tradify says connecting Xero adds no charge, Synchroteam calls its connector free, and ServiceM8 includes Xero on its free plan. Jobber needs Connect ($99 a month billed annually). You still pay for your own Xero subscription.',
  },
]

const sources = [
  { name: 'ServiceM8 help: how the sync with Xero works', url: 'https://support.servicem8.com/help-center/servicem8-add-ons/xero/how-the-sync-with-xero-works', checked: '2026-12-02' },
  { name: 'ServiceM8 US pricing (plans in USD)', url: 'https://www.servicem8.com/us/pricing', checked: '2026-12-02' },
  { name: 'ServiceM8 pricing (QuickBooks Online and Xero on Free)', url: 'https://www.servicem8.com/us/pricing', checked: '2026-11-24' },
  { name: 'Tradify and Xero add-on (two-way sync, no extra charge)', url: 'https://www.tradifyhq.com/xero-and-tradify-addon', checked: '2026-12-02' },
  { name: 'Tradify pricing (Xero and QuickBooks Online sync on every plan)', url: 'https://www.tradifyhq.com/pricing', checked: '2026-12-02' },
  { name: 'Fergus help: Xero integration', url: 'https://help.fergus.com/en/articles/10593481-xero-integration', checked: '2026-12-02' },
  { name: 'Fergus help: business reporting (dashboard needs a Xero connection)', url: 'https://help.fergus.com/en/articles/10120857-business-reporting', checked: '2026-11-30' },
  { name: 'Fergus US pricing (accounting on Essentials)', url: 'https://fergus.com/us/pricing/', checked: '2026-11-25' },
  { name: 'Synchroteam Xero connector (free)', url: 'https://www.synchroteam.com/extension-xero.php', checked: '2026-12-02' },
  { name: 'Synchroteam feature list (Xero connector)', url: 'https://www.synchroteam.com/product-tour-feature-list.php', checked: '2026-11-28' },
  { name: 'Synchroteam pricing (Standard and Premium)', url: 'https://www.synchroteam.com/pricing.php', checked: '2026-11-28' },
  { name: 'Commusoft Xero integration (US page)', url: 'https://www.commusoft.com/en-us/integrations/xero/', checked: '2026-12-02' },
  { name: 'Commusoft plans (contracted licenses)', url: 'https://www.commusoft.com/en-us/plans/', checked: '2026-12-02' },
  { name: 'FieldPulse help: Xero overview (Australia and New Zealand only)', url: 'https://help.fieldpulse.com/integrations-partners/accounting/xero', checked: '2026-12-02' },
  { name: 'Jobber pricing (QuickBooks Online and Xero on Connect)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
  { name: 'ServiceTitan help: accounting integrations overview', url: 'https://help.servicetitan.com/docs/accounting-integrations-overview', checked: '2026-11-24' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function FieldServiceSoftwareXeroPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="guides/field-service-software-xero"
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
            Field service software with Xero: <span className="text-orange-400">what goes over, and what comes back</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Eight field service tools checked against their own help, product and pricing pages between November
            21 and December 2, 2026: which plan includes Xero, which records go to Xero, which come back, and the
            limits each vendor documents.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            ServiceM8 includes Xero on every plan, even its free plan, and documents the sync in the most detail:
            approved invoices and payments go to Xero, and payments, contacts and items come back within 30
            minutes. <strong>Tradify</strong> (from Lite, $47 per user a month) calls its Xero sync two-way and
            free, <strong>Fergus</strong> sends approved invoices and supplier bills from Essentials, and{' '}
            <strong>Synchroteam</strong>&rsquo;s connector is free on both plans. <strong>Jobber</strong> includes
            Xero from Connect. <strong>FieldPulse</strong>&rsquo;s two-way Xero sync is for Australia and New
            Zealand accounts only, and Housecall Pro and Workiz do not document Xero.
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="what">What a Xero integration should do</h2>
          <p>
            &ldquo;Integrates with Xero&rdquo; can mean very different things. Before you choose, check four
            things for the records you care about:
          </p>
          <ul>
            <li><strong>Direction</strong>: does a record only go to Xero, or do changes in Xero come back?</li>
            <li><strong>Trigger</strong>: does an invoice go over when it is approved, when it is sent, or only when you push it?</li>
            <li><strong>Payments</strong>: when a customer pays and you reconcile it in Xero, is the job marked paid in the field service tool?</li>
            <li><strong>Supplier bills</strong>: can supplier invoices go to Xero as bills, so job costs and your books match?</li>
          </ul>
          <p>
            This guide covers Xero only. Which tools list QuickBooks, Zapier or an open API is in our{' '}
            <Link href="/guides/field-service-software-integrations" className={A}>field service software integrations</Link>{' '}
            guide, and QuickBooks Online and Desktop are in our{' '}
            <Link href="/quickbooks" className={A}>QuickBooks guide</Link>.
          </p>
        </div>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Xero sync compared by tool</h2>
          <p className={SUB}>
            From each vendor&rsquo;s own documentation, not a hands-on test. Prices are per month as each vendor
            prints them. Sources and check dates are at the end of this page.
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
          <h2 id="tools">How each tool syncs</h2>

          <h3>ServiceM8</h3>
          <p>
            ServiceM8 sends an invoice to Xero when it is approved, from the online dashboard or the app. If you
            later change the total, the line items re-sync, but only while Xero has no payment or credit note
            allocated to that invoice. Payments taken in ServiceM8 go to the Xero account you choose; payments
            recorded in Xero come back within 30 minutes, and the invoice is marked paid once settled. Contacts
            and items in Xero come into ServiceM8 within 30 minutes, items as Materials, and tax settings flow
            from Xero only. Invoices created in Xero do not come over, and $0 invoices are not sent. Xero is on
            every ServiceM8 plan, including Free. See{' '}
            <Link href="/pricing/servicem8" className={A}>ServiceM8 pricing</Link>.
          </p>

          <h3>Tradify</h3>
          <p>
            Tradify says its Xero sync is two-way and free. Invoices and payments go to Xero and are marked
            &ldquo;Sent to Xero&rdquo;, supplier bills go over when you are ready, customer changes made in Tradify
            update Xero, and payments recorded in Xero move the Tradify invoice to paid. Xero sync is on Lite, from $47 per
            user a month. See <Link href="/pricing/tradify" className={A}>Tradify pricing</Link>.
          </p>

          <h3>Fergus</h3>
          <p>
            Fergus sends a customer invoice to Xero once you approve it, using the account codes chosen at setup.
            Supplier invoices or credits go to Xero as bills, and when the supplier document arrived as a file, the
            original file is attached in Xero. Payments are handled in Xero and sync back, and Xero financial data
            feeds Fergus&rsquo;s business reports; its Business Performance Dashboard needs an active Xero
            connection. Accounting connections are on Essentials (from $31 a month). See{' '}
            <Link href="/pricing/fergus" className={A}>Fergus pricing</Link>.
          </p>

          <h3>Synchroteam and Commusoft</h3>
          <p>
            <strong>Synchroteam</strong> has a free Xero connector that turns completed jobs into Xero invoices
            and creates new customers in Xero; its page does not describe payments coming back.{' '}
            <strong>Commusoft</strong> says invoices, customers and credit notes go to Xero and payments
            reconciled in Xero come back. Its US page links to the UK Xero app listing, so confirm that a US Xero
            organization is supported. See{' '}
            <Link href="/pricing/synchroteam" className={A}>Synchroteam pricing</Link> and{' '}
            <Link href="/pricing/commusoft" className={A}>Commusoft pricing</Link>.
          </p>

          <h3>Jobber and ServiceTitan</h3>
          <p>
            <strong>Jobber</strong> lists QuickBooks Online and Xero sync from Connect, $99 a month billed
            annually for one user. <strong>ServiceTitan</strong> lists Xero among the accounting integrations
            available to all customers. Neither is described in detail in the sources we use, so ask each vendor
            to show an invoice and a payment going through.
          </p>

          <h2 id="fieldpulse">FieldPulse: Australia and New Zealand only</h2>
          <p>
            FieldPulse&rsquo;s help center says its Xero integration is available only to customers in Australia
            and New Zealand, needs a Xero account in one of those countries, and is switched on per account after
            you contact support. Where it is available, customers, line items, invoices and payments sync both
            ways and estimates go one way to Xero. Only the first five contacts on a customer sync, and credit
            adjustments and Xero credit notes do not sync. US businesses on Xero should not count on it. See{' '}
            <Link href="/pricing/fieldpulse" className={A}>FieldPulse pricing</Link>.
          </p>

          <h2 id="not-documented">Tools that do not document Xero</h2>
          <p>
            On the pricing and integration pages we read, <strong>Housecall Pro</strong>,{' '}
            <strong>Workiz</strong>, <strong>Service Fusion</strong>, <strong>Kickserv</strong>,{' '}
            <strong>Markate</strong> and <strong>GorillaDesk</strong> document QuickBooks but not Xero. If you
            run your books in Xero, ask them in writing or choose a tool that documents it.
          </p>

          <h2 id="choose">How to choose</h2>
          <ul>
            <li><strong>Xero on a free or low-cost plan</strong>: ServiceM8, on every plan.</li>
            <li><strong>Supplier bills into Xero with the original file</strong>: Fergus.</li>
            <li><strong>Per-user pricing with a two-way sync</strong>: Tradify, from Lite.</li>
            <li><strong>A larger platform that lists Xero</strong>: Jobber from Connect, or ServiceTitan by quote.</li>
          </ul>
          <p>
            In a trial, connect a test Xero organization and run one job end to end: approve an invoice, take a
            card payment, record a second payment in Xero, edit the invoice, and send a supplier bill. Then check
            both systems for duplicates. How we check vendors is on{' '}
            <Link href="/how-we-review" className={A}>how we review</Link>.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            For a Xero-based business, ServiceM8, Tradify and Fergus document the sync most clearly, and ServiceM8
            includes it even on its free plan. Jobber and ServiceTitan list Xero with less detail, and
            FieldPulse&rsquo;s Xero sync is limited to Australia and New Zealand. Test payments and edits in a
            trial before you move your books.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/guides/field-service-software-integrations" className="text-orange-600 hover:text-orange-800">Integrations →</Link>
            <Link href="/quickbooks" className="text-orange-600 hover:text-orange-800">QuickBooks guide →</Link>
            <Link href="/guides/field-service-invoicing-software" className="text-orange-600 hover:text-orange-800">Invoicing →</Link>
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
