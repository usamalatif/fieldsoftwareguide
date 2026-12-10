import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/electrical-business-plan: targets "electrical business plan" (US 170/mo, KD 0); from
 * keyword-research/round2_2026-12-05/page-plan-round2.csv (DataForSEO US data via treg round 2, 2026-12-05).
 * Sources: the SBA business plan page (section names, lean components and format guidance read 2026-12-08) and the BLS electricians page (read 2026-12-08).
 * The trade content under each heading is our guidance, not SBA text.
 */

const PATH = '/guides/electrical-business-plan'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "Electrical Business Plan: What to Include, Section by Section (2026)",
  "description": "How to write an electrical contractor business plan: the SBA plan sections filled in for an electrical company, a lean version and the numbers to check.",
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
      "name": "Electrical business plan",
      "href": "/guides/electrical-business-plan"
    }
  ],
  "h1Lead": "Electrical business plan",
  "h1Tail": "what to write in each section for an electrical contracting company",
  "heroLine": "The plan structure the SBA describes, filled in for an electrical contracting company, with a one-page lean version. SBA page checked December 8, 2026.",
  "answer": "An electrical business plan describes your services, licenses, customers, how you price service calls and bids, and how you will keep electricians busy. The SBA describes two formats: a traditional plan with sections such as an executive summary, company description, market analysis, organization and management, service line, marketing and sales, funding request and financial projections, and a one-page lean startup plan. For an electrical company, the plan should cover the licenses you and your electricians hold, the split between service calls and bid work, labor cost per hour and the cash you need to carry materials on larger jobs.",
  "tableHeading": "Electrical business plan, section by section",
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
      "include": "Residential service, remodels, new construction or commercial work, your service area and a first-year goal, such as jobs per week or contracts won"
    },
    {
      "section": "Company description",
      "include": "Your structure, the electrician and contractor licenses you hold, and what sets you apart, such as panel upgrades, EV chargers or generators"
    },
    {
      "section": "Market analysis",
      "include": "Homes, builders and businesses in your area, competitors and the work they do not cover well"
    },
    {
      "section": "Organization and management",
      "include": "Who holds the license, who runs jobs, who estimates and who handles the office; apprentice and hiring plans"
    },
    {
      "section": "Service or product line",
      "include": "Service calls, panel upgrades, rewiring, lighting, EV charger and generator installs, new construction and commercial work, with what each includes"
    },
    {
      "section": "Marketing and sales",
      "include": "How customers find you (referrals, reviews, local search, builders and general contractors) and how you bid commercial work"
    },
    {
      "section": "Funding request",
      "include": "Only if borrowing: van, tools and testers, materials for early jobs and working capital"
    },
    {
      "section": "Financial projections",
      "include": "Hourly or flat-rate service pricing, bid margins, billable hours per electrician, labor and vehicle costs, materials and payment timing"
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
      "heading": "One-page lean plan for an electrical business",
      "paragraphs": [
        "The SBA lists nine components for a lean startup plan. Here is what each means for this trade:"
      ],
      "bullets": [
        "Key partnerships: an electrical supply house, general contractors and builders, a bookkeeper, an insurance agent and a generator or EV charger supplier.",
        "Key activities: service calls, estimates and bids, installs, permits and inspections, and collecting payment.",
        "Key resources: licensed electricians and apprentices, vans, tools and meters, and estimating and job software.",
        "Value proposition: why customers choose you, such as fast service, clear prices or a specialty like EV chargers.",
        "Customer relationships: follow-up after each job, maintenance checks for commercial clients and repeat work for builders.",
        "Customer segments: homeowners, landlords, builders, general contractors and businesses.",
        "Channels: referrals, online reviews, local search, builder relationships and bid invitations.",
        "Cost structure: electrician wages, vans and fuel, tools, materials, insurance, licensing, permits, software and marketing.",
        "Revenue streams: service calls, installs and upgrades, new construction and commercial contracts."
      ]
    },
    {
      "id": "numbers",
      "heading": "The numbers that matter most",
      "paragraphs": [
        "The financial section should separate service and bid work. For service, estimate billable hours per electrician per day and your hourly or flat-rate price. For bids, plan the margin on labor and materials and the cash you need while you wait to be paid.",
        "For labor costs, BLS reports a median annual wage of $63,190 for electricians in May 2025 and projects employment to grow 9 percent from 2025 to 2035. BLS also says most electricians learn the trade in a 4 or 5 year apprenticeship and that most states require electricians to pass a test and be licensed. Use these as benchmarks and check your state rules."
      ]
    },
    {
      "id": "after",
      "heading": "Turning the plan into a running business",
      "paragraphs": [
        "Once the plan is written, the next steps are your state electrician and contractor licenses, registration, a free IRS EIN if you need one and insurance. Our guide to starting an electrical business covers each step, and our electrical estimating software guide compares tools for bids."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/guides/how-to-start-an-electrical-business",
      "label": "how to start an electrical business",
      "text": "For licensing and the full startup checklist, see"
    },
    {
      "href": "/by-industry/electrical",
      "label": "electrical contractor software",
      "text": "To compare software for your electrical company, see"
    },
    {
      "href": "/guides/electrical-estimating-software",
      "label": "electrical estimating software",
      "text": "To price bids and service work, see"
    }
  ],
  "faqs": [
    {
      "question": "What should an electrical business plan include?",
      "answer": "The SBA traditional format includes an executive summary, company description, market analysis, organization and management, service line, marketing and sales, funding request and financial projections. For an electrical company, focus on licensing, service versus bid work, labor cost per hour and cash flow for materials."
    },
    {
      "question": "Do I need a license to start an electrical business?",
      "answer": "Almost always. BLS says most states require electricians to pass a test and be licensed, and requirements vary by state. Many states also license electrical contractors, so check with your state licensing board."
    },
    {
      "question": "How much do electricians earn, for my labor budget?",
      "answer": "BLS reports a median annual wage of $63,190 for electricians in May 2025. Local pay varies, so check your area before you set wages."
    },
    {
      "question": "Is there an electrical business plan template?",
      "answer": "The section table on this page works as a template: copy the SBA section names and fill in each one with the electrical points listed."
    }
  ],
  "bottomLineTitle": "Bottom line on an electrical business plan",
  "bottomLine": "Start with your licenses, then show how service calls and bid work cover electrician wages, vans and materials. A lean plan works for a one-van start; a traditional plan helps when you borrow or bid larger commercial work.",
  "footerLinks": [
    {
      "href": "/guides/how-to-start-an-electrical-business",
      "label": "Start an electrical business"
    },
    {
      "href": "/by-industry/electrical",
      "label": "Electrical software"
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
      "name": "BLS: Electricians",
      "url": "https://www.bls.gov/ooh/construction-and-extraction/electricians.htm",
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

export default function ElectricalBusinessPlanPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
