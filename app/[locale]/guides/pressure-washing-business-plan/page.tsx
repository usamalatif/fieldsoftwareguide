import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/pressure-washing-business-plan: targets "pressure washing business plan" (US 390/mo, KD 0), plus "business plan for pressure washing business"; from
 * keyword-research/round2_2026-12-05/page-plan-round2.csv (DataForSEO US data via treg round 2, 2026-12-05).
 * Sources: the SBA business plan page (section names, lean components and format guidance read 2026-12-08)
 * and the BLS page listed for pay. The trade content under each heading is our guidance, not SBA text.
 */

const PATH = '/guides/pressure-washing-business-plan'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "Pressure Washing Business Plan: What to Include, Section by Section",
  "description": "How to write a pressure washing business plan: the SBA plan sections filled in for a pressure washing company, a one-page lean version and the numbers to check.",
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
      "name": "Pressure washing business plan",
      "href": "/guides/pressure-washing-business-plan"
    }
  ],
  "h1Lead": "Pressure washing business plan",
  "h1Tail": "what to write in each section for a pressure washing business",
  "heroLine": "The plan structure the SBA describes, filled in for a pressure washing business, with a one-page lean version. SBA page checked December 8, 2026.",
  "answer": "A pressure washing business plan describes your services, customers, equipment, pricing, wash water handling and how you will win repeat and commercial work. The SBA describes two formats: a traditional plan with sections such as an executive summary, company description, market analysis, organization and management, service line, marketing and sales, funding request and financial projections, and a one-page lean startup plan. For pressure washing, the plan should cover residential or commercial focus, equipment and water recovery costs, pricing per job and how many jobs a week you need to break even.",
  "tableHeading": "Pressure washing business plan, section by section",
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
      "include": "Your services, service area and first-year goal, such as jobs per week or commercial accounts"
    },
    {
      "section": "Company description",
      "include": "Residential, commercial or fleet focus, your structure, and what sets you apart, such as soft washing or recovery equipment"
    },
    {
      "section": "Market analysis",
      "include": "Homes, storefronts, parking areas and fleets in your area, local competitors and their prices"
    },
    {
      "section": "Organization and management",
      "include": "Who runs jobs, quotes and scheduling; when you would add a second rig and crew"
    },
    {
      "section": "Service or product line",
      "include": "House washing, roof soft washing, driveways, decks, gutters, storefronts, fleet washing, with what each includes"
    },
    {
      "section": "Marketing and sales",
      "include": "How customers find you (door hangers, reviews, local search, property managers) and how you turn one-time jobs into yearly repeats"
    },
    {
      "section": "Funding request",
      "include": "Only if borrowing: pressure washer, surface cleaner, water tank, recovery system, trailer or truck"
    },
    {
      "section": "Financial projections",
      "include": "Price per job or per square foot, time per job, chemicals, fuel, equipment wear, insurance and seasonal swings"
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
      "heading": "One-page lean plan for a pressure washing business",
      "paragraphs": [
        "The SBA lists nine components for a lean startup plan. Here is what each means for this trade:"
      ],
      "bullets": [
        "Key partnerships: an equipment dealer, a chemical supplier, a bookkeeper, an insurance agent, property managers and realtors.",
        "Key activities: washing jobs, quoting, scheduling, equipment maintenance and billing.",
        "Key resources: a washing rig, surface cleaner, recovery equipment, a vehicle and scheduling software.",
        "Value proposition: why clients choose you, such as safe soft washing, careful work or yearly reminders.",
        "Customer relationships: yearly reminders, before and after photos and quick follow-up.",
        "Customer segments: homeowners, HOAs, storefronts, restaurants and fleets.",
        "Channels: door hangers, online reviews, local search, social media photos and referrals.",
        "Cost structure: equipment, chemicals, fuel, water, insurance, software and marketing.",
        "Revenue streams: house and roof washing, flatwork, commercial contracts and add-ons such as gutter cleaning."
      ]
    },
    {
      "id": "numbers",
      "heading": "The numbers that matter most",
      "paragraphs": [
        "Price from time and costs: estimate how long each job type takes, add chemicals, fuel and equipment wear, and compare with your price. In many regions demand drops in winter, so plan a monthly cash flow.",
        "Include wash water in your costs. Our startup guide cites Ohio EPA, which says power washing wastewater is industrial wastewater that cannot go into storm drains. Rules vary by state and city, so check yours and budget for recovery equipment if you will wash commercial lots."
      ]
    },
    {
      "id": "after",
      "heading": "Turning the plan into a running business",
      "paragraphs": [
        "Once the plan is written, the next steps are registration, a free IRS EIN if you need one, local licenses, wash water rules and insurance. Our guide to starting a pressure washing business covers each step, and our pressure washing software guide compares tools for quotes, scheduling and invoices."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/guides/how-to-start-a-pressure-washing-business",
      "label": "how to start a pressure washing business",
      "text": "For the full startup checklist, see"
    },
    {
      "href": "/by-industry/pressure-washing",
      "label": "pressure washing software",
      "text": "To compare software for your pressure washing business, see"
    },
    {
      "href": "/guides/field-service-quoting-software",
      "label": "quoting software",
      "text": "To send quotes customers can approve online, see"
    }
  ],
  "faqs": [
    {
      "question": "What should a pressure washing business plan include?",
      "answer": "The SBA traditional format includes an executive summary, company description, market analysis, organization and management, service line, marketing and sales, funding request and financial projections. For pressure washing, focus on services, equipment, pricing per job, wash water handling and seasonal cash flow."
    },
    {
      "question": "Do I need a business plan to start a pressure washing business?",
      "answer": "It is not legally required, but it helps you price jobs and plan equipment purchases. The SBA says a lean startup plan can take as little as one hour and is typically one page."
    },
    {
      "question": "Should my plan include wash water rules?",
      "answer": "Yes. Rules on where wash water may go vary by state and city. Ohio EPA, for example, says power washing wastewater cannot go into storm drains. Check your local rules and include recovery equipment costs if needed."
    },
    {
      "question": "Is there a pressure washing business plan template?",
      "answer": "The section table on this page works as a template: copy the SBA section names and fill in each one with the pressure washing points listed."
    }
  ],
  "bottomLineTitle": "Bottom line on a pressure washing business plan",
  "bottomLine": "Start with the SBA lean format. The plan should show your price per job, your costs including chemicals and wash water handling, and how many jobs a week cover them through the slow season.",
  "footerLinks": [
    {
      "href": "/guides/how-to-start-a-pressure-washing-business",
      "label": "Start a pressure washing business"
    },
    {
      "href": "/by-industry/pressure-washing",
      "label": "Pressure washing software"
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
      "name": "Ohio EPA: Mobile Power Washing and Environmental Regulations (June 2025)",
      "url": "https://dam.assets.ohio.gov/image/upload/epa.ohio.gov/Portals/41/sb/publications/powerwash.pdf",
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

export default function PressureWashingBusinessPlanPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
