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
 * 2026-12-12 (second change): widened to cover "landscaping business" (round-2 research: 5,400/mo,
 * KD 19) instead of a separate page that would compete with this one. New section on what changes for
 * landscape installation work, two FAQs, and the CSLB C-27 Landscaping Contractor classification page
 * (read 2026-12-12) as the licensing example. A Texas irrigation licensing source could not be read,
 * so no irrigation licensing claim is made.
 * 2026-12-12: AdSense review. The SBA and IRS paragraphs repeated across the trade start guides moved to /guides/how-to-start-a-field-service-business; this page keeps its lawn care steps and links there. No new facts.
 */

const PATH = '/guides/how-to-start-a-lawn-care-business'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = {
  path: PATH,
  title: 'How to Start a Lawn Care or Landscaping Business (2026): 9 Steps',
  description:
    'How to start a lawn care or landscaping business: services, plan, registration, EIN, licenses, insurance, pricing, and what changes for landscape installs.',
  crumbs: [
    { name: 'Home', href: '/' },
    { name: 'Guides', href: '/guides' },
    { name: 'How to start a lawn care or landscaping business', href: PATH },
  ],
  h1Lead: 'How to start a lawn care or landscaping business',
  h1Tail: '9 steps, from first customer to the software that runs the jobs',
  heroLine:
    'Registration, tax ID, licenses, pesticide rules and insurance, from the SBA, IRS and EPA, plus what changes when you install landscapes instead of only maintaining them.',
  answer:
    'To start a lawn care business, choose your services and area, write a short business plan, pick a business structure and name, and register if your state requires it. Get a free EIN from the IRS if you will hire or form a partnership or corporation, check state, county and city licenses, and check your state pesticide rules before offering fertilizer or weed control. Then get insurance, buy the equipment your services need, set prices from your real costs, and use field service software for quotes, scheduling, routes and invoices. A landscaping business that installs beds, sod, hardscape or grading follows the same steps but prices work as projects with estimates and deposits, and installation work can need a contractor license: California, for example, has a C-27 Landscaping Contractor classification. Rules vary by state, so confirm each step locally.',
  tableHeading: 'Lawn care and landscaping startup checklist',
  tableNote:
    'From SBA, IRS and EPA pages, checked December 5, 2026, and the California CSLB, checked December 12, 2026. General information, not legal or tax advice; rules vary by state, county and city.',
  columns: [
    { key: 'step', label: 'Step' },
    { key: 'what', label: 'What to do' },
    { key: 'where', label: 'Where to check' },
  ],
  rows: [
    { step: '1. Services and area', what: 'Choose maintenance (mowing, edging, cleanups, fertilizing), installation work, or both, and the neighborhoods you will cover', where: 'Your own costs and travel time' },
    { step: '2. Business plan', what: 'Write a traditional plan or a one-page lean plan', where: 'SBA business plan guide' },
    { step: '3. Structure, name and registration', what: 'Decide sole proprietor or LLC, pick a name, register a DBA or entity if needed', where: 'SBA; your Secretary of State' },
    { step: '4. EIN', what: 'Apply online with the IRS; it is free', where: 'IRS EIN page' },
    { step: '5. Licenses and permits', what: 'Check state, county and city licenses; check pesticide applicator rules before you spray', where: 'SBA; Secretary of State; state pesticide agency (EPA); state contractor board for installation work' },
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
      id: 'landscaping',
      heading: 'Starting a landscaping business instead: what changes',
      paragraphs: [
        'Lawn care sells the same visit every week. Landscaping sells projects: new planting beds, sod, grading and drainage, walkways, patios and retaining walls, often with maintenance added once the job is done. The nine steps on this page still apply, but several of them work differently when you install.',
        'Pricing changes first. Each install is a separate estimate built from materials, labor hours, equipment and any subcontracted work, and customers usually approve it before you buy materials. Ask for a deposit on larger jobs so you are not carrying the material cost, and bill in stages on projects that run for more than a few days.',
        'Licensing can change too, because installation work can need a contractor license, not only pesticide certification. In California, for example, the Contractors State License Board has a C-27 Landscaping Contractor classification for contractors who construct, maintain, repair or install landscape systems and facilities, including preparing and grading the land. Before you bid installation or grading work, ask your state contractor licensing board whether you need a license, and ask whether irrigation work is covered separately.',
        'The plan and the equipment get bigger. A landscaping business usually needs a larger trailer or truck, compact equipment you buy or rent per job, and the cash to buy materials ahead of each project, so a fuller business plan with startup costs and a cash flow forecast is worth writing. Your software also needs to handle estimates with line items, deposits, progress invoices and job costing, not only recurring visits. The guides linked at the end of this page cover each of these in detail.',
      ],
    },
    {
      id: 'plan',
      heading: 'Step 2: Write a business plan',
      paragraphs: [
        'For a one-truck lawn business, a one-page lean plan is usually enough to start: your services, the neighborhoods you will cover, what you charge per visit and what equipment and fuel cost. Write a fuller plan if you will ask a lender to finance a mower, truck or trailer, and plan for the months when mowing slows down.',
      ],
    },
    {
      id: 'register',
      heading: 'Step 3: Pick a structure and name, and register',
      paragraphs: [
        'Decide whether to work under your own name, register a DBA for a business name, or form an LLC. Which structure suits you depends on liability and taxes, so ask an accountant or attorney before you buy equipment in the business name.',
      ],
      more: { text: 'The SBA and IRS details behind these steps are the same for every trade, so they are in our', href: '/guides/how-to-start-a-field-service-business', label: 'guide to starting a field service business' },
    },
    {
      id: 'ein',
      heading: 'Step 4: Get an EIN',
      paragraphs: [
        'Get a free EIN from the IRS if you will hire a crew or operate as a partnership or corporation. If you form an LLC, register it with your state first, then apply.',
      ],
    },
    {
      id: 'licenses',
      heading: 'Step 5: Licenses, permits and pesticide rules',
      paragraphs: [
        'Check state, county and city business licenses for the areas you mow, and note renewal dates.',
        'Pesticides need extra care. EPA says anyone who applies or supervises the use of restricted use pesticides must be certified, and that state pesticide agencies issue those certifications. EPA also says many states require applicator certification to use any pesticide commercially, restricted or not. Before you offer weed control or insect treatments to customers, ask your state pesticide agency what you need.',
      ],
    },
    {
      id: 'insurance',
      heading: 'Step 6: Insurance',
      paragraphs: [
        'Get liability quotes before your first job, since you work on other people’s property every day. Ask the agent about your truck and trailer too, and about the coverage employers must carry once you hire a crew.',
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
    { href: '/guides/landscaping-business-plan', label: 'landscaping business plan', text: 'For a fuller plan with startup costs and funding, see our' },
    { href: '/guides/landscaping-business-equipment', label: 'landscaping business equipment', text: 'To list what to buy, rent or finance first, see' },
    { href: '/guides/landscaping-estimating-software', label: 'landscaping estimating software', text: 'To price installation projects with line items, see' },
    { href: '/guides/landscape-design-software', label: 'landscape design software', text: 'To show customers a design before they approve, see' },
  ],
  faqs: [
    { question: 'Do I need a license to start a lawn care business?', answer: 'It depends on your state, county and city. The SBA suggests checking your Secretary of State’s website and local rules. If you apply fertilizer with weed control or other pesticides for customers, EPA says many states require applicator certification for any commercial pesticide use, so check with your state pesticide agency.' },
    { question: 'Do I need an LLC to start a lawn care business?', answer: 'Not necessarily. The SBA says that if you do business as yourself under your legal name, you will not need to register anywhere. An LLC is a choice about liability and taxes, so ask an accountant or attorney before you decide.' },
    { question: 'How much does it cost to start a lawn care business?', answer: 'It depends on the equipment you buy, insurance quotes in your area and any license fees, so we do not give a single figure. List the mower, trimmer, blower, trailer, insurance, registration and software you need, and price each locally.' },
    { question: 'What insurance does a lawn care business need?', answer: 'The SBA lists general liability insurance for claims such as bodily injury and property damage. It says businesses with employees must carry workers’ compensation, unemployment and disability insurance, and that some states require more. A licensed agent can quote what fits your business.' },
    { question: 'How do I start a landscaping business?', answer: 'Follow the same steps as a lawn care business: choose services and an area, write a plan, register, get an EIN if you need one, check licenses, get insurance, buy equipment and set prices. The differences are that installation work is priced as projects with estimates and deposits, needs more equipment and cash for materials, and can need a state contractor license.' },
    { question: 'Do I need a contractor license for landscaping?', answer: 'It depends on your state and the work you do. Installation work can need a contractor license: California, for example, has a C-27 Landscaping Contractor classification covering contractors who construct, maintain, repair or install landscape systems. Ask your state contractor licensing board before you bid installation or grading jobs.' },
    { question: 'What software do lawn care businesses use?', answer: 'Most use field service software for quotes, recurring scheduling, route planning, invoicing and payments. Many tools have free plans or free trials. Our landscaping guide compares the options for lawn and landscape businesses.' },
  ],
  bottomLineTitle: 'Bottom line on starting a lawn care or landscaping business',
  bottomLine:
    'Keep the start small: a few services, a tight area, a one-page plan, the right registration, a free EIN if you need one, local licenses, pesticide certification before you spray, and insurance. Price from your real costs, and use software from day one so recurring visits, routes and invoices do not live on paper. If you install landscapes, add project estimates, deposits and a check with your state contractor board.',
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
    { name: 'California CSLB: C-27 Landscaping Contractor classification', url: 'https://www.cslb.ca.gov/about_us/library/licensing_classifications/Licensing_Classifications_Detail.aspx?Class=C27', checked: '2026-12-12' },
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
