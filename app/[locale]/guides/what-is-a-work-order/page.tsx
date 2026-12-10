import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/what-is-a-work-order: targets "work order" (DataForSEO US 9,900/mo, KD 0) and "what is a work
 * order" (1,000, KD 3 to 14); treg keyword research round 2, 2026-12-05. Sources: facilities policies and
 * pages from UT Dallas, UW Tacoma, USF, Oakland University and Cal Poly Humboldt, read 2026-12-05. No
 * standards body definition is cited (none read). Software tools stay on /guides/work-order-management-software.
 */

const PATH = '/guides/what-is-a-work-order'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = { path: PATH, ...{
  "title": "What Is a Work Order? Definition, Types and Process (2026)",
  "description": "What a work order is, how it differs from a work request, the main types, priority levels and the steps from request to closing, with real examples.",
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
      "name": "What is a work order?",
      "href": "/guides/what-is-a-work-order"
    }
  ],
  "h1Lead": "What is a work order?",
  "h1Tail": "definition, types, priorities and the process from request to close",
  "heroLine": "How maintenance and service teams use work orders, with examples from university facilities policies, checked December 5, 2026, and how field service software handles them.",
  "answer": "A work order is the document that authorizes and tracks a specific job: what needs to be done, where, by whom, by when, and the labor and materials used. It usually starts as a work request from a customer or occupant; once the request is reviewed and approved, a work order is created, given a priority, assigned to a technician, completed and closed. UT Dallas, for example, describes its work order system as the basis of its maintenance and service operations, generating a work order from each work request and directing the job through to completion.",
  "tableHeading": "Common types of work orders",
  "tableNote": "Types as named in the facilities policies and pages listed in the sources, checked December 5, 2026. Names vary between organizations.",
  "columns": [
    {
      "key": "type",
      "label": "Type"
    },
    {
      "key": "what",
      "label": "What it covers"
    },
    {
      "key": "example",
      "label": "Example from the sources"
    }
  ],
  "rows": [
    {
      "type": "Preventive maintenance",
      "what": "Scheduled work to keep equipment running before it fails",
      "example": "Cal Poly Humboldt generates PM work orders weekly from its maintenance software"
    },
    {
      "type": "Corrective or repair",
      "what": "Fixing something that has failed or is not working right",
      "example": "Oakland University lists preventive or corrective maintenance as non-chargeable work orders"
    },
    {
      "type": "Emergency",
      "what": "Immediate risk to safety, security or operations",
      "example": "USF lists building-wide power outages and gas leaks"
    },
    {
      "type": "Same day or urgent",
      "what": "Needs prompt attention but is not an emergency",
      "example": "USF lists inoperable door hardware and loose handrails"
    },
    {
      "type": "Routine",
      "what": "Scheduled in order of arrival",
      "example": "USF lists burned-out light bulbs and ceiling tile replacement"
    },
    {
      "type": "New work or project",
      "what": "Alterations, renovations, installations or minor construction",
      "example": "Oakland University calls these chargeable work orders"
    }
  ],
  "sections": [
    {
      "id": "request-vs-order",
      "heading": "Work request vs work order",
      "paragraphs": [
        "A work request is someone asking for work. A work order is the approved job. UW Tacoma Facilities says it reviews requests and assigns a work order to approved ones, and UT Dallas generates a work order when a work request is entered into its system. In a service business the same split exists: a customer call or online booking is the request, and the job you schedule is the work order."
      ]
    },
    {
      "id": "process",
      "heading": "The work order process, step by step",
      "bullets": [
        "Request: a customer, tenant or employee reports the problem by phone, form or app.",
        "Review and approval: the office checks the request and approves it, sometimes with a cost estimate or funding approval.",
        "Priority: the job is rated, for example emergency, urgent, routine or scheduled.",
        "Assignment and scheduling: a technician or crew is assigned and the visit is booked.",
        "Work performed: the technician records labor, materials, notes and photos.",
        "Completion and review: the work order is marked complete and checked by a supervisor.",
        "Closing and billing: the record is closed, and labor and materials are billed if the work is chargeable."
      ],
      "paragraphs": [
        "Cal Poly Humboldt’s procedure describes the close-out in detail: technicians record their labor on the work order and turn it in marked completed, the unit manager reviews it, and a work order clerk checks labor and material charges and changes the status from Issued to Closed. Oakland University bills chargeable work orders for actual labor at a standard rate per trade and materials at actual cost."
      ]
    },
    {
      "id": "priority",
      "heading": "Work order priority levels",
      "paragraphs": [
        "Priority decides what gets done first. UW Tacoma Facilities publishes response and completion targets in business days: Critical (immediate risk to safety, security, business continuity, major assets or the environment) has a 1-hour response and 24-hour completion target; Urgent has 1 day and 5 days; Routine has 3 days and 10 days; and Scheduled work is planned with the client, within 21 days or as agreed. UT Dallas uses Emergency, High (repair within 72 hours), Medium (within 10 days) and Low (within 30 days)."
      ]
    },
    {
      "id": "field-service",
      "heading": "Work orders in a field service business",
      "paragraphs": [
        "For contractors and service companies, the work order is the job record that connects the office and the technician: customer and address, the problem, the assigned technician and time, equipment details, checklists, parts and labor used, photos and the customer’s signature. When the job is done, the work order becomes the invoice. Field service software creates work orders from calls, online bookings or approved quotes, sends them to the technician’s phone and turns completed ones into invoices. Our work order management software guide compares the tools, and our work order template gives you the fields to use on paper or in a spreadsheet."
      ]
    }
  ],
  "nextSteps": [
    {
      "href": "/guides/work-order-template",
      "label": "free work order template",
      "text": "For the fields to include and a copy-paste form, see"
    },
    {
      "href": "/guides/work-order-management-software",
      "label": "work order management software",
      "text": "To compare software that creates and tracks work orders, see"
    },
    {
      "href": "/guides/preventive-maintenance-software",
      "label": "preventive maintenance software",
      "text": "For scheduled maintenance work orders, see"
    }
  ],
  "faqs": [
    {
      "question": "What is a work order?",
      "answer": "A document that authorizes and tracks a specific job: what to do, where, who does it, by when, and the labor and materials used. It is usually created from an approved work request and closed when the work is done and reviewed."
    },
    {
      "question": "What is the difference between a work request and a work order?",
      "answer": "A work request asks for work; a work order is the approved job. UW Tacoma Facilities, for example, reviews requests and assigns a work order to the approved ones."
    },
    {
      "question": "What are the types of work orders?",
      "answer": "Common types include preventive maintenance, corrective or repair, emergency, urgent or same day, routine, and new work such as installations or renovations. Names vary between organizations."
    },
    {
      "question": "What should a work order include?",
      "answer": "At minimum: a number, date, requester and contact, location, a description of the work, priority, assigned technician, labor and materials used, completion date and sign-off. Our work order template lists each field."
    },
    {
      "question": "Who creates a work order?",
      "answer": "Usually the office, dispatcher or maintenance coordinator creates it from a request, phone call or approved quote. In field service software, an online booking or approved quote can create the work order automatically."
    }
  ],
  "bottomLineTitle": "Bottom line on work orders",
  "bottomLine": "A work order turns a request into an approved, prioritized, assigned job with a record of the labor and materials used. Keep the request, the work order and the invoice connected, on paper or in software, and close every order once the work is reviewed.",
  "footerLinks": [
    {
      "href": "/guides/work-order-template",
      "label": "Work order template"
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
      "name": "University of Washington Tacoma Facilities: Work order request",
      "url": "https://www.tacoma.uw.edu/fa/facilities/work-order-request",
      "checked": "2026-12-05"
    },
    {
      "name": "University of South Florida Facilities: Work requests",
      "url": "https://www.usf.edu/facilities/service-center/work-requests.aspx",
      "checked": "2026-12-05"
    },
    {
      "name": "Oakland University: Work requests and work orders (AP&P 380)",
      "url": "https://oakland.edu/media/Oakland/Assets/policies/Files-and-Documents/printable-policies/APP20380.pdf",
      "checked": "2026-12-05"
    },
    {
      "name": "Cal Poly Humboldt Facilities: PM work order process (SOP)",
      "url": "https://www.humboldt.edu/sites/default/files/facilities-management/2024-05/fss011-131120-pm-work-order-development-processsing.pdf",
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

export default function WhatIsAWorkOrderPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
