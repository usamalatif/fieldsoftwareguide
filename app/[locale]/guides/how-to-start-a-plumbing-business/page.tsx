import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/how-to-start-a-plumbing-business: targets "how to start a plumbing business" and variants
 * (DataForSEO US 390/mo, KD 0) and "plumbing business" (2,400, KD 8); treg keyword research round 2,
 * 2026-12-05. Sources: SBA and IRS pages and the BLS plumbers page, read 2026-12-05. License levels are not
 * described (vary by state; the Texas board page could not be read). Not legal or tax advice.
 */

const PATH = '/guides/how-to-start-a-plumbing-business'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "How to Start a Plumbing Business (2026): Licenses and 9 Steps",
  "description": "How to start a plumbing business: experience, state plumbing license, registration, EIN, permits, insurance, vehicle, pricing and the software to run jobs.",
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
      "name": "How to start a plumbing business",
      "href": "/guides/how-to-start-a-plumbing-business"
    }
  ],
  "h1Lead": "How to start a plumbing business",
  "h1Tail": "licenses, insurance and 9 steps to your own plumbing company",
  "heroLine": "Training, licensing, registration and insurance, from BLS, the SBA and IRS, checked December 5, 2026, plus the software that runs service calls and quotes.",
  "answer": "To start a plumbing business, finish your training and get the plumbing license your state requires to work and to contract on your own, since BLS says most states and some localities require plumbers to be licensed. Then write a business plan, choose a structure, register, get a free EIN from the IRS, check local business licenses and permits, and get liability insurance. Equip a service vehicle, set prices from your costs and use field service software for dispatch, quotes and invoices.",
  "tableHeading": "Plumbing business startup checklist",
  "tableNote": "From BLS, SBA and IRS pages, checked December 5, 2026. General information, not legal or tax advice; rules vary by state, county and city.",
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
      "step": "1. Training",
      "what": "Complete an apprenticeship or equivalent training",
      "where": "BLS plumbers profile; your state board"
    },
    {
      "step": "2. Plumbing license",
      "what": "Get the license your state requires to work and to run a plumbing business",
      "where": "Your state plumbing board"
    },
    {
      "step": "3. Business plan",
      "what": "Traditional plan or one-page lean plan",
      "where": "SBA business plan guide"
    },
    {
      "step": "4. Structure and registration",
      "what": "Sole proprietor or LLC; register a DBA or entity",
      "where": "SBA; Secretary of State"
    },
    {
      "step": "5. EIN",
      "what": "Apply online with the IRS; it is free",
      "where": "IRS EIN page"
    },
    {
      "step": "6. Local licenses and permits",
      "what": "Business license; permits for installations",
      "where": "SBA; city and county"
    },
    {
      "step": "7. Insurance",
      "what": "Liability quotes; employers have required coverage",
      "where": "SBA insurance guide; a licensed agent"
    },
    {
      "step": "8. Vehicle, tools and pricing",
      "what": "Stock a service van; price from costs",
      "where": "Your own numbers"
    },
    {
      "step": "9. Customers and software",
      "what": "Dispatch, quotes, invoices and payments in one app",
      "where": "Our plumbing software guide"
    }
  ],
  "sections": [
    {
      "id": "training",
      "heading": "Steps 1 and 2: Training and licensing",
      "paragraphs": [
        "BLS says plumbers typically need a high school diploma or equivalent and train through an apprenticeship, and that most states and some localities require plumbers to be licensed. Licensing is the gate for a plumbing business: check your state plumbing board for which license lets you contract and pull permits on your own, what experience and exams it requires, and whether a bond or insurance is part of the license.",
        "BLS median pay for plumbers, pipefitters and steamfitters was $63,800 a year ($30.67 an hour) in 2025, a useful benchmark when you plan to hire licensed plumbers."
      ]
    },
    {
      "id": "setup",
      "heading": "Steps 3 to 7: Plan, register and insure",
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
      "heading": "Step 8: Vehicle, tools and pricing",
      "paragraphs": [
        "Stock a service vehicle with the tools and common parts your services need, such as drain cleaning equipment, a camera if you offer inspections, and fittings and valves you use every week. Price from your real costs: labor, vehicle, insurance, parts markup and billable hours. A flat-rate price book lets customers see the price before the work starts."
      ]
    },
    {
      "id": "software",
      "heading": "Step 9: Customers and software",
      "paragraphs": [
        "Plumbing service mixes urgent calls with quoted jobs, so dispatch, quotes, invoices and payments in one app save the most time. Our plumbing software guide compares field service tools for plumbers."
      ],
      "bullets": [
        "Dispatch for emergency and scheduled calls.",
        "Quotes with good, better and best options.",
        "Job photos and notes by customer address.",
        "Invoices and card payments before you leave."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/by-industry/plumbing",
      "label": "plumbing software",
      "text": "To compare field service software for plumbers, see"
    },
    {
      "href": "/guides/plumbing-estimating-software",
      "label": "plumbing estimating software",
      "text": "To bid larger jobs from plans, see"
    },
    {
      "href": "/guides/flat-rate-pricing-software",
      "label": "flat-rate pricing software",
      "text": "To quote service work from a price book, see"
    }
  ],
  "faqs": [
    {
      "question": "Do I need a license to start a plumbing business?",
      "answer": "In most places, yes. BLS says most states and some localities require plumbers to be licensed. Check your state plumbing board for the license that lets you contract and pull permits on your own."
    },
    {
      "question": "How much does it cost to start a plumbing business?",
      "answer": "It depends on your vehicle, tools, insurance quotes and license fees, so we do not give a single figure. List each item and price it locally before you start."
    },
    {
      "question": "How much do plumbing business owners make?",
      "answer": "There is no official figure for owners; it depends on volume, prices and costs. As a labor benchmark, BLS median pay for plumbers, pipefitters and steamfitters was $63,800 a year in 2025."
    },
    {
      "question": "What insurance does a plumbing business need?",
      "answer": "The SBA lists general liability insurance for claims such as bodily injury and property damage, and says businesses with employees must carry workers’ compensation, unemployment and disability insurance. Your state license may have its own insurance or bond rules."
    },
    {
      "question": "What software do plumbing companies use?",
      "answer": "Field service management software for dispatch, quotes, price books, invoices and payments. Our plumbing software guide compares the main options and prices."
    }
  ],
  "bottomLineTitle": "Bottom line on starting a plumbing business",
  "bottomLine": "Licensing comes first: get the state license that lets you contract on your own. Then plan, register, insure and stock a service vehicle, price from your costs and run dispatch, quotes and payments in software.",
  "footerLinks": [
    {
      "href": "/by-industry/plumbing",
      "label": "Plumbing software"
    },
    {
      "href": "/guides/plumbing-estimating-software",
      "label": "Plumbing estimating"
    },
    {
      "href": "/guides",
      "label": "All guides"
    }
  ],
  "sources": [
    {
      "name": "BLS: Plumbers, pipefitters and steamfitters",
      "url": "https://www.bls.gov/ooh/construction-and-extraction/plumbers-pipefitters-and-steamfitters.htm",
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

export default function HowToStartAPlumbingBusinessPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
