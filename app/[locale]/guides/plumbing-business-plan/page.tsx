import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/plumbing-business-plan: targets "plumbing business plans" (US 320/mo, KD 0), plus "plumbing business plan" variants; from
 * keyword-research/round2_2026-12-05/page-plan-round2.csv (DataForSEO US data via treg round 2, 2026-12-05).
 * Sources: the SBA business plan page (section names, lean components and format guidance read 2026-12-08)
 * and the BLS page listed for pay. The trade content under each heading is our guidance, not SBA text.
 */

const PATH = '/guides/plumbing-business-plan'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "Plumbing Business Plan: What to Include, Section by Section (2026)",
  "description": "How to write a plumbing business plan: the SBA plan sections filled in for a plumbing company, a one-page lean version and the service call numbers to check.",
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
      "name": "Plumbing business plan",
      "href": "/guides/plumbing-business-plan"
    }
  ],
  "h1Lead": "Plumbing business plan",
  "h1Tail": "what to write in each section for a plumbing company",
  "heroLine": "The plan structure the SBA describes, filled in for a plumbing company, with a one-page lean version. SBA page checked December 8, 2026.",
  "answer": "A plumbing business plan describes your services, customers, licensing, pricing, plumber costs and how you will get repeat and emergency calls. The SBA describes two formats: a traditional plan with sections such as an executive summary, company description, market analysis, organization and management, service line, marketing and sales, funding request and financial projections, and a one-page lean startup plan. For a plumbing company, the plan should cover your state license, the split between service, drain and new construction work, after-hours coverage and how many billable calls each plumber must run.",
  "tableHeading": "Plumbing business plan, section by section",
  "tableNote": "Section names from the SBA business plan page, checked December 8, 2026. What to include under each is our guidance.",
  "columns": [
    {
      "key": "section",
      "label": "Section (SBA)"
    },
    {
      "key": "include",
      "label": "What to include"
    }
  ],
  "rows": [
    {
      "section": "Executive summary",
      "include": "Service, repair, drain, water heater or new construction work, your service area and first-year goal"
    },
    {
      "section": "Company description",
      "include": "Your structure, the plumbing license you hold, and what sets you apart, such as 24-hour service or flat-rate pricing"
    },
    {
      "section": "Market analysis",
      "include": "Homes and businesses in your area, builders, competitors and their pricing approach"
    },
    {
      "section": "Organization and management",
      "include": "Licensed plumbers, apprentices, dispatcher and office roles; on-call schedule"
    },
    {
      "section": "Service or product line",
      "include": "Repairs, drain cleaning, water heaters, fixtures, repipes and new construction, with what each includes"
    },
    {
      "section": "Marketing and sales",
      "include": "How customers find you (referrals, reviews, local search, property managers, builders)"
    },
    {
      "section": "Funding request",
      "include": "Only if borrowing: service vans, drain equipment, cameras and working capital"
    },
    {
      "section": "Financial projections",
      "include": "Average ticket per call, calls per plumber per day, labor and vehicle cost per call, after-hours pricing and parts margin"
    }
  ],
  "sections": [
    {
      "id": "formats",
      "heading": "Traditional or lean plan?",
      "paragraphs": [
        "The SBA says traditional business plans are more common, use a standard structure and encourage you to go into detail in each section, and that lenders and investors commonly request this kind of plan. It says lean startup plans can take as little as one hour to make and are typically only one page. It also says there is no right or wrong way to write a business plan."
      ]
    },
    {
      "id": "lean",
      "heading": "One-page lean plan for a plumbing business",
      "paragraphs": [
        "The SBA lists nine components for a lean startup plan. Here is what each means for this trade:"
      ],
      "bullets": [
        "Key partnerships: a plumbing supply house, a bookkeeper, an insurance agent, builders, property managers and restoration companies.",
        "Key activities: service calls, drain work, installs, permits, dispatch and collecting payment.",
        "Key resources: licensed plumbers, service vans, drain equipment and field service software.",
        "Value proposition: why customers choose you, such as fast emergency response or upfront prices.",
        "Customer relationships: follow-up after calls, water heater service reminders and maintenance plans.",
        "Customer segments: homeowners, landlords, property managers, restaurants and builders.",
        "Channels: referrals, online reviews, local search and your website booking form.",
        "Cost structure: plumber wages, vans and fuel, parts, tools, insurance, licensing, software and marketing.",
        "Revenue streams: service calls, drain cleaning, water heater installs, remodel and new construction work."
      ]
    },
    {
      "id": "numbers",
      "heading": "The numbers that matter most",
      "paragraphs": [
        "Plan around calls per plumber per day and the average ticket. Include travel time, parts margin and after-hours calls, then compare with wages, vehicles and overhead.",
        "For labor costs, BLS median pay for plumbers, pipefitters and steamfitters was $63,800 a year in 2025. Check local pay before you plan wages."
      ]
    },
    {
      "id": "after",
      "heading": "Turning the plan into a running business",
      "paragraphs": [
        "Once the plan is written, the next steps are your state plumbing license, registration, permits and insurance. Our guide to starting a plumbing business covers each step, and our plumbing software guide compares tools for dispatch, quotes and invoices."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/guides/how-to-start-a-plumbing-business",
      "label": "how to start a plumbing business",
      "text": "For the full startup checklist, see"
    },
    {
      "href": "/by-industry/plumbing",
      "label": "plumbing software",
      "text": "To compare software for your plumbing company, see"
    },
    {
      "href": "/guides/plumbing-estimating-software",
      "label": "plumbing estimating software",
      "text": "To price jobs and bids, see"
    }
  ],
  "faqs": [
    {
      "question": "What should a plumbing business plan include?",
      "answer": "The SBA traditional format includes an executive summary, company description, market analysis, organization and management, service line, marketing and sales, funding request and financial projections. For plumbing, focus on licensing, service mix, calls per plumber, average ticket and after-hours coverage."
    },
    {
      "question": "Do I need a business plan to start a plumbing company?",
      "answer": "It is not legally required, but lenders and investors commonly request a traditional plan, according to the SBA. A one-page lean plan can be enough for a one-van start."
    },
    {
      "question": "How many calls does a plumber need to break even?",
      "answer": "It depends on your average ticket and costs. Divide your monthly costs, including wages, vans and overhead, by your average margin per call to get the calls you need each month."
    },
    {
      "question": "Is there a plumbing business plan template?",
      "answer": "The section table on this page works as a template: copy the SBA section names and fill in each one with the plumbing points listed."
    }
  ],
  "bottomLineTitle": "Bottom line on a plumbing business plan",
  "bottomLine": "Use the SBA lean format to start. The plan should show the calls per plumber and average ticket that cover your wages, vans and overhead, including after-hours work.",
  "footerLinks": [
    {
      "href": "/guides/how-to-start-a-plumbing-business",
      "label": "Start a plumbing business"
    },
    {
      "href": "/by-industry/plumbing",
      "label": "Plumbing software"
    },
    {
      "href": "/guides",
      "label": "All guides"
    }
  ],
  "sources": [
    {
      "name": "SBA: Write your business plan",
      "url": "https://www.sba.gov/business-guide/plan-your-business/write-your-business-plan",
      "checked": "2026-12-08"
    },
    {
      "name": "BLS: Plumbers, pipefitters and steamfitters",
      "url": "https://www.bls.gov/ooh/construction-and-extraction/plumbers-pipefitters-and-steamfitters.htm",
      "checked": "2026-12-05"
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

export default function PlumbingBusinessPlanPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
