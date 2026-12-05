import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/preventive-maintenance-software: targets "preventive maintenance software" and variants
 * (DataForSEO US 1,000/mo each, KD 6 to 15, CPC about $226); keyword research 2026-12-05.
 *
 * Scope: CMMS tools for teams maintaining their own equipment, plus a section for service contractors
 * who maintain customers' equipment (linking to the maintenance agreement and equipment tracking
 * guides). Sources: each vendor's own pricing or product page, read 2026-12-05. Prices are shown as
 * the vendor shows them, with no currency named unless the vendor names it. Nothing tested hands-on.
 */

const PATH = '/guides/preventive-maintenance-software'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = {
  path: PATH,
  title: 'Preventive Maintenance Software (2026): 8 CMMS Tools and Prices',
  description:
    'Compare preventive maintenance software from vendor sites: MaintainX, UpKeep, Fiix, Limble, eMaint and more, with free plans, PM triggers and prices.',
  crumbs: [
    { name: 'Home', href: '/' },
    { name: 'Guides', href: '/guides' },
    { name: 'Preventive maintenance software', href: PATH },
  ],
  h1Lead: 'Preventive maintenance software',
  h1Tail: '8 CMMS tools compared, plus options for service contractors',
  heroLine:
    'Free plans, time and meter-based PM triggers, checklists, parts inventory and published prices, from each vendor’s own pricing page, checked December 5, 2026.',
  answer:
    'Preventive maintenance (PM) software schedules recurring maintenance on equipment by date or by usage, turns each due task into a work order with a checklist, and keeps the asset’s service history. Most of these tools are CMMS (computerized maintenance management systems). Three publish prices: MaintainX has a free Basic plan and Essential at $20 per user a month billed annually, Fiix has a free plan with up to 25 active PMs and Basic at $45 per user a month, and UpKeep lists PM scheduling on Premium at $55 per user a month. Limble, eMaint, Hippo (now Eptura), Fracttal and MicroMain quote prices. Service contractors maintaining customers’ equipment usually need field service software with maintenance agreements instead.',
  tableHeading: 'Preventive maintenance software compared',
  tableNote:
    'From each vendor’s own pricing or product page, checked December 5, 2026. Not a hands-on test. Prices as shown, per user a month; no currency named unless the vendor names it.',
  columns: [
    { key: 'tool', label: 'Tool' },
    { key: 'pm', label: 'PM scheduling and triggers' },
    { key: 'free', label: 'Free plan or trial' },
    { key: 'price', label: 'Published price' },
    { key: 'notes', label: 'Plan notes' },
  ],
  rows: [
    { tool: 'MaintainX', pm: 'Recurring work orders; meter-based maintenance on Premium and Enterprise', free: 'Basic free forever (2 recurring work orders a month); “Try for Free” on paid plans', price: 'Essential $20 a user a month billed annually ($25 monthly); Premium $65 ($75); Enterprise custom', notes: 'Parts inventory on Premium and Enterprise' },
    { tool: 'UpKeep', pm: 'PM scheduling and custom checklists listed on Premium and above', free: 'Free trial, no credit card; no free plan', price: 'Essential $24 a user a month; Premium $55; Professional and Enterprise by quote', notes: 'View-only, requester and third-party users need no paid license' },
    { tool: 'Fiix', pm: 'PM scheduler; nested PMs on Professional; condition-based triggers on Enterprise', free: 'Free plan: limited users, up to 25 active PMs, no card', price: 'Basic $45 a user a month; Professional $75; Enterprise custom', notes: 'Basic adds unlimited PMs and pass/fail inspection tasks' },
    { tool: 'Limble', pm: 'Meter and threshold triggers on Premium+ and Enterprise', free: 'Demo; no free plan or trial mentioned', price: 'Quote (“Calculate my price”); Standard, Premium+, Enterprise', notes: 'Mobile app on all plans; spare parts on Premium+ and up' },
    { tool: 'eMaint', pm: 'Work orders and PM, PM checklists, condition-based triggers on Professional', free: 'No trial mentioned', price: 'Quote; billed as a prepaid annual commitment', notes: 'Professional and Enterprise plans' },
    { tool: 'Hippo CMMS (Eptura)', pm: 'PM schedules, repair history, inspection logs', free: 'Demo', price: 'Not shown', notes: 'Now part of Eptura, evolving into Eptura Asset' },
    { tool: 'Fracttal', pm: 'Tasks triggered by time, usage, events or meter readings; IoT condition-based automation', free: 'No trial mentioned', price: 'Quote by form', notes: 'Predictive task features' },
    { tool: 'MicroMain', pm: 'PM task scheduling, automated reminders, compliance tracking', free: 'Free trial, no credit card; free demo', price: 'Not shown', notes: 'CMMS and EAM; part of JDM Technology Group' },
  ],
  sections: [
    {
      id: 'what-it-does',
      heading: 'What preventive maintenance software does',
      paragraphs: [
        'Preventive maintenance software replaces the paper calendar and the spreadsheet of due dates. You set each asset’s maintenance by time (every 90 days) or by usage (every 500 hours or a meter reading), and the software creates the work order when it is due, with the checklist, parts and instructions attached. Technicians complete it on a phone, and the result goes into the asset’s history, so you can see what was done, when and by whom.',
      ],
    },
    {
      id: 'free',
      heading: 'Free preventive maintenance software',
      paragraphs: [
        'Two of the tools we checked have free plans. MaintainX’s Basic plan is free forever but allows two recurring work orders a month, which suits a trial more than a full PM program. Fiix’s free plan allows up to 25 active PMs with a PM scheduler and limited users, without pass/fail tasks or nested PMs. UpKeep and MicroMain offer free trials with no credit card instead of a free plan.',
      ],
    },
    {
      id: 'tiers',
      heading: 'Check which plan includes PM',
      paragraphs: [
        'The entry plan is not always the PM plan. UpKeep lists PM scheduling and custom checklists on Premium ($55 a user a month), not Essential. MaintainX includes unlimited recurring work orders from Essential but puts meter-based maintenance and parts inventory on Premium. Limble puts meter and threshold triggers on Premium+, and Fiix keeps condition-based triggers for Enterprise. If you plan by usage or sensor readings, price the plan that has those triggers.',
      ],
    },
    {
      id: 'contractors',
      heading: 'For service contractors: maintenance on customers’ equipment',
      paragraphs: [
        'A CMMS is built for a team maintaining its own buildings and machines. If you are an HVAC, fire protection or mechanical contractor doing scheduled maintenance for customers, you also need quotes, contract billing and dispatch, which field service software handles. ServiceTrade lists equipment history on its Select suite and recurring contract pricing on Enterprise, priced by team size. Commusoft says it handles maintenance agreement billing and renewals and keeps asset history with field checklists. Service Fusion has service agreements with auto-billing and a recurring revenue dashboard. FieldPulse lists maintenance agreements and asset management among its features. Our guides on maintenance agreements and customer equipment tracking compare these in detail.',
      ],
    },
    {
      id: 'choose',
      heading: 'How to choose',
      bullets: [
        'Small team trying PM for the first time: start with Fiix’s free plan or MaintainX Basic and move up when you hit the limits.',
        'Usage or meter-based maintenance: confirm the plan with meter triggers (MaintainX Premium, Limble Premium+, Fiix Enterprise for condition-based).',
        'Spare parts on the same system: MaintainX Premium or Limble Premium+.',
        'Larger sites with compliance needs: get quotes from eMaint, Limble, Fracttal and MicroMain.',
        'Contractors maintaining customer equipment: field service software with maintenance agreements, not a CMMS.',
      ],
    },
  ],
  nextSteps: [
    { href: '/guides/hvac-maintenance-agreement-software', label: 'maintenance agreement software', text: 'If you sell maintenance plans to customers, see' },
    { href: '/guides/customer-equipment-tracking-software', label: 'customer equipment tracking software', text: 'To track equipment at customer sites, see' },
    { href: '/guides/work-order-management-software', label: 'work order management software', text: 'For work orders in field service tools, see' },
  ],
  faqs: [
    { question: 'What is preventive maintenance software?', answer: 'It is software that schedules recurring maintenance on equipment by date or usage, creates a work order with a checklist when each task is due, and keeps the asset’s service history. Most preventive maintenance software is part of a CMMS.' },
    { question: 'Is there free preventive maintenance software?', answer: 'Yes, with limits. Fiix has a free plan with up to 25 active PMs and limited users, and MaintainX has a free Basic plan with two recurring work orders a month. UpKeep and MicroMain offer free trials instead.' },
    { question: 'How much does preventive maintenance software cost?', answer: 'Published prices we found: MaintainX Essential $20 per user a month billed annually ($25 monthly), UpKeep Premium (where PM scheduling is listed) $55 per user a month, and Fiix Basic $45 per user a month. Limble, eMaint, Hippo, Fracttal and MicroMain quote prices.' },
    { question: 'What is the difference between CMMS and preventive maintenance software?', answer: 'A CMMS covers all maintenance: preventive schedules, reactive work orders, assets, parts and reports. Preventive maintenance scheduling is one part of it, and most PM software is sold as a CMMS.' },
    { question: 'Can field service software handle preventive maintenance?', answer: 'For contractors maintaining customers’ equipment, yes. Field service tools such as ServiceTrade, Commusoft and Service Fusion handle recurring service agreements, equipment history and contract billing, which a CMMS built for in-house teams does not focus on.' },
  ],
  bottomLineTitle: 'Bottom line on preventive maintenance software',
  bottomLine:
    'For an in-house team, try Fiix’s free plan or MaintainX, then compare UpKeep Premium and quotes from Limble, eMaint and others once you need meter triggers or parts. For contractors maintaining customer equipment, choose field service software with maintenance agreements instead of a CMMS.',
  footerLinks: [
    { href: '/guides/hvac-maintenance-agreement-software', label: 'Maintenance agreements' },
    { href: '/guides/customer-equipment-tracking-software', label: 'Equipment tracking' },
    { href: '/guides', label: 'All guides' },
  ],
  sources: [
    { name: 'MaintainX pricing', url: 'https://www.getmaintainx.com/pricing', checked: '2026-12-05' },
    { name: 'UpKeep pricing', url: 'https://upkeep.com/pricing/', checked: '2026-12-05' },
    { name: 'Fiix pricing', url: 'https://fiixsoftware.com/pricing/', checked: '2026-12-05' },
    { name: 'Limble pricing', url: 'https://limble.com/pricing', checked: '2026-12-05' },
    { name: 'eMaint pricing', url: 'https://www.emaint.com/pricing/', checked: '2026-12-05' },
    { name: 'Hippo CMMS (Eptura)', url: 'https://eptura.com/hippocmms/', checked: '2026-12-05' },
    { name: 'Fracttal pricing', url: 'https://www.fracttal.com/en/pricing', checked: '2026-12-05' },
    { name: 'MicroMain', url: 'https://www.micromain.com/', checked: '2026-12-05' },
    { name: 'ServiceTrade pricing (suites)', url: 'https://www.servicetrade.com/pricing/', checked: '2026-12-05' },
    { name: 'Commusoft', url: 'https://www.commusoft.com/', checked: '2026-12-05' },
    { name: 'Service Fusion', url: 'https://www.servicefusion.com/', checked: '2026-12-05' },
    { name: 'FieldPulse pricing', url: 'https://www.fieldpulse.com/pricing', checked: '2026-12-05' },
  ],
}

export const metadata = buildMetadata({
  title: g.title,
  description: g.description,
  slug: PATH.slice(1),
  type: 'article',
  modifiedTime: contentUpdated,
  // Keyword title; the template suffix would push it past the 70-char limit.
  brandSuffix: false,
})

export default function PreventiveMaintenanceSoftwarePage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
