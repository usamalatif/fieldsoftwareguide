import { buildMetadata } from '@/lib/seo'
import { ReviewPage } from '@/components/ReviewPage'
import { reviews } from '@/content/reviews'
import { articleDates } from '@/content/articles'

/** /reviews/jobber: content and sources live in content/reviews.ts. */
const PATH = '/reviews/jobber'
const review = reviews['jobber']
const { firstPublished, contentUpdated } = articleDates[PATH]

export const metadata = buildMetadata({
  title: review.title,
  description: review.description,
  slug: 'reviews/jobber',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

export default function JobberReviewPage() {
  return <ReviewPage review={review} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
