import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/how-to-start-a-field-service-business: hub for the startup steps every trade shares (business plan formats, structure and
 * registration, EIN, licenses, insurance, Google Business Profile, reviews, Local Services Ads).
 * 2026-12-12 (MERGE-DAY): created after the AdSense rejection. The trade start, business plan and
 * marketing guides repeated these SBA, IRS, Google and FTC paragraphs word for word (35 to 55% shared
 * text); they now keep their trade-specific content and link here. Facts are the ones those pages
 * already carried, checked 2026-12-05 (SBA, IRS) and 2026-12-08 (SBA plan page, Google, FTC); no new
 * claims. Not legal or tax advice.
 */

const PATH = '/guides/how-to-start-a-field-service-business'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "How to Start a Field Service Business (2026): Plan, Register, Insure",
  "description": "The startup steps every trade shares: business plan, DBA or LLC, a free EIN, licenses, insurance, Google profile and reviews, from SBA, IRS, Google and FTC.",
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
      "name": "How to start a field service business",
      "href": "/guides/how-to-start-a-field-service-business"
    }
  ],
  "h1Lead": "How to start a field service business",
  "h1Tail": "the steps every trade shares, from plan to first review",
  "heroLine": "Business plan, registration, EIN, licenses, insurance and local marketing, from SBA, IRS, Google and FTC pages checked December 2026. Trade licenses and pricing are in our guides for each trade.",
  "answer": "Every field service business goes through the same core steps, whatever the trade. Write a business plan (the SBA describes a detailed traditional format and a one-page lean format), choose a structure and register a DBA or an LLC if you need one, get a free EIN from the IRS, check state, county and city licenses, and get liability insurance, plus the coverage employers must carry. Then set up a verified Google Business Profile, ask every customer for an honest review and run jobs in field service software. Trade licenses, such as plumbing, electrical or pest control licenses, are covered in each trade guide.",
  "tableHeading": "Startup steps every trade shares",
  "tableNote": "From SBA, IRS, Google and FTC pages, checked December 5 and 8, 2026. General information, not legal or tax advice; rules vary by state, county and city.",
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
      "step": "1. Business plan",
      "what": "Traditional plan if you will borrow; one-page lean plan to start",
      "where": "SBA business plan guide"
    },
    {
      "step": "2. Structure and registration",
      "what": "Sole proprietor, LLC or corporation; register a DBA or entity if needed",
      "where": "SBA; your Secretary of State"
    },
    {
      "step": "3. EIN",
      "what": "Apply online with the IRS; it is free",
      "where": "IRS EIN page"
    },
    {
      "step": "4. Licenses and permits",
      "what": "State, county and city licenses, plus your trade license",
      "where": "SBA; Secretary of State; city hall; your trade board"
    },
    {
      "step": "5. Insurance",
      "what": "Liability quotes; employers have required coverage",
      "where": "SBA insurance guide; a licensed agent"
    },
    {
      "step": "6. Google Business Profile",
      "what": "Verify, list services and service area, add photos, reply to reviews",
      "where": "Google Business Profile Help"
    },
    {
      "step": "7. Reviews",
      "what": "Ask every customer; never pay or discount for a review",
      "where": "FTC rule on consumer reviews"
    },
    {
      "step": "8. Software",
      "what": "Scheduling, quotes, invoices and payments in one app",
      "where": "Our software guides by trade"
    }
  ],
  "sections": [
    {
      "id": "plan",
      "heading": "Step 1: Write a business plan",
      "paragraphs": [
        "The SBA describes two formats. It says traditional business plans are more common, use a standard structure and encourage you to go into detail in each section, and that lenders and investors commonly request this kind of plan. It says lean startup plans can take as little as one hour to make and are typically only one page, and that there is no right or wrong way to write a business plan.",
        "The SBA traditional format includes an executive summary, company description, market analysis, organization and management, service or product line, marketing and sales, funding request and financial projections. The SBA lists nine components for a lean startup plan: key partnerships, key activities, key resources, value proposition, customer relationships, customer segments, channels, cost structure and revenue streams.",
        "For most one-truck or one-van starts, a lean plan that covers your services, customers, costs and revenue is enough. Our business plan guides, listed at the end of this page, fill in every section for a specific trade."
      ]
    },
    {
      "id": "register",
      "heading": "Step 2: Choose a structure and register",
      "paragraphs": [
        "The SBA says that if you do business as yourself under your legal name, you will not need to register anywhere, and that most states require you to register a DBA (“doing business as”) name if you use one. LLCs and corporations register with the state where they do business.",
        "Which structure suits you depends on liability and taxes, so ask an accountant or attorney before you decide."
      ]
    },
    {
      "id": "ein",
      "heading": "Step 3: Get a free EIN",
      "paragraphs": [
        "The IRS says you never have to pay a fee for an Employer Identification Number and that you can get one online directly from the IRS in minutes. It says you generally need an EIN to hire employees, operate a partnership or corporation, or pay certain taxes, and that an LLC or corporation should be formed through the Secretary of State before applying."
      ]
    },
    {
      "id": "licenses",
      "heading": "Step 4: Licenses and permits",
      "paragraphs": [
        "The SBA says states regulate a broader range of activities than the federal government and suggests checking your Secretary of State’s website, plus county and city rules, for the licenses and permits you need. Some licenses must be renewed, so note expiration dates.",
        "Many trades also need a trade license from a state board, such as a plumbing, electrical, contractor or pest control license, and some jobs need permits. Those rules differ by trade and state, so each of our trade guides covers them separately."
      ]
    },
    {
      "id": "insurance",
      "heading": "Step 5: Insurance",
      "paragraphs": [
        "The SBA lists general liability insurance for claims such as bodily injury and property damage, which matters when you work in other people’s homes and buildings. It says the federal government requires every business with employees to carry workers’ compensation, unemployment and disability insurance, and that some states require more.",
        "Get quotes from a licensed agent and describe your actual work, such as ladder or roof work, chemicals or installs, because that affects what coverage you need. Some clients and some trade licenses also ask for a bond."
      ]
    },
    {
      "id": "local-marketing",
      "heading": "Step 6: Get found locally: Google profile, reviews and ads",
      "paragraphs": [
        "Google says local results are mainly based on relevance, distance and prominence (its help page also calls the third factor popularity). It defines relevance as how well a Business Profile matches what someone is searching for, distance as how far each business is from the customer searching, and prominence as how well-known a business is, based partly on how many websites link to it and how many reviews it has. Google also says there is no way to request or pay for a better local ranking.",
        "Ask every customer for a review, but never buy them. The FTC’s final rule on consumer reviews, announced August 14, 2024, prohibits buying or selling fake reviews and offering compensation or incentives on the condition that a review says something positive or negative. The FTC says it can seek civil penalties against knowing violators. Undisclosed reviews from employees or relatives are also covered, so keep reviews to real customers.",
        "Google’s Local Services Ads appear in Google Search when people look for the services you offer in the areas you choose. Google says you pay only for leads related to your business and services. Before ads run, Google asks for a license or business registration, and providers who complete its screening show a Google Verified badge.",
        "What Google’s Business Profile help page recommends, in short:"
      ],
      "bullets": [
        "Verify your business. Google says verification makes the profile more likely to show up in search results.",
        "Fill in complete and accurate details: services, service area, hours and phone. Google says businesses with complete and accurate info are more likely to show up in local results.",
        "Reply to reviews. Google says replying shows you value feedback and that more reviews and positive ratings can help local ranking.",
        "Add photos of real jobs, your team and your vehicles."
      ]
    },
    {
      "id": "software",
      "heading": "Step 7: Run jobs in software from day one",
      "paragraphs": [
        "Field service management software keeps scheduling, quotes, invoices and payments in one place, so jobs do not live on paper. Ask each new customer how they found you and record it there; after a few months you will know which channels bring booked jobs, not just calls."
      ],
      "more": {
        "text": "To see what to look for and what it costs, read",
        "href": "/guides/what-is-field-service-management-software",
        "label": "what field service management software is"
      }
    },
    {
      "id": "by-trade",
      "heading": "Startup guides by trade",
      "paragraphs": [
        "The steps above are the same for every trade. What changes is the trade license, the equipment, how you price and which software features matter. Each trade guide covers those parts:"
      ],
      "bullets": [
        "HVAC, plumbing, electrical and roofing: state trade and contractor licensing, permits and safety training.",
        "Pest control and lawn care: pesticide licensing and applicator certification.",
        "Cleaning, window cleaning, pressure washing, pool cleaning and handyman: services, route pricing, wash water and chemical rules, and the limits on unlicensed work."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/guides/how-to-start-an-hvac-business",
      "label": "how to start an HVAC business",
      "text": "For HVAC licensing and EPA Section 608 certification, see"
    },
    {
      "href": "/guides/how-to-start-a-plumbing-business",
      "label": "how to start a plumbing business",
      "text": "For plumbing licenses, see"
    },
    {
      "href": "/guides/how-to-start-an-electrical-business",
      "label": "how to start an electrical business",
      "text": "For electrician and electrical contractor licenses, see"
    },
    {
      "href": "/guides/how-to-start-a-roofing-business",
      "label": "how to start a roofing business",
      "text": "For roofing licenses and safety training, see"
    },
    {
      "href": "/guides/how-to-start-a-pest-control-business",
      "label": "how to start a pest control business",
      "text": "For pest control licensing, see"
    },
    {
      "href": "/guides/how-to-start-a-lawn-care-business",
      "label": "how to start a lawn care business",
      "text": "For lawn care and pesticide rules, see"
    },
    {
      "href": "/guides/how-to-start-a-cleaning-business",
      "label": "how to start a cleaning business",
      "text": "For residential and commercial cleaning, see"
    },
    {
      "href": "/guides/how-to-start-a-window-cleaning-business",
      "label": "how to start a window cleaning business",
      "text": "For window cleaning routes and ladder work, see"
    },
    {
      "href": "/guides/how-to-start-a-pressure-washing-business",
      "label": "how to start a pressure washing business",
      "text": "For wash water rules, see"
    },
    {
      "href": "/guides/how-to-start-a-pool-cleaning-business",
      "label": "how to start a pool cleaning business",
      "text": "For pool routes and chemical licensing, see"
    },
    {
      "href": "/guides/how-to-start-a-handyman-business",
      "label": "how to start a handyman business",
      "text": "For handyman license limits, see"
    },
    {
      "href": "/guides/contractor-review-management-software",
      "label": "review management software",
      "text": "To ask every customer for a review automatically, see"
    }
  ],
  "faqs": [
    {
      "question": "Do I need an LLC to start a service business?",
      "answer": "Not necessarily. The SBA says that if you do business as yourself under your legal name, you will not need to register anywhere, while LLCs and corporations register with the state. An LLC is a choice about liability and taxes, so ask an accountant or attorney."
    },
    {
      "question": "Does an EIN cost money?",
      "answer": "No. The IRS says you never have to pay a fee for an Employer Identification Number and that you can apply online directly with the IRS. You generally need one to hire employees, operate a partnership or corporation, or pay certain taxes."
    },
    {
      "question": "What insurance does a new service business need?",
      "answer": "The SBA lists general liability insurance for claims such as bodily injury and property damage, and says businesses with employees must carry workers’ compensation, unemployment and disability insurance, with some states requiring more. A licensed agent can quote coverage for your trade."
    },
    {
      "question": "Can I pay Google to rank higher in local results?",
      "answer": "No. Google says there is no way to request or pay for a better local ranking. Local Services Ads are paid placements, separate from the local ranking."
    },
    {
      "question": "Can I offer a discount in exchange for a positive review?",
      "answer": "No. The FTC’s rule on consumer reviews prohibits compensation or incentives conditioned on a review expressing a particular sentiment, positive or negative. You can ask every customer for an honest review."
    }
  ],
  "bottomLineTitle": "Bottom line on starting a field service business",
  "bottomLine": "Start lean: a one-page plan, the right registration, a free EIN, local and trade licenses, and liability insurance. Then build a verified Google profile, ask every customer for an honest review and run jobs in software from the first day. Your trade guide covers the license and pricing details.",
  "footerLinks": [
    {
      "href": "/for-small-business",
      "label": "Software for small businesses"
    },
    {
      "href": "/free",
      "label": "Free field service software"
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
    },
    {
      "name": "Google Business Profile Help: Tips to improve your local ranking on Google",
      "url": "https://support.google.com/business/answer/7091?hl=en",
      "checked": "2026-12-08"
    },
    {
      "name": "Google Local Services Help: Getting started with Local Services Ads (United States)",
      "url": "https://support.google.com/localservices/answer/6224841?hl=en&co=GENIE.CountryCode%3DUS",
      "checked": "2026-12-08"
    },
    {
      "name": "FTC: Final rule banning fake reviews and testimonials (August 14, 2024)",
      "url": "https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials",
      "checked": "2026-12-08"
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

export default function HowToStartAFieldServiceBusinessPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
