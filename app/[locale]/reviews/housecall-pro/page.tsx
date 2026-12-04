import { buildMetadata } from '@/lib/seo'
import { ReviewPage } from '@/components/ReviewPage'
import { reviews } from '@/content/reviews'
import { articleDates } from '@/content/articles'

/** /reviews/housecall-pro: content and sources live in content/reviews.ts. */
const PATH = '/reviews/housecall-pro'
const review = reviews['housecall-pro']
const { firstPublished, contentUpdated } = articleDates[PATH]

export const metadata = buildMetadata({
  title: review.title,
  description: review.description,
  slug: 'reviews/housecall-pro',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

export default function HousecallProReviewPage() {
  return <ReviewPage review={review} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
