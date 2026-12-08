import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/window-cleaning-business-plan: targets "business plan for window cleaning" (US 90/mo, KD not given); from
 * keyword-research/round2_2026-12-05/page-plan-round2.csv (DataForSEO US data via treg round 2, 2026-12-05).
 * Sources: the SBA business plan page (section names, lean components and format guidance read 2026-12-08) and the SBA business insurance page (read 2026-12-05).
 * The trade content under each heading is our guidance, not SBA text.
 */

const PATH = '/guides/window-cleaning-business-plan'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "Window Cleaning Business Plan: What to Include, Section by Section",
  "description": "How to write a window cleaning business plan: the SBA plan sections filled in for a window cleaning company, a one-page lean version and the route numbers.",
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
      "name": "Window cleaning business plan",
      "href": "/guides/window-cleaning-business-plan"
    }
  ],
  "h1Lead": "Window cleaning business plan",
  "h1Tail": "what to write in each section for a window cleaning business",
  "heroLine": "The plan structure the SBA describes, filled in for a window cleaning business, with a one-page lean version. SBA page checked December 8, 2026.",
  "answer": "A window cleaning business plan describes your services, customers, pricing, equipment and how you will build repeat routes. The SBA describes two formats: a traditional plan with sections such as an executive summary, company description, market analysis, organization and management, service line, marketing and sales, funding request and financial projections, and a one-page lean startup plan. For window cleaning, the plan should show the split between residential jobs and recurring storefront routes, how you price (per window, per pane or per visit), the height of work you will take on and the insurance that ladder and high work needs.",
  "tableHeading": "Window cleaning business plan, section by section",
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
      "include": "Residential, storefront or commercial work, your service area and a first-year goal, such as storefront accounts on a monthly route"
    },
    {
      "section": "Company description",
      "include": "Your structure and what sets you apart, such as water-fed pole cleaning, screen and track cleaning or reliable monthly visits"
    },
    {
      "section": "Market analysis",
      "include": "Homes and storefront streets in your area, office buildings, competitors and their pricing approach"
    },
    {
      "section": "Organization and management",
      "include": "Who cleans, quotes and schedules; when you would add a second cleaner or crew"
    },
    {
      "section": "Service or product line",
      "include": "Interior and exterior windows, screens and tracks, storefront routes, gutters or pressure washing add-ons, with what each includes and the heights you will work at"
    },
    {
      "section": "Marketing and sales",
      "include": "How customers find you (referrals, reviews, local search, walking storefront streets) and how you turn one-time cleans into recurring visits"
    },
    {
      "section": "Funding request",
      "include": "Only if borrowing: vehicle, ladders, water-fed pole system and working capital"
    },
    {
      "section": "Financial projections",
      "include": "Price per window or per visit, jobs per day, route stops, labor, equipment, insurance and seasonal swings"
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
      "heading": "One-page lean plan for a window cleaning business",
      "paragraphs": [
        "The SBA lists nine components for a lean startup plan. Here is what each means for this trade:"
      ],
      "bullets": [
        "Key partnerships: a supply store for squeegees and water-fed pole systems, a bookkeeper, an insurance agent and property managers.",
        "Key activities: residential jobs, storefront routes, quoting, scheduling and billing.",
        "Key resources: cleaners, ladders and water-fed pole equipment, a vehicle, and scheduling and invoicing software.",
        "Value proposition: why customers choose you, such as streak-free results, punctual monthly visits or careful work inside homes.",
        "Customer relationships: recurring storefront visits, seasonal reminders for homeowners and quick follow-up on missed spots.",
        "Customer segments: homeowners, storefronts, restaurants, offices and property managers.",
        "Channels: referrals, online reviews, local search, door-to-door storefront visits and your website quote form.",
        "Cost structure: labor, fuel, ladders and pole systems, cleaning supplies, insurance, software and marketing.",
        "Revenue streams: recurring storefront routes, residential cleans, screen and track cleaning and add-on services."
      ]
    },
    {
      "id": "numbers",
      "heading": "The numbers that matter most",
      "paragraphs": [
        "Window cleaning pays on route density and repeat work. Time typical homes and storefronts, add drive time, and compare with your price. Storefront routes bring small but steady monthly payments; residential jobs bring larger one-time tickets, often in spring and fall.",
        "Budget for insurance from the start. The SBA lists general liability insurance for claims such as bodily injury and property damage, and work on ladders around customers’ property makes this cover important. Get quotes from a licensed agent before you price jobs."
      ]
    },
    {
      "id": "after",
      "heading": "Turning the plan into a running business",
      "paragraphs": [
        "Once the plan is written, the next steps are registration, a free IRS EIN if you need one, local licenses and insurance. Our guide to starting a window cleaning business covers each step, and our window cleaning software guide compares tools for routes and recurring billing."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/guides/how-to-start-a-window-cleaning-business",
      "label": "how to start a window cleaning business",
      "text": "For the full startup checklist, see"
    },
    {
      "href": "/by-industry/window-cleaning",
      "label": "window cleaning software",
      "text": "To compare software for your window cleaning company, see"
    },
    {
      "href": "/guides/recurring-billing-software-for-service-businesses",
      "label": "recurring billing software",
      "text": "To bill route customers automatically, see"
    }
  ],
  "faqs": [
    {
      "question": "What should a window cleaning business plan include?",
      "answer": "The SBA traditional format includes an executive summary, company description, market analysis, organization and management, service line, marketing and sales, funding request and financial projections. For window cleaning, focus on route density, pricing per window or per visit, equipment and insurance."
    },
    {
      "question": "Do I need a business plan for a small window cleaning business?",
      "answer": "It is not legally required, but it helps you set prices. The SBA says a lean startup plan can take as little as one hour and is typically one page."
    },
    {
      "question": "How should I price window cleaning in my plan?",
      "answer": "Common approaches are per window, per pane or per visit for storefront routes. Time your jobs, add drive time and costs, and check what local companies charge."
    },
    {
      "question": "Is there a window cleaning business plan template?",
      "answer": "The section table on this page works as a template: copy the SBA section names and fill in each one with the window cleaning points listed."
    }
  ],
  "bottomLineTitle": "Bottom line on a window cleaning business plan",
  "bottomLine": "Use the lean format to start, price from your own job times and build recurring storefront routes for steady income. Put insurance in the plan before your first ladder job.",
  "footerLinks": [
    {
      "href": "/guides/how-to-start-a-window-cleaning-business",
      "label": "Start a window cleaning business"
    },
    {
      "href": "/by-industry/window-cleaning",
      "label": "Window cleaning software"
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
      "name": "SBA: Get business insurance",
      "url": "https://www.sba.gov/business-guide/launch-your-business/get-business-insurance",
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

export default function WindowCleaningBusinessPlanPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
