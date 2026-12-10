import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/pest-control-business-plan: targets "business plan pest control" (US 260/mo, KD 0), plus "pest control business plan" variants; from
 * keyword-research/round2_2026-12-05/page-plan-round2.csv (DataForSEO US data via treg round 2, 2026-12-05).
 * Sources: the SBA business plan page (section names, lean components and format guidance read 2026-12-08); BLS pest control workers and EPA applicator certification pages (read 2026-12-05).
 * The trade content under each heading is our guidance, not SBA text.
 */

const PATH = '/guides/pest-control-business-plan'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "Pest Control Business Plan: What to Include, Section by Section (2026)",
  "description": "How to write a pest control business plan: the SBA plan sections filled in for a pest control company, a one-page lean version and the route numbers to check.",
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
      "name": "Pest control business plan",
      "href": "/guides/pest-control-business-plan"
    }
  ],
  "h1Lead": "Pest control business plan",
  "h1Tail": "what to write in each section for a pest control company",
  "heroLine": "The plan structure the SBA describes, filled in for a pest control company, with a one-page lean version. SBA page checked December 8, 2026.",
  "answer": "A pest control business plan describes your services, licensing, customers, route pricing and how you will build recurring service plans. The SBA describes two formats: a traditional plan with sections such as an executive summary, company description, market analysis, organization and management, service line, marketing and sales, funding request and financial projections, and a one-page lean startup plan. For pest control, the plan should start with licensing: BLS says state laws require pest control workers to be licensed, and EPA says applicators of restricted use pesticides must be certified. Then show your mix of recurring and one-time work, stops per route day and the cost of chemicals and call-backs.",
  "tableHeading": "Pest control business plan, section by section",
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
      "include": "Residential, commercial or both, the pests you treat, your service area and a first-year goal, such as recurring plan customers"
    },
    {
      "section": "Company description",
      "include": "Your structure, the state licenses and applicator certifications you hold, and what sets you apart, such as fast response or a service guarantee"
    },
    {
      "section": "Market analysis",
      "include": "Homes and businesses in your area, common local pests by season, competitors and how they package recurring plans"
    },
    {
      "section": "Organization and management",
      "include": "Who holds the license, who services routes, who sells and schedules; how you will train and license new technicians"
    },
    {
      "section": "Service or product line",
      "include": "General pest plans, termite, rodent, mosquito, bed bug and wildlife work, with what each includes and which need extra licensing in your state"
    },
    {
      "section": "Marketing and sales",
      "include": "How customers find you (referrals, reviews, local search, door-to-door if allowed locally) and how you convert one-time calls into recurring plans"
    },
    {
      "section": "Funding request",
      "include": "Only if borrowing: service vehicle, sprayers and equipment, licensing and training costs and working capital"
    },
    {
      "section": "Financial projections",
      "include": "Recurring plan price and visit frequency, stops per route day, chemical cost per stop, call-back rate, technician pay and vehicle cost"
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
      "heading": "One-page lean plan for a pest control business",
      "paragraphs": [
        "The SBA lists nine components for a lean startup plan. Here is what each means for this trade:"
      ],
      "bullets": [
        "Key partnerships: chemical distributors, a bookkeeper, an insurance agent, property managers and real estate agents who need inspections.",
        "Key activities: route service, inspections, treatments, call-backs, treatment records and billing.",
        "Key resources: licensed and certified technicians, service vehicles, sprayers and equipment, and route and recordkeeping software.",
        "Value proposition: why customers choose you, such as a re-service guarantee, a regular technician or eco-focused options.",
        "Customer relationships: recurring plans with scheduled visits, reminders before each visit and quick call-back service.",
        "Customer segments: homeowners, landlords, restaurants and food businesses, property managers and HOAs.",
        "Channels: referrals, online reviews, local search, real estate agents and your website booking form.",
        "Cost structure: technician pay, licensing and training, chemicals, vehicles and fuel, insurance, software and marketing.",
        "Revenue streams: recurring plans, one-time treatments, termite work, inspections and commercial contracts."
      ]
    },
    {
      "id": "numbers",
      "heading": "The numbers that matter most",
      "paragraphs": [
        "Pest control is a route business, so the plan should show route density. Estimate how many recurring customers you need per route day, the time per stop, drive time between stops and chemical cost per stop, then compare with your plan price. Include a call-back allowance, since re-service visits cost time without new revenue.",
        "As a labor benchmark, BLS median pay for pest control workers was $45,250 a year ($21.75 an hour) in 2025, and BLS projects 6% employment growth from 2025 to 2035. Check local pay before you set wages."
      ]
    },
    {
      "id": "after",
      "heading": "Turning the plan into a running business",
      "paragraphs": [
        "Once the plan is written, the next steps are your state pest control license and any applicator certification, registration, a free IRS EIN if you need one and insurance. Our guide to starting a pest control business covers each step, and our pest control software guide compares tools for routes, recurring plans and treatment records."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/guides/how-to-start-a-pest-control-business",
      "label": "how to start a pest control business",
      "text": "For licensing and the full startup checklist, see"
    },
    {
      "href": "/by-industry/pest-control",
      "label": "pest control software",
      "text": "To compare software for your pest control company, see"
    },
    {
      "href": "/guides/pesticide-application-record-software",
      "label": "pesticide application record software",
      "text": "To keep the treatment records states ask for, see"
    }
  ],
  "faqs": [
    {
      "question": "What should a pest control business plan include?",
      "answer": "The SBA traditional format includes an executive summary, company description, market analysis, organization and management, service line, marketing and sales, funding request and financial projections. For pest control, focus on licensing, recurring plan pricing, route density, chemical costs and call-backs."
    },
    {
      "question": "Do I need a license before I write the plan?",
      "answer": "You can write the plan first, but licensing belongs in it. BLS says state laws require pest control workers to be licensed, usually after training and an exam, and EPA says applicators of restricted use pesticides must be certified. Check your state pesticide regulatory agency for the exact rules."
    },
    {
      "question": "How do I price recurring pest control plans in the plan?",
      "answer": "Start from cost: time per stop, drive time, chemicals and a call-back allowance, plus overhead. Check what local companies charge, then set a plan price and visit frequency that covers them."
    },
    {
      "question": "Is there a pest control business plan template?",
      "answer": "The section table on this page works as a template: copy the SBA section names and fill in each one with the pest control points listed."
    }
  ],
  "bottomLineTitle": "Bottom line on a pest control business plan",
  "bottomLine": "Put licensing first, then build the plan around recurring customers per route day. If the numbers show how many plans at what price cover technicians, chemicals and call-backs, the plan has done its job.",
  "footerLinks": [
    {
      "href": "/guides/how-to-start-a-pest-control-business",
      "label": "Start a pest control business"
    },
    {
      "href": "/by-industry/pest-control",
      "label": "Pest control software"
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
      "name": "BLS: Pest control workers",
      "url": "https://www.bls.gov/ooh/building-and-grounds-cleaning/pest-control-workers.htm",
      "checked": "2026-12-05"
    },
    {
      "name": "EPA: Certification standards for pesticide applicators",
      "url": "https://www.epa.gov/pesticide-worker-safety/certification-standards-pesticide-applicators",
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

export default function PestControlBusinessPlanPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
