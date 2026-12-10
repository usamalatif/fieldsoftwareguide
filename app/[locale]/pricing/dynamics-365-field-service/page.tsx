import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /pricing/dynamics-365-field-service: targets "microsoft dynamics 365 field service" and "dynamics
 * 365 field service" (DataForSEO US 720 and 390/mo, KD 13 to 31) and "dynamics 365 field service
 * pricing" (40); keyword research 2026-12-05.
 *
 * Sources: Microsoft's Dynamics 365 Field Service pricing and product pages and the Field Service
 * overview on Microsoft Learn (updated 2026-11-23), read 2026-12-05. The US English pricing page shows
 * "$" without a currency code, so prices are not labelled USD. The licensing guide was not read.
 * Nothing tested hands-on.
 */

const PATH = '/pricing/dynamics-365-field-service'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = {
  path: PATH,
  title: 'Dynamics 365 Field Service Pricing (2026): Plans and Features',
  description:
    'Microsoft Dynamics 365 Field Service pricing: $105 per user a month paid yearly, Contractor $50, Resource Scheduling Optimization $30, plus features and AI.',
  crumbs: [
    { name: 'Home', href: '/' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Dynamics 365 Field Service Pricing', href: PATH },
  ],
  h1Lead: 'Dynamics 365 Field Service pricing (2026)',
  h1Tail: 'plans, add-ons and features',
  heroLine:
    'Published license prices, the scheduling add-on, Copilot agents and what the platform includes, from Microsoft’s own pricing page, product page and documentation, checked December 5, 2026.',
  answer:
    'Microsoft lists Dynamics 365 Field Service at $105 per user a month, paid yearly, and a Contractor license for external technicians at $50 per user a month, paid yearly. Resource Scheduling Optimization, which automates scheduling, is an add-on at $30 per resource a month. Copilot agents are billed separately in Copilot Credits and need an Azure subscription. The platform covers work orders, a schedule board, a mobile app for iOS, Android and Windows with offline work, asset and inventory management, a customer portal and IoT-driven service through Connected Field Service.',
  tableHeading: 'Dynamics 365 Field Service plans and prices',
  tableNote:
    'From Microsoft’s US English pricing page, checked December 5, 2026. The page shows “$” without naming a currency.',
  columns: [
    { key: 'plan', label: 'Plan or add-on' },
    { key: 'price', label: 'Price' },
    { key: 'billing', label: 'Billing' },
    { key: 'for', label: 'What it is for' },
  ],
  rows: [
    { plan: 'Dynamics 365 Field Service', price: '$105', billing: 'Per user a month, paid yearly', for: 'Full Field Service license for dispatchers, managers and technicians' },
    { plan: 'Dynamics 365 Field Service Contractor', price: '$50', billing: 'Per user a month, paid yearly', for: 'External frontline technicians; the comparison section says contact Microsoft' },
    { plan: 'Resource Scheduling Optimization', price: '$30', billing: 'Per resource a month, paid yearly', for: 'Fully automated scheduling; priced on a single tenant' },
    { plan: 'Copilot Studio agents', price: 'Not listed', billing: 'Copilot Credits, pre-purchase or pay as you go', for: 'Custom AI agents; an Azure subscription is required' },
  ],
  sections: [
    {
      id: 'what-you-pay',
      heading: 'What you pay for',
      paragraphs: [
        'The core license is $105 per user a month, paid yearly. External contractors can use the $50 Contractor license. Scheduling works three ways: drag and drop on the schedule board, a semi-automated scheduling assistant, or fully automated with Resource Scheduling Optimization, which Microsoft Learn describes as a paid add-on and the pricing page lists at $30 per resource a month. Copilot agents built in Copilot Studio are billed in Copilot Credits, either pre-purchased (Microsoft says up to 20% less) or pay as you go, and need an Azure subscription.',
        'The pricing page offers a free trial but does not state its length, and it does not state minimum users or prerequisite apps. Arithmetic on the listed prices, not a quote: ten Field Service users with Resource Scheduling Optimization for ten resources is 10 × $105 + 10 × $30 = $1,350 a month, or $16,200 a year.',
      ],
    },
    {
      id: 'features',
      heading: 'What Dynamics 365 Field Service includes',
      paragraphs: [
        'Work orders can be created from cases, sales orders, emails, calls, agreements, web portals or IoT data, and include checklists, parts and labor; closing a work order generates an invoice. Dispatchers match work on location, availability, skills and priority on a map with real-time routes and traffic. Technicians use a mobile app for iOS, Android and Windows that can download information for offline work.',
        'Asset management tracks customer equipment and service history, agreements create preventive maintenance work orders automatically, and inventory covers truck stock, purchase orders and returns, with a data flow to Dynamics 365 Business Central. Customers see appointments in real time through a portal built on Power Apps, with email and text reminders. Connected Field Service adds IoT-driven alerts and work orders. Named AI features include Copilot in Dynamics 365 Field Service and the Scheduling Operations Agent, in preview.',
      ],
    },
    {
      id: 'who-for',
      heading: 'Who it is for',
      paragraphs: [
        'Microsoft’s documentation gives examples in manufacturing, utilities, health care and equipment maintenance, including facilities and heating and cooling. It suits organizations already using Dynamics 365 or Microsoft 365 that want field service in the same platform. Smaller trade businesses usually find tools with published monthly prices, such as Jobber or Housecall Pro, quicker to set up.',
      ],
    },
  ],
  nextSteps: [
    { href: '/pricing/salesforce-field-service', label: 'Salesforce Field Service pricing', text: 'To compare the other enterprise platform with published prices, see' },
    { href: '/guides/multi-location-field-service-software', label: 'multi-location field service software', text: 'For branches and franchises, see' },
    { href: '/pricing', label: 'field service software pricing', text: 'For small business tools with published prices, see' },
  ],
  faqs: [
    { question: 'How much does Dynamics 365 Field Service cost?', answer: 'Microsoft lists Dynamics 365 Field Service at $105 per user a month, paid yearly, and the Contractor license at $50 per user a month, paid yearly. Resource Scheduling Optimization is an add-on at $30 per resource a month.' },
    { question: 'Is there a free trial of Dynamics 365 Field Service?', answer: 'The pricing page offers a free trial but does not say how long it lasts.' },
    { question: 'Does the Dynamics 365 Field Service mobile app work offline?', answer: 'Microsoft’s documentation says technicians can download important information to their devices for offline work. The app runs on iOS, Android and Windows.' },
    { question: 'What is Resource Scheduling Optimization?', answer: 'It is the add-on that schedules work automatically instead of by drag and drop or with the scheduling assistant. Microsoft lists it at $30 per resource a month, paid yearly, priced on a single tenant.' },
    { question: 'Is Dynamics 365 Field Service cheaper than Salesforce Field Service?', answer: 'On list prices, Dynamics 365 Field Service is $105 per user a month, while Salesforce lists Dispatcher and Technician licenses at $175 each and requires a Service Cloud license. Both are paid yearly or annually; compare total quotes for your team and add-ons.' },
  ],
  bottomLineTitle: 'Bottom line on Dynamics 365 Field Service pricing',
  bottomLine:
    'Dynamics 365 Field Service publishes its price: $105 per user a month paid yearly, $50 for contractors and $30 per resource for automated scheduling, with AI agents billed in Copilot Credits. It fits organizations already on Microsoft’s business apps.',
  footerLinks: [
    { href: '/pricing/salesforce-field-service', label: 'Salesforce Field Service pricing' },
    { href: '/pricing', label: 'FSM software pricing' },
    { href: '/compare', label: 'Compare FSM software' },
  ],
  sources: [
    { name: 'Microsoft Dynamics 365 Field Service pricing', url: 'https://www.microsoft.com/en-us/dynamics-365/products/field-service/pricing', checked: '2026-12-05' },
    { name: 'Microsoft Dynamics 365 Field Service product page', url: 'https://www.microsoft.com/en-us/dynamics-365/products/field-service', checked: '2026-12-05' },
    { name: 'Microsoft Learn: Field Service overview (updated November 23, 2026)', url: 'https://learn.microsoft.com/en-us/dynamics365/field-service/overview', checked: '2026-12-05' },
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

export default function Dynamics365FieldServicePricingPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
