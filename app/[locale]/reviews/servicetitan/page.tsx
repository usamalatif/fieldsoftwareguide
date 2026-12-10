import { buildMetadata } from '@/lib/seo'
import { ReviewPage } from '@/components/ReviewPage'
import { reviews } from '@/content/reviews'
import { articleDates } from '@/content/articles'

/** /reviews/servicetitan: content and sources live in content/reviews.ts. */
const PATH = '/reviews/servicetitan'
const review = reviews['servicetitan']
const { firstPublished, contentUpdated } = articleDates[PATH]

export const metadata = buildMetadata({
  title: review.title,
  description: review.description,
  slug: 'reviews/servicetitan',
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

export default function ServicetitanReviewPage() {
  return <ReviewPage review={review} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
