import Link from 'next/link'
import { buildMetadata } from '@/lib/seo'
import { Breadcrumb } from '@/components/Breadcrumb'
import { BreadcrumbJsonLd } from '@/components/JsonLd'
import { site } from '@/lib/site'

export const metadata = buildMetadata({
  title: 'Usama Latif, Author and FSM Software Researcher',
  description:
    'Usama Latif founded FieldSoftwareGuide. He is an AI consultant who builds software products and researches field service software from vendor pricing and docs.',
  slug: 'author/usama-latif',
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Usama Latif', href: '/author/usama-latif' },
]

function PersonJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Person',
          '@id': `${site.url}/author/usama-latif#person`,
          name: 'Usama Latif',
          url: `${site.url}/author/usama-latif`,
          sameAs: ['https://www.usamalatif.com'],
          jobTitle: 'Software & AI product builder; FSM software researcher',
          worksFor: { '@type': 'Organization', name: site.name, url: site.url },
          description:
            'Usama Latif builds software and AI products and writes about business tools, researching field service management platforms from vendor pricing pages and public documentation.',
          knowsAbout: [
            'Field service management software',
            'Software pricing research',
            'Business automation',
            'Artificial intelligence',
          ],
        }),
      }}
    />
  )
}

export default function AuthorPage() {
  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <PersonJsonLd />
      <div className="mx-auto max-w-[820px] px-5 py-12 md:px-6">
        <Breadcrumb items={crumbs} />
        <div className="mt-6 flex items-center gap-5">
          <span
            aria-hidden
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[26px] font-extrabold text-orange-400"
          >
            UL
          </span>
          <div>
            <h1 className="text-[30px] font-extrabold leading-[1.1] tracking-[-0.025em] text-slate-900 md:text-[34px] dark:text-white">
              Usama Latif
            </h1>
            <p className="mt-1 text-[14px] font-semibold text-orange-600 dark:text-orange-400">
              Software &amp; AI product builder · FSM software researcher
            </p>
          </div>
        </div>

        <div className="prose-body mt-8">
          <p>
            Usama Latif builds software and AI products and writes about the business tools that
            trades and field service companies use every day. He founded and runs FieldSoftwareGuide
            to cut through generic “top 10” lists with industry-specific comparisons and pricing that
            is actually checked against each vendor’s own page.
          </p>
          <p>
            Because he builds software himself, he reads each vendor’s pricing pages, feature pages,
            and help documentation closely rather than rewriting marketing copy. Every price is dated, every
            custom-priced tool is labelled as such, and rankings are set on merit. See{' '}
            <Link href="/how-we-review">how we review</Link> for the full method.
          </p>

          <h2>Background</h2>
          <p>
            Usama is an AI consultant and content creator. He helps founders and small teams turn AI
            into working systems that create content, automate busywork and support sales. He runs
            WeiBlocks, a development agency that builds AI and blockchain products, and builds his
            own software, including Reelyze, an AI tool that analyzes short-form videos to show why
            they underperform.
          </p>
          <p>
            That work is why field service software caught his attention. Trades businesses run on
            manual scheduling and paperwork that good software can remove, and the published lists
            meant to help them often rank tools without dated prices or sources. He wrote about this
            in{' '}
            <a href="https://usamalatif.com/writing/why-i-built-fieldsoftwareguide" target="_blank" rel="noopener">
              “Why I built FieldSoftwareGuide”
            </a>
            .
          </p>

          <h2>How he researches a tool</h2>
          <ol>
            <li>
              <strong>Pricing page first.</strong> He records the lowest published plan, what it
              includes, whether it is billed annually or monthly, and the date checked. Tools that
              only quote get “Custom”, never an estimate.
            </li>
            <li>
              <strong>Feature and help pages next.</strong> Claims such as offline mode, QuickBooks
              sync or route optimization come from the vendor’s own feature pages and help-center
              articles, and each page lists those sources.
            </li>
            <li>
              <strong>Terms where they matter.</strong> Contract length, renewal and cancellation
              details come from the vendor’s published terms.
            </li>
            <li>
              <strong>Government sources for rules.</strong> Legal and regulatory points, such as
              EPA refrigerant rules or SBA guidance for new businesses, are attributed to the agency
              that publishes them.
            </li>
            <li>
              <strong>Re-checks and corrections.</strong> Prices are re-checked across the site, and
              when a vendor changes a plan, every page that mentions it is updated.
            </li>
          </ol>
          <p>
            He does not claim hands-on testing, does not publish star ratings, and takes no payment
            from vendors. FieldSoftwareGuide does not use affiliate links.
          </p>

          <h2>Research on this site</h2>
          <ul>
            <li><Link href="/by-industry">FSM software by industry</Link>: picks and published prices for each trade</li>
            <li><Link href="/compare">Software comparisons</Link>: head-to-head pages and alternatives</li>
            <li><Link href="/pricing">Field service software pricing</Link>: each vendor&rsquo;s plans, fees and contract terms</li>
            <li><Link href="/guides">Guides</Link>: features compared across tools, such as quoting, scheduling and invoicing</li>
            <li><Link href="/reviews">Reviews</Link>: in-depth pages on Jobber, Housecall Pro and ServiceTitan from their published plans and documentation</li>
          </ul>
          <p>
            Spotted an outdated price or feature? Send the page and the vendor source through the{' '}
            <Link href="/contact">contact page</Link> and he will check it against the vendor’s own
            page. See more of his work at{' '}
            <a href="https://www.usamalatif.com" target="_blank" rel="noopener">
              usamalatif.com
            </a>
            .
          </p>
        </div>
      </div>
    </>
  )
}
