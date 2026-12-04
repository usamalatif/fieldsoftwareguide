import Link from 'next/link'
import { buildMetadata } from '@/lib/seo'
import { Breadcrumb } from '@/components/Breadcrumb'
import { AuthorBio } from '@/components/AuthorBio'
import { BreadcrumbJsonLd } from '@/components/JsonLd'
import { reviews } from '@/content/reviews'

/**
 * /reviews: hub for the vendor reviews in content/reviews.ts. Reviews are written from vendor
 * documentation with dated sources; no star ratings and no hands-on testing claims.
 */

const TITLE = 'Field Service Software Reviews: Jobber, Housecall Pro, ServiceTitan'
const DESCRIPTION =
  'Field service software reviews built from each vendor’s own pricing page, help center and terms: what each plan includes, prices, contracts, pros and cons.'

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  slug: 'reviews',
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Reviews', href: '/reviews' },
]

const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export default function ReviewsHubPage() {
  const list = Object.values(reviews)
  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />

      <section className="hero-band">
        <div className="mx-auto max-w-[1100px] px-5 py-16 md:px-10 md:py-20">
          <Breadcrumb items={crumbs} />
          <h1 className="mt-4 max-w-[860px] text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white md:text-[46px]">
            Field service software reviews
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Each review is built from the vendor&rsquo;s own pricing page, help center and published terms,
            with the date we checked every source. No star ratings.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <div className="grid gap-4 md:grid-cols-3">
          {list.map((r) => (
            <article key={r.slug} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-[19px] font-extrabold text-slate-900 dark:text-white">
                <Link href={`/reviews/${r.slug}`} className="hover:text-orange-600">{r.name} review</Link>
              </h2>
              <p className="mt-2 flex-1 text-[14px] leading-[1.6] text-slate-600 dark:text-slate-300">
                {r.glance.find((g) => g.label === 'Best for')?.value}. Starting price:{' '}
                {r.glance.find((g) => g.label === 'Starting price')?.value}.
              </p>
              <Link href={`/reviews/${r.slug}`} className={`mt-4 text-sm ${A}`}>Read the {r.name} review →</Link>
            </article>
          ))}
        </div>

        <div className="prose-body mt-12">
          <h2 id="how-we-review">How these reviews are made</h2>
          <p>
            We read each vendor&rsquo;s pricing page, plan feature table, help center and terms, and record
            the date we checked them. We do not publish star ratings or claim hands-on testing, and we never
            estimate a price a vendor does not publish. Our <Link href="/how-we-review" className={A}>review method</Link>{' '}
            has the details.
          </p>
          <p>
            To put two tools side by side, use our <Link href="/compare" className={A}>comparisons</Link>; for prices
            across every vendor, see <Link href="/pricing" className={A}>field service software pricing</Link>.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-[820px]">
          <AuthorBio />
        </div>
      </div>
    </>
  )
}
