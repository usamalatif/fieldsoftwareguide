import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/how-to-start-an-hvac-business: targets "how to start an hvac business" and variants (DataForSEO
 * US 480/mo each, KD 0) and "hvac business" (2,900, KD 9); treg keyword research round 2, 2026-12-05.
 * Sources: SBA and IRS pages, EPA Section 608 certification page and the BLS HVAC page, read 2026-12-05.
 * State contractor licensing is not described (varies by state). Not legal or tax advice.
 */

const PATH = '/guides/how-to-start-an-hvac-business'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "How to Start an HVAC Business (2026): Licenses, EPA 608 and Steps",
  "description": "How to start an HVAC business: experience, state contractor license, EPA Section 608 certification, registration, insurance, equipment, pricing and software.",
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
      "name": "How to start an HVAC business",
      "href": "/guides/how-to-start-an-hvac-business"
    }
  ],
  "h1Lead": "How to start an HVAC business",
  "h1Tail": "licenses, EPA 608 certification and the steps to your first service call",
  "heroLine": "Training, refrigerant certification, registration and insurance, from EPA, BLS, the SBA and IRS, checked December 5, 2026, plus the software that runs service calls.",
  "answer": "To start an HVAC business, get the training and field experience your state requires, check your state’s contractor licensing, and make sure everyone who handles refrigerant has EPA Section 608 certification. Write a business plan, choose a structure, register, get a free EIN from the IRS, and buy liability insurance. Then equip a service vehicle, set prices from your costs, ideally with a flat-rate price book, and use field service software for scheduling, maintenance agreements and invoices.",
  "tableHeading": "HVAC business startup checklist",
  "tableNote": "From EPA, BLS, SBA and IRS pages, checked December 5, 2026. General information, not legal or tax advice; rules vary by state, county and city.",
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
      "step": "1. Training and experience",
      "what": "Get trade training and field experience before you run your own jobs",
      "where": "BLS HVAC profile; your state board"
    },
    {
      "step": "2. State contractor license",
      "what": "Check whether your state licenses HVAC or mechanical contractors and what it requires",
      "where": "Your state licensing board"
    },
    {
      "step": "3. EPA Section 608",
      "what": "Certification for technicians who service equipment that could release refrigerant",
      "where": "EPA Section 608 page"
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
      "what": "Business licenses; permits for installations",
      "where": "SBA; city and county"
    },
    {
      "step": "7. Insurance",
      "what": "Liability quotes; employers have required coverage",
      "where": "SBA insurance guide; a licensed agent"
    },
    {
      "step": "8. Vehicle, tools and pricing",
      "what": "Equip a service van; price from costs with a price book",
      "where": "Your own numbers"
    },
    {
      "step": "9. Customers and software",
      "what": "Dispatch, maintenance agreements, quotes and invoices",
      "where": "Our HVAC software guide"
    }
  ],
  "sections": [
    {
      "id": "training",
      "heading": "Step 1: Training and experience",
      "paragraphs": [
        "BLS says HVAC mechanics and installers typically need a postsecondary nondegree award plus long-term on-the-job training. Running your own business adds diagnosis, sales and customer work on top of the technical skills, so build field experience before you go out on your own. BLS median pay for HVAC mechanics and installers was $61,010 a year ($29.33 an hour) in 2025, a useful benchmark when you plan to hire."
      ]
    },
    {
      "id": "license",
      "heading": "Step 2: State contractor licensing",
      "paragraphs": [
        "Licensing for HVAC or mechanical contractors is set by states and sometimes cities, and it differs widely. Check your state licensing board for which license lets you contract for HVAC work, whether it requires an exam or documented experience, and whether you need a bond. Permits for installations are usually pulled locally."
      ]
    },
    {
      "id": "epa608",
      "heading": "Step 3: EPA Section 608 certification",
      "paragraphs": [
        "EPA says technicians who maintain, service, repair or dispose of equipment that could release ozone-depleting refrigerants into the atmosphere must be certified. Its Section 608 page lists the test categories Core, Type 1 (small appliances), Type 2 (high-pressure) and Type 3 (low-pressure), and notes that EPA does not issue certification cards; certification comes through approved technician certification programs. BLS also says EPA requires nearly all HVAC technicians to be certified in refrigerant handling."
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
      "heading": "Step 8: Vehicle, tools and pricing",
      "paragraphs": [
        "Equip a service vehicle with the gauges, recovery equipment, vacuum pump, leak detection and hand tools your services need, and a stock of common parts. Price from your real costs: labor, vehicle, insurance, parts markup and the hours you can bill. A flat-rate price book lets every technician present the same price for the same job; our flat-rate pricing guide covers the tools."
      ]
    },
    {
      "id": "software",
      "heading": "Step 9: Customers and software",
      "paragraphs": [
        "HVAC service runs on dispatch, equipment history and maintenance agreements that bring customers back twice a year. Our HVAC software guide compares field service tools for HVAC companies."
      ],
      "bullets": [
        "Dispatch and scheduling for service calls and installs.",
        "Equipment records by customer address.",
        "Maintenance agreements with automatic visit scheduling.",
        "Flat-rate quotes, invoices and card payments in the field."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/by-industry/hvac",
      "label": "HVAC software",
      "text": "To compare field service software for HVAC, see"
    },
    {
      "href": "/guides/hvac-maintenance-agreement-software",
      "label": "HVAC maintenance agreement software",
      "text": "To sell and schedule maintenance plans, see"
    },
    {
      "href": "/guides/flat-rate-pricing-software",
      "label": "flat-rate pricing software",
      "text": "To price repairs consistently, see"
    }
  ],
  "faqs": [
    {
      "question": "Do I need a license to start an HVAC business?",
      "answer": "Usually you need more than one. Many states and cities license HVAC or mechanical contractors, and EPA says technicians who service equipment that could release ozone-depleting refrigerants must be Section 608 certified. Check your state licensing board and local permit office."
    },
    {
      "question": "What is EPA Section 608 certification?",
      "answer": "It is EPA’s refrigerant handling certification for technicians who maintain, service, repair or dispose of equipment that could release ozone-depleting refrigerants. EPA lists Core, Type 1, Type 2 and Type 3 test categories and says it does not issue certification cards itself."
    },
    {
      "question": "How much does an HVAC business owner make?",
      "answer": "There is no official figure for owners; it depends on volume, prices and costs. As a benchmark for labor costs, BLS median pay for HVAC mechanics and installers was $61,010 a year in 2025."
    },
    {
      "question": "Do I need an LLC to start an HVAC business?",
      "answer": "Not necessarily. The SBA says doing business under your own legal name needs no registration, while LLCs register with the state. Some state contractor licenses have their own entity rules, so check with your board, an accountant or attorney."
    },
    {
      "question": "What software do HVAC companies use?",
      "answer": "Field service management software for dispatch, equipment history, maintenance agreements, flat-rate quotes and invoices. Our HVAC software guide compares the main options and prices."
    }
  ],
  "bottomLineTitle": "Bottom line on starting an HVAC business",
  "bottomLine": "Get the experience, the state contractor license your state requires and EPA Section 608 certification first. Then plan, register, insure and equip a service vehicle, price from a price book and run dispatch and maintenance agreements in software.",
  "footerLinks": [
    {
      "href": "/by-industry/hvac",
      "label": "HVAC software"
    },
    {
      "href": "/guides/hvac-load-calculation",
      "label": "HVAC load calculation"
    },
    {
      "href": "/guides",
      "label": "All guides"
    }
  ],
  "sources": [
    {
      "name": "EPA: Section 608 technician certification",
      "url": "https://www.epa.gov/section608/section-608-technician-certification-0",
      "checked": "2026-12-05"
    },
    {
      "name": "BLS: Heating, air conditioning and refrigeration mechanics and installers",
      "url": "https://www.bls.gov/ooh/installation-maintenance-and-repair/heating-air-conditioning-and-refrigeration-mechanics-and-installers.htm",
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

export default function HowToStartAnHvacBusinessPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
