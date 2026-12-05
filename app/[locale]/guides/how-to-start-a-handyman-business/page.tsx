import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/how-to-start-a-handyman-business: targets "how to start a handyman business" and variants
 * (DataForSEO US 720/mo each, KD 0 to 11) and "handyman business" (1,900, KD 6); treg keyword research
 * round 2, 2026-12-05. Sources: SBA and IRS pages, the BLS general maintenance page and the California
 * CSLB bulletin on the minor work exemption (California only), read 2026-12-05. Not legal or tax advice.
 */

const PATH = '/guides/how-to-start-a-handyman-business'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "How to Start a Handyman Business (2026): Licenses and 9 Steps",
  "description": "How to start a handyman business: services, when you need a contractor license, registration, EIN, insurance, tools, pricing and software to run jobs.",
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
      "name": "How to start a handyman business",
      "href": "/guides/how-to-start-a-handyman-business"
    }
  ],
  "h1Lead": "How to start a handyman business",
  "h1Tail": "what you can do without a license, and 9 steps to get started",
  "heroLine": "Contractor license limits, registration and insurance, from the California CSLB, BLS, the SBA and IRS, checked December 5, 2026, plus the software that runs small jobs.",
  "answer": "To start a handyman business, choose the repairs you will offer and find out where your state draws the line between handyman work and licensed contracting. In California, for example, the CSLB says unlicensed work is limited to $1,000 per job, with no permit required and no employees. Then write a short plan, choose a structure, register, get a free EIN from the IRS, check local licenses and get liability insurance. Price jobs from your costs and use field service software for quotes, scheduling and invoices.",
  "tableHeading": "Handyman business startup checklist",
  "tableNote": "From CSLB, BLS, SBA and IRS pages, checked December 5, 2026. General information, not legal or tax advice; rules vary by state, county and city.",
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
      "what": "Choose the repairs and small projects you will offer",
      "where": "Your skills and local demand"
    },
    {
      "step": "2. License limits",
      "what": "Find your state’s limit for unlicensed work and which trades need their own license",
      "where": "Your state contractor board"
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
      "step": "6. Local licenses",
      "what": "Business license and any local permits",
      "where": "SBA; city and county"
    },
    {
      "step": "7. Insurance",
      "what": "Liability quotes; employers have required coverage",
      "where": "SBA insurance guide; a licensed agent"
    },
    {
      "step": "8. Tools and pricing",
      "what": "Buy for your services; price by the hour or by the job",
      "where": "Your own numbers"
    },
    {
      "step": "9. Customers and software",
      "what": "Quotes, scheduling, invoices and payments",
      "where": "Our handyman software guide"
    }
  ],
  "sections": [
    {
      "id": "services",
      "heading": "Step 1: Choose your services",
      "paragraphs": [
        "Handyman work covers small repairs and projects: drywall patches, doors and locks, fixtures, shelving, caulking, furniture assembly, minor carpentry and painting. Pick the work you do well and can finish in a visit or two. Electrical, plumbing and HVAC work can require its own license; BLS notes that general maintenance and repair workers may need a license for more complex electrical or plumbing work."
      ]
    },
    {
      "id": "license",
      "heading": "Step 2: Where handyman work ends and contracting begins",
      "paragraphs": [
        "Each state sets its own limit. In California, the Contractors State License Board says that from January 1, 2025, the minor work exemption rose from $500 to $1,000, but only if the work does not require a permit of any kind and the unlicensed person does not employ anyone on the project; otherwise a license is required even under $1,000. The CSLB also says unlicensed individuals may advertise for work up to $1,000 if the advertisement discloses that they are not licensed.",
        "Other states set different limits or none, so check your state contractor licensing board before you quote larger jobs, hire help or take work that needs a permit."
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
      "heading": "Step 8: Tools and pricing",
      "paragraphs": [
        "Buy for your services, not for every job you might take: a reliable drill and driver set, saws, levels, ladders, a stud finder and the hand tools you use daily, plus a way to carry materials. Price from your real costs: what you need to earn per hour, travel time, insurance and a markup on materials. You can charge by the hour with a minimum visit or quote flat prices for common jobs; either works if you track your actual time.",
        "As a labor benchmark if you hire, BLS median pay for general maintenance and repair workers was $49,590 a year ($23.84 an hour) in 2025."
      ]
    },
    {
      "id": "software",
      "heading": "Step 9: Customers and software",
      "paragraphs": [
        "Handyman businesses juggle many small jobs, so fast quotes, a clear schedule and same-day invoices matter most. Our handyman software guide compares field service tools for small repair businesses."
      ],
      "bullets": [
        "Quotes with photos that customers approve online.",
        "A schedule that fits several small jobs into a day.",
        "Job notes and photos for each address.",
        "Invoices and card payments when the job is done."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/by-industry/handyman",
      "label": "handyman software",
      "text": "To compare software for your handyman business, see"
    },
    {
      "href": "/guides/field-service-quoting-software",
      "label": "field service quoting software",
      "text": "To send quotes customers approve online, see"
    },
    {
      "href": "/free",
      "label": "free field service software",
      "text": "If you are starting on a tight budget, see"
    }
  ],
  "faqs": [
    {
      "question": "Do I need a license to be a handyman?",
      "answer": "It depends on the state and the job. In California, the CSLB says unlicensed work is limited to $1,000 per project, with no permit required and no employees. Other states set different rules, so check your state contractor board and local business license rules."
    },
    {
      "question": "What is the most a handyman can charge without a license?",
      "answer": "In California, $1,000 per project since January 1, 2025, according to the CSLB, and only for work that needs no permit and with no employees. Limits in other states differ."
    },
    {
      "question": "What insurance does a handyman business need?",
      "answer": "The SBA lists general liability insurance for claims such as bodily injury and property damage, and says businesses with employees must carry workers’ compensation, unemployment and disability insurance. Get quotes from a licensed agent."
    },
    {
      "question": "How much does a handyman business make?",
      "answer": "There is no official figure for owners; it depends on your rates, hours and costs. As a benchmark, BLS median pay for general maintenance and repair workers was $49,590 a year in 2025."
    },
    {
      "question": "What software do handymen use?",
      "answer": "Field service software for quotes, scheduling, invoices and payments; many tools have free plans or free trials for one person. Our handyman software guide compares them."
    }
  ],
  "bottomLineTitle": "Bottom line on starting a handyman business",
  "bottomLine": "Learn your state’s line between handyman work and licensed contracting before anything else, then plan, register and insure. Price by the hour or the job from your real costs, and use software so small jobs are quoted, scheduled and paid without paperwork.",
  "footerLinks": [
    {
      "href": "/by-industry/handyman",
      "label": "Handyman software"
    },
    {
      "href": "/free",
      "label": "Free FSM software"
    },
    {
      "href": "/guides",
      "label": "All guides"
    }
  ],
  "sources": [
    {
      "name": "California CSLB: AB 2622 minor work exemption bulletin (December 2024)",
      "url": "https://www.cslb.ca.gov/Resources/IndustryBulletins/2024/AB%202622%20Implementation.FINAL.pdf",
      "checked": "2026-12-05"
    },
    {
      "name": "BLS: General maintenance and repair workers",
      "url": "https://www.bls.gov/ooh/installation-maintenance-and-repair/general-maintenance-and-repair-workers.htm",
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

export default function HowToStartAHandymanBusinessPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
