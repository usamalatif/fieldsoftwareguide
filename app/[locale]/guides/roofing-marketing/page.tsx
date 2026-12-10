import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/roofing-marketing: targets "roofing business marketing" (US 210/mo, KD 13); from
 * keyword-research/round2_2026-12-05/page-plan-round2.csv (DataForSEO US data via treg round 2, 2026-12-05).
 * Sources: Google Business Profile local ranking help page, Google Local Services Ads US getting started page and
 * the FTC August 2024 press release on the consumer reviews rule, all read 2026-12-08. Channel advice is our guidance;
 * no statistics or costs are given.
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
  "heroLine": "The channels that bring local service jobs, with what Google and the FTC say about profiles, ads and reviews. Sources checked December 8, 2026.",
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
      "heading": "Google Business Profile: the base of local marketing",
      "paragraphs": [
        "Google says local results are mainly based on relevance, distance and prominence (its help page also calls the third factor popularity). It defines relevance as how well a Business Profile matches what someone is searching for, distance as how far each business is from the customer searching, and prominence as how well-known a business is, based partly on how many websites link to the business and how many reviews it has. Google also says there is no way to request or pay for a better local ranking.",
        "What Google’s help page recommends, in short:"
      ],
      "bullets": [
        "Verify your business. Google says verification makes the profile more likely to show up in search results.",
        "Fill in complete and accurate details: services, service area, hours and phone. Google says businesses with complete and accurate info are more likely to show up in local results.",
        "Reply to reviews. Google says replying shows you value feedback and that more reviews and positive ratings can help local ranking.",
        "Add photos of real jobs, your team and your vehicles."
      ]
    },
    {
      "id": "reviews",
      "heading": "Reviews: ask every time, never buy",
      "paragraphs": [
        "Ask every customer for a review, but never buy them. The FTC’s final rule on consumer reviews, announced August 14, 2024, prohibits buying or selling fake reviews and offering compensation or incentives on the condition that a review says something positive or negative. The FTC says it can seek civil penalties against knowing violators. Undisclosed reviews from employees or relatives are also covered, so keep reviews to real customers."
      ]
    },
    {
      "id": "lsa",
      "heading": "Google Local Services Ads",
      "paragraphs": [
        "Google’s Local Services Ads appear in Google Search when people look for the services you offer in the areas you choose. Google says you pay only for leads related to your business and services. Its US list of eligible categories includes Roofers. Before ads run, Google asks for a license or business registration, and providers who complete its screening show a Google Verified badge."
      ]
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
        "Ask each new customer how they found you and record it in your scheduling or CRM software. After a few months you will know which channels bring booked jobs, not just calls, and you can put more time and money there."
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
      "question": "Can I pay Google to rank higher in local results?",
      "answer": "No. Google says there is no way to request or pay for a better local ranking. Ads such as Local Services Ads are paid placements, separate from the local ranking."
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
