import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/how-to-start-a-cleaning-business: targets "how to start a cleaning business" and variants
 * (DataForSEO US 4,400/mo each, KD 6 to 10) and "cleaning business" (5,400, KD 16); treg keyword
 * research round 2, 2026-12-05. Sources: SBA and IRS pages and the BLS janitors and building cleaners
 * page, read 2026-12-05. No startup cost or price figures (no official source). Not legal or tax advice.
 * 2026-12-12 (MERGE-DAY): AdSense review. The SBA and IRS paragraphs repeated word for word across the trade start guides moved to /guides/how-to-start-a-field-service-business; this page keeps its trade-specific steps and links there. No new facts.
 */

const PATH = '/guides/how-to-start-a-cleaning-business'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "How to Start a Cleaning Business (2026): 9 Steps and Software",
  "description": "How to start a cleaning business step by step: services, business plan, registration, EIN, licenses, insurance, supplies, pricing and scheduling software.",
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
      "name": "How to start a cleaning business",
      "href": "/guides/how-to-start-a-cleaning-business"
    }
  ],
  "h1Lead": "How to start a cleaning business",
  "h1Tail": "9 steps from first client to the software that runs your schedule",
  "heroLine": "Registration, tax ID, licenses, insurance and hiring, from the SBA, IRS and BLS, checked December 5, 2026, plus how to set up quoting, recurring schedules and billing.",
  "answer": "To start a cleaning business, choose residential or commercial work and the services you will offer, write a short business plan, pick a business structure and name, and register if your state requires it. Get a free EIN from the IRS if you will hire or form a partnership or corporation, check state, county and city licenses, and get liability insurance. Then buy supplies for your services, set prices from your real costs and use field service software to quote, schedule recurring cleans and invoice. Rules vary by state, so confirm each step locally.",
  "tableHeading": "Cleaning business startup checklist",
  "tableNote": "From SBA, IRS and BLS pages, checked December 5, 2026. General information, not legal or tax advice; rules vary by state, county and city.",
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
      "step": "1. Services and clients",
      "what": "Choose residential (recurring, deep, move-out) or commercial (offices, shops) cleaning, and your service area",
      "where": "Your own skills and local demand"
    },
    {
      "step": "2. Business plan",
      "what": "Write a traditional plan or a one-page lean plan",
      "where": "SBA business plan guide; our cleaning business plan guide"
    },
    {
      "step": "3. Structure, name and registration",
      "what": "Decide sole proprietor or LLC, pick a name, register a DBA or entity if needed",
      "where": "SBA; your Secretary of State"
    },
    {
      "step": "4. EIN",
      "what": "Apply online with the IRS; it is free",
      "where": "IRS EIN page"
    },
    {
      "step": "5. Licenses and permits",
      "what": "Check state, county and city business licenses",
      "where": "SBA; Secretary of State; city hall"
    },
    {
      "step": "6. Insurance and bonding",
      "what": "Get liability quotes; employers have required coverage; ask about a bond if clients require one",
      "where": "SBA insurance guide; a licensed agent"
    },
    {
      "step": "7. Supplies and equipment",
      "what": "Buy what your services need, and plan how you will carry it",
      "where": "Your service list"
    },
    {
      "step": "8. Pricing",
      "what": "Price by the hour or a flat rate per home or visit, from your real costs",
      "where": "Your own numbers"
    },
    {
      "step": "9. Clients and software",
      "what": "Quote, schedule recurring cleans and invoice in one app",
      "where": "Our cleaning software guide"
    }
  ],
  "sections": [
    {
      "id": "services",
      "heading": "Step 1: Choose residential or commercial cleaning",
      "paragraphs": [
        "Residential cleaning means homes: recurring weekly or every-other-week cleans, deep cleans and move-in or move-out cleans. Commercial cleaning means offices, shops and other businesses, often after hours and on a contract. The two need different schedules, supplies and sales approaches, so start with one and keep your first service area small enough to limit drive time between jobs."
      ]
    },
    {
      "id": "plan",
      "heading": "Step 2: Write a business plan",
      "paragraphs": [
        "A one-page lean plan is enough for a solo or small cleaning start: who you clean for, what you charge per visit and what supplies cost. Our cleaning business plan guide walks through each section with what to write for a cleaning company."
      ]
    },
    {
      "id": "register",
      "heading": "Steps 3 and 4: Register and get an EIN",
      "paragraphs": [
        "Pick a name you can register, then register a DBA or an LLC if you need one and get a free EIN from the IRS before you hire cleaners."
      ],
      "more": {
        "text": "The SBA and IRS details behind these steps are the same for every trade, so they are in our",
        "href": "/guides/how-to-start-a-field-service-business",
        "label": "guide to starting a field service business"
      }
    },
    {
      "id": "licenses",
      "heading": "Step 5: Licenses and permits",
      "paragraphs": [
        "Check state, county and city business licenses for each area you clean in, and note renewal dates. Commercial clients may ask for proof of your license and insurance, so keep copies ready to send."
      ]
    },
    {
      "id": "insurance",
      "heading": "Step 6: Insurance and bonding",
      "paragraphs": [
        "Get liability quotes before you clean your first home or office, since you work around other people’s belongings. Some homeowners and commercial clients ask whether a cleaning company is bonded. Ask your agent what a bond covers and whether the clients you want will expect one."
      ]
    },
    {
      "id": "hiring",
      "heading": "Hiring cleaners: what the BLS data shows",
      "paragraphs": [
        "If you plan to hire, BLS data helps you budget labor. For janitors and building cleaners (the BLS figure excludes maids and housekeeping cleaners), median pay was $36,840 a year, or $17.71 an hour, in 2025. BLS lists no formal educational credential for entry and short-term on-the-job training, and projects 2% employment growth from 2025 to 2035, slower than average. Local pay varies, so check what cleaning jobs pay in your area before you set prices."
      ]
    },
    {
      "id": "pricing",
      "heading": "Steps 7 and 8: Supplies and pricing",
      "paragraphs": [
        "Buy for the services you chose: cleaning products, cloths, mops, a vacuum and a way to carry them between homes or sites. Then price from your real costs. Add up labor, supplies, fuel, insurance and what you need to pay yourself, and decide whether to charge by the hour or a flat rate per home or visit. A flat rate is easier for clients to approve, but only if you track how long each home really takes and adjust."
      ]
    },
    {
      "id": "software",
      "heading": "Step 9: Find clients and set up software",
      "paragraphs": [
        "Cleaning runs on repeat visits, so the software that helps most handles quotes, recurring schedules, team assignments and automatic invoices. Our cleaning software guide compares tools for residential and commercial cleaning companies."
      ],
      "bullets": [
        "Online booking and quotes clients can approve from a phone.",
        "Recurring cleans that repeat weekly or every other week.",
        "Checklists so every cleaner covers the same rooms and tasks.",
        "Invoices and card payments after each clean or monthly."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/by-industry/cleaning",
      "label": "cleaning business software",
      "text": "To compare software for your cleaning company, see"
    },
    {
      "href": "/guides/cleaning-business-plan",
      "label": "cleaning business plan",
      "text": "To write your plan section by section, see"
    },
    {
      "href": "/guides/recurring-billing-software-for-service-businesses",
      "label": "recurring billing software",
      "text": "To bill recurring clients automatically, see"
    }
  ],
  "faqs": [
    {
      "question": "Do I need a license to start a cleaning business?",
      "answer": "It depends on your state, county and city. The SBA suggests checking your Secretary of State’s website and local rules for the licenses and permits you need. Check whether you need a general business license where you work."
    },
    {
      "question": "Do I need an LLC to start a cleaning business?",
      "answer": "Not necessarily. The SBA says that if you do business as yourself under your legal name, you will not need to register anywhere. An LLC is a choice about liability and taxes, so ask an accountant or attorney."
    },
    {
      "question": "How much does it cost to start a cleaning business?",
      "answer": "It depends on your supplies, insurance quotes in your area and any license fees, so we do not give a single figure. List the supplies, insurance, registration and software you need, and price each locally."
    },
    {
      "question": "What insurance does a cleaning business need?",
      "answer": "The SBA lists general liability insurance for claims such as bodily injury and property damage. It says businesses with employees must carry workers’ compensation, unemployment and disability insurance, and that some states require more. Ask a licensed agent about a bond as well."
    },
    {
      "question": "How much do cleaners get paid?",
      "answer": "BLS median pay for janitors and building cleaners was $17.71 an hour ($36,840 a year) in 2025. That figure excludes maids and housekeeping cleaners, and local pay varies."
    }
  ],
  "bottomLineTitle": "Bottom line on starting a cleaning business",
  "bottomLine": "Pick residential or commercial work, write a one-page plan, register, get a free EIN if you need one, check local licenses and buy liability insurance. Price from your real costs, and run recurring cleans, checklists and invoices in software from the first client.",
  "footerLinks": [
    {
      "href": "/by-industry/cleaning",
      "label": "Cleaning software"
    },
    {
      "href": "/guides/cleaning-business-plan",
      "label": "Cleaning business plan"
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

export default function HowToStartACleaningBusinessPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
