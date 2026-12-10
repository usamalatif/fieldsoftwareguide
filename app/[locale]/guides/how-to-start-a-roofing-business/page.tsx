import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/how-to-start-a-roofing-business: targets "roofing business" (US 1,900/mo, KD 36) and "how to start a
 * roofing business" variants; from keyword-research/round2_2026-12-05/page-plan-round2.csv (DataForSEO US data via treg round 2, 2026-12-05).
 * Sources: BLS roofers page (read 2026-12-08); SBA and IRS pages (read 2026-12-05). State roofing contractor
 * licensing is not described (varies by state). Not legal or tax advice.
 */

const PATH = '/guides/how-to-start-a-roofing-business'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "How to Start a Roofing Business (2026): Licenses, Safety and Steps",
  "description": "How to start a roofing business: experience, contractor licensing, safety training, registration, EIN, insurance, pricing per job and software.",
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
      "name": "How to start a roofing business",
      "href": "/guides/how-to-start-a-roofing-business"
    }
  ],
  "h1Lead": "How to start a roofing business",
  "h1Tail": "licensing, safety and the steps to your first roof",
  "heroLine": "Training, safety, registration and insurance from BLS, the SBA and IRS, plus the software that runs estimates and jobs. BLS page checked December 8, 2026.",
  "answer": "To start a roofing business, build field experience, check your state and local contractor licensing, and make sure your crews have safety training. Write a business plan, choose a structure, register, get a free EIN from the IRS, and buy liability insurance. Then line up material suppliers and disposal, price each job from materials, labor and overhead, and use software for inspections, estimates, scheduling and invoices.",
  "tableHeading": "Roofing business startup checklist",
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
      "step": "1. Experience",
      "what": "Learn installs, repairs and estimating on the job",
      "where": "BLS roofers profile"
    },
    {
      "step": "2. Contractor license",
      "what": "Check whether your state or city licenses roofing contractors",
      "where": "Your state licensing board; city"
    },
    {
      "step": "3. Safety training",
      "what": "Training that meets OSHA guidelines for your crews",
      "where": "OSHA training resources"
    },
    {
      "step": "4. Business plan",
      "what": "Traditional plan or one-page lean plan",
      "where": "SBA business plan guide"
    },
    {
      "step": "5. Structure, registration and EIN",
      "what": "Sole proprietor or LLC; register; free EIN",
      "where": "SBA; Secretary of State; IRS"
    },
    {
      "step": "6. Local licenses and permits",
      "what": "Business licenses; roofing permits",
      "where": "SBA; city and county"
    },
    {
      "step": "7. Insurance",
      "what": "Liability quotes; employers have required coverage",
      "where": "SBA insurance guide; a licensed agent"
    },
    {
      "step": "8. Suppliers and pricing",
      "what": "Material supplier accounts, disposal, price per job",
      "where": "Your own numbers"
    },
    {
      "step": "9. Customers and software",
      "what": "Inspections, estimates, scheduling and invoices",
      "where": "Our roofing software guide"
    }
  ],
  "sections": [
    {
      "id": "experience",
      "heading": "Step 1: Experience",
      "paragraphs": [
        "BLS says there are typically no formal education requirements for roofers and that roofers typically receive on-the-job training to become competent in the occupation. Running a roofing company adds inspections, estimating, sales and crew management, so build that experience before you go out on your own. BLS reports a median annual wage of $55,440 for roofers in May 2025, a useful benchmark when you plan to hire."
      ]
    },
    {
      "id": "license",
      "heading": "Step 2: Contractor licensing",
      "paragraphs": [
        "Roofing contractor licensing is set by states and sometimes cities, and it differs widely. Some places license roofing contractors specifically, some cover roofing under a general contractor or home improvement license, and some only register contractors. Check your state licensing board and city before you sign contracts, and ask about permits for reroofs."
      ]
    },
    {
      "id": "safety",
      "heading": "Step 3: Safety training",
      "paragraphs": [
        "BLS says most employers require that roofers complete safety certification that meets Occupational Safety and Health Administration (OSHA) guidelines, either before or after being hired. It also notes that roofers often work on steep slopes at great heights. Budget for training and fall protection equipment from day one."
      ]
    },
    {
      "id": "setup",
      "heading": "Steps 4 to 7: Plan, register, license and insure",
      "paragraphs": [
        "The SBA describes two formats. A traditional plan uses a standard structure and goes into detail in each section; a lean startup plan is typically one page and can take as little as an hour. A lean plan that covers your services, customers, costs and revenue is enough to start, and a traditional plan helps if you will ask a lender for money.",
        "The SBA says that if you do business as yourself under your legal name, you will not need to register anywhere, and that most states require you to register a DBA (“doing business as”) name if you use one. LLCs and corporations register with the state where they do business. Which structure suits you depends on liability and taxes, so ask an accountant or attorney.",
        "The IRS says you never have to pay a fee for an Employer Identification Number and that you can get one online directly from the IRS in minutes. It says you generally need an EIN to hire employees, operate a partnership or corporation, or pay certain taxes.",
        "The SBA says states regulate a broader range of activities than the federal government and suggests checking your Secretary of State’s website, plus county and city rules, for the licenses and permits you need. Some licenses must be renewed, so note expiration dates.",
        "The SBA lists general liability insurance for claims such as bodily injury and property damage, which matters when you work in other people’s homes and buildings. It says the federal government requires every business with employees to carry workers’ compensation, unemployment and disability insurance, and that some states require more. Get quotes from a licensed agent."
      ]
    },
    {
      "id": "pricing",
      "heading": "Step 8: Suppliers and pricing",
      "paragraphs": [
        "Open accounts with material suppliers and arrange disposal for tear-offs. Price each job from measured roof size, materials, labor, disposal, permits and overhead, and plan your cash flow, because you often buy materials before the customer pays. Our roofing estimating software guide covers measurement and estimating tools."
      ]
    },
    {
      "id": "software",
      "heading": "Step 9: Customers and software",
      "paragraphs": [
        "Roofing runs on inspections, estimates and follow-up. Our roofing software guide compares tools for roofing contractors."
      ],
      "bullets": [
        "Inspection photos and notes by job.",
        "Estimates and proposals customers can sign online.",
        "Crew scheduling and job tracking.",
        "Invoices, deposits and payments."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/by-industry/roofing",
      "label": "roofing software",
      "text": "To compare software for roofing contractors, see"
    },
    {
      "href": "/guides/roofing-estimating-software",
      "label": "roofing estimating software",
      "text": "To measure roofs and price jobs, see"
    },
    {
      "href": "/guides/roofing-business-plan",
      "label": "roofing business plan",
      "text": "To write your plan section by section, see"
    }
  ],
  "faqs": [
    {
      "question": "Do I need a license to start a roofing business?",
      "answer": "It depends on your state and city. Some license roofing contractors specifically, some use a general contractor or home improvement license, and some only require registration. Check with your state licensing board and city."
    },
    {
      "question": "Do roofers need safety training?",
      "answer": "BLS says most employers require roofers to complete safety certification that meets OSHA guidelines, either before or after being hired."
    },
    {
      "question": "How much do roofers make?",
      "answer": "BLS reports a median annual wage of $55,440 for roofers in May 2025. Owner income depends on volume, margins and costs; there is no official figure for owners."
    },
    {
      "question": "How do I get my first roofing customers?",
      "answer": "Referrals, online reviews, local search, yard signs on finished jobs and relationships with realtors and property managers. Follow up on every estimate quickly."
    },
    {
      "question": "What software do roofing companies use?",
      "answer": "Roofing estimating and measurement tools, plus field service or project software for scheduling, photos, proposals and invoices. Our roofing guides compare the options."
    }
  ],
  "bottomLineTitle": "Bottom line on starting a roofing business",
  "bottomLine": "Build experience, check state and city licensing, and train every crew on safety before the first job. Then plan, register and insure, price each roof from measured costs and plan cash for materials.",
  "footerLinks": [
    {
      "href": "/by-industry/roofing",
      "label": "Roofing software"
    },
    {
      "href": "/guides/roofing-business-plan",
      "label": "Roofing business plan"
    },
    {
      "href": "/guides",
      "label": "All guides"
    }
  ],
  "sources": [
    {
      "name": "BLS: Roofers",
      "url": "https://www.bls.gov/ooh/construction-and-extraction/roofers.htm",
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

export default function HowToStartARoofingBusinessPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
