import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/pressure-washing-business-equipment: targets "equipment for pressure washing business" (US 320/mo, KD 20); from
 * keyword-research/round2_2026-12-05/page-plan-round2.csv (DataForSEO US data via treg round 2, 2026-12-05).
 * Sources: Ohio EPA mobile power washing fact sheet (a state document, attributed to Ohio EPA only, read 2026-12-05).
 * The equipment lists are our guidance; no prices are given and no brands are recommended.
 */

const PATH = '/guides/pressure-washing-business-equipment'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "Pressure Washing Business Equipment Checklist (2026)",
  "description": "The equipment a pressure washing business needs: washer, surface cleaner, soft wash system, hoses, water supply, wash water recovery, safety gear and software.",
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
      "name": "Pressure washing equipment",
      "href": "/guides/pressure-washing-business-equipment"
    }
  ],
  "h1Lead": "Pressure washing business equipment",
  "h1Tail": "the checklist for house washing, flatwork and commercial jobs",
  "heroLine": "What to buy before your first job, grouped by type, plus the wash water rules that decide whether you need recovery gear. Ohio EPA fact sheet checked December 5, 2026.",
  "answer": "A pressure washing business needs a pressure washer sized for the work, a surface cleaner for flatwork, a soft wash system for siding and roofs, hoses, reels and nozzles, a water supply plan, chemicals stored and mixed as labeled, safety gear, a truck or trailer to carry it all and scheduling and invoicing software. If you wash commercial lots, add wash water recovery equipment: Ohio EPA, for example, says power washing wastewater is industrial wastewater that cannot go into storm drains.",
  "tableHeading": "Pressure washing equipment checklist",
  "tableNote": "Our checklist for a starting pressure washing business. No prices: costs depend on the size of rig you build.",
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
      "group": "Pressure washer",
      "items": "A machine with the flow and pressure your jobs need, nozzles, unloader and spare parts",
      "who": "All work"
    },
    {
      "group": "Flatwork",
      "items": "Surface cleaner for driveways, sidewalks and patios; extension wands",
      "who": "Driveways and concrete"
    },
    {
      "group": "Soft wash system",
      "items": "Low-pressure pump, chemical tank, hose and reel for siding, roofs and delicate surfaces",
      "who": "House and roof washing"
    },
    {
      "group": "Hoses and fittings",
      "items": "Pressure hose, garden hose, reels, quick-connects, filters",
      "who": "All work"
    },
    {
      "group": "Water supply",
      "items": "Buffer tank or a plan for customer water, with backflow protection where required",
      "who": "All work"
    },
    {
      "group": "Wash water control",
      "items": "Drain covers, berms or mats and a recovery vacuum where local rules require it",
      "who": "Commercial lots and fleets"
    },
    {
      "group": "Chemicals",
      "items": "Detergents and cleaners for each surface, stored and mixed as the label says",
      "who": "House, roof and flatwork"
    },
    {
      "group": "Safety gear",
      "items": "Eye protection, gloves, chemical-resistant boots, hearing protection, ladders rated for the work",
      "who": "Everyone"
    },
    {
      "group": "Transport",
      "items": "Truck or trailer with tie-downs for the rig and tanks",
      "who": "All work"
    },
    {
      "group": "Business tools",
      "items": "Phone, quoting, scheduling and invoicing software, a way to take payments",
      "who": "Everyone"
    }
  ],
  "sections": [
    {
      "id": "size",
      "heading": "Size the machine to your jobs",
      "paragraphs": [
        "Flow (gallons per minute) does most of the cleaning on flatwork, while pressure helps with stubborn stains. A starter rig for house washing and driveways is smaller than a commercial rig for parking lots and fleets. Buy for the jobs you will actually sell in your first season, and leave room in the trailer layout to grow."
      ]
    },
    {
      "id": "softwash",
      "heading": "Soft washing for siding and roofs",
      "paragraphs": [
        "High pressure can damage siding, roofs, wood and window seals. Many pressure washing businesses add a soft wash system that applies cleaning solution at low pressure and rinses gently. Follow each product label for mixing, plant protection and safety gear."
      ]
    },
    {
      "id": "water",
      "heading": "Wash water: check the rules before you buy recovery gear",
      "paragraphs": [
        "Ohio EPA’s fact sheet on mobile power washing (June 2025) is one state example. It says wastewater generated by power washing is considered industrial wastewater under the Clean Water Act, that this is true even with biodegradable soaps, and that you cannot discharge it directly into storm drains, including parking lot drains that lead to storm sewers. Rules vary by state and city, so check with your state environmental agency and local sewer authority, and budget for recovery equipment if you will wash commercial lots."
      ]
    },
    {
      "id": "start",
      "heading": "Start small and add as you sell",
      "paragraphs": [
        "A washer, surface cleaner, hoses and safety gear cover most residential jobs. Add a soft wash system when you sell house and roof washing, and recovery equipment when you take on commercial and fleet work."
      ]
    },
    {
      "id": "software",
      "heading": "Software is equipment too",
      "paragraphs": [
        "Quoting and scheduling software lets you send prices from the driveway, book jobs and collect payment. Our pressure washing software guide compares the options."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/guides/how-to-start-a-pressure-washing-business",
      "label": "how to start a pressure washing business",
      "text": "For the full startup checklist, see"
    },
    {
      "href": "/guides/pressure-washing-business-plan",
      "label": "pressure washing business plan",
      "text": "To budget equipment in your plan, see"
    },
    {
      "href": "/by-industry/pressure-washing",
      "label": "pressure washing software",
      "text": "To compare software for quotes and scheduling, see"
    }
  ],
  "faqs": [
    {
      "question": "What equipment do I need to start a pressure washing business?",
      "answer": "A pressure washer sized for your jobs, a surface cleaner, hoses and nozzles, a water supply plan, chemicals for each surface, safety gear, a truck or trailer and quoting and invoicing software. Add a soft wash system for siding and roofs."
    },
    {
      "question": "Do I need wash water recovery equipment?",
      "answer": "It depends on where you work and what you wash. Ohio EPA, for example, says power washing wastewater cannot go into storm drains, even with biodegradable soap. Check your state and city rules, especially for commercial lots."
    },
    {
      "question": "Do I need soft wash equipment?",
      "answer": "If you will wash siding, roofs or other delicate surfaces, yes. High pressure can damage them, so many businesses apply cleaning solution at low pressure and rinse gently."
    },
    {
      "question": "Should I buy a trailer or a truck skid?",
      "answer": "Either works. A trailer keeps your truck free for other use; a skid unit in a truck bed is more compact. Choose by the size of your rig and tanks and where you park."
    }
  ],
  "bottomLineTitle": "Bottom line on pressure washing equipment",
  "bottomLine": "Buy for the jobs you will sell first: washer, surface cleaner, hoses and safety gear. Add soft wash for houses and roofs, and recovery gear once you know your local wash water rules and take on commercial work.",
  "footerLinks": [
    {
      "href": "/guides/how-to-start-a-pressure-washing-business",
      "label": "Start a pressure washing business"
    },
    {
      "href": "/by-industry/pressure-washing",
      "label": "Pressure washing software"
    },
    {
      "href": "/guides",
      "label": "All guides"
    }
  ],
  "sources": [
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

export default function PressureWashingBusinessEquipmentPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
