import Link from 'next/link'
import { buildMetadata } from '@/lib/seo'
import { Breadcrumb } from '@/components/Breadcrumb'
import { AnswerBlock } from '@/components/AnswerBlock'
import { BreadcrumbJsonLd } from '@/components/JsonLd'

export const metadata = buildMetadata({
  title: 'Field Service Management Software Guides (2026)',
  description:
    'Plain-English guides to choosing field service management software: what FSM software is, how to choose it, pricing, QuickBooks integration, and free options.',
  slug: 'guides',
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Guides', href: '/guides' },
]

const guides = [
  { title: 'FSM software by industry', desc: 'Find the best tool for your trade — HVAC, plumbing, and more.', href: '/by-industry', tag: 'Start here' },
  { title: 'Best FSM software 2026', desc: 'The major platforms compared on published price and best fit.', href: '/compare', tag: 'Compare' },
  { title: 'FSM software by business size', desc: 'Solo operator to enterprise — the right fit for your team size.', href: '/by-size', tag: 'By size' },
  { title: 'Free FSM software', desc: 'What you can actually run for free, and where the limits are.', href: '/free', tag: 'Free' },
  { title: 'Field service software pricing (2026)', desc: 'Published prices, 1 to 15 user costs, add-ons, and payment fees for six platforms.', href: '/pricing', tag: 'Pricing' },
  { title: 'Housecall Pro pricing (2026)', desc: 'Every Housecall Pro plan, user limit, add-on, and payment fee, from its own pages.', href: '/pricing/housecall-pro', tag: 'Pricing' },
  { title: 'Jobber pricing (2026)', desc: 'Every Jobber plan by team size and billing option, plus add-ons and payment fees.', href: '/pricing/jobber', tag: 'Pricing' },
  { title: 'Refrigerant tracking software (2026)', desc: 'Seven refrigerant compliance tools compared on leak-rate math, EPA and CARB reports, and pricing.', href: '/guides/refrigerant-tracking-software', tag: 'Compliance' },
  { title: 'FSM software for QuickBooks', desc: 'Which tools sync with QuickBooks Online and Desktop, and the plan you need.', href: '/quickbooks', tag: 'QuickBooks' },
  { title: 'FSM software for small business', desc: 'What a solo operator or small crew should buy, with verified entry pricing.', href: '/for-small-business', tag: 'Small business' },
  { title: 'How we review', desc: 'Our pricing-confidence standard and how rankings are decided.', href: '/how-we-review', tag: 'Methodology' },
  { title: 'HVAC dispatch software (2026)', desc: 'Seven HVAC dispatch and scheduling tools compared on which plan includes routing, GPS and maintenance visits.', href: '/guides/hvac-dispatch-software', tag: 'Dispatch' },
  { title: 'Commercial HVAC software (2026)', desc: 'Seven tools for commercial HVAC contractors compared on multi-site accounts, PM agreements and progress billing.', href: '/guides/commercial-hvac-software', tag: 'Commercial' },
  { title: 'HVAC maintenance agreement software (2026)', desc: 'Eight tools compared on which plan includes memberships, how visits get scheduled, autopay and renewals.', href: '/guides/hvac-maintenance-agreement-software', tag: 'Agreements' },
  { title: 'Field service quoting software (2026)', desc: 'Which plan unlocks quote options, e-signature, deposits, follow-ups and financing in eight tools.', href: '/guides/field-service-quoting-software', tag: 'Quoting' },
  { title: 'Field service invoicing software (2026)', desc: 'Card and ACH fees, payment reminders, progress billing and QuickBooks sync compared by plan.', href: '/guides/field-service-invoicing-software', tag: 'Invoicing' },
  { title: 'Open source field service software', desc: 'OCA Field Service, Dolibarr, ERPNext, Axelor and newer projects, checked against their licenses.', href: '/guides/open-source-field-service-software', tag: 'Open source' },
  { title: 'Field service scheduling software (2026)', desc: 'Ten tools compared by plan on dispatch boards, online booking, recurring jobs, on-my-way texts and GPS.', href: '/guides/field-service-scheduling-software', tag: 'Scheduling' },
  { title: 'Route optimization software (2026)', desc: 'Which tools document automatic routing, on which plan, and how vehicle GPS is sold.', href: '/guides/route-optimization-software', tag: 'Routing' },
  { title: 'Offline field service apps (2026)', desc: 'What ten apps let technicians do with no signal, from each vendor’s help center.', href: '/guides/offline-field-service-app', tag: 'Mobile' },
  { title: 'AI answering service for contractors (2026)', desc: 'AI phone agents from field service vendors: booking, languages and published prices.', href: '/guides/ai-answering-service-for-contractors', tag: 'Phones' },
  { title: 'Field service inventory management software (2026)', desc: 'Truck and warehouse stock, parts deduction, reorders and purchase orders by plan.', href: '/guides/field-service-inventory-management-software', tag: 'Inventory' },
  { title: 'Field service software contracts (2026)', desc: 'Term length, auto-renewal, notice to cancel, price caps, refunds and data on exit for 13 tools.', href: '/guides/field-service-software-contract-terms', tag: 'Contracts' },
  { title: 'Subcontractor management software (2026)', desc: 'How nine tools charge for, schedule and restrict subcontractors, from day-rate seats to free connections.', href: '/guides/subcontractor-management-software', tag: 'Subcontractors' },
  { title: 'Job costing software for contractors (2026)', desc: 'Which plan unlocks job costing in 11 tools and what each tracks: labor, materials, bills and markup.', href: '/guides/job-costing-software-for-contractors', tag: 'Job costing' },
  { title: 'Contractor time tracking software (2026)', desc: 'Clock in, job timers, GPS on time entries, payroll export and timesheet-only users in 10 tools.', href: '/guides/contractor-time-tracking-software', tag: 'Timesheets' },
  { title: 'Field service customer portal (2026)', desc: 'Which tools include a client portal, on which plan, and what customers can do: approve quotes, pay, book, save cards.', href: '/guides/customer-portal-software', tag: 'Portal' },
  { title: 'Work order management software (2026)', desc: 'How each tool creates, assigns and tracks work orders, with checklists, photos, signatures and recurring jobs by plan.', href: '/guides/work-order-management-software', tag: 'Work orders' },
  { title: 'Field service CRM software (2026)', desc: 'Customer and property records, service history, leads, follow-ups and review requests, and which plan includes them.', href: '/guides/field-service-crm-software', tag: 'CRM' },
  { title: 'Pesticide application record software (2026)', desc: 'Chemical records for pest, lawn, mosquito and tree work: products, rates, weather and state reports, by vendor and plan.', href: '/guides/pesticide-application-record-software', tag: 'Chemicals' },
  { title: 'Contractor texting software (2026)', desc: 'Reminders, on-my-way texts, two-way texting, business numbers and per-text fees, by tool and plan.', href: '/guides/contractor-texting-software', tag: 'Texting' },
  { title: 'Field service reporting software (2026)', desc: 'Revenue, job, technician and receivables reports, custom reports and exports, and which plan unlocks them.', href: '/guides/field-service-reporting-software', tag: 'Reports' },
  { title: 'Field service mobile app (2026)', desc: 'iPhone, Android and tablet support, what technicians can do in the app, and which plan or license gives access.', href: '/guides/field-service-mobile-app', tag: 'Mobile' },
  { title: 'Field service software integrations (2026)', desc: 'QuickBooks, Xero, Zapier, open API and other integrations by tool and plan, and which cost extra.', href: '/guides/field-service-software-integrations', tag: 'Integrations' },
  { title: 'Customer equipment tracking software (2026)', desc: 'Equipment and asset records at customer sites: service history, serial numbers, QR codes and reminders, by tool and plan.', href: '/guides/customer-equipment-tracking-software', tag: 'Equipment' },
  { title: 'Field service software onboarding costs (2026)', desc: 'Setup, sign-up, onboarding, training and data migration fees: what each tool publishes and what to ask.', href: '/guides/field-service-software-onboarding-costs', tag: 'Onboarding' },
  { title: 'Field service GPS tracking software (2026)', desc: 'Vehicle and technician GPS: which tools include it, which sell it as an add-on, and what it costs.', href: '/guides/field-service-gps-tracking-software', tag: 'GPS' },
  { title: 'Contractor review management software (2026)', desc: 'Review requests and Google review tools by plan: what is included, what is an add-on and what it costs.', href: '/guides/contractor-review-management-software', tag: 'Reviews' },
  { title: 'Field service software free trials (2026)', desc: 'Trial length, card requirements and demo-only vendors: how each tool lets you try it before you pay.', href: '/guides/field-service-software-free-trial', tag: 'Trials' },
  { title: 'Online booking software for contractors (2026)', desc: 'Which plans let customers book or request work online, what the booking form can do and what it costs.', href: '/guides/online-booking-software-for-contractors', tag: 'Booking' },
  { title: 'Field service forms and checklists (2026)', desc: 'Custom forms, job checklists, photos and signatures: which plans include them and where the limits are.', href: '/guides/field-service-forms-and-checklists', tag: 'Forms' },
  { title: 'Customer financing for contractors (2026)', desc: 'Which field service tools let customers pay over time, who the lending partner is and which plans include it.', href: '/guides/contractor-financing-software', tag: 'Financing' },
  { title: 'Recurring billing software for service businesses (2026)', desc: 'Autopay, card on file and recurring invoices: which plans bill service customers automatically and what it costs.', href: '/guides/recurring-billing-software-for-service-businesses', tag: 'Billing' },
  { title: 'Multi-location field service software (2026)', desc: 'Branches, franchises and business units: which tools support more than one location and on which plan.', href: '/guides/multi-location-field-service-software', tag: 'Locations' },
  { title: 'Contractor phone system (2026)', desc: 'VoIP calling inside field service software: business numbers, call recording, call tracking and what each add-on costs.', href: '/guides/contractor-phone-system', tag: 'Phone' },
  { title: 'Contractor photo documentation (2026)', desc: 'Job photos, markup, before and afters and photo reports by plan, and when a separate app like CompanyCam is worth paying for.', href: '/guides/contractor-photo-documentation-app', tag: 'Photos' },
  { title: 'AI field service software (2026)', desc: 'AI assistants, AI estimates, AI scheduling and review replies: which tools include them, on which plan, and what is priced.', href: '/guides/ai-field-service-software', tag: 'AI' },
  { title: 'Technician commission software (2026)', desc: 'Commission on sales, margin or flat per job: which tools calculate it, when it is earned, splits and payroll, by plan.', href: '/guides/technician-commission-software', tag: 'Commission' },
  { title: 'Flat rate pricing software (2026)', desc: 'Flat-rate price books by plan, ready-made HVAC and plumbing content, good-better-best options and supplier price updates.', href: '/guides/flat-rate-pricing-software', tag: 'Price book' },
  { title: 'Field service software with Xero (2026)', desc: 'What each tool sends to Xero and gets back: invoices, payments, contacts, items and supplier bills, by plan.', href: '/guides/field-service-software-xero', tag: 'Xero' },
  { title: 'What is field service management software?', desc: 'How FSM software runs a job from request to payment, core features, who uses it, pricing models and published prices.', href: '/guides/what-is-field-service-management-software', tag: 'Basics' },
  { title: 'Preventive maintenance software (2026)', desc: 'MaintainX, UpKeep, Fiix, Limble and more: free plans, PM triggers and prices.', href: '/guides/preventive-maintenance-software', tag: 'Maintenance' },
  { title: 'Construction estimating software (2026)', desc: 'STACK, PlanSwift, Buildertrend, Clear Estimates and more: takeoff, cost data and prices.', href: '/guides/construction-estimating-software', tag: 'Estimating' },
  { title: 'Construction scheduling software (2026)', desc: 'Buildertrend, Procore, Fieldwire, JobTread and Contractor Foreman: Gantt, critical path, lookaheads and prices.', href: '/guides/construction-scheduling-software', tag: 'Scheduling' },
  { title: 'Free estimating software (2026)', desc: 'STACK, Square, Wave, Zoho Invoice and Roofr free plans, limits and fees.', href: '/guides/free-estimating-software', tag: 'Estimating' },
  { title: 'Roofing estimating software (2026)', desc: 'Roofr, RoofSnap, AccuLynx, HOVER and more: report and plan prices.', href: '/guides/roofing-estimating-software', tag: 'Estimating' },
  { title: 'Painting estimating software (2026)', desc: 'PaintScout, DripJobs, Estimate Rocket and Clear Estimates compared.', href: '/guides/painting-estimating-software', tag: 'Estimating' },
  { title: 'HVAC estimating software (2026)', desc: 'Commercial duct bids and residential flat-rate quoting tools.', href: '/guides/hvac-estimating-software', tag: 'HVAC' },
  { title: 'Landscaping estimating software (2026)', desc: 'LMN, Aspire, SynkedUP and more: estimating methods and prices.', href: '/guides/landscaping-estimating-software', tag: 'Landscaping' },
  { title: 'What is a work order?', desc: 'Definition, types, priority levels and the process from request to close.', href: '/guides/what-is-a-work-order', tag: 'Work orders' },
  { title: 'Work order template (free)', desc: 'The fields to include and a copy-paste form for Word, Docs or a spreadsheet.', href: '/guides/work-order-template', tag: 'Work orders' },
  { title: 'How to start a field service business', desc: 'The steps every trade shares: plan, registration, EIN, licenses, insurance and local marketing.', href: '/guides/how-to-start-a-field-service-business', tag: 'Starting out' },
  { title: 'How to start a cleaning business', desc: 'Nine steps: plan, registration, EIN, licenses, insurance, hiring, pricing and software.', href: '/guides/how-to-start-a-cleaning-business', tag: 'Starting out' },
  { title: 'Cleaning business plan', desc: 'The SBA plan sections filled in for a cleaning company, plus a one-page lean plan.', href: '/guides/cleaning-business-plan', tag: 'Starting out' },
  { title: 'How to start a pressure washing business', desc: 'Nine steps, including wash water rules, equipment, pricing and software.', href: '/guides/how-to-start-a-pressure-washing-business', tag: 'Starting out' },
  { title: 'How to start an HVAC business', desc: 'Licensing, EPA Section 608, registration, insurance, pricing and software.', href: '/guides/how-to-start-an-hvac-business', tag: 'Starting out' },
  { title: 'How to start a plumbing business', desc: 'Licensing, registration, insurance, pricing and software for plumbers.', href: '/guides/how-to-start-a-plumbing-business', tag: 'Starting out' },
  { title: 'How to start a handyman business', desc: 'When you need a license, registration, insurance, pricing and software.', href: '/guides/how-to-start-a-handyman-business', tag: 'Starting out' },
  { title: 'How to start a pest control business', desc: 'Licensing, applicator certification, insurance, pricing and route software.', href: '/guides/how-to-start-a-pest-control-business', tag: 'Starting out' },
  { title: 'How to start a window cleaning business', desc: 'Homes or storefront routes, registration, insurance, equipment, pricing and software.', href: '/guides/how-to-start-a-window-cleaning-business', tag: 'Starting out' },
  { title: 'Landscaping business plan', desc: 'The SBA plan sections filled in for a lawn and landscape company, plus a lean plan.', href: '/guides/landscaping-business-plan', tag: 'Starting out' },
  { title: 'Handyman business plan', desc: 'Plan sections, rates from billable hours and a one-page lean plan.', href: '/guides/handyman-business-plan', tag: 'Starting out' },
  { title: 'HVAC business plan', desc: 'Plan sections, calls per tech, average ticket and maintenance agreements.', href: '/guides/hvac-business-plan', tag: 'Starting out' },
  { title: 'Pressure washing business plan', desc: 'Plan sections, pricing per job, wash water costs and a lean plan.', href: '/guides/pressure-washing-business-plan', tag: 'Starting out' },
  { title: 'Roofing business plan', desc: 'Plan sections, job margins and cash flow for materials.', href: '/guides/roofing-business-plan', tag: 'Starting out' },
  { title: 'Plumbing business plan', desc: 'Plan sections, calls per plumber, average ticket and after-hours work.', href: '/guides/plumbing-business-plan', tag: 'Starting out' },
  { title: 'How to start an electrical business', desc: 'Apprenticeship, state license, contractor license, insurance, bidding and software.', href: '/guides/how-to-start-an-electrical-business', tag: 'Starting out' },
  { title: 'How to start a roofing business', desc: 'Experience, contractor licensing, OSHA safety training, pricing and software.', href: '/guides/how-to-start-a-roofing-business', tag: 'Starting out' },
  { title: 'How to start a pool cleaning business', desc: 'Services, registration, licenses, equipment, route pricing and software.', href: '/guides/how-to-start-a-pool-cleaning-business', tag: 'Starting out' },
  { title: 'Cleaning business supplies checklist', desc: 'Products, tools, machines, safety gear and EPA Safer Choice for greener products.', href: '/guides/cleaning-business-equipment', tag: 'Starting out' },
  { title: 'Pest control business plan', desc: 'Plan sections, licensing, recurring plans and route density.', href: '/guides/pest-control-business-plan', tag: 'Starting out' },
  { title: 'Electrical business plan', desc: 'Plan sections, licenses, service versus bid work and labor costs.', href: '/guides/electrical-business-plan', tag: 'Starting out' },
  { title: 'Pool cleaning business plan', desc: 'Plan sections, route density, monthly pricing and chemicals.', href: '/guides/pool-cleaning-business-plan', tag: 'Starting out' },
  { title: 'Window cleaning business plan', desc: 'Plan sections, storefront routes, pricing and insurance.', href: '/guides/window-cleaning-business-plan', tag: 'Starting out' },
  { title: 'Roofing marketing', desc: 'Google profile, reviews, Local Services Ads, referrals and follow-up.', href: '/guides/roofing-marketing', tag: 'Marketing' },
  { title: 'Plumbing marketing', desc: 'Google profile, reviews, Local Services Ads and answering every call.', href: '/guides/plumbing-marketing', tag: 'Marketing' },
  { title: 'Pest control marketing', desc: 'Google profile, reviews, seasonal campaigns and recurring plan sales.', href: '/guides/pest-control-marketing', tag: 'Marketing' },
  { title: 'Pressure washing equipment checklist', desc: 'Washer, surface cleaner, soft wash, recovery gear and safety equipment.', href: '/guides/pressure-washing-business-equipment', tag: 'Starting out' },
  { title: 'Landscaping equipment checklist', desc: 'Mowers, trimmers, blowers, trailer, what to rent and treatment licensing.', href: '/guides/landscaping-business-equipment', tag: 'Starting out' },
  { title: 'Handyman tools checklist', desc: 'Hand and power tools, repair stock and the EPA lead-safe rule.', href: '/guides/handyman-business-equipment', tag: 'Starting out' },
  { title: 'How to start a lawn care or landscaping business', desc: 'Nine steps: plan, registration, EIN, licenses, pesticide rules, insurance, pricing, software, and what changes for landscape installs.', href: '/guides/how-to-start-a-lawn-care-business', tag: 'Landscaping' },
  { title: 'What is a field service technician?', desc: 'Salary by trade (BLS median pay), duties, training, licenses and the apps technicians use.', href: '/guides/field-service-technician', tag: 'Basics' },
  { title: 'Landscape design software (2026)', desc: 'Realtime Landscaping, DynaScape, VizTerra, SketchUp and more: prices, platforms, estimating features and free options.', href: '/guides/landscape-design-software', tag: 'Landscaping' },
  { title: 'HVAC load calculation (Manual J)', desc: 'How a load calculation works: inputs, block vs room by room, rules of thumb, Manual S and D.', href: '/guides/hvac-load-calculation', tag: 'HVAC' },
  { title: 'HVAC load calculation software (2026)', desc: 'Manual J and commercial load tools: ACCA approved list, prices and platforms.', href: '/guides/hvac-load-calculation-software', tag: 'HVAC' },
  { title: 'HVAC design software (2026)', desc: 'Duct design, equipment selection and drawings, with prices.', href: '/guides/hvac-design-software', tag: 'HVAC' },
  { title: 'Electrical estimating software (2026)', desc: 'Takeoff, databases, labor units and price feeds for electrical bids.', href: '/guides/electrical-estimating-software', tag: 'Estimating' },
  { title: 'Plumbing estimating software (2026)', desc: 'Bid takeoff tools and service price books for plumbers.', href: '/guides/plumbing-estimating-software', tag: 'Estimating' },
  { title: 'Contractor accounting software (2026)', desc: 'QuickBooks, Foundation, Premier, Xero and FreshBooks for job costing and WIP.', href: '/guides/contractor-accounting-software', tag: 'Accounting' },
  { title: 'Intuit Field Service Management', desc: 'What Intuit’s Corrigo-powered add-on does and how it connects to QuickBooks.', href: '/guides/intuit-field-service-management', tag: 'QuickBooks' },
  { title: 'HVAC software guide', desc: 'The highest-demand trade guide — real pricing and top picks.', href: '/by-industry/hvac', tag: 'Popular' },
]

export default function GuidesPage() {
  return (
    <>
      <BreadcrumbJsonLd items={crumbs} />
      <section className="hero-band">
        <div className="mx-auto max-w-[1100px] px-5 py-16 md:px-10 md:py-20">
          <Breadcrumb items={crumbs} />
          <h1 className="mt-4 max-w-[760px] text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white md:text-[46px]">
            Field service software guides
          </h1>
          <p className="mt-5 max-w-[640px] text-[17px] leading-[1.6] text-slate-300 md:text-[19px]">
            Everything you need to choose the right FSM tool, explained simply — with real pricing
            and sources.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1000px] px-5 py-14 md:px-10">
        <div className="mb-10 max-w-3xl">
          <AnswerBlock>
            <p>
              These guides explain how to choose field service management (FSM) software — the tools
              that run scheduling, dispatch, work orders, invoicing, and payments for service
              businesses. Start with your industry, since the best tool for HVAC is not the best for
              a rental yard or a telecom crew. From there, compare the major platforms on real
              published pricing and fit, size the choice to your team, and check what free options can
              actually do. Every guide names specific tools and prices, checks figures against each
              vendor’s own pricing page, and stays independent so you can decide quickly.
            </p>
          </AnswerBlock>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {guides.map((g) => (
            <Link
              key={g.href}
              href={g.href}
              className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-[0_8px_24px_-14px_rgba(249,115,22,.45)] dark:border-slate-800 dark:bg-slate-900"
            >
              <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-orange-600 dark:text-orange-400">{g.tag}</span>
              <h2 className="mt-1.5 text-lg font-extrabold tracking-[-0.01em] text-slate-900 group-hover:text-orange-600 dark:text-white">{g.title}</h2>
              <p className="mt-1.5 text-sm leading-[1.55] text-slate-500 dark:text-slate-400">{g.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}
