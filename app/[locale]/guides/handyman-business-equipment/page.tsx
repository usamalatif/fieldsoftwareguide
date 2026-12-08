import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/handyman-business-equipment: targets "handyman business tools" (US 90/mo, KD 0); from
 * keyword-research/round2_2026-12-05/page-plan-round2.csv (DataForSEO US data via treg round 2, 2026-12-05).
 * Sources: EPA RRP contractors page (read 2026-12-08) and the California CSLB minor work bulletin (California only,
 * read 2026-12-05). The tool lists are our guidance; no prices are given and no brands are recommended.
 */

const PATH = '/guides/handyman-business-equipment'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "Handyman Business Tools and Equipment Checklist (2026)",
  "description": "The tools a handyman business needs: hand tools, power tools, ladders, fasteners, safety gear, lead-safe supplies, a work vehicle and business software.",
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
      "name": "Handyman tools",
      "href": "/guides/handyman-business-equipment"
    }
  ],
  "h1Lead": "Handyman business tools",
  "h1Tail": "the equipment checklist for repair and small project work",
  "heroLine": "What to carry before your first job, grouped by type, plus the EPA lead-safe rule for older homes. EPA page checked December 8, 2026.",
  "answer": "A handyman business needs hand tools (hammer, screwdrivers, pliers, wrenches, tape measure, level, utility knife), power tools (a drill and impact driver, circular saw, oscillating multi-tool and a shop vacuum), ladders, a stock of fasteners and common parts, safety gear, a vehicle set up for tools and business software for quotes and invoices. If you will disturb paint in homes built before 1978, EPA says firms must be certified under its Renovation, Repair and Painting rule, which includes sole proprietorships.",
  "tableHeading": "Handyman tools checklist",
  "tableNote": "Our checklist for a starting handyman business. No prices: buy for the jobs you take most.",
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
      "group": "Hand tools",
      "items": "Hammer, screwdriver set, pliers, wrenches, tape measure, levels, utility knife, pry bar, stud finder",
      "who": "Every job"
    },
    {
      "group": "Power tools",
      "items": "Cordless drill and impact driver, circular saw, oscillating multi-tool, jigsaw, spare batteries",
      "who": "Most jobs"
    },
    {
      "group": "Ladders",
      "items": "Step ladder and an extension ladder rated for the work",
      "who": "Mounting, lights, gutters"
    },
    {
      "group": "Mounting and assembly",
      "items": "Anchors, bit sets, wall mounts kit, furniture assembly tools",
      "who": "TV mounting, shelves, assembly"
    },
    {
      "group": "Repair stock",
      "items": "Screws, nails, anchors, caulk, patching compound, faucet and toilet parts",
      "who": "Repairs"
    },
    {
      "group": "Painting and patching",
      "items": "Putty knives, sanding tools, brushes, rollers, drop cloths, painter’s tape",
      "who": "Drywall and paint touch-ups"
    },
    {
      "group": "Lead-safe supplies",
      "items": "Plastic sheeting, tape, HEPA vacuum and cleaning supplies for covered work",
      "who": "Pre-1978 homes, if certified"
    },
    {
      "group": "Safety gear",
      "items": "Eye and hearing protection, gloves, dust masks or respirators, first aid kit",
      "who": "Everyone"
    },
    {
      "group": "Vehicle setup",
      "items": "Shelving or bins, tool bags, a cart for carrying tools inside",
      "who": "Everyone"
    },
    {
      "group": "Business tools",
      "items": "Phone, quoting, scheduling and invoicing software, a way to take payments",
      "who": "Everyone"
    }
  ],
  "sections": [
    {
      "id": "start",
      "heading": "Start with the jobs you take most",
      "paragraphs": [
        "Most handyman calls are repairs, mounting, assembly and small carpentry. A good drill and impact driver, a core set of hand tools, a ladder and a stocked parts bin cover a large share of them. Buy specialty tools when a job pays for them, and rent large tools for one-off projects."
      ]
    },
    {
      "id": "lead",
      "heading": "Older homes: the EPA lead-safe rule",
      "paragraphs": [
        "EPA’s Renovation, Repair and Painting (RRP) rule applies to work in houses, apartments and child-occupied facilities, such as schools and child care centers, built before 1978. EPA says that, in general, anyone paid to perform work that disturbs paint in that housing must be certified, including sole proprietorships, and that firms cannot advertise or perform covered work without firm certification. EPA lists a minor repair exemption for work that disturbs six square feet or less of paint per room inside, or 20 square feet or less outside, but says window replacement and demolition of painted surfaces are always covered. Check the EPA page and your state before taking this work."
      ]
    },
    {
      "id": "limits",
      "heading": "Tools do not change your license limits",
      "paragraphs": [
        "Owning the tools for a job does not mean you can legally take it. States draw a line between handyman work and licensed contracting. In California, for example, the CSLB says unlicensed work is limited to $1,000 per job, with no permit required and no employees. Check your state rules, and refer licensed electrical, plumbing and HVAC work to licensed trades."
      ]
    },
    {
      "id": "organize",
      "heading": "Organize the vehicle",
      "paragraphs": [
        "Time spent hunting for a tool is unpaid. Use labeled bins for fasteners and parts, keep a restock list and refill after each week, and carry tools into homes in a bag or cart to protect floors."
      ]
    },
    {
      "id": "software",
      "heading": "Software is equipment too",
      "paragraphs": [
        "Quoting, scheduling and invoicing software lets you price jobs on site, book the next visit and get paid before you leave. Our handyman software guide compares the options."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/guides/how-to-start-a-handyman-business",
      "label": "how to start a handyman business",
      "text": "For licensing limits and the full startup checklist, see"
    },
    {
      "href": "/guides/handyman-business-plan",
      "label": "handyman business plan",
      "text": "To budget tools and set your rates, see"
    },
    {
      "href": "/by-industry/handyman",
      "label": "handyman software",
      "text": "To compare software for quotes and invoices, see"
    }
  ],
  "faqs": [
    {
      "question": "What tools do I need to start a handyman business?",
      "answer": "A core set of hand tools, a cordless drill and impact driver, a circular saw, an oscillating multi-tool, ladders, a stock of fasteners and repair parts, safety gear and software for quotes and invoices. Add specialty tools as jobs pay for them."
    },
    {
      "question": "Do I need EPA lead certification as a handyman?",
      "answer": "If you will be paid for work that disturbs paint in homes or child-occupied facilities built before 1978, EPA says you generally must be certified, including sole proprietorships, unless the work fits its minor repair exemption. Check the EPA RRP page for details."
    },
    {
      "question": "Should I buy or rent large tools?",
      "answer": "Buy what you use every week and rent large or specialty tools, such as floor sanders or tile saws, until you have steady work for them."
    },
    {
      "question": "Can I take any job I have the tools for?",
      "answer": "No. States limit what unlicensed handyman work can include. In California, for example, the CSLB says unlicensed work is limited to $1,000 per job. Check your state rules."
    }
  ],
  "bottomLineTitle": "Bottom line on handyman tools",
  "bottomLine": "Start with a core kit for repairs, mounting and assembly, keep the vehicle organized and buy specialty tools as jobs pay for them. Check EPA lead-safe rules before you disturb paint in pre-1978 homes, and stay within your state’s handyman limits.",
  "footerLinks": [
    {
      "href": "/guides/how-to-start-a-handyman-business",
      "label": "Start a handyman business"
    },
    {
      "href": "/by-industry/handyman",
      "label": "Handyman software"
    },
    {
      "href": "/guides",
      "label": "All guides"
    }
  ],
  "sources": [
    {
      "name": "EPA: Renovation, Repair and Painting Program: Contractors",
      "url": "https://www.epa.gov/lead/renovation-repair-and-painting-program-contractors",
      "checked": "2026-12-08"
    },
    {
      "name": "California CSLB: AB 2622 minor work exemption bulletin (December 2024)",
      "url": "https://www.cslb.ca.gov/Resources/IndustryBulletins/2024/AB%202622%20Implementation.FINAL.pdf",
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

export default function HandymanBusinessEquipmentPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
