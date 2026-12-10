import Link from 'next/link'
import { buildMetadata } from '@/lib/seo'
import { Breadcrumb } from '@/components/Breadcrumb'
import { BreadcrumbJsonLd } from '@/components/JsonLd'
import { site } from '@/lib/site'

export const metadata = buildMetadata({
  title: 'Cookie Policy',
  description: `Cookie policy for ${site.name}: which cookies and browser storage the site uses for preferences, analytics and advertising, and how to control them.`,
  slug: 'cookie-policy',
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Cookie Policy', href: '/cookie-policy' },
]

const rows = [
  {
    type: 'Preferences',
    who: site.name,
    what: 'Browser storage (not a cookie) that remembers your light or dark theme and that you closed the cookie notice. It stays in your browser and is not sent to us.',
  },
  {
    type: 'Analytics',
    who: 'Google Analytics, loaded through the Google tag and Google Tag Manager',
    what: 'Cookies such as _ga that count visits and show which pages are read, the approximate location, device and referring site. We use this to see which articles help readers.',
  },
  {
    type: 'Advertising',
    who: 'Google AdSense and its advertising partners',
    what: 'Cookies that serve and measure ads, limit how often you see the same ad and, where allowed, show ads based on your visits to this and other websites.',
  },
]

export default function CookiePolicyPage() {
  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <div className="mx-auto max-w-[820px] px-5 py-12 md:px-6">
        <Breadcrumb items={crumbs} />
        <h1 className="mt-4 text-[30px] font-extrabold leading-[1.1] tracking-[-0.025em] text-slate-900 md:text-[34px] dark:text-white">
          Cookie Policy
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Last updated: December 2026</p>
        <div className="prose-body mt-6">
          <p>
            This policy explains how {site.name} ({site.url}) uses cookies and similar browser
            storage. It works alongside our <Link href="/privacy">privacy policy</Link>.
          </p>

          <h2>What cookies are</h2>
          <p>
            Cookies are small text files that a website stores in your browser. Sites use them to
            remember settings, count visits and show ads. Similar technology, such as your
            browser&rsquo;s local storage, works the same way, and this policy covers it too.
          </p>

          <h2>Cookies and storage we use</h2>
        </div>
        <div className="mt-4 space-y-3">
          {rows.map((r) => (
            <div
              key={r.type}
              className="rounded-xl border border-slate-200 p-4 text-[15px] leading-[1.6] text-slate-600 dark:border-slate-700 dark:text-slate-300"
            >
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{r.type}</h3>
              <p className="mt-1">
                <span className="font-semibold text-slate-800 dark:text-slate-200">Set by:</span> {r.who}
              </p>
              <p className="mt-1">{r.what}</p>
            </div>
          ))}
        </div>
        <div className="prose-body mt-6">
          <p>
            Google explains its own cookies in{' '}
            <a href="https://policies.google.com/technologies/cookies" rel="nofollow noopener" target="_blank">
              how Google uses cookies
            </a>{' '}
            and{' '}
            <a href="https://policies.google.com/technologies/partner-sites" rel="nofollow noopener" target="_blank">
              how Google uses information from sites that use its services
            </a>
            .
          </p>

          <h2>Third-party advertising</h2>
          <p>
            Third-party vendors, including Google, use cookies to serve ads based on your prior visits
            to this website and other websites. Google&rsquo;s advertising cookies let it and its
            partners serve ads to you based on those visits. We do not control the cookies that
            advertisers and ad networks set.
          </p>

          <h2>Your consent</h2>
          <p>
            On your first visit we show a notice about cookies. Where the law requires consent before
            advertising cookies are used, for example in the European Economic Area, the United
            Kingdom and Switzerland, a consent message asks for your choice first.
          </p>

          <h2>How to control cookies</h2>
          <ul>
            <li>
              Turn off personalised ads from Google in{' '}
              <a href="https://adssettings.google.com" rel="nofollow noopener" target="_blank">
                Google Ads Settings
              </a>
              .
            </li>
            <li>
              Stop Google Analytics from using your visits with the{' '}
              <a href="https://tools.google.com/dlpage/gaoptout" rel="nofollow noopener" target="_blank">
                Google Analytics opt-out browser add-on
              </a>
              .
            </li>
            <li>
              Opt out of personalised ads from many ad companies at{' '}
              <a href="https://www.aboutads.info/choices" rel="nofollow noopener" target="_blank">
                aboutads.info
              </a>{' '}
              (United States) or{' '}
              <a href="https://www.youronlinechoices.eu" rel="nofollow noopener" target="_blank">
                youronlinechoices.eu
              </a>{' '}
              (Europe).
            </li>
            <li>
              Block or delete cookies in your browser settings. The site still works without them,
              but your theme choice will not be remembered.
            </li>
          </ul>

          <h2>Changes to this policy</h2>
          <p>
            If we change the cookies we use, we update this page and the date at the top.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about cookies? Use our <Link href="/contact">contact page</Link>. See also our{' '}
            <Link href="/disclaimer">disclaimer</Link>.
          </p>
        </div>
      </div>
    </>
  )
}
