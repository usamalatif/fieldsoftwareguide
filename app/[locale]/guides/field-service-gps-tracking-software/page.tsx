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
 * /guides/field-service-gps-tracking-software: targets "field service gps tracking software",
 * "gps tracking for contractors" and "technician gps tracking". No GSC data for this topic yet.
 *
 * Keeps two kinds of tracking apart: technician location from the mobile app (live map, clock-in
 * location, waypoints) and vehicle GPS from hardware (add-on or partner). For each tool: which kind,
 * which plan, included or add-on, published price or "Not published", and anything documented about
 * when tracking runs. Facts reuse the site's verified pricing, compare and guide pages (dates in
 * `sources`) plus new reads on 2026-11-30: QuoteIQ EmployeeHub help, ServiceM8 live GPS help,
 * FieldPulse team location help and Workiz HVAC GPS page. help.housecallpro.com (employee GPS
 * article) did not resolve on 2026-11-30 and was not retried, so Housecall Pro's tracking hours are
 * "not documented in sources we could read".
 *
 * Conflicts: Jobber's help center says GPS waypoints are on "select plans" while its pricing page
 * lists GPS tracking from Connect (both stated). Older site pages describe FieldPulse's technician
 * map as real time; the newer FieldPulse help article (2026-11-30) says the team map shows the last
 * known location and is not a live GPS feed (newer used). Deliberately not used: search snippets,
 * help.workiz.com, any employee-monitoring law, Workiz's time-limited banner, PestPac (feature list
 * only), and vendors whose pages we used do not document GPS (Zuper, Synchroteam, GorillaDesk,
 * Tradify, Fergus, ServiceTrade). Nothing tested hands-on.
 */

const PATH = '/guides/field-service-gps-tracking-software'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Field Service GPS Tracking Software: Phone vs Vehicle GPS (2026)'
const DESCRIPTION =
  'Technician GPS from the mobile app vs vehicle GPS hardware in 12 field service tools: which plan or add-on, published price, and when tracking runs.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'guides/field-service-gps-tracking-software',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'GPS tracking software', href: PATH },
]

type Tool = {
  name: string
  href: string
  phone: string
  vehicle: string
  plan: string
  when: string
}

const tools: Tool[] = [
  {
    name: 'ServiceM8',
    href: '/pricing/servicem8',
    phone: 'Live staff location and status on the Dispatch Map; a Shift GPS report shows a staff member’s day',
    vehicle: 'Not mentioned',
    plan: 'Live staff GPS on every plan, including Free ($0, 1 user, 30 jobs a month)',
    when: 'While staff are clocked on and have allowed GPS access in the iOS app',
  },
  {
    name: 'Jobber',
    href: '/pricing/jobber',
    phone: 'GPS waypoints pin where a team member clocks in or completes a visit',
    vehicle: 'Tracking devices from fleet partners; no price on Jobber’s pricing page',
    plan: 'GPS tracking listed from Connect ($99 a month for 1 user, billed annually); help center says “select plans”',
    when: 'At clock-in and at visit completion',
  },
  {
    name: 'Housecall Pro',
    href: '/pricing/housecall-pro',
    phone: 'Employee GPS tracking; clock-in and clock-out locations on the time card',
    vehicle: 'Vehicle GPS through Force: $20 per vehicle a month, no contract; dashcams listed alongside',
    plan: 'Employee GPS from Essentials ($149 a month billed annually, up to 5 users)',
    when: 'Time card locations need location turned on in the app and the phone; tracking hours not documented in sources we could read',
  },
  {
    name: 'QuoteIQ',
    href: '/pricing/quoteiq',
    phone: 'EmployeeHub GPS tracking from employees’ phones, no hardware; records location at each clock punch',
    vehicle: 'Not documented',
    plan: 'Elite ($299.99 a month, 10 users) and Max ($699.99, 20 users)',
    when: 'Only while the employee is clocked in; stops at clock-out',
  },
  {
    name: 'Workiz',
    href: '/pricing/workiz',
    phone: 'Team location tracking',
    vehicle: 'Fleet tracking powered by Linxup: speed, idle time, unauthorized use, fuel levels',
    plan: 'Both listed on every plan (Standard, Pro, Ultimate); prices not published',
    when: 'Not documented on the pages we could read',
  },
  {
    name: 'FieldPulse',
    href: '/pricing/fieldpulse',
    phone: 'Team map shows each member’s last known location from the mobile app, not a live GPS feed; clock-ins and clock-outs are geo-tagged',
    vehicle: 'Fleet Tracking add-on with hardware FieldPulse supplies; vehicles update every minute',
    plan: 'Seat-based quote; Fleet Tracking priced on request',
    when: 'The team map reflects the last time each person used the app; FieldPulse points to Fleet Tracking for continuous tracking',
  },
  {
    name: 'Kickserv',
    href: '/pricing/kickserv',
    phone: 'GPS check-ins and dispatch mapping',
    vehicle: 'Not listed',
    plan: 'Run ($119 a month, 10 users) and Scale ($199, 20 users)',
    when: 'What a check-in records is not described',
  },
  {
    name: 'ServiceTitan',
    href: '/pricing/servicetitan',
    phone: 'Technician locations on the dispatch map',
    vehicle: 'Fleet Pro, a Pro product, for live vehicle tracking',
    plan: 'Quote only, priced by users; Fleet Pro sold on top',
    when: 'Not documented in the sources we used',
  },
  {
    name: 'FieldEdge',
    href: '/pricing/fieldedge',
    phone: 'Scheduling page lists real-time fleet updates; whether they come from the app or the vehicle is not stated',
    vehicle: 'GPS tracking through FleetSharp, a partner billed separately',
    plan: 'Prices not published',
    when: 'Not documented',
  },
  {
    name: 'Service Fusion',
    href: '/pricing/service-fusion',
    phone: 'GPS map on the schedule; where the location comes from is not described',
    vehicle: 'GPS Fleet Tracking add-on: trips, distance, idle time and driving behavior',
    plan: 'Add-on on every plan (plans from $220 a month billed annually, unlimited users); add-on price not published',
    when: 'Not documented',
  },
  {
    name: 'Commusoft',
    href: '/pricing/commusoft',
    phone: 'App geofencing updates job status; a live technician map is not documented',
    vehicle: 'Fleet+ with trackers hardwired into vehicles: locations, route history, driver behavior',
    plan: 'Add-on; Commusoft publishes no prices',
    when: 'Not documented',
  },
  {
    name: 'FieldRoutes',
    href: '/pricing/fieldroutes',
    phone: 'Not documented in the sources we used',
    vehicle: 'Fleet Pro from ServiceTitan, using Azuga hardware',
    plan: 'Listed as an add-on; no price published',
    when: 'Not documented; hardware must be returned within 15 days after the subscription ends',
  },
]

const cols: { key: keyof Omit<Tool, 'name' | 'href'>; label: string }[] = [
  { key: 'phone', label: 'Technician location (mobile app)' },
  { key: 'vehicle', label: 'Vehicle GPS (hardware)' },
  { key: 'plan', label: 'Plan and price' },
  { key: 'when', label: 'When it records' },
]

const faqs = [
  {
    question: 'What is the difference between technician GPS tracking and vehicle GPS?',
    answer:
      'Technician tracking uses the field service app on each person’s phone: a live map, the location of a clock-in, or a waypoint when a visit is completed. Vehicle GPS uses a device installed in the truck and reports on the vehicle, such as trips, idle time or driving behavior. In the tools we checked, phone tracking is usually part of a plan, while vehicle GPS is an add-on or a partner product.',
  },
  {
    question: 'Which field service software includes GPS tracking on the cheapest plan?',
    answer:
      'ServiceM8 lists live staff GPS on every plan, including its $0 plan for one user and 30 jobs a month. Jobber lists GPS tracking from Connect, $99 a month for one user billed annually. Housecall Pro adds employee GPS on Essentials, $149 a month billed annually for up to 5 users. Workiz lists team location tracking on every plan but does not publish prices.',
  },
  {
    question: 'How much does vehicle GPS tracking cost?',
    answer:
      'Only Housecall Pro publishes a price among the tools we checked: vehicle GPS through Force at $20 per vehicle a month with no contract, so three trucks come to $60 a month. ServiceTitan Fleet Pro, FieldRoutes Fleet Pro, FieldPulse Fleet Tracking, Commusoft Fleet+, Service Fusion GPS Fleet Tracking and FieldEdge’s FleetSharp partner publish no price.',
  },
  {
    question: 'Do field service apps track technicians after they clock out?',
    answer:
      'In the tools that document it, tracking is tied to the clock. QuoteIQ’s help center says EmployeeHub tracks location only while the employee is clocked in and stops at clock-out, and ServiceM8 shows live staff locations on its Dispatch Map when staff are clocked on. Jobber’s waypoints are recorded at clock-in and visit completion. The other tools here do not document tracking hours in the sources we used, so ask before you buy.',
  },
  {
    question: 'Do I need hardware for GPS tracking?',
    answer:
      'Not for technician tracking in the app: QuoteIQ says EmployeeHub uses phone GPS with no extra hardware, and ServiceM8 and Housecall Pro employee GPS run on the phone app. Vehicle GPS does use hardware. Commusoft Fleet+ uses trackers hardwired into vehicles, FieldPulse supplies its Fleet Tracking hardware, and FieldRoutes Fleet Pro uses Azuga devices.',
  },
  {
    question: 'Are there rules about tracking employees with GPS?',
    answer:
      'We do not cover legal requirements, and none of the vendor pages we used set them out. Check the rules that apply to your business and location before you turn tracking on, and tell your team what is recorded and when.',
  },
]

const sources = [
  { name: 'ServiceM8 pricing (live staff GPS on every plan, Free plan limits)', url: 'https://www.servicem8.com/us/pricing', checked: '2026-11-24' },
  { name: 'ServiceM8 help: live GPS tracking of technicians (clocked on, iOS, Shift GPS report)', url: 'https://support.servicem8.com/questions/staff/does-servicem8-support-live-gps-tracking-of-technicians.md', checked: '2026-11-30' },
  { name: 'Jobber pricing (GPS tracking from Connect, fleet partners)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-19' },
  { name: 'Jobber help: GPS waypoint tracking (select plans)', url: 'https://help.getjobber.com/en/articles/gps-waypoint-tracking/', checked: '2026-11-19' },
  { name: 'Housecall Pro pricing (employee GPS on Essentials; vehicle GPS and dashcams add-on)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'Housecall Pro help: vehicle GPS tracking (Force, $20 per vehicle a month)', url: 'https://help.housecallpro.com/en/articles/6060351-vehicle-gps-tracking-overview', checked: '2026-11-24' },
  { name: 'Housecall Pro help: time tracking overview (clock-in and clock-out locations)', url: 'https://help.housecallpro.com/en/articles/2795146-time-tracking-overview', checked: '2026-11-26' },
  { name: 'QuoteIQ pricing (Elite and Max plans, users)', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
  { name: 'QuoteIQ help: EmployeeHub GPS tracking (clocked in only, phone GPS)', url: 'https://intercom.help/quoteiq/en/articles/14442846-employeehub-gps-tracking-time-tracking-sales-amp-team-communication', checked: '2026-11-30' },
  { name: 'Workiz pricing plans (team location and fleet tracking on every plan)', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-11-21' },
  { name: 'Workiz HVAC GPS tracking software (powered by Linxup)', url: 'https://www.workiz.com/industries/hvac/hvac-gps-tracking-software/', checked: '2026-11-30' },
  { name: 'FieldPulse help: checking the location of your team members', url: 'https://help.fieldpulse.com/using-fieldpulse/users-teams/checking-the-location-of-your-team-members', checked: '2026-11-30' },
  { name: 'FieldPulse help: employee timesheets (geo-tagged clock-ins)', url: 'https://help.fieldpulse.com/using-fieldpulse/work/employee-timesheets.md', checked: '2026-11-26' },
  { name: 'FieldPulse pricing (seat-based quote, Fleet Tracking hardware)', url: 'https://www.fieldpulse.com/pricing', checked: '2026-11-24' },
  { name: 'FieldPulse fleet management (vehicles update every minute)', url: 'https://www.fieldpulse.com/features/fleet-management', checked: '2026-11-19' },
  { name: 'FieldPulse Terms of Service (Fleet Tracking billed until hardware returned)', url: 'https://www.fieldpulse.com/terms-of-service', checked: '2026-11-24' },
  { name: 'Kickserv pricing (GPS check-ins and dispatch mapping on Run)', url: 'https://www.kickserv.com/pricing', checked: '2026-11-24' },
  { name: 'ServiceTitan dispatch software (technician locations on the map)', url: 'https://www.servicetitan.com/features/dispatch-software', checked: '2026-11-19' },
  { name: 'ServiceTitan Fleet Pro', url: 'https://www.servicetitan.com/features/pro/fleet', checked: '2026-11-19' },
  { name: 'ServiceTitan help: dispatch and track your technicians (Fleet Pro)', url: 'https://help.servicetitan.com/docs/dispatch-and-track-your-technicians', checked: '2026-11-17' },
  { name: 'FieldEdge scheduling and dispatching (real-time fleet updates)', url: 'https://fieldedge.com/field-service-software/scheduling-and-dispatching/', checked: '2026-11-24' },
  { name: 'FieldEdge partners (FleetSharp)', url: 'https://fieldedge.com/partners/', checked: '2026-11-24' },
  { name: 'FieldEdge pricing (Request Pricing)', url: 'https://fieldedge.com/pricing/', checked: '2026-11-24' },
  { name: 'Service Fusion pricing (GPS Fleet Tracking add-on, FAQ)', url: 'https://www.servicefusion.com/pricing', checked: '2026-11-24' },
  { name: 'Service Fusion scheduling software (GPS map)', url: 'https://www.servicefusion.com/field-service-scheduling-software', checked: '2026-11-24' },
  { name: 'Commusoft Fleet+ fleet management', url: 'https://www.commusoft.com/en-us/features/fleet-management-software/', checked: '2026-11-24' },
  { name: 'Commusoft mobile workforce management (geofencing)', url: 'https://www.commusoft.com/en-us/features/mobile-workforce-management-software/', checked: '2026-11-24' },
  { name: 'FieldRoutes pest control software (Fleet Pro add-on)', url: 'https://www.fieldroutes.com/solutions/pest-control-software', checked: '2026-11-28' },
  { name: 'FieldRoutes Terms of Service (Fleet Pro Azuga hardware, shipping, return)', url: 'https://www.fieldroutes.com/terms-of-service', checked: '2026-11-28' },
  { name: 'Service Autopilot pricing (FleetSharp integration, Call for Pricing)', url: 'https://www.serviceautopilot.com/pricing/', checked: '2026-11-29' },
  { name: 'Markate pricing (time and location tracking)', url: 'https://www.markate.com/pricing', checked: '2026-11-29' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function FieldServiceGpsTrackingSoftwarePage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="guides/field-service-gps-tracking-software"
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
            Field service GPS tracking: <span className="text-orange-400">phone tracking vs vehicle GPS</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Twelve field service tools checked against their own pricing pages and help centers in November
            2026: what each tracks, on which plan, what it costs and when it records a location.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            Field service tools track location in two ways. <strong>Technician tracking</strong> comes from the
            mobile app on each phone and is usually part of a plan: <strong>ServiceM8</strong> on every plan
            including its $0 plan, <strong>Jobber</strong> from Connect ($99 a month billed annually),{' '}
            <strong>Housecall Pro</strong> from Essentials ($149) and <strong>QuoteIQ</strong> on Elite
            ($299.99). <strong>Vehicle GPS</strong> uses hardware in the truck and is almost always an add-on or
            partner product; only Housecall Pro publishes a price, $20 per vehicle a month through Force. QuoteIQ
            and ServiceM8 document that tracking runs while a person is clocked in.
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="two-kinds">Two kinds of GPS tracking</h2>
          <ul>
            <li>
              <strong>Technician location from the mobile app</strong>: the phone&rsquo;s GPS feeds a live map,
              stamps a clock-in, or drops a waypoint when a visit is completed. No hardware, but it depends on
              each person having the app installed with location access turned on.
            </li>
            <li>
              <strong>Vehicle GPS</strong>: a tracker plugged into or wired into the truck reports trips, idle
              time and driving behavior. Vendors usually sell it as an add-on, often built by a telematics
              partner, with its own hardware, shipping and return rules.
            </li>
          </ul>
          <p>
            This guide covers only location tracking. How tools use locations to reorder stops is in our{' '}
            <Link href="/guides/route-optimization-software" className={A}>route optimization software</Link>{' '}
            guide, and GPS on timesheets in{' '}
            <Link href="/guides/contractor-time-tracking-software" className={A}>contractor time tracking software</Link>.
          </p>
        </div>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>GPS tracking compared by tool</h2>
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
          <h2 id="phone">Technician tracking from the mobile app</h2>

          <h3>ServiceM8</h3>
          <p>
            ServiceM8&rsquo;s pricing page lists live staff GPS on every plan, including Free. Its help center
            says the Dispatch Map shows live staff location and status when staff are clocked on and have allowed
            GPS access in the iOS app, including whether someone is navigating to or checked in to a job. For
            history, it points to the Shift GPS report for staff on the iOS app and the Job Checkout Report for
            visits. See <Link href="/pricing/servicem8" className={A}>ServiceM8 pricing</Link>.
          </p>

          <h3>QuoteIQ</h3>
          <p>
            QuoteIQ puts EmployeeHub, which includes GPS tracking, on Elite ($299.99 a month for 10 users) and
            Max ($699.99 for 20). Its help center says it uses phone GPS with no extra hardware or vehicle
            trackers, records the location at each clock punch, and tracks only while the employee is clocked in;
            when they clock out, tracking stops. Who can see locations is controlled by permissions. See{' '}
            <Link href="/pricing/quoteiq" className={A}>QuoteIQ pricing</Link>.
          </p>

          <h3>Jobber</h3>
          <p>
            Jobber&rsquo;s pricing page lists GPS tracking from Connect, $99 a month for one user billed annually
            (prices in USD). Its help center describes GPS waypoints that pin where a team member is when they
            clock in or complete a visit, and says waypoints are on &ldquo;select plans&rdquo;, so confirm your
            plan includes them. That is a record of points in the day rather than a continuous trail. See{' '}
            <Link href="/pricing/jobber" className={A}>Jobber pricing</Link>.
          </p>

          <h3>Housecall Pro</h3>
          <p>
            Housecall Pro adds employee GPS tracking on Essentials, $149 a month billed annually for up to five
            users. Its time tracking help article says clock-in and clock-out locations show on each time card
            when location is turned on in both the app and the phone. We could not read its employee GPS article,
            so we do not know from Housecall Pro&rsquo;s own pages when live tracking runs; ask before you buy.
            See <Link href="/pricing/housecall-pro" className={A}>Housecall Pro pricing</Link>.
          </p>

          <h3>FieldPulse, Kickserv, Workiz and Markate</h3>
          <p>
            <strong>FieldPulse</strong>&rsquo;s help center says its team map shows where each person was the last
            time they used the mobile app and is &ldquo;not a live GPS feed&rdquo;; seeing it needs an
            administrator permission. It geo-tags every clock-in and clock-out made in the app, and for continuous
            tracking it points to its Fleet Tracking add-on. <strong>Kickserv</strong> lists GPS check-ins and
            dispatch mapping on Run ($119 a month for 10 users) and Scale without saying what a check-in records.{' '}
            <strong>Workiz</strong> lists team location tracking on every plan but publishes no prices.{' '}
            <strong>Markate</strong> lists &ldquo;time and location tracking&rdquo; among the features on its
            pricing page, with no further detail.
          </p>

          <h2 id="vehicle">Vehicle GPS: add-ons and partners</h2>
          <p>
            Every tool here that documents vehicle GPS sells it as an add-on or through a partner, except
            Workiz, which lists fleet tracking on every plan through Linxup. What each documents:
          </p>
          <ul>
            <li><strong>Housecall Pro</strong>: vehicle GPS powered by Force, $20 per vehicle a month with no contract; it adds a live location link to the on-my-way text. Dashcams are listed with it on the pricing page.</li>
            <li><strong>ServiceTitan</strong>: Fleet Pro, one of its Pro products sold on top of a package, for live vehicle tracking. No price is published.</li>
            <li><strong>FieldRoutes</strong>: Fleet Pro from ServiceTitan, listed as an add-on and built on Azuga hardware. Its terms charge shipping and require the hardware back within 15 days after the subscription ends, or you pay its retail price.</li>
            <li><strong>FieldPulse</strong>: Fleet Tracking with hardware FieldPulse supplies, updating vehicles every minute. Its terms keep charging the subscription until all hardware is returned.</li>
            <li><strong>Commusoft</strong>: Fleet+, with trackers hardwired into vehicles, showing locations, route history and driver behavior. No price is published.</li>
            <li><strong>Service Fusion</strong>: GPS Fleet Tracking, an add-on on every plan, which its pricing FAQ says shows trips, distance, idle time and driving behavior. No price is published.</li>
            <li><strong>Workiz</strong>: fleet tracking powered by Linxup, covering vehicle speed, idle time, unauthorized use and fuel levels. Whether you need a separate Linxup account or device is not stated on the pages we read.</li>
            <li><strong>FieldEdge</strong> and <strong>Service Autopilot</strong>: GPS through FleetSharp. FieldEdge lists it as a partner billed separately; Service Autopilot&rsquo;s pricing chart marks its FleetSharp integration &ldquo;Call for Pricing&rdquo;.</li>
            <li><strong>Jobber</strong>: points to tracking devices from fleet partners, without a price.</li>
          </ul>
          <p>
            Because only one price is published, the only cost example we can give is Housecall Pro&rsquo;s: three
            trucks at $20 each come to $60 a month, or $720 over 12 months, on top of the plan. For hardware return
            rules and other one-off costs, see our{' '}
            <Link href="/guides/field-service-software-onboarding-costs" className={A}>onboarding costs</Link> guide.
          </p>

          <h2 id="when">When does tracking run?</h2>
          <p>
            Few vendors document this. QuoteIQ says EmployeeHub tracks only while someone is clocked in.
            ServiceM8 shows live locations when staff are clocked on and have allowed GPS in the iOS app. Jobber
            records waypoints at clock-in and at visit completion, and FieldPulse&rsquo;s team map reflects the
            last time someone used the app. Vehicle trackers report on the truck rather than the person, and none
            of the vehicle GPS pages we used say when tracking pauses, so ask.
          </p>
          <p>
            Before you switch tracking on, check the rules that apply to your business and location, and tell
            your team what is recorded, when, and who can see it.
          </p>

          <h2 id="choose">How to choose</h2>
          <ul>
            <li><strong>A live map at the lowest cost</strong>: ServiceM8 lists live staff GPS on every plan; Jobber lists GPS tracking from Connect.</li>
            <li><strong>Tracking tied to the clock</strong>: QuoteIQ (Elite and Max) documents tracking only while clocked in; Jobber waypoints and Housecall Pro time cards record clock-in locations.</li>
            <li><strong>Vehicle GPS with a known price</strong>: Housecall Pro through Force, $20 per vehicle a month.</li>
            <li><strong>Vehicle GPS from your existing provider</strong>: Workiz (Linxup), FieldEdge and Service Autopilot (FleetSharp), or Jobber&rsquo;s fleet partners. Get each partner price in writing.</li>
          </ul>
          <p>
            For where the map sits in the dispatch board, see{' '}
            <Link href="/guides/field-service-scheduling-software" className={A}>field service scheduling software</Link>; for
            location permissions, offline use and the rest of the technician app, the{' '}
            <Link href="/guides/field-service-mobile-app" className={A}>field service mobile app</Link> guide. How we
            check vendors is on <Link href="/how-we-review" className={A}>how we review</Link>.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            Decide first whether you need to see people or trucks. Phone-based technician tracking comes with a
            plan at ServiceM8, Jobber, Housecall Pro and QuoteIQ. Vehicle GPS is an add-on or partner product
            almost everywhere, and only Housecall Pro publishes its price, so get the rest quoted with hardware
            and return terms in writing.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/guides/route-optimization-software" className="text-orange-600 hover:text-orange-800">Route optimization software →</Link>
            <Link href="/guides/contractor-time-tracking-software" className="text-orange-600 hover:text-orange-800">Contractor time tracking →</Link>
            <Link href="/guides/field-service-scheduling-software" className="text-orange-600 hover:text-orange-800">Field service scheduling software →</Link>
            <Link href="/guides/field-service-mobile-app" className="text-orange-600 hover:text-orange-800">Field service mobile app →</Link>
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
