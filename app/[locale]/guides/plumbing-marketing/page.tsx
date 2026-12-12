import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/plumbing-marketing: targets "plumbing business marketing" (US 140/mo, KD 10); from
 * keyword-research/round2_2026-12-05/page-plan-round2.csv (DataForSEO US data via treg round 2, 2026-12-05).
 * Sources: Google Business Profile local ranking help page, Google Local Services Ads US getting started page and
 * the FTC August 2024 press release on the consumer reviews rule, all read 2026-12-08. Channel advice is our guidance;
 * no statistics or costs are given.
 * 2026-12-12 (MERGE-DAY): AdSense review. The Google ranking, FTC review rule and Local Services Ads paragraphs repeated word for word across the three marketing guides moved to /guides/how-to-start-a-field-service-business; this page keeps its trade-specific channels and links there. No new facts.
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
  "heroLine": "Marketing for plumbers: Google profile, fast call answering, reviews, Local Services Ads and repeat customers, with Google and FTC rules checked December 8, 2026.",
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
      "heading": "Google profile, reviews and Local Services Ads for plumbers",
      "paragraphs": [
        "Verify your Google Business Profile and keep your hours accurate, including whether you take emergency calls after hours. List drains, water heaters, leaks and repiping as services, and add photos of real jobs and your vans. Ask every customer for a review by text after the job, and never pay or discount for one: the FTC’s 2024 rule bans buying reviews and incentives tied to a positive review.",
        "Google’s US list of Local Services Ads categories includes Plumbers. Google says you pay only for leads related to your services, which suits urgent calls, as long as someone answers the phone."
      ],
      "more": {
        "text": "How Google ranks local results, its profile tips, the full FTC review rule and how Local Services Ads screening works are explained once in our",
        "href": "/guides/how-to-start-a-field-service-business",
        "label": "guide to starting a field service business"
      }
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
        "Record how each caller found you when you book the job. After a few months, compare channels by booked jobs and average ticket, not by the number of calls."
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
