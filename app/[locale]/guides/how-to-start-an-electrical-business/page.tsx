import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/how-to-start-an-electrical-business: targets "electrical business" (US 1,000/mo, KD 0) and "how to
 * start an electrical business" variants; from keyword-research/round2_2026-12-05/page-plan-round2.csv (DataForSEO US data via treg round 2, 2026-12-05).
 * Sources: BLS electricians page (read 2026-12-08); SBA and IRS pages (read 2026-12-05). State electrical
 * contractor licensing is not described (varies by state). Not legal or tax advice.
 */

const PATH = '/guides/how-to-start-an-electrical-business'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "How to Start an Electrical Business (2026): Licenses and 9 Steps",
  "description": "How to start an electrical contracting business: apprenticeship and state license, registration, EIN, insurance, pricing, bidding and software.",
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
      "name": "How to start an electrical business",
      "href": "/guides/how-to-start-an-electrical-business"
    }
  ],
  "h1Lead": "How to start an electrical business",
  "h1Tail": "licensing, setup and the steps to your first job",
  "heroLine": "Training, licensing, registration and insurance from BLS, the SBA and IRS, plus the software that runs quotes and jobs. BLS page checked December 8, 2026.",
  "answer": "To start an electrical business, complete the training and license your state requires, then check whether your state also requires a separate electrical contractor license to run a business. Write a business plan, choose a structure, register, get a free EIN from the IRS and buy liability insurance. Then equip a vehicle, set prices from your costs, decide whether you will do service calls, bid work or both, and use software for quotes, scheduling and invoices.",
  "tableHeading": "Electrical business startup checklist",
  "tableNote": "From BLS (checked December 8, 2026), SBA and IRS pages (checked December 5, 2026). General information, not legal or tax advice; rules vary by state, county and city.",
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
      "what": "Apprenticeship and the electrician license your state requires",
      "where": "BLS electricians profile; your state board"
    },
    {
      "step": "2. Contractor license",
      "what": "Check whether your state requires a separate license to contract for electrical work",
      "where": "Your state licensing board"
    },
    {
      "step": "3. Business plan",
      "what": "Traditional plan or one-page lean plan",
      "where": "SBA business plan guide"
    },
    {
      "step": "4. Structure, registration and EIN",
      "what": "Sole proprietor or LLC; register; free EIN",
      "where": "SBA; Secretary of State; IRS"
    },
    {
      "step": "5. Local licenses and permits",
      "what": "Business licenses; electrical permits for jobs",
      "where": "SBA; city and county"
    },
    {
      "step": "6. Insurance and bonding",
      "what": "Liability quotes; employers have required coverage; bonds if your state asks",
      "where": "SBA insurance guide; a licensed agent"
    },
    {
      "step": "7. Vehicle and tools",
      "what": "Equip a van with tools, testers and common stock",
      "where": "Your own list"
    },
    {
      "step": "8. Pricing and bidding",
      "what": "Price from labor, materials and overhead; decide service or bid work",
      "where": "Your own numbers"
    },
    {
      "step": "9. Customers and software",
      "what": "Quotes, scheduling, job costing and invoices",
      "where": "Our electrical software guide"
    }
  ],
  "sections": [
    {
      "id": "training",
      "heading": "Step 1: Training and the electrician license",
      "paragraphs": [
        "BLS says most electricians learn their trade in a 4 or 5 year apprenticeship program, and that a high school diploma or equivalent is required to become an electrician. It says most states require electricians to pass a test and be licensed, that requirements vary by state, and that the test covers the National Electrical Code and state and local electrical codes.",
        "BLS reports a median annual wage of $63,190 for electricians in May 2025 and projects employment to grow 9 percent from 2025 to 2035, much faster than the average for all occupations. Use the pay figure as a benchmark when you plan to hire."
      ]
    },
    {
      "id": "contractor",
      "heading": "Step 2: Check for an electrical contractor license",
      "paragraphs": [
        "An electrician license lets a person do the work; running a business that contracts for electrical work can need more. Many states and some cities have a separate contractor license, a qualifying license holder rule, or bonding and insurance requirements. Ask your state licensing board which license you need to advertise, bid and pull permits under your company name."
      ]
    },
    {
      "id": "setup",
      "heading": "Steps 3 to 6: Plan, register, license and insure",
      "paragraphs": [
        "The SBA describes two formats. A traditional plan uses a standard structure and goes into detail in each section; a lean startup plan is typically one page and can take as little as an hour. A lean plan that covers your services, customers, costs and revenue is enough to start, and a traditional plan helps if you will ask a lender for money.",
        "The SBA says that if you do business as yourself under your legal name, you will not need to register anywhere, and that most states require you to register a DBA (“doing business as”) name if you use one. LLCs and corporations register with the state where they do business. Which structure suits you depends on liability and taxes, so ask an accountant or attorney.",
        "The IRS says you never have to pay a fee for an Employer Identification Number and that you can get one online directly from the IRS in minutes. It says you generally need an EIN to hire employees, operate a partnership or corporation, or pay certain taxes.",
        "The SBA says states regulate a broader range of activities than the federal government and suggests checking your Secretary of State’s website, plus county and city rules, for the licenses and permits you need. Some licenses must be renewed, so note expiration dates.",
        "The SBA lists general liability insurance for claims such as bodily injury and property damage, which matters when you work in other people’s homes and buildings. It says the federal government requires every business with employees to carry workers’ compensation, unemployment and disability insurance, and that some states require more. Get quotes from a licensed agent."
      ]
    },
    {
      "id": "tools",
      "heading": "Step 7: Vehicle and tools",
      "paragraphs": [
        "Equip a van with hand and power tools, meters and testers, ladders, fish tapes, personal protective equipment and a stock of common wire, devices and breakers for the work you do. Keep an inventory list so you can restock from each job."
      ]
    },
    {
      "id": "pricing",
      "heading": "Step 8: Pricing and bidding",
      "paragraphs": [
        "Decide early whether you will run residential service calls, bid remodel and new construction work, or both. Service work is usually priced per job or with a flat-rate price book; bid work needs takeoffs and estimates. Either way, price from your real costs: labor, materials, vehicle, insurance, permits and overhead. Our electrical estimating software guide covers takeoff and bidding tools."
      ]
    },
    {
      "id": "software",
      "heading": "Step 9: Customers and software",
      "paragraphs": [
        "Field service software keeps quotes, jobs, schedules and invoices in one place. Our electrical software guide compares tools for electrical contractors."
      ],
      "bullets": [
        "Quotes and estimates customers can approve online.",
        "Scheduling and dispatch for service calls.",
        "Job costing for larger projects.",
        "Invoices and card payments in the field."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/by-industry/electrical",
      "label": "electrical contractor software",
      "text": "To compare field service software for electricians, see"
    },
    {
      "href": "/guides/electrical-estimating-software",
      "label": "electrical estimating software",
      "text": "To bid and price jobs, see"
    },
    {
      "href": "/guides/job-costing-software-for-contractors",
      "label": "job costing software",
      "text": "To track profit on each job, see"
    }
  ],
  "faqs": [
    {
      "question": "Do I need a license to start an electrical business?",
      "answer": "Almost always. BLS says most states require electricians to pass a test and be licensed, and requirements vary by state. Many states also have contractor licensing for businesses, so check with your state licensing board."
    },
    {
      "question": "How long does it take to become an electrician?",
      "answer": "BLS says most electricians learn their trade in a 4 or 5 year apprenticeship program. State licensing usually follows."
    },
    {
      "question": "How much do electricians make?",
      "answer": "BLS reports a median annual wage of $63,190 for electricians in May 2025. Business owner income depends on volume, prices and costs; there is no official figure for owners."
    },
    {
      "question": "Do I need an LLC to start an electrical business?",
      "answer": "Not necessarily. The SBA says doing business under your own legal name needs no registration, while LLCs register with the state. Contractor licenses can have their own rules, so ask your board, an accountant or attorney."
    },
    {
      "question": "What software do electrical contractors use?",
      "answer": "Field service management software for quotes, scheduling, dispatch and invoices, and estimating software for takeoffs and bids. Our electrical software and estimating guides compare the options."
    }
  ],
  "bottomLineTitle": "Bottom line on starting an electrical business",
  "bottomLine": "Get the electrician license your state requires, then check for a separate contractor license before you advertise. Plan, register, insure and equip a van, decide between service and bid work, and run quotes and jobs in software.",
  "footerLinks": [
    {
      "href": "/by-industry/electrical",
      "label": "Electrical software"
    },
    {
      "href": "/guides/electrical-estimating-software",
      "label": "Electrical estimating"
    },
    {
      "href": "/guides",
      "label": "All guides"
    }
  ],
  "sources": [
    {
      "name": "BLS: Electricians",
      "url": "https://www.bls.gov/ooh/construction-and-extraction/electricians.htm",
      "checked": "2026-12-08"
    },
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

export default function HowToStartAnElectricalBusinessPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
