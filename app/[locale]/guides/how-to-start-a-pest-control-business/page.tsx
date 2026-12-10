import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/how-to-start-a-pest-control-business: targets "how to start a pest control business" and
 * variants (DataForSEO US 480/mo, KD 0 to 2) and "pest control business" (1,300, KD 0); treg keyword
 * research round 2, 2026-12-05. Sources: SBA and IRS pages, the BLS pest control workers page and EPA
 * applicator certification page, read 2026-12-05. Not legal or tax advice.
 */

const PATH = '/guides/how-to-start-a-pest-control-business'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "How to Start a Pest Control Business (2026): Licenses and Steps",
  "description": "How to start a pest control business: state pesticide license, applicator certification, registration, EIN, insurance, equipment, pricing and software.",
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
      "name": "How to start a pest control business",
      "href": "/guides/how-to-start-a-pest-control-business"
    }
  ],
  "h1Lead": "How to start a pest control business",
  "h1Tail": "licensing, certification and 9 steps to your first route",
  "heroLine": "Licensing, pesticide certification, registration and insurance, from BLS, EPA, the SBA and IRS, checked December 5, 2026, plus the software that runs recurring routes.",
  "answer": "To start a pest control business, get licensed first: BLS says state laws require pest control workers to be licensed, usually after training and an exam, and EPA says anyone who applies restricted use pesticides must be certified through the state. Then write a business plan, choose a structure, register, get a free EIN from the IRS and get liability insurance. Equip a vehicle, set prices for one-time and recurring service, and use field service software for routes, recurring visits and the treatment records your state requires.",
  "tableHeading": "Pest control business startup checklist",
  "tableNote": "From BLS, EPA, SBA and IRS pages, checked December 5, 2026. General information, not legal or tax advice; rules vary by state, county and city.",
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
      "step": "1. Training and license",
      "what": "Complete training and pass your state’s pest control license exam",
      "where": "Your state pesticide or structural pest agency"
    },
    {
      "step": "2. Applicator certification",
      "what": "Certification for restricted use pesticides; many states require it for any commercial use",
      "where": "EPA; your state pesticide agency"
    },
    {
      "step": "3. Business plan",
      "what": "Traditional plan or one-page lean plan",
      "where": "SBA business plan guide"
    },
    {
      "step": "4. Structure and registration",
      "what": "Sole proprietor or LLC; register; check whether your state also licenses the business",
      "where": "SBA; Secretary of State; state agency"
    },
    {
      "step": "5. EIN",
      "what": "Apply online with the IRS; it is free",
      "where": "IRS EIN page"
    },
    {
      "step": "6. Insurance",
      "what": "Liability quotes; employers have required coverage",
      "where": "SBA insurance guide; a licensed agent"
    },
    {
      "step": "7. Vehicle and equipment",
      "what": "Sprayers, safety gear and secure product storage",
      "where": "Your services and product labels"
    },
    {
      "step": "8. Pricing",
      "what": "Price initial treatments and recurring plans from your costs",
      "where": "Your own numbers"
    },
    {
      "step": "9. Customers and software",
      "what": "Routes, recurring service and treatment records",
      "where": "Our pest control software guide"
    }
  ],
  "sections": [
    {
      "id": "license",
      "heading": "Steps 1 and 2: Licensing and certification",
      "paragraphs": [
        "BLS says state laws require pest control workers to be licensed, that requirements vary by state, and that workers usually must complete training and pass an exam; it says training can usually be completed in less than 3 months, and applicators may face additional requirements. Check your state’s pesticide or structural pest control agency for the license categories you need for the work you will do.",
        "EPA says anyone who applies or supervises the use of restricted use pesticides must be certified, and that state pesticide agencies issue those certifications. EPA also says many states require applicator certification to use any pesticide commercially, restricted or not."
      ]
    },
    {
      "id": "setup",
      "heading": "Steps 3 to 6: Plan, register and insure",
      "paragraphs": [
        "The SBA describes two formats. A traditional plan uses a standard structure and goes into detail in each section; a lean startup plan is typically one page and can take as little as an hour. A lean plan that covers your services, customers, costs and revenue is enough to start, and a traditional plan helps if you will ask a lender for money.",
        "The SBA says that if you do business as yourself under your legal name, you will not need to register anywhere, and that most states require you to register a DBA (“doing business as”) name if you use one. LLCs and corporations register with the state where they do business. Which structure suits you depends on liability and taxes, so ask an accountant or attorney.",
        "The IRS says you never have to pay a fee for an Employer Identification Number and that you can get one online directly from the IRS in minutes. It says you generally need an EIN to hire employees, operate a partnership or corporation, or pay certain taxes.",
        "The SBA lists general liability insurance for claims such as bodily injury and property damage, which matters when you work in other people’s homes and buildings. It says the federal government requires every business with employees to carry workers’ compensation, unemployment and disability insurance, and that some states require more. Get quotes from a licensed agent."
      ]
    },
    {
      "id": "equipment",
      "heading": "Steps 7 and 8: Equipment and pricing",
      "paragraphs": [
        "Equip a vehicle with sprayers and dusters for your services, personal protective equipment that matches the product labels, and secure storage for products. Price initial treatments and recurring plans (monthly, quarterly) from your costs: products, labor, vehicle, insurance and drive time. Recurring plans are the base of a route business, so price them to cover call-backs.",
        "As a labor benchmark if you hire, BLS median pay for pest control workers was $45,250 a year ($21.75 an hour) in 2025, and BLS projects 6% employment growth from 2025 to 2035, faster than average."
      ]
    },
    {
      "id": "software",
      "heading": "Step 9: Customers and software",
      "paragraphs": [
        "Pest control runs on recurring routes and records: which products went on which property, at what rate and when. Our pest control software guide compares the tools, and our pesticide record guide covers the application records many states require."
      ],
      "bullets": [
        "Recurring service plans that schedule themselves.",
        "Route planning for a day of stops.",
        "Pesticide application records attached to each visit.",
        "Autopay for recurring customers."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/by-industry/pest-control",
      "label": "pest control software",
      "text": "To compare software for your pest control business, see"
    },
    {
      "href": "/guides/pesticide-application-record-software",
      "label": "pesticide application record software",
      "text": "To keep treatment records, see"
    },
    {
      "href": "/guides/route-optimization-software",
      "label": "route optimization software",
      "text": "To plan recurring routes, see"
    }
  ],
  "faqs": [
    {
      "question": "Do I need a license to start a pest control business?",
      "answer": "Yes. BLS says state laws require pest control workers to be licensed, usually after training and an exam, and EPA says anyone who applies restricted use pesticides must be certified through the state. Check whether your state also licenses the business itself."
    },
    {
      "question": "How long does it take to get a pest control license?",
      "answer": "BLS says pest control training can usually be completed in less than 3 months, followed by your state’s exam. Experience and exam requirements differ by state and license category."
    },
    {
      "question": "How much do pest control workers make?",
      "answer": "BLS median pay for pest control workers was $45,250 a year, or $21.75 an hour, in 2025. Pay for owners depends on route size, prices and costs."
    },
    {
      "question": "What insurance does a pest control business need?",
      "answer": "The SBA lists general liability insurance for claims such as bodily injury and property damage, and says businesses with employees must carry workers’ compensation, unemployment and disability insurance. Ask a licensed agent about coverage for pesticide work, and check whether your state license requires proof of insurance."
    },
    {
      "question": "What software do pest control companies use?",
      "answer": "Field service software with recurring service plans, routing and pesticide application records. Our pest control software guide compares the options and prices."
    }
  ],
  "bottomLineTitle": "Bottom line on starting a pest control business",
  "bottomLine": "Licensing and applicator certification come first and are set by your state. Then plan, register and insure, equip a vehicle, build recurring plans priced from your costs and run routes and treatment records in software.",
  "footerLinks": [
    {
      "href": "/by-industry/pest-control",
      "label": "Pest control software"
    },
    {
      "href": "/guides/pesticide-application-record-software",
      "label": "Pesticide records"
    },
    {
      "href": "/guides",
      "label": "All guides"
    }
  ],
  "sources": [
    {
      "name": "BLS: Pest control workers",
      "url": "https://www.bls.gov/ooh/building-and-grounds-cleaning/pest-control-workers.htm",
      "checked": "2026-12-05"
    },
    {
      "name": "EPA: Certification standards for pesticide applicators",
      "url": "https://www.epa.gov/pesticide-worker-safety/certification-standards-pesticide-applicators",
      "checked": "2026-12-05"
    },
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

export default function HowToStartAPestControlBusinessPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
