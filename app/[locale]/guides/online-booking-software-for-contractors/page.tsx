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
 * /guides/online-booking-software-for-contractors: targets "online booking software for contractors",
 * "field service online booking" and "contractor booking software". No GSC data for this topic yet.
 *
 * Keeps two things apart: self-scheduling (the customer picks a time from your availability) and
 * request forms (the customer describes the job and you call back to schedule). For each tool: which
 * plan, included or add-on, what the customer picks, whether the booking lands as a confirmed job or
 * waits for approval, and payment, Google and website options. Facts reuse the site's verified
 * pricing, compare and guide pages (dates in `sources`) plus six new reads on 2026-12-01: ServiceM8
 * help FAQ on online booking, Workiz online booking page, GorillaDesk online booking help (dated
 * April 26, 2025), FieldPulse booking portal help, Markate online booking FAQ (modified August 26,
 * 2025) and QuoteIQ InstaSchedule help (dated October 15, 2026). Jobber and Housecall Pro sites and
 * help.housecallpro.com were not fetched, so their approval flow and time choice are "not documented
 * in our sources".
 *
 * Conflicts: older site pages (scheduling and HVAC dispatch guides) say FieldPulse's booking portal
 * adds jobs straight to the schedule; the newer FieldPulse help article (2026-12-01) makes that a
 * setting ("Leave the setting off to approve each request manually"), so the newer source is used. ServiceM8's pricing page lists online booking on every plan while its help FAQ says booking
 * pages come from its Services add-on and names no price (both stated). QuoteIQ's pricing page lists
 * InstaSchedule on Elite and its help article says Elite and Max (both stated; Max is the higher
 * plan). Deliberately not used: search snippets, Workiz's time-limited banner, help.workiz.com,
 * ServiceTitan per-technician wording on older pages (priced by users), Service Fusion (online
 * booking not confirmed), any consumer or payment law, and lenders' terms. Nothing tested hands-on.
 */

const PATH = '/guides/online-booking-software-for-contractors'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Online Booking Software for Contractors: Plans Compared (2026)'
const DESCRIPTION =
  'Which field service tools let customers book a time slot or send a request online, on which plan, at what cost, and whether you approve each booking.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'guides/online-booking-software-for-contractors',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'Online booking software', href: PATH },
]

type Tool = {
  name: string
  href: string
  plan: string
  kind: string
  picks: string
  lands: string
  extras: string
}

const tools: Tool[] = [
  {
    name: 'ServiceM8',
    href: '/pricing/servicem8',
    plan: 'Every plan, including Free ($0, 1 user, 30 jobs a month); Starter $29 for 50 jobs',
    kind: 'Self-scheduling, plus enquiry and quote request pages, through its Services add-on',
    picks: 'A price and a time',
    lands: 'Automatic confirmation sent to the customer; whether staff approve first is not documented',
    extras: 'Booking form for your website; deposits and Google booking not documented in our sources',
  },
  {
    name: 'Jobber',
    href: '/pricing/jobber',
    plan: 'Core and up: $29 a month billed annually, $49 monthly (1 user)',
    kind: 'Online booking and request forms',
    picks: 'Not documented in our sources',
    lands: 'Not documented in our sources',
    extras: 'Not documented in our sources',
  },
  {
    name: 'Housecall Pro',
    href: '/pricing/housecall-pro',
    plan: 'Basic and up: $59 a month billed annually, $79 monthly (1 user)',
    kind: 'Online booking',
    picks: 'Not documented in our sources',
    lands: 'Not documented in our sources',
    extras: 'Book from Google or your website; a Book online button in the customer portal',
  },
  {
    name: 'Workiz',
    href: '/pricing/workiz',
    plan: 'Every plan (Standard, Pro, Ultimate); prices not published',
    kind: 'Self-scheduling',
    picks: 'A service and an available time slot; you set booking windows and minimum notice',
    lands: 'Your choice: active jobs, or pending leads to review first',
    extras: 'Full or partial payment at booking; slots sync with your Google Business Profile; embed code or link',
  },
  {
    name: 'FieldPulse',
    href: '/pricing/fieldpulse',
    plan: 'Seat-based quote; plan not stated',
    kind: 'Both: Book a Service (request, no time) or Book & Schedule a Service (customer picks a time)',
    picks: 'An exact time, or only a service; Smart Scheduler shows times that fit your team’s calendars',
    lands: 'Request for you to approve unless you turn on automatic scheduling',
    extras: 'Deposit or full payment needs FieldPulse Payments; iframe embed or direct link',
  },
  {
    name: 'GorillaDesk',
    href: '/pricing/gorilladesk',
    plan: 'Pro: $99 a month for the first route',
    kind: 'Self-scheduling',
    picks: 'A service, a day and a time slot',
    lands: 'Pending until a user confirms it',
    extras: 'Card payment if you require it; embed code for your website',
  },
  {
    name: 'Markate',
    href: '/pricing/markate',
    plan: 'Online Booking add-on $10 a month on top of $45.95 a month billed yearly or $49.95 monthly',
    kind: 'Self-scheduling or inquiries',
    picks: 'A time slot, if you turn time slots on',
    lands: 'Confirmed once any required deposit is paid; appears in Calendar, Open Leads or Unscheduled by your settings',
    extras: 'Optional deposit; Reserve with Google; website code, booking link and Facebook button',
  },
  {
    name: 'QuoteIQ',
    href: '/pricing/quoteiq',
    plan: 'Website contact form on Pro ($199.99 a month); InstaSchedule on Elite ($299.99) and Max ($699.99)',
    kind: 'Request form on Pro; self-scheduling after an accepted estimate on Elite',
    picks: 'An open time from your QuoteIQ calendar',
    lands: 'Schedule Request tab, where you approve, decline or reschedule',
    extras: 'Tied to estimates sent through InstaQuote; a standalone booking link is not described',
  },
  {
    name: 'ServiceTitan',
    href: '/pricing/servicetitan',
    plan: 'Scheduling Pro, sold on top of a package (Core, Demand AI, Field AI, MAX); quote only',
    kind: 'Self-scheduling online and by text, 24/7',
    picks: 'Times that follow your capacity rules',
    lands: 'Not documented in our sources',
    extras: 'Members can book their own maintenance visits',
  },
  {
    name: 'FieldEdge',
    href: '/pricing/fieldedge',
    plan: 'Consumer Management Portal included on Elite; call for pricing on Select and Premier',
    kind: 'Request form',
    picks: 'No time; customers submit a service request',
    lands: 'A request for your office to schedule',
    extras: 'Part of the customer portal',
  },
  {
    name: 'Kickserv',
    href: '/pricing/kickserv',
    plan: 'Contact form on Start: $60 a month for 5 users',
    kind: 'Request form; self-booking not stated',
    picks: 'No time; customers send a request',
    lands: 'A request for your office to schedule',
    extras: 'A Contact Form button in the Customer Center',
  },
  {
    name: 'Synchroteam',
    href: '/pricing/synchroteam',
    plan: 'Standard and up: $39 per user a month billed annually, $49 monthly',
    kind: 'Online booking form',
    picks: 'Not documented in our sources',
    lands: 'Not documented in our sources',
    extras: 'Not documented in our sources',
  },
]

const cols: { key: keyof Omit<Tool, 'name' | 'href'>; label: string }[] = [
  { key: 'plan', label: 'Plan and price' },
  { key: 'kind', label: 'Booking or request' },
  { key: 'picks', label: 'What the customer picks' },
  { key: 'lands', label: 'How it lands' },
  { key: 'extras', label: 'Payment, Google and website' },
]

const faqs = [
  {
    question: 'What is the difference between online booking and a request form?',
    answer:
      'With self-scheduling, the customer picks a time from the availability you set, and the booking can land on your calendar. With a request form, the customer describes the job and your office calls or texts back to set a time. Some tools do both: FieldPulse offers a request-only mode and a mode where the customer picks a time, and QuoteIQ has a contact form on Pro and self-scheduling on Elite.',
  },
  {
    question: 'Which field service software includes online booking on the cheapest plan?',
    answer:
      'ServiceM8 lists online booking on every plan, including its $0 plan for one user and 30 jobs a month. Jobber includes online booking and request forms on Core, $29 a month billed annually for one user, and Housecall Pro includes it on Basic, $59 billed annually. Workiz lists it on every plan but does not publish prices. Markate sells it as a $10 a month add-on.',
  },
  {
    question: 'Do online bookings go straight onto my schedule?',
    answer:
      'It depends on the tool and your settings. GorillaDesk keeps every online booking Pending until a user confirms it, and QuoteIQ puts InstaSchedule bookings in a Schedule Request tab to approve, decline or reschedule. Workiz lets you choose between active jobs and pending leads, and FieldPulse schedules automatically only if you turn that setting on. Markate confirms a booking once any required deposit is paid.',
  },
  {
    question: 'Can customers book from Google?',
    answer:
      'Workiz says its available time slots and services sync with your Google Business Profile, Markate supports Reserve with Google once your business details match, and Housecall Pro lists booking from Google or your website. The other tools here do not document Google booking in the sources we used.',
  },
  {
    question: 'Can I take a deposit when a customer books online?',
    answer:
      'Workiz can require full or partial payment at booking, FieldPulse can require a deposit or full payment if you use FieldPulse Payments, Markate takes an optional percentage or fixed deposit when online payments are enabled, and GorillaDesk can require a card payment. Card processing fees are covered in our invoicing guide.',
  },
  {
    question: 'Is online booking the same as a customer portal?',
    answer:
      'No. Online booking is for new or existing customers to book or request work. A customer portal is where an existing customer logs in to see quotes, invoices and appointments. Some portals link to booking, such as Housecall Pro’s Book online button and FieldPulse’s Submit Request tab, and FieldEdge’s portal takes service requests.',
  },
]

const sources = [
  { name: 'ServiceM8 pricing (online booking on every plan; clients get a price, pick a time and book)', url: 'https://www.servicem8.com/us/pricing', checked: '2026-11-24' },
  { name: 'ServiceM8 help: can customers book jobs online (Services add-on, automatic confirmations, enquiry option)', url: 'https://support.servicem8.com/questions/general/can-customers-book-jobs-online-through-servicem8.md', checked: '2026-12-01' },
  { name: 'Jobber pricing (online booking and request forms on Core; prices)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
  { name: 'Housecall Pro pricing (online booking from Basic, from Google or your website)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'Housecall Pro help: customer guide to the portal (Book online)', url: 'https://help.housecallpro.com/en/articles/8474580-customer-guide-to-the-portal', checked: '2026-11-26' },
  { name: 'Housecall Pro help: using the customer portal (Book online needs first and last name)', url: 'https://help.housecallpro.com/en/articles/8448657-using-the-customer-portal', checked: '2026-11-26' },
  { name: 'Workiz pricing plans (online booking on every plan)', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-11-24' },
  { name: 'Workiz online booking (slots, active jobs or pending leads, payment, Google Business Profile)', url: 'https://www.workiz.com/features/online-booking/', checked: '2026-12-01' },
  { name: 'FieldPulse help: booking portal (modes, Smart Scheduler, automatic scheduling, payments, embed)', url: 'https://help.fieldpulse.com/using-fieldpulse/work/booking-portal.md', checked: '2026-12-01' },
  { name: 'FieldPulse help: customer portal view (Submit Request opens the booking portal)', url: 'https://help.fieldpulse.com/customers/customer-portal/portal-customer-view', checked: '2026-11-26' },
  { name: 'FieldPulse pricing (seat-based quote)', url: 'https://www.fieldpulse.com/pricing', checked: '2026-11-24' },
  { name: 'GorillaDesk pricing (Pro plan, first route)', url: 'https://gorilladesk.com/pricing/', checked: '2026-11-25' },
  { name: 'GorillaDesk help: online booking (Pro plan, Pending until confirmed)', url: 'https://intercom.help/gorilladesk/en/articles/8396295-online-booking', checked: '2026-12-01' },
  { name: 'Markate pricing (plans, Online Booking add-on $10 a month)', url: 'https://www.markate.com/pricing', checked: '2026-11-29' },
  { name: 'Markate help: online booking FAQs (time slots, deposits, Reserve with Google, website integration)', url: 'https://markate.freshdesk.com/support/solutions/articles/14000159361-online-booking-faqs', checked: '2026-12-01' },
  { name: 'QuoteIQ pricing (Pro website contact form; Elite InstaQuote and InstaSchedule)', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
  { name: 'QuoteIQ help: how to set up InstaSchedule (Elite and Max, Schedule Request tab)', url: 'https://intercom.help/quoteiq/en/articles/11370556-how-to-set-up-instaschedule', checked: '2026-12-01' },
  { name: 'ServiceTitan pricing (Core, Demand AI, Field AI, MAX; Pro products)', url: 'https://www.servicetitan.com/pricing', checked: '2026-11-24' },
  { name: 'ServiceTitan Scheduling Pro (24/7 online and SMS booking, capacity rules)', url: 'https://www.servicetitan.com/features/pro/scheduling', checked: '2026-11-19' },
  { name: 'ServiceTitan help: book recurring services with Scheduling Pro', url: 'https://help.servicetitan.com/docs/book-recurring-service-appointments-with-scheduling-pro', checked: '2026-11-20' },
  { name: 'FieldEdge pricing (Consumer Management Portal on Elite)', url: 'https://fieldedge.com/pricing/', checked: '2026-11-24' },
  { name: 'FieldEdge Consumer Management Portal (submit requests for service)', url: 'https://fieldedge.com/consumer-management-portal/', checked: '2026-11-24' },
  { name: 'Kickserv pricing (contact form on Start)', url: 'https://www.kickserv.com/pricing', checked: '2026-11-24' },
  { name: 'Kickserv help: the Customer Center (Contact Form button)', url: 'https://help.kickserv.com/article/80-the-customer-center', checked: '2026-11-24' },
  { name: 'Synchroteam pricing (Standard includes all features except Route Optimization)', url: 'https://www.synchroteam.com/pricing.php', checked: '2026-11-28' },
  { name: 'Synchroteam feature list (online booking form)', url: 'https://www.synchroteam.com/product-tour-feature-list.php', checked: '2026-11-30' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function OnlineBookingSoftwareForContractorsPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="guides/online-booking-software-for-contractors"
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
            Online booking for contractors: <span className="text-orange-400">self-scheduling vs request forms</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Twelve field service tools checked against their own pricing pages and help centers: which plan
            lets customers book online, what they can pick, and whether you approve each booking.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            Online booking comes in two kinds. <strong>Self-scheduling</strong> lets the customer pick a time
            from your availability; <strong>request forms</strong> collect the job details and leave the time to
            your office. Online booking is on the entry plan at <strong>ServiceM8</strong> (including its $0
            plan), <strong>Jobber</strong> (Core, $29 a month billed annually), <strong>Housecall Pro</strong>{' '}
            (Basic, $59) and <strong>Workiz</strong> (every plan, prices not published). Customers pick a time
            slot on GorillaDesk Pro ($99), with Markate&rsquo;s $10 add-on, and on QuoteIQ Elite ($299.99).
            GorillaDesk and QuoteIQ hold bookings for your approval; Workiz and FieldPulse let you choose.
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="two-kinds">Self-scheduling or a request form?</h2>
          <ul>
            <li>
              <strong>Self-scheduling</strong>: the customer picks a service and a time slot that fits the
              availability you set, sometimes pays a deposit, and gets a confirmation. Depending on the tool and
              your settings, the booking becomes a job on the calendar or waits for someone in the office to
              accept it.
            </li>
            <li>
              <strong>Request form</strong>: the customer describes the job and leaves contact details, with no
              time attached. Your office follows up to quote or schedule. This suits work you need to see or
              price before you commit a slot.
            </li>
          </ul>
          <p>
            This guide covers only how customers book or request work online. The dispatch board those bookings
            land on is in our{' '}
            <Link href="/guides/field-service-scheduling-software" className={A}>field service scheduling software</Link>{' '}
            guide, and the logged-in area where existing customers see quotes, invoices and history is in{' '}
            <Link href="/guides/customer-portal-software" className={A}>customer portal software</Link>.
          </p>
        </div>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Online booking compared by tool</h2>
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
          <h2 id="self-scheduling">Tools where customers pick a time</h2>

          <h3>Workiz</h3>
          <p>
            Workiz lists online booking on every plan (Standard, Pro and Ultimate), though it publishes no
            prices. Its online booking page says clients can only choose from available slots, and you can set
            booking windows and minimum notice. You decide whether new bookings enter Workiz as active jobs or
            as pending leads for your team to review, and you can require full or partial payment at booking.
            Available slots and services sync with your Google Business Profile, and you can embed the booker on
            your website or share the link. See <Link href="/pricing/workiz" className={A}>Workiz pricing</Link>.
          </p>

          <h3>FieldPulse</h3>
          <p>
            FieldPulse&rsquo;s booking portal has two modes. With &ldquo;Contact Us and Book a Service&rdquo;
            the customer chooses a service but no time, and you review the request. With &ldquo;Contact Us and
            Book &amp; Schedule a Service&rdquo; the customer picks an exact time. General Availability offers
            fixed slots by day and hour and does not check your team&rsquo;s schedule; the Smart Scheduler, which
            FieldPulse recommends, shows only times that fit your team&rsquo;s calendars. A request becomes a
            scheduled job automatically only if you turn on that setting, and its help article says the
            confirmation email &ldquo;does not mean the appointment is confirmed.&rdquo; Each service can show no
            price, a price, a required deposit or full payment; taking payment needs FieldPulse Payments. You
            embed it with an iframe or send the link. FieldPulse does not name a plan for it. See{' '}
            <Link href="/pricing/fieldpulse" className={A}>FieldPulse pricing</Link>.
          </p>

          <h3>GorillaDesk</h3>
          <p>
            GorillaDesk&rsquo;s help center puts online booking on the Pro plan ($99 a month for the first
            route). Customers choose a service, then a day, then a time slot, fill in their details and pay by
            card if you require it. Every new booking starts as Pending until a user confirms it. You add it to
            your website with an installation code. See <Link href="/pricing/gorilladesk" className={A}>GorillaDesk pricing</Link>.
          </p>

          <h3>Markate</h3>
          <p>
            Markate sells Online Booking as a $10 a month add-on on top of its plan ($45.95 a month billed
            yearly or $49.95 monthly for an owner operator). Its help center says customers see available time
            slots when you turn them on, and can also send an inquiry. Deposits are optional, as a percentage or
            a fixed amount, and need online payments enabled; once the deposit is paid, the booking is confirmed
            and shows in your Calendar, Open Leads or Unscheduled list depending on your settings. You can embed
            it on your website, share a booking link, add a Book Now button on Facebook, or use Reserve with
            Google once your business details match. See <Link href="/pricing/markate" className={A}>Markate pricing</Link>.
          </p>

          <h3>QuoteIQ</h3>
          <p>
            QuoteIQ splits intake by plan. Pro ($199.99 a month) adds a website contact form, which is a request
            form. InstaSchedule, on Elite ($299.99) and Max ($699.99), lets a customer pick an open time from your
            QuoteIQ calendar after accepting an estimate. Those bookings appear in a Schedule Request tab where
            you approve, decline or reschedule them. The help article describes booking only after an estimate,
            not a standalone booking page. See <Link href="/pricing/quoteiq" className={A}>QuoteIQ pricing</Link>.
          </p>

          <h3>ServiceM8</h3>
          <p>
            ServiceM8&rsquo;s pricing page lists online booking on every plan, including Free, where clients get
            a price, pick a time and book. Its help center says the booking pages come with its Services add-on,
            can ask the questions you need for pricing and scheduling, and send automatic confirmations once a
            customer books; a simpler enquiry form is also available. The help article names no separate price
            and does not say whether staff approve bookings first. See{' '}
            <Link href="/pricing/servicem8" className={A}>ServiceM8 pricing</Link>.
          </p>

          <h3>Jobber and Housecall Pro</h3>
          <p>
            <strong>Jobber</strong> includes online booking and request forms on Core, $29 a month billed
            annually or $49 monthly for one user. <strong>Housecall Pro</strong> includes online booking on
            Basic, $59 a month billed annually or $79 monthly, and lists booking from Google or your website; its
            customer portal also has a Book online button, which needs the customer&rsquo;s first and last name
            on their profile. We did not read either vendor&rsquo;s booking setup pages for this guide, so whether
            customers pick an exact time and whether bookings need approval are not documented in our sources.
            Ask for a demo of a booking from the customer&rsquo;s side. Compare the two on{' '}
            <Link href="/compare/jobber-vs-housecall-pro" className={A}>Jobber vs Housecall Pro</Link>.
          </p>

          <h3>ServiceTitan</h3>
          <p>
            ServiceTitan includes call booking in its packages and sells Scheduling Pro, one of its Pro
            products, for 24/7 online and text booking that follows your capacity rules. Its help center also
            describes members booking their own recurring maintenance visits through Scheduling Pro. ServiceTitan
            is quote only, priced by users, and publishes no Scheduling Pro price. See{' '}
            <Link href="/pricing/servicetitan" className={A}>ServiceTitan pricing</Link>.
          </p>

          <h2 id="requests">Tools with request forms only</h2>
          <ul>
            <li>
              <strong>FieldEdge</strong>: its Consumer Management Portal offers customers an easy way to submit
              requests for service, rather than pick a time. The portal is included on Elite and is call for
              pricing on Select and Premier. See <Link href="/pricing/fieldedge" className={A}>FieldEdge pricing</Link>.
            </li>
            <li>
              <strong>Kickserv</strong>: lists a contact form on Start ($60 a month for 5 users), and its
              Customer Center has a Contact Form button for requesting work. Self-booking is not stated. See{' '}
              <Link href="/pricing/kickserv" className={A}>Kickserv pricing</Link>.
            </li>
            <li>
              <strong>Synchroteam</strong>: its feature list includes an online booking form, and its Standard
              plan ($39 per user a month billed annually, $49 monthly) includes every feature except route
              optimization. How the form behaves is not documented in our sources. See{' '}
              <Link href="/pricing/synchroteam" className={A}>Synchroteam pricing</Link>.
            </li>
          </ul>

          <h2 id="cost">What online booking costs</h2>
          <p>
            Most tools here include booking in a plan rather than charging for it separately. Using published
            prices, the lowest monthly cost of a plan with online booking is:
          </p>
          <ul>
            <li><strong>ServiceM8</strong>: $0 on Free (1 user, 30 jobs a month), or $29 on Starter for 50 jobs.</li>
            <li><strong>Jobber</strong>: $29 billed annually, or $49 monthly, on Core.</li>
            <li><strong>Markate</strong>: $45.95 + $10 = $55.95 a month billed yearly, or $49.95 + $10 = $59.95 monthly.</li>
            <li><strong>Housecall Pro</strong>: $59 billed annually, or $79 monthly, on Basic.</li>
            <li><strong>GorillaDesk</strong>: $99 a month on Pro for the first route.</li>
            <li><strong>QuoteIQ</strong>: $299.99 a month on Elite for InstaSchedule.</li>
          </ul>
          <p>
            Workiz, FieldPulse and ServiceTitan are quote only. If you take deposits at booking, card fees apply
            on top; see our{' '}
            <Link href="/guides/field-service-invoicing-software" className={A}>field service invoicing software</Link>{' '}
            guide. To test booking before you pay, see{' '}
            <Link href="/guides/field-service-software-free-trial" className={A}>field service software free trials</Link>.
          </p>

          <h2 id="choose">How to choose</h2>
          <ul>
            <li><strong>Customers pick a time, lowest published price</strong>: ServiceM8 on Free or Starter documents it; Jobber Core includes online booking, so confirm the time choice in a demo.</li>
            <li><strong>You want to approve every booking</strong>: GorillaDesk and QuoteIQ hold bookings for review; Workiz and FieldPulse let you choose.</li>
            <li><strong>Deposits at booking</strong>: Workiz, FieldPulse (with FieldPulse Payments), Markate and GorillaDesk document it.</li>
            <li><strong>Booking from Google</strong>: Workiz, Markate and Housecall Pro document it.</li>
            <li><strong>Jobs you must see before pricing</strong>: a request form, such as FieldPulse&rsquo;s request mode, QuoteIQ Pro&rsquo;s contact form, FieldEdge&rsquo;s portal or Kickserv&rsquo;s contact form.</li>
          </ul>
          <p>
            For after-hours calls rather than web bookings, see{' '}
            <Link href="/guides/ai-answering-service-for-contractors" className={A}>AI answering services for contractors</Link>, and
            for tracking leads from forms, the{' '}
            <Link href="/guides/field-service-crm-software" className={A}>field service CRM software</Link> guide. How we
            check vendors is on <Link href="/how-we-review" className={A}>how we review</Link>.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            Decide first whether customers should pick a time or only send a request, and whether you want to
            approve each booking. ServiceM8, Jobber and Housecall Pro include online booking on their entry
            plans; Workiz and FieldPulse document the most control over approval and deposits; GorillaDesk and
            QuoteIQ hold bookings for your review. Before you buy, book a test job as a customer would.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/guides/field-service-scheduling-software" className="text-orange-600 hover:text-orange-800">Field service scheduling software →</Link>
            <Link href="/guides/customer-portal-software" className="text-orange-600 hover:text-orange-800">Customer portal software →</Link>
            <Link href="/guides/field-service-invoicing-software" className="text-orange-600 hover:text-orange-800">Field service invoicing software →</Link>
            <Link href="/free" className="text-orange-600 hover:text-orange-800">Free field service software →</Link>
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
