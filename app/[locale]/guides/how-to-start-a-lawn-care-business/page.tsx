import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/how-to-start-a-lawn-care-business: targets "how to start a lawn care business" and its
 * variants (DataForSEO US 1,600/mo each, KD 0; "starting a lawn care business" 590/mo); keyword
 * research 2026-12-05.
 *
 * Scope: the steps to start, with the software step linking into the site. Software buying for
 * landscapers stays on /by-industry/landscaping. Sources: SBA business guide pages, the IRS EIN page
 * and EPA's pesticide applicator certification page, read 2026-12-05. No startup cost or job price
 * figures are given (no official source). General information, not legal or tax advice.
 */

const PATH = '/guides/how-to-start-a-lawn-care-business'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = {
  path: PATH,
  title: 'How to Start a Lawn Care Business (2026): 9 Steps and Software',
  description:
    'How to start a lawn care business step by step: services, business plan, registration, EIN, licenses, insurance, pricing and software to run the jobs.',
  crumbs: [
    { name: 'Home', href: '/' },
    { name: 'Guides', href: '/guides' },
    { name: 'How to start a lawn care business', href: PATH },
  ],
  h1Lead: 'How to start a lawn care business',
  h1Tail: '9 steps, from first customer to the software that runs the jobs',
  heroLine:
    'Registration, tax ID, licenses, pesticide rules and insurance, from the SBA, IRS and EPA, checked December 5, 2026, plus how to set up quoting, scheduling and billing.',
  answer:
    'To start a lawn care business, choose your services and area, write a short business plan, pick a business structure and name, and register if your state requires it. Get a free EIN from the IRS if you will hire or form a partnership or corporation, check state, county and city licenses, and check your state pesticide rules before offering fertilizer or weed control. Then get insurance, buy the equipment your services need, set prices from your real costs, and use field service software for quotes, scheduling, routes and invoices. Rules vary by state, so confirm each step locally.',
  tableHeading: 'Lawn care startup checklist',
  tableNote:
    'From SBA, IRS and EPA pages, checked December 5, 2026. General information, not legal or tax advice; rules vary by state, county and city.',
  columns: [
    { key: 'step', label: 'Step' },
    { key: 'what', label: 'What to do' },
    { key: 'where', label: 'Where to check' },
  ],
  rows: [
    { step: '1. Services and area', what: 'Choose services (mowing, edging, cleanups, fertilizing) and the neighborhoods you will cover', where: 'Your own costs and travel time' },
    { step: '2. Business plan', what: 'Write a traditional plan or a one-page lean plan', where: 'SBA business plan guide' },
    { step: '3. Structure, name and registration', what: 'Decide sole proprietor or LLC, pick a name, register a DBA or entity if needed', where: 'SBA; your Secretary of State' },
    { step: '4. EIN', what: 'Apply online with the IRS; it is free', where: 'IRS EIN page' },
    { step: '5. Licenses and permits', what: 'Check state, county and city licenses; check pesticide applicator rules before you spray', where: 'SBA; Secretary of State; state pesticide agency (EPA)' },
    { step: '6. Insurance', what: 'Get quotes for liability coverage; employers have required coverage', where: 'SBA insurance guide; a licensed agent' },
    { step: '7. Equipment', what: 'Buy what your chosen services need, and a way to haul it', where: 'Your service list' },
    { step: '8. Pricing', what: 'Price each visit from your cost per hour and drive time', where: 'Your own numbers' },
    { step: '9. Customers and software', what: 'Quote, schedule, route and invoice recurring visits in one app', where: 'Our landscaping software guide' },
  ],
  sections: [
    {
      id: 'services',
      heading: 'Step 1: Choose your services and area',
      paragraphs: [
        'Start with what you can do well with the equipment you have: weekly mowing, edging and trimming, spring and fall cleanups, leaf removal, or hedge work. Fertilizing and weed control can add regular revenue, but they bring pesticide rules (step 5). Keep your first service area tight, because drive time between lawns is time you cannot bill.',
      ],
    },
    {
      id: 'plan',
      heading: 'Step 2: Write a business plan',
      paragraphs: [
        'The SBA describes two formats. A traditional plan uses a standard structure and goes into detail in each section; a lean startup plan is typically one page and can take as little as an hour. For a one-truck lawn business, a lean plan that covers your services, customers, costs and revenue is usually enough to start, and a traditional plan helps if you will ask a lender for money.',
      ],
    },
    {
      id: 'register',
      heading: 'Step 3: Pick a structure and name, and register',
      paragraphs: [
        'The SBA says that if you do business as yourself under your legal name, you will not need to register anywhere, and that most states require you to register a DBA (“doing business as”) name if you use one, with the state, county or city. LLCs and corporations register with the state where they do business. Which structure suits you depends on liability and taxes, so ask an accountant or attorney.',
      ],
    },
    {
      id: 'ein',
      heading: 'Step 4: Get an EIN',
      paragraphs: [
        'The IRS says you never have to pay a fee for an Employer Identification Number and that you can get one online directly from the IRS in minutes. It says you generally need an EIN to hire employees, operate a partnership or corporation, or pay certain taxes, and that an LLC or corporation should be formed through the Secretary of State before applying.',
      ],
    },
    {
      id: 'licenses',
      heading: 'Step 5: Licenses, permits and pesticide rules',
      paragraphs: [
        'The SBA says states regulate a broader range of activities than the federal government and suggests checking your Secretary of State’s website, plus county and city rules, for the licenses and permits you need. Some licenses must be renewed, so note expiration dates.',
        'Pesticides need extra care. EPA says anyone who applies or supervises the use of restricted use pesticides must be certified, and that state pesticide agencies issue those certifications. EPA also says many states require applicator certification to use any pesticide commercially, restricted or not. Before you offer weed control or insect treatments to customers, ask your state pesticide agency what you need.',
      ],
    },
    {
      id: 'insurance',
      heading: 'Step 6: Insurance',
      paragraphs: [
        'The SBA lists general liability insurance for claims such as bodily injury and property damage, which matters when you work on other people’s property. It says the federal government requires every business with employees to carry workers’ compensation, unemployment and disability insurance, and that some states require more. Get quotes from a licensed agent and ask about your truck and trailer too.',
      ],
    },
    {
      id: 'equipment-pricing',
      heading: 'Steps 7 and 8: Equipment and pricing',
      paragraphs: [
        'Buy for the services you chose, not for every service you might add: a mower sized for the lawns you will cut, a trimmer, a blower and a way to haul them. Then price each visit from your real costs. Add up equipment payments, fuel, insurance, maintenance and what you need to pay yourself, divide by the hours you can bill, and include drive time. Raise prices on lawns that take longer than you planned rather than absorbing the time.',
      ],
    },
    {
      id: 'software',
      heading: 'Step 9: Find customers and set up software',
      paragraphs: [
        'Lawn care runs on repeat visits, so the software that helps most handles quotes, recurring schedules, routes and automatic invoices. A solo operator can start with a free plan or a free trial and move up as the customer list grows. Our landscaping guide compares tools for lawn and landscape businesses, and our guides below cover route planning, recurring billing and online booking in detail.',
      ],
      bullets: [
        'Quotes customers can approve online, so you can book from a phone call or website form.',
        'Recurring visits that repeat weekly or every other week without re-entering them.',
        'Route planning to cut drive time between lawns.',
        'Invoicing and card payments after each visit or on a monthly schedule.',
      ],
    },
  ],
  nextSteps: [
    { href: '/by-industry/landscaping', label: 'lawn care and landscaping software', text: 'To compare software for your lawn business, see' },
    { href: '/free', label: 'free field service software', text: 'If you are starting on a tight budget, see' },
    { href: '/guides/recurring-billing-software-for-service-businesses', label: 'recurring billing software', text: 'To bill weekly or monthly customers automatically, see' },
  ],
  faqs: [
    { question: 'Do I need a license to start a lawn care business?', answer: 'It depends on your state, county and city. The SBA suggests checking your Secretary of State’s website and local rules. If you apply fertilizer with weed control or other pesticides for customers, EPA says many states require applicator certification for any commercial pesticide use, so check with your state pesticide agency.' },
    { question: 'Do I need an LLC to start a lawn care business?', answer: 'Not necessarily. The SBA says that if you do business as yourself under your legal name, you will not need to register anywhere. An LLC is a choice about liability and taxes, so ask an accountant or attorney before you decide.' },
    { question: 'How much does it cost to start a lawn care business?', answer: 'It depends on the equipment you buy, insurance quotes in your area and any license fees, so we do not give a single figure. List the mower, trimmer, blower, trailer, insurance, registration and software you need, and price each locally.' },
    { question: 'What insurance does a lawn care business need?', answer: 'The SBA lists general liability insurance for claims such as bodily injury and property damage. It says businesses with employees must carry workers’ compensation, unemployment and disability insurance, and that some states require more. A licensed agent can quote what fits your business.' },
    { question: 'What software do lawn care businesses use?', answer: 'Most use field service software for quotes, recurring scheduling, route planning, invoicing and payments. Many tools have free plans or free trials. Our landscaping guide compares the options for lawn and landscape businesses.' },
  ],
  bottomLineTitle: 'Bottom line on starting a lawn care business',
  bottomLine:
    'Keep the start small: a few services, a tight area, a one-page plan, the right registration, a free EIN if you need one, local licenses, pesticide certification before you spray, and insurance. Price from your real costs, and use software from day one so recurring visits, routes and invoices do not live on paper.',
  footerLinks: [
    { href: '/by-industry/landscaping', label: 'Landscaping software' },
    { href: '/guides/route-optimization-software', label: 'Route optimization' },
    { href: '/guides', label: 'All guides' },
  ],
  sources: [
    { name: 'SBA: Write your business plan', url: 'https://www.sba.gov/business-guide/plan-your-business/write-your-business-plan', checked: '2026-12-05' },
    { name: 'SBA: Register your business', url: 'https://www.sba.gov/business-guide/launch-your-business/register-your-business', checked: '2026-12-05' },
    { name: 'SBA: Apply for licenses and permits', url: 'https://www.sba.gov/business-guide/launch-your-business/apply-licenses-permits', checked: '2026-12-05' },
    { name: 'SBA: Get business insurance', url: 'https://www.sba.gov/business-guide/launch-your-business/get-business-insurance', checked: '2026-12-05' },
    { name: 'IRS: Get an Employer Identification Number', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number', checked: '2026-12-05' },
    { name: 'EPA: Certification standards for pesticide applicators', url: 'https://www.epa.gov/pesticide-worker-safety/certification-standards-pesticide-applicators', checked: '2026-12-05' },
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

export default function HowToStartLawnCareBusinessPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
