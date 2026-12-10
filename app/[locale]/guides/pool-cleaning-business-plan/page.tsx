import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/pool-cleaning-business-plan: targets "pool cleaning business plan" (US 140/mo, KD 0); from
 * keyword-research/round2_2026-12-05/page-plan-round2.csv (DataForSEO US data via treg round 2, 2026-12-05).
 * Sources: the SBA business plan page (section names, lean components and format guidance read 2026-12-08).
 * The trade content under each heading is our guidance, not SBA text.
 */

const PATH = '/guides/pool-cleaning-business-plan'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "Pool Cleaning Business Plan: What to Include, Section by Section",
  "description": "How to write a pool cleaning business plan: the SBA plan sections filled in for a pool route business, a one-page lean version and the route numbers to check.",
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
      "name": "Pool cleaning business plan",
      "href": "/guides/pool-cleaning-business-plan"
    }
  ],
  "h1Lead": "Pool cleaning business plan",
  "h1Tail": "what to write in each section for a pool cleaning route business",
  "heroLine": "The plan structure the SBA describes, filled in for a pool cleaning route business, with a one-page lean version. SBA page checked December 8, 2026.",
  "answer": "A pool cleaning business plan describes your services, service area, route pricing, chemical costs and how you will fill a weekly route. The SBA describes two formats: a traditional plan with sections such as an executive summary, company description, market analysis, organization and management, service line, marketing and sales, funding request and financial projections, and a one-page lean startup plan. For pool cleaning, the plan should show how many pools you need per route day, whether chemicals are included in your price, your season length and any state or county licensing for pool service or chemical handling.",
  "tableHeading": "Pool cleaning business plan, section by section",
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
      "include": "Weekly cleaning, chemical service, repairs or openings and closings, your service area and a first-year goal, such as pools on route"
    },
    {
      "section": "Company description",
      "include": "Your structure, any pool service or chemical licenses your state or county requires, and what sets you apart, such as service reports after each visit"
    },
    {
      "section": "Market analysis",
      "include": "Pools in your area, homes, HOAs and apartment complexes, local competitors and how they price weekly service"
    },
    {
      "section": "Organization and management",
      "include": "Who services routes, who handles repairs, sales and billing; when you would add a second route"
    },
    {
      "section": "Service or product line",
      "include": "Weekly or biweekly cleaning, chemical balancing, filter cleans, green pool cleanups, openings and closings and equipment repair"
    },
    {
      "section": "Marketing and sales",
      "include": "How customers find you (referrals, reviews, local search, pool supply stores, realtors) and how you keep route customers year after year"
    },
    {
      "section": "Funding request",
      "include": "Only if borrowing: truck, equipment, chemical inventory and working capital"
    },
    {
      "section": "Financial projections",
      "include": "Monthly route price, pools per day, time and chemicals per visit, drive time, repair revenue and the length of your season"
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
      "heading": "One-page lean plan for a pool cleaning business",
      "paragraphs": [
        "The SBA lists nine components for a lean startup plan. Here is what each means for this trade:"
      ],
      "bullets": [
        "Key partnerships: pool supply stores and distributors, a repair technician if you do not do repairs, a bookkeeper, an insurance agent and property managers.",
        "Key activities: weekly route service, water testing, chemical balancing, repairs and billing.",
        "Key resources: a truck, test kits and cleaning equipment, chemical storage, and route and billing software.",
        "Value proposition: why customers choose you, such as reliable weekly visits, photo reports or chemicals included in one monthly price.",
        "Customer relationships: monthly service agreements, visit reports and quick response to green pools or equipment problems.",
        "Customer segments: homeowners, vacation rentals, HOAs, apartment complexes and property managers.",
        "Channels: referrals, online reviews, local search, pool supply stores and realtors.",
        "Cost structure: chemicals, fuel and vehicle costs, equipment, insurance, licensing, software and marketing.",
        "Revenue streams: monthly route fees, repairs and equipment installs, openings and closings and one-time cleanups."
      ]
    },
    {
      "id": "numbers",
      "heading": "The numbers that matter most",
      "paragraphs": [
        "Pool cleaning lives on route density. Time a typical visit, add drive time between pools and chemical cost per visit, and set a monthly price that covers them plus overhead. Group pools by area and day so each route day is full.",
        "In seasonal climates, build a month-by-month cash flow: revenue drops when pools close, so plan openings, closings and repair work around the season, or set aside cash for the winter months."
      ]
    },
    {
      "id": "after",
      "heading": "Turning the plan into a running business",
      "paragraphs": [
        "Once the plan is written, the next steps are registration, a free IRS EIN if you need one, state and county licensing for pool service or chemical handling, and insurance. Our guide to starting a pool cleaning business covers each step, and our pool service software guide compares tools for routes and billing."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/guides/how-to-start-a-pool-cleaning-business",
      "label": "how to start a pool cleaning business",
      "text": "For the full startup checklist, see"
    },
    {
      "href": "/by-industry/pool-service",
      "label": "pool service software",
      "text": "To compare software for pool routes, see"
    },
    {
      "href": "/guides/route-optimization-software",
      "label": "route optimization software",
      "text": "To cut drive time between pools, see"
    }
  ],
  "faqs": [
    {
      "question": "What should a pool cleaning business plan include?",
      "answer": "The SBA traditional format includes an executive summary, company description, market analysis, organization and management, service line, marketing and sales, funding request and financial projections. For pool cleaning, focus on route density, monthly pricing, chemical costs and seasonality."
    },
    {
      "question": "Should my plan include chemicals in the monthly price?",
      "answer": "Either model works. Including chemicals makes billing simple for customers; billing them separately protects your margin when a pool needs more. Pick one and price it from your own costs."
    },
    {
      "question": "Do I need a license for a pool cleaning business?",
      "answer": "You will usually need a general business license, and some states or counties also license pool contractors or require certification for handling pool chemicals. Check with your state and county."
    },
    {
      "question": "Is there a pool cleaning business plan template?",
      "answer": "The section table on this page works as a template: copy the SBA section names and fill in each one with the pool cleaning points listed."
    }
  ],
  "bottomLineTitle": "Bottom line on a pool cleaning business plan",
  "bottomLine": "A pool cleaning plan should answer one question: how many pools per route day, at what monthly price, cover your time, chemicals and truck through the whole year. Start lean and expand the plan if you borrow.",
  "footerLinks": [
    {
      "href": "/guides/how-to-start-a-pool-cleaning-business",
      "label": "Start a pool cleaning business"
    },
    {
      "href": "/by-industry/pool-service",
      "label": "Pool service software"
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

export default function PoolCleaningBusinessPlanPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
