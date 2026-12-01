import type { Industry } from '@/lib/industries'

/**
 * Property maintenance: VERIFIED (researched 2026-12-01, batch 38 draft).
 * Trade pages fetched 2026-12-01: FieldPulse property management (work orders linked to customer, estimate
 * and invoice; recurring jobs on daily, weekly or monthly cycles; custom workflows; GPS-based nearest
 * employee assignment; reminders for visits and contract renewals; reporting by job type, team or
 * location; mobile photos and notes; offline recording; QuickBooks). FieldPulse Custom Forms page
 * (inspection reports, safety checklists, signatures, image fields; a premium product per its pricing
 * page, plans not confirmed). Workiz property maintenance (view and categorize properties, Good/Better/Best
 * proposals, service plans, route optimization, GPS, QuickBooks; service plans and proposals are Ultimate
 * only per its pricing page; discount and growth claims not used). Zuper facilities maintenance (tenant
 * contact, unit number and property documents in one place, recurring work orders, recurring billing with
 * reminders) and inspection management (photos, video and voice notes inside checklists, required
 * signatures, offline checklists); Zuper's regulatory wording is not repeated; no published price.
 * Jobber and Housecall Pro: prices only. ServiceTitan and Commusoft not checked.
 */
export const propertyMaintenance: Industry = {
  slug: 'property-maintenance',
  name: 'Property Maintenance',
  icon: '🏢',
  category: 'Facilities',
  metaDescription:
    'Compare property maintenance software for work orders, unit records, recurring inspections, photo proof and billing managers. Verified features and prices.',
  datePublished: '2026-12-02',

  answer:
    'Property maintenance companies take work orders from property managers and owners across many buildings and units, so work orders, property and unit records, recurring visits and photo proof matter most. FieldPulse has a property management page with work orders, recurring jobs on daily, weekly or monthly cycles and reporting by location (quote only). Workiz has a property maintenance page for viewing and grouping properties, with service plans on its top plan (quote only). Zuper has a facilities maintenance page with tenant and unit records and recurring work orders (quote only). Jobber starts at $29 and Housecall Pro at $59 a month billed annually, but we did not check a property maintenance page for either.',

  intro:
    'A property maintenance company works for property managers, landlords and HOAs rather than one homeowner at a time. Requests arrive as work orders: a leak in unit 4B, a broken gate, a unit to turn before the next tenant. Each job has to be logged against the right property and unit, done with before and after photos, and billed to the manager or owner, often grouped by property. On top of that come recurring inspections and seasonal visits. That is the difference from our [handyman](/by-industry/handyman) page, which covers one-off repair jobs for homeowners.',

  keyFeatures: [
    'Work orders tied to the property, unit and invoice',
    'Property and unit records in one place',
    'Recurring inspections and maintenance visits',
    'Photos, notes, checklists and sign-offs in the field',
    'Billing the property manager or owner',
    'Reports by property, job type or team',
  ],

  priceRange: {
    min: 29,
    max: null,
    note: 'Generalist FSM plans start at $29/mo (Jobber Core, 1 user) and $59/mo (Housecall Pro Basic, 1 user), billed annually. FieldPulse, Workiz and Zuper, which have property maintenance pages, do not publish prices.',
    source: { name: 'Jobber pricing', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
    structured: false,
  },

  search: { monthlyVolume: null, kd: null, cpc: null },

  reviewedCount: 7,

  providers: [
    {
      slug: 'fieldpulse',
      positioning: 'Property management page with work orders and recurring jobs',
      monthlyFromUsd: null,
      fit: {
        bestFor: 'Maintenance teams of 5 to 200 people serving property managers',
        strengths: [
          'Work orders linked to the customer, estimate and invoice; recurring jobs on daily, weekly or monthly cycles',
          'Mobile photos and notes, reminders for visits and contract renewals, reports by job type, team or location',
        ],
        limitations: [
          'Seat-based pricing is not published',
          'Custom Forms for inspections is a premium product; which plans include it is not stated',
        ],
      },
    },
    {
      slug: 'workiz',
      positioning: 'Property maintenance page with property grouping and service plans',
      monthlyFromUsd: null,
      fit: {
        bestFor: 'Maintenance companies that want properties grouped and routes planned',
        strengths: [
          'View and categorize properties in one place; route optimization and GPS tracking',
          'Estimates, invoices and payment requests from the field; QuickBooks integration',
        ],
        limitations: [
          'Every plan is “Request pricing”; service plans and sales proposals are on Ultimate',
          'Unit-level records and inspection checklists are not described on its page',
        ],
      },
    },
    {
      slug: 'jobber',
      positioning: 'Lowest published generalist price',
      monthlyFromUsd: 29,
      fit: {
        bestFor: 'Small maintenance crews that want quotes, scheduling and invoicing at a known price',
        strengths: [
          'Published plans from $29/month billed annually; quotes and online booking on every plan',
          'Route optimization, checklists, automatic payments and QuickBooks Online from Connect',
        ],
        limitations: [
          'We did not check a Jobber property maintenance page, so no unit or work order feature is listed',
          'QuickBooks Desktop is not supported',
        ],
      },
    },
    {
      slug: 'housecall-pro',
      positioning: 'Published price; recurring plans on MAX',
      monthlyFromUsd: 59,
      fit: {
        bestFor: 'Small maintenance companies that want a known monthly price',
        strengths: [
          'Online booking from Basic; QuickBooks Online and Desktop on Essentials',
          'Recurring Service Plans and route optimization on MAX',
        ],
        limitations: [
          'We could not check a Housecall Pro property maintenance page, so no unit or work order feature is listed',
          'Recurring service plans need MAX ($299/mo billed annually)',
        ],
      },
    },
  ],

  bySize: [
    { size: 'Owner with a few landlord clients', pick: 'Jobber Core ($29/mo billed annually, 1 user)', why: 'Lowest published price for quotes, scheduling and invoicing. Test how it records units before you add many properties.' },
    { size: 'Crew handling recurring visits for managers', pick: 'FieldPulse (custom quote)', why: 'Property management page with work orders, recurring jobs on daily, weekly or monthly cycles and photos from the field.' },
    { size: 'Company with many properties to group', pick: 'Workiz Ultimate (custom quote)', why: 'Its page groups properties in one place, and service plans for recurring work are on Ultimate.' },
    { size: 'Team that needs tenant and unit records', pick: 'Zuper (custom quote)', why: 'Facilities page with tenant contact, unit number and property documents, recurring work orders and inspection checklists with required signatures.' },
  ],

  extraSections: [
    {
      id: 'property-maintenance-work-orders',
      heading: 'Work orders, units and proof of work: what to test',
      paragraphs: [
        'Enter one property manager with three buildings and a few units each, then log a work order for a single unit. Check that the job, photos and invoice stay on that unit and that you can bill the manager, not the tenant. Zuper stores tenant contact, unit number and property documents together, Workiz groups properties in one place, and FieldPulse links each work order to the customer, estimate and invoice. Our [work order management guide](/guides/work-order-management-software) compares how tools handle the request from intake to invoice.',
        'Then set up a recurring inspection with a checklist and photos. FieldPulse schedules repeat visits on daily, weekly or monthly cycles, and its Custom Forms product adds inspection reports and signatures. Zuper keeps photos, video and voice notes inside the checklist and can require a signature before the job closes. See our [forms and checklists guide](/guides/field-service-forms-and-checklists), and our [customer portal guide](/guides/customer-portal-software) if managers want to see their jobs online.',
      ],
    },
  ],

  mistakes: [
    'Logging jobs by the manager’s name only. Record the property and unit on every work order.',
    'Skipping photos on small jobs. Before and after photos show the manager the work was done.',
    'Billing each job separately when the manager wants one statement per property. Test grouped billing in a trial.',
    'Booking inspections by hand. Set them up as recurring jobs with a checklist.',
  ],

  faqs: [
    {
      question: 'What is the best software for a property maintenance company?',
      answer:
        'FieldPulse, Workiz and Zuper each have a property or facilities maintenance page, and all three are quote only. FieldPulse covers work orders and recurring jobs, Workiz groups properties, and Zuper keeps tenant and unit records. Jobber and Housecall Pro publish prices from $29 and $59 a month.',
    },
    {
      question: 'How much does property maintenance software cost?',
      answer:
        'Jobber starts at $29 and Housecall Pro at $59 a month, billed annually. FieldPulse, Workiz and Zuper, which have property maintenance pages, do not publish prices, so ask each for a quote with your team size.',
    },
    {
      question: 'How is property maintenance software different from handyman software?',
      answer:
        'Handyman software is built around one-off jobs for homeowners. Property maintenance work comes as work orders from managers across many properties and units, with recurring inspections and billing to the manager or owner.',
    },
    {
      question: 'Can property maintenance software track units and tenants?',
      answer:
        'Zuper’s facilities page stores tenant contact, unit number and property documents in one place. Workiz’s page groups properties. We did not find unit-level records on the other pages we checked.',
    },
    {
      question: 'Can I schedule recurring inspections?',
      answer:
        'Yes. FieldPulse schedules repeat visits on daily, weekly or monthly cycles, Zuper has recurring work orders and inspection checklists, Workiz has service plans on Ultimate, and Housecall Pro has Recurring Service Plans on MAX.',
    },
    {
      question: 'Which property maintenance software works with QuickBooks?',
      answer:
        'FieldPulse and Workiz list QuickBooks integrations on their pages. Jobber offers QuickBooks Online from Connect, and Housecall Pro lists Online and Desktop on Essentials. Zuper syncs invoices and receipts to accounting.',
    },
  ],

  lastUpdated: '2026-12-02',
  dataVerified: true,
  sources: [
    { name: 'FieldPulse property management software', url: 'https://www.fieldpulse.com/solutions/property-management', checked: '2026-12-01' },
    { name: 'FieldPulse custom forms', url: 'https://www.fieldpulse.com/features/custom-forms', checked: '2026-12-01' },
    { name: 'FieldPulse pricing', url: 'https://www.fieldpulse.com/pricing', checked: '2026-11-24' },
    { name: 'Workiz property maintenance', url: 'https://www.workiz.com/industries/property-maintenance/', checked: '2026-12-01' },
    { name: 'Workiz pricing plans', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-11-24' },
    { name: 'Zuper facilities maintenance', url: 'https://www.zuper.co/facilities-maintenance', checked: '2026-12-01' },
    { name: 'Zuper inspection management', url: 'https://www.zuper.co/inspection-management', checked: '2026-12-01' },
    { name: 'Jobber pricing (plans)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
    { name: 'Housecall Pro pricing (plans, plan data)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  ],
}
