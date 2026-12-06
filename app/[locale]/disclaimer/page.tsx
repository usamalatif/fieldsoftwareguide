import Link from 'next/link'
import { buildMetadata } from '@/lib/seo'
import { Breadcrumb } from '@/components/Breadcrumb'
import { BreadcrumbJsonLd } from '@/components/JsonLd'
import { site } from '@/lib/site'

export const metadata = buildMetadata({
  title: 'Disclaimer',
  description: `Disclaimer for ${site.name}: where our pricing and feature details come from, the limits of what we publish, advertising, affiliate links and other sites.`,
  slug: 'disclaimer',
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Disclaimer', href: '/disclaimer' },
]

export default function DisclaimerPage() {
  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <div className="mx-auto max-w-[820px] px-5 py-12 md:px-6">
        <Breadcrumb items={crumbs} />
        <h1 className="mt-4 text-[30px] font-extrabold leading-[1.1] tracking-[-0.025em] text-slate-900 md:text-[34px] dark:text-white">
          Disclaimer
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Last updated: December 2026</p>
        <div className="prose-body mt-6">
          <p>
            This disclaimer applies to everything published on {site.name} ({site.url}). By using the
            site you accept it. If you do not agree, please do not rely on the information here.
          </p>

          <h2>General information only</h2>
          <p>
            {site.name} publishes general information to help service businesses compare field
            service management software. We publish it in good faith and work to keep it accurate, but
            we make no warranty that it is complete, current or right for your business.
          </p>

          <h2>Where our pricing and feature details come from</h2>
          <p>
            Prices, plans and features come from each vendor&rsquo;s own published pricing pages,
            help articles and documents, and we show the date we checked them. Where a vendor does
            not publish a price, we say so instead of estimating one. Vendors change their pricing and
            features often, so a figure can be out of date by the time you read it. Always confirm the
            price, terms and features with the vendor before you buy. Our comparisons are based on
            these published sources, not on our own hands-on testing of each product. See{' '}
            <Link href="/how-we-review">how we review</Link> for the full method.
          </p>

          <h2>Not professional advice</h2>
          <p>
            Nothing on {site.name} is legal, tax, financial, insurance or licensing advice. Our guides
            on starting or running a business describe what government agencies and other sources
            publish, and rules vary by country, state, county and city. Check with the relevant agency
            or a qualified professional before you act.
          </p>

          <h2>Advertising</h2>
          <p>
            {site.name} may show advertising served by Google AdSense and its partners. The ad network
            chooses which ads appear, not us. An ad on this site is not an endorsement of the product
            or company, and advertisers have no say in our comparisons or content. Our{' '}
            <Link href="/privacy">privacy policy</Link> and{' '}
            <Link href="/cookie-policy">cookie policy</Link> explain how advertising cookies are used.
          </p>

          <h2>Affiliate links</h2>
          <p>
            Some outbound links are affiliate links. If you click one and sign up with a vendor, we
            may earn a commission at no extra cost to you. Details are in our{' '}
            <Link href="/terms">terms and affiliate disclosure</Link>.
          </p>

          <h2>Links to other websites</h2>
          <p>
            We link to vendor sites, government pages and other sources so you can check the
            original information. We do not control those sites and are not responsible for their
            content, availability or privacy practices.
          </p>

          <h2>Trademarks</h2>
          <p>
            Product names, logos and brands belong to their owners. We use them only to identify and
            compare products, and their use does not imply endorsement.
          </p>

          <h2>Limitation of liability</h2>
          <p>
            To the extent the law allows, {site.name} is not liable for any loss or damage that
            results from your use of this site or from relying on information published here.
          </p>

          <h2>Errors and corrections</h2>
          <p>
            If you spot an error, such as a price that has changed, please tell us through our{' '}
            <Link href="/contact">contact page</Link>. We check reports against the vendor&rsquo;s
            own pages and correct the article when needed.
          </p>
        </div>
      </div>
    </>
  )
}
