import { staticRoutes } from '@/lib/routes'

/**
 * Related-page links for compare, pricing and guide pages.
 *
 * Built from the published route list (lib/routes.ts), so a page is only linked once it
 * is live in the sitemap, and every new compare or alternatives page is picked up by
 * the vendor pages it mentions without editing them.
 */

export type RelatedLink = { href: string; label: string }
export type RelatedGroup = { title: string; links: RelatedLink[] }

export const vendorNames: Record<string, string> = {
  commusoft: 'Commusoft',
  fergus: 'Fergus',
  fieldedge: 'FieldEdge',
  fieldpulse: 'FieldPulse',
  fieldroutes: 'FieldRoutes',
  gorilladesk: 'GorillaDesk',
  buildops: 'BuildOps',
  'housecall-pro': 'Housecall Pro',
  jobber: 'Jobber',
  kickserv: 'Kickserv',
  markate: 'Markate',
  pestpac: 'PestPac',
  quickbooks: 'QuickBooks',
  quoteiq: 'QuoteIQ',
  'service-autopilot': 'Service Autopilot',
  'service-fusion': 'Service Fusion',
  servicem8: 'ServiceM8',
  servicetitan: 'ServiceTitan',
  servicetrade: 'ServiceTrade',
  synchroteam: 'Synchroteam',
  tradify: 'Tradify',
  workiz: 'Workiz',
  zuper: 'Zuper',
}

const guideLabels: Record<string, string> = {
  'ai-answering-service-for-contractors': 'AI answering services',
  'commercial-hvac-software': 'Commercial HVAC software',
  'contractor-financing-software': 'Customer financing',
  'contractor-phone-system': 'Contractor phone systems',
  'contractor-review-management-software': 'Review management',
  'contractor-texting-software': 'Contractor texting',
  'contractor-time-tracking-software': 'Time tracking',
  'customer-equipment-tracking-software': 'Customer equipment tracking',
  'customer-portal-software': 'Customer portals',
  'field-service-crm-software': 'Field service CRM',
  'field-service-forms-and-checklists': 'Forms and checklists',
  'field-service-gps-tracking-software': 'GPS tracking',
  'field-service-inventory-management-software': 'Inventory management',
  'field-service-invoicing-software': 'Invoicing and payment fees',
  'field-service-mobile-app': 'Mobile apps',
  'field-service-quoting-software': 'Quoting software',
  'field-service-reporting-software': 'Reporting',
  'field-service-scheduling-software': 'Scheduling software',
  'field-service-software-contract-terms': 'Contract terms',
  'field-service-software-free-trial': 'Free trials',
  'field-service-software-integrations': 'Integrations',
  'field-service-software-onboarding-costs': 'Onboarding costs',
  'hvac-dispatch-software': 'HVAC dispatch software',
  'hvac-maintenance-agreement-software': 'HVAC maintenance agreements',
  'job-costing-software-for-contractors': 'Job costing',
  'multi-location-field-service-software': 'Multi-location software',
  'offline-field-service-app': 'Offline field service apps',
  'online-booking-software-for-contractors': 'Online booking',
  'open-source-field-service-software': 'Open source options',
  'pesticide-application-record-software': 'Pesticide application records',
  'recurring-billing-software-for-service-businesses': 'Recurring billing',
  'refrigerant-tracking-software': 'Refrigerant tracking',
  'route-optimization-software': 'Route optimization',
  'subcontractor-management-software': 'Subcontractor management',
  'work-order-management-software': 'Work order management',
  'contractor-photo-documentation-app': 'Photo documentation',
  'ai-field-service-software': 'AI features',
  'technician-commission-software': 'Technician commission',
  'flat-rate-pricing-software': 'Flat-rate price books',
  'landscape-design-software': 'Landscape design software',
  'how-to-start-a-lawn-care-business': 'Starting a lawn care or landscaping business',
  'how-to-start-a-field-service-business': 'How to start a field service business',
  'what-is-a-work-order': 'What is a work order',
  'work-order-template': 'Work order template',
  'how-to-start-a-cleaning-business': 'Starting a cleaning business',
  'cleaning-business-plan': 'Cleaning business plan',
  'how-to-start-a-pressure-washing-business': 'Starting a pressure washing business',
  'how-to-start-an-hvac-business': 'Starting an HVAC business',
  'how-to-start-a-plumbing-business': 'Starting a plumbing business',
  'how-to-start-a-handyman-business': 'Starting a handyman business',
  'how-to-start-a-pest-control-business': 'Starting a pest control business',
  'how-to-start-a-window-cleaning-business': 'Starting a window cleaning business',
  'landscaping-business-plan': 'Landscaping business plan',
  'handyman-business-plan': 'Handyman business plan',
  'hvac-business-plan': 'HVAC business plan',
  'pressure-washing-business-plan': 'Pressure washing business plan',
  'roofing-business-plan': 'Roofing business plan',
  'plumbing-business-plan': 'Plumbing business plan',
  'how-to-start-an-electrical-business': 'Starting an electrical business',
  'how-to-start-a-roofing-business': 'Starting a roofing business',
  'how-to-start-a-pool-cleaning-business': 'Starting a pool cleaning business',
  'cleaning-business-equipment': 'Cleaning business supplies',
  'pest-control-business-plan': 'Pest control business plan',
  'electrical-business-plan': 'Electrical business plan',
  'pool-cleaning-business-plan': 'Pool cleaning business plan',
  'window-cleaning-business-plan': 'Window cleaning business plan',
  'roofing-marketing': 'Roofing marketing',
  'plumbing-marketing': 'Plumbing marketing',
  'pest-control-marketing': 'Pest control marketing',
  'pressure-washing-business-equipment': 'Pressure washing equipment',
  'landscaping-business-equipment': 'Landscaping equipment',
  'handyman-business-equipment': 'Handyman tools',
  'field-service-technician': 'Field service technicians',
  'preventive-maintenance-software': 'Preventive maintenance',
  'construction-estimating-software': 'Construction estimating',
  'construction-scheduling-software': 'Construction scheduling',
  'roofing-estimating-software': 'Roofing estimating',
  'painting-estimating-software': 'Painting estimating',
  'hvac-estimating-software': 'HVAC estimating',
  'landscaping-estimating-software': 'Landscaping estimating',
  'free-estimating-software': 'Free estimating software',
  'hvac-load-calculation': 'How HVAC load calculation works',
  'hvac-load-calculation-software': 'HVAC load calculation',
  'hvac-design-software': 'HVAC design software',
  'electrical-estimating-software': 'Electrical estimating',
  'plumbing-estimating-software': 'Plumbing estimating',
  'intuit-field-service-management': 'Intuit Field Service Management',
  'contractor-accounting-software': 'Contractor accounting',
  'field-service-software-xero': 'Xero sync',
  'what-is-field-service-management-software': 'What is FSM software',
}

/** Guides grouped by the job a reader is doing; a guide links the others in its group. */
const guideClusters: { title: string; slugs: string[] }[] = [
  {
    title: 'Getting paid',
    slugs: [
      'field-service-invoicing-software',
      'field-service-quoting-software',
      'flat-rate-pricing-software',
      'recurring-billing-software-for-service-businesses',
      'contractor-financing-software',
      'job-costing-software-for-contractors',
      'customer-portal-software',
      'contractor-accounting-software',
    ],
  },
  {
    title: 'Estimating and bidding',
    slugs: [
      'field-service-quoting-software',
      'construction-estimating-software',
      'free-estimating-software',
      'electrical-estimating-software',
      'plumbing-estimating-software',
      'hvac-estimating-software',
      'roofing-estimating-software',
      'painting-estimating-software',
      'landscaping-estimating-software',
    ],
  },
  {
    title: 'Running the day',
    slugs: [
      'field-service-scheduling-software',
      'construction-scheduling-software',
      'route-optimization-software',
      'field-service-gps-tracking-software',
      'field-service-mobile-app',
      'offline-field-service-app',
      'contractor-time-tracking-software',
      'technician-commission-software',
      'field-service-forms-and-checklists',
      'work-order-management-software',
      'what-is-a-work-order',
      'work-order-template',
      'contractor-photo-documentation-app',
      'field-service-technician',
    ],
  },
  {
    title: 'Winning and keeping customers',
    slugs: [
      'online-booking-software-for-contractors',
      'contractor-review-management-software',
      'contractor-texting-software',
      'contractor-phone-system',
      'ai-answering-service-for-contractors',
      'field-service-crm-software',
      'customer-portal-software',
    ],
  },
  {
    title: 'Choosing and setting up software',
    slugs: [
      'what-is-field-service-management-software',
      'field-service-software-free-trial',
      'field-service-software-contract-terms',
      'field-service-software-onboarding-costs',
      'field-service-software-integrations',
      'field-service-software-xero',
      'field-service-reporting-software',
      'multi-location-field-service-software',
      'subcontractor-management-software',
      'field-service-inventory-management-software',
      'open-source-field-service-software',
      'ai-field-service-software',
      'intuit-field-service-management',
    ],
  },
  {
    title: 'Trade-specific records',
    slugs: [
      'hvac-dispatch-software',
      'hvac-maintenance-agreement-software',
      'commercial-hvac-software',
      'refrigerant-tracking-software',
      'pesticide-application-record-software',
      'customer-equipment-tracking-software',
      'hvac-load-calculation',
      'hvac-load-calculation-software',
      'hvac-design-software',
      'preventive-maintenance-software',
    ],
  },
  {
    title: 'Starting a service business',
    slugs: [
      'how-to-start-a-field-service-business',
      'how-to-start-a-lawn-care-business',
      'how-to-start-a-cleaning-business',
      'cleaning-business-plan',
      'how-to-start-a-pressure-washing-business',
      'how-to-start-an-hvac-business',
      'how-to-start-a-plumbing-business',
      'how-to-start-a-handyman-business',
      'how-to-start-a-pest-control-business',
      'how-to-start-a-window-cleaning-business',
      'how-to-start-an-electrical-business',
      'how-to-start-a-roofing-business',
      'how-to-start-a-pool-cleaning-business',
      'cleaning-business-equipment',
    ],
  },
  {
    title: 'Business plans by trade',
    slugs: [
      'how-to-start-a-field-service-business',
      'cleaning-business-plan',
      'landscaping-business-plan',
      'handyman-business-plan',
      'hvac-business-plan',
      'pressure-washing-business-plan',
      'roofing-business-plan',
      'plumbing-business-plan',
      'pest-control-business-plan',
      'electrical-business-plan',
      'pool-cleaning-business-plan',
      'window-cleaning-business-plan',
    ],
  },
  {
    title: 'Equipment checklists',
    slugs: [
      'cleaning-business-equipment',
      'pressure-washing-business-equipment',
      'landscaping-business-equipment',
      'handyman-business-equipment',
    ],
  },
  {
    title: 'Marketing a service business',
    slugs: [
      'how-to-start-a-field-service-business',
      'roofing-marketing',
      'plumbing-marketing',
      'pest-control-marketing',
      'contractor-review-management-software',
    ],
  },
]

const published = new Set(staticRoutes)
const isLive = (href: string) => published.has(href)
const name = (slug: string) => vendorNames[slug] ?? slug

/** Split a compare slug into its vendors: "a-vs-b" gives [a, b], "a-alternatives" gives [a]. */
function vendorsOf(compareSlug: string): string[] {
  if (compareSlug.endsWith('-alternatives')) return [compareSlug.slice(0, -'-alternatives'.length)]
  const parts = compareSlug.split('-vs-')
  return parts.length === 2 ? parts : []
}

function compareLabel(slug: string): string {
  if (slug.endsWith('-alternatives')) return `${name(vendorsOf(slug)[0])} alternatives`
  const [a, b] = vendorsOf(slug)
  return `${name(a)} vs ${name(b)}`
}

const compareSlugs = staticRoutes
  .filter((r) => r.startsWith('/compare/'))
  .map((r) => r.slice('/compare/'.length))

/** Head-to-head pages that include a vendor, excluding the current page. */
function headToHeads(vendor: string, current: string): RelatedLink[] {
  return compareSlugs
    .filter((s) => s !== current && !s.endsWith('-alternatives') && vendorsOf(s).includes(vendor))
    .map((s) => ({ href: `/compare/${s}`, label: compareLabel(s) }))
    .sort((x, y) => x.label.localeCompare(y.label))
}

function vendorBasics(vendor: string, skip: string): RelatedLink[] {
  const links: RelatedLink[] = [
    { href: `/pricing/${vendor}`, label: `${name(vendor)} pricing` },
    { href: `/compare/${vendor}-alternatives`, label: `${name(vendor)} alternatives` },
    { href: `/reviews/${vendor}`, label: `${name(vendor)} review` },
  ]
  return links.filter((l) => l.href !== skip && isLive(l.href))
}

export function relatedFor(path: string): RelatedGroup[] {
  const [, section, slug] = path.split('/')
  if (!slug) return []

  if (section === 'compare') {
    return vendorsOf(slug)
      .filter((v) => v in vendorNames)
      .map((v) => ({
        title: `More on ${name(v)}`,
        links: [...vendorBasics(v, path), ...headToHeads(v, slug)],
      }))
      .filter((g) => g.links.length > 0)
  }

  if ((section === 'pricing' || section === 'reviews') && slug in vendorNames) {
    const links = [...vendorBasics(slug, path), ...headToHeads(slug, '')]
    return links.length ? [{ title: `${name(slug)} comparisons`, links }] : []
  }

  if (section === 'guides') {
    return guideClusters
      .filter((c) => c.slugs.includes(slug))
      .map((c) => ({
        title: `More guides: ${c.title.toLowerCase()}`,
        links: c.slugs
          .filter((s) => s !== slug && isLive(`/guides/${s}`))
          .map((s) => ({ href: `/guides/${s}`, label: guideLabels[s] ?? s })),
      }))
      .filter((g) => g.links.length > 0)
  }

  return []
}

/* Industry pages ---------------------------------------------------------------------- */

/** Trades grouped by how the work runs; an industry links the others in its groups. */
const tradeGroups: { slugs: string[]; guides: string[] }[] = [
  {
    // Heating, cooling and mechanical service
    slugs: ['hvac', 'refrigeration', 'air-duct-cleaning', 'chimney-sweep', 'generator', 'water-treatment', 'plumbing', 'septic', 'appliance-repair', 'gas-service'],
    guides: ['hvac-maintenance-agreement-software', 'customer-equipment-tracking-software', 'hvac-dispatch-software', 'field-service-forms-and-checklists'],
  },
  {
    // Electrical, safety and access systems
    slugs: ['electrical', 'solar', 'security-alarm', 'fire-protection', 'generator', 'garage-door', 'locksmith'],
    guides: ['customer-equipment-tracking-software', 'field-service-forms-and-checklists', 'field-service-quoting-software', 'job-costing-software-for-contractors'],
  },
  {
    // Lawn, outdoor and seasonal routes
    slugs: ['landscaping', 'tree-care', 'irrigation', 'snow-removal', 'pool-service', 'pest-control', 'mosquito-control', 'gutter', 'holiday-lighting'],
    guides: ['route-optimization-software', 'recurring-billing-software-for-service-businesses', 'online-booking-software-for-contractors', 'pesticide-application-record-software', 'landscape-design-software', 'how-to-start-a-lawn-care-business'],
  },
  {
    // Cleaning crews
    slugs: ['cleaning', 'janitorial', 'carpet-cleaning', 'window-cleaning', 'pressure-washing', 'air-duct-cleaning', 'junk-removal'],
    guides: ['recurring-billing-software-for-service-businesses', 'online-booking-software-for-contractors', 'field-service-scheduling-software', 'contractor-review-management-software'],
  },
  {
    // Building, exterior and repair projects
    slugs: ['roofing', 'siding', 'painting', 'flooring', 'fencing', 'handyman', 'restoration', 'moving', 'general-contractor', 'concrete', 'property-maintenance', 'sealcoating'],
    guides: ['field-service-quoting-software', 'job-costing-software-for-contractors', 'contractor-financing-software', 'subcontractor-management-software'],
  },
]

type IndustryLike = { slug: string; name: string; datePublished?: string; providers: { slug: string }[] }

/** Industry pages first published before this date get only the hand-picked links below. */
const INDUSTRY_LINKS_FROM = '2026-11-18'

/**
 * Hand-picked links for the original industry pages (published before INDUSTRY_LINKS_FROM),
 * added after the 2026-12-10 GSC review. Kept to two or three links per page so the
 * pages do not change much. Equipment Rental and Oil & Gas are left out on purpose.
 */
const originalIndustryLinks: Record<string, RelatedLink[]> = {
  hvac: [
    { href: '/guides/hvac-dispatch-software', label: 'HVAC dispatch software' },
    { href: '/guides/refrigerant-tracking-software', label: 'Refrigerant tracking software' },
    { href: '/guides/commercial-hvac-software', label: 'Commercial HVAC software' },
  ],
  'pest-control': [
    { href: '/pricing/pestpac', label: 'PestPac pricing' },
    { href: '/guides/pesticide-application-record-software', label: 'Pesticide application record software' },
  ],
  refrigeration: [
    { href: '/guides/refrigerant-tracking-software', label: 'Refrigerant tracking software' },
    { href: '/guides/hvac-dispatch-software', label: 'HVAC dispatch software' },
  ],
  transportation: [
    { href: '/guides/field-service-scheduling-software', label: 'Field service scheduling software' },
    { href: '/guides/field-service-gps-tracking-software', label: 'GPS tracking for service fleets' },
  ],
}

/**
 * Guides written for one trade, linked from that trade's page so the page reaches its own
 * cluster (added 2026-12-17; before this, guides linked to the trade page but not back).
 * Listed before the shared group guides. Equipment Rental and Oil & Gas are left out on purpose.
 */
const tradeGuides: Record<string, string[]> = {
  hvac: ['hvac-estimating-software', 'hvac-maintenance-agreement-software', 'hvac-load-calculation-software', 'how-to-start-an-hvac-business'],
  plumbing: ['plumbing-estimating-software', 'flat-rate-pricing-software', 'how-to-start-a-plumbing-business', 'plumbing-business-plan', 'plumbing-marketing'],
  electrical: ['electrical-estimating-software', 'how-to-start-an-electrical-business', 'electrical-business-plan'],
  telecom: ['subcontractor-management-software', 'offline-field-service-app'],
  'pest-control': ['how-to-start-a-pest-control-business', 'pest-control-business-plan', 'pest-control-marketing'],
  roofing: ['roofing-estimating-software', 'how-to-start-a-roofing-business', 'roofing-business-plan', 'roofing-marketing'],
  landscaping: ['landscaping-estimating-software', 'landscaping-business-plan', 'landscaping-business-equipment'],
  cleaning: ['how-to-start-a-cleaning-business', 'cleaning-business-plan', 'cleaning-business-equipment'],
  handyman: ['how-to-start-a-handyman-business', 'handyman-business-plan', 'handyman-business-equipment'],
  'pressure-washing': ['how-to-start-a-pressure-washing-business', 'pressure-washing-business-plan', 'pressure-washing-business-equipment'],
  'window-cleaning': ['how-to-start-a-window-cleaning-business', 'window-cleaning-business-plan'],
  'pool-service': ['how-to-start-a-pool-cleaning-business', 'pool-cleaning-business-plan'],
  painting: ['painting-estimating-software'],
  'general-contractor': ['construction-estimating-software', 'construction-scheduling-software'],
}

const tradeGuideLinks = (slug: string): RelatedLink[] =>
  (tradeGuides[slug] ?? []).map((s) => ({ href: `/guides/${s}`, label: guideLabels[s] ?? s }))

/** Drops repeated hrefs (first one wins) and links that are not live. */
const uniqueLive = (links: RelatedLink[]): RelatedLink[] =>
  links.filter((l, i) => isLive(l.href) && links.findIndex((m) => m.href === l.href) === i)

export function relatedForIndustry(ind: IndustryLike, published: IndustryLike[]): RelatedGroup[] {
  if (!ind.datePublished || ind.datePublished < INDUSTRY_LINKS_FROM) {
    const links = uniqueLive([...(originalIndustryLinks[ind.slug] ?? []), ...tradeGuideLinks(ind.slug)])
    return links.length ? [{ title: `Guides for ${ind.name.toLowerCase()} businesses`, links }] : []
  }
  const names = new Map(published.map((i) => [i.slug, i.name]))
  const groups = tradeGroups.filter((g) => g.slugs.includes(ind.slug))

  const trades = [...new Set(groups.flatMap((g) => g.slugs))]
    .filter((s) => s !== ind.slug && names.has(s))
    .map((s) => ({ href: `/by-industry/${s}`, label: `${names.get(s)} software` }))

  const vendors = [...new Set(ind.providers.map((p) => p.slug))].filter((v) => v in vendorNames)
  const tools: RelatedLink[] = vendors
    .map((v) => ({ href: `/pricing/${v}`, label: `${name(v)} pricing` }))
    .filter((l) => isLive(l.href))
  for (let i = 0; i < vendors.length; i++) {
    for (let j = i + 1; j < vendors.length; j++) {
      for (const s of [`${vendors[i]}-vs-${vendors[j]}`, `${vendors[j]}-vs-${vendors[i]}`]) {
        if (isLive(`/compare/${s}`)) tools.push({ href: `/compare/${s}`, label: compareLabel(s) })
      }
    }
  }

  const guides = uniqueLive([
    ...tradeGuideLinks(ind.slug),
    ...groups.flatMap((g) => g.guides).map((s) => ({ href: `/guides/${s}`, label: guideLabels[s] ?? s })),
  ])

  return [
    { title: 'Similar trades', links: trades },
    { title: `Software picked for ${ind.name.toLowerCase()}`, links: tools },
    { title: `Guides for ${ind.name.toLowerCase()} businesses`, links: guides },
  ].filter((g) => g.links.length > 0)
}
