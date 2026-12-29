import Link from 'next/link'
import { buildMetadata } from '@/lib/seo'
import { Breadcrumb } from '@/components/Breadcrumb'
import { AnswerBlock } from '@/components/AnswerBlock'
import { AuthorBio } from '@/components/AuthorBio'
import { BreadcrumbJsonLd } from '@/components/JsonLd'

export const metadata = buildMetadata({
  title: 'How We Review FSM Software: Our Methodology',
  description:
    'How FieldSoftwareGuide compares field service management software: where prices come from, what we check for each trade, and why no vendor can pay for a spot.',
  slug: 'how-we-review',
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'How we review', href: '/how-we-review' },
]

const criteria = [
  { t: 'Pricing (checked, not guessed)', d: 'We take the lowest plan each vendor publishes on its own pricing page and record the date checked. Custom-priced tools are labelled “Custom”, never a made-up number.' },
  { t: 'Fit for the industry', d: 'A tool is judged against what that trade actually needs, such as maintenance contracts for HVAC, inspections for oil & gas and asset tracking for rentals, not a generic feature checklist.' },
  { t: 'Core features', d: 'For every tool we check what the vendor documents for scheduling, dispatch, work orders, the mobile app, invoicing and payments, and integrations, especially QuickBooks.' },
  { t: 'Independence', d: 'We do not use affiliate links or paid placements, and no vendor pays us. Visit buttons go to vendor homepages. We are not a software vendor.' },
]

export default function HowWeReviewPage() {
  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <section className="hero-band">
        <div className="mx-auto max-w-[1100px] px-5 py-16 md:px-10 md:py-20">
          <Breadcrumb items={crumbs} />
          <h1 className="mt-4 max-w-[760px] text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white md:text-[46px]">
            How we review FSM software
          </h1>
          <p className="mt-5 max-w-[640px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            The standard behind every ranking on this site, so you know exactly why a tool sits
            where it does.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-5 py-14 md:px-6">
        <div className="mb-10">
          <AnswerBlock>
            <p>
              FieldSoftwareGuide ranks field service management software on four things: verified
              pricing, fit for your specific industry, core features (scheduling, dispatch, work
              orders, mobile app, invoicing, integrations), and independence. We do not publish
              star ratings or scores: third-party review scores change often, and we only publish
              figures we can source and date. Every price we publish comes from the vendor’s own
              current pricing page and is dated; tools that only quote custom pricing are labelled
              as such, never estimated. Features come from vendor documentation, not hands-on
              testing. We do not use affiliate links or paid placements, and we are not a software
              vendor, so we have no product to push.
            </p>
          </AnswerBlock>
        </div>

        <h2 className="text-[28px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white">
          What we check
        </h2>
        <ul className="mt-6 space-y-3">
          {criteria.map((c) => (
            <li key={c.t} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-[15.5px] font-extrabold text-slate-900 dark:text-white">{c.t}</div>
              <p className="mt-1 text-[14.5px] leading-[1.6] text-slate-600 dark:text-slate-300">{c.d}</p>
            </li>
          ))}
        </ul>

        <div className="prose-body mt-10">
          <h2>Where our information comes from</h2>
          <ul>
            <li>
              <strong>Vendor pricing pages</strong> for plan names, prices, user limits and billing
              terms. We use the vendor’s own page, never a third-party estimate.
            </li>
            <li>
              <strong>Vendor feature pages and help-center articles</strong> for what a tool does and
              on which plan, such as offline mode, QuickBooks sync, route optimization or recurring
              jobs.
            </li>
            <li>
              <strong>Published terms of service</strong> for contract length, auto-renewal and
              cancellation rules.
            </li>
            <li>
              <strong>Government and regulator pages</strong> for legal and regulatory points, such
              as EPA refrigerant rules, SBA guidance for new businesses and FTC rules on reviews. We
              name the agency behind every such claim.
            </li>
          </ul>
          <p>
            Every page lists its sources at the end, each with the date it was checked. We do not
            repeat one vendor’s claims about another vendor.
          </p>

          <h2>How an industry page is put together</h2>
          <ol>
            <li>
              <strong>Start with the trade.</strong> We list what that kind of business needs day to
              day: service agreements for HVAC, chemical records for pest control, route planning for
              pool service, permits and inspections for solar.
            </li>
            <li>
              <strong>Shortlist the tools that document it.</strong> A tool makes the shortlist when
              its own pages show it handles those needs, either as a general field service platform
              or as software built for that trade.
            </li>
            <li>
              <strong>Record the published prices.</strong> Each price is the lowest plan on the
              vendor’s pricing page, with the billing basis and the date checked.
            </li>
            <li>
              <strong>Write the fit, strengths and limits.</strong> Each point comes from the
              vendor’s documentation, including what a tool does not offer or only offers on a
              higher plan.
            </li>
            <li>
              <strong>Name a top pick and say why.</strong> The top pick is the tool whose documented
              features best match what the trade needs. It is not always the cheapest, and some top
              picks only quote prices, which the page says plainly. Other tools are listed with the
              kind of business each suits best.
            </li>
          </ol>

          <h2>What we do not do</h2>
          <ul>
            <li>We do not claim hands-on testing. We work from what vendors publish.</li>
            <li>We do not publish star ratings or scores.</li>
            <li>We do not estimate prices for tools that only quote. They are marked “Custom”.</li>
            <li>We do not use affiliate links, sell placements or take payment from vendors.</li>
          </ul>

          <h2>When prices change</h2>
          <p>
            Software pricing moves. We re-check vendor pricing pages across the site and update the
            “checked” date on each figure. In December 2026 we re-checked published prices on
            December 2 and again on December 7; the second check found new Fergus prices, which we
            updated the same day. When a vendor renames plans or changes a feature, we update every
            page that mentions it. Recent corrections are listed on our{' '}
            <Link href="/about">about page</Link>.
          </p>
          <p>
            If you spot something out of date, tell us via the <Link href="/contact">contact page</Link>,
            ideally with a link to the vendor’s own page, and we’ll verify and correct it.
          </p>
          <p>
            This is general information, not purchasing or legal advice. Prices and features change,
            so confirm the details with the vendor before you sign.
          </p>
        </div>

        <AuthorBio />
      </div>
    </>
  )
}
