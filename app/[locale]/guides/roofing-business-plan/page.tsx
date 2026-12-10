import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/roofing-business-plan: targets "roofing business plan" (US 390/mo, KD 1), plus "roofing company business plan" variants; from
 * keyword-research/round2_2026-12-05/page-plan-round2.csv (DataForSEO US data via treg round 2, 2026-12-05).
 * Sources: the SBA business plan page (section names, lean components and format guidance read 2026-12-08)
 * and the BLS page listed for pay. The trade content under each heading is our guidance, not SBA text.
 */

const PATH = '/guides/roofing-business-plan'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "Roofing Business Plan: What to Include, Section by Section (2026)",
  "description": "How to write a roofing business plan: the SBA plan sections filled in for a roofing company, a one-page lean version and the job numbers that decide profit.",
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
      "name": "Roofing business plan",
      "href": "/guides/roofing-business-plan"
    }
  ],
  "h1Lead": "Roofing business plan",
  "h1Tail": "what to write in each section for a roofing company",
  "heroLine": "The plan structure the SBA describes, filled in for a roofing company, with a one-page lean version. SBA page checked December 8, 2026.",
  "answer": "A roofing business plan describes your services, customers, licensing, crew, pricing per job and how you will win replacement and repair work. The SBA describes two formats: a traditional plan with sections such as an executive summary, company description, market analysis, organization and management, service line, marketing and sales, funding request and financial projections, and a one-page lean startup plan. For a roofing company, the plan should cover residential or commercial focus, licensing in your state, crew safety, material costs, job margins and how you will finance materials before customers pay.",
  "tableHeading": "Roofing business plan, section by section",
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
      "include": "Your roofing services, service area and first-year goal, such as roofs installed or repair revenue"
    },
    {
      "section": "Company description",
      "include": "Residential or commercial focus, your structure, licenses, and what sets you apart, such as warranties or fast inspections"
    },
    {
      "section": "Market analysis",
      "include": "Homes and buildings in your area, storm and weather patterns, competitors and their pricing"
    },
    {
      "section": "Organization and management",
      "include": "Owner, estimator, crew leads, crews or subcontractors, and office roles; safety training"
    },
    {
      "section": "Service or product line",
      "include": "Replacements, repairs, inspections, gutters and maintenance, with the roof types you install"
    },
    {
      "section": "Marketing and sales",
      "include": "How customers find you (referrals, reviews, local search, insurance claim work, realtors) and how you follow up on estimates"
    },
    {
      "section": "Funding request",
      "include": "Only if borrowing: trucks, trailers, safety equipment and working capital for materials"
    },
    {
      "section": "Financial projections",
      "include": "Price per square, materials, labor, disposal, permits, insurance, job margin and cash flow between buying materials and getting paid"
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
      "heading": "One-page lean plan for a roofing business",
      "paragraphs": [
        "The SBA lists nine components for a lean startup plan. Here is what each means for this trade:"
      ],
      "bullets": [
        "Key partnerships: material suppliers, a dumpster company, a bookkeeper, an insurance agent, realtors and a financing partner.",
        "Key activities: inspections, estimates, installs, repairs, permits and collecting payment.",
        "Key resources: trained crews, trucks, ladders, safety equipment and estimating software.",
        "Value proposition: why clients choose you, such as clear written estimates, warranties or quick repair response.",
        "Customer relationships: follow-up on estimates, warranty records and yearly inspection reminders.",
        "Customer segments: homeowners, landlords, property managers and commercial building owners.",
        "Channels: referrals, online reviews, local search, yard signs and realtor relationships.",
        "Cost structure: labor, materials, disposal, permits, insurance, vehicles, software and marketing.",
        "Revenue streams: roof replacements, repairs, inspections and gutter work."
      ]
    },
    {
      "id": "numbers",
      "heading": "The numbers that matter most",
      "paragraphs": [
        "Roofing ties up cash: you often buy materials before the customer pays. Plan job margins (price minus materials, labor, disposal and permits) and a cash flow that shows how many jobs you can carry at once.",
        "For labor costs, BLS reports a median annual wage of $55,440 for roofers in May 2025. BLS also says most employers require roofers to complete safety certification that meets OSHA guidelines, so include training in your costs."
      ]
    },
    {
      "id": "after",
      "heading": "Turning the plan into a running business",
      "paragraphs": [
        "Once the plan is written, the next steps are state and local contractor licensing, registration, insurance and safety training. Our guide to starting a roofing business covers each step, and our roofing software guide compares tools for estimates, jobs and invoices."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/guides/how-to-start-a-roofing-business",
      "label": "how to start a roofing business",
      "text": "For the full startup checklist, see"
    },
    {
      "href": "/by-industry/roofing",
      "label": "roofing software",
      "text": "To compare software for your roofing company, see"
    },
    {
      "href": "/guides/roofing-estimating-software",
      "label": "roofing estimating software",
      "text": "To measure roofs and price jobs, see"
    }
  ],
  "faqs": [
    {
      "question": "What should a roofing business plan include?",
      "answer": "The SBA traditional format includes an executive summary, company description, market analysis, organization and management, service line, marketing and sales, funding request and financial projections. For roofing, focus on licensing, crews and safety, job margins and cash flow for materials."
    },
    {
      "question": "Do I need a business plan to start a roofing company?",
      "answer": "It is not legally required, but lenders and investors commonly request a traditional plan, according to the SBA, and roofing often needs working capital for materials."
    },
    {
      "question": "How do I plan roofing job margins?",
      "answer": "For each job type, subtract materials, labor, disposal and permits from your price. Then check that the margin covers overhead such as insurance, vehicles and marketing."
    },
    {
      "question": "Is there a roofing business plan template?",
      "answer": "The section table on this page works as a template: copy the SBA section names and fill in each one with the roofing points listed."
    }
  ],
  "bottomLineTitle": "Bottom line on a roofing business plan",
  "bottomLine": "A roofing plan has to prove two things: that each job type earns a margin after materials, labor and disposal, and that you have the cash to buy materials before customers pay.",
  "footerLinks": [
    {
      "href": "/guides/how-to-start-a-roofing-business",
      "label": "Start a roofing business"
    },
    {
      "href": "/by-industry/roofing",
      "label": "Roofing software"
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
      "name": "BLS: Roofers",
      "url": "https://www.bls.gov/ooh/construction-and-extraction/roofers.htm",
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

export default function RoofingBusinessPlanPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
