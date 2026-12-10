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
 * /compare/gorilladesk-vs-fieldroutes: targets "gorilladesk vs fieldroutes". No GSC data for this
 * topic yet.
 *
 * GorillaDesk facts reuse /pricing/gorilladesk and the b16 research notes: US pricing page (USD),
 * help center (plans, Pro and Growth features, VoIP, Stripe, Stripe vs Square), freeze/cancel page,
 * Terms (effective March 5, 2020) and home page, all checked 2026-11-25; the Material Usage add-on
 * comes from /by-industry/mosquito-control (checked 2026-11-23). FieldRoutes facts reuse
 * /pricing/fieldroutes and the b23 research notes: pricing page, Terms of Service (last updated June
 * 13, 2025), payments, Right to Your Data, pest control and lawn care pages, all checked 2026-11-28.
 * Conflicts, stated on the page: GorillaDesk's pricing page prices Basic routes 4 and up at $30 while
 * its help center says $50 per added schedule (pricing page used for arithmetic); its VoIP Basic is
 * "$65 per user" in one help article and $65 with one number in another; FieldRoutes' pricing page
 * lists Sentricon, the tech mobile app and the customer payment portal on both plans while its pest
 * control page lists them as add-ons. Deliberately not used: GorillaDesk Growth pricing for five or
 * more routes (not confirmed), its yearly dollar totals beyond 11-month arithmetic, the Material Usage
 * price (not in our sources), offline details for either vendor, FieldRoutes' PCT Top 100 claim, any
 * claim by ServiceTitan about FieldRoutes, review sites and third-party price estimates. Cost figures
 * are arithmetic on published prices and rates. Nothing tested hands-on.
 */

const PATH = '/compare/gorilladesk-vs-fieldroutes'
// firstPublished stays unset until the first production publish, then never changes.
const { firstPublished, contentUpdated } = articleDates[PATH]

const TITLE = 'GorillaDesk vs FieldRoutes (2026): Per-Route vs Per-Customer Pricing'
const DESCRIPTION =
  'GorillaDesk publishes per-route prices from $49 a month with no contract. FieldRoutes is quote-only, priced by active customers, with a two-year term.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'compare/gorilladesk-vs-fieldroutes',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Compare', href: '/compare' },
  { name: 'GorillaDesk vs FieldRoutes', href: PATH },
]

const rows: { feature: string; gd: string; fr: string }[] = [
  { feature: 'What you pay for', gd: 'Routes: one technician’s schedule; admin, manager, sales and crew users are free on every plan', fr: 'Active customers: “the monthly subscription is based on the number of active customers”; how they are counted is not documented' },
  { feature: 'Published prices', gd: 'Basic $49, Pro $99, Growth $149 a month for the first route, in US dollars', fr: 'Not published: Growth and Corporate both say “Request Pricing”' },
  { feature: 'Growing the account', gd: 'Basic: routes 2 to 3 $50 each, route 4 and up $30; Pro: $50 a route; Growth: route 2 $100, routes 3 to 4 $50 each; five or more: ask GorillaDesk', fr: 'Price per active customer, bands and minimums not published' },
  { feature: 'Who it’s built for', gd: 'Pest control companies with 1 to 20+ technicians; not a 50+ technician commercial-only system; templates for lawn care, mosquito, termite and other trades', fr: 'Pest control first, with a lawn care page; Growth “Ideal for small businesses”, Corporate “Perfect for scaling”' },
  { feature: 'Trial', gd: '14-day free trial, no credit card', fr: 'No free trial; a demo instead' },
  { feature: 'Contract term', gd: '“No setup fees, no contracts, no annual lock-in”; monthly, or yearly with one month free billed up front', fr: 'Two years from the Effective Date unless the Order Form says otherwise' },
  { feature: 'Renewal and price changes', gd: 'Terms set no term length, renewal rule or price-change notice', fr: 'Renews for one-year periods; 90 days’ written notice to the legal department; renewal price rises by the greater of 5% or list prices; 30 days’ notice of other changes' },
  { feature: 'Leaving early and refunds', gd: 'Monthly plans cancel at any time without penalty; payments already made are not refunded', fr: 'Termination fee equal to all remaining payments; fees non-cancelable and non-refundable' },
  { feature: 'Usage and messaging fees', gd: 'Texting: $5 a month for a local number plus credit packs from $50 for 1,000; VoIP phone plans $65, $95 or $275 a month', fr: 'As of December 1, 2023: texts $0.05 per 160 characters, voicemail $0.06, one-page letter $1.13, answering machine detection $0.01; email $0.00; billed semi-monthly' },
  { feature: 'Route optimization', gd: 'Included from Pro ($99); Growth adds Drive Time, Best Available Time and Job Magnet', fr: 'Listed on both plans; usage charge of $0.50 per route optimized per technician' },
  { feature: 'Card payments', gd: 'Connects to Stripe (2.9% + 30¢; 2.7% + 5¢ card reader) or Square (2.9% + 30¢ online; 2.6% + 15¢ in the field)', fr: 'Separate processing agreement as a sub-merchant, required for all electronic payments; rates not published' },
  { feature: 'Accounting', gd: 'QuickBooks Online sync from Pro', fr: 'QuickBooks Online Integration listed as an add-on on the pest control page; price not published' },
  { feature: 'Chemical and pest records', gd: 'Material Usage add-on (paid, price not stated): EPA registration numbers, quantity, method, target pests and area', fr: 'Inventory for pesticides and chemicals; Sentricon and WDO Inspection Reporting for California Branch 3 listed among add-ons' },
  { feature: 'Your data and governing law', gd: 'Data may be deleted any time after 30 days from termination; no export process described; Florida law, Boca Raton courts', fr: 'Self-serve CSV export at any time; .BAK export on exit, kept up to 60 days; Delaware law, arbitration in Dallas, Texas' },
]

const faqs = [
  {
    question: 'Is GorillaDesk cheaper than FieldRoutes?',
    answer:
      'We cannot say, because FieldRoutes does not publish prices. GorillaDesk lists $49, $99 and $149 a month for the first route, with extra routes from $30 to $100 each. FieldRoutes prices by active customers through a quote, so get a written quote and compare it with the route arithmetic for your number of technicians.',
  },
  {
    question: 'How do GorillaDesk and FieldRoutes charge differently?',
    answer:
      'GorillaDesk charges per route, meaning one technician’s schedule, and office users are free. FieldRoutes says its monthly subscription is based on the number of active customers. So GorillaDesk’s bill follows your trucks, while FieldRoutes’ follows your customer list.',
  },
  {
    question: 'Does FieldRoutes have a long contract like GorillaDesk?',
    answer:
      'No, the two differ sharply. GorillaDesk says there are no contracts or annual lock-in and monthly plans cancel at any time without penalty. FieldRoutes’ Terms set a two-year initial term unless your Order Form says otherwise, renew for one year at a time unless you give 90 days’ notice, and charge all remaining payments if you leave early.',
  },
  {
    question: 'Which charges extra for texts and route optimization?',
    answer:
      'Both bill texts on top. GorillaDesk sells a $5 a month local number plus outgoing credit packs from $50 for 1,000. FieldRoutes lists $0.05 per 160 characters of text and $0.50 per route optimized per technician, as of December 1, 2023 and subject to revision. GorillaDesk includes route optimization from Pro with no per-use charge stated.',
  },
  {
    question: 'Can FieldRoutes raise its price at renewal?',
    answer:
      'Yes. Its Terms say renewal pricing increases by the greater of 5% or FieldRoutes’ then current list prices unless your Order Form says otherwise, so 5% is a floor. GorillaDesk’s Terms set no renewal or price-change rule.',
  },
  {
    question: 'Which is easier to leave with your data?',
    answer:
      'FieldRoutes documents more: a self-serve CSV export at any time, a .BAK export on exit with data kept up to 60 days, and free payment token extraction within 10 business days. GorillaDesk says cancelling loses your customers, jobs, invoices and documents and that data may be deleted any time after 30 days, and describes no export process, so export before you cancel.',
  },
]

const sources = [
  { name: 'GorillaDesk pricing (US plans, routes, add-ons, trial, free data migration, FAQ)', url: 'https://gorilladesk.com/pricing/', checked: '2026-12-03' },
  { name: 'GorillaDesk help: plans and pricing', url: 'https://intercom.help/gorilladesk/en/articles/431660-plans-pricing', checked: '2026-11-25' },
  { name: 'GorillaDesk help: features available on the Growth plan', url: 'https://intercom.help/gorilladesk/en/articles/8569025-features-available-on-the-growth-plan', checked: '2026-11-25' },
  { name: 'GorillaDesk help: Pro plan features and benefits', url: 'https://intercom.help/gorilladesk/en/collections/1383598-pro-plan-features-benefits-v3', checked: '2026-11-25' },
  { name: 'GorillaDesk help: VoIP plans explained', url: 'https://intercom.help/gorilladesk/en/articles/10304062-voip-plans-explained', checked: '2026-11-25' },
  { name: 'GorillaDesk help: Stripe FAQs', url: 'https://intercom.help/gorilladesk/en/articles/431652-stripe-faqs', checked: '2026-11-25' },
  { name: 'GorillaDesk help: Stripe vs Square', url: 'https://intercom.help/gorilladesk/en/articles/5342695-stripe-vs-square', checked: '2026-11-25' },
  { name: 'GorillaDesk: freeze or cancel your account', url: 'https://gorilladesk.com/not-using', checked: '2026-11-25' },
  { name: 'GorillaDesk Terms (effective March 5, 2020)', url: 'https://gorilladesk.com/terms/', checked: '2026-11-25' },
  { name: 'GorillaDesk home (trades served, team size)', url: 'https://gorilladesk.com/', checked: '2026-11-25' },
  { name: 'GorillaDesk Material Usage add-on', url: 'https://gorilladesk.com/academy/gorilladesk-training/add-ons/material-usage/', checked: '2026-11-23' },
  { name: 'FieldRoutes pricing: Growth and Corporate plans', url: 'https://www.fieldroutes.com/company/pricing', checked: '2026-11-28' },
  { name: 'FieldRoutes Terms of Service (last updated June 13, 2025)', url: 'https://www.fieldroutes.com/terms-of-service', checked: '2026-11-28' },
  { name: 'FieldRoutes payments', url: 'https://www.fieldroutes.com/operations-suite/payments', checked: '2026-11-28' },
  { name: 'FieldRoutes right to your data', url: 'https://www.fieldroutes.com/company/right-to-your-data', checked: '2026-11-28' },
  { name: 'FieldRoutes pest control software (add-ons)', url: 'https://www.fieldroutes.com/solutions/pest-control-software', checked: '2026-11-28' },
  { name: 'FieldRoutes lawn care software', url: 'https://www.fieldroutes.com/solutions/lawn-care-software', checked: '2026-11-28' },
]

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function GorillaDeskVsFieldRoutesPage() {
  return (
    <>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        slug="compare/gorilladesk-vs-fieldroutes"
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
            GorillaDesk vs FieldRoutes: <span className="text-orange-400">published route prices or a two-year quote</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Two pest control and lawn care tools compared on billing basis, contract terms, usage fees,
            payments and data, from each vendor’s own pages, checked November 2026.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>
            <strong>GorillaDesk</strong> publishes its prices and charges per route (one technician’s
            schedule): $49, $99 or $149 a month for the first route, with free office users, a 14-day trial
            and no contract. <strong>FieldRoutes</strong> publishes no prices: its Growth and Corporate plans
            are quote-only and priced by the number of active customers. Its Terms set a two-year initial term
            unless your Order Form says otherwise, renewal increases of at least 5%, a 90-day non-renewal
            notice and a fee of all remaining payments if you leave early, plus published usage charges for
            texts and route optimization. If you want to start small and stay flexible, GorillaDesk’s terms
            are simpler; if you choose FieldRoutes, negotiate the Order Form.
          </p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>GorillaDesk vs FieldRoutes at a glance</h2>
          <p className={SUB}>
            Documented capabilities, published prices and contract terms only, not a hands-on test or a score.
            Sources and check dates are at the end of this page.
          </p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="p-3.5">Feature</th>
                  <th scope="col" className="p-3.5">GorillaDesk</th>
                  <th scope="col" className="p-3.5">FieldRoutes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {rows.map((r) => (
                  <tr key={r.feature} className="align-top">
                    <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.feature}</th>
                    <td className="p-3.5">{r.gd}</td>
                    <td className="p-3.5">{r.fr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="pricing">Billing basis: trucks on the road vs customers on the books</h2>
          <p>
            GorillaDesk’s pricing page says it is “priced per route (schedule), not per user.” A route is one
            technician running their own schedule, a crew that rides together can share one, and only users
            assigned to a schedule need a paid seat. The first route is $49 on Basic, $99 on Pro and $149 on
            Growth, in US dollars. On Basic, routes 2 and 3 add $50 each and route 4 and up $30; on Pro each
            route adds $50; on Growth route 2 adds $100 and routes 3 and 4 add $50 each. For five or more Growth
            routes, ask GorillaDesk. Its help center says each added Basic schedule is $50, so the $30 step on
            the pricing page is worth confirming. Every figure is on our{' '}
            <Link href="/pricing/gorilladesk" className={A}>GorillaDesk pricing</Link> page.
          </p>
          <p>
            FieldRoutes’ pricing page shows two plans, Growth and Corporate, each with a Request Pricing button,
            and says “the monthly subscription is based on the number of active customers.” It does not say how
            an active customer is counted, whether there is a minimum, or how Growth and Corporate differ beyond
            who they are aimed at. Its Terms say fees are set in your Order Form, invoiced monthly in advance,
            due on receipt and in US dollars. See{' '}
            <Link href="/pricing/fieldroutes" className={A}>FieldRoutes pricing</Link> for the full terms.
          </p>
          <p>
            The practical difference: a GorillaDesk bill grows when you add a technician, whatever the size of
            the customer list; a FieldRoutes bill, on its own description, grows with active customers, however
            many technicians serve them. Recurring pest and lawn businesses with dense routes should ask
            FieldRoutes how its count treats seasonal and paused accounts.
          </p>

          <h2 id="cost-examples">What the published numbers add up to</h2>
          <p>Arithmetic on published prices and rates only. FieldRoutes’ subscription cannot be calculated.</p>
          <ul>
            <li><strong>GorillaDesk, three technicians on Pro:</strong> $99 + $50 + $50 = $199 a month, with office staff free.</li>
            <li><strong>GorillaDesk, four technicians on Basic:</strong> $49 + $50 + $50 + $30 = $179 a month.</li>
            <li><strong>GorillaDesk, one route on Pro billed yearly:</strong> one month free means 11 × $99 = $1,089 up front; GorillaDesk does not publish the yearly totals, so confirm.</li>
            <li><strong>FieldRoutes usage, three technicians optimized once a working day for 22 days:</strong> 66 × $0.50 = $33 a month in route optimization charges, on top of the subscription.</li>
            <li><strong>FieldRoutes usage, a 200-character reminder text:</strong> two 160-character increments, or $0.10.</li>
          </ul>

          <h2 id="contracts">Contract terms: no lock-in vs a two-year default</h2>
          <p>
            This is where the two differ most. GorillaDesk’s pricing page says “No setup fees, no contracts, no
            annual lock-in,” and monthly plans cancel at any time without penalty. Yearly billing is paid up
            front. Its Terms (effective March 5, 2020, Florida law with courts in Boca Raton) say you cancel
            inside your account, keep access to the end of the paid period, and get no refund for payments
            already made. They set no term length, renewal rule or price-change notice.
          </p>
          <p>
            FieldRoutes’ Terms of Service, from Field Service Holdings, LLC, set a two-year initial term from
            the Effective Date unless your Order Form says otherwise, then renew automatically for one-year
            periods. Notice of non-renewal must reach FieldRoutes’ legal department in writing at least 90 days
            before the term ends. Renewal pricing rises by the greater of 5% or its then current list prices,
            other changes come with 30 days’ notice, and third-party fee increases can be passed on at once.
            Leaving early triggers a termination fee equal to all remaining payments. Late payments carry 1.5% a
            month interest, and the account can be suspended at 30 or more days past due. Disputes go to
            individual arbitration in Dallas, Texas, under Delaware law. A signed Order Form overrides the Terms,
            so ask for a shorter term and a renewal cap in writing. Our{' '}
            <Link href="/guides/field-service-software-contract-terms" className={A}>contract terms guide</Link>{' '}
            compares these clauses across vendors.
          </p>

          <h2 id="usage">Usage fees, texting and phones</h2>
          <p>
            FieldRoutes lists usage-based charges in section 5.A(ii) of its Terms, “as of December 1, 2023” and
            subject to revision: email $0.00, texts $0.05 per 160 characters (minimum $0.05 a message),
            voicemail $0.06 in the continental US, a one-page letter $1.13 with extra pages at $0.10, route
            optimization $0.50 per route optimized per technician and answering machine detection $0.01 a
            message. Usage is billed semi-monthly, and use above your Order Form limits is billed as overages.
            Onboarding is billed on a time and materials or per project basis, with no amount published.
          </p>
          <p>
            GorillaDesk bills texting separately: $5 a month for a local number that forwards to your main line,
            plus outgoing credit packs of $50 for 1,000, $100 for 2,500 or $200 for 8,000 that never expire;
            incoming texts are free. It sells VoIP phone plans at $65, $95 and $275 a month, with calls billed
            from credit and AI agent calls at 10¢ a call plus 13¢ a minute (local). One help article lists VoIP
            Basic at $65 “per user” and another at $65 with one number, so ask which applies. Data migration is
            free, and its Basic plan FAQ notes free training. FieldRoutes documents no phone system in our sources.
          </p>

          <h2 id="features">Routing, payments, accounting and pest records</h2>
          <p>
            GorillaDesk includes route optimization from Pro, and Growth adds Drive Time optimization, Best
            Available Time and Job Magnet scheduling. FieldRoutes lists route optimization on both plans, with
            the $0.50 usage charge in its Terms. See our{' '}
            <Link href="/guides/route-optimization-software" className={A}>route optimization guide</Link>.
          </p>
          <p>
            For payments, GorillaDesk connects to Stripe or Square: its help center lists Stripe at 2.9% + 30¢
            and 2.7% + 5¢ with the card reader, and Square at 2.9% + 30¢ online and 2.6% + 15¢ in the field. It
            does not document ACH rates. FieldRoutes requires a separate processing agreement, with you
            registered as a sub-merchant, and that provider must handle all electronic payments in the
            software; its payments page lists AutoPay, batch payments, a customer portal and card updating but
            no rates.
          </p>
          <p>
            GorillaDesk syncs with QuickBooks Online from Pro. FieldRoutes lists QuickBooks Online Integration as
            an add-on on its pest control page, with no price. For pest records, GorillaDesk’s paid Material Usage
            add-on stores products with EPA registration numbers and records quantity, method, target pests and
            area. FieldRoutes lists inventory for pesticides and chemicals, and add-ons including Sentricon System
            Integration, Commercial and Multi-Unit Pest Control and WDO Inspection Reporting for California
            Branch 3. Its pricing page shows Sentricon, the tech mobile app and the customer payment portal on
            both plans, while its pest control page lists them as add-ons, so ask which your quote includes.
          </p>

          <h2 id="data">Leaving with your data</h2>
          <p>
            FieldRoutes’ Right to Your Data page describes a self-serve CSV export of names, addresses, emails,
            account balances and more at any time, free extraction of payment tokens within 10 business days of
            a request, and a promise not to cut off payment processing until you have moved to another provider.
            Its Terms add a .BAK export on exit and no obligation to keep data more than 60 days after
            termination. GorillaDesk’s cancel page says cancelling loses customers, jobs, invoices, payments and
            documents, and its Terms allow deletion any time after 30 days from termination without describing an
            export process. You can freeze a GorillaDesk account for a seasonal break and keep your data;
            whether a frozen account is billed is not documented.
          </p>

          <h2 id="which-to-choose">Which should you choose?</h2>
          <ul>
            <li><strong>Owner-operator or a few trucks who want to see the price first:</strong> GorillaDesk, from $49 a month per route with a 14-day trial.</li>
            <li><strong>No long commitment:</strong> GorillaDesk, with monthly plans and no contract.</li>
            <li><strong>Many technicians serving a modest customer list:</strong> get a FieldRoutes quote, since it prices by active customers rather than technicians, then compare it with GorillaDesk’s route total.</li>
            <li><strong>Sentricon or California WDO reporting:</strong> FieldRoutes lists both among its add-ons.</li>
            <li><strong>EPA numbers on each application:</strong> GorillaDesk’s Material Usage add-on documents them.</li>
            <li><strong>A documented self-serve data export:</strong> FieldRoutes.</li>
            <li><strong>If you sign with FieldRoutes:</strong> diary the 90-day non-renewal date and get the term, renewal cap, add-ons and usage limits in the Order Form.</li>
          </ul>
          <p>
            Looking wider? See <Link href="/compare/gorilladesk-alternatives" className={A}>GorillaDesk alternatives</Link>,{' '}
            <Link href="/compare/fieldroutes-alternatives" className={A}>FieldRoutes alternatives</Link> and our{' '}
            <Link href="/by-industry/pest-control" className={A}>pest control software</Link> guide, or for spray
            programs, <Link href="/by-industry/mosquito-control" className={A}>mosquito control software</Link>.
          </p>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title="Bottom line: GorillaDesk vs FieldRoutes">
            The deciding difference is commitment. GorillaDesk publishes per-route prices, charges nothing for
            office users and has no contract, so you can test it and leave. FieldRoutes is quote-only, priced by
            active customers, with a two-year default term, renewal increases of at least 5%, an early
            termination fee of all remaining payments and usage charges on top, but it documents a clearer data
            export. Our <Link href="/how-we-review" className={A}>review method</Link> explains why we show only
            prices vendors publish.
          </CalloutBox>
          <RelatedPages path={PATH} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href="/compare" className="text-orange-600 hover:text-orange-800">Compare all FSM software →</Link>
            <Link href="/pricing/gorilladesk" className="text-orange-600 hover:text-orange-800">GorillaDesk pricing →</Link>
            <Link href="/pricing/fieldroutes" className="text-orange-600 hover:text-orange-800">FieldRoutes pricing →</Link>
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
