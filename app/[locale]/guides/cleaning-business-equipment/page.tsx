import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/cleaning-business-equipment: targets "supplies for cleaning business" (US 1,600/mo, KD 10) and
 * "cleaning business supplies" variants; from keyword-research/round2_2026-12-05/page-plan-round2.csv (DataForSEO US data via treg round 2, 2026-12-05).
 * Sources: EPA Safer Choice page (read 2026-12-08). The supply lists are our guidance; no prices are given and
 * no brands are recommended.
 */

const PATH = '/guides/cleaning-business-equipment'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "Cleaning Business Supplies and Equipment Checklist (2026)",
  "description": "The supplies and equipment a cleaning business needs: chemicals, tools, machines, safety gear and office tools, for house and commercial cleaning.",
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
      "name": "Cleaning business supplies",
      "href": "/guides/cleaning-business-equipment"
    }
  ],
  "h1Lead": "Cleaning business supplies",
  "h1Tail": "the equipment checklist for house and commercial cleaning",
  "heroLine": "What to buy before your first clean, grouped by type, with EPA Safer Choice for greener products. EPA page checked December 8, 2026.",
  "answer": "A cleaning business needs five groups of supplies: cleaning products (all-purpose, glass, bathroom, floor and degreaser), tools (microfiber cloths, mops, buckets, brushes and a caddy), equipment (a vacuum and, for commercial work, floor machines), safety gear (gloves and eye protection) and business tools (scheduling and invoicing software). Start with what your first jobs need, buy commercial sizes once you know what you use, and keep each product’s label and safety information with your supplies.",
  "tableHeading": "Cleaning business supplies checklist",
  "tableNote": "Our checklist for a starting house or office cleaning business. No prices: costs depend on your supplier and volume.",
  "columns": [
    {
      "key": "group",
      "label": "Group"
    },
    {
      "key": "items",
      "label": "What to have"
    },
    {
      "key": "who",
      "label": "Needed for"
    }
  ],
  "rows": [
    {
      "group": "Cleaning products",
      "items": "All-purpose cleaner, glass cleaner, bathroom cleaner, floor cleaner, degreaser, disinfectant",
      "who": "House and commercial"
    },
    {
      "group": "Hand tools",
      "items": "Color-coded microfiber cloths, scrub brushes, sponges, squeegee, duster, caddy",
      "who": "House and commercial"
    },
    {
      "group": "Floor care",
      "items": "Microfiber mop and refills, bucket, wet floor signs, vacuum with attachments",
      "who": "House and commercial"
    },
    {
      "group": "Commercial equipment",
      "items": "Backpack or upright commercial vacuum, janitorial cart, floor scrubber or burnisher for larger sites",
      "who": "Commercial and janitorial"
    },
    {
      "group": "Specialty",
      "items": "Carpet spot cleaner, oven and grout cleaners, extension pole for high dusting",
      "who": "Deep and move-out cleans"
    },
    {
      "group": "Safety gear",
      "items": "Gloves, eye protection, masks where a label calls for them, first aid kit",
      "who": "Everyone"
    },
    {
      "group": "Consumables",
      "items": "Trash bags, paper towels, spray bottles with labels",
      "who": "House and commercial"
    },
    {
      "group": "Business tools",
      "items": "Phone, scheduling and invoicing software, checklists per clean, a way to take payments",
      "who": "Everyone"
    }
  ],
  "sections": [
    {
      "id": "start",
      "heading": "Start small, then buy in bulk",
      "paragraphs": [
        "Buy enough for your first few clients and track what you use. Once you know your standard products, commercial concentrates and bulk sizes usually lower the cost per clean. Keep a supply kit per cleaner or per vehicle so every visit starts with the same tools."
      ]
    },
    {
      "id": "green",
      "heading": "Greener products: EPA Safer Choice",
      "paragraphs": [
        "If you market eco-friendly cleaning, EPA’s Safer Choice program can help you choose products. EPA says Safer Choice helps consumers, businesses and purchasers find products that perform and contain ingredients that are safer for human health and the environment. Its site lets you browse Safer Choice certified products by category, including all-purpose cleaners, floor cleaners and tub and tile cleaners, and links to a list of DfE certified disinfectants."
      ]
    },
    {
      "id": "safety",
      "heading": "Safety and labels",
      "paragraphs": [
        "Follow every product label for dilution, ventilation and protective equipment, never mix products the label warns against, and keep each product’s safety data sheet where your team can find it. Label every spray bottle you refill."
      ]
    },
    {
      "id": "microfiber",
      "heading": "Color-code to avoid cross-contamination",
      "paragraphs": [
        "Many cleaning companies assign one cloth color per area, for example one for bathrooms, one for kitchens and one for general dusting. Write your color system into your cleaning checklists so every cleaner follows it."
      ]
    },
    {
      "id": "software",
      "heading": "Software is equipment too",
      "paragraphs": [
        "Scheduling and invoicing software replaces paper calendars and reminders. Our cleaning software guide compares tools for recurring schedules, checklists, quotes and payments."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/guides/how-to-start-a-cleaning-business",
      "label": "how to start a cleaning business",
      "text": "For the full startup checklist, see"
    },
    {
      "href": "/guides/cleaning-business-plan",
      "label": "cleaning business plan",
      "text": "To budget supplies in your plan, see"
    },
    {
      "href": "/by-industry/cleaning",
      "label": "cleaning business software",
      "text": "To compare software for your cleaning company, see"
    }
  ],
  "faqs": [
    {
      "question": "What supplies do I need to start a cleaning business?",
      "answer": "Cleaning products (all-purpose, glass, bathroom, floor, degreaser, disinfectant), microfiber cloths, mops, buckets, brushes, a vacuum, gloves and eye protection, trash bags and labeled spray bottles, plus scheduling and invoicing software."
    },
    {
      "question": "What equipment does a commercial cleaning business need?",
      "answer": "On top of the basic kit, a commercial vacuum, a janitorial cart and, for larger floors, a floor scrubber or burnisher. Buy machines once contracts justify them."
    },
    {
      "question": "How can I find eco-friendly cleaning products?",
      "answer": "EPA’s Safer Choice site lets you browse certified products by category. EPA says the program helps buyers find products with ingredients that are safer for human health and the environment."
    },
    {
      "question": "Should I bring my own supplies or use the client’s?",
      "answer": "Most cleaning businesses bring their own so results are consistent, and some offer to use client products on request. State your policy in your service agreement."
    }
  ],
  "bottomLineTitle": "Bottom line on cleaning business supplies",
  "bottomLine": "Start with a basic kit per cleaner, follow every label, color-code your cloths and buy in bulk once you know what you use. Add commercial machines only when contracts need them.",
  "footerLinks": [
    {
      "href": "/guides/how-to-start-a-cleaning-business",
      "label": "Start a cleaning business"
    },
    {
      "href": "/by-industry/cleaning",
      "label": "Cleaning software"
    },
    {
      "href": "/guides",
      "label": "All guides"
    }
  ],
  "sources": [
    {
      "name": "EPA: Safer Choice",
      "url": "https://www.epa.gov/saferchoice",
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

export default function CleaningBusinessEquipmentPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
