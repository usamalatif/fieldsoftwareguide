import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/roofing-marketing: targets "roofing business marketing" (US 210/mo, KD 13); from
 * keyword-research/round2_2026-12-05/page-plan-round2.csv (DataForSEO US data via treg round 2, 2026-12-05).
 * Sources: Google Business Profile local ranking help page, Google Local Services Ads US getting started page and
 * the FTC August 2024 press release on the consumer reviews rule, all read 2026-12-08. Channel advice is our guidance;
 * no statistics or costs are given.
 * 2026-12-12 (MERGE-DAY): AdSense review. The Google ranking, FTC review rule and Local Services Ads paragraphs repeated word for word across the three marketing guides moved to /guides/how-to-start-a-field-service-business; this page keeps its trade-specific channels and links there. No new facts.
 */

const PATH = '/guides/roofing-marketing'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "Roofing Marketing: How to Get More Roofing Jobs Locally (2026)",
  "description": "Roofing marketing that brings local jobs: Google Business Profile, reviews, Local Services Ads, referrals and follow-up, with what Google and the FTC say.",
  "crumbs": [
    {
      "name": "Home",
      "href": "/"
    },
    {
      "name": "Guides",
      "href": "/guides"
    },
    {
      "name": "Roofing marketing",
      "href": "/guides/roofing-marketing"
    }
  ],
  "h1Lead": "Roofing marketing",
  "h1Tail": "how to get more roofing jobs from local customers",
  "heroLine": "Marketing for roofing companies: Google profile, reviews, Local Services Ads, referral partners, storm demand and estimate follow-up, with Google and FTC rules checked December 8, 2026.",
  "answer": "Roofing marketing works best when it builds trust before the homeowner calls. Start with a complete, verified Google Business Profile with photos of real jobs, ask every customer for a review (the FTC’s 2024 rule bans buying fake reviews), and consider Google Local Services Ads, where Google says you pay only for leads and roofers are an eligible US category. Add referral relationships with insurance agents, realtors and property managers, a website with clear service pages and fast follow-up on every estimate.",
  "tableHeading": "Roofing marketing channels",
  "tableNote": "Channels are our guidance. Google and FTC facts from the sources below, checked December 8, 2026. No costs are given: they depend on your market and budget.",
  "columns": [
    {
      "key": "channel",
      "label": "Channel"
    },
    {
      "key": "what",
      "label": "What to do"
    },
    {
      "key": "why",
      "label": "Why it matters"
    }
  ],
  "rows": [
    {
      "channel": "Google Business Profile",
      "what": "Verify, list services and service area, add job photos, reply to reviews",
      "why": "Google says complete, verified profiles are more likely to show up locally"
    },
    {
      "channel": "Customer reviews",
      "what": "Ask after every finished roof, with a direct review link",
      "why": "Google says reviews help local ranking; the FTC’s 2024 rule bans fake reviews and paying for positive ones"
    },
    {
      "channel": "Local Services Ads",
      "what": "Apply in the Roofers category and complete Google’s screening",
      "why": "Google says you pay only for leads related to your services"
    },
    {
      "channel": "Website service pages",
      "what": "One page per service (repair, replacement, inspection) and area, with photos",
      "why": "Matches what homeowners search for"
    },
    {
      "channel": "Referral partners",
      "what": "Insurance agents, realtors, home inspectors, property managers",
      "why": "Warm leads who already trust the referrer"
    },
    {
      "channel": "Yard signs and truck wraps",
      "what": "Signs at active jobs (with permission) and branded vehicles",
      "why": "Neighbors see the work in progress"
    },
    {
      "channel": "Estimate follow-up",
      "what": "Send quotes fast and follow up on open estimates",
      "why": "Unanswered estimates are lost jobs"
    },
    {
      "channel": "Past customers",
      "what": "Inspection reminders and maintenance check-ins",
      "why": "Repeat and referral work from people who know you"
    }
  ],
  "sections": [
    {
      "id": "start",
      "heading": "Start with the jobs you want more of",
      "paragraphs": [
        "Decide which work you want more of: repairs, full replacements, inspections or commercial roofs. Your profile, website and ads should all say the same thing about what you do and where. A roofing company that wants replacement work should show finished replacements, not only repairs."
      ]
    },
    {
      "id": "google",
      "heading": "Google profile, reviews and Local Services Ads for roofers",
      "paragraphs": [
        "Verify your Google Business Profile, list repair, replacement and inspection as separate services with the areas you cover, and add photos of finished roofs rather than stock images. Ask every customer for a review with a direct link once the roof is done, and never pay or discount for one: the FTC’s 2024 rule bans buying reviews and incentives tied to a positive review.",
        "Google’s US list of Local Services Ads categories includes Roofers. Google says you pay only for leads related to your services, so the ads suit a roofer who can answer and inspect quickly."
      ],
      "more": {
        "text": "How Google ranks local results, its profile tips, the full FTC review rule and how Local Services Ads screening works are explained once in our",
        "href": "/guides/how-to-start-a-field-service-business",
        "label": "guide to starting a field service business"
      }
    },
    {
      "id": "storms",
      "heading": "After storms: be the trusted local roofer",
      "paragraphs": [
        "Demand spikes after hail and wind storms, and so does homeowner caution about out-of-town crews. Make your local address, license, insurance and reviews easy to find. If you plan to knock on doors, check whether your city requires a solicitor permit first."
      ]
    },
    {
      "id": "followup",
      "heading": "Estimates and follow-up",
      "paragraphs": [
        "Roof replacements are large decisions, and homeowners often compare several quotes. Send clear, itemized quotes quickly, with photos from the inspection, and follow up on every open estimate. Roofing estimating and CRM software keeps quotes and reminders in one place."
      ]
    },
    {
      "id": "track",
      "heading": "Track where every job comes from",
      "paragraphs": [
        "Record how each new customer found you, next to the estimate in your CRM. Compare channels by signed roofs, not by calls or estimates, and move time and money to the ones that sell jobs."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/by-industry/roofing",
      "label": "roofing software",
      "text": "To compare software that tracks leads and jobs, see"
    },
    {
      "href": "/guides/roofing-estimating-software",
      "label": "roofing estimating software",
      "text": "To send faster, clearer quotes, see"
    },
    {
      "href": "/guides/contractor-review-management-software",
      "label": "review management software",
      "text": "To ask every customer for a review automatically, see"
    }
  ],
  "faqs": [
    {
      "question": "What is the best marketing for a roofing company?",
      "answer": "For most local roofers, a complete and verified Google Business Profile, steady customer reviews and referral partners come first, then paid options such as Google Local Services Ads. Track which channel each booked job came from and invest in the ones that work."
    },
    {
      "question": "Can I offer a discount in exchange for a 5-star review?",
      "answer": "No. The FTC’s rule on consumer reviews prohibits compensation or incentives conditioned on a review expressing a particular sentiment, positive or negative. You can ask every customer for an honest review."
    },
    {
      "question": "Are roofers eligible for Google Local Services Ads?",
      "answer": "Yes. Google’s US getting started page lists Roofers among eligible categories. Google asks for a license or business registration, and screened providers show a Google Verified badge."
    }
  ],
  "bottomLineTitle": "Bottom line on roofing marketing",
  "bottomLine": "Build trust first: a verified Google profile with real job photos, honest reviews from every customer and referral partners. Add Local Services Ads once your profile is strong, follow up on every estimate and keep tracking which channels bring booked roofs.",
  "footerLinks": [
    {
      "href": "/by-industry/roofing",
      "label": "Roofing software"
    },
    {
      "href": "/guides/roofing-business-plan",
      "label": "Roofing business plan"
    },
    {
      "href": "/guides",
      "label": "All guides"
    }
  ],
  "sources": [
    {
      "name": "Google Business Profile Help: Tips to improve your local ranking on Google",
      "url": "https://support.google.com/business/answer/7091?hl=en",
      "checked": "2026-12-08"
    },
    {
      "name": "Google Local Services Help: Getting started with Local Services Ads (United States)",
      "url": "https://support.google.com/localservices/answer/6224841?hl=en&co=GENIE.CountryCode%3DUS",
      "checked": "2026-12-08"
    },
    {
      "name": "FTC: Final rule banning fake reviews and testimonials (August 14, 2024)",
      "url": "https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials",
      "checked": "2026-12-08"
    }
  ]
} }

export const metadata = buildMetadata({
  title: g.title,
  description: g.description,
  slug: PATH.slice(1),
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

export default function RoofingMarketingPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
