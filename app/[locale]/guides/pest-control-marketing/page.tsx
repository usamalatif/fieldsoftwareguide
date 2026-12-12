import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/pest-control-marketing: targets "pest control business marketing" (US 110/mo, KD not given); from
 * keyword-research/round2_2026-12-05/page-plan-round2.csv (DataForSEO US data via treg round 2, 2026-12-05).
 * Sources: Google Business Profile local ranking help page, Google Local Services Ads US getting started page and
 * the FTC August 2024 press release on the consumer reviews rule, all read 2026-12-08. Channel advice is our guidance;
 * no statistics or costs are given.
 * 2026-12-12 (MERGE-DAY): AdSense review. The Google ranking, FTC review rule and Local Services Ads paragraphs repeated word for word across the three marketing guides moved to /guides/how-to-start-a-field-service-business; this page keeps its trade-specific channels and links there. No new facts.
 */

const PATH = '/guides/pest-control-marketing'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "Pest Control Marketing: How to Win More Recurring Customers (2026)",
  "description": "Pest control marketing that builds recurring routes: Google Business Profile, reviews, Local Services Ads, seasonal campaigns and plan conversions.",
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
      "name": "Pest control marketing",
      "href": "/guides/pest-control-marketing"
    }
  ],
  "h1Lead": "Pest control marketing",
  "h1Tail": "how to get more pest control jobs from local customers",
  "heroLine": "Marketing for pest control companies: Google profile, reviews, Local Services Ads, seasonal campaigns and recurring plans, with Google and FTC rules checked December 8, 2026.",
  "answer": "Pest control marketing should bring customers who stay on a recurring plan, not only one-time calls. Keep a complete, verified Google Business Profile, ask every customer for a review (the FTC’s 2024 rule bans buying fake reviews), and consider Google Local Services Ads, where Google says you pay only for leads and pest control services are an eligible US category. Time campaigns to the pest seasons in your area, offer a recurring plan on every one-time call and build referral relationships with realtors and property managers.",
  "tableHeading": "Pest control marketing channels",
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
      "what": "Verify, list the pests you treat and your service area, add photos, reply to reviews",
      "why": "Google says complete, verified profiles are more likely to show up locally"
    },
    {
      "channel": "Customer reviews",
      "what": "Ask after the first service and again after a resolved problem",
      "why": "Google says reviews help local ranking; the FTC’s 2024 rule bans fake reviews and paying for positive ones"
    },
    {
      "channel": "Local Services Ads",
      "what": "Apply in the Pest control services category and complete Google’s screening",
      "why": "Google says you pay only for leads related to your services"
    },
    {
      "channel": "Recurring plan offer",
      "what": "Offer a plan on every one-time call, with clear visit frequency and re-service terms",
      "why": "Recurring customers fill routes without new lead costs"
    },
    {
      "channel": "Seasonal campaigns",
      "what": "Emails, texts and web pages ahead of local pest seasons (ants, mosquitoes, rodents)",
      "why": "Reaches people right before the problem starts"
    },
    {
      "channel": "Website pest pages",
      "what": "One page per pest you treat and per area you serve",
      "why": "Matches what people search for"
    },
    {
      "channel": "Referral partners",
      "what": "Realtors, home inspectors, property managers, HOAs",
      "why": "Inspections and steady commercial work"
    },
    {
      "channel": "Door-to-door",
      "what": "Neighbors of current customers, where local rules allow it",
      "why": "Adds stops on routes you already drive"
    }
  ],
  "sections": [
    {
      "id": "start",
      "heading": "Start with the jobs you want more of",
      "paragraphs": [
        "Decide which customers you want most: recurring residential plans, termite work, commercial accounts or mosquito service. Your profile, website and ads should name the pests you treat and the areas you serve."
      ]
    },
    {
      "id": "google",
      "heading": "Google profile, reviews and Local Services Ads for pest control",
      "paragraphs": [
        "Verify your Google Business Profile, list the pests you treat and the areas you serve, and add photos of your technicians and vehicles. Ask for a review after the first service and again after you resolve a problem, and never offer a free treatment or discount for one: the FTC’s 2024 rule bans incentives tied to a positive review.",
        "Google’s US list of Local Services Ads categories includes Pest control services. Google says you pay only for leads related to your services, and a lead that becomes a recurring plan keeps paying after the first visit."
      ],
      "more": {
        "text": "How Google ranks local results, its profile tips, the full FTC review rule and how Local Services Ads screening works are explained once in our",
        "href": "/guides/how-to-start-a-field-service-business",
        "label": "guide to starting a field service business"
      }
    },
    {
      "id": "recurring",
      "heading": "Convert one-time calls into recurring plans",
      "paragraphs": [
        "A one-time treatment solves today’s problem; a recurring plan keeps the customer. Explain the plan on the first visit, with visit frequency, what is covered and your re-service terms in writing, and follow up by text after the treatment."
      ]
    },
    {
      "id": "claims",
      "heading": "Be careful with safety claims in ads",
      "paragraphs": [
        "Advertising about pesticide safety can be regulated. Before you use words such as safe, non-toxic or harmless in ads, check with your state pesticide regulatory agency, and keep claims to what the product label supports."
      ]
    },
    {
      "id": "doors",
      "heading": "Door-to-door sales",
      "paragraphs": [
        "Many pest control companies sell door to door near existing customers. Check whether your city or county requires a solicitor permit before you start, and respect no-soliciting signs."
      ]
    },
    {
      "id": "track",
      "heading": "Track where every job comes from",
      "paragraphs": [
        "Record how each new customer found you and whether they signed up for a recurring plan. A channel that brings plan customers is worth more than one that brings one-time calls."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/by-industry/pest-control",
      "label": "pest control software",
      "text": "To compare software for routes and recurring plans, see"
    },
    {
      "href": "/guides/pest-control-business-plan",
      "label": "pest control business plan",
      "text": "To plan route density and pricing, see"
    },
    {
      "href": "/guides/contractor-review-management-software",
      "label": "review management software",
      "text": "To ask every customer for a review automatically, see"
    }
  ],
  "faqs": [
    {
      "question": "How do pest control companies get customers?",
      "answer": "Most combine a complete Google Business Profile, steady reviews, seasonal campaigns, referral partners and in some areas door-to-door sales, then convert one-time calls into recurring plans. Paid options include Google Local Services Ads."
    },
    {
      "question": "Can I offer a free treatment for a 5-star review?",
      "answer": "No. The FTC’s rule on consumer reviews prohibits compensation or incentives conditioned on a review expressing a particular sentiment. You can ask every customer for an honest review."
    },
    {
      "question": "Are pest control companies eligible for Google Local Services Ads?",
      "answer": "Yes. Google’s US getting started page lists Pest control services among eligible categories. Google asks for a license or business registration, and screened providers show a Google Verified badge."
    }
  ],
  "bottomLineTitle": "Bottom line on pest control marketing",
  "bottomLine": "Market for recurring customers: a verified Google profile, honest reviews, seasonal campaigns and a plan offer on every one-time call. Keep ad claims within what your labels and state rules allow.",
  "footerLinks": [
    {
      "href": "/by-industry/pest-control",
      "label": "Pest control software"
    },
    {
      "href": "/guides/how-to-start-a-pest-control-business",
      "label": "Start a pest control business"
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

export default function PestControlMarketingPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
