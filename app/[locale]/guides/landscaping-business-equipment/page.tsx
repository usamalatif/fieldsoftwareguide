import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/landscaping-business-equipment: targets "landscaping business equipment" (US 260/mo, KD 0); from
 * keyword-research/round2_2026-12-05/page-plan-round2.csv (DataForSEO US data via treg round 2, 2026-12-05).
 * Sources: BLS grounds maintenance workers page (pesticide licensing sentence, read 2026-12-08). The equipment lists
 * are our guidance; no prices are given and no brands are recommended.
 */

const PATH = '/guides/landscaping-business-equipment'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "Landscaping Business Equipment Checklist (2026)",
  "description": "The equipment a landscaping business needs: mowers, trimmers, blowers, hand tools, trailer, safety gear and software for mowing, maintenance and installs.",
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
      "name": "Landscaping equipment",
      "href": "/guides/landscaping-business-equipment"
    }
  ],
  "h1Lead": "Landscaping business equipment",
  "h1Tail": "the checklist for mowing, maintenance and install crews",
  "heroLine": "What to buy before your first route, grouped by the work, plus when treatments need a license. BLS page checked December 8, 2026.",
  "answer": "A landscaping business needs mowing equipment (a mower sized for your properties, a string trimmer, an edger and a blower), hand tools (rakes, shovels, pruners, shears), a truck and trailer, safety gear (eye and hearing protection, gloves, boots) and scheduling and invoicing software. Install crews add wheelbarrows, a sod cutter or tiller and rental equipment for larger jobs. If you will apply fertilizer with weed control or pesticides, check licensing first: BLS notes that most states require licensing for workers who apply pesticides.",
  "tableHeading": "Landscaping equipment checklist",
  "tableNote": "Our checklist for a starting lawn and landscape business. No prices: costs depend on the size of properties you serve.",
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
      "group": "Mowing",
      "items": "Mower sized for your properties (push, walk-behind or zero-turn), spare blades, gas cans",
      "who": "Lawn maintenance"
    },
    {
      "group": "Trimming and edging",
      "items": "String trimmer, stick edger, hedge trimmer, spare line",
      "who": "Lawn maintenance"
    },
    {
      "group": "Cleanup",
      "items": "Backpack or handheld blower, rakes, tarps, leaf bags",
      "who": "Maintenance and cleanups"
    },
    {
      "group": "Hand tools",
      "items": "Shovels, spades, pruners, loppers, shears, hoes, wheelbarrow",
      "who": "All work"
    },
    {
      "group": "Install tools",
      "items": "Tiller or sod cutter (owned or rented), tamper, levels, string lines",
      "who": "Planting and hardscape"
    },
    {
      "group": "Seasonal add-ons",
      "items": "Aerator and dethatcher (often rented), spreaders, snow equipment where you offer it",
      "who": "Seasonal services"
    },
    {
      "group": "Transport",
      "items": "Truck and trailer with ramps, tie-downs and locks",
      "who": "Everyone"
    },
    {
      "group": "Safety gear",
      "items": "Eye and hearing protection, gloves, steel-toe boots, high-visibility vests near roads",
      "who": "Everyone"
    },
    {
      "group": "Maintenance",
      "items": "Blade sharpener, spark plugs, filters, oil and a service log per machine",
      "who": "Everyone"
    },
    {
      "group": "Business tools",
      "items": "Phone, route scheduling, quoting and invoicing software, a way to take payments",
      "who": "Everyone"
    }
  ],
  "sections": [
    {
      "id": "mowing",
      "heading": "Choose a mower for your properties",
      "paragraphs": [
        "Most lawn routes start with residential lots, where a commercial walk-behind or a smaller zero-turn covers the work. Larger commercial properties justify a wider zero-turn. Check gate widths on the properties you serve before you buy: a mower that does not fit through the gate is no help."
      ]
    },
    {
      "id": "rent",
      "heading": "Buy what you use weekly, rent the rest",
      "paragraphs": [
        "Mowers, trimmers and blowers run on every visit, so own them. Aerators, dethatchers, sod cutters and skid steers run a few times a year for most new companies, so rent them until the work is steady."
      ]
    },
    {
      "id": "treatments",
      "heading": "Fertilizer, weed and pest treatments need a license check",
      "paragraphs": [
        "BLS notes that most states require licensing for workers who apply pesticides. Before you add weed control or pest treatments to your services, check your state pesticide regulatory agency for licensing and recordkeeping rules, and budget for the spreader and sprayer equipment the work needs."
      ]
    },
    {
      "id": "upkeep",
      "heading": "Keep machines running",
      "paragraphs": [
        "Breakdowns cost a route day. Sharpen blades on a schedule, keep spare parts on the trailer and log service for each machine so you know when to repair and when to replace."
      ]
    },
    {
      "id": "software",
      "heading": "Software is equipment too",
      "paragraphs": [
        "Route scheduling and invoicing software keeps weekly visits, crew assignments and billing in one place. Our landscaping software guide compares the options."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/guides/how-to-start-a-lawn-care-business",
      "label": "how to start a lawn care business",
      "text": "For the full startup checklist, see"
    },
    {
      "href": "/guides/landscaping-business-plan",
      "label": "landscaping business plan",
      "text": "To budget equipment in your plan, see"
    },
    {
      "href": "/by-industry/landscaping",
      "label": "landscaping software",
      "text": "To compare software for routes and billing, see"
    }
  ],
  "faqs": [
    {
      "question": "What equipment do I need to start a landscaping business?",
      "answer": "A mower sized for your properties, a string trimmer, an edger, a blower, hand tools, a truck and trailer, safety gear and scheduling and invoicing software. Rent aerators, tillers and larger machines until the work is steady."
    },
    {
      "question": "Should I buy a zero-turn mower to start?",
      "answer": "Only if your properties are large enough and the gates are wide enough. Many residential routes start with a commercial walk-behind or a smaller zero-turn."
    },
    {
      "question": "Do I need a license to spray weeds or fertilize?",
      "answer": "Often, for products that contain pesticides. BLS notes that most states require licensing for workers who apply pesticides. Check your state pesticide regulatory agency before you offer treatments."
    },
    {
      "question": "What safety gear do landscapers need?",
      "answer": "Eye and hearing protection, gloves and sturdy boots at minimum, and high-visibility vests when working near roads. Follow each machine’s manual for its own safety requirements."
    }
  ],
  "bottomLineTitle": "Bottom line on landscaping equipment",
  "bottomLine": "Own the machines you use every visit, rent the rest, keep them maintained and check licensing before you add treatments. Size your mower to the properties and gates on your route.",
  "footerLinks": [
    {
      "href": "/guides/how-to-start-a-lawn-care-business",
      "label": "Start a lawn care business"
    },
    {
      "href": "/by-industry/landscaping",
      "label": "Landscaping software"
    },
    {
      "href": "/guides",
      "label": "All guides"
    }
  ],
  "sources": [
    {
      "name": "BLS: Grounds maintenance workers",
      "url": "https://www.bls.gov/ooh/building-and-grounds-cleaning/grounds-maintenance-workers.htm",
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

export default function LandscapingBusinessEquipmentPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
