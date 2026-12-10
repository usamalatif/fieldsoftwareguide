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
 * /guides/customer-equipment-tracking-software: targets "customer equipment tracking software",
 * "field service asset management software", "equipment service history software" and "serial
 * number tracking for service companies". No GSC data for this topic yet.
 *
 * Scope: records for equipment installed at customer sites (make, model, serial, install date,
 * warranty), service history per unit, QR codes, barcodes and label scanning, maintenance links
 * and what customers can see, by vendor and plan. The contractor's own stock and serialized parts
 * stay on /guides/field-service-inventory-management-software; agreement billing and renewals on
 * /guides/hvac-maintenance-agreement-software; multi-site commercial work on
 * /guides/commercial-hvac-software; refrigerant logs on /guides/refrigerant-tracking-software.
 *
 * Checked: the site's pricing, compare and guide pages (vendor pages checked 2026-11-11 to
 * 2026-11-28) plus six new fetches on 2026-11-30: FieldPulse assets help article, Zuper managing
 * assets docs, ServiceM8 asset management page, Workiz equipment tracking page, Commusoft asset
 * maintenance page and ServiceTrade service portal page. No servicetitan.com, getjobber.com or
 * housecallpro.com page was refetched; their facts reuse the site's verified pages.
 *
 * Conflicts: ServiceM8's feature page names no plan, its pricing page puts asset management on
 * Growing (used). Workiz's feature page names no plan, its pricing page says Ultimate (used).
 * FieldPulse's help article says assets are included in the subscription while prices are quote
 * only with no plan named (both stated). Housecall Pro lists equipment tracking on Essentials but
 * its property profile article names no plan (both stated). FieldEdge describes equipment records
 * but lists the Mobile 2.0 equipment section as under development (both stated). An older site
 * page says ServiceTitan quotes per technician; ServiceTitan prices by users (10-K), used here.
 *
 * Not used: search snippets (Housecall Pro install date and sorting, ServiceM8 label roll sizes and
 * materials, a ServiceTrade QR scanning blog line), a testimonial mentioning Commusoft warranty
 * details, Commusoft's refrigerant audit claim (regulatory), Service Autopilot's "asset tracking"
 * (unclear whether it means customer equipment), review sites. Nothing tested hands-on.
 */

const PATH = '/guides/customer-equipment-tracking-software'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Customer Equipment Tracking Software (2026): 11 Tools Compared'
const DESCRIPTION =
  'Which field service tools track equipment at customer sites: serial numbers, service history, QR codes, warranty dates and maintenance, and on which plan.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'guides/customer-equipment-tracking-software',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'Customer equipment tracking software', href: PATH },
]

type Tool = {
  name: string
  plan: string
  records: string
  history: string
  scanning: string
  maintenance: string
}

const tools: Tool[] = [
  {
    name: 'FieldPulse',
    plan: 'Help center says assets are included in the subscription; quote only, plan not named',
    records: 'Customer and company assets; serial number, install date, location, warranty expiration date and details; Installed, Uninstalled and Retired statuses',
    history: 'Service history per asset, with times serviced and lifetime spend',
    scanning: 'Barcode scan into the serial number field; QR codes not mentioned',
    maintenance: 'Attach a maintenance agreement; agreement visits are created ahead and placed on the schedule',
  },
  {
    name: 'ServiceM8',
    plan: 'Asset management on Growing ($79 a month, 150 jobs, unlimited users)',
    records: 'Assets created against a client with their location on site; custom free-text asset fields',
    history: 'Service history per asset; service reports saved automatically when a job is completed',
    scanning: 'Every asset is created from a unique QR code label ordered in the Online Dashboard (label price not published)',
    maintenance: 'Maintenance or inspection forms against assets; inspection results can trigger a reminder to your account',
  },
  {
    name: 'Housecall Pro',
    plan: 'Customer equipment tracking listed on Essentials ($149 a month billed annually, up to 5 users)',
    records: 'Property profiles store equipment make, model and serial number (no plan named)',
    history: 'Not documented on the pages we used',
    scanning: 'Not documented',
    maintenance: 'Recurring Service Plans on MAX ($299 a month billed annually); no equipment link documented',
  },
  {
    name: 'Workiz',
    plan: 'Equipment tracking on Ultimate only (quote only)',
    records: 'Serial number, warranty information and installation date, linked to a property address',
    history: 'Every repair, part and visit logged per unit; shown on the client’s profile',
    scanning: 'A photo of the label fills in serial number, model and make; QR codes not mentioned',
    maintenance: 'Says the history helps you schedule maintenance; no reminders described; service plans on Ultimate',
  },
  {
    name: 'ServiceTitan',
    plan: 'Quote only, priced by users; packages Core, Demand AI, Field AI and MAX (Field AI lists “equipment intelligence”)',
    records: 'Installed Equipment records; each customer location holds its own equipment and history',
    history: 'Jobs and history kept per location',
    scanning: 'Technicians can scan equipment model and serial numbers',
    maintenance: 'Attach installed equipment to a single-location membership; recurring service events up to 12 months ahead',
  },
  {
    name: 'Commusoft',
    plan: 'Quote only; 12-month contracted licenses',
    records: 'Asset list showing every job each asset was linked to; multi-asset sites',
    history: 'Every service, with past photos and forms',
    scanning: 'Barcodes or QR codes attached to equipment; scanning opens history, manuals and technician notes',
    maintenance: 'Service contracts with different visit frequencies per asset, generated when due',
  },
  {
    name: 'Zuper',
    plan: 'Quote only; plan not named in its asset docs',
    records: 'Ownership, status, warranty status, last service date, purchase date, price and location',
    history: 'A chronological log of status changes, linked jobs and projects, and parts added',
    scanning: 'Print a QR code per asset, or in bulk for fewer than 100 assets at a time',
    maintenance: 'Planned preventive maintenance schedules per asset; assets link to contracts',
  },
  {
    name: 'FieldEdge',
    plan: 'Quote only; plan for equipment records not stated',
    records: 'Equipment records with spec sheets and warranty dates',
    history: 'Work history per unit',
    scanning: 'Not documented',
    maintenance: 'Basic agreements on Select, advanced on Premier and Elite; no equipment link documented',
  },
  {
    name: 'ServiceTrade',
    plan: 'Equipment history in Select; quote based on technicians; commercial only',
    records: 'Asset details shown in its customer portal',
    history: 'Asset history and deficiencies recorded on visits',
    scanning: 'Not documented on the pages we used',
    maintenance: 'Planned maintenance, recurring visits and contract work',
  },
  {
    name: 'Service Fusion',
    plan: 'Plan not stated (Starter $220, Plus $339, Pro $552 a month billed annually)',
    records: 'Technicians open equipment records in the mobile app',
    history: 'Customer history in the mobile app',
    scanning: 'Not documented',
    maintenance: 'Not documented for equipment',
  },
  {
    name: 'Jobber',
    plan: 'No equipment records documented',
    records: 'Not documented; clients can hold several properties',
    history: 'Not documented per unit',
    scanning: 'Not documented',
    maintenance: 'Recurring jobs put repeat visits on the calendar',
  },
]

const cols: { key: keyof Omit<Tool, 'name'>; label: string }[] = [
  { key: 'plan', label: 'Plan' },
  { key: 'records', label: 'Equipment record' },
  { key: 'history', label: 'Service history' },
  { key: 'scanning', label: 'QR, barcode or label' },
  { key: 'maintenance', label: 'Maintenance link' },
]

const faqs = [
  {
    question: 'What is customer equipment tracking software?',
    answer:
      'It keeps a record of each unit a service business installs or maintains at a customer’s site, such as a furnace, water heater, panel or fire extinguisher, with its make, model, serial number, install date and warranty, plus every visit made to it. In field service tools it is usually a module called assets or equipment, tied to the customer’s property, jobs and maintenance agreements.',
  },
  {
    question: 'Which field service software records serial numbers?',
    answer:
      'FieldPulse has a serial number field you can fill by scanning a barcode. Housecall Pro property profiles store make, model and serial number. Workiz reads the serial number, model and make from a photo of the label on Ultimate, and ServiceTitan technicians can scan model and serial numbers. ServiceM8 uses custom free-text asset fields.',
  },
  {
    question: 'Which tools put QR codes on customer equipment?',
    answer:
      'ServiceM8 creates every asset from a unique QR code label that you order in its Online Dashboard, and customers can scan it with their phone. Commusoft technicians attach barcodes or QR codes to equipment at multi-asset sites, and Zuper prints a QR code for each asset. FieldPulse documents barcode scanning but not QR codes.',
  },
  {
    question: 'Does Jobber or Housecall Pro track customer equipment?',
    answer:
      'Housecall Pro lists customer equipment tracking on Essentials ($149 a month billed annually, up to five users), and its property profiles store make, model and serial number. Jobber documents no built-in equipment records; a client can hold several properties and you can set up recurring jobs, but we found no per-unit record on the pages we checked.',
  },
  {
    question: 'What is the cheapest published plan with equipment tracking?',
    answer:
      'ServiceM8 Growing at $79 a month (150 jobs, unlimited users) includes asset management, as ServiceM8 prints it. Housecall Pro Essentials at $149 a month billed annually lists customer equipment tracking. FieldPulse, Workiz, ServiceTitan, Commusoft, Zuper, FieldEdge and ServiceTrade are quote only.',
  },
  {
    question: 'Can customers see their own equipment records?',
    answer:
      'In some tools. FieldPulse’s customer portal has a My Assets tab with each asset’s history and files, and it can send an asset report as a link or PDF. ServiceM8 customers scan an asset’s QR code to view its details and report an issue. ServiceTrade’s customer service portal, on its Premium suite, shows asset details and history.',
  },
  {
    question: 'Is this the same as inventory management?',
    answer:
      'No. Inventory tracks the parts and stock you own on trucks and in the warehouse. Equipment tracking covers units installed at customer sites. FieldPulse keeps both apart, with customer assets and company assets, and its inventory hubs are separate. See our field service inventory management guide for stock.',
  },
]

const sources = [
  { name: 'FieldPulse help: assets (customer and company assets, serial, warranty, history)', url: 'https://help.fieldpulse.com/using-fieldpulse/work/assets.md', checked: '2026-11-30' },
  { name: 'FieldPulse asset management', url: 'https://www.fieldpulse.com/features/asset-management', checked: '2026-11-11' },
  { name: 'FieldPulse fire and security (serial number, manufacturer, warranty expiration)', url: 'https://www.fieldpulse.com/solutions/fire-and-security', checked: '2026-11-21' },
  { name: 'FieldPulse maintenance agreements (visits scheduled ahead, linked to equipment)', url: 'https://www.fieldpulse.com/features/maintenance-agreements', checked: '2026-11-19' },
  { name: 'FieldPulse help: customer portal view (My Assets)', url: 'https://help.fieldpulse.com/customers/customer-portal/portal-customer-view', checked: '2026-11-26' },
  { name: 'FieldPulse pricing (seat-based, quote only)', url: 'https://www.fieldpulse.com/pricing', checked: '2026-11-24' },
  { name: 'ServiceM8 asset management (QR code labels, customer scanning, forms)', url: 'https://servicem8.com/features-asset-management', checked: '2026-11-30' },
  { name: 'ServiceM8 pricing (asset management on Growing)', url: 'https://www.servicem8.com/us/pricing', checked: '2026-11-24' },
  { name: 'Housecall Pro pricing (customer equipment tracking on Essentials; Recurring Service Plans on MAX)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'Housecall Pro help: property profiles (make, model, serial; no plan named)', url: 'https://help.housecallpro.com/en/articles/3703307-property-profile', checked: '2026-11-20' },
  { name: 'Workiz equipment tracking (label photo, serial, warranty, install date, history)', url: 'https://www.workiz.com/features/equipment-tracking/', checked: '2026-11-30' },
  { name: 'Workiz pricing plans (equipment tracking and service plans on Ultimate)', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-11-24' },
  { name: 'ServiceTitan help: installed equipment', url: 'https://help.servicetitan.com/docs/track-manage-installed-equipment', checked: '2026-11-23' },
  { name: 'ServiceTitan help: customer record and locations', url: 'https://help.servicetitan.com/docs/how-do-you-separate-locations-under-the-same-billing-profile', checked: '2026-11-19' },
  { name: 'ServiceTitan commercial contractor software (model and serial scanning)', url: 'https://www.servicetitan.com/market/commercial-contractor-software', checked: '2026-11-19' },
  { name: 'ServiceTitan help: attach equipment to memberships', url: 'https://help.servicetitan.com/docs/attach-equipment-to-memberships-from-the-office', checked: '2026-11-20' },
  { name: 'ServiceTitan help: recurring service events', url: 'https://help.servicetitan.com/docs/manage-recurring-service-events', checked: '2026-11-19' },
  { name: 'ServiceTitan pricing (Core, Demand AI, Field AI, MAX)', url: 'https://www.servicetitan.com/pricing', checked: '2026-11-24' },
  { name: 'ServiceTitan Form 10-K, fiscal year ended January 31, 2026 (priced by users)', url: 'https://www.sec.gov/Archives/edgar/data/1638826/000163882626000028/ttan-20260131.htm', checked: '2026-11-24' },
  { name: 'Commusoft asset maintenance (barcodes and QR codes, asset list, history)', url: 'https://www.commusoft.com/en-us/features/asset-maintenance-software/', checked: '2026-11-30' },
  { name: 'Commusoft service contract management (frequencies per asset)', url: 'https://www.commusoft.com/en-us/features/service-contract-management-software/', checked: '2026-11-20' },
  { name: 'Commusoft plans (12-month contracted licenses)', url: 'https://www.commusoft.com/en-us/plans/', checked: '2026-11-24' },
  { name: 'Zuper docs: managing assets (QR codes, warranty status, PPM schedules)', url: 'https://docs.zuper.co/Contracts_and_Assets_Management/Assets/managing_assets.md', checked: '2026-11-30' },
  { name: 'Zuper home (demo, no published prices)', url: 'https://www.zuper.co/', checked: '2026-11-28' },
  { name: 'FieldEdge field service software (equipment, spec sheets, warranty dates, work history)', url: 'https://fieldedge.com/field-service-software/', checked: '2026-11-24' },
  { name: 'FieldEdge future features (Mobile 2.0 equipment under development)', url: 'https://fieldedge.com/future-features/', checked: '2026-11-24' },
  { name: 'FieldEdge pricing (plans, agreements by plan)', url: 'https://fieldedge.com/pricing/', checked: '2026-11-24' },
  { name: 'ServiceTrade pricing (equipment history in Select, customer service portal in Premium)', url: 'https://servicetrade.com/pricing/', checked: '2026-11-25' },
  { name: 'ServiceTrade request pricing (pay for your technicians)', url: 'https://servicetrade.com/request-pricing/', checked: '2026-11-25' },
  { name: 'ServiceTrade service portal (asset details, asset history, deficiencies)', url: 'https://servicetrade.com/products/servicetrade-platform/features/service-portal/', checked: '2026-11-30' },
  { name: 'ServiceTrade commercial HVAC (planned maintenance, recurring visits)', url: 'https://servicetrade.com/industries/mechanical-commercial-hvac/', checked: '2026-11-19' },
  { name: 'Service Fusion mobile apps (equipment records, customer history)', url: 'https://www.servicefusion.com/mobile-apps-for-field-service', checked: '2026-11-24' },
  { name: 'Service Fusion pricing', url: 'https://www.servicefusion.com/pricing', checked: '2026-11-24' },
  { name: 'Jobber help: properties', url: 'https://help.getjobber.com/en/articles/properties/', checked: '2026-11-19' },
  { name: 'Jobber help: create a recurring job', url: 'https://help.getjobber.com/hc/en-us/articles/115009542848-Create-a-Recurring-Job', checked: '2026-11-19' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function CustomerEquipmentTrackingSoftwarePage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="guides/customer-equipment-tracking-software"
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
            Customer equipment tracking software: <span className="text-orange-400">serial numbers, service history and QR codes compared</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Which of eleven field service tools keep records of the equipment you service at customer
            sites, how technicians find each unit, and which plan includes it, from each vendor’s own
            pages, checked November 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="November 2026">
          <p>
            <strong>FieldPulse</strong> documents the fullest equipment record: serial number with
            barcode scanning, install date, warranty expiration, status, and a service history that counts
            visits and lifetime spend per unit, linked to maintenance agreements. Among published prices,{' '}
            <strong>ServiceM8</strong> Growing ($79 a month) includes asset management built on QR code
            labels customers can scan, and <strong>Housecall Pro</strong> lists customer equipment tracking
            on Essentials ($149 a month billed annually). <strong>Workiz</strong> reads serial, model and
            make from a label photo on Ultimate. <strong>Commusoft</strong> and <strong>Zuper</strong>{' '}
            document QR codes on assets. <strong>Jobber</strong> documents no equipment records.
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="what-it-does">What customer equipment tracking should do</h2>
          <ul>
            <li><strong>One record per unit</strong> at the customer’s property: make, model, serial number, install date and location on site.</li>
            <li><strong>Warranty dates</strong>, so the office can see whether a repair is covered before quoting.</li>
            <li><strong>Service history per unit</strong>: every visit, part and finding, available to the next technician.</li>
            <li><strong>Fast lookup on site</strong> by QR code, barcode or a photo of the nameplate instead of typing.</li>
            <li><strong>A link to maintenance</strong>, so agreements and recurring visits cover the right units.</li>
            <li><strong>Customer visibility</strong> through a portal, report or scannable tag, if your customers want it.</li>
          </ul>
          <p>
            This page covers equipment your customers own. For your own parts and truck stock, see our{' '}
            <Link href="/guides/field-service-inventory-management-software" className={A}>field service inventory management software</Link>{' '}
            guide.
          </p>
        </div>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Equipment tracking compared by vendor and plan</h2>
          <p className={SUB}>
            From each vendor’s documentation, not a hands-on test. Prices are as each vendor prints
            them. &ldquo;Not documented&rdquo; means we found nothing on the vendor’s own pages, not that
            the feature cannot exist. Sources and check dates are at the end of this page.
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
        </section>

        <div className="prose-body mt-12">
          <h2 id="tools">The tools in detail</h2>

          <h3>FieldPulse</h3>
          <p>
            FieldPulse separates customer assets, which become the customer’s property, from company
            assets you own and maintain. A customer asset holds a serial number (the mobile form has a
            barcode scan button next to that field), install date, location, warranty expiration date and
            warranty details, and a status of Installed, Uninstalled or Retired. Each asset shows how many
            jobs and visits it has had and its lifetime spend from completed jobs. You can attach a
            maintenance agreement, whose visits FieldPulse creates ahead of time and places on the schedule,
            and send an asset report to the customer as a link or PDF. Its customer portal has a My Assets
            tab. The help center says assets are included in the subscription; prices are quote only. See{' '}
            <Link href="/pricing/fieldpulse" className={A}>FieldPulse pricing</Link>.
          </p>

          <h3>ServiceM8</h3>
          <p>
            ServiceM8 builds asset management around QR code labels: every asset is created from, and
            linked to, a unique label ordered in the Online Dashboard, and saved against a client with its
            location on site. Asset fields are customizable free text, so you decide whether to record make,
            model or serial. Staff complete maintenance or inspection forms against an asset, service
            reports are saved when a job is completed, and inspection results can trigger a reminder to
            your account. Customers can scan the label with their phone to view the asset and report an
            issue. The pricing page lists asset management on Growing, $79 a month for 150 jobs with
            unlimited users; that is $948 over 12 months on its monthly billing. Label prices are not
            published. See <Link href="/pricing/servicem8" className={A}>ServiceM8 pricing</Link>.
          </p>

          <h3>Housecall Pro</h3>
          <p>
            Housecall Pro lists customer equipment tracking on Essentials, $149 a month billed annually for
            up to five users ($1,788 a year). Its help center describes property profiles that store
            equipment make, model and serial number, without naming a plan. We found no documented QR or
            barcode lookup or link between equipment and service plans; Recurring Service Plans are on MAX.
            See <Link href="/pricing/housecall-pro" className={A}>Housecall Pro pricing</Link>.
          </p>

          <h3>Workiz</h3>
          <p>
            Workiz’s equipment tracking reads the serial number, model and make from a photo of the
            equipment label, and records warranty information, installation dates and a log of every repair,
            part and visit. Each unit is linked to a property address, and equipment added to a job appears on
            the client’s profile. Its pricing page puts equipment tracking and service plans on Ultimate,
            which is quote only. See <Link href="/pricing/workiz" className={A}>Workiz pricing</Link> or{' '}
            <Link href="/compare/fieldpulse-vs-workiz" className={A}>FieldPulse vs Workiz</Link>.
          </p>

          <h3>ServiceTitan</h3>
          <p>
            ServiceTitan keeps Installed Equipment records, and a customer with several locations has jobs,
            equipment and history kept for each location. Technicians can scan equipment model and serial
            numbers. Installed equipment can be attached to a membership that covers a single location, and
            recurring service events can be created up to 12 months ahead. Its Field AI package lists
            &ldquo;equipment intelligence&rdquo; without describing it on the pricing page. ServiceTitan is
            quote only and priced by users. See{' '}
            <Link href="/pricing/servicetitan" className={A}>ServiceTitan pricing</Link>.
          </p>

          <h3>Commusoft</h3>
          <p>
            Commusoft’s technicians can attach barcodes or QR codes to equipment at multi-asset sites and scan
            them on site to open the service history, manuals and notes. An asset list shows every job each
            asset was linked to, with past photos and forms. Service contracts can set different visit
            frequencies for each asset and generate the jobs when due. Prices are not published, and
            licenses are contracted for 12 months. See{' '}
            <Link href="/pricing/commusoft" className={A}>Commusoft pricing</Link>.
          </p>

          <h3>Zuper</h3>
          <p>
            Zuper’s asset records hold ownership, status, warranty status, last service date, purchase date,
            price and location, with a chronological log of status changes, linked jobs and parts added. You
            can print a QR code for an asset, or in bulk for fewer than 100 assets at a time, and set planned
            preventive maintenance schedules. Its asset docs name no plan, and Zuper publishes no prices. See{' '}
            <Link href="/pricing/zuper" className={A}>Zuper pricing</Link>.
          </p>

          <h3>FieldEdge, ServiceTrade, Service Fusion and Jobber</h3>
          <p>
            <strong>FieldEdge</strong> describes equipment records with spec sheets, warranty dates and work
            history, without naming a plan, and lists the equipment section of its new Mobile 2.0 app as under
            development. <strong>ServiceTrade</strong>, built for commercial contractors, includes equipment
            history in its Select suite, and its customer service portal on Premium shows asset details, asset
            history and deficiencies found on visits. <strong>Service Fusion</strong>’s mobile app lets
            technicians open equipment records and customer history, with no plan stated.{' '}
            <strong>Jobber</strong> documents no equipment records; clients can hold several properties, and
            recurring jobs handle repeat visits. See{' '}
            <Link href="/pricing/fieldedge" className={A}>FieldEdge</Link>,{' '}
            <Link href="/pricing/servicetrade" className={A}>ServiceTrade</Link>,{' '}
            <Link href="/pricing/service-fusion" className={A}>Service Fusion</Link> and{' '}
            <Link href="/pricing/jobber" className={A}>Jobber</Link> pricing.
          </p>

          <h2 id="customer-view">What your customers can see</h2>
          <p>
            Three tools document a customer-facing view of equipment. FieldPulse has a My Assets tab in its
            customer portal and sends asset reports as a link or PDF. ServiceM8 customers scan the QR label on
            a unit to see its details and report an issue. ServiceTrade’s customer service portal shows asset
            details and history on its Premium suite. For portals in general, see our{' '}
            <Link href="/guides/customer-portal-software" className={A}>customer portal software</Link> guide.
          </p>

          <h2 id="related">Maintenance plans, commercial sites and refrigerant</h2>
          <p>
            Equipment records matter most when you sell maintenance. Agreement billing, renewals and member
            pricing are compared in our{' '}
            <Link href="/guides/hvac-maintenance-agreement-software" className={A}>HVAC maintenance agreement software</Link>{' '}
            guide. Multi-site commercial accounts, deficiencies and PM contracts are in our{' '}
            <Link href="/guides/commercial-hvac-software" className={A}>commercial HVAC software</Link> guide, and
            refrigerant logs per unit in our{' '}
            <Link href="/guides/refrigerant-tracking-software" className={A}>refrigerant tracking software</Link>{' '}
            guide. Customer and property records more broadly are in our{' '}
            <Link href="/guides/field-service-crm-software" className={A}>field service CRM software</Link> guide.
          </p>

          <h2 id="choose">How to choose</h2>
          <ul>
            <li><strong>Most detailed documented record, with warranty and agreements</strong>: FieldPulse (quote only).</li>
            <li><strong>QR labels your customers can scan, published price</strong>: ServiceM8 Growing, $79 a month.</li>
            <li><strong>Make, model and serial on a published plan</strong>: Housecall Pro Essentials, $149 a month billed annually.</li>
            <li><strong>Read the nameplate from a photo</strong>: Workiz Ultimate.</li>
            <li><strong>Multi-asset commercial sites with QR or barcodes</strong>: Commusoft or Zuper; ServiceTrade for commercial service with a customer portal.</li>
            <li><strong>Equipment kept per location for multi-location customers</strong>: ServiceTitan (quote only).</li>
          </ul>
          <p>
            In a demo, ask the vendor to add a unit with a serial number and warranty date, scan it on a
            phone, complete a visit against it, and show that visit in the unit’s history. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains how we check vendor claims.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            If equipment history drives your service work, shortlist FieldPulse for the most detailed
            documented record, ServiceM8 Growing for QR labels at a published $79 a month, and Housecall Pro
            Essentials for make, model and serial at $149 a month billed annually. Workiz, Commusoft, Zuper and
            ServiceTitan add scanning or QR codes but are quote only. Jobber documents no equipment records.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/guides/hvac-maintenance-agreement-software" className="text-orange-600 hover:text-orange-800">HVAC maintenance agreement software →</Link>
            <Link href="/guides/field-service-inventory-management-software" className="text-orange-600 hover:text-orange-800">Inventory management software →</Link>
            <Link href="/pricing" className="text-orange-600 hover:text-orange-800">FSM software pricing →</Link>
            <Link href="/guides" className="text-orange-600 hover:text-orange-800">All guides →</Link>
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
