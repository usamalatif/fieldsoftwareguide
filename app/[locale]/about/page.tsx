import Link from 'next/link'
import { buildMetadata } from '@/lib/seo'
import { Breadcrumb } from '@/components/Breadcrumb'
import { AnswerBlock } from '@/components/AnswerBlock'
import { BreadcrumbJsonLd } from '@/components/JsonLd'

export const metadata = buildMetadata({
  title: 'About FieldSoftwareGuide',
  description:
    'Who runs FieldSoftwareGuide, why it exists, what it covers and how pages stay current. An independent guide to field service software. We are not a vendor.',
  slug: 'about',
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
]

const checklist = [
  'Every price comes from the vendor’s own current pricing page, with the date we checked it.',
  'Tools that only quote custom pricing are labelled “Custom”. We never invent a number.',
  'We compare software by industry, because HVAC needs differ from plumbing or telecom needs.',
  'Picks are based on documented features, published pricing and fit for the trade, not on who pays us.',
  'We are vendor-neutral: vendors cannot pay to change a tool’s ranking.',
]

/** Coverage as of the date in the heading; update when page families grow. */
const coverage = [
  { n: '48', label: 'industry guides', href: '/by-industry', d: 'One page per trade, from HVAC and plumbing to septic, solar and oil & gas.' },
  { n: '69', label: 'head-to-head comparisons', href: '/compare', d: 'Two tools side by side on plans, features and contract terms.' },
  { n: '21', label: 'alternatives pages', href: '/compare', d: 'Other options for teams leaving a specific tool.' },
  { n: '23', label: 'vendor pricing pages', href: '/pricing', d: 'Each vendor’s published plans, fees and limits, with check dates.' },
  { n: '90', label: 'guides', href: '/guides', d: 'Features compared across tools, such as quoting, scheduling, invoicing and QuickBooks.' },
]

/** Dated corrections from the site's change history. Keep the newest first. */
const corrections = [
  { date: 'December 11, 2026', text: 'Refrigerant tracking guide and refrigeration page updated: EPA’s final rule exempting road and intermodal container transport refrigeration units from the HFC leak repair rule was published in the Federal Register on December 9, 2026.' },
  { date: 'December 10, 2026', text: 'PestPac renamed its packages to Essential, Pro, Premium and Platinum. Every page that mentions PestPac was updated.' },
  { date: 'December 7, 2026', text: 'Fergus US prices updated to match its current pricing page, and two outdated claims corrected on our QuickBooks page.' },
  { date: 'December 3, 2026', text: 'API claims for GorillaDesk and Fergus corrected from their own documentation.' },
  { date: 'December 2, 2026', text: 'FieldPulse’s Xero integration corrected to Australia and New Zealand only, on every page that mentioned it.' },
]

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <section className="hero-band">
        <div className="mx-auto max-w-[1100px] px-5 py-16 md:px-10 md:py-20">
          <Breadcrumb items={crumbs} />
          <h1 className="mt-4 max-w-[760px] text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white md:text-[46px]">
            Field service software research you can actually trust
          </h1>
          <p className="mt-5 max-w-[640px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            FieldSoftwareGuide helps trades and field service businesses choose the right software.
            We are not a software vendor and we do not sell FSM tools.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[820px] px-5 py-14 md:px-6">
        <div className="mb-10">
          <AnswerBlock>
            <p>
              FieldSoftwareGuide is an independent resource that compares field service management
              (FSM) software by industry and business size. We are not a software vendor and we do
              not sell FSM tools, which is what lets us stay neutral. Our audience is owners and
              operators of field service businesses, such as HVAC, plumbing, electrical and
              refrigeration companies, who need to pick software without wading through generic
              top-10 lists. Every price comes from the vendor’s own current pricing page and records
              the date we checked it, and tools that only quote custom pricing are labelled as such
              rather than guessed. The site is run by{' '}
              <Link href="/author/usama-latif">Usama Latif</Link>, who builds software and AI
              products and researches these platforms through vendors’ own pricing, feature, and
              help pages. We do not use affiliate links, and vendors cannot pay to change a tool’s
              ranking. This is general information, not purchasing or legal advice.
            </p>
          </AnswerBlock>
        </div>

        <div className="prose-body">
          <h2>Why this site exists</h2>
          <p>
            Most “best field service software” lists rank a long list of tools without saying where
            the prices came from or when anyone last checked them. If you run a trades business,
            stale pricing costs you money, and a generic top 10 costs you weeks of demos with tools
            that were never built for your kind of work.
          </p>
          <p>
            FieldSoftwareGuide was built to fix two things. First, every price is checked against
            the vendor’s own pricing page and dated. If a vendor hides its pricing, the page says
            so instead of estimating a number. Second, tools are compared by trade, because the
            right software for a plumbing company with three trucks is not the right software for a
            national HVAC franchise.
          </p>

          <h2>Who runs FieldSoftwareGuide</h2>
          <p>
            The site is founded and run by <Link href="/author/usama-latif">Usama Latif</Link>, an
            AI consultant and content creator who helps founders and small teams automate their
            work. He also runs WeiBlocks, a development agency that builds AI and blockchain
            products, and builds his own software, including Reelyze, an AI tool that analyzes
            short-form videos.
          </p>
          <p>
            Most of his work is helping businesses put software and automation to work, and the
            trades are a clear example: manual scheduling and paperwork that good software can
            remove. Researching field service software keeps that work close to real operational
            problems. You can read his own account of{' '}
            <a href="https://usamalatif.com/writing/why-i-built-fieldsoftwareguide" target="_blank" rel="noopener">
              why he built FieldSoftwareGuide
            </a>
            .
          </p>
        </div>

        <h2 className="mt-12 text-[28px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white">
          How we research
        </h2>
        <p className="mt-2 text-[15px] text-slate-500 dark:text-slate-400">
          The pricing standard every page follows.
        </p>
        <ul className="mt-6 space-y-3">
          {checklist.map((c) => (
            <li
              key={c}
              className="flex gap-3.5 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-50 dark:bg-orange-500/15">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#EA580C" strokeWidth="2.4">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <span className="text-[15px] leading-[1.55] text-slate-700 dark:text-slate-300">{c}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[15px] leading-[1.7] text-slate-600 dark:text-slate-300">
          Features and limits come from vendor documentation, not hands-on testing, and we do not
          publish star ratings. The full method is on{' '}
          <Link href="/how-we-review" className="font-semibold text-orange-600 hover:underline dark:text-orange-400">
            how we review
          </Link>
          .
        </p>

        <h2 className="mt-12 text-[28px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white">
          What we cover (December 2026)
        </h2>
        <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {coverage.map((c) => (
            <li key={c.label} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <Link href={c.href} className="text-[17px] font-extrabold text-slate-900 hover:text-orange-600 dark:text-white dark:hover:text-orange-400">
                {c.n} {c.label}
              </Link>
              <p className="mt-1 text-[14.5px] leading-[1.55] text-slate-600 dark:text-slate-300">{c.d}</p>
            </li>
          ))}
        </ul>

        <div className="prose-body mt-12">
          <h2>How pages stay current</h2>
          <p>
            Software pricing changes often. Each page lists its sources with the date each one was
            checked, and we re-check vendor pricing pages across the site. In December 2026 we
            re-checked published prices on December 2 and again on December 7. When a vendor
            changes a plan or a feature, we update every page that mentions it, not just one.
          </p>
          <h3>Recent corrections</h3>
          <ul>
            {corrections.map((c) => (
              <li key={c.date + c.text}>
                <strong>{c.date}:</strong> {c.text}
              </li>
            ))}
          </ul>
          <p>
            Found something out of date? Tell us on the <Link href="/contact">contact page</Link> with
            the page and the vendor source, and we will check it against the vendor’s own page and
            correct it.
          </p>

          <h2>We are independent</h2>
          <p>
            We do not use affiliate links or sell placements, and no vendor pays us. Visit buttons
            go to vendor homepages. If we add affiliate links in the future, we will disclose them
            on this site, and they will never determine our assessments or rankings. The site may
            show ads served by Google AdSense; the ad network chooses the ads, and advertisers have
            no say in our content (see our <Link href="/disclaimer">disclaimer</Link>).
          </p>
          <p>
            This is general information, not legal or purchasing advice; for a specific decision,
            evaluate the software against your own requirements. Start by{' '}
            <Link href="/by-industry">choosing your industry</Link>, compare tools in the{' '}
            <Link href="/compare">best FSM software guide</Link>, or read{' '}
            <Link href="/how-we-review">how we review</Link>.
          </p>
        </div>
      </div>
    </>
  )
}
