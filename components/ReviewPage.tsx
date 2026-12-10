import Link from 'next/link'
import { Breadcrumb } from '@/components/Breadcrumb'
import { AnswerBlock } from '@/components/AnswerBlock'
import { FAQSection } from '@/components/FAQSection'
import { CalloutBox } from '@/components/CalloutBox'
import { AuthorBio } from '@/components/AuthorBio'
import { RelatedPages } from '@/components/RelatedPages'
import { BreadcrumbJsonLd, FAQJsonLd, ArticleJsonLd } from '@/components/JsonLd'
import type { VendorReview } from '@/content/reviews'

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

/**
 * Shared layout for /reviews/<vendor>. Reviews are written from the vendor's own pricing page,
 * help center and published terms, with dates; no star ratings and no hands-on testing claims,
 * per /how-we-review.
 */
export function ReviewPage({
  review: r,
  firstPublished,
  contentUpdated,
}: {
  review: VendorReview
  firstPublished?: string
  contentUpdated?: string
}) {
  const path = `/reviews/${r.slug}`
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Reviews', href: '/reviews' },
    { name: `${r.name} review`, href: path },
  ]
  return (
    <>
      <ArticleJsonLd
        headline={r.title}
        description={r.description}
        slug={`reviews/${r.slug}`}
        datePublished={firstPublished}
        dateModified={contentUpdated}
        authorName="Usama Latif"
      />
      <BreadcrumbJsonLd items={crumbs} />
      <FAQJsonLd items={r.faqs} />

      <section className="hero-band">
        <div className="mx-auto max-w-[1100px] px-5 py-16 md:px-10 md:py-20">
          <Breadcrumb items={crumbs} />
          <h1 className="mt-4 max-w-[860px] text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white md:text-[46px]">
            {r.name} review (2026): <span className="text-orange-400">{r.h1Tail}</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">{r.heroLine}</p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated={r.answerLabel}>
          <p>{r.verdict}</p>
        </AnswerBlock>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-[14px] leading-[1.6] text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <strong className="text-slate-900 dark:text-white">How this review was made.</strong> {r.method} We do not
          give star ratings. Our <Link href="/how-we-review" className={A}>review method</Link> explains how we check
          vendor claims.
        </div>

        <section className="mt-12" id="at-a-glance">
          <h2 className={H2}>{r.name} at a glance</h2>
          <p className={SUB}>From {r.name}&rsquo;s own pages; dates are in the sources at the end of this page.</p>
          <div className="overflow-x-auto rounded-[18px] border border-slate-200 dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[14px] leading-[1.55]">
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {r.glance.map((g) => (
                  <tr key={g.label} className="align-top">
                    <th scope="row" className="w-[34%] bg-slate-50 p-3.5 font-semibold text-slate-900 dark:bg-slate-900 dark:text-white">
                      {g.label}
                    </th>
                    <td className="p-3.5">{g.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-12" id="plans">
          <h2 className={H2}>{r.plansHeading}</h2>
          <p className={SUB}>{r.plansNote}</p>
          <div className="space-y-3.5">
            {r.plans.map((p) => (
              <article key={p.name} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="text-[17px] font-bold text-slate-900 dark:text-white">
                  {p.name} <span className="text-[14px] font-semibold text-slate-500 dark:text-slate-400">· {p.price}</span>
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.6] text-slate-700 dark:text-slate-300">{p.includes}</p>
              </article>
            ))}
          </div>
          <p className="mt-4 text-[14.5px] leading-[1.6] text-slate-600 dark:text-slate-300">
            Full prices, billing options and worked examples are on our{' '}
            <Link href={`/pricing/${r.slug}`} className={A}>{r.name} pricing</Link> page.
          </p>
        </section>

        <div className="prose-body mt-12">
          {r.sections.map((s) => (
            <div key={s.id}>
              <h2 id={s.id}>{s.heading}</h2>
              {s.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          ))}
        </div>

        <section className="mt-12 grid gap-4 md:grid-cols-2" id="pros-cons">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900 dark:bg-emerald-950/30">
            <h2 className="text-[20px] font-extrabold text-slate-900 dark:text-white">Pros</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-[14.5px] leading-[1.6] text-slate-700 dark:text-slate-300">
              {r.pros.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-5 dark:border-rose-900 dark:bg-rose-950/30">
            <h2 className="text-[20px] font-extrabold text-slate-900 dark:text-white">Cons</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-[14.5px] leading-[1.6] text-slate-700 dark:text-slate-300">
              {r.cons.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
        </section>

        <div className="prose-body mt-12">
          <h2 id="who-it-fits">Who {r.name} fits, and who should look elsewhere</h2>
          <ul>
            {r.fits.map((f) => <li key={f}>{f}</li>)}
          </ul>
          <ul>
            {r.elsewhere.map((e) => (
              <li key={e.text}>
                {e.text}{' '}
                <Link href={e.href} className={A}>{e.label}</Link>.
              </li>
            ))}
          </ul>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={r.faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title={`Bottom line on ${r.name}`}>
            {r.bottomLine}
          </CalloutBox>
          <RelatedPages path={path} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            <Link href={`/pricing/${r.slug}`} className="text-orange-600 hover:text-orange-800">{r.name} pricing →</Link>
            <Link href={`/compare/${r.slug}-alternatives`} className="text-orange-600 hover:text-orange-800">{r.name} alternatives →</Link>
            <Link href="/reviews" className="text-orange-600 hover:text-orange-800">All reviews →</Link>
          </div>
          <div className="mt-10 border-t border-slate-200 pt-6 dark:border-slate-800">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Sources</p>
            <ul className="mt-2 space-y-1 text-xs text-slate-500 dark:text-slate-400">
              {r.sources.map((s) => (
                <li key={s.url + s.name}>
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
