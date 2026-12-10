import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/field-service-technician: targets "field service technician" (DataForSEO US 5,400/mo, KD 0),
 * "what is a field service technician" (480/mo), "field service technician salary" (880/mo, KD 2) and
 * "what does a field service technician do" (170/mo); keyword research 2026-12-05.
 *
 * "Field service technician" is a job title, not a BLS occupation, so pay and outlook come from the
 * BLS Occupational Outlook Handbook pages for the closest trades (2025 median pay, 2025 to 2035
 * projections), read 2026-12-05. The software section links into the site's own guides.
 *
 * 2026-12-05 (same day): retitled for salary queries, "field service technician salary" and "field
 * service engineer salary" and variants (880/mo each, KD 0 to 2), with a salary section and FAQ built
 * only from the BLS figures above. No new sources.
 */

const PATH = '/guides/field-service-technician'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = {
  path: PATH,
  title: 'What Is a Field Service Technician? Salary, Duties and Tools (2026)',
  description:
    'Field service technician salary by trade from BLS 2025 median pay, plus what the job involves, training, licenses and the apps technicians use daily.',
  crumbs: [
    { name: 'Home', href: '/' },
    { name: 'Guides', href: '/guides' },
    { name: 'Field service technician', href: PATH },
  ],
  h1Lead: 'What is a field service technician?',
  h1Tail: 'salary, duties, training and the software they use',
  heroLine:
    'What the job involves, what the closest trades earn and need, from the US Bureau of Labor Statistics, checked December 5, 2026, and how software shapes a technician’s day.',
  answer:
    'A field service technician installs, maintains and repairs equipment at the customer’s home or business instead of in a shop: heating and cooling systems, wiring, plumbing, appliances or other equipment. It is a job title rather than a single government occupation, so pay depends on the trade. In BLS figures for 2025, median pay was $61,010 a year for HVAC mechanics and installers, $63,190 for electricians, $63,800 for plumbers, $49,590 for general maintenance and repair workers and $74,490 for electrical and electronics installers and repairers. Many technicians get their jobs, customer history and payments through a field service mobile app.',
  tableHeading: 'Salary, training and outlook for field service trades',
  tableNote:
    'From the BLS Occupational Outlook Handbook, checked December 5, 2026: median pay for 2025 and projected employment change for 2025 to 2035. Half of workers in each occupation earn more than the median and half earn less.',
  columns: [
    { key: 'trade', label: 'Occupation (BLS)' },
    { key: 'pay', label: 'Median pay, 2025' },
    { key: 'education', label: 'Typical entry education' },
    { key: 'training', label: 'Training' },
    { key: 'outlook', label: 'Outlook, 2025 to 2035' },
  ],
  rows: [
    { trade: 'HVAC and refrigeration mechanics and installers', pay: '$61,010 a year ($29.33 an hour)', education: 'Postsecondary nondegree award', training: 'Long-term on-the-job training', outlook: '11%, much faster than average' },
    { trade: 'Electricians', pay: '$63,190 a year ($30.38 an hour)', education: 'High school diploma or equivalent', training: 'Apprenticeship', outlook: '9%, much faster than average' },
    { trade: 'Plumbers, pipefitters and steamfitters', pay: '$63,800 a year ($30.67 an hour)', education: 'High school diploma or equivalent', training: 'Apprenticeship', outlook: '7%, much faster than average' },
    { trade: 'General maintenance and repair workers', pay: '$49,590 a year ($23.84 an hour)', education: 'High school diploma or equivalent', training: 'Moderate-term on-the-job training', outlook: '4%, as fast as average' },
    { trade: 'Electrical and electronics installers and repairers', pay: '$74,490 a year ($35.81 an hour)', education: 'At least high school; most specializations need more preparation', training: 'On-the-job training', outlook: '2%, slower than average' },
  ],
  sections: [
    {
      id: 'what-they-do',
      heading: 'What a field service technician does',
      paragraphs: [
        'The work happens at the customer’s site. The BLS descriptions of the closest trades list the core of the job: inspecting and testing systems and equipment, diagnosing problems with testing devices, repairing or replacing worn or defective parts, installing new systems, and recommending maintenance. Plumbers, BLS notes, also prepare cost estimates for clients, and general maintenance workers keep detailed records of their work. Most technicians also talk with the customer, explain the repair and its price, and collect payment before they leave.',
      ],
    },
    {
      id: 'salary',
      heading: 'Field service technician salary',
      paragraphs: [
        'BLS does not publish pay for “field service technician” or “field service engineer” as an occupation, so the closest trades are the best guide. In 2025, median pay was $29.33 an hour ($61,010 a year) for HVAC mechanics and installers, $30.38 ($63,190) for electricians, $30.67 ($63,800) for plumbers, $23.84 ($49,590) for general maintenance and repair workers and $35.81 ($74,490) for electrical and electronics installers and repairers. Half of the workers in each occupation earn more than the median and half earn less.',
        'A specific job’s pay also depends on the employer, the location and the technician’s experience, and some service companies pay commission on sales or extra for on-call work. Job ads titled “field service engineer” often cover complex technical or industrial equipment; for that kind of work, the electrical and electronics installers and repairers figure is the closest BLS comparison.',
      ],
    },
    {
      id: 'day',
      heading: 'A typical day, and the software behind it',
      paragraphs: [
        'In many service companies, a technician’s day runs through a field service app on a phone or tablet. The day’s jobs arrive from the dispatcher with the address, the problem and the customer’s history, and in many tools the office can see where each technician is.',
      ],
      bullets: [
        'Jobs and schedule: the dispatcher assigns visits and the technician sees them on the phone, in route order.',
        'Customer and equipment history: past visits, installed equipment and notes before arriving.',
        'Forms, checklists and photos: inspection steps, before and after photos and the customer’s signature.',
        'Quotes and price books: options priced on site from the company’s flat-rate price book.',
        'Payment: invoice and card payment at the door, so the office does not chase it later.',
        'Time and commission: clock-in, job time and, in some companies, commission on sales.',
      ],
    },
    {
      id: 'training',
      heading: 'Training, licenses and certification',
      paragraphs: [
        'Training depends on the trade. BLS says HVAC technicians typically need a postsecondary nondegree award plus long-term on-the-job training, and that EPA requires nearly all HVAC technicians to be certified in refrigerant handling. Electricians and plumbers typically train through apprenticeships, and BLS says most states require electricians to be licensed and most states and some localities require plumbers to be licensed. General maintenance workers may need a license for more complex electrical or plumbing work.',
      ],
    },
    {
      id: 'engineer',
      heading: 'Field service technician or field service engineer?',
      paragraphs: [
        'Employers use both titles for people who install and repair equipment on site, and the duties often overlap. “Engineer” is more common in job ads for complex technical or industrial equipment, but the title alone does not tell you the level of the role. Read the duties, required training and travel in the job description.',
      ],
    },
    {
      id: 'owners',
      heading: 'For business owners: what technicians need from software',
      paragraphs: [
        'Technicians judge field service software by the mobile app: how fast they can open the next job, find the customer’s history, add photos, build a quote and take a payment. Before you choose a tool, have a technician try the app on a real job, check that it works with poor signal, and confirm what each technician license costs. Our guides on mobile apps, offline apps and technician commission cover these in detail.',
      ],
    },
  ],
  nextSteps: [
    { href: '/guides/field-service-mobile-app', label: 'field service mobile apps', text: 'To compare the apps technicians use on the job, see' },
    { href: '/guides/technician-commission-software', label: 'technician commission software', text: 'If you pay technicians commission on sales, see' },
    { href: '/guides/what-is-field-service-management-software', label: 'what field service management software is', text: 'For how the office side works, see' },
  ],
  faqs: [
    { question: 'What does a field service technician do?', answer: 'A field service technician installs, maintains and repairs equipment at the customer’s site: inspecting and testing systems, diagnosing problems, replacing parts, recommending maintenance, explaining the work to the customer and recording it, usually in a mobile app.' },
    { question: 'How much does a field service technician make?', answer: 'It depends on the trade. BLS median pay for 2025 was $61,010 a year for HVAC mechanics and installers, $63,190 for electricians, $63,800 for plumbers, $49,590 for general maintenance and repair workers and $74,490 for electrical and electronics installers and repairers.' },
    { question: 'What is the salary of a field service engineer?', answer: 'BLS does not track field service engineer as a separate occupation. Many field service engineer jobs involve complex technical or industrial equipment, and the closest BLS occupation, electrical and electronics installers and repairers, had a 2025 median pay of $74,490 a year ($35.81 an hour). Check the pay range in the job ad, since it varies by employer and location.' },
    { question: 'Do field service technicians need a license?', answer: 'It depends on the trade and the state. BLS says most states require electricians to be licensed, most states and some localities require plumbers to be licensed, and EPA requires nearly all HVAC technicians to be certified in refrigerant handling.' },
    { question: 'Is a field service engineer the same as a field service technician?', answer: 'The duties often overlap: both install and repair equipment on site. “Engineer” is more common in job ads for complex technical or industrial equipment. Check the duties and training in the job description rather than the title.' },
    { question: 'What apps do field service technicians use?', answer: 'Many use their company’s field service management app, which shows the day’s jobs, customer and equipment history, checklists, photos, quotes and payments. Our field service mobile app guide compares them.' },
  ],
  bottomLineTitle: 'Bottom line on field service technicians',
  bottomLine:
    'A field service technician does the installs, repairs and maintenance at the customer’s site. Pay, training and licensing follow the trade, from a BLS median of $49,590 for general maintenance work to $74,490 for electrical and electronics repairers, and the job runs through a mobile app for jobs, history, quotes and payments.',
  footerLinks: [
    { href: '/guides/field-service-mobile-app', label: 'Field service mobile apps' },
    { href: '/guides/field-service-scheduling-software', label: 'Scheduling and dispatch' },
    { href: '/guides', label: 'All guides' },
  ],
  sources: [
    { name: 'BLS: Heating, air conditioning and refrigeration mechanics and installers', url: 'https://www.bls.gov/ooh/installation-maintenance-and-repair/heating-air-conditioning-and-refrigeration-mechanics-and-installers.htm', checked: '2026-12-05' },
    { name: 'BLS: Electricians', url: 'https://www.bls.gov/ooh/construction-and-extraction/electricians.htm', checked: '2026-12-05' },
    { name: 'BLS: Plumbers, pipefitters and steamfitters', url: 'https://www.bls.gov/ooh/construction-and-extraction/plumbers-pipefitters-and-steamfitters.htm', checked: '2026-12-05' },
    { name: 'BLS: General maintenance and repair workers', url: 'https://www.bls.gov/ooh/installation-maintenance-and-repair/general-maintenance-and-repair-workers.htm', checked: '2026-12-05' },
    { name: 'BLS: Electrical and electronics installers and repairers', url: 'https://www.bls.gov/ooh/installation-maintenance-and-repair/electrical-and-electronics-installers-and-repairers.htm', checked: '2026-12-05' },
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

export default function FieldServiceTechnicianPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
