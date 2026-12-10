import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/how-to-start-a-pool-cleaning-business: targets "pool cleaning business" (US 320/mo, KD 0) and "how to
 * start a pool cleaning business" variants; from keyword-research/round2_2026-12-05/page-plan-round2.csv (DataForSEO US data via treg round 2, 2026-12-05).
 * Sources: SBA business plan page (read 2026-12-08); SBA and IRS pages (read 2026-12-05). Pool service and
 * chemical licensing is not described (varies by state and county). Not legal or tax advice.
 */

const PATH = '/guides/how-to-start-a-pool-cleaning-business'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "How to Start a Pool Cleaning Business (2026): 9 Steps",
  "description": "How to start a pool cleaning business: services, registration, EIN, licenses, insurance, equipment, route pricing and software for weekly pool routes.",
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
      "name": "How to start a pool cleaning business",
      "href": "/guides/how-to-start-a-pool-cleaning-business"
    }
  ],
  "h1Lead": "How to start a pool cleaning business",
  "h1Tail": "the steps from your first route to a full week",
  "heroLine": "Planning, registration, licenses and insurance from the SBA and IRS, plus the equipment and software that run weekly pool routes. SBA plan page checked December 8, 2026.",
  "answer": "To start a pool cleaning business, decide which services you offer, such as weekly cleaning, chemical balancing, openings and closings or equipment repair, and write a short business plan. Choose a structure, register, get a free EIN from the IRS, check state and county licensing for pool service and chemical handling, and buy liability insurance. Then equip a vehicle, price recurring routes from your time and chemical costs, and use route software for schedules, service notes and billing.",
  "tableHeading": "Pool cleaning business startup checklist",
  "tableNote": "From SBA and IRS pages, checked December 5 and 8, 2026. General information, not legal or tax advice; rules vary by state, county and city.",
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
      "step": "1. Services",
      "what": "Weekly cleaning, chemicals, openings and closings, repairs",
      "where": "Your local market"
    },
    {
      "step": "2. Business plan",
      "what": "Traditional plan or one-page lean plan",
      "where": "SBA business plan guide"
    },
    {
      "step": "3. Structure and registration",
      "what": "Sole proprietor or LLC; DBA if you use one",
      "where": "SBA; Secretary of State"
    },
    {
      "step": "4. EIN",
      "what": "Free from the IRS",
      "where": "IRS EIN page"
    },
    {
      "step": "5. Licenses",
      "what": "Business licenses; any pool service or chemical license your state or county requires",
      "where": "SBA; state and county"
    },
    {
      "step": "6. Insurance",
      "what": "Liability quotes; employers have required coverage",
      "where": "SBA insurance guide; a licensed agent"
    },
    {
      "step": "7. Equipment",
      "what": "Test kit, pole, brushes, net, vacuum, chemical storage",
      "where": "Your own list"
    },
    {
      "step": "8. Pricing",
      "what": "Monthly route price from time, drive and chemicals",
      "where": "Your own numbers"
    },
    {
      "step": "9. Route software",
      "what": "Routes, service notes, chemical readings, billing",
      "where": "Our pool service software guide"
    }
  ],
  "sections": [
    {
      "id": "services",
      "heading": "Step 1: Choose your services",
      "paragraphs": [
        "Most pool cleaning businesses are built on weekly or biweekly route service: skimming, brushing, vacuuming, emptying baskets, testing water and adding chemicals. Add-ons include filter cleaning, openings and closings in seasonal climates, green pool cleanups and equipment repair. Decide whether you will include chemicals in your price or bill them separately."
      ]
    },
    {
      "id": "setup",
      "heading": "Steps 2 to 6: Plan, register, license and insure",
      "paragraphs": [
        "The SBA describes two formats. A traditional plan uses a standard structure and goes into detail in each section; a lean startup plan is typically one page and can take as little as an hour. A lean plan that covers your services, customers, costs and revenue is enough to start, and a traditional plan helps if you will ask a lender for money.",
        "The SBA says that if you do business as yourself under your legal name, you will not need to register anywhere, and that most states require you to register a DBA (“doing business as”) name if you use one. LLCs and corporations register with the state where they do business. Which structure suits you depends on liability and taxes, so ask an accountant or attorney.",
        "The IRS says you never have to pay a fee for an Employer Identification Number and that you can get one online directly from the IRS in minutes. It says you generally need an EIN to hire employees, operate a partnership or corporation, or pay certain taxes.",
        "The SBA says states regulate a broader range of activities than the federal government and suggests checking your Secretary of State’s website, plus county and city rules, for the licenses and permits you need. Some licenses must be renewed, so note expiration dates. For pool service, also ask your state and county whether pool contractors or anyone handling pool chemicals needs a license or certification; rules differ by location.",
        "The SBA lists general liability insurance for claims such as bodily injury and property damage, which matters when you work in other people’s homes and buildings. It says the federal government requires every business with employees to carry workers’ compensation, unemployment and disability insurance, and that some states require more. Get quotes from a licensed agent."
      ]
    },
    {
      "id": "equipment",
      "heading": "Step 7: Equipment",
      "paragraphs": [
        "A basic route kit fits in a truck or van:"
      ],
      "bullets": [
        "Water test kit or test strips and a log of readings.",
        "Telescopic pole, wall and tile brushes, leaf net and skimmer.",
        "Vacuum head and hose, or a portable pool vacuum.",
        "Chemicals stored and transported as the manufacturer labels say.",
        "Gloves and eye protection for chemical handling.",
        "Basic tools and spare parts such as O-rings and gaskets if you will do repairs."
      ]
    },
    {
      "id": "pricing",
      "heading": "Step 8: Pricing your routes",
      "paragraphs": [
        "Route businesses earn money on density. Time a typical visit, add drive time between pools and chemical cost per visit, and set a monthly price that covers them plus overhead. Pools close together on one day of the week make the route profitable; scattered pools eat margin in drive time."
      ]
    },
    {
      "id": "software",
      "heading": "Step 9: Route software",
      "paragraphs": [
        "Pool service software builds weekly routes, records chemical readings and photos at each visit and bills customers automatically. Our pool service software guide compares the options."
      ],
      "bullets": [
        "Recurring weekly or biweekly routes.",
        "Chemical readings and service notes per pool.",
        "Photos and visit reports emailed to customers.",
        "Monthly autopay billing."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/by-industry/pool-service",
      "label": "pool service software",
      "text": "To compare software for pool routes, see"
    },
    {
      "href": "/guides/route-optimization-software",
      "label": "route optimization software",
      "text": "To cut drive time between pools, see"
    },
    {
      "href": "/guides/recurring-billing-software-for-service-businesses",
      "label": "recurring billing software",
      "text": "To bill route customers automatically, see"
    }
  ],
  "faqs": [
    {
      "question": "Do I need a license to start a pool cleaning business?",
      "answer": "You will usually need a general business license, and some states or counties also license pool contractors or require certification for handling pool chemicals. Rules vary, so check with your state and county before you start."
    },
    {
      "question": "How much should I charge for weekly pool cleaning?",
      "answer": "Set a monthly price from your own costs: time per visit, drive time between pools, chemicals and overhead. Check what local services charge, and decide whether chemicals are included."
    },
    {
      "question": "What equipment do I need to start?",
      "answer": "A water test kit, telescopic pole, brushes, leaf net, vacuum head and hose, safe chemical storage, gloves and eye protection, plus a vehicle to carry it all."
    },
    {
      "question": "Do I need an LLC to start a pool cleaning business?",
      "answer": "Not necessarily. The SBA says doing business under your own legal name needs no registration, while LLCs register with the state. Ask an accountant or attorney which structure fits."
    },
    {
      "question": "What software do pool cleaning businesses use?",
      "answer": "Pool service route software for schedules, chemical readings, service reports and recurring billing. Our pool service software guide compares the options."
    }
  ],
  "bottomLineTitle": "Bottom line on starting a pool cleaning business",
  "bottomLine": "Choose your services, plan, register, check state and county licensing and insure. Then build dense weekly routes, price from time, drive and chemicals, and run routes and billing in software.",
  "footerLinks": [
    {
      "href": "/by-industry/pool-service",
      "label": "Pool service software"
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
      "checked": "2026-12-08"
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

export default function HowToStartAPoolCleaningBusinessPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
