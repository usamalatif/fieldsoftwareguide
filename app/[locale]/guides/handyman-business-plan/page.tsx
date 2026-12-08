import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/handyman-business-plan: targets "business plan for handyman business" (US 1,300/mo, KD 0), plus "handyman business plan" variants; from
 * keyword-research/round2_2026-12-05/page-plan-round2.csv (DataForSEO US data via treg round 2, 2026-12-05).
 * Sources: the SBA business plan page (section names, lean components and format guidance read 2026-12-08)
 * and the BLS page listed for pay. The trade content under each heading is our guidance, not SBA text.
 */

const PATH = '/guides/handyman-business-plan'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "Handyman Business Plan: What to Include, Section by Section (2026)",
  "description": "How to write a handyman business plan: the SBA plan sections filled in for a handyman company, a one-page lean version and the numbers that decide pricing.",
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
      "name": "Handyman business plan",
      "href": "/guides/handyman-business-plan"
    }
  ],
  "h1Lead": "Handyman business plan",
  "h1Tail": "what to write in each section for a handyman business",
  "heroLine": "The plan structure the SBA describes, filled in for a handyman business, with a one-page lean version. SBA page checked December 8, 2026.",
  "answer": "A handyman business plan describes the repairs you offer, who you serve, how you price, what it costs to run a job and how you will get repeat customers. The SBA describes two formats: a traditional plan with sections such as an executive summary, company description, market analysis, organization and management, service line, marketing and sales, funding request and financial projections, and a one-page lean startup plan. For a handyman business, the plan should list which jobs you take and which need a licensed contractor in your state, your hourly or flat pricing, and how many billable hours a week you need.",
  "tableHeading": "Handyman business plan, section by section",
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
      "include": "The repairs you offer, your service area and your first-year goal, such as billable hours per week or repeat customers"
    },
    {
      "section": "Company description",
      "include": "Homeowners, landlords or businesses; your structure (sole proprietor or LLC) and your strengths, such as fast scheduling or specific skills"
    },
    {
      "section": "Market analysis",
      "include": "Your service area, the homes and rentals in it, local handyman services and what they charge"
    },
    {
      "section": "Organization and management",
      "include": "Who does the work, quotes and scheduling; when you would hire or use subcontractors"
    },
    {
      "section": "Service or product line",
      "include": "The jobs you offer (repairs, assembly, mounting, small carpentry, painting) and the jobs you refer out because they need a contractor license in your state"
    },
    {
      "section": "Marketing and sales",
      "include": "How customers find you (referrals, reviews, local search, property managers) and how you turn one job into repeat work"
    },
    {
      "section": "Funding request",
      "include": "Only if borrowing: vehicle, tools and working capital"
    },
    {
      "section": "Financial projections",
      "include": "Hourly or flat rates, billable hours per week, travel time, vehicle and tool costs, insurance and monthly fixed costs"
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
      "heading": "One-page lean plan for a handyman business",
      "paragraphs": [
        "The SBA lists nine components for a lean startup plan. Here is what each means for this trade:"
      ],
      "bullets": [
        "Key partnerships: a hardware or supply store account, a bookkeeper, an insurance agent, landlords and property managers, licensed trades you refer work to.",
        "Key activities: repairs, quoting, scheduling, buying materials and collecting payment.",
        "Key resources: your skills, tools, a vehicle and scheduling and invoicing software.",
        "Value proposition: why clients call you, such as showing up on time, fixing small jobs others turn down or clear flat prices.",
        "Customer relationships: job follow-ups, seasonal maintenance reminders and a handyman list for repeat clients.",
        "Customer segments: homeowners, older homeowners, landlords and small offices.",
        "Channels: referrals, online reviews, local search, neighborhood groups and property managers.",
        "Cost structure: your time, vehicle and fuel, tools, materials, insurance, software and marketing.",
        "Revenue streams: hourly or flat-rate repairs, small projects and recurring maintenance visits for landlords."
      ]
    },
    {
      "id": "numbers",
      "heading": "The numbers that matter most",
      "paragraphs": [
        "Handyman work is priced on time, so the key number is billable hours. Subtract travel, quoting and supply runs from the hours you work, then divide your income target and fixed costs by the hours left. That gives a minimum hourly rate; flat prices for common jobs should be based on it.",
        "For labor costs if you hire, BLS median pay for general maintenance and repair workers was $49,590 a year in 2025. Check local pay before you plan wages."
      ]
    },
    {
      "id": "after",
      "heading": "Turning the plan into a running business",
      "paragraphs": [
        "Once the plan is written, the next steps are registration, a free IRS EIN if you need one, checking which jobs need a license in your state, and insurance. Our guide to starting a handyman business covers each step, and our handyman software guide compares tools for quotes, scheduling and invoices."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/guides/how-to-start-a-handyman-business",
      "label": "how to start a handyman business",
      "text": "For the full startup checklist, see"
    },
    {
      "href": "/by-industry/handyman",
      "label": "handyman software",
      "text": "To compare software for your handyman business, see"
    },
    {
      "href": "/guides/field-service-quoting-software",
      "label": "quoting software",
      "text": "To send quotes customers can approve online, see"
    }
  ],
  "faqs": [
    {
      "question": "What should a handyman business plan include?",
      "answer": "The SBA traditional format includes an executive summary, company description, market analysis, organization and management, service line, marketing and sales, funding request and financial projections. For a handyman business, focus on which jobs you take, your rates, billable hours and costs."
    },
    {
      "question": "Do I need a business plan to start a handyman business?",
      "answer": "It is not legally required, but a short plan helps you set a rate that covers your costs. The SBA says a lean startup plan can take as little as one hour and is typically one page."
    },
    {
      "question": "How do I set handyman rates in my plan?",
      "answer": "Work out how many hours you can actually bill each week, then divide your income goal plus fixed costs by those hours. Use that as your minimum hourly rate and build flat prices for common jobs from it."
    },
    {
      "question": "Is there a handyman business plan template?",
      "answer": "The section table on this page works as a template: copy the SBA section names and fill in each one with the handyman points listed."
    }
  ],
  "bottomLineTitle": "Bottom line on a handyman business plan",
  "bottomLine": "Use the SBA lean format to start. The plan should make two things clear: which jobs you will and will not take in your state, and the hourly rate that covers your time, travel and costs.",
  "footerLinks": [
    {
      "href": "/guides/how-to-start-a-handyman-business",
      "label": "Start a handyman business"
    },
    {
      "href": "/by-industry/handyman",
      "label": "Handyman software"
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
      "name": "BLS: General maintenance and repair workers",
      "url": "https://www.bls.gov/ooh/installation-maintenance-and-repair/general-maintenance-and-repair-workers.htm",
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

export default function HandymanBusinessPlanPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
