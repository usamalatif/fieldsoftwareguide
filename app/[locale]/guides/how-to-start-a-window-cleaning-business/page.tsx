import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/how-to-start-a-window-cleaning-business: targets "how to start a window cleaning business"
 * and variants (DataForSEO US 390/mo each, KD 0) and "window cleaning business" (1,300, KD 26); treg
 * keyword research round 2, 2026-12-05. Sources: SBA and IRS pages, read 2026-12-05. OSHA pages returned
 * 403, so no workplace safety rule is stated. Not legal or tax advice.
 */

const PATH = '/guides/how-to-start-a-window-cleaning-business'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "How to Start a Window Cleaning Business (2026): 9 Steps",
  "description": "How to start a window cleaning business: residential or storefront routes, plan, registration, EIN, licenses, insurance, equipment, pricing and software.",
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
      "name": "How to start a window cleaning business",
      "href": "/guides/how-to-start-a-window-cleaning-business"
    }
  ],
  "h1Lead": "How to start a window cleaning business",
  "h1Tail": "9 steps from your first storefront to a recurring route",
  "heroLine": "Registration, tax ID, licenses and insurance, from the SBA and IRS, checked December 5, 2026, plus equipment, pricing and the software that runs recurring routes.",
  "answer": "To start a window cleaning business, choose residential homes, storefront routes or both, write a short plan, pick a structure and name, register if required and get a free EIN from the IRS if you need one. Check state, county and city licenses, and get liability insurance that covers ladder and height work. Then buy equipment for the work you chose, price per window, per visit or by the hour from your real costs, and use field service software for quotes, recurring routes and invoices.",
  "tableHeading": "Window cleaning startup checklist",
  "tableNote": "From SBA and IRS pages, checked December 5, 2026. General information, not legal or tax advice; rules vary by state, county and city.",
  "columns": [
    {
      "key": "step",
      "label": "Step"
    },
    {
      "key": "what",
      "label": "What to do"
    },
    {
      "key": "where",
      "label": "Where to check"
    }
  ],
  "rows": [
    {
      "step": "1. Residential or storefront",
      "what": "Choose homes, storefront routes or both, and your area",
      "where": "Local demand"
    },
    {
      "step": "2. Business plan",
      "what": "Traditional plan or one-page lean plan",
      "where": "SBA business plan guide"
    },
    {
      "step": "3. Structure and registration",
      "what": "Sole proprietor or LLC; register a DBA or entity",
      "where": "SBA; Secretary of State"
    },
    {
      "step": "4. EIN",
      "what": "Apply online with the IRS; it is free",
      "where": "IRS EIN page"
    },
    {
      "step": "5. Licenses and permits",
      "what": "Check state, county and city licenses",
      "where": "SBA; city hall"
    },
    {
      "step": "6. Insurance",
      "what": "Liability quotes that cover ladder and height work; employers have required coverage",
      "where": "SBA insurance guide; a licensed agent"
    },
    {
      "step": "7. Equipment and safety",
      "what": "Squeegees, applicators, ladders or water-fed poles, and a plan for working at height",
      "where": "Your services; workplace safety rules"
    },
    {
      "step": "8. Pricing",
      "what": "Per window, per visit or hourly, from your costs",
      "where": "Your own numbers"
    },
    {
      "step": "9. Customers and software",
      "what": "Quotes, recurring routes and invoices",
      "where": "Our window cleaning software guide"
    }
  ],
  "sections": [
    {
      "id": "services",
      "heading": "Step 1: Homes, storefronts or both",
      "paragraphs": [
        "Residential window cleaning is quoted per home and booked a few times a year. Storefront work is a route: the same shops every week, two weeks or month, with small tickets that add up. Storefront routes repeat on a schedule, which can steady your income while you build a residential base. High-rise work needs specialized training and equipment and is beyond this guide."
      ]
    },
    {
      "id": "setup",
      "heading": "Steps 2 to 5: Plan, register and license",
      "paragraphs": [
        "The SBA describes two formats. A traditional plan uses a standard structure and goes into detail in each section; a lean startup plan is typically one page and can take as little as an hour. A lean plan that covers your services, customers, costs and revenue is enough to start, and a traditional plan helps if you will ask a lender for money.",
        "The SBA says that if you do business as yourself under your legal name, you will not need to register anywhere, and that most states require you to register a DBA (“doing business as”) name if you use one. LLCs and corporations register with the state where they do business. Which structure suits you depends on liability and taxes, so ask an accountant or attorney.",
        "The IRS says you never have to pay a fee for an Employer Identification Number and that you can get one online directly from the IRS in minutes. It says you generally need an EIN to hire employees, operate a partnership or corporation, or pay certain taxes.",
        "The SBA says states regulate a broader range of activities than the federal government and suggests checking your Secretary of State’s website, plus county and city rules, for the licenses and permits you need. Some licenses must be renewed, so note expiration dates."
      ]
    },
    {
      "id": "insurance",
      "heading": "Step 6: Insurance",
      "paragraphs": [
        "The SBA lists general liability insurance for claims such as bodily injury and property damage, which matters when you work in other people’s homes and buildings. It says the federal government requires every business with employees to carry workers’ compensation, unemployment and disability insurance, and that some states require more. Get quotes from a licensed agent.",
        "Tell your agent about ladder work and the heights you will work at, since that affects what coverage you need."
      ]
    },
    {
      "id": "equipment",
      "heading": "Steps 7 and 8: Equipment, safety and pricing",
      "paragraphs": [
        "Buy for the work you chose: squeegees and channels, applicators, scrapers, towels, buckets and extension poles, plus ladders or a water-fed pole system for upper floors. Plan how you will work safely at height before you take second-story jobs, and check federal and state workplace safety rules before you hire anyone.",
        "Price per window, per pane, per visit for storefronts or by the hour, from your real costs: labor, equipment, insurance and drive time. Track how long each home and route stop takes so your prices stay accurate."
      ]
    },
    {
      "id": "software",
      "heading": "Step 9: Customers and software",
      "paragraphs": [
        "Window cleaning combines one-off residential quotes with recurring storefront routes, so software that handles both, plus fast invoicing, helps most. Our window cleaning software guide compares the options."
      ],
      "bullets": [
        "Quotes customers approve online.",
        "Recurring storefront routes that repeat automatically.",
        "Route planning to cut drive time between stops.",
        "Invoices and card payments after each visit or monthly."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/by-industry/window-cleaning",
      "label": "window cleaning software",
      "text": "To compare software for your business, see"
    },
    {
      "href": "/guides/route-optimization-software",
      "label": "route optimization software",
      "text": "To plan storefront routes, see"
    },
    {
      "href": "/guides/how-to-start-a-pressure-washing-business",
      "label": "how to start a pressure washing business",
      "text": "If you will add exterior washing, see"
    }
  ],
  "faqs": [
    {
      "question": "Do I need a license to start a window cleaning business?",
      "answer": "It depends on your state, county and city. The SBA suggests checking your Secretary of State’s website and local rules, including whether you need a general business license."
    },
    {
      "question": "What equipment do I need to start a window cleaning business?",
      "answer": "Squeegees and channels, applicators, scrapers, towels, buckets and extension poles, plus ladders or a water-fed pole system for upper floors, and a vehicle to carry them."
    },
    {
      "question": "How should I price window cleaning?",
      "answer": "Per window or pane for homes, per visit for storefront routes, or by the hour. Whichever you choose, base it on your real costs and track how long each job takes."
    },
    {
      "question": "What insurance does a window cleaning business need?",
      "answer": "The SBA lists general liability insurance for claims such as bodily injury and property damage, and says businesses with employees must carry workers’ compensation, unemployment and disability insurance. Tell your agent about ladder and height work."
    },
    {
      "question": "What software do window cleaners use?",
      "answer": "Field service software for quotes, recurring routes, scheduling and invoices. Our window cleaning software guide compares the options."
    }
  ],
  "bottomLineTitle": "Bottom line on starting a window cleaning business",
  "bottomLine": "Start with homes or a storefront route, plan, register, license and insure for ladder work, and plan for safety at height. Price from your costs and run recurring routes and invoices in software from the start.",
  "footerLinks": [
    {
      "href": "/by-industry/window-cleaning",
      "label": "Window cleaning software"
    },
    {
      "href": "/guides/route-optimization-software",
      "label": "Route optimization"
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
      "name": "SBA: Register your business",
      "url": "https://www.sba.gov/business-guide/launch-your-business/register-your-business",
      "checked": "2026-12-05"
    },
    {
      "name": "SBA: Apply for licenses and permits",
      "url": "https://www.sba.gov/business-guide/launch-your-business/apply-licenses-permits",
      "checked": "2026-12-05"
    },
    {
      "name": "SBA: Get business insurance",
      "url": "https://www.sba.gov/business-guide/launch-your-business/get-business-insurance",
      "checked": "2026-12-05"
    },
    {
      "name": "IRS: Get an Employer Identification Number",
      "url": "https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number",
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

export default function HowToStartAWindowCleaningBusinessPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
