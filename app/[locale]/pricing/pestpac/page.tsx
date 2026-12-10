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
 * /pricing/pestpac: targets "pestpac pricing", "pestpac cost" and "workwave pestpac pricing". No GSC
 * data for this topic yet.
 *
 * PestPac publishes no prices (its pricing page says to speak with a consultant), so this page shows
 * none. Checked 2026-11-29: pestpac.com home page (FAQ on how price is set), pestpac.com/pricing
 * (then Small Business, Professional and Enterprise; rechecked 2026-12-10, now Essential, Pro, Premium
 * and Platinum, each per user per year with a five-user minimum, plus add-ons and usage tiers), WorkWave pest control software page,
 * WorkWave general terms index (last updated January 1, 2025), the WorkWave Master Services
 * Agreement PDF (Rev Date 1/1/2025, file named v4), the WorkWave Payments FAQ and the WorkWave
 * Marketplace PestPac licenses page (no price shown). www.workwave.com/pestpac returned 404 and was
 * not retried. Conflicts: the terms index links an MSA file named v4a while the PDF read was v4; both
 * are dated January 1, 2025 and v4a was not read, so the page cites v4 and says so. The home page
 * names users and features as price drivers, the WorkWave sales form asks for employees and fleet
 * size; both are reported, neither is a published billing basis. Deliberately not used: WorkWave
 * Insights blog posts, press releases, conference ticket prices, the Marketplace supplier rebate
 * program, search snippets and all third-party review or price-estimate sites. Nothing tested
 * hands-on.
 */

const PATH = '/pricing/pestpac'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'PestPac Pricing (2026): Packages, Contract Terms & Costs'
const DESCRIPTION =
  'PestPac does not publish prices. See its four packages, the five-user minimum, how the WorkWave contract renews and when renewal prices can rise.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'pricing/pestpac',
  type: 'article',
  modifiedTime: contentUpdated,
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'PestPac Pricing', href: PATH },
]

const packages: { pkg: string; includes: string }[] = [
  {
    pkg: 'Essential',
    includes:
      'For emerging operators. The core platform and mobile app (customer management, scheduling, the technician app, termite inspection, billing and payments, accounting, reporting and the customer portal) with Payment Processing. Advanced Routing and Commercial Management are add-ons.',
  },
  {
    pkg: 'Pro',
    includes:
      'For multi-route operators. Adds Advanced Routing, Technician Tracker, Custom Forms Manager and Commercial Management for commercial accounts and multi-unit buildings. Add-ons: Communication Center, Sales Center, Data Factory, Decision Intelligence and the API.',
  },
  {
    pkg: 'Premium',
    includes:
      'For growth and multi-branch companies. Everything in Pro plus Communication Center and Sales Center. Add-ons: Data Factory, Decision Intelligence, Corporate SSO, Sandbox Environment, Virtual Private Cloud and the API.',
  },
  {
    pkg: 'Platinum',
    includes:
      'For enterprise and multi-brand companies, with Platinum and Platinum+ options. Adds Platinum Support, Data Factory, a migration lead, Sandbox Environment and Corporate SSO. Add-ons: Decision Intelligence, Virtual Private Cloud and the API.',
  },
]

const terms: { topic: string; rule: string }[] = [
  { topic: 'Initial term', rule: 'Set by your Order Form; if the Order Form does not say, it defaults to 12 months (section 8.1.2)' },
  { topic: 'Renewal', rule: 'Renews automatically for a period equal to the expiring term or 12 months, whichever is shorter, unless either side gives written notice at least 30 days before the term ends (8.2)' },
  { topic: 'How to give notice', rule: 'Non-renewal or cancellation notices must be emailed to cancel@workwave.com and count as received only once WorkWave acknowledges them in writing (11.10)' },
  { topic: 'Price increases', rule: 'At renewal, up to 5% over the prior term, unless WorkWave gives notice of different pricing at least 60 days before the term ends; promotional pricing renews at list price (8.2)' },
  { topic: 'Billing', rule: 'Charged in advance at the billing frequency on your Order Form; invoices due on receipt; one-time initial fees and the first month are billed when the Order Form is signed (7.2.1, 7.2.2)' },
  { topic: 'Refunds and quantities', rule: 'Fees are based on what you buy, not use; payment obligations are non-cancelable, fees non-refundable, and quantities cannot be decreased during the term (7.1)' },
  { topic: 'Early termination', rule: 'Early termination fees apply if you decrease services mid-term or WorkWave terminates for cause (8.4)' },
  { topic: 'Late payment', rule: 'Over 30 days late: interest of 1.5% a month (or the legal maximum, if lower), possible acceleration of the rest of the term’s fees, and reactivation fees (7.3.1)' },
  { topic: 'Your data', rule: 'A backup on request within 30 days after termination, at the then-current fee, if all fees are paid; no obligation to keep it after that (8.5)' },
  { topic: 'Governing law', rule: 'Delaware law, courts in Wilmington, Delaware; England and Wales for customers based in the EEA, Switzerland or the UK; class action and jury trial waivers (11.8)' },
]

const extraFees: { item: string; detail: string }[] = [
  { item: 'Paying WorkWave by card', detail: 'You pay the card processing fees WorkWave discloses before payment; not charged on ACH (MSA 7.1). Amount not published.' },
  { item: 'Paying by a non-automatic method', detail: 'WorkWave may charge a $25.00 handling fee per transaction (MSA 7.2.1)' },
  { item: 'Setup and training', detail: 'One-time initial fees and Professional Services are set in the Order Form; delivered remotely unless the Order Form says otherwise (MSA 7.2.2, 2.10). Amounts not published.' },
  { item: 'Going over usage limits', detail: 'Additional usage charges may apply, collected by card or invoice (MSA 2.6). Amounts not published.' },
  { item: 'Data backup after you leave', detail: 'At WorkWave’s then-current fee (MSA 8.5). Amount not published.' },
  { item: 'WorkWave Payments early exit', detail: 'An early termination fee of $500 (Payments FAQ)' },
  { item: 'Moving card tokens out of WorkWave Payments', detail: '$3,000 per token migration request per merchant ID, which can take up to six weeks (Payments FAQ)' },
]

const faqs = [
  {
    question: 'How much does PestPac cost?',
    answer:
      'PestPac does not publish prices. Its pricing page lists four packages, Essential, Pro, Premium and Platinum, and says every package is priced per user, per year, with a five-user minimum. Your price depends on the package, the number of users and any add-ons or usage tiers you choose, and a PestPac consultant gives you a quote.',
  },
  {
    question: 'Does PestPac charge per user?',
    answer:
      'Yes. PestPac’s pricing page says every package is priced per user, per year, with a five-user minimum, but it does not publish the per-user rate. WorkWave’s Master Services Agreement says the usage basis is set in your Order Form and can be concurrent users, named users, office locations, technicians or devices, so ask how users are counted in your quote.',
  },
  {
    question: 'Is PestPac an annual contract?',
    answer:
      'The term is whatever your Order Form says. If it says nothing, WorkWave’s Master Services Agreement sets a 12-month initial term. Subscriptions then renew automatically unless you send written notice to cancel@workwave.com at least 30 days before the term ends.',
  },
  {
    question: 'Can WorkWave raise the PestPac price at renewal?',
    answer:
      'Yes. Section 8.2 of the Master Services Agreement allows an increase of up to 5% over the prior term, but WorkWave can set a different price if it gives notice at least 60 days before the term ends, unless your Order Form limits this. Promotional pricing renews at list price.',
  },
  {
    question: 'Can I reduce PestPac users during the contract?',
    answer:
      'Not without cost. The agreement says quantities cannot be decreased during the subscription term, and early termination fees apply if you decrease services mid-term. PestPac’s pricing page says its contract changes team handles reductions and cancellations through your account rep. You can add users, add-ons or a higher package at any time, charged through your contract anniversary.',
  },
  {
    question: 'Is there a minimum number of users for PestPac?',
    answer:
      'Yes. PestPac’s pricing page says every package has a five-user minimum, so even a smaller team is quoted for at least five users.',
  },
  {
    question: 'How do PestPac add-ons and usage tiers work?',
    answer:
      'Add-ons are optional features you can add when your package does not include them. PestPac says that if you would add two or more add-ons, the next package up usually costs less and includes more. Text credits and API calls are priced by usage instead of by user: you pick a tier that sets a prepaid yearly allowance, larger tiers cost less per unit, the allowance resets each contract year, and you can move up a tier before you run out.',
  },
  {
    question: 'What kind of business is PestPac built for?',
    answer:
      'Pest control companies. Its pricing page aims Essential at emerging operators, Pro at multi-route operators, Premium at growth and multi-branch companies and Platinum at enterprise and multi-brand companies, and Commercial Management covers commercial accounts and multi-unit buildings. Its home page says it is built for residential and commercial pest control businesses with growing teams, including multi-location companies and franchisors.',
  },
  {
    question: 'What does WorkWave Payments cost with PestPac?',
    answer:
      'WorkWave does not publish its card rate. Its Payments FAQ says there is one flat rate for all card types, including American Express, based on your card volume. The payments term runs alongside your software agreement, with a $500 early termination fee and $3,000 per request to move card tokens out.',
  },
]

const sources = [
  { name: 'PestPac pricing: Essential, Pro, Premium and Platinum packages (per user, per year, five-user minimum)', url: 'https://www.pestpac.com/pricing', checked: '2026-12-10' },
  { name: 'PestPac home page (pricing FAQ)', url: 'https://www.pestpac.com/', checked: '2026-11-29' },
  { name: 'WorkWave pest control software', url: 'https://www.workwave.com/industries/pest-control-software', checked: '2026-11-29' },
  { name: 'WorkWave general terms and conditions (last updated January 1, 2025)', url: 'https://www.workwave.com/general-terms-and-conditions', checked: '2026-11-29' },
  { name: 'WorkWave Master Services Agreement (Rev Date 1/1/2025)', url: 'https://documents.workwave.com/workwave/general-terms-and-conditions/workwave-msa_1-1-25_v4.pdf', checked: '2026-11-29' },
  { name: 'WorkWave Payments FAQ', url: 'https://www.workwave.com/fintech/faq', checked: '2026-11-29' },
  { name: 'WorkWave Marketplace: PestPac additional licenses', url: 'https://marketplace.workwave.com/pestpac-additional-licenses/', checked: '2026-11-29' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const TH = 'px-4 py-[14px] text-[12px] font-bold uppercase tracking-[0.06em] text-slate-300 first:pl-[22px]'
const TD = 'px-4 py-[14px] text-[13.5px] text-slate-600 dark:text-slate-300'
const TD1 = 'py-[14px] pl-[22px] pr-4 text-[14px] font-semibold text-slate-900 dark:text-white'
const TABLE_WRAP = 'overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800'
const ROW = 'border-t border-slate-100 dark:border-slate-800'

export default function PestPacPricingPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="pricing/pestpac"
        datePublished={firstPublished}
        dateModified={contentUpdated}
        authorName="Usama Latif"
      />
      <BreadcrumbJsonLd items={crumbs} />
      <FAQJsonLd items={faqs} />

      <section className="hero-band">
        <div className="mx-auto max-w-[1100px] px-5 py-16 md:px-10 md:py-20">
          <Breadcrumb items={crumbs} />
          <h1 className="mt-4 max-w-[820px] text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white md:text-[46px]">
            PestPac pricing (2026): <span className="text-orange-400">packages, terms &amp; costs</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            How PestPac by WorkWave charges, what its four packages include, and what the WorkWave contract
            commits you to, from its own pages (pricing page rechecked December 10, 2026). PestPac publishes no
            prices, so we show none.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[900px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            PestPac does not publish prices. Its pricing page lists four packages, <strong>Essential</strong>,{' '}
            <strong>Pro</strong>, <strong>Premium</strong> and <strong>Platinum</strong>, and says each is priced{' '}
            <strong>per user, per year, with a five-user minimum</strong>. Your price depends on the package,
            your number of users and any add-ons or usage tiers, and a consultant gives you a quote. WorkWave&rsquo;s Master
            Services Agreement defaults to a 12-month first term, renews automatically unless you give 30
            days&rsquo; notice, limits renewal increases to 5% unless it gives 60 days&rsquo; notice of a different
            price, and makes fees non-refundable with no mid-term reductions.
          </p>
        </AnswerBlock>

        <section className="mt-12">
          <h2 className={H2}>What each PestPac package includes</h2>
          <p className={SUB}>
            From PestPac&rsquo;s pricing page on December 10, 2026. Every package is priced per user, per year,
            with a five-user minimum; no package shows a price.
          </p>
          <div className={TABLE_WRAP}>
            <table className="w-full min-w-[520px] border-collapse text-left">
              <thead>
                <tr className="bg-slate-900">
                  {['Package', 'What the pricing page lists'].map((h) => (
                    <th key={h} className={TH}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {packages.map((r) => (
                  <tr key={r.pkg} className={ROW}>
                    <td className={TD1}>{r.pkg}</td>
                    <td className={TD}>{r.includes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[13px] text-slate-500 dark:text-slate-400">
            The pricing page does not say which features cost extra. WorkWave&rsquo;s pest control page also lists
            tools such as GPS vehicle tracking, CallAhead, online reviews, a website builder and business
            analytics without saying which package includes them.
          </p>
        </section>

        <div className="prose-body mt-12">
          <h2>How PestPac pricing works</h2>
          <p>
            PestPac&rsquo;s home page says pricing is based on the size and needs of your business, including the
            number of users and the features you need. WorkWave&rsquo;s pest control sales form asks for your total
            number of employees and the fleet size that needs routing, without saying how either affects the
            price. The WorkWave Marketplace sells additional PestPac licenses but shows no price for them.
          </p>
          <p>
            The Master Services Agreement says the usage basis is set in your Order Form and may be concurrent
            users, named users, office locations, branches, technicians or devices. If the basis is concurrent
            users, only that number can be logged in at once. You can add users mid-term at your existing pricing
            (subject to any tiered pricing), prorated to the end of the term, but you cannot reduce quantities
            until renewal.
          </p>
          <p>
            PestPac describes itself as built for residential and commercial pest control businesses with growing
            teams, including multi-location companies and franchisors. For smaller operations, see our{' '}
            <Link href="/by-industry/pest-control">pest control software</Link> guide.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Contract terms</h2>
          <p className={SUB}>
            From WorkWave&rsquo;s Master Services Agreement (Rev Date 1/1/2025), which applies to users of any WorkWave
            service, checked November 29, 2026. Your Order Form can override many of these.
          </p>
          <div className={TABLE_WRAP}>
            <table className="w-full min-w-[520px] border-collapse text-left">
              <thead>
                <tr className="bg-slate-900">
                  {['Topic', 'What the agreement says'].map((h) => (
                    <th key={h} className={TH}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {terms.map((r) => (
                  <tr key={r.topic} className={ROW}>
                    <td className={TD1}>{r.topic}</td>
                    <td className={TD}>{r.rule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[13px] text-slate-500 dark:text-slate-400">
            WorkWave&rsquo;s terms page links an MSA file labelled v4a; the copy we read is labelled v4. Both carry the
            January 1, 2025 date. Ask for the version attached to your Order Form.
          </p>
        </section>

        <section className="mt-12">
          <h2 className={H2}>Fees outside the subscription</h2>
          <p className={SUB}>
            From the Master Services Agreement and the WorkWave Payments FAQ. Only the amounts shown are published.
          </p>
          <div className={TABLE_WRAP}>
            <table className="w-full min-w-[520px] border-collapse text-left">
              <thead>
                <tr className="bg-slate-900">
                  {['Item', 'What WorkWave says'].map((h) => (
                    <th key={h} className={TH}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {extraFees.map((r) => (
                  <tr key={r.item} className={ROW}>
                    <td className={TD1}>{r.item}</td>
                    <td className={TD}>{r.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2>Payments and accounting</h2>
          <p>
            WorkWave Payments is WorkWave&rsquo;s own processing service for PestPac. Its FAQ says it charges one flat
            rate for all card types, including American Express, set by your card volume, and does not publish the
            rate. It says select fees such as cards on file and PCI compliance are eliminated, deposits typically
            arrive within two business days, and fees are taken daily or at the end of each month. The payments
            term runs alongside your WorkWave software agreement. A Mobile Terminal card reader is available, with
            no price listed. WorkWave&rsquo;s pest control page lists QuickBooks as an integration but does not say
            whether that means Online or Desktop.
          </p>

          <h2>How to get a comparable PestPac quote</h2>
          <ul>
            <li>Ask which package fits, and for the price of the package above and below it.</li>
            <li>Ask what the usage basis is (named users, concurrent users, technicians, branches or devices) and whether office and field users are priced differently.</li>
            <li>Ask which listed features, such as route optimization, GPS tracking or marketing tools, cost extra.</li>
            <li>Get the initial term, billing frequency and the date your 30-day notice window opens in writing.</li>
            <li>Ask for any one-time setup, data migration and training fees on the Order Form.</li>
            <li>Ask for a written card rate if you plan to use WorkWave Payments, and check its $500 early exit fee.</li>
            <li>Ask whether the Order Form limits renewal increases beyond the agreement&rsquo;s terms.</li>
          </ul>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Compare with other pest control tools</h2>
          <p className={SUB}>From each vendor&rsquo;s own pricing page, as covered on our pricing pages.</p>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { tool: 'FieldRoutes', price: 'Quote only; Growth and Corporate plans priced by active customers', href: '/pricing/fieldroutes' },
              { tool: 'GorillaDesk', price: '$49, $99 or $149 a month for the first route, extra routes priced on top', href: '/pricing/gorilladesk' },
              { tool: 'QuoteIQ', price: 'Five plans from $29.99 to $699.99 a month for 1 to 20 users', href: '/pricing/quoteiq' },
            ].map((p) => (
              <article key={p.tool} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="text-[17px] font-bold">
                  <Link href={p.href} className="text-orange-600 hover:text-orange-800 dark:text-orange-400">{p.tool}</Link>
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.55] text-slate-600 dark:text-slate-400">{p.price}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2>Pros and cons of PestPac&rsquo;s pricing</h2>
          <p><strong>Pros</strong></p>
          <ul>
            <li>Four named packages with published feature lists and add-ons, so you can see what each tier adds.</li>
            <li>Renewal increases are limited to 5% unless WorkWave gives 60 days&rsquo; notice of a different price.</li>
            <li>Users added mid-term are charged at your existing pricing, prorated.</li>
            <li>Payment processing built in, with one flat card rate.</li>
          </ul>
          <p><strong>Cons</strong></p>
          <ul>
            <li>No published per-user rate or free trial on the pages we checked, and a five-user minimum on every package.</li>
            <li>Fees are non-refundable, quantities cannot drop mid-term, and decreasing services brings early termination fees.</li>
            <li>Automatic renewals, with notice that only counts once WorkWave acknowledges it.</li>
            <li>Setup, training, data backups on exit and card processing rates are not published.</li>
          </ul>
          <p>
            Compare it with other tools in our <Link href="/compare">field service software comparisons</Link>, the{' '}
            <Link href="/compare/fieldroutes-alternatives">FieldRoutes alternatives</Link> and the{' '}
            <Link href="/pricing">field service software pricing</Link> overview.
          </p>
        </div>

        <section className="mt-12">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line on PestPac pricing">
            PestPac is quote-only, with four packages priced per user, per year, with a five-user minimum. It is aimed at
            growing and multi-location pest control companies. Expect a 12-month default term that renews
            automatically, fees in advance that cannot be reduced mid-term, and setup and card processing priced
            separately, and get the usage basis and every fee in writing.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/by-industry/pest-control" className="text-orange-600 hover:text-orange-800">Pest control software →</Link>
            <Link href="/pricing" className="text-orange-600 hover:text-orange-800">All FSM software pricing →</Link>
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
