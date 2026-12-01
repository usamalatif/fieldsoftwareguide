import Link from 'next/link'
import { relatedFor, type RelatedGroup } from '@/lib/related'

/** "More on X" link lists for compare, pricing and guide pages. Renders nothing when empty. */
export function RelatedPages({ path, groups: given }: { path?: string; groups?: RelatedGroup[] }) {
  const groups = given ?? (path ? relatedFor(path) : [])
  if (groups.length === 0) return null
  return (
    <nav aria-label="Related pages" className="mt-12 space-y-6">
      {groups.map((g) => (
        <section key={g.title}>
          <h2 className="text-[20px] font-extrabold tracking-[-0.01em] text-slate-900 dark:text-white">{g.title}</h2>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
            {g.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="font-semibold text-orange-600 hover:underline dark:text-orange-400">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </nav>
  )
}
