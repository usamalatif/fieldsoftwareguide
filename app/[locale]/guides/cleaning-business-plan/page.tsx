import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/cleaning-business-plan: targets "cleaning business plan", "house cleaning service business
 * plan" and variants (DataForSEO US 2,400/mo each, KD 0); treg keyword research round 2, 2026-12-05.
 * Sources: the SBA business plan page (section headings and lean plan components as read 2026-12-05) and
 * the BLS janitors page. The cleaning content under each heading is our guidance, not SBA text.
 * 2026-12-12 (MERGE-DAY): AdSense review. The SBA plan-format paragraphs repeated word for word across the trade business plans moved to /guides/how-to-start-a-field-service-business; this page keeps its trade sections and links there. No new facts.
 */

const PATH = '/guides/cleaning-business-plan'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "Cleaning Business Plan: What to Include, Section by Section (2026)",
  "description": "How to write a cleaning business plan: the SBA plan sections, what to put in each for a house or commercial cleaning company, plus a one-page lean version.",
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
      "name": "Cleaning business plan",
      "href": "/guides/cleaning-business-plan"
    }
  ],
  "h1Lead": "Cleaning business plan",
  "h1Tail": "what to write in each section for a cleaning company",
  "heroLine": "The plan structure the SBA describes, filled in for a house or commercial cleaning business, with a one-page lean version, checked December 5, 2026.",
  "answer": "A cleaning business plan describes your services, clients, prices, costs and how you will win and keep customers. For a cleaning company, the plan should state residential or commercial focus, service area, pricing method, labor cost per clean, supplies and insurance, and how many recurring clients you need to break even.",
  "tableHeading": "Cleaning business plan, section by section",
  "tableNote": "Section names from the SBA business plan page, checked December 5, 2026. What to include for a cleaning business is our guidance.",
  "columns": [
    {
      "key": "section",
      "label": "Section (SBA)"
    },
    {
      "key": "include",
      "label": "What to include for a cleaning business"
    }
  ],
  "rows": [
    {
      "section": "Executive summary",
      "include": "What you clean, for whom, where, and your main goal for the first year (for example, a number of recurring clients)"
    },
    {
      "section": "Company description",
      "include": "Residential or commercial focus, the problem you solve, your structure (sole proprietor or LLC) and what makes you different"
    },
    {
      "section": "Market analysis",
      "include": "Your service area, the homes or businesses in it, local competitors and what they charge"
    },
    {
      "section": "Organization and management",
      "include": "Who does what: owner, cleaners, scheduling and quality checks; employees or contractors"
    },
    {
      "section": "Service or product line",
      "include": "Standard, deep, move-in and move-out, office or post-construction cleans, with what each includes"
    },
    {
      "section": "Marketing and sales",
      "include": "How clients find you (referrals, reviews, local search, door hangers) and how you turn quotes into recurring bookings"
    },
    {
      "section": "Funding request",
      "include": "Only if you are borrowing: how much, for what (supplies, vehicle, insurance) and over what period"
    },
    {
      "section": "Financial projections",
      "include": "Price per clean, labor and supply cost per clean, monthly fixed costs and the number of recurring clients you need to break even"
    }
  ],
  "sections": [
    {
      "id": "formats",
      "heading": "Traditional or lean plan?",
      "paragraphs": [
        "For a solo or small-crew cleaning start, the one-page lean plan below is usually enough. Write the full traditional plan if you will borrow, for example for supplies, a vehicle and insurance, since the SBA says lenders and investors commonly ask for that format."
      ],
      "more": {
        "text": "The SBA’s description of both formats and all its sections is in our",
        "href": "/guides/how-to-start-a-field-service-business",
        "label": "guide to starting a field service business"
      }
    },
    {
      "id": "lean",
      "heading": "One-page lean plan for a cleaning business",
      "paragraphs": [
        "The SBA’s nine lean plan components, filled in for a cleaning company:"
      ],
      "bullets": [
        "Key partnerships: supply vendors, a bookkeeper, your insurance agent, property managers or realtors who refer move-out cleans.",
        "Key activities: cleaning, quoting, scheduling, quality checks and collecting payment.",
        "Key resources: your cleaners, supplies, vehicle and scheduling software.",
        "Value proposition: why clients choose you, such as reliability, the same cleaner each visit or eco-friendly products.",
        "Customer relationships: recurring schedules, reminders and a way to handle complaints quickly.",
        "Customer segments: busy households, move-in and move-out clients, small offices.",
        "Channels: referrals, online reviews, local search and your website booking form.",
        "Cost structure: labor, supplies, fuel, insurance, software and marketing.",
        "Revenue streams: recurring cleans, one-time deep cleans and add-ons such as inside ovens or windows."
      ]
    },
    {
      "id": "numbers",
      "heading": "The numbers that matter most",
      "paragraphs": [
        "The financial section is where a cleaning plan proves itself. Estimate how long each type of clean takes, multiply by your labor cost, add supplies and travel, and compare with your price. Then add monthly fixed costs (insurance, software, phone, marketing) and work out how many recurring clients cover them. For labor costs, BLS median pay for janitors and building cleaners was $17.71 an hour in 2025, a figure that excludes maids and housekeeping cleaners; check local pay before you plan wages."
      ]
    },
    {
      "id": "after",
      "heading": "Turning the plan into a running business",
      "paragraphs": [
        "Once the plan is written, the next steps are registration, a free IRS EIN if you need one, local licenses and insurance. Our guide to starting a cleaning business covers each step, and our cleaning software guide compares tools for quoting, recurring schedules and invoicing."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/guides/how-to-start-a-cleaning-business",
      "label": "how to start a cleaning business",
      "text": "For the full startup checklist, see"
    },
    {
      "href": "/by-industry/cleaning",
      "label": "cleaning business software",
      "text": "To compare software for your cleaning company, see"
    },
    {
      "href": "/guides/recurring-billing-software-for-service-businesses",
      "label": "recurring billing software",
      "text": "To bill recurring clients automatically, see"
    }
  ],
  "faqs": [
    {
      "question": "What should a cleaning business plan include?",
      "answer": "The SBA’s traditional format includes an executive summary, company description, market analysis, organization and management, service line, marketing and sales, funding request and financial projections. For cleaning, focus on your service area, services, pricing, labor cost per clean and how many recurring clients you need."
    },
    {
      "question": "Do I need a business plan to start a cleaning business?",
      "answer": "It is not legally required, but a short plan helps you set prices and see how many clients you need. The SBA says a lean startup plan can take as little as one hour and is typically one page."
    },
    {
      "question": "How do I write a house cleaning business plan?",
      "answer": "Start with a one-page lean plan: your customers, services, channels, costs and revenue. Then add detail on pricing and the number of recurring clients you need to break even, especially if you will borrow money."
    },
    {
      "question": "Is there a cleaning business plan template?",
      "answer": "The section table on this page works as a template: copy the SBA section names and fill in each with the cleaning-specific points listed."
    }
  ],
  "bottomLineTitle": "Bottom line on a cleaning business plan",
  "bottomLine": "Use the SBA’s lean format to start and the traditional format if you will borrow. Whichever you choose, the plan should answer one question clearly: how many recurring clients at what price cover your labor, supplies and fixed costs.",
  "footerLinks": [
    {
      "href": "/guides/how-to-start-a-cleaning-business",
      "label": "Start a cleaning business"
    },
    {
      "href": "/by-industry/cleaning",
      "label": "Cleaning software"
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
      "checked": "2026-12-05"
    },
    {
      "name": "BLS: Janitors and building cleaners",
      "url": "https://www.bls.gov/ooh/building-and-grounds-cleaning/janitors-and-building-cleaners.htm",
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

export default function CleaningBusinessPlanPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
