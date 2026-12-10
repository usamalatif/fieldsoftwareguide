import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/work-order-template: targets "work order template" and variants (DataForSEO US 2,900/mo each,
 * KD 2 to 6) and "work order form" (880); treg keyword research round 2, 2026-12-05. Field ideas drawn from
 * the UT Dallas work request form and USF request fields (read 2026-12-05); the template itself is our
 * recommended layout for service businesses, labeled as such.
 */

const PATH = '/guides/work-order-template'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "Work Order Template: Free Fields List and Copy-Paste Form (2026)",
  "description": "A free work order template for service businesses: every field to include, a copy-paste form for Word, Docs or a spreadsheet, and when to move to software.",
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
      "name": "Work order template",
      "href": "/guides/work-order-template"
    }
  ],
  "h1Lead": "Work order template",
  "h1Tail": "the fields to include and a free copy-paste form",
  "heroLine": "A work order layout for contractors and service businesses, with field ideas from published university facilities forms, checked December 5, 2026. Free to copy into Word, Google Docs or a spreadsheet.",
  "answer": "A good work order template has five parts: the order details (number, date, priority), the customer and location, the job (description of the work requested), the work performed (technician, date, labor hours, parts and materials, notes) and the close-out (total, customer signature and completion date). Copy the form below into Word, Google Docs or a spreadsheet, number each order, and keep the completed copy with the invoice. Published facilities forms, such as UT Dallas’s work request form, use the same core fields: requester, date, department, location, the requested work and a signature.",
  "tableHeading": "Work order template fields",
  "tableNote": "Our recommended layout for service businesses. Core request fields match published university facilities forms checked December 5, 2026; the rest are standard job record fields.",
  "columns": [
    {
      "key": "field",
      "label": "Field"
    },
    {
      "key": "enter",
      "label": "What to enter"
    },
    {
      "key": "why",
      "label": "Why it matters"
    }
  ],
  "rows": [
    {
      "field": "Work order number",
      "enter": "A unique sequential number",
      "why": "Lets you find, track and invoice each job"
    },
    {
      "field": "Date and priority",
      "enter": "Date received; emergency, urgent, routine or scheduled",
      "why": "Decides what gets done first"
    },
    {
      "field": "Customer and contact",
      "enter": "Name, phone, email, billing details",
      "why": "Who to call and who pays"
    },
    {
      "field": "Job location",
      "enter": "Address, building, unit or room, access notes",
      "why": "Gets the technician to the right place"
    },
    {
      "field": "Work requested",
      "enter": "The problem or task in the customer’s words, with when it started",
      "why": "Sets the scope before work begins"
    },
    {
      "field": "Equipment",
      "enter": "Make, model and serial number if relevant",
      "why": "Right parts on the first visit, plus history"
    },
    {
      "field": "Assigned to and schedule",
      "enter": "Technician or crew, date and time window",
      "why": "Accountability and customer expectations"
    },
    {
      "field": "Work performed",
      "enter": "What was done, findings, recommendations",
      "why": "Record for warranty, follow-up and disputes"
    },
    {
      "field": "Labor",
      "enter": "Start and end time or hours, by technician",
      "why": "Billing and job costing"
    },
    {
      "field": "Parts and materials",
      "enter": "Item, quantity, unit price",
      "why": "Billing and inventory"
    },
    {
      "field": "Totals",
      "enter": "Labor, materials, tax, total",
      "why": "Becomes the invoice"
    },
    {
      "field": "Sign-off",
      "enter": "Customer signature, technician signature, completion date",
      "why": "Proof the work was done and accepted"
    }
  ],
  "sections": [
    {
      "id": "copy",
      "heading": "Free work order form to copy",
      "paragraphs": [
        "Copy these lines into a Word or Google Docs page, or use each line as a column in a spreadsheet. Print it, or fill it on a tablet."
      ],
      "bullets": [
        "WORK ORDER #: ______   Date received: ______   Priority: Emergency / Urgent / Routine / Scheduled",
        "Customer: ______   Phone: ______   Email: ______",
        "Job address: ______   Unit/room: ______   Access notes: ______",
        "Work requested: ______",
        "Equipment (make / model / serial): ______",
        "Assigned to: ______   Scheduled date and time: ______",
        "Work performed and findings: ______",
        "Labor: technician ______ start ______ end ______ hours ______",
        "Parts and materials: item ______ qty ______ unit price ______ total ______",
        "Labor total: ______   Materials total: ______   Tax: ______   TOTAL: ______",
        "Customer signature: ______   Technician signature: ______   Completed on: ______"
      ]
    },
    {
      "id": "examples",
      "heading": "What published work order forms include",
      "paragraphs": [
        "UT Dallas’s physical plant work request form asks for the requestor, date, mail station, department, account number, phone extension, request type, location of work (building, room, area), the requested work or problem, room availability, the date and time the work is required, and a printed name and signature. USF Facilities asks for requester and location details (name, contact, department, building, room) and a detailed description of the issue, including when it started. Both leave priority to the facilities team, which assigns it after the request comes in."
      ]
    },
    {
      "id": "tips",
      "heading": "Tips for using a work order template",
      "bullets": [
        "Number every work order and never reuse a number.",
        "Write the work requested before the visit and the work performed after it; do not mix them.",
        "Record labor and parts on site, not from memory at the end of the week.",
        "Take before and after photos and note where they are saved.",
        "Get the customer’s signature before you leave, then turn the work order into an invoice the same day."
      ]
    },
    {
      "id": "software",
      "heading": "When to move from a template to software",
      "paragraphs": [
        "Paper and spreadsheet templates work for a handful of jobs a week. Once you have several technicians, recurring jobs or customers who want online booking, work order software saves the retyping: it creates the work order from a call, booking or approved quote, sends it to the technician’s phone with the customer history, captures photos and signatures, and turns it into an invoice. Some tools have free plans or trials; our work order management software guide compares them."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/guides/what-is-a-work-order",
      "label": "what a work order is",
      "text": "For types, priorities and the process, see"
    },
    {
      "href": "/guides/work-order-management-software",
      "label": "work order management software",
      "text": "To move from paper to software, see"
    },
    {
      "href": "/guides/field-service-forms-and-checklists",
      "label": "field service forms and checklists",
      "text": "For digital forms and checklists, see"
    }
  ],
  "faqs": [
    {
      "question": "What should be on a work order template?",
      "answer": "A work order number, date and priority, customer and contact, job location, the work requested, equipment details, assigned technician and schedule, work performed, labor, parts and materials, totals and signatures with a completion date."
    },
    {
      "question": "Is there a free work order template?",
      "answer": "Yes. The copy-paste form on this page is free to use in Word, Google Docs or a spreadsheet."
    },
    {
      "question": "How do I make a work order form in Word or Excel?",
      "answer": "In Word or Docs, paste the form lines from this page and replace the blanks with table cells. In Excel or Sheets, make each field a column and each work order a row, with the work order number in the first column."
    },
    {
      "question": "What is the difference between a work order and an invoice?",
      "answer": "The work order authorizes and records the job: what was requested, who did it, and the labor and materials used. The invoice bills the customer for it. In field service software, the completed work order usually becomes the invoice."
    },
    {
      "question": "When should I use work order software instead of a template?",
      "answer": "When you have several technicians, recurring jobs or customers booking online. Software creates work orders automatically, sends them to phones, captures photos and signatures and invoices from them."
    }
  ],
  "bottomLineTitle": "Bottom line on work order templates",
  "bottomLine": "Use the fields above for every job: number, priority, customer, location, work requested, technician, work performed, labor, parts, totals and signatures. A template works for a few jobs a week; move to work order software when retyping and lost paper start costing you time.",
  "footerLinks": [
    {
      "href": "/guides/what-is-a-work-order",
      "label": "What is a work order"
    },
    {
      "href": "/guides/work-order-management-software",
      "label": "Work order software"
    },
    {
      "href": "/guides",
      "label": "All guides"
    }
  ],
  "sources": [
    {
      "name": "UT Dallas Physical Plant: Work Order System (UTDBP3075)",
      "url": "https://policy.utdallas.edu/utdbp3075",
      "checked": "2026-12-05"
    },
    {
      "name": "University of South Florida Facilities: Work requests",
      "url": "https://www.usf.edu/facilities/service-center/work-requests.aspx",
      "checked": "2026-12-05"
    },
    {
      "name": "University of Washington Tacoma Facilities: Work order request",
      "url": "https://www.tacoma.uw.edu/fa/facilities/work-order-request",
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

export default function WorkOrderTemplatePage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
