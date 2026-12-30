import { notFound } from 'next/navigation'
import Link from 'next/link'
import { buildMetadata } from '@/lib/seo'
import { getIndustryData, getAllIndustrySlugs, getPublishedIndustries, isPricePublishable, type Industry } from '@/lib/industries'
import { getProvider } from '@/lib/providers'
import { rentalPlatforms, rentalPlatformsChecked, type RentalPlatformRow } from '@/content/industries/equipment-rental'
import { oilfieldTools, oilfieldToolsChecked, type OilfieldToolRow } from '@/content/industries/oil-gas'
import { hvacTeamCosts, type TeamCostRow } from '@/content/industries/hvac'
import { plumbingTeamCosts } from '@/content/industries/plumbing'
import { treeSeatCosts, treeSeatCostsChecked, type TreeSeatCostRow } from '@/content/industries/tree-care'
import { Breadcrumb } from '@/components/Breadcrumb'
import { IndustryHero } from '@/components/IndustryHero'
import { AnswerBlock } from '@/components/AnswerBlock'
import { IndustryDataCard } from '@/components/IndustryDataCard'
import { ComparisonTable } from '@/components/ComparisonTable'
import { FAQSection } from '@/components/FAQSection'
import { CalloutBox } from '@/components/CalloutBox'
import { AdUnit } from '@/components/AdUnit'
import { AuthorBio } from '@/components/AuthorBio'
import { RelatedPages } from '@/components/RelatedPages'
import { relatedForIndustry } from '@/lib/related'
import { ArticleJsonLd, FAQJsonLd, BreadcrumbJsonLd } from '@/components/JsonLd'
import { localizePath, isLocale, defaultLocale, locales, type Locale } from '@/lib/i18n/config'
import { getDictionary, type Dictionary } from '@/lib/i18n/dictionaries'

type Params = { locale: string; industry: string }

export function generateStaticParams() {
  const slugs = getAllIndustrySlugs()
  return locales.flatMap((locale) => slugs.map((industry) => ({ locale, industry })))
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { locale, industry } = await params
  const ind = getIndustryData(industry)
  if (!ind) return {}
  const loc = (isLocale(locale) ? locale : defaultLocale) as Locale
  return buildMetadata({
    title: ind.metaTitle ?? `Best Field Service Management Software for ${ind.name} (2026)`,
    description:
      ind.metaDescription ??
      `The best FSM software for ${ind.name} companies in 2026: real pricing, key features, and top tools compared for ${ind.name} businesses of every size.`,
    slug: `by-industry/${ind.slug}`,
    locale: loc,
    type: 'article',
    modifiedTime: ind.lastUpdated,
    noindex: !ind.dataVerified,
    // Keyword title + template suffix exceeds Bing's 70-char limit; emit as-is.
    brandSuffix: false,
  })
}

const Prose = ({ children }: { children: React.ReactNode }) => (
  <div className="mx-auto max-w-[820px]">{children}</div>
)

export default async function IndustryPage({ params }: { params: Promise<Params> }) {
  const { locale, industry } = await params
  const ind = getIndustryData(industry)
  if (!ind) notFound()
  const loc = (isLocale(locale) ? locale : defaultLocale) as Locale
  const dict = getDictionary(loc)
  const t = dict.industry
  const L = (p: string) => localizePath(loc, p)

  const crumbs = [
    { name: 'Home', href: L('/') },
    { name: 'By Industry', href: L('/by-industry') },
    { name: ind.name, href: L(`/by-industry/${ind.slug}`) },
  ]

  return (
    <>
      <ArticleJsonLd
        headline={ind.metaTitle ?? `Best Field Service Management Software for ${ind.name} (2026)`}
        description={`Real pricing, key features, and the top FSM software for ${ind.name} companies.`}
        slug={`by-industry/${ind.slug}`}
        datePublished={ind.slug === 'equipment-rental' ? undefined : (ind.datePublished ?? ind.lastUpdated)}
        dateModified={ind.lastUpdated}
        authorName="Usama Latif"
      />
      <FAQJsonLd items={ind.faqs.map((f) => ({ question: f.question, answer: f.answer }))} />
      <BreadcrumbJsonLd items={crumbs} />

      <div className="border-b border-slate-100 bg-slate-50 px-5 py-3.5 md:px-10 dark:border-slate-800 dark:bg-white/5">
        <div className="mx-auto max-w-[1100px]">
          <Breadcrumb items={crumbs} />
        </div>
      </div>

      <IndustryHero industry={ind} dict={dict} />

      <div className="mx-auto max-w-[1100px] px-5 py-12 md:px-10">
        <Prose>
          {!ind.dataVerified && (
            <div className="mb-6">
              <CalloutBox tone="warn" title="Draft — data not yet verified">
                This page uses seed data and is set to <code>noindex</code> until each figure is
                researched and checked against the vendor’s current pricing page.
              </CalloutBox>
            </div>
          )}
          <AnswerBlock lastUpdated={fmtUpdated(ind.lastUpdated)}>
            <p>{ind.answer}</p>
          </AnswerBlock>
        </Prose>

        <AdUnit slot="0000000001" format="leaderboard" note="reserved (no layout shift)" />

        <div className="mx-auto mt-12 max-w-[900px]">
          <IndustryDataCard industry={ind} />
        </div>

        {ind.slug === 'equipment-rental' && (
          <section className="mx-auto mt-12 max-w-[980px]" aria-labelledby="rental-vs-fsm-heading">
            <h2 id="rental-vs-fsm-heading" className="text-[28px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white">
              Equipment rental software vs field service management software
            </h2>
            <p className="mt-3 max-w-[820px] text-[15px] leading-[1.75] text-slate-600 dark:text-slate-300">
              Choose the system around the work you need to manage. Rental management software runs
              the rental itself: what is available, who has booked it, the rental contract, and the
              rental invoice. Field service management (FSM) software runs service work: sending
              technicians to jobs, recording repairs and inspections, and invoicing for that work. A
              rental company might need both, but only after checking integrations.
            </p>
            <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th scope="col" className="p-4">Business need</th>
                    <th scope="col" className="p-4">Where to start</th>
                    <th scope="col" className="p-4">What to verify</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  <tr>
                    <th scope="row" className="p-4 font-semibold">Equipment reservations and rental contracts</th>
                    <td className="p-4">Dedicated rental platform</td>
                    <td className="p-4">Availability, checkout, returns and rental billing</td>
                  </tr>
                  <tr>
                    <th scope="row" className="p-4 font-semibold">Shop maintenance and repair work orders</th>
                    <td className="p-4">Rental platform first (many include work orders)</td>
                    <td className="p-4">Which plan includes work orders, maintenance schedules and mobile use</td>
                  </tr>
                  <tr>
                    <th scope="row" className="p-4 font-semibold">Technician visits at customer sites</th>
                    <td className="p-4">Rental platform’s field-service tools first; add an FSM tool if they fall short</td>
                    <td className="p-4">Dispatch, routing, on-site invoicing and payments, asset history and inspection forms</td>
                  </tr>
                  <tr>
                    <th scope="row" className="p-4 font-semibold">Bookings plus service operations</th>
                    <td className="p-4">Rental platform plus FSM if needed</td>
                    <td className="p-4">Integration, duplicated records and total subscription cost</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-[13.5px] leading-[1.7] text-slate-500 dark:text-slate-400">
              Point of Rental, Booqable and Quipli offer rental workflows. The FSM table below is
              a comparison of service-side candidates, not a ranking of full rental systems.{' '}
              <Link href={L('/compare')} className="font-semibold text-orange-600 hover:underline">
                Compare field service tools
              </Link>.
            </p>
          </section>
        )}

        {ind.slug === 'equipment-rental' && <RentalPlatformTable />}

        <section className="mx-auto mt-14 max-w-[980px]">
          <h2 className="text-[28px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white">
            {ind.slug === 'equipment-rental'
              ? 'Field Service Software Options for Equipment Rental'
              : ind.slug === 'oil-gas'
                ? 'Field Service Software Options for Oil & Gas'
                : t.bestSoftware(ind.name)}
          </h2>
          <p className="mb-1 mt-2 max-w-[720px] text-[15px] text-slate-500 dark:text-slate-400">
            {t.bestSoftwareSub}
          </p>
          <ComparisonTable refs={ind.providers} industryName={ind.name} pricesChecked={fmtChecked(ind.priceRange.source?.checked)} />
        </section>

        <ProviderFit industry={ind} />

        <BySize industry={ind} />

        <section className="mx-auto mt-14 max-w-[820px]">
          <h2 className="text-[28px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white">
            {t.featuresTitle(ind.name)}
          </h2>
          <p className="mb-5 mt-1.5 max-w-[700px] text-[15px] text-slate-500 dark:text-slate-400">
            {t.featuresSub(ind.name)}
          </p>
          <p className="mb-6 text-[15px] leading-[1.7] text-slate-600 dark:text-slate-300">{ind.intro}</p>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {ind.keyFeatures.map((f) => (
              <div key={f} className="flex gap-3.5 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px] bg-orange-50 dark:bg-orange-500/15">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#EA580C" strokeWidth="2">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <p className="text-[14.5px] leading-[1.5] text-slate-700 dark:text-slate-300">{f}</p>
              </div>
            ))}
          </div>
        </section>

        {ind.extraSections?.map((sec) => (
          <section key={sec.id} id={sec.id} className="mx-auto mt-14 max-w-[820px]">
            <h2 className="text-[28px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white">
              {sec.heading}
            </h2>
            {sec.paragraphs.map((para, i) => (
              <p key={i} className="mt-3 text-[15px] leading-[1.75] text-slate-600 dark:text-slate-300">
                <LinkedText text={para} L={L} />
              </p>
            ))}
            {sec.id === 'oilfield-specific-software' && <OilfieldToolsTable />}
            {sec.id === 'hvac-small-business' && (
              <TeamCostTable rows={hvacTeamCosts} title="Small HVAC software cost by team size" />
            )}
            {sec.id === 'plumbing-team-cost' && (
              <TeamCostTable rows={plumbingTeamCosts} title="Plumbing software cost by team size" />
            )}
            {sec.id === 'tree-crew-cost' && <TreeSeatCostTable />}
          </section>
        ))}

        <AdUnit slot="0000000002" format="rectangle" note="in-content" />

        <section className="mx-auto mt-14 max-w-[820px]">
          <h2 className="text-[28px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white">
            {t.pricingTitle(ind.name)}
          </h2>
          <p className="mb-5 mt-1.5 max-w-[700px] text-[15px] text-slate-500 dark:text-slate-400">
            {t.pricingSub(ind.name)}
          </p>
          <PricingList industry={ind} L={L} />
        </section>

        {ind.mistakes?.length ? (
          <section className="mx-auto mt-14 max-w-[820px]" aria-labelledby="mistakes-heading">
            <h2 id="mistakes-heading" className="text-[28px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white">
              Common mistakes when choosing {ind.name} software
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-[1.7] text-slate-600 dark:text-slate-300">
              {ind.mistakes.map((m) => <li key={m}>{m}</li>)}
            </ul>
          </section>
        ) : null}

        <section className="mx-auto mt-14 max-w-[820px]">
          <h2 className="text-[28px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white">
            {t.faqTitle}
          </h2>
          <p className="mb-5 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400">{t.faqSub(ind.name)}</p>
          <FAQSection items={ind.faqs} />
        </section>

        <Prose>
          <CalloutBox tone="verdict" title={t.bottomLine(ind.name)}>
            {ind.slug === 'equipment-rental' ? (
              <>
                For equipment reservations, availability, and rental contracts, evaluate a dedicated
                rental platform first. Compare FSM tools only for the field-service side, such as
                technician dispatch, equipment maintenance, and inspections. FieldPulse is a possible
                service-side fit, not a substitute for rental booking and contract management.
                Verify vendor capabilities, integrations, and current prices before purchasing.
              </>
            ) : ind.slug === 'oil-gas' ? (
              <>
                None of the six platforms we review markets an oil &amp; gas vertical, so choose on
                documented capabilities and test them in a demo. For crews at no-signal sites, start
                with FieldPulse, which switches to offline mode automatically and documents custom
                forms with signatures and asset management with barcode scanning, and compare Workiz,
                which documents offline job updates. Larger service operations can add ServiceTitan;
                its mobile app handles most job actions offline, but directions, service location
                history, and Dynamic Pricing need a connection (Static Pricing works offline). Small
                contractors who mostly work in coverage can start with Jobber (from $29/month) or
                Housecall Pro (from $59/month), billed annually, but Housecall Pro documents offline
                viewing only. FieldPulse, Workiz, and ServiceTitan are custom-quoted, so ask each
                vendor to price the same crews and modules. No reviewed platform documents oil &amp;
                gas regulatory compliance features; confirm record-keeping needs with your safety team.
              </>
            ) : (
              <>
                For most {ind.name} companies, start with {getProvider(ind.providers[0]?.slug ?? '')?.name ?? 'a top pick'} and
                trial one alternative before committing. Match the tool to your team size and whether you
                need commercial features — the “best” FSM software for {ind.name} depends on how many
                technicians you run and your budget.
              </>
            )}
          </CalloutBox>
          <RelatedPages groups={relatedForIndustry(ind, getPublishedIndustries())} />
          <AuthorBio />
          <SourcesBlock current={ind} title={t.sources} />
          <RelatedLinks t={t} L={L} />
        </Prose>

        <AdUnit slot="0000000003" format="leaderboard" note="footer" />
      </div>
    </>
  )
}

/** Equipment rental only: maintenance features of five rental platforms, from vendor pages. */
function RentalPlatformTable() {
  const cols: { key: keyof Omit<RentalPlatformRow, 'name'>; label: string }[] = [
    { key: 'workOrders', label: 'Maintenance work orders' },
    { key: 'scheduling', label: 'Maintenance scheduling' },
    { key: 'mobile', label: 'Mobile and offline' },
    { key: 'customerEquipment', label: 'Customer-owned equipment' },
    { key: 'price', label: 'Published price' },
  ]
  return (
    <section className="mx-auto mt-14 max-w-[980px]" aria-labelledby="rental-platforms-heading">
      <h2 id="rental-platforms-heading" className="text-[28px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white">
        Maintenance features in five rental platforms
      </h2>
      <p className="mt-2 max-w-[820px] text-[15px] leading-[1.7] text-slate-600 dark:text-slate-300">
        All five handle rentals. This table compares only how they handle service and maintenance,
        using each vendor’s own feature and pricing pages. It is a feature summary, not a test or a
        ranking. “Not stated” means the cited vendor page does not say; it does not mean the feature
        is missing.
      </p>

      {/* Desktop table */}
      <div className="mt-5 hidden overflow-x-auto rounded-xl border border-slate-200 lg:block dark:border-slate-800">
        <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
          <thead className="bg-slate-900 text-white">
            <tr>
              <th scope="col" className="p-3.5">Platform</th>
              {cols.map((c) => <th key={c.key} scope="col" className="p-3.5">{c.label}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
            {rentalPlatforms.map((r) => (
              <tr key={r.name} className="align-top">
                <th scope="row" className="p-3.5 font-semibold text-slate-900 dark:text-white">{r.name}</th>
                {cols.map((c) => <td key={c.key} className="p-3.5">{r[c.key]}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="mt-5 space-y-3.5 lg:hidden">
        {rentalPlatforms.map((r) => (
          <article key={r.name} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-[17px] font-bold text-slate-900 dark:text-white">{r.name}</h3>
            <dl className="mt-2 space-y-2 text-[14px] leading-[1.55]">
              {cols.map((c) => (
                <div key={c.key}>
                  <dt className="text-[12px] font-bold uppercase tracking-[0.06em] text-slate-400">{c.label}</dt>
                  <dd className="text-slate-700 dark:text-slate-300">{r[c.key]}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>

      <p className="mt-3 text-[13.5px] leading-[1.7] text-slate-500 dark:text-slate-400">
        Checked {rentalPlatformsChecked} against the vendor pages listed in the sources. Features
        vary by plan and prices change, so confirm what your tier includes before you buy.
      </p>
    </section>
  )
}

/** Oil & gas only: oilfield-specific tools as described on their own pages. */
function OilfieldToolsTable() {
  const cols: { key: keyof Omit<OilfieldToolRow, 'name'>; label: string }[] = [
    { key: 'builtFor', label: 'Built for' },
    { key: 'tickets', label: 'Field tickets and approvals' },
    { key: 'dispatch', label: 'Dispatch and work orders' },
    { key: 'capture', label: 'Field data capture' },
    { key: 'integrations', label: 'Integrations named' },
    { key: 'price', label: 'Published price' },
  ]
  return (
    <div className="mt-6">
      <h3 className="text-[19px] font-bold text-slate-900 dark:text-white">
        Oilfield ticketing tools: documented capabilities
      </h3>
      <p className="mt-1.5 text-[14.5px] leading-[1.7] text-slate-600 dark:text-slate-300">
        Summarised from each vendor’s own pages. These tools were not tested or ranked, and
        “not stated” means the cited page does not say, not that the feature is missing.
      </p>

      {/* Desktop table */}
      <div className="mt-4 hidden overflow-x-auto rounded-xl border border-slate-200 lg:block dark:border-slate-800">
        <table className="w-full border-collapse text-left text-[13px] leading-[1.5]">
          <thead className="bg-slate-900 text-white">
            <tr>
              <th scope="col" className="p-3">Tool</th>
              {cols.map((c) => <th key={c.key} scope="col" className="p-3">{c.label}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
            {oilfieldTools.map((r) => (
              <tr key={r.name} className="align-top">
                <th scope="row" className="p-3 font-semibold text-slate-900 dark:text-white">{r.name}</th>
                {cols.map((c) => <td key={c.key} className="p-3">{r[c.key]}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="mt-4 space-y-3.5 lg:hidden">
        {oilfieldTools.map((r) => (
          <article key={r.name} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h4 className="text-[17px] font-bold text-slate-900 dark:text-white">{r.name}</h4>
            <dl className="mt-2 space-y-2 text-[14px] leading-[1.55]">
              {cols.map((c) => (
                <div key={c.key}>
                  <dt className="text-[12px] font-bold uppercase tracking-[0.06em] text-slate-400">{c.label}</dt>
                  <dd className="text-slate-700 dark:text-slate-300">{r[c.key]}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>

      <p className="mt-3 text-[13.5px] leading-[1.7] text-slate-500 dark:text-slate-400">
        Checked {oilfieldToolsChecked} against the vendor pages listed in the sources. Features vary
        by subscription, so confirm what your plan includes and which systems your operator
        customers require.
      </p>
    </div>
  )
}

function TeamCostTable({ rows, title }: { rows: TeamCostRow[]; title: string }) {
  const cols: { key: keyof Omit<TeamCostRow, 'team'>; label: string }[] = [
    { key: 'jobber', label: 'Jobber' },
    { key: 'housecallPro', label: 'Housecall Pro' },
    { key: 'note', label: 'What changes' },
  ]
  return (
    <div className="mt-6">
      <h3 className="text-[19px] font-bold text-slate-900 dark:text-white">
        {title}
      </h3>

      {/* Desktop table */}
      <div className="mt-4 hidden overflow-x-auto rounded-xl border border-slate-200 lg:block dark:border-slate-800">
        <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
          <thead className="bg-slate-900 text-white">
            <tr>
              <th scope="col" className="p-3">Team size</th>
              {cols.map((c) => <th key={c.key} scope="col" className="p-3">{c.label}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
            {rows.map((r) => (
              <tr key={r.team} className="align-top">
                <th scope="row" className="p-3 font-semibold text-slate-900 dark:text-white">{r.team}</th>
                {cols.map((c) => <td key={c.key} className="p-3">{r[c.key]}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="mt-4 space-y-3.5 lg:hidden">
        {rows.map((r) => (
          <article key={r.team} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h4 className="text-[17px] font-bold text-slate-900 dark:text-white">{r.team}</h4>
            <dl className="mt-2 space-y-2 text-[14px] leading-[1.55]">
              {cols.map((c) => (
                <div key={c.key}>
                  <dt className="text-[12px] font-bold uppercase tracking-[0.06em] text-slate-400">{c.label}</dt>
                  <dd className="text-slate-700 dark:text-slate-300">{r[c.key]}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>

      <p className="mt-3 text-[13.5px] leading-[1.7] text-slate-500 dark:text-slate-400">
        USD per month, billed annually, from each vendor’s main pricing page (sources below). Prices
        exclude tax and add-ons. Confirm the total for your exact user count before you sign.
      </p>
    </div>
  )
}

function TreeSeatCostTable() {
  const cols: { key: keyof Omit<TreeSeatCostRow, 'tool'>; label: string }[] = [
    { key: 'plans', label: 'Plans' },
    { key: 'office', label: 'Office users' },
    { key: 'crew', label: 'Crew' },
    { key: 'billing', label: 'Billing' },
  ]
  return (
    <div className="mt-6">
      <h3 className="text-[19px] font-bold text-slate-900 dark:text-white">
        How tree care software charges for office users and crews
      </h3>

      {/* Desktop table */}
      <div className="mt-4 hidden overflow-x-auto rounded-xl border border-slate-200 lg:block dark:border-slate-800">
        <table className="w-full border-collapse text-left text-[13.5px] leading-[1.5]">
          <thead className="bg-slate-900 text-white">
            <tr>
              <th scope="col" className="p-3">Tool</th>
              {cols.map((c) => <th key={c.key} scope="col" className="p-3">{c.label}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
            {treeSeatCosts.map((r) => (
              <tr key={r.tool} className="align-top">
                <th scope="row" className="p-3 font-semibold text-slate-900 dark:text-white">{r.tool}</th>
                {cols.map((c) => <td key={c.key} className="p-3">{r[c.key]}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="mt-4 space-y-3.5 lg:hidden">
        {treeSeatCosts.map((r) => (
          <article key={r.tool} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h4 className="text-[17px] font-bold text-slate-900 dark:text-white">{r.tool}</h4>
            <dl className="mt-2 space-y-2 text-[14px] leading-[1.55]">
              {cols.map((c) => (
                <div key={c.key}>
                  <dt className="text-[12px] font-bold uppercase tracking-[0.06em] text-slate-400">{c.label}</dt>
                  <dd className="text-slate-700 dark:text-slate-300">{r[c.key]}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>

      <p className="mt-3 text-[13.5px] leading-[1.7] text-slate-500 dark:text-slate-400">
        USD per month from each vendor’s pricing page, checked {treeSeatCostsChecked} (sources below).
        Prices exclude tax, card fees and add-ons. Confirm the total for your exact office and crew
        count before you sign.
      </p>
    </div>
  )
}

function ProviderFit({ industry: ind }: { industry: Industry }) {
  const rows = ind.providers
    .map((r) => ({ ref: r, p: getProvider(r.slug) }))
    .filter((x) => x.p && x.ref.fit)
  if (!rows.length) return null
  const isRental = ind.slug === 'equipment-rental'

  return (
    <section className="mx-auto mt-14 max-w-[980px]" aria-labelledby="provider-fit-heading">
      <h2 id="provider-fit-heading" className="text-[28px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white">
        How each shortlisted tool fits {ind.name === ind.name.toUpperCase() ? ind.name : ind.name.toLowerCase()} work
      </h2>
      {isRental && (
        <p className="mt-2 max-w-[760px] text-[15px] leading-[1.7] text-slate-500 dark:text-slate-400">
          None of these tools was verified to handle rental reservations, availability, or rental
          contracts, so pair any of them with a dedicated rental platform for that side.
        </p>
      )}
      <div className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-2">
        {rows.map(({ ref, p }) => (
          <article key={ref.slug} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-[17px] font-bold text-slate-900 dark:text-white">{p!.name}</h3>
            <p className="mt-1 text-[13.5px] font-semibold text-orange-600 dark:text-orange-400">Best fit: {ref.fit!.bestFor}</p>
            <p className="mt-3 text-[12px] font-bold uppercase tracking-[0.06em] text-slate-400">{isRental ? 'Useful for rental fleets' : 'Strengths'}</p>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[14px] leading-[1.55] text-slate-700 dark:text-slate-300">
              {ref.fit!.strengths.map((x) => <li key={x}>{x}</li>)}
            </ul>
            <p className="mt-3 text-[12px] font-bold uppercase tracking-[0.06em] text-slate-400">Limitations</p>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[14px] leading-[1.55] text-slate-700 dark:text-slate-300">
              {ref.fit!.limitations.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

function BySize({ industry: ind }: { industry: Industry }) {
  if (!ind.bySize?.length) return null
  return (
    <section className="mx-auto mt-14 max-w-[980px]" aria-labelledby="by-size-heading">
      <h2 id="by-size-heading" className="text-[28px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white">
        Which {ind.name} software should you choose?
      </h2>
      <p className="mt-2 max-w-[760px] text-[15px] leading-[1.7] text-slate-500 dark:text-slate-400">
        Start from your team size.
      </p>
      <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead className="bg-slate-900 text-white">
            <tr>
              <th scope="col" className="p-4">Business size</th>
              <th scope="col" className="p-4">Start with</th>
              <th scope="col" className="p-4">Why</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
            {ind.bySize.map((r) => (
              <tr key={r.size}>
                <th scope="row" className="p-4 font-semibold text-slate-900 dark:text-white">{r.size}</th>
                <td className="p-4">{r.pick}</td>
                <td className="p-4">{r.why}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

/** Renders plain text with [label](/path) internal links (locale-aware). */
function LinkedText({ text, L }: { text: string; L: (p: string) => string }) {
  const parts = text.split(/(\[[^\]]+\]\(\/[^)]*\))/g)
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\((\/[^)]*)\)$/)
        return m ? (
          <Link key={i} href={L(m[2])} className="font-semibold text-orange-600 hover:underline dark:text-orange-400">
            {m[1]}
          </Link>
        ) : (
          part
        )
      })}
    </>
  )
}

function PricingList({ industry: ind, L }: { industry: Industry; L: (p: string) => string }) {
  const rows = ind.providers
    .map((r) => ({ ref: r, p: getProvider(r.slug) }))
    .filter((x): x is { ref: (typeof ind.providers)[number]; p: NonNullable<ReturnType<typeof getProvider>> } => !!x.p)

  return (
    <div className="overflow-hidden rounded-[18px] border border-slate-200 dark:border-slate-800">
      <dl className="divide-y divide-slate-100 dark:divide-slate-800">
        {rows.map(({ ref, p }) => (
          <div key={p.slug} className="flex items-baseline justify-between gap-4 px-6 py-4">
            <dt className="text-[15px] font-semibold text-slate-900 dark:text-white">{p.name}</dt>
            <dd className="tnum text-right text-[15px] font-bold text-slate-700 dark:text-slate-200">
              {ref.monthlyFromUsd != null ? (
                <>
                  from ${ref.monthlyFromUsd}
                  <span className="text-[13px] font-medium text-slate-400">/mo</span>
                </>
              ) : (
                <span className="text-slate-500 dark:text-slate-400">Custom / contact sales</span>
              )}
            </dd>
          </div>
        ))}
      </dl>
      <p className="border-t border-slate-100 px-6 py-3 text-[12.5px] text-slate-400 dark:border-slate-800">
        {ind.slug === 'equipment-rental' ? '' : `Billed annually, checked ${fmtChecked(ind.priceRange.source?.checked)}. `}
        {(isPricePublishable(ind.priceRange) || ind.slug === 'equipment-rental') && ind.priceRange.note
          ? <LinkedText text={ind.priceRange.note} L={L} />
          : null}
      </p>
    </div>
  )
}

function SourcesBlock({ current, title }: { current: Industry; title: string }) {
  if (!current.sources?.length) return null
  return (
    <div className="mt-10 border-t border-slate-200 pt-6 dark:border-slate-800">
      <p className="text-sm font-semibold text-slate-900 dark:text-white">{title}</p>
      <ul className="mt-2 space-y-1 text-xs text-slate-500 dark:text-slate-400">
        {current.sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="nofollow noopener" className="hover:text-orange-600">
              {s.name}
            </a>{' '}
            <span className="text-slate-400">· checked {s.checked}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function RelatedLinks({ t, L }: { t: Dictionary['industry']; L: (p: string) => string }) {
  return (
    <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
      <Link href={L('/compare')} className="text-orange-600 hover:text-orange-800">{t.keepExploring.compare}</Link>
      <Link href={L('/free')} className="text-orange-600 hover:text-orange-800">{t.keepExploring.free}</Link>
      <Link href={L('/by-industry')} className="text-orange-600 hover:text-orange-800">{t.keepExploring.all}</Link>
    </div>
  )
}

/** "Oct 2026" from an ISO check date; pages without a dated price source keep the July 2026 research date. */
function fmtChecked(iso?: string): string {
  const d = new Date(iso ?? '2026-07-08')
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' })
}

function fmtUpdated(iso: string): string {
  const d = new Date(iso)
  return isNaN(d.getTime()) ? iso : d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
}
