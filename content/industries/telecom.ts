import type { Industry } from '@/lib/industries'

/**
 * Telecom (tower, line, and network field service) — VERIFIED (researched 2026-07-08).
 * No FSM vendor has a telecom/ISP/cabling vertical (checked each vendor's industries
 * page). Closest adjacency: Workiz (alarm & security), ServiceTitan (alarm + AV),
 * FieldPulse (fire & security + A/V). Jobber, Housecall Pro, Commusoft are NOT aimed
 * at telecom/low-voltage. Offline + custom-form claims verified against vendor docs.
 * Only Jobber and Housecall Pro publish starting prices (annual-billing rates).
 * 2026-10-27: verticals rechecked (still no telecom vertical); offline support rechecked per
 * vendor (Housecall Pro: view only, no offline editing); progress invoicing verified for
 * Jobber (all plans), Housecall Pro, ServiceTitan, FieldPulse, Workiz; Jobber and Housecall
 * Pro plan prices rechecked (Jobber prices now vary by team size; standard annual rates used,
 * not the 12-month intro offer).
 * 2026-10-31: market claim narrowed to the six platforms reviewed (ServiceNow sells a dedicated
 * FSM for Telecommunications product for carriers). Jobber job forms are now "checklists";
 * checklists and time tracking start on Connect ($99/mo, 1 user, annual), not Core.
 * 2026-12-29: page deepened for the queries it already shows for (GSC 2026-09-14 to 2026-12-13:
 * 1,615 impressions at 66.7; telecom field services 204 at 63.0, telecom project management
 * software 127 at 73.1, telecom field service management 119 at 61.0, best fsm for telecom
 * subcontractors 61 at 1.2, telecom site management software 15 at 95.0). New sections on per-site
 * equipment records and on dispatching crews over a wide area, project-records note, 3 FAQs,
 * 1 mistake. Nothing new fetched: facts reuse the site's verified pages with their own check dates
 * (/guides/offline-field-service-app 2026-11-17 to 2026-11-24, /guides/hvac-dispatch-software
 * 2026-11-19, /by-industry/healthcare equipment facts 2026-11-19 to 2026-11-20,
 * /guides/field-service-forms-and-checklists 2026-11-24 to 2026-12-01).
 * Corrections: Housecall Pro offline is view only for jobs downloaded for today and the next two
 * days, up to 10 a day (help article checked 2026-11-17), replacing "previously opened jobs".
 * ServiceTitan documents more offline work than FieldPulse (held keyed-in payments), so FieldPulse
 * is no longer called the "widest" offline editor; it stays first for its overall telecom fit.
 * FieldPulse Custom Forms is a premium product (pricing page, 2026-11-24).
 */
export const telecom: Industry = {
  slug: 'telecom',
  name: 'Telecom',
  icon: '📡',
  category: 'Technical',

  metaDescription:
    'Compare telecom field service management software for technician dispatch, fiber installs, offline job updates and site records, with verified plan prices.',
  datePublished: '2026-07-08',

  answer:
    'None of the six platforms we review (Jobber, Housecall Pro, ServiceTitan, Workiz, FieldPulse, Commusoft) sells telecom field service management software as a dedicated telecom product (rechecked October 2026). Enterprise suites such as ServiceNow do offer telecom field service management, but they are built for carriers and large operators, not the installers and subcontractors this guide covers. Those teams pick the tool whose dispatch, offline editing, field forms, and billing fit their work. FieldPulse (custom-quoted) ranks first on documented evidence: its help docs list broad offline editing for a field job (notes, photos, forms, estimates, invoices, and clock-ins), and it adds custom forms with signatures, progress invoices, asset records, and fire, security, and A/V solutions close to low-voltage work. ServiceTitan (custom-quoted) is a close second for large dispersed operations, with most job actions available offline. Small install teams can start on Jobber Connect ($99/month billed annually for one user), the first Jobber plan with checklists and time tracking, which keep working offline along with notes; Jobber Core ($29/month) does not include either. Housecall Pro (from $59/month billed annually) lets techs view jobs for today and the next two days offline but not edit them. These are dispatch and work-order tools, not network design or telecom project management software.',

  intro:
    'Telecom field work spans fiber and drop installs, line and tower repairs, and broadband maintenance, often at remote or rural sites with poor coverage. The right field service software dispatches technicians to each ticket, keeps a record of the equipment at every site, captures photos and test readings on forms, and keeps working when the signal drops. Longer builds add a billing problem: if you bill a carrier or general contractor in stages, you need progress invoicing, which most of these tools now support with different limits.',

  keyFeatures: [
    'Technician dispatch to install, repair, and maintenance tickets across dispersed crews',
    'Offline mobile app that keeps forms, notes, and photos until crews are back in coverage',
    'Custom forms for safety checks, close-out photos, test readings, and signatures',
    'Per-site equipment records (ONTs, radios, cabinets, nodes) with service history',
    'Progress invoicing for multi-day installs billed to carriers or general contractors',
    'QuickBooks / accounting sync for job costing across crews',
  ],

  priceRange: {
    min: 29,
    max: null,
    note: 'The tools closest to telecom work (Workiz, ServiceTitan, FieldPulse) are custom-quoted and scale with crews and sites. Jobber publishes plans from $29/mo and Housecall Pro from $59/mo (annual billing) for smaller install and low-voltage teams.',
    source: { name: 'Jobber pricing', url: 'https://www.getjobber.com/pricing/', checked: '2026-10-27' },
    structured: false,
  },

  search: { monthlyVolume: 70, kd: 6, cpc: 34.06 },

  providers: [
    { slug: 'fieldpulse', positioning: 'Broad offline editing, plus custom forms, progress invoices, and asset records', monthlyFromUsd: null },
    { slug: 'servicetitan', positioning: 'Close second for large dispersed operations: most job actions offline, progress billing', monthlyFromUsd: null },
    { slug: 'workiz', positioning: 'Closest vertical fit: markets to alarm & security / low-voltage', monthlyFromUsd: null },
    { slug: 'jobber', positioning: 'Lowest published plan; checklists and time tracking (both usable offline) start on Connect', monthlyFromUsd: 29 },
    { slug: 'housecall-pro', positioning: 'Published pricing for small install teams; offline viewing only', monthlyFromUsd: 59 },
  ],

  bySize: [
    { size: 'Solo installer', pick: 'Jobber Connect ($99/mo, 1 user)', why: 'First Jobber plan with checklists and time tracking; timers, checklists, notes, and attachments work offline and sync later. Adds QuickBooks Online sync. Core ($29/mo) has neither checklists nor time tracking.' },
    { size: 'Small crew, 2–5 users', pick: 'Jobber Connect ($149/mo for 5 users)', why: 'Adds checklists and QuickBooks Online sync. Housecall Pro Essentials costs the same for 5 users but cannot edit jobs offline.' },
    { size: 'Multiple crews at remote sites', pick: 'FieldPulse (custom quote)', why: 'Offline, techs can still edit notes, photos, forms, estimates, and invoices and clock in or out. You cannot create jobs or take payments offline.' },
    { size: 'Large dispersed operation', pick: 'ServiceTitan (custom quote)', why: 'Most job actions work offline, plus progress billing on projects. Built and priced for larger companies.' },
  ],

  extraSections: [
    {
      id: 'telecom-fsm-vs-project-management',
      heading: 'Telecom field service software vs telecom project management',
      paragraphs: [
        'Field service software runs the work a technician does on site: a ticket comes in, someone dispatches the nearest qualified tech, the tech installs or repairs, documents the job with photos and forms, and the customer or contractor is invoiced. That covers fiber drops and ONT installs, line and cabinet repairs, small-cell and tower maintenance visits, and broadband troubleshooting calls.',
        'Network build planning is a different category. Route design, permitting, splice records, and GIS mapping for a fiber build are handled by telecom project and network management systems, and none of the six FSM tools here markets those features. Many contractors run both: the carrier or general contractor manages the build plan, and the subcontractor uses field service software to dispatch crews and get paid. If your work is mostly multi-week builds, compare how each tool handles projects before you compare dispatch. Of the tools here, FieldPulse and ServiceTitan document project records: FieldPulse caches projects offline for a week and lets you attach forms to them, and ServiceTitan tracks progress billing on projects.',
      ],
    },
    {
      id: 'telecom-offline',
      heading: 'What actually works offline in each app',
      paragraphs: [
        '“Works offline” means different things in each app, and the difference is what techs can edit, not whether the app opens. FieldPulse switches to offline mode by itself and caches a week of jobs and projects. Techs can keep editing notes, photos, status, timesheets and up to 600 cached forms, and preview, sign and update cached estimates and invoices, but they cannot create new jobs or customers or take payments until they reconnect.',
        'ServiceTitan’s offline guide (updated November 20, 2026) lists job status, time, notes, photos, forms, signatures and estimates as editable offline, and it holds keyed-in card, check, ACH and cash payments until the device reconnects. Purchase orders, inventory, financing and contracts need a connection, and its app FAQ adds directions, location history and automated timesheets. Jobber saves the day’s schedule and keeps timers, checklists (formerly called job forms, from Connect), notes with photos or videos and visit completion working offline, but it does not offer to create an invoice offline. Workiz says techs can update job information with limited or no connectivity.',
        'Housecall Pro is the exception: its help center says the app downloads jobs for today and the next two days, up to 10 a day, for viewing only, and a connection is needed to make changes, collect payment or finish a job. We rank FieldPulse first because it pairs broad offline editing with the other telecom needs (custom forms with signatures, progress invoices, asset records). ServiceTitan documents even more offline work, including held payments, but is built and priced for larger companies. Neither ranking is based on hands-on testing, so for rural fiber routes or tower sites, test offline mode in a trial with the phone in airplane mode before you buy. More tools are compared in our guide to [offline field service apps](/guides/offline-field-service-app).',
      ],
    },
    {
      id: 'telecom-site-records',
      heading: 'Keeping equipment records for each site',
      paragraphs: [
        'Telecom crews go back to the same cabinets, towers and customer premises, so it helps when a job opens with the equipment already installed there. None of these tools markets telecom templates, but several keep per-site equipment records that you fill with your own equipment, such as ONTs, radios, cabinets or nodes.',
        'ServiceTitan keeps installed equipment at each service location, with a history of every completed job. FieldPulse asset records cover installations, warranties, maintenance schedules and equipment condition, with barcode scanning to update records in the field. Housecall Pro’s property profiles store item type, make, model, serial number, install date and notes for each address, and its pricing page lists customer equipment tracking from Essentials ($149 a month billed annually for up to 5 users). Workiz includes equipment tracking on Ultimate only. Jobber has no dedicated equipment module; its own HVAC guide suggests custom client fields for unit details.',
        'To test this, load a few real sites into each trial with serial numbers and install dates, send a tech to one of them, and check that the visit, photos and notes land on the equipment record.',
      ],
    },
    {
      id: 'telecom-dispatch-crews',
      heading: 'Dispatching crews across a wide service area',
      paragraphs: [
        'Install and repair tickets are spread over long routes, so check three things in each tool: whether the dispatcher can see who is closest, whether it orders the stops on a route, and whether a crew can be scheduled together.',
        'Housecall Pro groups and sequences jobs into routes and adds phone-based employee GPS from Essentials, with one-click route optimization and live traffic on MAX. Jobber includes route optimization on Connect, Grow and Plus, GPS waypoints on select plans, and crew scheduling on Plus. Workiz includes fleet and team location tracking on every plan, with fleet data through Linxup. FieldPulse can dispatch whoever is closest using team locations and sells vehicle Fleet Tracking as an add-on. ServiceTitan shows technician locations on its dispatch map, optimizes a single technician’s route, and sells Dispatch Pro (assigns techs by skill, location and performance) and Fleet Pro as add-ons.',
        'For plan details, see our guides to [route optimization software](/guides/route-optimization-software) and [field service GPS tracking software](/guides/field-service-gps-tracking-software).',
      ],
    },
    {
      id: 'telecom-job-workflow',
      heading: 'A fiber install, end to end: what to test in a demo',
      paragraphs: [
        'Run one realistic job through every tool on your shortlist: an install ticket is created, the dispatcher assigns it to a tech near the route, the tech loses signal at the site, completes a safety checklist and a close-out form with photos of the splice point and the installed equipment, records test readings in custom fields, gets a signature, and the job syncs back when the tech is in coverage. If you bill in stages, finish by raising a progress invoice for the first stage of a multi-day job.',
        'Progress invoicing is documented by Jobber (payment schedules on all plans), Housecall Pro, ServiceTitan, FieldPulse, and Workiz (payment schedules). Housecall Pro’s version applies to new jobs only and cannot invoice more than the job total. Accounting is the other check: Jobber Core and Housecall Pro Basic do not include QuickBooks sync, so see [which FSM tools work with QuickBooks](/quickbooks). For a full Housecall Pro plan breakdown, read [Housecall Pro pricing](/pricing/housecall-pro), and for other remote-site trades see [oil and gas field service software](/by-industry/oil-gas).',
      ],
    },
  ],

  mistakes: [
    'Assuming “offline” means the whole app works without signal. Every tool here limits something offline, and Housecall Pro does not allow offline editing at all.',
    'Buying field service software to plan a network build. FSM tools dispatch and document field work; route design, permitting, and splice records belong in telecom project or network management systems.',
    'Skipping the progress-billing test. If carriers or contractors pay in stages, raise a progress invoice in the trial and check its limits.',
    'Waiting for a telecom template. No vendor here ships telecom-specific forms, so plan to build your safety, close-out, and test-reading forms once and reuse them.',
    'Skipping the equipment record. If crews return to the same sites, check where serial numbers and install dates live: Workiz equipment tracking is on Ultimate, Housecall Pro lists it from Essentials, and Jobber has no equipment module.',
  ],

  faqs: [
    {
      question: 'What is the best telecom field service management software?',
      answer:
        'None of the six FSM platforms we review markets a telecom vertical (rechecked October 2026); enterprise suites such as ServiceNow sell telecom field service management to carriers and large operators. For crews at remote sites, FieldPulse ranks first because its help docs list broad offline editing (notes, photos, forms, estimates, invoices) alongside custom forms, progress invoices, and asset records. ServiceTitan is a close second for large operations and Workiz markets an alarm and security vertical close to low-voltage work; all three are custom-quoted. Small install teams can start on Jobber Connect ($99/month billed annually for one user), the first Jobber plan with checklists and time tracking.',
    },
    {
      question: 'Is telecom field service software the same as telecom project management software?',
      answer:
        'No. Field service software dispatches technicians to install, repair, and maintenance tickets and documents the work on site. Network build planning, permitting, splice records, and GIS mapping are handled by telecom project and network management systems, which none of the FSM tools compared here market.',
    },
    {
      question: 'Does telecom field software work offline at remote sites?',
      answer:
        'Mostly, with limits on what techs can edit. FieldPulse keeps notes, photos, forms, estimates, and invoices editable offline (no new jobs or payments), ServiceTitan supports most job actions offline and holds keyed-in payments until the device reconnects, Jobber keeps timers, checklists, notes, and attachments working offline (checklists and time tracking start on Connect), and Workiz says techs can update jobs with limited connectivity. Housecall Pro downloads jobs for today and the next two days for viewing offline but needs a connection to change them.',
    },
    {
      question: 'Can it handle multi-day telecom installs and progress billing?',
      answer:
        'Yes, with differences. Jobber includes payment schedules for progress invoices on all plans, and Housecall Pro, ServiceTitan, FieldPulse, and Workiz also document progress invoicing or payment schedules. Housecall Pro applies it to new jobs only and caps it at the job total. Test your billing stages in a trial before you commit.',
    },
    {
      question: 'How much does telecom field service software cost?',
      answer:
        'The closest-fit platforms (Workiz, ServiceTitan, FieldPulse) are custom-quoted and scale with crews and sites. Published plans start at $29/month for Jobber Core (1 user) and $59/month for Housecall Pro Basic (1 user), billed annually, but Jobber’s checklists and time tracking start on Connect at $99/month for one user; for a 5-user crew, Jobber Connect and Housecall Pro Essentials are both $149/month billed annually.',
    },
    {
      question: 'Can it capture safety and close-out inspections for tower and line work?',
      answer:
        'Yes. ServiceTitan includes a custom form builder with signature fields, and FieldPulse sells Custom Forms as a premium product that can turn an existing PDF into a fillable form with photos, signatures and required fields, so you can build climb-safety checklists and close-out packages for the carrier or general contractor. No vendor ships telecom-specific templates; you build them once and reuse them.',
    },
    {
      question: 'What is telecom field service management?',
      answer:
        'It is the software and process for sending technicians to telecom install, repair and maintenance jobs: a ticket comes in, a dispatcher assigns a qualified tech, the tech documents the work with photos, forms and test readings, often with poor signal, and the customer or contractor is invoiced. ServiceNow sells a telecom field service product for carriers and large operators; installers and subcontractors usually choose a general field service tool, such as the ones compared on this page.',
    },
    {
      question: 'What is the best FSM for telecom subcontractors?',
      answer:
        'Subcontractors billing a carrier or general contractor need offline forms with photos and signatures, progress invoicing and per-site records. FieldPulse (custom-quoted) documents all three, ServiceTitan suits larger operations, and small crews can start on Jobber Connect ($99 a month billed annually for one user, $149 for 5 users), which keeps checklists working offline and has payment schedules for progress invoices on all plans.',
    },
    {
      question: 'Can field service software keep equipment records for each telecom site?',
      answer:
        'Yes, in several tools, using equipment you enter yourself, such as ONTs, radios or cabinets. ServiceTitan keeps installed equipment and job history per service location, FieldPulse asset records include warranties, condition and barcode scanning, and Housecall Pro lists customer equipment tracking from Essentials. Workiz has equipment tracking on Ultimate only, and Jobber has no equipment module.',
    },
  ],

  lastUpdated: '2026-12-29', // MERGE-DAY: set to merge date
  dataVerified: true,
  sources: [
    { name: 'Jobber pricing (checklists and time tracking from Connect)', url: 'https://www.getjobber.com/pricing/', checked: '2026-10-31' },
    { name: 'Jobber checklists (formerly job forms)', url: 'https://help.getjobber.com/en/articles/checklists/', checked: '2026-10-31' },
    { name: 'ServiceNow Field Service Management for Telecommunications', url: 'https://www.servicenow.com/products/field-service-management-telecommunications.html', checked: '2026-10-31' },
    { name: 'Housecall Pro pricing (plans; routes, GPS and customer equipment tracking from Essentials, route optimization on MAX)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
    { name: 'Housecall Pro help: offline mode on mobile (view only, today plus two days, up to 10 jobs a day)', url: 'https://help.housecallpro.com/en/articles/17032352-offline-mode-on-mobile', checked: '2026-11-17' },
    { name: 'Housecall Pro help: property profiles (make, model, serial, install date)', url: 'https://help.housecallpro.com/en/articles/3703307-property-profile', checked: '2026-11-20' },
    { name: 'Workiz alarm & security vertical', url: 'https://www.workiz.com/industries/alarm-and-security/', checked: '2026-10-27' },
    { name: 'ServiceTitan alarm business software', url: 'https://www.servicetitan.com/industries/alarm-business-software', checked: '2026-10-27' },
    { name: 'ServiceTitan audio-visual business software', url: 'https://www.servicetitan.com/industries/audio-visual-business-software', checked: '2026-10-27' },
    { name: 'FieldPulse fire & security vertical', url: 'https://www.fieldpulse.com/solutions/fire-and-security', checked: '2026-10-27' },
    { name: 'FieldPulse A/V installation', url: 'https://www.fieldpulse.com/solutions/av-installation', checked: '2026-10-27' },
    { name: 'FieldPulse offline mode', url: 'https://help.fieldpulse.com/en/articles/4063488-offline-mode', checked: '2026-11-24' },
    { name: 'FieldPulse help: custom forms overview', url: 'https://help.fieldpulse.com/features-add-ons/custom-forms/custom-forms-overview', checked: '2026-12-01' },
    { name: 'FieldPulse pricing (Custom Forms premium product)', url: 'https://www.fieldpulse.com/pricing', checked: '2026-11-24' },
    { name: 'FieldPulse asset management', url: 'https://www.fieldpulse.com/features/asset-management', checked: '2026-11-20' },
    { name: 'FieldPulse scheduling and dispatching', url: 'https://www.fieldpulse.com/features/scheduling-and-dispatching', checked: '2026-11-19' },
    { name: 'FieldPulse fleet management (Fleet Tracking add-on)', url: 'https://www.fieldpulse.com/features/fleet-management', checked: '2026-11-19' },
    { name: 'ServiceTitan help: Field Mobile App offline capabilities (updated November 20, 2026)', url: 'https://help.servicetitan.com/docs/servicetitan-field-mobile-app-offline-capabilities', checked: '2026-11-24' },
    { name: 'ServiceTitan installed equipment', url: 'https://help.servicetitan.com/docs/installed-equipment-landing-page', checked: '2026-11-20' },
    { name: 'ServiceTitan dispatch software (dispatch board, map, route optimization)', url: 'https://www.servicetitan.com/features/dispatch-software', checked: '2026-11-19' },
    { name: 'ServiceTitan Dispatch Pro', url: 'https://www.servicetitan.com/features/pro/dispatch', checked: '2026-11-19' },
    { name: 'ServiceTitan Fleet Pro', url: 'https://www.servicetitan.com/features/pro/fleet', checked: '2026-11-19' },
    { name: 'Jobber help: use the Jobber app offline', url: 'https://help.getjobber.com/en/articles/use-the-jobber-app-offline/', checked: '2026-11-19' },
    { name: 'Jobber pricing (route optimization, GPS waypoints, crew scheduling on Plus)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-19' },
    { name: 'Jobber help: route optimization (Connect, Grow and Plus)', url: 'https://help.getjobber.com/en/articles/route-optimization-new-schedule/', checked: '2026-11-19' },
    { name: 'Jobber HVAC CRM guide (unit details in client fields)', url: 'https://www.getjobber.com/academy/hvac/best-hvac-crm-software/', checked: '2026-11-19' },
    { name: 'Workiz pricing plans (location tracking on every plan, equipment tracking on Ultimate)', url: 'https://www.workiz.com/pricing-plans/', checked: '2026-11-19' },
    { name: 'Workiz HVAC software (Linxup fleet tracking)', url: 'https://www.workiz.com/industries/hvac/', checked: '2026-11-19' },
    { name: 'ServiceTitan field mobile app FAQ (offline)', url: 'https://help.servicetitan.com/faq/servicetitan-field-mobile-app-faq', checked: '2026-10-27' },
    { name: 'Jobber app troubleshooting (offline use)', url: 'https://help.getjobber.com/hc/en-us/articles/360037203234-Troubleshooting-Tips-How-to-Help-Us-Help-You', checked: '2026-10-27' },
    { name: 'Workiz mobile app', url: 'https://www.workiz.com/features/mobile-app/', checked: '2026-10-27' },
    { name: 'FieldPulse custom forms', url: 'https://www.fieldpulse.com/features/custom-forms', checked: '2026-10-27' },
    { name: 'Jobber progress invoicing', url: 'https://help.getjobber.com/en/articles/progress-invoicing/', checked: '2026-10-27' },
    { name: 'Housecall Pro progress invoicing', url: 'https://help.housecallpro.com/en/articles/8142156-progress-invoicing-basics-and-faqs', checked: '2026-10-27' },
    { name: 'ServiceTitan progress billing', url: 'https://help.servicetitan.com/how-to/project-tracking-progress-billing', checked: '2026-10-27' },
    { name: 'FieldPulse progress payments', url: 'https://help.fieldpulse.com/using-fieldpulse/payments/how-to/partial-progress-payments', checked: '2026-10-27' },
    { name: 'Workiz payment schedules', url: 'https://help.workiz.com/hc/en-us/articles/38044340324753', checked: '2026-10-27' },
  ],
}
