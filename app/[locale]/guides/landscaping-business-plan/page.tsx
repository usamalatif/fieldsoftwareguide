import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/landscaping-business-plan: targets "business plan for landscaping company" (US 1,600/mo, KD 0), plus "landscaping business plan" variants; from
 * keyword-research/round2_2026-12-05/page-plan-round2.csv (DataForSEO US data via treg round 2, 2026-12-05).
 * Sources: the SBA business plan page (section names, lean components and format guidance read 2026-12-08)
 * and the BLS page listed for pay. The trade content under each heading is our guidance, not SBA text.
 */

const PATH = '/guides/landscaping-business-plan'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "Landscaping Business Plan: What to Include, Section by Section (2026)",
  "description": "How to write a landscaping business plan: the SBA plan sections filled in for a lawn and landscape company, a one-page lean version and the numbers to check.",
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
      "name": "Landscaping business plan",
      "href": "/guides/landscaping-business-plan"
    }
  ],
  "h1Lead": "Landscaping business plan",
  "h1Tail": "what to write in each section for a lawn care or landscaping company",
  "heroLine": "The plan structure the SBA describes, filled in for a lawn care or landscaping company, with a one-page lean version. SBA page checked December 8, 2026.",
  "answer": "A landscaping business plan describes your services, customers, service area, prices, crew and equipment costs, and how you will win recurring maintenance accounts. The SBA describes two formats: a traditional plan with sections such as an executive summary, company description, market analysis, organization and management, service line, marketing and sales, funding request and financial projections, and a one-page lean startup plan. For a landscaping company, the plan should show the split between recurring maintenance and one-time installs, your seasonal cash flow, equipment costs and how many weekly accounts each crew needs.",
  "tableHeading": "Landscaping business plan, section by section",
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
      "include": "What you offer (mowing, maintenance, installs, design), where, and your first-year goal, such as a number of weekly maintenance accounts"
    },
    {
      "section": "Company description",
      "include": "Residential or commercial focus, your structure (sole proprietor or LLC), and what sets you apart, such as reliability or design work"
    },
    {
      "section": "Market analysis",
      "include": "Your service area, neighborhoods or property types you target, local competitors and what they charge"
    },
    {
      "section": "Organization and management",
      "include": "Who runs crews, estimates, scheduling and billing; seasonal hiring plans"
    },
    {
      "section": "Service or product line",
      "include": "Mowing, fertilization, cleanups, mulch, planting, hardscape and design, with what each includes and any work that needs a license in your state"
    },
    {
      "section": "Marketing and sales",
      "include": "How customers find you (referrals, yard signs, reviews, local search) and how you turn one-time jobs into maintenance contracts"
    },
    {
      "section": "Funding request",
      "include": "Only if borrowing: mowers, trailer, truck, and working capital for the slow season"
    },
    {
      "section": "Financial projections",
      "include": "Price per visit or per season, crew hours and equipment cost per visit, monthly fixed costs, and a month-by-month cash flow for the off-season"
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
      "heading": "One-page lean plan for a landscaping business",
      "paragraphs": [
        "The SBA lists nine components for a lean startup plan. Here is what each means for this trade:"
      ],
      "bullets": [
        "Key partnerships: equipment dealers, nurseries and material yards, a bookkeeper, an insurance agent, property managers.",
        "Key activities: mowing and maintenance routes, estimates, installs, equipment upkeep and billing.",
        "Key resources: crews, mowers and trailers, a truck, and route and invoicing software.",
        "Value proposition: why clients choose you, such as the same crew each week, on-time visits or design skills.",
        "Customer relationships: seasonal contracts, visit reminders and quick follow-up on complaints.",
        "Customer segments: homeowners, HOAs, commercial properties and property managers.",
        "Channels: referrals, yard signs, online reviews, local search and a website quote form.",
        "Cost structure: labor, fuel, equipment payments and repairs, materials, insurance, software and marketing.",
        "Revenue streams: weekly maintenance contracts, seasonal services such as aeration and cleanups, and install projects."
      ]
    },
    {
      "id": "numbers",
      "heading": "The numbers that matter most",
      "paragraphs": [
        "The financial section decides whether the plan works. Time each type of visit, multiply crew hours by labor cost, add fuel, equipment wear and materials, and compare with your price. Because most landscaping revenue is seasonal in many regions, build a month-by-month cash flow and plan how to cover winter months, for example with snow removal, holiday lighting or prepaid contracts.",
        "For labor costs, BLS reports a median wage of $19.27 an hour for grounds maintenance workers in May 2025, and $18.82 an hour for landscaping and groundskeeping workers. Check local pay before you set wages. BLS also notes that most states require licensing for workers who apply pesticides, so plan for that cost if you will offer weed or pest treatments."
      ]
    },
    {
      "id": "after",
      "heading": "Turning the plan into a running business",
      "paragraphs": [
        "Once the plan is written, the next steps are registration, a free IRS EIN if you need one, local licenses and insurance. Our guide to starting a lawn care business covers each step, and our landscaping software guide compares tools for routes, recurring billing and estimates."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/guides/how-to-start-a-lawn-care-business",
      "label": "how to start a lawn care business",
      "text": "For the full startup checklist, see"
    },
    {
      "href": "/by-industry/landscaping",
      "label": "landscaping software",
      "text": "To compare software for your landscaping company, see"
    },
    {
      "href": "/guides/landscaping-estimating-software",
      "label": "landscaping estimating software",
      "text": "To price installs and maintenance accurately, see"
    }
  ],
  "faqs": [
    {
      "question": "What should a landscaping business plan include?",
      "answer": "The SBA traditional format includes an executive summary, company description, market analysis, organization and management, service line, marketing and sales, funding request and financial projections. For landscaping, focus on your service mix, pricing per visit, crew and equipment costs and a month-by-month cash flow."
    },
    {
      "question": "Do I need a business plan to start a landscaping business?",
      "answer": "It is not legally required, but it helps you set prices and plan for slow months. The SBA says a lean startup plan can take as little as one hour and is typically one page."
    },
    {
      "question": "How do I plan for the off-season?",
      "answer": "Build a monthly cash flow forecast. Many landscaping companies add winter services such as snow removal or holiday lighting, or sell prepaid seasonal contracts, to even out income."
    },
    {
      "question": "Is there a landscaping business plan template?",
      "answer": "The section table on this page works as a template: copy the SBA section names and fill in each one with the landscaping points listed."
    }
  ],
  "bottomLineTitle": "Bottom line on a landscaping business plan",
  "bottomLine": "Start with the SBA lean format and expand to a traditional plan if you will borrow for equipment. The plan should answer one question clearly: how many recurring accounts at what price cover your crew, equipment and the slow months.",
  "footerLinks": [
    {
      "href": "/guides/how-to-start-a-lawn-care-business",
      "label": "Start a lawn care business"
    },
    {
      "href": "/by-industry/landscaping",
      "label": "Landscaping software"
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
      "name": "BLS: Grounds maintenance workers",
      "url": "https://www.bls.gov/ooh/building-and-grounds-cleaning/grounds-maintenance-workers.htm",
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

export default function LandscapingBusinessPlanPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
