import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/hvac-business-plan: targets "business plan hvac" (US 1,000/mo, KD 0), plus "hvac business plan" variants; from
 * keyword-research/round2_2026-12-05/page-plan-round2.csv (DataForSEO US data via treg round 2, 2026-12-05).
 * Sources: the SBA business plan page (section names, lean components and format guidance read 2026-12-08)
 * and the BLS page listed for pay. The trade content under each heading is our guidance, not SBA text.
 */

const PATH = '/guides/hvac-business-plan'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "HVAC Business Plan: What to Include, Section by Section (2026)",
  "description": "How to write an HVAC business plan: the SBA plan sections filled in for an HVAC company, a one-page lean version and the service numbers that matter most.",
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
      "name": "HVAC business plan",
      "href": "/guides/hvac-business-plan"
    }
  ],
  "h1Lead": "HVAC business plan",
  "h1Tail": "what to write in each section for an HVAC service company",
  "heroLine": "The plan structure the SBA describes, filled in for an HVAC service company, with a one-page lean version. SBA page checked December 8, 2026.",
  "answer": "An HVAC business plan describes your services, customers, licensing, pricing, technician costs and how you will build recurring maintenance revenue. The SBA describes two formats: a traditional plan with sections such as an executive summary, company description, market analysis, organization and management, service line, marketing and sales, funding request and financial projections, and a one-page lean startup plan. For an HVAC company, the plan should cover the split between service, replacement and maintenance agreements, the licenses and EPA Section 608 certification your team needs, and how many billable calls each technician must run.",
  "tableHeading": "HVAC business plan, section by section",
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
      "include": "Residential or commercial service, replacement or new construction, your service area and a first-year goal, such as maintenance agreements sold"
    },
    {
      "section": "Company description",
      "include": "Your structure, licenses held, EPA Section 608 certification, and what sets you apart, such as same-day service"
    },
    {
      "section": "Market analysis",
      "include": "Homes and businesses in your area, the age of local equipment if you know it, competitors and their pricing approach"
    },
    {
      "section": "Organization and management",
      "include": "Owner, technicians, installers, dispatcher and office roles; hiring plan"
    },
    {
      "section": "Service or product line",
      "include": "Repairs, tune-ups, installs, indoor air quality and maintenance agreements, with what each includes"
    },
    {
      "section": "Marketing and sales",
      "include": "How customers find you (referrals, reviews, local search, builders) and how techs offer maintenance plans on every call"
    },
    {
      "section": "Funding request",
      "include": "Only if borrowing: service vans, tools, recovery equipment and working capital"
    },
    {
      "section": "Financial projections",
      "include": "Average ticket per call, calls per tech per day, labor and vehicle cost per call, maintenance agreement revenue and seasonal swings"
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
      "heading": "One-page lean plan for an HVAC business",
      "paragraphs": [
        "The SBA lists nine components for a lean startup plan. Here is what each means for this trade:"
      ],
      "bullets": [
        "Key partnerships: equipment distributors, a bookkeeper, an insurance agent, builders and property managers, a financing partner for replacements.",
        "Key activities: service calls, installs, tune-ups, dispatch, quotes and collecting payment.",
        "Key resources: licensed and EPA 608 certified technicians, service vans, tools and field service software.",
        "Value proposition: why customers choose you, such as fast response, upfront flat-rate prices or a maintenance plan.",
        "Customer relationships: maintenance agreements with scheduled visits, reminders and follow-up after every call.",
        "Customer segments: homeowners, landlords, small commercial buildings and property managers.",
        "Channels: referrals, online reviews, local search, builder relationships and your website booking form.",
        "Cost structure: technician wages, vans and fuel, parts, tools, insurance, licensing, software and marketing.",
        "Revenue streams: repair calls, replacements, maintenance agreements and indoor air quality add-ons."
      ]
    },
    {
      "id": "numbers",
      "heading": "The numbers that matter most",
      "paragraphs": [
        "HVAC revenue swings with the weather, so plan by month. Estimate calls per technician per day, the average ticket and parts margin, and compare with wages, vehicle and overhead. Maintenance agreements smooth the slow seasons, so set a target for how many you will sell in the first year.",
        "For labor costs, BLS median pay for HVAC mechanics and installers was $61,010 a year in 2025. Check local pay before you plan wages."
      ]
    },
    {
      "id": "after",
      "heading": "Turning the plan into a running business",
      "paragraphs": [
        "Once the plan is written, the next steps are state contractor licensing, EPA Section 608 certification, registration, insurance and equipping a van. Our guide to starting an HVAC business covers each step, and our HVAC software guide compares tools for dispatch and maintenance agreements."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/guides/how-to-start-an-hvac-business",
      "label": "how to start an HVAC business",
      "text": "For the full startup checklist, see"
    },
    {
      "href": "/by-industry/hvac",
      "label": "HVAC software",
      "text": "To compare software for your HVAC company, see"
    },
    {
      "href": "/guides/hvac-maintenance-agreement-software",
      "label": "HVAC maintenance agreement software",
      "text": "To sell and schedule maintenance plans, see"
    }
  ],
  "faqs": [
    {
      "question": "What should an HVAC business plan include?",
      "answer": "The SBA traditional format includes an executive summary, company description, market analysis, organization and management, service line, marketing and sales, funding request and financial projections. For HVAC, focus on licensing, your service mix, technician capacity, average ticket and maintenance agreements."
    },
    {
      "question": "Do I need a business plan to start an HVAC company?",
      "answer": "It is not legally required, but lenders and investors commonly request a traditional plan, according to the SBA. For a one-truck start, a one-page lean plan can be enough."
    },
    {
      "question": "How do I plan for slow HVAC seasons?",
      "answer": "Build a monthly cash flow forecast and set a target for maintenance agreements, which bring customers back for scheduled visits in the spring and fall."
    },
    {
      "question": "Is there an HVAC business plan template?",
      "answer": "The section table on this page works as a template: copy the SBA section names and fill in each one with the HVAC points listed."
    }
  ],
  "bottomLineTitle": "Bottom line on an HVAC business plan",
  "bottomLine": "Use the SBA lean format to start and a traditional plan if you will borrow for vans and equipment. The plan should show how many calls per technician and maintenance agreements cover your costs through the slow months.",
  "footerLinks": [
    {
      "href": "/guides/how-to-start-an-hvac-business",
      "label": "Start an HVAC business"
    },
    {
      "href": "/by-industry/hvac",
      "label": "HVAC software"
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
      "name": "BLS: Heating, air conditioning and refrigeration mechanics and installers",
      "url": "https://www.bls.gov/ooh/installation-maintenance-and-repair/heating-air-conditioning-and-refrigeration-mechanics-and-installers.htm",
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

export default function HvacBusinessPlanPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
