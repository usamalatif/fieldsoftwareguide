import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/pest-control-marketing: targets "pest control business marketing" (US 110/mo, KD not given); from
 * keyword-research/round2_2026-12-05/page-plan-round2.csv (DataForSEO US data via treg round 2, 2026-12-05).
 * Sources: Google Business Profile local ranking help page, Google Local Services Ads US getting started page and
 * the FTC August 2024 press release on the consumer reviews rule, all read 2026-12-08. Channel advice is our guidance;
 * no statistics or costs are given.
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
  "heroLine": "The channels that bring local service jobs, with what Google and the FTC say about profiles, ads and reviews. Sources checked December 8, 2026.",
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
        "Google’s Local Services Ads appear in Google Search when people look for the services you offer in the areas you choose. Google says you pay only for leads related to your business and services. Its US list of eligible categories includes Pest control services. Before ads run, Google asks for a license or business registration, and providers who complete its screening show a Google Verified badge."
      ]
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
        "Ask each new customer how they found you and record it in your scheduling or CRM software. After a few months you will know which channels bring booked jobs, not just calls, and you can put more time and money there."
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
      "question": "Can I pay Google to rank higher in local results?",
      "answer": "No. Google says there is no way to request or pay for a better local ranking. Local Services Ads are paid placements, separate from the local ranking."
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
