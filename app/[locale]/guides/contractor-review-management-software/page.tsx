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
 * /guides/contractor-review-management-software: targets "review management software for
 * contractors", "google review requests field service" and "contractor review software". No GSC data
 * for this topic yet.
 *
 * Scope: how each field service tool asks customers for reviews (trigger and channel), where it sends
 * them (Google Business Profile link or other sites), whether it shows or answers reviews, and whether
 * it is included on a plan or sold as an add-on, with the published price or "Not published". Customer
 * records and campaigns stay on /guides/field-service-crm-software, texting on
 * /guides/contractor-texting-software and the portal on /guides/customer-portal-software.
 *
 * Checked: the site's verified pricing, compare and guide pages (dates in `sources`, 2026-07-08 to
 * 2026-11-30), the batch 28 CRM notes (Workiz Genius Marketing and GorillaDesk Review Engine help,
 * both read 2026-11-30), plus new fetches on 2026-11-30: QuoteIQ Review Multiplier help (updated
 * October 15, 2026), ServiceM8 Customer Feedback automation help, and Markate's Ask for Review FAQ
 * (modified May 6, 2025) and setup article (modified November 30, 2023). Two help.housecallpro.com
 * articles (set up reviews, reviews FAQs) did not resolve (DNS error) and were not retried, so
 * Housecall Pro's request mechanics are left as "Not confirmed".
 *
 * Conflicts, stated on the page: Workiz's pricing page sells Genius Marketing separately while its
 * feature page says it is ready from day one of the trial. QuoteIQ's pricing page lists "Google
 * Business Profile reviews" on Essentials; its newer Review Multiplier article splits this into a
 * review link and post-payment redirect on every plan, Google review monitoring and AI replies on
 * every paid plan, and automated email and SMS requests on Elite and Max only. The newer, more
 * detailed reading is used. Housecall Pro's Google and Facebook dashboard comes from the site's
 * 2026-07-08 reading of its review management page (not refetched; marketing site off limits).
 *
 * Deliberately not used: review-platform policies (Google's rules on incentives or filtering), search
 * snippets, third-party review tools' claims, Zapier templates, ratings and review sites, Jobber
 * Marketing Suite mechanics (not in any source we may read), time-limited offers, and any vendor's
 * claims about another tool. Worked costs are arithmetic on published prices. Nothing tested hands-on.
 */

const PATH = '/guides/contractor-review-management-software'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Contractor Review Management Software: Google Review Requests (2026)'
const DESCRIPTION =
  'How 9 field service tools ask customers for reviews: automatic text or email requests, Google review links, replies, and which plan or add-on includes them.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'guides/contractor-review-management-software',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
  { name: 'Contractor review management software', href: PATH },
]

type Tool = {
  name: string
  request: string
  sites: string
  monitor: string
  sold: string
}

const tools: Tool[] = [
  {
    name: 'QuoteIQ',
    request: 'Sends customers to your review link right after they pay an invoice in QuoteIQ (every plan); automated email and SMS requests on Elite and Max only',
    sites: 'One review link; its help center walks through using your Google Business Profile review link',
    monitor: 'Connect Google Business Profile to see Google reviews in its Review Hub and reply with AI help (off, draft or auto-reply by star rating)',
    sold: 'Included: link and Google reviews from Essentials ($29.99, 1 user); automated requests from Elite ($299.99, 10 users)',
  },
  {
    name: 'Housecall Pro',
    request: 'Not confirmed: its help center did not load when we checked',
    sites: 'Google and Facebook (review dashboard on its feature page)',
    monitor: 'Review dashboard for Google and Facebook',
    sold: 'Included: review management on Basic ($59, 1 user, billed annually)',
  },
  {
    name: 'Jobber',
    request: 'Not documented in the sources we read',
    sites: 'Not documented',
    monitor: 'Not documented',
    sold: 'Add-on: reviews are part of Marketing Suite, $99 a month; included on Plus ($399, 5 users, billed annually)',
  },
  {
    name: 'Markate',
    request: 'Email or SMS when an invoice is marked paid or a work order is completed; up to 3 notifications with your chosen timing',
    sites: 'Google, Facebook, Yelp, Nextdoor, BBB or your own website’s review page; auto-request Google reviews if the customer has a Google account',
    monitor: 'Notification Log of requests sent; replies not covered',
    sold: 'Add-on: Automated Ask for Review $10 a month; NiceJob review integration $10 a month',
  },
  {
    name: 'GorillaDesk',
    request: 'Review links added to your follow-up email and SMS templates; Service Reviews after a completed service',
    sites: 'Not stated in the help article we read',
    monitor: 'Service Rating and Likely Rating reports',
    sold: 'Pro ($99 for the first route), switched on under Addons; no separate price given',
  },
  {
    name: 'ServiceM8',
    request: 'Customer Feedback automation asks by email, SMS or both after the client pays the invoice',
    sites: 'With your Google Reviews link set, the feedback link goes straight to your Google review page',
    monitor: 'Not described in the article we read',
    sold: 'Customer Feedback add-on; price and plan not stated',
  },
  {
    name: 'Workiz',
    request: 'Not described',
    sites: 'Reputation Manager “for managing and growing your Google reviews”',
    monitor: 'Reputation Manager (details not published)',
    sold: 'Part of Genius Marketing, sold separately; no price published',
  },
  {
    name: 'PestPac',
    request: 'Not described',
    sites: 'Not described',
    monitor: 'Not described',
    sold: 'Online Reviews listed among WorkWave’s pest control features; plan and price not published',
  },
  {
    name: 'Service Fusion',
    request: 'No review tool listed on its pricing page',
    sites: 'Not applicable',
    monitor: 'Not applicable',
    sold: 'Not listed',
  },
]

const cols: { key: keyof Omit<Tool, 'name'>; label: string }[] = [
  { key: 'request', label: 'Automatic request' },
  { key: 'sites', label: 'Google and other sites' },
  { key: 'monitor', label: 'Monitoring and replies' },
  { key: 'sold', label: 'Included or add-on' },
]

const faqs = [
  {
    question: 'What is review management software for contractors?',
    answer:
      'It is the part of your field service software, or a separate tool, that asks customers for a review once a job is done or paid, sends them to your Google or other review page, and in some tools shows the reviews that come in so you can answer them. In the tools we checked, it is either built into a plan or sold as a marketing add-on.',
  },
  {
    question: 'Which field service software sends Google review requests automatically after a job?',
    answer:
      'Markate’s Ask for Review add-on sends an email or SMS when an invoice is marked paid or a work order is completed, with up to three notifications. ServiceM8’s Customer Feedback automation asks by email or SMS after the client pays and can send them straight to your Google review page. GorillaDesk adds review links to follow-up emails and texts on Pro. QuoteIQ sends automated email and SMS requests on Elite and Max, and on every plan redirects customers to your review link after they pay.',
  },
  {
    question: 'Which tools include review requests without an add-on?',
    answer:
      'Housecall Pro lists review management on Basic ($59 a month billed annually, 1 user). QuoteIQ includes its review link, post-payment redirect and Google review replies from Essentials ($29.99 a month, 1 user), with automated requests from Elite. GorillaDesk includes its Review Engine on Pro ($99 a month for the first route). Markate ($10 a month), Jobber (Marketing Suite, $99 a month below Plus) and Workiz (Genius Marketing, no published price) sell it separately.',
  },
  {
    question: 'Can I reply to Google reviews from field service software?',
    answer:
      'QuoteIQ documents it: once you connect your Google Business Profile, Google reviews show in its Review Hub and you can answer them with AI help, set to off, draft for approval, or auto-reply for star ratings you choose, on every paid plan. Housecall Pro describes a review dashboard for Google and Facebook. The other tools we checked do not document replying to reviews.',
  },
  {
    question: 'How much does review management cost in field service software?',
    answer:
      'As each vendor prints them: Markate is $45.95 a month billed yearly plus $10 for Automated Ask for Review, so $55.95. Jobber Connect is $99 billed annually plus $99 for Marketing Suite, so $198 for one user. Housecall Pro Basic is $59 billed annually with review management included. GorillaDesk Pro is $99 for the first route, $50 more than Basic. QuoteIQ Essentials is $29.99, and Elite, which adds automated requests, is $299.99.',
  },
  {
    question: 'Are there rules about how I can ask customers for reviews?',
    answer:
      'Each review site sets its own rules on how businesses may ask for reviews, and they can change. This guide only covers what the software does. Before you switch on automatic requests, read the current policies of Google and any other site you send customers to.',
  },
]

const sources = [
  { name: 'QuoteIQ help: how to use the Review Multiplier (updated October 15, 2026)', url: 'https://intercom.help/quoteiq/en/articles/11174031-how-to-use-the-review-multiplier', checked: '2026-11-30' },
  { name: 'QuoteIQ pricing (plans, Google Business Profile reviews on Essentials)', url: 'https://myquoteiq.com/pricing/', checked: '2026-11-28' },
  { name: 'QuoteIQ help: pricing plans 2026', url: 'https://intercom.help/quoteiq/en/articles/16152075-quoteiq-pricing-plans-2026', checked: '2026-11-28' },
  { name: 'Housecall Pro pricing (review management on Basic)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  { name: 'Housecall Pro review management (Google and Facebook dashboard)', url: 'https://www.housecallpro.com/features/review-management/', checked: '2026-07-08' },
  { name: 'Jobber pricing (Marketing Suite add-on, Plus, user bands)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-03' },
  { name: 'Markate pricing (plans, Automated Ask for Review, NiceJob)', url: 'https://www.markate.com/pricing', checked: '2026-11-29' },
  { name: 'Markate help: Ask for Review FAQ (modified May 6, 2025)', url: 'https://markate.freshdesk.com/support/solutions/articles/14000157745-ask-for-review-faq', checked: '2026-11-30' },
  { name: 'Markate help: how to set up Ask for Review (modified November 30, 2023)', url: 'https://markate.freshdesk.com/support/solutions/articles/14000146794-how-to-setup-ask-for-review-feature', checked: '2026-11-30' },
  { name: 'GorillaDesk pricing (review engine on Pro)', url: 'https://gorilladesk.com/pricing/', checked: '2026-11-25' },
  { name: 'GorillaDesk help: Review Engine (Pro plan)', url: 'https://intercom.help/gorilladesk/en/articles/8923191-review-engine', checked: '2026-11-30' },
  { name: 'ServiceM8 help: Customer Feedback automation', url: 'https://support.servicem8.com/help-center/servicem8-add-ons/automation/customer-feedback-automation', checked: '2026-11-30' },
  { name: 'ServiceM8 pricing (plans, text messages)', url: 'https://www.servicem8.com/us/pricing', checked: '2026-11-24' },
  { name: 'Workiz pricing plans (Genius Marketing sold separately)', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-11-24' },
  { name: 'Workiz Genius Marketing (Reputation Manager)', url: 'https://www.workiz.com/features/genius-marketing/', checked: '2026-11-30' },
  { name: 'WorkWave pest control software (Online Reviews)', url: 'https://www.workwave.com/industries/pest-control-software', checked: '2026-11-29' },
  { name: 'PestPac pricing: Essential, Pro, Premium and Platinum packages (per user, per year, five-user minimum)', url: 'https://www.pestpac.com/pricing', checked: '2026-12-10' },
  { name: 'Service Fusion pricing', url: 'https://www.servicefusion.com/pricing', checked: '2026-11-24' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function ContractorReviewManagementSoftwarePage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="guides/contractor-review-management-software"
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
            Contractor review management software: <span className="text-orange-400">how each tool asks for reviews</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Nine field service tools checked against their own pricing pages and help centers in November
            2026: what triggers a review request, where it sends the customer, whether you can answer reviews,
            and what it costs.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            Where a tool documents how it asks for reviews, it does so after the job is paid or completed, by
            text or email, with a link to your Google review page. <strong>QuoteIQ</strong> sends customers to
            your review link after they pay and lets you answer Google reviews from Essentials ($29.99 a
            month), with automated requests on Elite ($299.99). <strong>Housecall Pro</strong> includes review
            management on Basic ($59 a month billed annually). <strong>GorillaDesk</strong> puts its Review
            Engine on Pro, and <strong>ServiceM8</strong> runs it through a Customer Feedback add-on with no
            published price. <strong>Markate</strong> sells Automated Ask for Review at $10 a month,{' '}
            <strong>Jobber</strong> puts reviews in its $99 Marketing Suite add-on (included on Plus), and{' '}
            <strong>Workiz</strong> sells a Reputation Manager inside Genius Marketing without a published price.
          </p>
        </AnswerBlock>

        <div className="prose-body mt-12">
          <h2 id="what-we-checked">What we checked for each tool</h2>
          <ul>
            <li><strong>Automatic request</strong>: what triggers it (job completed or invoice paid) and whether it goes by text, email or both.</li>
            <li><strong>Google and other sites</strong>: whether you can point customers at your Google Business Profile review link, and which other sites it supports.</li>
            <li><strong>Monitoring and replies</strong>: whether reviews come back into the software and whether you can answer them there.</li>
            <li><strong>Included or add-on</strong>: the plan that includes it, or the add-on and its published price.</li>
          </ul>
          <p>
            This page covers review requests only. For customer records, leads and campaigns, see the{' '}
            <Link href="/guides/field-service-crm-software" className={A}>field service CRM software</Link> guide;
            for two-way texting and text costs, the{' '}
            <Link href="/guides/contractor-texting-software" className={A}>contractor texting software</Link> guide;
            and for where customers approve quotes and pay, the{' '}
            <Link href="/guides/customer-portal-software" className={A}>customer portal software</Link> guide.
          </p>
        </div>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Review requests compared</h2>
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
          <h2 id="included">Included on a plan</h2>

          <h3>QuoteIQ</h3>
          <p>
            QuoteIQ calls its review tool the Review Multiplier. Its help center, updated October 15, 2026, says
            customers are redirected to your review link right after they pay an invoice through QuoteIQ, and
            that you can hold one review link. It walks through copying the &ldquo;Ask for Review&rdquo; link from
            your Google Business Profile and pasting it in. The review link, dashboard and post-payment redirect
            are on every plan. Connecting your Google Business Profile shows your Google reviews in its Review
            Hub, where you can answer them with AI help set to off, draft (replies wait in Needs Reply until you
            approve them) or auto-reply for star ratings you pick; that is on every paid plan, including
            Essentials at $29.99 a month for one user. Automated email and SMS review requests are on Elite
            ($299.99 a month, 10 users) and Max ($699.99, 20 users) only. Its pricing page lists &ldquo;Google
            Business Profile reviews&rdquo; on Essentials without that split, so ask which parts your plan gets.
            See <Link href="/pricing/quoteiq" className={A}>QuoteIQ pricing</Link>.
          </p>

          <h3>Housecall Pro</h3>
          <p>
            Housecall Pro&rsquo;s pricing page lists review management on Basic, $59 a month billed annually ($79
            month to month) for one user, so every plan has it. Its review management page, as we read it in
            July 2026, describes a dashboard for Google and Facebook reviews. We could not load its help center
            articles on setting up reviews when we checked, so we have not confirmed what triggers a request,
            whether it goes by text or email, or how you route customers to each site; ask for a demo of those
            settings. See <Link href="/pricing/housecall-pro" className={A}>Housecall Pro pricing</Link>.
          </p>

          <h3>GorillaDesk</h3>
          <p>
            GorillaDesk&rsquo;s Review Engine is a Pro plan feature ($99 a month for the first route) that you
            switch on under Addons; its help article gives no separate price. You add review shortcodes to your
            follow-up email and SMS templates. It describes two kinds: Service Reviews, sent after a completed
            service, and Likely Reviews, which it says to use only every 60 to 90 days. Results show under
            Reports as Service Rating and Likely Rating. Pro is $50 a month more than Basic for one route. See{' '}
            <Link href="/pricing/gorilladesk" className={A}>GorillaDesk pricing</Link>.
          </p>

          <h3>ServiceM8</h3>
          <p>
            ServiceM8&rsquo;s Customer Feedback automation requests feedback by email, SMS or both after the
            client has paid the invoice. If the Customer Feedback add-on is on and you have entered your Google
            Reviews link, the feedback link sends clients straight to your Google review page. It does not send
            a request when the customer has already left feedback for that job, and for regular clients it waits
            30 days after their last ServiceM8 feedback before asking again (that pause does not track reviews
            left on Google or Facebook). The article does not give a price or plan for the add-on. Text messages
            are 10¢ each on ServiceM8&rsquo;s free plan and included on paid plans. See{' '}
            <Link href="/pricing/servicem8" className={A}>ServiceM8 pricing</Link>.
          </p>

          <h2 id="add-ons">Sold as an add-on</h2>

          <h3>Markate</h3>
          <p>
            Markate&rsquo;s Automated Ask for Review is a $10 a month add-on, switched on under More, then
            Add-Ons, on desktop only. Its help articles say customers get an email or SMS with a review link
            when an invoice is marked paid or a work order is marked completed, and you can set up to three
            notifications and how soon each goes out. You enter links for Google, Facebook, Yelp, Nextdoor, BBB
            or your own website&rsquo;s review page, and can turn on &ldquo;Auto Request Google Reviews&rdquo;
            for customers with a Google account. A Notification Log keeps the history of requests sent, and
            with many repeat customers you can ask each one only once. Markate also lists a NiceJob review
            integration at $10 a month. Its setup article says add-ons are charged at the start of the month.
            See <Link href="/pricing/markate" className={A}>Markate pricing</Link>.
          </p>

          <h3>Jobber</h3>
          <p>
            Jobber&rsquo;s pricing page puts reviews in its Marketing Suite add-on, $99 a month, alongside
            campaigns, referrals, a job showcase, social posting and a marketing plan. Marketing Suite is
            included on Plus ($399 a month billed annually for 5 users). How Jobber sends review requests is not
            documented in the sources we could read, so ask Jobber to show the trigger and channels. See{' '}
            <Link href="/pricing/jobber" className={A}>Jobber pricing</Link>.
          </p>

          <h3>Workiz</h3>
          <p>
            Workiz&rsquo;s Genius Marketing page says it includes a Reputation Manager &ldquo;for managing and
            growing your Google reviews&rdquo;, alongside a Campaign Manager for email and SMS campaigns. Its
            pricing page lists Genius Marketing as sold separately and publishes no price, while the feature
            page says it is ready from day one of the free trial. Ask for its price with your plan quote. See{' '}
            <Link href="/pricing/workiz" className={A}>Workiz pricing</Link>.
          </p>

          <h2 id="not-documented">Listed without details, or not listed</h2>
          <p>
            <strong>PestPac</strong>: WorkWave&rsquo;s pest control page lists Online Reviews among its features,
            but the PestPac pricing page names no plan for it and publishes no prices. See{' '}
            <Link href="/pricing/pestpac" className={A}>PestPac pricing</Link>.{' '}
            <strong>Service Fusion</strong>: no review tool appears on its pricing page. See{' '}
            <Link href="/pricing/service-fusion" className={A}>Service Fusion pricing</Link>.
          </p>

          <h2 id="costs">Worked costs</h2>
          <p>Arithmetic on published monthly prices, as each vendor prints them, for one user or one route:</p>
          <ul>
            <li><strong>Markate, billed yearly</strong>: $45.95 + $10 for Automated Ask for Review = $55.95 a month; on monthly billing, $49.95 + $10 = $59.95.</li>
            <li><strong>Markate with NiceJob too</strong>: $45.95 + $10 + $10 = $65.95 a month billed yearly.</li>
            <li><strong>Jobber Connect, billed annually</strong>: $99 + $99 for Marketing Suite = $198 a month.</li>
            <li><strong>Housecall Pro Basic</strong>: $59 a month billed annually, review management included.</li>
            <li><strong>GorillaDesk Pro</strong>: $99 a month for the first route, $50 more than Basic ($49), which does not list the Review Engine.</li>
            <li><strong>QuoteIQ</strong>: Essentials $29.99 a month for the review link, Google review monitoring and AI replies; automated email and SMS requests need Elite at $299.99.</li>
          </ul>
          <p>
            For Jobber teams, compare Grow plus Marketing Suite with Plus on{' '}
            <Link href="/pricing/jobber" className={A}>Jobber pricing</Link>; for Markate against Housecall Pro
            with review requests added, see{' '}
            <Link href="/compare/housecall-pro-vs-markate" className={A}>Housecall Pro vs Markate</Link>.
          </p>

          <h2 id="choose">How to choose</h2>
          <ul>
            <li><strong>Answer Google reviews in the same app</strong>: QuoteIQ documents Google review monitoring and AI replies from Essentials.</li>
            <li><strong>Review requests included at the entry price</strong>: Housecall Pro Basic or QuoteIQ Essentials.</li>
            <li><strong>Request on job completion, not only payment</strong>: Markate can trigger on a completed work order; QuoteIQ and ServiceM8 tie theirs to the invoice being paid.</li>
            <li><strong>Several review sites</strong>: Markate lists Google, Facebook, Yelp, Nextdoor and BBB.</li>
            <li><strong>Already on Jobber or Workiz</strong>: price Marketing Suite or Genius Marketing before you add a separate review tool.</li>
          </ul>
          <p>
            Review sites set their own rules on how businesses may ask for reviews. Check the current policy of
            each site you send customers to before you switch on automatic requests. For how we pick and check
            sources, see <Link href="/how-we-review" className={A}>how we review</Link>.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line">
            If you want review requests without paying extra, Housecall Pro Basic and QuoteIQ Essentials include
            them, and QuoteIQ also documents answering Google reviews in the app. GorillaDesk and ServiceM8 tie
            requests to completed or paid jobs. On Markate, Jobber and Workiz, budget for the add-on, and on any
            tool ask to see the trigger, the channel and the Google link in a demo.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/guides/field-service-crm-software" className="text-orange-600 hover:text-orange-800">Field service CRM software →</Link>
            <Link href="/guides/contractor-texting-software" className="text-orange-600 hover:text-orange-800">Contractor texting software →</Link>
            <Link href="/guides/customer-portal-software" className="text-orange-600 hover:text-orange-800">Customer portal software →</Link>
            <Link href="/compare/markate-vs-quoteiq" className="text-orange-600 hover:text-orange-800">Markate vs QuoteIQ →</Link>
            <Link href="/compare/jobber-vs-housecall-pro" className="text-orange-600 hover:text-orange-800">Jobber vs Housecall Pro →</Link>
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
