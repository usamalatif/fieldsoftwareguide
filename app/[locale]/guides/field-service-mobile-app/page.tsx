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
 * /guides/field-service-mobile-app: targets "field service mobile app", "field service app for
 * technicians", "field service app for iPad" and "technician app license". No GSC data for this topic
 * yet.
 *
 * Scope: which phones and tablets each technician app runs on, what a technician can do in it (jobs,
 * clock in, photos, signatures, payments, quotes and invoices), what stays in the office, and which
 * plan, user or license gives app access. Offline behavior is summarized in one line and linked to
 * /guides/offline-field-service-app.
 *
 * Checked: plan, user and license facts reuse the site's verified pricing and guide pages (dates in
 * `sources`, 2026-11-07 to 2026-11-29). New reads on 2026-11-30: Housecall Pro minimum app
 * requirements (updated June 9, 2026), ServiceM8 supported devices, Commusoft FAQs (mobile specs),
 * GorillaDesk phone and tablet app article (written September 1, 2017), Kickserv mobile app for
 * technicians (last updated September 22, 2023). The Service Autopilot SA Team App page returned no
 * readable content and was not used.
 *
 * Conflicts: an older site guide lists ServiceTitan as priced per technician; ServiceTitan's 10-K says
 * contracts are generally based on users, so users is used. GorillaDesk's 2017 app article lists
 * collecting signatures in the app, while its pricing page lists e-signatures on Pro; both are stated.
 * Housecall Pro's requirements article does not mention iPads, so no iPad claim is made.
 *
 * Deliberately not used: search snippets (Housecall Pro iPad and Tap to Pay on iPad claims, a
 * ServiceM8 Android "Lite" page, Commusoft tablet blog OS minimums, FieldEdge "any device" copy,
 * Service Autopilot Team App features and user types), app store listings and ratings, review sites,
 * Jobber and ServiceTitan device details (their sites are not refetched). Nothing tested hands-on.
 */

const PATH = '/guides/field-service-mobile-app'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Field Service Mobile App: iPhone, Android, Tablet and Plans (2026)'
const DESCRIPTION =
  'What technicians can do in 12 field service apps, which run on iPhone, Android or tablets, what stays in the office and which plan or license gives access.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'guides/field-service-mobile-app',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'Field service mobile app', href: PATH },
]

type Tool = {
  name: string
  href: string
  devices: string
  tech: string
  payments: string
  office: string
  access: string
}

const tools: Tool[] = [
  {
    name: 'ServiceM8',
    href: '/pricing/servicem8',
    devices: 'Android, iPhone and iPad, and a mix of devices across one team',
    tech: 'Clock On and Off for shifts, Check In and Out of jobs, notes and photos, on-site quote signatures',
    payments: 'Tap to Pay on iPhone and Android with no extra hardware',
    office: 'What each person sees depends on staff permissions and the features turned on',
    access: 'Priced by jobs, not users: Free $0 (1 user, 30 jobs a month); paid plans from Starter $29 (50 jobs) with unlimited users',
  },
  {
    name: 'Jobber',
    href: '/pricing/jobber',
    devices: 'Not documented in the pages we used',
    tech: 'Day’s schedule, timers, notes with photos or videos, checklists (from Connect), mark visits complete; quote signatures in person',
    payments: 'Tap to Pay in the mobile app, 2.7% + 30¢',
    office: 'Route optimization runs on the web app, for admins only; chemical tracking is entered on jobber.com, not the app',
    access: 'Priced by users: Core $29 (1 user), Connect $99, Grow $149 (1 user each), Plus $399 (5 users), billed annually; extra users $29 a month',
  },
  {
    name: 'Housecall Pro',
    href: '/pricing/housecall-pro',
    devices: 'iPhone 8 or later on iOS 16 or later; Android 9 or later; rooted or jailbroken devices cannot be used',
    tech: 'Clock in and out (mobile app only), e-signatures on estimates, photo reports from Essentials',
    payments: 'Tap to Pay on Mobile, $5 per active device a month: iPhone XS or later on iOS 18.4, or an NFC Android 13 phone or tablet',
    office: 'Multi-option estimate approval settings work on the web only for now',
    access: 'iOS and Android app on every plan: Basic $59 (1 user), Essentials $149 (up to 5), MAX $299 (up to 8), billed annually; extra users $35 on MAX only',
  },
  {
    name: 'ServiceTitan',
    href: '/pricing/servicetitan',
    devices: 'Not documented in the pages we used',
    tech: 'Field Mobile App: job status, time, notes, photos, findings, forms, signatures on the tech’s device, estimates',
    payments: 'Card, check, ACH and cash; card swipe and Tap to Pay need a connection',
    office: 'Not documented in the pages we used',
    access: 'Quote only, priced by users; mobile estimates are in Core (packages Core, Demand AI, Field AI, MAX)',
  },
  {
    name: 'FieldEdge',
    href: '/pricing/fieldedge',
    devices: 'Not documented in the pages we used',
    tech: 'Not documented in the pages we used; offline mode for its Mobile 2.0 app is on the roadmap',
    payments: 'Not documented in the pages we used',
    office: 'Not documented in the pages we used',
    access: 'Mobile app licenses, not users: 2 on Select, 4 on Premier, 6 on Elite; plan and extra license prices not published',
  },
  {
    name: 'Service Autopilot',
    href: '/pricing/service-autopilot',
    devices: 'Not documented in the pages we could read',
    tech: 'Not documented in the pages we could read',
    payments: 'Not documented in the pages we could read',
    office: 'Office users are a separate license (“Full Web/Mobile Office User”)',
    access: 'Mobile licenses by plan: Startup $49 (1), Pro $199 (2), Pro Plus $499 (5), Elite quote (8), plus a sign-up fee; extra license price not published',
  },
  {
    name: 'Commusoft',
    href: '/pricing/commusoft',
    devices: 'Android 12 or iOS 17 or newer, 3GB RAM, 5GB storage, 4G LTE, a 3.5-inch screen or larger',
    tech: 'Photos, signatures, timesheets, job history, digital certificates; geofencing updates job status',
    payments: 'Card and Apple Pay in the app',
    office: 'Not documented in the pages we used',
    access: 'Every office user and engineer needs a license: contracted, monthly rolling or daily; no prices published',
  },
  {
    name: 'ServiceTrade',
    href: '/pricing/servicetrade',
    devices: 'Technician Mobile App on iPhone and Android',
    tech: 'Select lists deficiency capture and online quotes; Premium suites add service timecards',
    payments: 'Tap to Pay at no additional cost, with minimum and maximum card amounts',
    office: 'Not documented in the pages we used',
    access: 'Quote only, priced by technicians; Select includes the technician app and unlimited office users',
  },
  {
    name: 'GorillaDesk',
    href: '/pricing/gorilladesk',
    devices: 'Android or iOS phone or tablet, with a data plan',
    tech: 'Check in and out, material usage, job details, notes with attachments, signatures, email invoices, estimates; close jobs in the field',
    payments: 'Collect payments in the app',
    office: 'The Time Clocking timer runs on the desktop app (Pro)',
    access: 'Priced per route: Basic $49, Pro $99, Growth $149 for the first route; admin, manager, sales and crew users are free',
  },
  {
    name: 'Fergus',
    href: '/pricing/fergus',
    devices: 'Fergus Go app; platforms not documented in the pages we used',
    tech: 'Timesheet users log hours and breaks in Fergus Go; files and photos are listed on Professional',
    payments: 'Tap to Pay in the Fergus Go app',
    office: 'Contractor users cannot use certificates, sign offs or customer invoicing',
    access: 'Mobile app on Essentials (from $31) and Professional (from $44); timesheet users from $26 a month; contractor users $2.50 a day',
  },
  {
    name: 'Kickserv',
    href: '/pricing/kickserv',
    devices: 'Smartphone or tablet; iOS and Android not named',
    tech: 'Clock In, day’s schedule, photos and videos, signatures on estimates, work orders and invoices, time entries, expenses, notes',
    payments: 'Send a payment request completed through Stripe; Tap to Pay 2.9%',
    office: 'Not documented in the pages we used',
    access: 'Users included per plan: Start $60 (5), Run $119 (10), Scale $199 (20); login needs a six-digit Account ID',
  },
  {
    name: 'Synchroteam',
    href: '/pricing/synchroteam',
    devices: 'iOS and Android mobile client, which works offline',
    tech: 'Feature list: photos with annotation, signature capture and barcode scanning, on Standard',
    payments: 'Not documented in the pages we used',
    office: 'Administrators and managers are separate logins from mobile workers',
    access: 'Per user login: Standard $39, Premium $64 billed annually; a mobile worker license covers one device; first admin free',
  },
]

const cols: { key: keyof Omit<Tool, 'name' | 'href'>; label: string }[] = [
  { key: 'devices', label: 'Phones and tablets' },
  { key: 'tech', label: 'What a technician can do' },
  { key: 'payments', label: 'Payments in the app' },
  { key: 'office', label: 'Office only or limits' },
  { key: 'access', label: 'Who gets the app' },
]

const faqs = [
  {
    question: 'Which field service apps work on an iPad or tablet?',
    answer:
      'ServiceM8’s help center names Android, iPhone and iPad and says a team can mix devices. GorillaDesk and Kickserv say their apps install on a phone or tablet. Housecall Pro’s requirements list iPhone and Android versions without mentioning iPads, though Tap to Pay on Android can run on an NFC tablet. For the rest, we found no tablet statement, so ask before buying hardware.',
  },
  {
    question: 'Do I pay for every technician who uses the app?',
    answer:
      'It depends on the billing unit. Jobber, Housecall Pro, Synchroteam and Tradify count users. ServiceM8 charges by jobs a month with unlimited users on paid plans. GorillaDesk charges per route and makes crew users free. FieldEdge and Service Autopilot include a set number of mobile licenses in each plan, and ServiceTrade charges by technician with unlimited office users on Select.',
  },
  {
    question: 'Is there a cheaper app seat for technicians who only log time?',
    answer:
      'Fergus has one: timesheet users from $26 a month log hours and breaks in the Fergus Go app and can view job cards, but cannot upload photos or files. Fergus contractor users cost $2.50 a day, and Commusoft sells daily licenses charged only on days a user is booked, actions an appointment in the app or logs in.',
  },
  {
    question: 'Can technicians take card payments in the app?',
    answer:
      'Most of these tools document it. ServiceM8 offers Tap to Pay on iPhone and Android, Jobber lists Tap to Pay at 2.7% + 30¢, Housecall Pro charges $5 per active device a month for Tap to Pay on Mobile on top of processing fees, ServiceTrade includes Tap to Pay at no additional cost, and Commusoft lists card and Apple Pay payments in its app.',
  },
  {
    question: 'What can technicians not do in the app?',
    answer:
      'Some tasks stay on the web. Jobber’s route optimization runs on the web app for admins, and its chemical tracking is entered on jobber.com. Housecall Pro’s multi-option estimate approval settings work on the web only for now, and GorillaDesk’s Time Clocking timer runs on the desktop app. Restricted seats also limit the app, such as Fergus timesheet and contractor users.',
  },
  {
    question: 'Do field service apps work offline?',
    answer:
      'It varies from full job work offline to view only. ServiceTitan documents the most offline work and Housecall Pro is view only. Our offline field service app guide compares what each app does without signal.',
  },
]

const sources = [
  { name: 'ServiceM8 help: what mobile devices are supported', url: 'https://support.servicem8.com/help-center/tips-trick-more/more/what-mobile-devices-are-supported', checked: '2026-11-30' },
  { name: 'ServiceM8 home (iOS and Android apps)', url: 'https://www.servicem8.com/us', checked: '2026-11-24' },
  { name: 'ServiceM8 pricing (plans, job limits, unlimited users, quote signatures)', url: 'https://www.servicem8.com/us/pricing', checked: '2026-11-24' },
  { name: 'ServiceM8 help: editing timesheets (Clock On and Off, Check In and Out)', url: 'https://support.servicem8.com/questions/general/edit-timesheets.md', checked: '2026-11-26' },
  { name: 'ServiceM8 help: getting started with ServiceM8 Pay (Tap to Pay)', url: 'https://support.servicem8.com/help-center/servicem8-add-ons/servicem8-pay/how-to-get-started-with-servicem8-pay', checked: '2026-11-24' },
  { name: 'Jobber pricing (plans, users, extra seats; Tap to Pay rate read 2026-11-03)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
  { name: 'Jobber help: use the Jobber app offline (updated November 17, 2026)', url: 'https://help.getjobber.com/en/articles/use-the-jobber-app-offline/', checked: '2026-11-19' },
  { name: 'Jobber help: route optimization (web app, admins)', url: 'https://help.getjobber.com/en/articles/route-optimization-new-schedule/', checked: '2026-11-19' },
  { name: 'Jobber help: chemical tracking (entered on jobber.com)', url: 'https://help.getjobber.com/en/articles/chemical-tracking/', checked: '2026-11-07' },
  { name: 'Jobber help: quote basics (signatures)', url: 'https://help.getjobber.com/en/articles/quote-basics/', checked: '2026-11-20' },
  { name: 'Housecall Pro help: minimum app requirements (updated June 9, 2026)', url: 'https://help.housecallpro.com/en/articles/13916755-minimum-app-requirements', checked: '2026-11-30' },
  { name: 'Housecall Pro pricing (plans, users, iOS and Android app, photo reports)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'Housecall Pro help: time tracking overview (updated July 9, 2026)', url: 'https://help.housecallpro.com/en/articles/2795146-time-tracking-overview', checked: '2026-11-26' },
  { name: 'Housecall Pro help: e-signatures on estimates', url: 'https://help.housecallpro.com/en/articles/10040275-e-signatures-on-estimates', checked: '2026-11-20' },
  { name: 'Housecall Pro help: multi-option estimates (web-only settings)', url: 'https://help.housecallpro.com/en/articles/2883373-create-multi-option-estimates', checked: '2026-11-20' },
  { name: 'Housecall Pro help: payment processing options (Tap to Pay on Mobile)', url: 'https://help.housecallpro.com/en/articles/2046930-housecall-pro-payment-processing-options', checked: '2026-11-20' },
  { name: 'ServiceTitan help: Field Mobile App offline capabilities (updated November 20, 2026)', url: 'https://help.servicetitan.com/docs/servicetitan-field-mobile-app-offline-capabilities', checked: '2026-11-24' },
  { name: 'ServiceTitan help: estimates and proposals in the mobile app', url: 'https://help.servicetitan.com/docs/estimates-and-proposals-in-servicetitan-max', checked: '2026-11-20' },
  { name: 'ServiceTitan pricing (Core, Demand AI, Field AI, MAX; mobile estimates in Core)', url: 'https://www.servicetitan.com/pricing', checked: '2026-11-24' },
  { name: 'ServiceTitan Form 10-K, fiscal year ended January 31, 2026 (pricing by users)', url: 'https://www.sec.gov/Archives/edgar/data/1638826/000163882626000028/ttan-20260131.htm', checked: '2026-11-24' },
  { name: 'FieldEdge pricing (Select, Premier, Elite; mobile app licenses)', url: 'https://fieldedge.com/pricing/', checked: '2026-11-24' },
  { name: 'FieldEdge future features (Mobile 2.0 offline mode)', url: 'https://fieldedge.com/future-features/', checked: '2026-11-24' },
  { name: 'Service Autopilot pricing (plans, office users, mobile licenses, sign-up fee)', url: 'https://www.serviceautopilot.com/pricing/', checked: '2026-11-29' },
  { name: 'Commusoft FAQs (mobile minimum specifications)', url: 'https://www.commusoft.com/en-us/faqs/', checked: '2026-11-30' },
  { name: 'Commusoft mobile workforce management (photos, signatures, payments, timesheets, geofencing)', url: 'https://www.commusoft.com/en-us/features/mobile-workforce-management-software/', checked: '2026-11-24' },
  { name: 'Commusoft plans (US): license types', url: 'https://www.commusoft.com/en-us/plans/', checked: '2026-11-24' },
  { name: 'Commusoft help: understanding license types (daily licenses)', url: 'https://help.commusoft.com/en/articles/543376-understanding-license-types', checked: '2026-11-26' },
  { name: 'ServiceTrade pricing: Select, Premium and Enterprise suites', url: 'https://servicetrade.com/pricing/', checked: '2026-11-25' },
  { name: 'ServiceTrade request pricing: pay for your technicians', url: 'https://servicetrade.com/request-pricing/', checked: '2026-11-25' },
  { name: 'ServiceTrade Tap to Pay announcement (July 21, 2026)', url: 'https://servicetrade.com/company-news/servicetrade-launches-tap-to-pay-for-commercial-service-contractors-powered-by-stripe/', checked: '2026-11-25' },
  { name: 'GorillaDesk help: phone and tablet app (iOS and Android), written September 1, 2017', url: 'https://intercom.help/gorilladesk/en/articles/431638-phone-tablet-app-ios-android', checked: '2026-11-30' },
  { name: 'GorillaDesk pricing (per route, free users, e-signatures and time clocking on Pro)', url: 'https://gorilladesk.com/pricing/', checked: '2026-11-25' },
  { name: 'GorillaDesk help: time clocking (desktop app)', url: 'https://intercom.help/gorilladesk/en/articles/8869964-track-employees-time-in-and-out-with-time-clocking', checked: '2026-11-26' },
  { name: 'Fergus US pricing (plans, mobile app, timesheet and contractor users)', url: 'https://fergus.com/us/pricing/', checked: '2026-11-25' },
  { name: 'Fergus help: timesheet user', url: 'https://help.fergus.com/en/articles/11387079-timesheet-user', checked: '2026-11-25' },
  { name: 'Fergus help: contractors in Fergus', url: 'https://help.fergus.com/en/articles/3617164-contractors-in-fergus', checked: '2026-11-25' },
  { name: 'Fergus Pay (Tap to Pay in Fergus Go)', url: 'https://fergus.com/features/fergus-pay/', checked: '2026-11-25' },
  { name: 'Kickserv help: the mobile app for technicians (last updated September 22, 2023)', url: 'https://help.kickserv.com/article/65-the-mobile-app-for-technicians', checked: '2026-11-30' },
  { name: 'Kickserv pricing (plans and users)', url: 'https://www.kickserv.com/pricing', checked: '2026-11-24' },
  { name: 'Kickserv payments (Tap to Pay)', url: 'https://www.kickserv.com/integrations/payments', checked: '2026-11-24' },
  { name: 'Synchroteam pricing (per user login, user types, one device per mobile license)', url: 'https://www.synchroteam.com/pricing.php', checked: '2026-11-28' },
  { name: 'Synchroteam feature list (offline mobile client for iOS and Android)', url: 'https://www.synchroteam.com/product-tour-feature-list.php', checked: '2026-11-30' },
  { name: 'Tradify features (iOS and Android apps)', url: 'https://www.tradifyhq.com/features', checked: '2026-11-25' },
  { name: 'Tradify pricing (per-user plans)', url: 'https://www.tradifyhq.com/pricing', checked: '2026-11-25' },
  { name: 'Tradify Connections (free subcontractor access)', url: 'https://www.tradifyhq.com/features/connections', checked: '2026-11-26' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function FieldServiceMobileAppPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="guides/field-service-mobile-app"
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
            Field service mobile apps: <span className="text-orange-400">devices, technician tasks and who gets access</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Twelve technician apps checked against their own help centers and pricing pages in November 2026:
            which phones and tablets they run on, what a tech can do in them, and which plan or license pays
            for each app login.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="November 2026">
          <p>
            Every tool here that names an operating system supports both iOS and Android. Only{' '}
            <strong>ServiceM8</strong> names the iPad, and <strong>GorillaDesk</strong> and{' '}
            <strong>Kickserv</strong> say their apps run on a phone or tablet. In the apps that document it,
            technicians see their jobs, log time, add photos and notes, collect signatures and take payment.
            What differs most is who pays for an app login: per user (Jobber, Housecall Pro, Synchroteam),
            unlimited users priced by jobs (ServiceM8), per route with free crew users (GorillaDesk), a set
            number of mobile licenses per plan (FieldEdge, Service Autopilot), per technician (ServiceTrade),
            or cheaper limited seats (Fergus timesheet users, Commusoft daily licenses).
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="what-to-check">What to check in a technician app</h2>
          <ul>
            <li><strong>Devices</strong>: whether your team&rsquo;s phones and any tablets meet the vendor&rsquo;s stated requirements.</li>
            <li><strong>Field tasks</strong>: seeing the day&rsquo;s jobs, clocking in, photos and notes, customer signatures, payments, and building a quote or invoice on site.</li>
            <li><strong>Office-only tasks</strong>: features that run only on the web or desktop app, so a technician cannot do them from the truck.</li>
            <li><strong>Access</strong>: which plan includes the app, and whether each technician needs a paid user, a mobile license or nothing extra.</li>
          </ul>
          <p>
            Offline use varies from full job work to view only; see our{' '}
            <Link href="/guides/offline-field-service-app" className={A}>offline field service app</Link> guide.
          </p>
        </div>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Technician apps compared</h2>
          <p className={SUB}>
            Documented features and published prices only, not a hands-on test. Prices are per month as each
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
          <h2 id="devices">iPhone, Android and tablets</h2>
          <p>
            <strong>ServiceM8</strong>&rsquo;s help center says you can use it on Android, iPhone and iPad,
            including a mix of devices across your team. <strong>Housecall Pro</strong>&rsquo;s minimum
            requirements, updated June 9, 2026, are iOS 16 or later on an iPhone 8 or later, or Android 9 or
            later, and rooted or jailbroken devices cannot be used. Its Tap to Pay needs an iPhone XS or later on
            iOS 18.4 or later, or an NFC-enabled Android 13 phone or tablet. <strong>Commusoft</strong>&rsquo;s
            FAQ sets Android 12 or iOS 17 or newer, 3GB of RAM, 5GB of storage, 4G LTE and a screen of at least
            3.5 inches.
          </p>
          <p>
            <strong>GorillaDesk</strong>&rsquo;s app article asks for an Android or iOS phone or tablet with a
            data plan, and <strong>Kickserv</strong> tells technicians to install its app on a smartphone or
            tablet. <strong>ServiceTrade</strong> names iPhone and Android for its Technician Mobile App, and{' '}
            <strong>Synchroteam</strong> and <strong>Tradify</strong> list iOS and Android apps. We found no
            device list for Jobber, ServiceTitan, FieldEdge, Service Autopilot or Fergus in the pages we used,
            so ask each for its requirements before buying phones or tablets.
          </p>

          <h2 id="in-the-app">What technicians can do in the app</h2>
          <h3>See jobs and log time</h3>
          <p>
            Kickserv&rsquo;s app opens on the technician&rsquo;s full schedule for the day with a Clock In button
            in the middle of the screen. ServiceM8 separates Clock On and Off for shifts from Check In and Out
            for each job. Housecall Pro says clocking in and out happens in the mobile app only, and Jobber&rsquo;s
            app runs timers on visits. Commusoft lists timesheets in its app. For timesheet edits, GPS on time
            entries and payroll, see{' '}
            <Link href="/guides/contractor-time-tracking-software" className={A}>contractor time tracking software</Link>.
          </p>
          <h3>Photos, notes and signatures</h3>
          <p>
            Jobber&rsquo;s app saves notes with photos or videos, Kickserv adds photos, videos and PDFs to a job,
            and Synchroteam lists photos with annotation and barcode scanning. For signatures, Kickserv collects
            them for estimate approval, work order approval and invoice payment, ServiceTitan takes a signature
            on the tech&rsquo;s device, and Housecall Pro puts e-signatures on estimates. GorillaDesk&rsquo;s app
            article lists collecting signatures, while its pricing page places e-signatures on Pro. More on
            checklists and job records is in our{' '}
            <Link href="/guides/work-order-management-software" className={A}>work order management software</Link> guide.
          </p>
          <h3>Quotes, invoices and payments</h3>
          <p>
            ServiceTitan&rsquo;s Core package includes mobile estimates, and its Field Mobile App takes card,
            check, ACH and cash payments. Kickserv technicians can view the invoice and send a payment request
            completed through Stripe, and GorillaDesk&rsquo;s app emails invoices and collects payments. For Tap
            to Pay, ServiceM8 works on iPhone and Android with no extra hardware, Jobber lists 2.7% + 30¢,
            Housecall Pro charges $5 per active device a month on top of processing, ServiceTrade includes it at
            no additional cost, and Fergus offers it in the Fergus Go app. Plan placement for quotes and invoices
            is compared in our{' '}
            <Link href="/guides/field-service-quoting-software" className={A}>quoting</Link> and{' '}
            <Link href="/guides/field-service-invoicing-software" className={A}>invoicing</Link> guides.
          </p>

          <h2 id="office-only">What stays in the office</h2>
          <ul>
            <li><strong>Jobber</strong>: route optimization runs on the web app rather than the mobile app, and only admins can run it. Chemical tracking is entered on jobber.com, not in the app.</li>
            <li><strong>Housecall Pro</strong>: multi-option estimate approval settings work on the web only for now.</li>
            <li><strong>GorillaDesk</strong>: the Time Clocking timer, on Pro, runs on the desktop app.</li>
            <li><strong>ServiceM8</strong>: the jobs, schedules and features each person sees depend on staff permissions and the features turned on for the account.</li>
          </ul>
          <p>
            The other vendors do not say which tasks are web only in the pages we used, so ask for a demo on a
            technician login, not an admin login. Route planning is covered in our{' '}
            <Link href="/guides/route-optimization-software" className={A}>route optimization software</Link> guide.
          </p>

          <h2 id="access">Which plan or license gives app access</h2>
          <p>
            <strong>Per user.</strong> Jobber prices by users: Core $29 for one user, Connect $99 and Grow $149
            for one user, and Plus $399 for five, billed annually, with extra users at $29 a month. Housecall Pro
            includes its iOS and Android app on every plan: Basic $59 for one user, Essentials $149 for up to 5
            and MAX $299 for up to 8, billed annually. Synchroteam counts administrators, managers and mobile
            workers as logins at $39 (Standard) or $64 (Premium) billed annually; a mobile worker license covers
            one device, and the first administrator is free with one paid mobile worker. Tradify charges per user
            from $47 (Lite) and lets subcontractors join free as Connections who can see and accept their
            appointments. ServiceTitan is quote only and priced by users.
          </p>
          <p>
            <strong>Unlimited users or free crew users.</strong> ServiceM8 charges by jobs a month: Free covers one
            user and 30 jobs, and paid plans from Starter at $29 for 50 jobs have unlimited users. GorillaDesk
            charges per route, and its pricing page says only users assigned to a schedule need a paid seat, so
            admin, manager, sales and crew users are free. Kickserv includes 5, 10 or 20 users in Start ($60),
            Run ($119) and Scale ($199).
          </p>
          <p>
            <strong>Mobile licenses in the plan.</strong> FieldEdge counts mobile app licenses rather than users:
            2 on Select, 4 on Premier and 6 on Elite, with no published plan or extra-license price. Service
            Autopilot includes 1, 2, 5 or 8 mobile licenses on Startup ($49), Pro ($199), Pro Plus ($499) and
            Elite (quote), plus a sign-up fee, on annual rates. ServiceTrade charges by technician and includes
            the technician app and unlimited office users on Select.
          </p>
          <p>
            <strong>Limited or daily seats.</strong> Fergus lists its mobile app on Essentials (from $31) and sells
            timesheet users from $26 a month, who log hours and breaks in Fergus Go and view job cards but cannot
            upload photos or files. Its contractor users cost $2.50 a day and cannot use certificates, sign offs
            or customer invoicing. Commusoft requires a license for every office user and engineer and offers
            daily licenses, charged for any day an appointment is booked for that user, actioned in the mobile
            app or the user logs in. Its help center says browsing the schedule while already logged in does not
            add a daily charge. Subcontractor seats are compared in our{' '}
            <Link href="/guides/subcontractor-management-software" className={A}>subcontractor management software</Link> guide.
          </p>

          <h2 id="example">Example: one office user and four technicians</h2>
          <p>
            Arithmetic on published prices only, before payment fees, add-ons and taxes, for five app logins:
          </p>
          <ul>
            <li><strong>Jobber Connect</strong>, 5-user band: $149 a month billed annually.</li>
            <li><strong>Housecall Pro Essentials</strong>, up to 5 users: $149 a month billed annually.</li>
            <li><strong>Synchroteam Standard</strong>: first administrator free, 4 &times; $39 = $156 a month billed annually.</li>
            <li><strong>ServiceM8 Starter</strong>: $29 a month with unlimited users, but only 50 jobs a month.</li>
            <li><strong>Kickserv Start</strong>: $60 a month for 5 users (the page does not say if that is the monthly or annual rate).</li>
            <li><strong>GorillaDesk</strong>, four routes: Basic $49 + 2 &times; $50 + $30 = $179; Pro $99 + 3 &times; $50 = $249.</li>
          </ul>
          <p>
            FieldEdge, ServiceTitan, ServiceTrade and Commusoft do not publish prices, so get a written quote that
            names the number of technician and office logins. Full plan details are on each vendor&rsquo;s page in
            our <Link href="/pricing" className={A}>field service software pricing</Link> section, and our method
            is on <Link href="/how-we-review" className={A}>how we review</Link>.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            Choose on access as much as features. If you have many technicians, compare per-user prices with
            ServiceM8&rsquo;s unlimited users, GorillaDesk&rsquo;s free crew users and the mobile licenses bundled
            in FieldEdge and Service Autopilot plans. Check device requirements before buying tablets, and test the
            app on a technician login, since some tasks stay on the web.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/guides/offline-field-service-app" className="text-orange-600 hover:text-orange-800">Offline field service apps →</Link>
            <Link href="/guides/contractor-time-tracking-software" className="text-orange-600 hover:text-orange-800">Contractor time tracking →</Link>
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
