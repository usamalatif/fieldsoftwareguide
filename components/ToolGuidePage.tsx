import Link from 'next/link'
import { Breadcrumb } from '@/components/Breadcrumb'
import { AnswerBlock } from '@/components/AnswerBlock'
import { FAQSection } from '@/components/FAQSection'
import { CalloutBox } from '@/components/CalloutBox'
import { AuthorBio } from '@/components/AuthorBio'
import { RelatedPages } from '@/components/RelatedPages'
import { BreadcrumbJsonLd, FAQJsonLd, ArticleJsonLd } from '@/components/JsonLd'

/**
 * Shared layout for comparison guides built from vendor documentation: hero, direct answer, a
 * comparison table (cards on mobile), prose sections, "next steps" links, FAQ, bottom line and
 * dated sources. Content stays in each page file; nothing here makes claims.
 */

export type GuideLink = { href: string; label: string; text: string }
export type GuideSection = {
  id: string
  heading: string
  paragraphs?: string[]
  bullets?: string[]
  /** Optional closing sentence with one internal link, rendered after the bullets. */
  more?: { text: string; href: string; label: string }
}
export type GuideData = {
  path: string
  title: string
  description: string
  crumbs: { name: string; href: string }[]
  h1Lead: string
  h1Tail: string
  heroLine: string
  answer: string
  tableHeading: string
  tableNote: string
  columns: { key: string; label: string }[]
  rows: Record<string, string>[]
  sections: GuideSection[]
  nextSteps: GuideLink[]
  faqs: { question: string; answer: string }[]
  bottomLineTitle: string
  bottomLine: string
  footerLinks: { href: string; label: string }[]
  sources: { name: string; url: string; checked: string }[]
}

const H2 = 'text-[26px] font-extrabold tracking-[-0.02em] text-slate-900 dark:text-white'
const SUB = 'mb-4 mt-1.5 text-[15px] text-slate-500 dark:text-slate-400'
const A = 'font-semibold text-orange-600 hover:underline dark:text-orange-400'

export function ToolGuidePage({ g, firstPublished, contentUpdated }: { g: GuideData; firstPublished?: string; contentUpdated?: string }) {
  const [first, ...rest] = g.columns
  return (
    <>
      <ArticleJsonLd
        headline={g.title}
        description={g.description}
        slug={g.path.slice(1)}
        datePublished={firstPublished}
        dateModified={contentUpdated}
        authorName="Usama Latif"
      />
      <BreadcrumbJsonLd items={g.crumbs} />
      <FAQJsonLd items={g.faqs} />

      <section className="hero-band">
        <div className="mx-auto max-w-[1100px] px-5 py-16 md:px-10 md:py-20">
          <Breadcrumb items={g.crumbs} />
          <h1 className="mt-4 max-w-[860px] text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white md:text-[46px]">
            {g.h1Lead}: <span className="text-orange-400">{g.h1Tail}</span>
          </h1>
          <p className="mt-5 max-w-[660px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">{g.heroLine}</p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <AnswerBlock lastUpdated="December 2026">
          <p>{g.answer}</p>
        </AnswerBlock>

        <section className="mt-12" id="comparison">
          <h2 className={H2}>{g.tableHeading}</h2>
          <p className={SUB}>{g.tableNote}</p>

          <div className="hidden overflow-x-auto rounded-[18px] border border-slate-200 lg:block dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[13px] leading-[1.5]">
              <thead className="bg-slate-900 text-white">
                <tr>
                  {g.columns.map((c) => <th key={c.key} scope="col" className="p-3">{c.label}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {g.rows.map((r) => (
                  <tr key={r[first.key]} className="align-top">
                    <th scope="row" className="p-3 font-semibold text-slate-900 dark:text-white">{r[first.key]}</th>
                    {rest.map((c) => <td key={c.key} className="p-3">{r[c.key]}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-3.5 lg:hidden">
            {g.rows.map((r) => (
              <article key={r[first.key]} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="text-[17px] font-bold text-slate-900 dark:text-white">{r[first.key]}</h3>
                <dl className="mt-2 space-y-2 text-[14px] leading-[1.55]">
                  {rest.map((c) => (
                    <div key={c.key}>
                      <dt className="text-[12px] font-bold uppercase tracking-[0.06em] text-slate-400">{c.label}</dt>
                      <dd className="text-slate-700 dark:text-slate-300">{r[c.key]}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </section>

        <div className="prose-body mt-12">
          {g.sections.map((s) => (
            <div key={s.id}>
              <h2 id={s.id}>{s.heading}</h2>
              {s.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
              {s.bullets && (
                <ul>
                  {s.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              )}
              {s.more && (
                <p>
                  {s.more.text} <Link href={s.more.href} className={A}>{s.more.label}</Link>.
                </p>
              )}
            </div>
          ))}
          <h2 id="next-steps">Related guides on this site</h2>
          <ul>
            {g.nextSteps.map((n) => (
              <li key={n.href}>
                {n.text} <Link href={n.href} className={A}>{n.label}</Link>.
              </li>
            ))}
          </ul>
        </div>

        <section className="mt-12" id="faq">
          <h2 className={H2}>Frequently asked questions</h2>
          <FAQSection items={g.faqs} />
        </section>

        <div className="mx-auto max-w-[820px]">
          <CalloutBox tone="verdict" title={g.bottomLineTitle}>
            {g.bottomLine} Our <Link href="/how-we-review" className={A}>review method</Link> explains how we check
            vendor claims.
          </CalloutBox>
          <RelatedPages path={g.path} />
          <AuthorBio />
          <div className="mt-8 flex flex-wrap gap-4 border-t border-slate-200 pt-6 text-sm font-semibold dark:border-slate-800">
            {g.footerLinks.map((l) => (
              <Link key={l.href} href={l.href} className="text-orange-600 hover:text-orange-800">{l.label} →</Link>
            ))}
          </div>
          <div className="mt-10 border-t border-slate-200 pt-6 dark:border-slate-800">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Sources</p>
            <ul className="mt-2 space-y-1 text-xs text-slate-500 dark:text-slate-400">
              {g.sources.map((s) => (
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
