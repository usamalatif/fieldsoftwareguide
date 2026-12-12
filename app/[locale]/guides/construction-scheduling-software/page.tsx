import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/construction-scheduling-software: targets "construction scheduling software" and
 * "scheduling software for construction" (DataForSEO US 1,600/mo each, KD 21; keyword research round 2,
 * 2026-12-05). GSC also shows "construction field service scheduling" (65 impressions, Dec 10 export).
 *
 * Scope: project schedules (Gantt, dependencies, critical path, baselines, lookaheads) for builders and
 * contractors. Crew dispatch for service calls stays on /guides/field-service-scheduling-software, and
 * estimating on /guides/construction-estimating-software. Sources: each vendor's own pages, read
 * 2026-12-12 (one fetch each). Not included: Microsoft Project and Planner (both Microsoft pages timed
 * out), Primavera P6 (vendor site not read). Contractor Foreman's monthly-billing prices were not in the
 * verified page text, so only its annual-billing prices are used. JobTread's scheduling features come
 * from its January 28, 2022 product update and are dated as such; its critical path item was a roadmap
 * item there and is not claimed. Team-size figures are arithmetic on published prices. Nothing tested
 * hands-on.
 */

const PATH = '/guides/construction-scheduling-software'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = {
  path: PATH,
  title: 'Construction Scheduling Software (2026): 5 Tools and Prices',
  description:
    'Construction scheduling software compared: Buildertrend, Procore, Fieldwire, JobTread and Contractor Foreman, with Gantt, critical path and published prices.',
  crumbs: [
    { name: 'Home', href: '/' },
    { name: 'Guides', href: '/guides' },
    { name: 'Construction scheduling software', href: PATH },
  ],
  h1Lead: 'Construction scheduling software',
  h1Tail: '5 tools compared for Gantt schedules, critical path and lookaheads',
  heroLine:
    'Gantt charts, dependencies, critical path, baselines, lookaheads, subcontractor sharing and published prices, from each vendor’s own site, checked December 12, 2026.',
  answer:
    'Construction scheduling software builds the project schedule: tasks on a Gantt chart linked by dependencies, so when one task slips the tasks after it move too, and a critical path that shows which tasks set the finish date. Of the five tools we checked, Buildertrend and Procore name Gantt views, dependencies and critical path on their scheduling pages. Buildertrend adds baselines and an offline mobile mode, and Procore adds lookahead schedules and imports from Microsoft Project and Primavera P6. Both quote prices and include unlimited users. Fieldwire publishes prices from $39 per user a month billed annually and has a free plan for up to 5 users, JobTread costs $199 a month plus $20 for each extra internal user, and Contractor Foreman starts at $49 a month for one user, billed annually.',
  tableHeading: 'Construction scheduling software compared',
  tableNote:
    'From each vendor’s own pages, checked December 12, 2026. Features are what each vendor’s page names, not a hands-on test. Prices in USD as shown.',
  columns: [
    { key: 'tool', label: 'Tool' },
    { key: 'for', label: 'Built for' },
    { key: 'scheduling', label: 'Scheduling features named' },
    { key: 'price', label: 'Published price' },
    { key: 'trial', label: 'Trial or free plan' },
  ],
  rows: [
    { tool: 'Buildertrend', for: 'Home builders, remodelers, commercial and specialty contractors', scheduling: 'Gantt, agenda and calendar views; predecessors and dependencies; critical path; baseline; weather and delay overlays; sharing with subs and clients; offline mobile mode', price: 'Quote; unlimited users and projects', trial: 'Not mentioned on its pricing page' },
    { tool: 'Procore', for: 'Owners, general contractors and specialty contractors', scheduling: 'Gantt, list and calendar views; live dependencies; critical path; lookahead schedules; import and sync from Microsoft Project and Primavera P6', price: 'Quote; annual fee by product and construction volume; unlimited users', trial: 'Not mentioned on its pricing page' },
    { tool: 'Fieldwire', for: 'General and specialty contractors, owners, architects', scheduling: 'Gantt, Kanban and calendar views; critical path view; task import from a spreadsheet; work dispatched to each trade', price: 'Basic $0 (5 users, 3 projects); Pro $39, Business $64, Business Plus $89 per user a month, billed annually', trial: 'Free Basic plan' },
    { tool: 'JobTread', for: 'Home builders, remodelers, specialty and commercial contractors', scheduling: 'Gantt with progress bars; dependencies and predecessors; company-wide Gantt; list and calendar views; schedule on customer and vendor portals', price: '$199 a month plus $20 per extra internal user, billed monthly; 20% less billed annually', trial: 'No free trial; 30-day money-back guarantee on monthly plans' },
    { tool: 'Contractor Foreman', for: 'General, sub, trade and service contractors', scheduling: 'Gantt chart scheduler; crew schedule; calendars with Google and Outlook sync; client portal; Microsoft Project integration listed', price: 'Basic $49 a month (1 user) to Unlimited $332 (unlimited users), billed annually', trial: '30-day free trial; 100-day money-back guarantee' },
  ],
  sections: [
    {
      id: 'what-it-does',
      heading: 'What construction scheduling software does',
      paragraphs: [
        'A construction schedule is a list of tasks with durations, laid out on a Gantt chart and linked by dependencies: framing cannot start until the foundation is done, and drywall waits for rough-in inspections. Good scheduling software moves every linked task when one date changes, so you are not redrawing the schedule by hand after each delay.',
        'Four terms come up on every vendor page. The critical path is the chain of tasks with no slack, so any delay on it moves the finish date. A baseline is a saved copy of the original schedule that you compare against as the job runs. A lookahead is a short window, usually a few weeks, that the field team breaks into day-to-day work without changing the master schedule. And schedule sharing sends dates to subcontractors and clients so they see changes without a phone call.',
      ],
    },
    {
      id: 'project-vs-dispatch',
      heading: 'Project schedules or crew dispatch: which do you need?',
      paragraphs: [
        'Construction scheduling software is built for jobs that run for weeks or months, with phases, trades that depend on each other and a finish date to protect. Field service software schedules the opposite kind of work: many short jobs a day, assigned to technicians on a dispatch board and routed between addresses.',
        'Many contractors do both. A remodeler runs multi-week projects but also sends a crew to fix a warranty item. An electrical or HVAC contractor may do new construction on a project schedule and service calls from a dispatch board. If most of your revenue comes from projects, start with the tools on this page. If most of it is service calls, maintenance visits or same-day jobs, a field service tool with a dispatch board fits better, and a few project jobs a year can live on its calendar.',
      ],
      more: { text: 'For service calls and technician dispatch, see our guide to', href: '/guides/field-service-scheduling-software', label: 'field service scheduling software' },
    },
    {
      id: 'platforms',
      heading: 'Full construction platforms: Buildertrend and Procore',
      paragraphs: [
        'Buildertrend’s scheduling page names Gantt, agenda and calendar views, predecessors and dependencies that adjust connected tasks automatically when one shifts, critical path scheduling and a baseline that captures the original timeline to measure performance against. Assignees are notified by text, email or push notification, schedules are shared with subcontractors and clients through portals, weather delays and holidays can be overlaid, and the mobile app works offline. Pricing is quoted, with unlimited users and projects, and its pricing page says it is built for builders who oversee five or more projects a year or complex multi-phase builds.',
        'Procore’s schedule tool offers Gantt, list and calendar views, live dependencies for coordinating trades, and a lookahead view where you monitor the critical path and manage task links. Lookaheads let field staff and trades break upcoming work into short-term tasks, and you can import and sync schedules from Microsoft Project and Primavera P6 or build them in Procore. Procore names owners, general contractors and specialty contractors as its customers. It charges an upfront annual fee by product based on your annual construction volume, with unlimited users, and gives no prices on its pricing page.',
      ],
    },
    {
      id: 'published-prices',
      heading: 'Tools with published prices: Fieldwire, JobTread and Contractor Foreman',
      paragraphs: [
        'Fieldwire is jobsite management software with scheduling in Gantt, Kanban and calendar views, and its scheduling page says it helps contractors visualize the critical path and dispatch work to each specialty contractor and foreman. Its pricing page does not say which plan includes which scheduling view. The free Basic plan covers 5 users, 3 projects and 100 sheets, and the paid plans are Pro at $39, Business at $64 and Business Plus at $89 per user a month, billed annually.',
        'JobTread charges $199 a month including one internal user, plus $20 a month for each internal user from 2 to 10, with lower rates for larger teams; annual billing saves 20%. Subcontractors, vendors and customers use its portals free, and field crew who only view their schedule, upload photos or log daily notes can also be free users. Its January 2022 product update describes Gantt charts with progress bars, dependencies and predecessors, a company-wide Gantt view and schedules shown on the customer and vendor portals. It offers no free trial but has a 30-day money-back guarantee on monthly plans.',
        'Contractor Foreman lists a Gantt chart scheduler, crew scheduling, calendars that sync with Google and Outlook, a client portal and a Microsoft Project integration. Its plans are billed annually: Basic $49 a month for 1 user, Standard $105 for up to 3 users, Plus $166 for up to 8, Pro $221 for up to 15 and Unlimited $332 for unlimited users, after a 30-day free trial.',
      ],
    },
    {
      id: 'team-cost',
      heading: 'What a 10-person office team pays',
      paragraphs: [
        'Arithmetic on the published prices above, for ten people who build and edit schedules: Fieldwire Pro is 10 × $39 = $390 a month, billed annually. JobTread is $199 plus 9 × $20 = $379 a month on monthly billing, and field crew who only view the schedule can be added free. Contractor Foreman needs the Pro plan for up to 15 users at $221 a month, billed annually. Buildertrend and Procore quote a price that does not depend on the number of users. A team of five or fewer that runs no more than three projects at once fits Fieldwire’s free Basic plan.',
      ],
    },
    {
      id: 'checklist',
      heading: 'What to check before you buy',
      bullets: [
        'Dependencies that move linked tasks automatically when a date changes.',
        'A critical path view, so you can see which delays move the finish date.',
        'A baseline to compare the original schedule with what happened.',
        'Lookahead schedules if your superintendents plan work week by week.',
        'Sharing with subcontractors and clients, and how they are notified of changes.',
        'A mobile app that works offline on jobsites without signal.',
        'Import from Microsoft Project or Primavera P6 if owners send schedules in those formats.',
        'Who needs a paid seat: office users only, or every subcontractor and crew member.',
      ],
    },
  ],
  nextSteps: [
    { href: '/guides/field-service-scheduling-software', label: 'field service scheduling software', text: 'If most of your work is service calls rather than projects, see' },
    { href: '/guides/construction-estimating-software', label: 'construction estimating software', text: 'To bid the work before you schedule it, see' },
    { href: '/guides/subcontractor-management-software', label: 'subcontractor management software', text: 'To manage the trades on your schedule, see' },
    { href: '/by-industry/general-contractor', label: 'general contractor software', text: 'For an overview of software for general contractors, see' },
  ],
  faqs: [
    { question: 'What is the best construction scheduling software?', answer: 'It depends on the size of your projects and how you buy. Buildertrend and Procore name the most scheduling features on their pages, including dependencies and critical path, plus baselines on Buildertrend and lookaheads on Procore, and both quote prices with unlimited users. Fieldwire, JobTread and Contractor Foreman publish prices, and Fieldwire has a free plan for up to 5 users and 3 projects.' },
    { question: 'How much does construction scheduling software cost?', answer: 'Published prices we found: Fieldwire from $39 per user a month billed annually, with a free Basic plan; JobTread $199 a month plus $20 per extra internal user on monthly billing; and Contractor Foreman from $49 a month for one user to $332 for unlimited users, billed annually. Buildertrend and Procore quote prices.' },
    { question: 'Is there free construction scheduling software?', answer: 'Fieldwire’s Basic plan is free for up to 5 users, 3 projects and 100 sheets. Contractor Foreman has a 30-day free trial. JobTread does not offer a free trial but has a 30-day money-back guarantee on monthly plans.' },
    { question: 'What is the critical path in construction scheduling?', answer: 'It is the chain of dependent tasks with no slack between the start and the finish of a project. A delay on any task on the critical path moves the completion date, so scheduling software highlights it to show where a slip matters most.' },
    { question: 'What is a lookahead schedule?', answer: 'A short-term schedule, usually a few weeks ahead, that the field team builds from the master schedule. Procore describes its lookaheads as a way for field staff and trades to break upcoming work into actionable, short-term tasks.' },
    { question: 'Can I import a Microsoft Project or Primavera P6 schedule?', answer: 'Procore’s scheduling page says you can import and sync plans from Microsoft Project and Primavera P6. Contractor Foreman lists a Microsoft Project integration. The other tools did not mention these imports on the pages we read, so ask before you buy if owners send you schedules in those formats.' },
  ],
  bottomLineTitle: 'Bottom line on construction scheduling software',
  bottomLine:
    'Choose project scheduling software if your jobs run for weeks with dependent trades, and field service software if most of your work is service calls. For full scheduling features on a quote, compare Buildertrend and Procore. For published prices, compare Fieldwire, JobTread and Contractor Foreman for your team size, and check dependencies, critical path, sharing with subcontractors and offline mobile use before you sign.',
  footerLinks: [
    { href: '/guides/field-service-scheduling-software', label: 'Field service scheduling' },
    { href: '/guides/construction-estimating-software', label: 'Construction estimating' },
    { href: '/guides', label: 'All guides' },
  ],
  sources: [
    { name: 'Buildertrend construction scheduling software', url: 'https://buildertrend.com/project-management/schedule/', checked: '2026-12-12' },
    { name: 'Buildertrend pricing', url: 'https://buildertrend.com/pricing/', checked: '2026-12-12' },
    { name: 'Procore construction scheduling software', url: 'https://www.procore.com/project-management/schedule', checked: '2026-12-12' },
    { name: 'Procore pricing', url: 'https://www.procore.com/pricing', checked: '2026-12-12' },
    { name: 'Fieldwire construction scheduling software', url: 'https://www.fieldwire.com/lp/construction-scheduling-software/', checked: '2026-12-12' },
    { name: 'Fieldwire pricing', url: 'https://www.fieldwire.com/pricing/', checked: '2026-12-12' },
    { name: 'JobTread pricing', url: 'https://www.jobtread.com/pricing', checked: '2026-12-12' },
    { name: 'JobTread: Tasks and Scheduling (product update, January 28, 2022)', url: 'https://www.jobtread.com/blog/tasks-and-scheduling', checked: '2026-12-12' },
    { name: 'Contractor Foreman features', url: 'https://contractorforeman.com/features/', checked: '2026-12-12' },
    { name: 'Contractor Foreman pricing', url: 'https://contractorforeman.com/pricing/', checked: '2026-12-12' },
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

export default function ConstructionSchedulingSoftwarePage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
