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
 * /compare/jobber-vs-pestpac: targets "jobber vs pestpac" (and "pestpac vs jobber"). No GSC data for
 * this topic yet.
 *
 * Jobber plans, prices, team bands, billing options, trial, feature table and payment fees come only
 * from /pricing/jobber: Jobber's pricing page and help center (Manage Team, payout window, bank
 * payments, Tap to Pay), all checked 2026-11-03; the pricing page prices in USD, excluding sales tax.
 * Jobber's pest-related features come from the site's guides: chemical tracking feature page and help
 * article (checked 2026-11-07, via /guides/pesticide-application-record-software and
 * /by-industry/pest-control), route optimization help article (checked 2026-11-19, via
 * /compare/jobber-vs-servicem8), automatic payments help article (checked 2026-11-20, via
 * /guides/recurring-billing-software-for-service-businesses) and its pest control industry page
 * (checked 2026-07-08). getjobber.com was not refetched. PestPac facts reuse /pricing/pestpac and the
 * b26 PestPac research notes: pestpac.com home and pricing pages, WorkWave pest control page, WorkWave
 * general terms index, the WorkWave Master Services Agreement PDF (Rev Date 1/1/2025, file named v4) and
 * the WorkWave Payments FAQ, all checked 2026-11-29; its chemical tracking page (checked 2026-11-30, via
 * the pesticide record guide) and accounting and billing page (checked 2026-12-01, via the recurring
 * billing guide).
 *
 * Conflicts, stated on the page: our pest control page (PestPac chemical page checked 2026-07-08) lists
 * California, Arizona and New York reports, while the same page checked 2026-11-30 names California
 * Material, California Cal-Ag and Arizona TARF reports only; the newer reading is used and New York is
 * not stated. WorkWave's terms index links an MSA file named v4a while the copy read is v4, both dated
 * January 1, 2025. PestPac's home page names users and features as price drivers while the MSA lets the
 * Order Form set the usage basis; both are reported. PestPac's 5% renewal limit is not a hard cap: 60
 * days' notice of different pricing overrides it, and the page says so.
 *
 * Deliberately not used: any PestPac price or PestPac cost arithmetic (none published), Jobber's Terms
 * of Service renewal notice, governing law, offline use and data export (outside /pricing/jobber or not
 * in our sources), Jobber's AI Receptionist allowance conflict and ended introductory offer, the
 * statement on our older pest page that no generalist tool generates state reports (not repeated as a
 * blanket claim), WorkWave blog posts and press releases, the WorkWave Marketplace rebate program,
 * pesticide record rules stated as fact, either vendor's claims about the other, review sites and
 * third-party price estimates. The only cost figures are arithmetic on Jobber's published prices.
 * Nothing tested hands-on.
 */

const PATH = '/compare/jobber-vs-pestpac'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'Jobber vs PestPac (2026): Published Plans vs a Pest Control Quote'
const DESCRIPTION =
  'Jobber publishes plans from $29 a month billed annually. PestPac is quote-only pest control software on a WorkWave contract. Compare features, fees and terms.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/jobber-vs-pestpac',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'Jobber vs PestPac', href: PATH },
]

const rows: { feature: string; jobber: string; pp: string }[] = [
  { feature: 'What sets the price', jobber: 'Plan and team size: 1 user, or bands of 5, 10 and 15 users; extra users $29 a month each', pp: 'Not published as one basis: the home page names the number of users and the features you need; the WorkWave agreement lets your Order Form use users, office locations, technicians or devices' },
  { feature: 'Published prices', jobber: 'Core $29, Connect $99, Grow $149 for 1 user, Plus $399 for 5 users a month, annual prepaid (USD, excluding sales tax); 16+ users contact sales', pp: 'None. Essential, Pro, Premium and Platinum packages list features only; “speak with a consultant” for pricing' },
  { feature: 'Who it’s built for', jobber: 'General field service plans, the same for every trade; Jobber also has a pest control industry page', pp: 'Residential and commercial pest control businesses with growing teams, including multi-location companies and franchisors' },
  { feature: 'Free trial', jobber: '14 days on Grow, no credit card', pp: 'None on the pages we checked; a demo with a specialist. The agreement allows a trial only if an Order Form sets one' },
  { feature: 'Term and billing', jobber: 'Annual prepaid (paid upfront), 1-year commitment billed monthly, or no commitment (Core $29, $39 or $49)', pp: 'Term set by the Order Form, 12 months if it is silent; billed in advance at the Order Form’s frequency; one-time fees and the first month at signing' },
  { feature: 'Renewal and price changes', jobber: 'All options renew automatically unless set to non-renew; price-change rules not stated on its pricing page', pp: 'Auto-renews unless you email cancel@workwave.com at least 30 days before the term ends; renewal up to 5% higher unless WorkWave gives 60 days’ notice of different pricing (not a hard cap)' },
  { feature: 'Cutting back and leaving early', jobber: 'No commitment: cancel any time; 1-year commitment: billed until the term ends; annual prepaid non-refundable; downgrade at the end of a billing cycle', pp: 'Fees non-cancelable and non-refundable; quantities cannot be decreased during the term; early termination fees if you decrease services mid-term' },
  { feature: 'Routing', jobber: 'Routing and GPS tracking from Connect ($99, 1 user); route optimization runs in the web app, for admins', pp: 'Scheduling in every package; Advanced Routing and Technician Tracker from Pro, Advanced Routing an add-on on Essential' },
  { feature: 'Chemical and product tracking', jobber: 'Chemicals and pesticides per job with registration numbers and target pests; “select plans”; entered on jobber.com, not the mobile app; state reports not documented', pp: 'Chemical database with EPA registration number, concentration and quantity, auto-filled in the mobile app; California Material, California Cal-Ag and Arizona TARF reports named; package not stated' },
  { feature: 'Pest-specific tools', jobber: 'Beyond chemical tracking, none named in the plan features on its pricing page', pp: 'Termite inspection in every package; Commercial Management for multi-unit buildings and Custom Forms Manager from Pro' },
  { feature: 'Recurring service billing', jobber: 'No service agreement module documented; automatic payments from Connect, on recurring jobs, tried once if a charge fails', pp: 'Service agreements not named on the pages we read; auto-pay with the card on file “charged automatically after service”, payment plans billed “at the desired frequency”, bulk monthly billing' },
  { feature: 'Accounting', jobber: 'QuickBooks Online and Xero sync from Connect; QuickBooks Desktop not listed', pp: 'Accounting in every package; QuickBooks listed as an integration, Online or Desktop not stated' },
  { feature: 'Card and bank payments', jobber: '2.9% + 30¢ online; 2.7% + 30¢ Tap to Pay (US and Canada); ACH 1% (US only); instant payout +1%', pp: 'WorkWave Payments: one flat card rate set by card volume, not published; card, ACH and contactless; $500 early termination fee; $3,000 per card-token migration request' },
  { feature: 'Branches and data at exit', jobber: 'No branch feature found in our sources; data export at exit not documented in our sources', pp: 'Premium aimed at multi-branch companies; a backup on request within 30 days after termination, at the then-current fee, if all fees are paid' },
]

const faqs = [
  {
    question: 'Is Jobber cheaper than PestPac?',
    answer:
      'We cannot say, because PestPac does not publish prices. Jobber lists Connect, its first plan with routing, at $99 a month billed annually for one user and $149 for a 5-user band. PestPac sells Essential, Pro, Premium and Platinum packages through a consultant, with one-time setup fees set in the Order Form. Get a written PestPac quote and set it against the Jobber band for your team size.',
  },
  {
    question: 'Does Jobber track pesticides like PestPac?',
    answer:
      'Both document chemical records with registration numbers. Jobber’s chemical tracking page says it records the chemicals and pesticides used on each job with target pests; its help center says the feature is on select plans and is entered on jobber.com, not the mobile app. PestPac keeps a chemical database with EPA registration number, concentration and quantity, fills EPA numbers in from the mobile app and names California and Arizona reports as built in. Jobber documents no state reports.',
  },
  {
    question: 'Is PestPac a contract and Jobber not?',
    answer:
      'Both can be. Jobber’s no-commitment option can be cancelled at any time, while its 1-year commitment keeps billing until the term ends and annual prepaid is non-refundable. PestPac runs on WorkWave’s Master Services Agreement: the Order Form sets the term, 12 months if it is silent, the subscription renews automatically, and you must email cancel@workwave.com at least 30 days before the term ends.',
  },
  {
    question: 'Can PestPac raise its price at renewal?',
    answer:
      'Yes. The agreement allows a renewal increase of up to 5% over the prior term, but WorkWave can set different pricing if it gives notice at least 60 days before the term ends, so 5% is not a hard cap. Promotional pricing renews at list price. Jobber’s pricing page does not state a price-change rule.',
  },
  {
    question: 'Can I scale down in the slow season?',
    answer:
      'With Jobber you can downgrade at the end of a billing cycle, and the no-commitment option can be cancelled at any time. WorkWave’s agreement says PestPac quantities cannot be decreased during the subscription term, and decreasing services mid-term brings early termination fees, so size a PestPac order you can carry all year.',
  },
  {
    question: 'What do card payments cost with each?',
    answer:
      'Jobber publishes 2.9% + 30¢ for cards paid online, 2.7% + 30¢ for Tap to Pay, 1% for US bank (ACH) payments and an extra 1% for instant payouts. PestPac uses WorkWave Payments, which charges one flat rate for all card types based on your card volume and does not publish it; leaving WorkWave Payments early costs $500.',
  },
]

const sources = [
  { name: 'Jobber pricing (plans, team-size bands, billing options, trial, feature table, payment fees)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-03' },
  { name: 'Jobber help: Manage Team (extra seats, Core one-seat limit)', url: 'https://help.getjobber.com/en/articles/manage-teamhow-to-add-manage-and-deactivate-team-members/', checked: '2026-11-03' },
  { name: 'Jobber help: Jobber Payments payout window', url: 'https://help.getjobber.com/en/articles/jobber-payments-payout-window/', checked: '2026-11-03' },
  { name: 'Jobber help: bank payments (ACH)', url: 'https://help.getjobber.com/hc/en-us/articles/1500004781762-Bank-Payments-ACH', checked: '2026-11-03' },
  { name: 'Jobber help: Tap to Pay', url: 'https://help.getjobber.com/hc/en-us/articles/34647042014615-Tap-to-Pay', checked: '2026-11-03' },
  { name: 'Jobber help: route optimization', url: 'https://help.getjobber.com/en/articles/route-optimization-new-schedule/', checked: '2026-11-19' },
  { name: 'Jobber chemical tracking (registration numbers, target pests)', url: 'https://www.getjobber.com/features/chemical-tracking/', checked: '2026-11-07' },
  { name: 'Jobber help: chemical tracking (select plans, jobber.com only)', url: 'https://help.getjobber.com/en/articles/chemical-tracking/', checked: '2026-11-07' },
  { name: 'Jobber help: automatic payments', url: 'https://help.getjobber.com/hc/en-us/articles/360036931633-Automatic-Payments', checked: '2026-11-20' },
  { name: 'Jobber pest control software', url: 'https://www.getjobber.com/industries/pest-control-software/', checked: '2026-07-08' },
  { name: 'PestPac pricing: Essential, Pro, Premium and Platinum packages (per user, per year, five-user minimum)', url: 'https://www.pestpac.com/pricing', checked: '2026-12-10' },
  { name: 'PestPac home page (pricing FAQ, who it is for)', url: 'https://www.pestpac.com/', checked: '2026-11-29' },
  { name: 'WorkWave pest control software (integrations, GPS tracking)', url: 'https://www.workwave.com/industries/pest-control-software', checked: '2026-11-29' },
  { name: 'WorkWave general terms and conditions (last updated January 1, 2025)', url: 'https://www.workwave.com/general-terms-and-conditions', checked: '2026-11-29' },
  { name: 'WorkWave Master Services Agreement (Rev Date 1/1/2025)', url: 'https://documents.workwave.com/workwave/general-terms-and-conditions/workwave-msa_1-1-25_v4.pdf', checked: '2026-11-29' },
  { name: 'WorkWave Payments FAQ', url: 'https://www.workwave.com/fintech/faq', checked: '2026-11-29' },
  { name: 'PestPac chemical tracking (EPA numbers, California and Arizona reports)', url: 'https://www.pestpac.com/features/chemical-tracking-software', checked: '2026-11-30' },
  { name: 'PestPac accounting, billing and payments features', url: 'https://www.pestpac.com/features/accounting-software', checked: '2026-12-01' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function JobberVsPestPacPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/jobber-vs-pestpac"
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
            Jobber vs PestPac: <span className="text-orange-400">a price list or a pest control quote</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Pricing basis, pest features, routing, payments and contract terms, from each vendor’s own
            pages, checked November and December 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            <strong>Jobber</strong> publishes general field service plans: Core $29, Connect $99 and Grow $149
            a month for one user, billed annually, with 5, 10 and 15 user bands and a no-commitment option
            you can cancel at any time. <strong>PestPac</strong> is built for pest control and publishes no
            prices: its Essential, Pro, Premium and Platinum packages are sold through a consultant on
            WorkWave&rsquo;s contract, which defaults to 12 months, renews automatically and allows renewal
            increases above 5% with 60 days&rsquo; notice. Both document chemical records with registration
            numbers; PestPac also names California and Arizona reports and lists termite inspection and commercial account tools. Pick
            Jobber for a known price and easy exit, PestPac for pest-specific depth you have priced in writing.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>Jobber vs PestPac at a glance</h2>
          <p className={SUB}>
            Documented capabilities and published prices only, not a hands-on test or a score. Jobber prices
            are in US dollars; PestPac publishes none. Sources and check dates are at the end of this page.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">Jobber</th>
                  <th scope="col" className="p-3.5">PestPac</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.jobber}</td>
                    <td className="p-3.5">{r.pp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="pricing">Pricing: a published price list vs a consultant&rsquo;s package</h2>
          <p>
            Jobber sets the price by plan, team size and billing option. Billed annually, Core is $29 for one
            user (with one extra seat at most), Connect $99 and Grow $149 for one user, and Plus $399 for five
            users. Bands cost $149 (Connect) and $229 (Grow) for 5 users, $229 and $299 for 10, and $299 and
            $399 for 15; Plus is $449 for 10 and $529 for 15. Extra users are listed at $29 a month, and teams
            of 16 or more contact sales. A 1-year commitment billed monthly costs more ($39 for Core), and no
            commitment more again ($49). Every band is in our{' '}
            <Link href="/pricing/jobber" className={A}>Jobber pricing</Link> guide.
          </p>
          <p>
            PestPac publishes no prices. Its pricing page lists four packages, each priced per user, per year,
            with a five-user minimum, and offers a quote from a consultant, and its home page says price depends on the size and needs of your
            business, including the number of users and the features you need. WorkWave&rsquo;s agreement lets
            the Order Form count concurrent or named users, office locations, technicians or devices, and
            WorkWave&rsquo;s sales form asks for your number of employees and the fleet size that needs routing.
            One-time initial fees and the first month are billed when you sign the Order Form; setup and training
            amounts are not published. See <Link href="/pricing/pestpac" className={A}>PestPac pricing</Link>.
          </p>

          <h2 id="jobber-costs">What Jobber costs for a pest crew</h2>
          <p>
            Arithmetic on Jobber&rsquo;s published annual-prepaid prices, per month. There is no PestPac figure
            to set beside these, so treat them as the number a PestPac quote has to beat, plus PestPac&rsquo;s
            setup fees:
          </p>
          <ul>
            <li><strong>One technician who needs routing:</strong> Connect at $99, or $1,188 for the year paid upfront ($139 a month with no commitment).</li>
            <li><strong>Three technicians:</strong> the Connect 5-user band at $149 ($1,788 a year) beats one user plus two seats ($99 + 2 × $29 = $157).</li>
            <li><strong>Eight technicians who need job costing:</strong> the Grow 10-user band at $299 ($3,588 a year) beats the 5-user band plus three seats ($229 + 3 × $29 = $316).</li>
            <li><strong>Fifteen people:</strong> Connect $299, Grow $399 or Plus $529. From 16 users, Jobber asks you to contact sales too.</li>
          </ul>
          <p>
            Jobber does not say whether extra seats bill the same on annual and monthly options, and its help
            center says chemical tracking is on &ldquo;select plans&rdquo; without naming them, so confirm the plan
            you need before you rely on these totals.
          </p>

          <h2 id="pest-features">Pest control features: what each documents</h2>
          <p>
            <strong>Chemical and product records.</strong> Jobber&rsquo;s chemical tracking page says it records
            the chemicals and pesticides used on each job with their registration numbers and target pests; its
            help center says the feature is on select plans and is entered on jobber.com, not the mobile app.
            PestPac&rsquo;s chemical tracking page says every chemical carries its EPA registration number,
            concentration and undiluted quantity, that EPA numbers fill in when technicians log materials in the
            mobile app, and that you can set dilution methods and link targets to methods, equipment and rates.
            Its FAQ names California Material, California Cal-Ag and Arizona TARF reports as built in (an older
            reading of the same page on our pest control page also listed New York; the current page does not).
            It does not say which package includes chemical tracking. Jobber documents no state reports. Your
            state agency sets what you must record, so ask either vendor to produce your report in a demo; our{' '}
            <Link href="/guides/pesticide-application-record-software" className={A}>pesticide application record software</Link>{' '}
            guide compares nine tools.
          </p>
          <p>
            <strong>Pest-specific workflows.</strong> PestPac&rsquo;s pricing page puts termite inspection in
            the core platform of every package, and Custom Forms Manager and Commercial Management (commercial
            accounts and multi-unit buildings) on Pro and above, with Commercial Management an add-on on Essential. Jobber&rsquo;s plans are the same for every trade, and beyond chemical
            tracking its plan features name no pest-specific tools; it adds checklists from Connect.
          </p>
          <p>
            <strong>Recurring service and billing.</strong> We found no service agreement module documented for
            Jobber. Automatic payments start on Connect, run on recurring jobs and are tried once if a charge
            fails. PestPac&rsquo;s pages read do not name service agreements as a feature, but its billing page
            lists auto-pay with the card on file &ldquo;charged automatically after service&rdquo;, payment plans
            billed &ldquo;at the desired frequency&rdquo; and bulk monthly billing. See our{' '}
            <Link href="/guides/recurring-billing-software-for-service-businesses" className={A}>recurring billing guide</Link>.
          </p>
          <p>
            <strong>Routing.</strong> Jobber adds routing and GPS tracking on Connect; its route optimization runs
            in the web app and is for admins. PestPac includes scheduling in every package, and Advanced Routing
            and Technician Tracker (live vehicle locations) from Pro, with Advanced Routing an add-on on
            Essential. See our{' '}
            <Link href="/guides/route-optimization-software" className={A}>route optimization guide</Link>.
          </p>

          <h2 id="contracts">Contract terms: three billing options vs a WorkWave agreement</h2>
          <p>
            Jobber sells each plan three ways. Annual prepaid is paid upfront and is non-refundable, though you
            keep access to the end of the term. A 1-year commitment is billed monthly until the 12 months end.
            No commitment can be cancelled at any time and ends after the current billing period. All three renew
            automatically unless set to non-renew, and you can upgrade at any time and downgrade at the end of a
            billing cycle. Its pricing page states no rule on price changes.
          </p>
          <p>
            PestPac runs on WorkWave&rsquo;s Master Services Agreement (Rev Date 1/1/2025). The term is whatever
            your Order Form says, or 12 months if it is silent. It renews for the expiring term or 12 months,
            whichever is shorter, unless you give notice at least 30 days before the end, by email to
            cancel@workwave.com, and notice counts only once WorkWave acknowledges it in writing. At renewal the
            price can rise by up to 5% over the prior term, unless WorkWave gives notice of different pricing at
            least 60 days before the term ends, so 5% is <strong>not a hard cap</strong>; promotional pricing
            renews at list price. Fees are non-cancelable and non-refundable, quantities cannot be decreased
            during the term, and decreasing services brings early termination fees. Invoices are due on receipt,
            with 1.5% a month interest after 30 days late. WorkWave&rsquo;s terms page links an agreement file
            labelled v4a; the copy we read is labelled v4, with the same January 1, 2025 date. Our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            explains what to check before signing.
          </p>

          <h2 id="payments">Payments, accounting and branches</h2>
          <p>
            Jobber publishes its rates: 2.9% + 30¢ for cards paid online, 2.7% + 30¢ for Tap to Pay in the app
            (US and Canada), 1% for US bank (ACH) payments and an extra 1% for instant payouts. On a $1,000
            invoice that is $29.30 online, $27.30 by Tap to Pay or $10 by ACH. WorkWave Payments, PestPac&rsquo;s
            processor, charges one flat rate for all card types based on your card volume and does not publish
            it; its term runs alongside your software agreement, with a $500 early termination fee and $3,000 per
            request to move card tokens out.
          </p>
          <p>
            Jobber syncs with QuickBooks Online and Xero from Connect and does not list QuickBooks Desktop.
            PestPac includes accounting in the core platform of every package, and
            WorkWave lists QuickBooks as an integration without saying Online or Desktop; see our{' '}
            <Link href="/quickbooks" className={A}>QuickBooks guide</Link>. For several offices, PestPac&rsquo;s
            Premium package is aimed at growth and multi-branch companies, while we found no branch feature for Jobber in our sources; see
            the <Link href="/guides/multi-location-field-service-software" className={A}>multi-location guide</Link>.
            When leaving, PestPac provides a backup only if you ask within 30 days of termination, at the
            then-current fee; Jobber&rsquo;s export process is not documented in our sources, so export your
            records before you give notice with either.
          </p>

          <h2 id="which-to-choose">Which should you choose?</h2>
          <ul>
            <li><strong>Small pest or mixed-trade crew that wants a known monthly price:</strong> Jobber, from Connect for routing.</li>
            <li><strong>You want to cancel or shrink without penalty:</strong> Jobber on no-commitment billing; PestPac quantities cannot drop mid-term.</li>
            <li><strong>You file California or Arizona pesticide-use reports:</strong> PestPac names those reports; Jobber documents none.</li>
            <li><strong>Termite inspections, commercial accounts or multi-unit buildings:</strong> PestPac lists them in its packages.</li>
            <li><strong>Several branches or a franchise:</strong> PestPac aims its Premium package at multi-branch companies.</li>
            <li><strong>Published card and ACH rates:</strong> Jobber; WorkWave Payments sets your card rate by volume.</li>
          </ul>
          <p>
            Looking wider? See <Link href="/compare/jobber-alternatives" className={A}>Jobber alternatives</Link>,{' '}
            <Link href="/compare/pestpac-alternatives" className={A}>PestPac alternatives</Link>,{' '}
            <Link href="/compare/gorilladesk-vs-pestpac" className={A}>GorillaDesk vs PestPac</Link>,{' '}
            <Link href="/compare/fieldroutes-vs-pestpac" className={A}>FieldRoutes vs PestPac</Link>,{' '}
            <Link href="/compare/servicetitan-vs-pestpac" className={A}>ServiceTitan vs PestPac</Link>,{' '}
            <Link href="/compare/jobber-vs-fieldroutes" className={A}>Jobber vs FieldRoutes</Link>,{' '}
            <Link href="/compare/jobber-vs-gorilladesk" className={A}>Jobber vs GorillaDesk</Link> and our{' '}
            <Link href="/by-industry/pest-control" className={A}>pest control software</Link> page.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: Jobber vs PestPac">
            The deciding questions are how much pest-specific depth you need and how much contract you can
            carry. Jobber publishes its team-band prices up to 15 users, sells a no-commitment option and publishes its
            payment fees, but documents no state reports or pest workflows beyond chemical records. PestPac
            names state reports, termite inspection, commercial account tools and a multi-branch package, at a price you only see in a
            quote and on a WorkWave contract that auto-renews and cannot shrink mid-term. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains why we show only prices
            vendors publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/pricing/jobber" className="text-orange-600 hover:text-orange-800">Jobber pricing →</Link>
            <Link href="/pricing/pestpac" className="text-orange-600 hover:text-orange-800">PestPac pricing →</Link>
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
