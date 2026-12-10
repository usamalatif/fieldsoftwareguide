import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/how-to-start-a-pressure-washing-business: targets "how to start a pressure washing business"
 * and variants (DataForSEO US 1,000/mo each, KD 12) and "pressure washing business" (5,400, KD 13); treg
 * keyword research round 2, 2026-12-05. Sources: SBA and IRS pages and an Ohio EPA fact sheet on mobile
 * power washing wastewater (a state document, attributed to Ohio EPA only), read 2026-12-05.
 */

const PATH = '/guides/how-to-start-a-pressure-washing-business'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "How to Start a Pressure Washing Business (2026): 9 Steps",
  "description": "How to start a pressure washing business: services, plan, registration, EIN, licenses, insurance, wash water rules, equipment, pricing and software.",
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
      "name": "How to start a pressure washing business",
      "href": "/guides/how-to-start-a-pressure-washing-business"
    }
  ],
  "h1Lead": "How to start a pressure washing business",
  "h1Tail": "9 steps, including the wash water rules many new washers miss",
  "heroLine": "Registration, tax ID, licenses, insurance and wastewater rules, from the SBA, IRS and Ohio EPA, checked December 5, 2026, plus how to set up quoting and scheduling.",
  "answer": "To start a pressure washing business, choose your services (house washing, driveways, decks, storefronts), write a short plan, pick a structure and name, register if required and get a free EIN from the IRS if you need one. Check state and local licenses, get liability insurance and find out where your wash water may go: Ohio EPA, for example, says power washing wastewater is industrial wastewater that cannot go into storm drains. Then buy equipment for your services, price jobs from your costs and use software for quotes, scheduling and invoices.",
  "tableHeading": "Pressure washing startup checklist",
  "tableNote": "From SBA, IRS and Ohio EPA pages, checked December 5, 2026. General information, not legal or tax advice; rules vary by state, county and city.",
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
      "step": "1. Services and area",
      "what": "Choose residential (house, driveway, deck, fence) or commercial (storefronts, lots, fleets) work",
      "where": "Local demand and your equipment"
    },
    {
      "step": "2. Business plan",
      "what": "Write a traditional plan or a one-page lean plan",
      "where": "SBA business plan guide"
    },
    {
      "step": "3. Structure, name and registration",
      "what": "Sole proprietor or LLC; register a DBA or entity if needed",
      "where": "SBA; your Secretary of State"
    },
    {
      "step": "4. EIN",
      "what": "Apply online with the IRS; it is free",
      "where": "IRS EIN page"
    },
    {
      "step": "5. Licenses and permits",
      "what": "Check state, county and city licenses",
      "where": "SBA; Secretary of State; city hall"
    },
    {
      "step": "6. Wash water rules",
      "what": "Find out where wastewater may go and how to contain it",
      "where": "Your state environmental agency; local sewer authority"
    },
    {
      "step": "7. Insurance",
      "what": "Liability quotes; employers have required coverage",
      "where": "SBA insurance guide; a licensed agent"
    },
    {
      "step": "8. Equipment and pricing",
      "what": "Buy for your services, including containment; price from your costs",
      "where": "Your service list and numbers"
    },
    {
      "step": "9. Customers and software",
      "what": "Quote, schedule and invoice in one app",
      "where": "Our pressure washing software guide"
    }
  ],
  "sections": [
    {
      "id": "services",
      "heading": "Step 1: Choose your services",
      "paragraphs": [
        "Residential work covers house siding, driveways, patios, decks and fences. Commercial work covers storefronts, sidewalks, parking areas, drive-throughs and fleet vehicles, often on a recurring schedule. Commercial jobs bring repeat revenue, but they also raise the stakes on wash water, because parking lot drains usually lead to storm sewers."
      ]
    },
    {
      "id": "plan",
      "heading": "Steps 2 to 4: Plan, register and get an EIN",
      "paragraphs": [
        "The SBA describes two formats. A traditional plan uses a standard structure and goes into detail in each section; a lean startup plan is typically one page and can take as little as an hour. A lean plan that covers your services, customers, costs and revenue is enough to start, and a traditional plan helps if you will ask a lender for money.",
        "The SBA says that if you do business as yourself under your legal name, you will not need to register anywhere, and that most states require you to register a DBA (“doing business as”) name if you use one. LLCs and corporations register with the state where they do business. Which structure suits you depends on liability and taxes, so ask an accountant or attorney.",
        "The IRS says you never have to pay a fee for an Employer Identification Number and that you can get one online directly from the IRS in minutes. It says you generally need an EIN to hire employees, operate a partnership or corporation, or pay certain taxes."
      ]
    },
    {
      "id": "licenses",
      "heading": "Step 5: Licenses and permits",
      "paragraphs": [
        "The SBA says states regulate a broader range of activities than the federal government and suggests checking your Secretary of State’s website, plus county and city rules, for the licenses and permits you need. Some licenses must be renewed, so note expiration dates."
      ]
    },
    {
      "id": "wastewater",
      "heading": "Step 6: Wash water and storm drains",
      "paragraphs": [
        "Wastewater rules are where pressure washing differs from most service businesses. Ohio EPA’s fact sheet on mobile power washing (June 2025) is one state example. It says wastewater generated by power washing is considered industrial wastewater under the Clean Water Act, that this is true even with biodegradable soaps, and that you cannot discharge it directly into storm drains, including parking lot drains that lead to storm sewers.",
        "The same fact sheet lists three options: get permission from the local sewage treatment plant to discharge to a sanitary sewer, collect the water and dispose of it at a treatment plant or industrial waste facility, or get a discharge permit, which it says is not necessarily practical for mobile washing. It names containment tools such as portable wash pads or berms, storm drain covers, wet-dry vacuums or sump pumps and water recycling systems. Rules differ by state, so ask your state environmental agency and local sewer authority before you take commercial work."
      ]
    },
    {
      "id": "insurance",
      "heading": "Step 7: Insurance",
      "paragraphs": [
        "The SBA lists general liability insurance for claims such as bodily injury and property damage, which matters when you work in other people’s homes and buildings. It says the federal government requires every business with employees to carry workers’ compensation, unemployment and disability insurance, and that some states require more. Get quotes from a licensed agent."
      ]
    },
    {
      "id": "equipment",
      "heading": "Step 8: Equipment and pricing",
      "paragraphs": [
        "Buy for the services you chose: a pressure washer sized for the work, hoses, nozzles, a surface cleaner for flat work, chemicals for soft washing if you offer it, and the containment equipment your wash water rules call for. Then price from your real costs, including chemicals, fuel, water, insurance and drive time. Jobs can be quoted per job or by area, so measure carefully and keep notes on how long each type of job takes."
      ]
    },
    {
      "id": "software",
      "heading": "Step 9: Find customers and set up software",
      "paragraphs": [
        "Pressure washing is mostly quoted work with seasonal peaks, so software that sends quotes fast, books jobs and follows up on unapproved quotes helps most. Our pressure washing software guide compares the options."
      ],
      "bullets": [
        "Quotes with photos that customers approve online.",
        "Scheduling and route planning for a day of jobs.",
        "Recurring service for commercial accounts.",
        "Invoicing and card payments on the spot."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/by-industry/pressure-washing",
      "label": "pressure washing software",
      "text": "To compare software for your business, see"
    },
    {
      "href": "/guides/field-service-quoting-software",
      "label": "field service quoting software",
      "text": "To send quotes customers approve online, see"
    },
    {
      "href": "/guides/how-to-start-a-cleaning-business",
      "label": "how to start a cleaning business",
      "text": "If you also offer cleaning services, see"
    }
  ],
  "faqs": [
    {
      "question": "Do I need a license to start a pressure washing business?",
      "answer": "It depends on your state, county and city. The SBA suggests checking your Secretary of State’s website and local rules. Wastewater can also need permission or a permit, so ask your state environmental agency."
    },
    {
      "question": "Can I wash pressure washing water into the storm drain?",
      "answer": "Not in Ohio, according to Ohio EPA, which says power washing wastewater is industrial wastewater that cannot be discharged into storm drains, even with biodegradable soap. Rules vary by state, so check with your state environmental agency and local sewer authority."
    },
    {
      "question": "What equipment do I need to start a pressure washing business?",
      "answer": "A pressure washer sized for your work, hoses and nozzles, a surface cleaner for flat surfaces, chemicals if you soft wash, and containment such as wash pads, drain covers and a vacuum or pump if your wash water rules require it."
    },
    {
      "question": "What insurance does a pressure washing business need?",
      "answer": "The SBA lists general liability insurance for claims such as bodily injury and property damage. Businesses with employees must carry workers’ compensation, unemployment and disability insurance, and some states require more."
    },
    {
      "question": "Is pressure washing a good business to start?",
      "answer": "It can be a low-overhead start, but demand can be seasonal and wastewater rules add cost for commercial work. Check local demand, your state’s wash water rules and insurance quotes before you buy equipment."
    }
  ],
  "bottomLineTitle": "Bottom line on starting a pressure washing business",
  "bottomLine": "Choose residential or commercial work, plan, register and get insured, and find out where your wash water may legally go before you take commercial jobs. Buy equipment for the services you sell, price from your costs and use software to quote and schedule.",
  "footerLinks": [
    {
      "href": "/by-industry/pressure-washing",
      "label": "Pressure washing software"
    },
    {
      "href": "/guides/field-service-quoting-software",
      "label": "Quoting software"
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
      "name": "Ohio EPA: Mobile Power Washing and Environmental Regulations (June 2025)",
      "url": "https://dam.assets.ohio.gov/image/upload/epa.ohio.gov/Portals/41/sb/publications/powerwash.pdf",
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

export default function HowToStartAPressureWashingBusinessPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
