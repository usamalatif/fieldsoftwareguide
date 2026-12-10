import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/plumbing-marketing: targets "plumbing business marketing" (US 140/mo, KD 10); from
 * keyword-research/round2_2026-12-05/page-plan-round2.csv (DataForSEO US data via treg round 2, 2026-12-05).
 * Sources: Google Business Profile local ranking help page, Google Local Services Ads US getting started page and
 * the FTC August 2024 press release on the consumer reviews rule, all read 2026-12-08. Channel advice is our guidance;
 * no statistics or costs are given.
 */

const PATH = '/guides/plumbing-marketing'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "Plumbing Marketing: How to Get More Plumbing Calls Locally (2026)",
  "description": "Plumbing marketing that brings calls: Google Business Profile, reviews, Local Services Ads, fast answering and repeat customers, with Google and FTC facts.",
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
      "name": "Plumbing marketing",
      "href": "/guides/plumbing-marketing"
    }
  ],
  "h1Lead": "Plumbing marketing",
  "h1Tail": "how to get more plumbing jobs from local customers",
  "heroLine": "The channels that bring local service jobs, with what Google and the FTC say about profiles, ads and reviews. Sources checked December 8, 2026.",
  "answer": "Plumbing marketing is mostly about being found and answering fast when something breaks. Keep a complete, verified Google Business Profile with accurate hours (including emergency hours), ask every customer for a review (the FTC’s 2024 rule bans buying fake reviews), and consider Google Local Services Ads, where Google says you pay only for leads and plumbers are an eligible US category. Answer every call or text quickly, and turn one-time customers into repeat ones with maintenance reminders.",
  "tableHeading": "Plumbing marketing channels",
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
      "what": "Verify, list services, service area and accurate hours, add photos, reply to reviews",
      "why": "Google says complete, accurate profiles are more likely to show up locally"
    },
    {
      "channel": "Customer reviews",
      "what": "Ask after every job, with a direct review link by text",
      "why": "Google says reviews help local ranking; the FTC’s 2024 rule bans fake reviews and paying for positive ones"
    },
    {
      "channel": "Local Services Ads",
      "what": "Apply in the Plumbers category and complete Google’s screening",
      "why": "Google says you pay only for leads related to your services"
    },
    {
      "channel": "Phone and text answering",
      "what": "Answer live, use a call answering service, or text back missed calls",
      "why": "Urgent callers move to the next plumber"
    },
    {
      "channel": "Website service pages",
      "what": "Pages for drains, water heaters, leaks, repiping and emergency service",
      "why": "Matches what people search for when something breaks"
    },
    {
      "channel": "Referral partners",
      "what": "Property managers, realtors, home inspectors, remodelers",
      "why": "Steady repeat work and warm leads"
    },
    {
      "channel": "Past customers",
      "what": "Water heater flush and inspection reminders, maintenance plans",
      "why": "Repeat work without paying for a new lead"
    },
    {
      "channel": "Vehicles",
      "what": "Branded vans with phone number and website",
      "why": "Seen in neighborhoods every day"
    }
  ],
  "sections": [
    {
      "id": "start",
      "heading": "Start with the jobs you want more of",
      "paragraphs": [
        "Decide which calls you want: emergency service, drain cleaning, water heaters, remodels or commercial work. Your profile, website and ads should say the same thing about what you do, where and when, including whether you take after-hours calls."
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
        "Google’s Local Services Ads appear in Google Search when people look for the services you offer in the areas you choose. Google says you pay only for leads related to your business and services. Its US list of eligible categories includes Plumbers. Before ads run, Google asks for a license or business registration, and providers who complete its screening show a Google Verified badge."
      ]
    },
    {
      "id": "answer",
      "heading": "Answer fast: speed wins plumbing calls",
      "paragraphs": [
        "People with a leak or a backed-up drain call until someone answers. A missed call is often a lost job. Answer live when you can, use an answering service after hours, or set up automatic text-back for missed calls. Our contractor phone system guide covers the options."
      ]
    },
    {
      "id": "repeat",
      "heading": "Turn one-time calls into repeat customers",
      "paragraphs": [
        "Record the equipment you see at each home, such as the water heater age, and send reminders for flushes, inspections or replacements. A maintenance plan gives customers a reason to call you first next time."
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
      "href": "/by-industry/plumbing",
      "label": "plumbing software",
      "text": "To compare software that tracks calls and jobs, see"
    },
    {
      "href": "/guides/contractor-phone-system",
      "label": "contractor phone systems",
      "text": "To stop missing calls, see"
    },
    {
      "href": "/guides/contractor-review-management-software",
      "label": "review management software",
      "text": "To ask every customer for a review automatically, see"
    }
  ],
  "faqs": [
    {
      "question": "What is the best marketing for a plumbing business?",
      "answer": "For most local plumbers, a complete and verified Google Business Profile with accurate hours, steady customer reviews and fast phone answering come first, then paid options such as Google Local Services Ads. Track which channel each booked job came from."
    },
    {
      "question": "Can I pay Google to rank higher in local results?",
      "answer": "No. Google says there is no way to request or pay for a better local ranking. Local Services Ads are paid placements, separate from the local ranking."
    },
    {
      "question": "Can I give customers a discount for a positive review?",
      "answer": "No. The FTC’s rule on consumer reviews prohibits compensation or incentives conditioned on a review expressing a particular sentiment. You can ask every customer for an honest review."
    },
    {
      "question": "Are plumbers eligible for Google Local Services Ads?",
      "answer": "Yes. Google’s US getting started page lists Plumbers among eligible categories. Google asks for a license or business registration, and screened providers show a Google Verified badge."
    }
  ],
  "bottomLineTitle": "Bottom line on plumbing marketing",
  "bottomLine": "Be easy to find and quick to answer: a verified Google profile with accurate hours, honest reviews from every customer and no missed calls. Add Local Services Ads when your profile is strong and bring past customers back with reminders.",
  "footerLinks": [
    {
      "href": "/by-industry/plumbing",
      "label": "Plumbing software"
    },
    {
      "href": "/guides/plumbing-business-plan",
      "label": "Plumbing business plan"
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

export default function PlumbingMarketingPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
