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
 * /compare/gorilladesk-vs-pestpac: targets "gorilladesk vs pestpac". No GSC data for this topic yet.
 *
 * GorillaDesk facts reuse /pricing/gorilladesk and the b24 notes for /compare/gorilladesk-vs-fieldroutes:
 * US pricing page (USD), help center (plans, Pro and Growth features, Stripe, Stripe vs Square),
 * freeze/cancel page, Terms (effective March 5, 2020) and home page, all checked 2026-11-25; the
 * Material Usage add-on was checked 2026-11-23 (via /by-industry/mosquito-control). PestPac facts reuse
 * /pricing/pestpac and the b26 research notes: pestpac.com home and pricing pages, WorkWave pest control
 * page, WorkWave general terms index, the WorkWave Master Services Agreement PDF (Rev Date 1/1/2025, file
 * named v4) and the WorkWave Payments FAQ, all checked 2026-11-29. PestPac's chemical database and state
 * pesticide-use reports come from our pest control guide (PestPac chemical tracking page, checked
 * 2026-07-08). Conflicts, stated on the page: GorillaDesk's pricing page prices Basic routes 4 and up at
 * $30 while its help center says $50 per added schedule (pricing page used for arithmetic, $50 case
 * also shown); WorkWave's terms
 * index links an MSA file named v4a while the copy read is v4, both dated January 1, 2025. PestPac's
 * home page names users and features as price drivers while the MSA lets the Order Form set the usage
 * basis; both are reported. Deliberately not used: GorillaDesk Growth pricing for five or more routes
 * (not confirmed), GorillaDesk texting and VoIP plans (and their "per user" conflict) and PestPac's
 * CallAhead and communications tools, since neither shows a comparable price, yearly dollar totals
 * beyond 11-month arithmetic, the Material Usage price (not in our
 * sources), offline details for either vendor, WorkWave blog posts and press releases, either vendor's
 * claims about the other, review sites and third-party price estimates. PestPac's subscription cannot be
 * calculated; the only cost figures are arithmetic on GorillaDesk's published prices. Nothing tested
 * hands-on.
 */

const PATH = '/compare/gorilladesk-vs-pestpac'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'GorillaDesk vs PestPac (2026): Route Prices vs a WorkWave Contract'
const DESCRIPTION =
  'GorillaDesk lists per-route prices from $49 a month with no contract. PestPac is quote-only, on a WorkWave contract that defaults to 12 months and auto-renews.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/gorilladesk-vs-pestpac',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'GorillaDesk vs PestPac', href: PATH },
]

const rows: { feature: string; gd: string; pp: string }[] = [
  { feature: 'What you pay for', gd: 'Routes: one technician’s schedule; admin, manager, sales and crew users are free on every plan', pp: 'Not published as a single basis: the home page names the number of users and the features you need; the WorkWave agreement lets your Order Form set it (concurrent or named users, office locations, technicians or devices)' },
  { feature: 'Published prices', gd: 'Basic $49, Pro $99, Growth $149 a month for the first route, in US dollars', pp: 'None. Essential, Pro, Premium and Platinum packages list features only; “speak with a consultant” for pricing' },
  { feature: 'Adding or cutting capacity', gd: 'Extra routes from $30 to $100 each by plan; upgrades apply at once, downgrades at the end of the billing cycle', pp: 'Users can be added mid-term at your existing pricing, prorated; quantities cannot be decreased during the term' },
  { feature: 'Who it’s built for', gd: 'Pest control companies with 1 to 20+ technicians, not a 50+ technician commercial-only system; templates for lawn care, mosquito, termite and other trades', pp: 'Residential and commercial pest control businesses with growing teams, including multi-location companies and franchisors' },
  { feature: 'Trial and setup', gd: '14-day free trial, no credit card; no setup fees; free data migration; free training noted for Basic', pp: 'No free trial on the pages we read; a demo with a specialist. One-time initial fees and training set in the Order Form, amounts not published' },
  { feature: 'Contract length', gd: '“No setup fees, no contracts, no annual lock-in”; monthly, or yearly with one month free billed up front', pp: 'Whatever the Order Form says; 12 months if it is silent' },
  { feature: 'Renewal and price increases', gd: 'Terms set no term length, renewal rule or price-change notice', pp: 'Auto-renews; cancel by email to cancel@workwave.com at least 30 days before the term ends, counted only once acknowledged; renewal up to 5% higher unless 60 days’ notice of different pricing; promotional prices renew at list' },
  { feature: 'Refunds and leaving early', gd: 'Monthly plans cancel at any time without penalty; access to the end of the paid period; payments already made not refunded', pp: 'Fees non-cancelable and non-refundable; early termination fees if you decrease services mid-term' },
  { feature: 'Billing and late payment', gd: 'Monthly, or yearly up front; late-payment terms not documented in our sources', pp: 'In advance at the Order Form’s frequency, due on receipt; $25 handling fee per non-automatic payment; 1.5% a month after 30 days late, plus possible acceleration of the rest of the term' },
  { feature: 'Card payments', gd: 'Connects to Stripe (2.9% + 30¢; 2.7% + 5¢ card reader) or Square (2.9% + 30¢ online; 2.6% + 15¢ in the field); ACH not documented', pp: 'WorkWave Payments: one flat rate set by card volume, not published; term runs with the software; $500 early termination fee; $3,000 per card-token migration request' },
  { feature: 'Routing and accounting', gd: 'Route optimization and QuickBooks Online sync from Pro ($99)', pp: 'Scheduling and accounting in every package; Advanced Routing from Pro (an add-on on Essential); QuickBooks listed, Online or Desktop not stated' },
  { feature: 'Chemical records and state reports', gd: 'Paid Material Usage add-on (price not stated) with EPA registration numbers, quantity, method, target pests and area; state reports not documented in our sources', pp: 'Chemical database with EPA registration number, concentration and quantity; California, Arizona and New York reports (per our pest control guide)' },
  { feature: 'Your data at exit', gd: 'Cancelling loses customers, jobs, invoices and documents; data may be deleted any time after 30 days; no export process described', pp: 'Backup on request within 30 days after termination, at the then-current fee and only if all fees are paid' },
  { feature: 'Governing law', gd: 'Florida law, courts in Boca Raton', pp: 'Delaware law, courts in Wilmington (England and Wales for EEA, Swiss and UK customers); class action and jury trial waivers' },
]

const faqs = [
  {
    question: 'Is GorillaDesk cheaper than PestPac?',
    answer:
      'We cannot say, because PestPac does not publish prices. GorillaDesk lists $49, $99 and $149 a month for the first route, with extra routes from $30 to $100 each and free office users. PestPac sells four packages through a consultant, each priced per user, per year with a five-user minimum, so get a written quote and set it against the GorillaDesk route arithmetic for your number of technicians, adding PestPac’s one-time setup fees.',
  },
  {
    question: 'Does PestPac have a contract like GorillaDesk?',
    answer:
      'No, the two work very differently. GorillaDesk says there are no contracts or annual lock-in, and monthly plans cancel at any time without penalty. PestPac runs on WorkWave’s Master Services Agreement: the Order Form sets the term (12 months if it is silent), the subscription renews automatically, and you must email cancel@workwave.com at least 30 days before the term ends.',
  },
  {
    question: 'Can PestPac raise its price at renewal?',
    answer:
      'Yes. The agreement allows a renewal increase of up to 5% over the prior term, but WorkWave can set different pricing if it gives notice at least 60 days before the term ends, so 5% is not a hard cap. Promotional pricing renews at list price. GorillaDesk’s Terms set no renewal or price-change rule.',
  },
  {
    question: 'Can I cut back in the slow season?',
    answer:
      'GorillaDesk lets you downgrade at the end of the billing cycle or freeze the account for a seasonal break, keeping your data; whether a frozen account is billed is not documented. PestPac’s agreement says quantities cannot be decreased during the subscription term, and decreasing services mid-term brings early termination fees, so size the order for your busy season only if you can carry it all year.',
  },
  {
    question: 'Do I get a refund if I leave either one?',
    answer:
      'Neither documents refunds. GorillaDesk’s Terms say payments already made are not refunded, though you keep access to the end of the paid period. WorkWave’s agreement says payment obligations are non-cancelable and fees paid are non-refundable.',
  },
  {
    question: 'Which is easier to leave with your data?',
    answer:
      'Neither describes a self-serve export in our sources. GorillaDesk says cancelling loses your customers, jobs, invoices and documents, and data may be deleted any time after 30 days. PestPac provides a backup only if you ask within 30 days of termination, at WorkWave’s then-current fee and with all fees paid, and on WorkWave Payments moving card tokens out costs $3,000 per request. Export before you give notice.',
  },
]

const sources = [
  { name: 'GorillaDesk pricing (US plans, routes, add-ons, trial, free data migration, FAQ)', url: 'https://gorilladesk.com/pricing/', checked: '2026-12-03' },
  { name: 'GorillaDesk help: plans and pricing', url: 'https://intercom.help/gorilladesk/en/articles/431660-plans-pricing', checked: '2026-11-25' },
  { name: 'GorillaDesk help: features available on the Growth plan', url: 'https://intercom.help/gorilladesk/en/articles/8569025-features-available-on-the-growth-plan', checked: '2026-11-25' },
  { name: 'GorillaDesk help: Pro plan features and benefits', url: 'https://intercom.help/gorilladesk/en/collections/1383598-pro-plan-features-benefits-v3', checked: '2026-11-25' },
  { name: 'GorillaDesk help: Stripe FAQs', url: 'https://intercom.help/gorilladesk/en/articles/431652-stripe-faqs', checked: '2026-11-25' },
  { name: 'GorillaDesk help: Stripe vs Square', url: 'https://intercom.help/gorilladesk/en/articles/5342695-stripe-vs-square', checked: '2026-11-25' },
  { name: 'GorillaDesk: freeze or cancel your account', url: 'https://gorilladesk.com/not-using', checked: '2026-11-25' },
  { name: 'GorillaDesk Terms (effective March 5, 2020)', url: 'https://gorilladesk.com/terms/', checked: '2026-11-25' },
  { name: 'GorillaDesk home (trades served, team size)', url: 'https://gorilladesk.com/', checked: '2026-11-25' },
  { name: 'GorillaDesk Material Usage add-on', url: 'https://gorilladesk.com/academy/gorilladesk-training/add-ons/material-usage/', checked: '2026-11-23' },
  { name: 'PestPac pricing: Essential, Pro, Premium and Platinum packages (per user, per year, five-user minimum)', url: 'https://www.pestpac.com/pricing', checked: '2026-12-10' },
  { name: 'PestPac home page (pricing FAQ, who it is for)', url: 'https://www.pestpac.com/', checked: '2026-11-29' },
  { name: 'WorkWave pest control software (integrations, features)', url: 'https://www.workwave.com/industries/pest-control-software', checked: '2026-11-29' },
  { name: 'WorkWave general terms and conditions (last updated January 1, 2025)', url: 'https://www.workwave.com/general-terms-and-conditions', checked: '2026-11-29' },
  { name: 'WorkWave Master Services Agreement (Rev Date 1/1/2025)', url: 'https://documents.workwave.com/workwave/general-terms-and-conditions/workwave-msa_1-1-25_v4.pdf', checked: '2026-11-29' },
  { name: 'WorkWave Payments FAQ', url: 'https://www.workwave.com/fintech/faq', checked: '2026-11-29' },
  { name: 'PestPac chemical tracking (EPA numbers, state reports)', url: 'https://www.pestpac.com/features/chemical-tracking-software', checked: '2026-07-08' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function GorillaDeskVsPestPacPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/gorilladesk-vs-pestpac"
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
            GorillaDesk vs PestPac: <span className="text-orange-400">a price list or a WorkWave Order Form</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Two pest control platforms compared on billing basis, contract length, renewal and price-increase
            rules, refunds, payment fees and your data at exit, from each vendor’s own pages, checked November
            2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            <strong>GorillaDesk</strong> publishes its prices: $49, $99 or $149 a month for the first route (one
            technician’s schedule) in US dollars, free office users, a 14-day trial, no setup fees and no
            contract. <strong>PestPac</strong>, from WorkWave, publishes none: its Essential, Pro, Premium
            and Platinum packages are sold through a consultant. Its Master Services Agreement defaults to a
            12-month term that renews automatically unless you email 30 days’ notice, allows renewal increases of
            up to 5% unless WorkWave gives 60 days’ notice of a different price, makes fees non-refundable and
            blocks cutting quantities mid-term. If you want to start small and keep the option to leave,
            GorillaDesk’s terms are simpler; if you need multi-branch tools or built-in state pesticide reports,
            get PestPac’s terms into the Order Form before you sign.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>GorillaDesk vs PestPac at a glance</h2>
          <p className={SUB}>
            Published prices, documented features and contract terms only, not a hands-on test or a score.
            Sources and check dates are at the end of this page.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">GorillaDesk</th>
                  <th scope="col" className="p-3.5">PestPac</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.gd}</td>
                    <td className="p-3.5">{r.pp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="pricing">Billing basis: a route price vs a package quote</h2>
          <p>
            GorillaDesk’s pricing page says it is “priced per route (schedule), not per user.” Only users
            assigned to a schedule need a paid seat, and a crew that rides together can share one route. The first
            route is $49 on Basic, $99 on Pro and $149 on Growth. On Basic, routes 2 and 3 add $50 each and route
            4 and up $30; on Pro each route adds $50; on Growth route 2 adds $100 and routes 3 and 4 add $50 each,
            and for five or more Growth routes you ask GorillaDesk. Its help center says each added Basic schedule
            is $50, so confirm the $30 step. All figures are on our{' '}
            <Link href="/pricing/gorilladesk" className={A}>GorillaDesk pricing</Link> page.
          </p>
          <p>
            PestPac’s pricing page shows Essential, Pro, Premium and Platinum packages with feature lists
            and no prices, says each is priced per user, per year, with a five-user minimum, and asks you to
            speak with a consultant. Its home page says
            price depends on the size and needs of your business, including the number of users and the features
            you need. WorkWave’s agreement leaves the usage basis to your Order Form: concurrent users, named
            users, office locations, branches, technicians or devices. If it is concurrent users, only that many
            can be logged in at once. See{' '}
            <Link href="/pricing/pestpac" className={A}>PestPac pricing</Link> for each package.
          </p>
          <p>
            The practical gap: you can work out a GorillaDesk bill from the website before you talk to anyone,
            and change it month to month. A PestPac bill is fixed for the term by what you order, with additions
            allowed mid-term at your existing pricing, prorated, but no reductions until renewal.
          </p>

          <h2 id="cost-examples">What you can calculate before a demo</h2>
          <p>
            Arithmetic on GorillaDesk’s published prices only. PestPac’s subscription, setup fees and card rate
            are not published, so none of its costs can be calculated.
          </p>
          <ul>
            <li><strong>Three technicians on GorillaDesk Pro:</strong> $99 + $50 + $50 = $199 a month, with office staff free.</li>
            <li><strong>Four technicians on GorillaDesk Basic:</strong> $49 + $50 + $50 + $30 = $179 a month (or $199 if the help center’s $50 applies to route 4).</li>
            <li><strong>One route on GorillaDesk Pro billed yearly:</strong> one month free means 11 × $99 = $1,089 up front; GorillaDesk does not publish yearly totals, so confirm.</li>
            <li><strong>A $200 treatment paid online through GorillaDesk with Stripe:</strong> 2.9% + 30¢ = $6.10 in card fees.</li>
          </ul>

          <h2 id="contracts">Contract length, renewal and price increases</h2>
          <p>
            GorillaDesk’s pricing page says “No setup fees, no contracts, no annual lock-in,” and monthly plans
            cancel at any time without penalty. You cancel inside your account and keep access to the end of the
            paid period. Its Terms (effective March 5, 2020) set no term length, renewal rule or price-change
            notice. Yearly billing is paid up front, and adding a schedule on a yearly plan means contacting
            Customer Success.
          </p>
          <p>
            PestPac sits under WorkWave’s Master Services Agreement (Rev Date 1/1/2025). The initial term is set
            by your Order Form, or 12 months if the Order Form is silent. It renews automatically for the length
            of the expiring term or 12 months, whichever is shorter, unless either side gives written notice at
            least 30 days before the end. That notice must be emailed to cancel@workwave.com and counts as
            received only once WorkWave acknowledges it in writing, so send it well before the deadline and keep
            the reply. At renewal the price can rise up to 5% over the prior term, unless WorkWave gives notice of
            different pricing at least 60 days before the term ends, and promotional pricing renews at list price.
            WorkWave’s terms page links an MSA file labelled v4a; the copy we read is labelled v4, and both carry
            the January 1, 2025 date, so ask for the version attached to your Order Form. Our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            compares these clauses across vendors.
          </p>

          <h2 id="refunds">Refunds, cutting back and late payment</h2>
          <p>
            Neither vendor refunds what you have paid. GorillaDesk’s Terms say payments already made and add-ons
            such as SMS packages are not refunded. Downgrades take effect at the end of the billing cycle, and you
            can freeze the account for a seasonal break with your data kept; whether a frozen account is billed is
            not documented.
          </p>
          <p>
            WorkWave’s agreement says fees are based on services purchased, not actual use, that payment
            obligations are non-cancelable and fees non-refundable, and that quantities cannot be decreased during
            the term. Decreasing services mid-term brings early termination fees. Billing is in advance at the
            frequency on your Order Form, with one-time initial fees and the first month billed when you sign, and
            invoices are due on receipt. Paying by a non-automatic method can carry a $25.00 handling fee per
            transaction. Over 30 days late, interest runs at 1.5% a month (or the legal maximum, if lower), and
            WorkWave can accelerate the rest of the term’s fees and charge reactivation fees. For a seasonal pest
            business, that makes the size of the first order the key negotiation.
          </p>

          <h2 id="payments">Payment processing fees</h2>
          <p>
            GorillaDesk does not run its own processor; it connects to Stripe or Square. Its help center lists
            Stripe at 2.9% + 30¢ per charge and 2.7% + 5¢ with the Stripe card reader, and Square at 2.9% + 30¢
            online and 2.6% + 15¢ in the field with Square hardware. It does not document ACH rates.
          </p>
          <p>
            PestPac uses WorkWave Payments. Its FAQ says there is one flat rate for all card types, including
            American Express, based on your card volume, but does not publish the rate. Deposits typically arrive
            within two business days. The payments term runs alongside your software agreement, an early
            termination fee of $500 applies, and moving card tokens out costs $3,000 per migration request per
            merchant ID and can take up to six weeks. Separately, if you pay WorkWave’s own invoices by card, you
            pay the card processing fees it discloses before payment; ACH is exempt. Ask for the card rate in
            writing before you sign.
          </p>

          <h2 id="features">Routing, accounting and pest records</h2>
          <p>
            GorillaDesk includes route optimization, online booking, a customer portal and QuickBooks Online sync
            from Pro. PestPac’s Essential package includes scheduling, accounting and a customer portal in its
            core platform and sells Advanced Routing as an add-on; Pro includes Advanced Routing, Custom Forms
            Manager and Commercial Management for multi-unit buildings; Premium, for growth and multi-branch
            companies, adds Communication Center and Sales Center; the API is an add-on from Pro. WorkWave lists QuickBooks as an integration
            without saying Online or Desktop. If accounting sync matters, see{' '}
            <Link href="/quickbooks" className={A}>FSM software that works with QuickBooks</Link>.
          </p>
          <p>
            For chemical records, GorillaDesk’s paid Material Usage add-on (price not stated) stores products with
            EPA registration numbers and records quantity, method, target pests and area. PestPac keeps a chemical
            database with each product’s EPA registration number, concentration and quantity, and our pest control
            guide notes it builds in California, Arizona and New York pesticide-use reports. Our sources do not
            document state reports for GorillaDesk, so ask in a demo if you file them.
          </p>

          <h2 id="data">Your data when you leave</h2>
          <p>
            GorillaDesk’s cancel page warns that cancelling loses customers, jobs, invoices, payments and
            documents, and its Terms allow deletion any time after 30 days from termination without describing an
            export process. PestPac’s agreement provides a backup only on request within 30 days after
            termination, at WorkWave’s then-current fee and only if all fees are paid, with no obligation to keep
            your content after that. GorillaDesk’s Terms are governed by Florida law with courts in Boca Raton;
            WorkWave’s by Delaware law with courts in Wilmington, with class action and jury trial waivers. With
            either, export your customer list, service history and open balances before you give notice.
          </p>

          <h2 id="which-to-choose">Which should you choose?</h2>
          <ul>
            <li><strong>Owner-operator or a few trucks who want the price up front:</strong> GorillaDesk, from $49 a month per route with a 14-day trial.</li>
            <li><strong>No annual commitment or seasonal flexibility:</strong> GorillaDesk, with monthly plans, end-of-cycle downgrades and an account freeze.</li>
            <li><strong>California, Arizona or New York pesticide-use reports built in:</strong> PestPac, per our pest control guide.</li>
            <li><strong>Several branches, franchise locations or an API:</strong> PestPac aims Premium at multi-branch companies and sells the API as an add-on from Pro; GorillaDesk Growth lists multi-branch too, so compare both.</li>
            <li><strong>If you sign with PestPac:</strong> get the term, usage basis, setup fees, card rate and any renewal cap in the Order Form, and diary the date 30 days before renewal.</li>
          </ul>
          <p>
            Looking wider? See <Link href="/compare/gorilladesk-alternatives" className={A}>GorillaDesk alternatives</Link>,{' '}
            <Link href="/compare/pestpac-alternatives" className={A}>PestPac alternatives</Link>,{' '}
            <Link href="/compare/fieldroutes-vs-pestpac" className={A}>FieldRoutes vs PestPac</Link>,{' '}
            <Link href="/compare/gorilladesk-vs-fieldroutes" className={A}>GorillaDesk vs FieldRoutes</Link>{' '}
            and our <Link href="/by-industry/pest-control" className={A}>pest control software</Link> guide.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: GorillaDesk vs PestPac">
            The deciding difference is what you commit to. GorillaDesk publishes per-route prices, charges
            nothing for office users and has no contract, so you can test it and leave. PestPac is quote-only on a
            WorkWave agreement with a 12-month default term, automatic renewal, renewal increases that can exceed
            5% with 60 days’ notice, non-refundable fees and no mid-term reductions, in exchange for packages that
            reach multi-branch operations and built-in state reports. Our{' '}
            <Link href="/how-we-review" className={A}>review method</Link> explains why we show only prices
            vendors publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/pricing/gorilladesk" className="text-orange-600 hover:text-orange-800">GorillaDesk pricing →</Link>
            <Link href="/pricing/pestpac" className="text-orange-600 hover:text-orange-800">PestPac pricing →</Link>
            <Link href="/by-industry/pest-control" className="text-orange-600 hover:text-orange-800">Pest control software →</Link>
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
