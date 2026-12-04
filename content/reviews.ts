/**
 * Vendor reviews for /reviews/<slug>.
 *
 * Keyword targets (DataForSEO, US, keyword_suggestions, 2026-12-05): jobber review 880/mo (KD 17),
 * jobber app review 110; housecall pro review 720 (KD 5); servicetitan review 320 (KD 5).
 *
 * Every fact here is already published on this site's vendor pricing pages and guides, which
 * checked it on the vendor's own pricing page, help center, terms or annual report on the date in
 * `sources`. Nothing was tested hands-on, and there are no star ratings (see /how-we-review).
 * Do not add a fact here without a source line and date.
 */

export type ReviewSource = { name: string; url: string; checked: string }

export type VendorReview = {
  slug: 'jobber' | 'housecall-pro' | 'servicetitan'
  name: string
  title: string
  description: string
  h1Tail: string
  heroLine: string
  answerLabel: string
  verdict: string
  method: string
  glance: { label: string; value: string }[]
  plansHeading: string
  plansNote: string
  plans: { name: string; price: string; includes: string }[]
  sections: { id: string; heading: string; paragraphs: string[] }[]
  pros: string[]
  cons: string[]
  fits: string[]
  elsewhere: { text: string; href: string; label: string }[]
  faqs: { question: string; answer: string }[]
  bottomLine: string
  sources: ReviewSource[]
}

const jobber: VendorReview = {
  slug: 'jobber',
  name: 'Jobber',
  title: 'Jobber Review (2026): Features, Pricing, Pros and Cons',
  description:
    'Jobber review from its own pricing page and help center: what each plan includes, prices from $29 a month, payment fees, QuickBooks, pros, cons and fit.',
  h1Tail: 'features, pricing, pros and cons',
  heroLine:
    'What each Jobber plan includes, what it costs, where the limits are and who it fits, from Jobber’s own pricing page and help center checked November 2026.',
  answerLabel: 'December 2026',
  verdict:
    'Jobber suits small home service businesses, from one person to a team of 15, that want published prices and a free trial before they commit. Core starts at $29 a month for one user billed annually, and the 14-day trial of Grow needs no credit card. The trade-offs sit in the plan tiers: QuickBooks Online and Xero sync, routing and GPS start on Connect ($99), job costing and two-way texting on Grow ($149), and QuickBooks Desktop is not listed. Teams of 16 or more contact sales, and annual prepaid plans are paid upfront and non-refundable.',
  method:
    'This review is based on Jobber’s pricing page, plan feature table, FAQ and help center articles, checked November 3, 2026, with plan prices rechecked November 21, 2026. We did not test Jobber hands-on.',
  glance: [
    { label: 'Best for', value: 'Small home service teams of 1 to 15 users that want published prices' },
    { label: 'Starting price', value: '$29 a month for Core (1 user) billed annually; $49 with no commitment' },
    { label: 'How it is priced', value: 'Plans sold for 1 user and in 5, 10 and 15 user bands; extra seats $29 a month; 16 or more users contact sales' },
    { label: 'Free plan or trial', value: 'No free plan; 14-day free trial of Grow with no credit card' },
    { label: 'Billing terms', value: 'Annual prepaid (non-refundable), 1-year commitment billed monthly, or no commitment' },
    { label: 'Accounting', value: 'QuickBooks Online and Xero sync from Connect; QuickBooks Desktop not listed' },
    { label: 'Card and bank fees', value: '2.9% + 30¢ online, 2.7% + 30¢ Tap to Pay, 1% bank (ACH, US only), +1% instant payout' },
  ],
  plansHeading: 'What each Jobber plan includes',
  plansNote: 'Standard monthly prices billed annually, from Jobber’s pricing page.',
  plans: [
    {
      name: 'Core',
      price: '$29 a month, 1 user',
      includes:
        'Client manager, client hub, online booking and request forms, scheduling, quotes, invoices, online payments, progress invoicing, a website, built-in reports and the app marketplace. One extra seat at most.',
    },
    {
      name: 'Connect',
      price: '$99 a month, 1 user ($149 for 5)',
      includes:
        'Adds automated client reminders, routing, GPS tracking, checklists, time and expense tracking, automatic payments, automated quote and invoice follow-ups, custom fields, QuickBooks Online and Xero sync, and Zapier and Gusto integrations.',
    },
    {
      name: 'Grow',
      price: '$149 a month, 1 user ($229 for 5)',
      includes:
        'Adds two-way text messaging, job costing, a custom automation builder, quotes with images and optional line items, automatic location-based time tracking and Find a Time scheduling suggestions.',
    },
    {
      name: 'Plus',
      price: '$399 a month, 5 users',
      includes:
        'Adds crew scheduling, job profit alerts, a photo and video library, receipt capture and supplier invoice scanning, a custom report builder, revenue goals, Premium Support and API access, and includes Marketing Suite, Sales Pipeline and AI Receptionist.',
    },
  ],
  sections: [
    {
      id: 'add-ons',
      heading: 'Add-ons and extra costs',
      paragraphs: [
        'Below Plus, three features are paid add-ons: Marketing Suite at $99 a month, AI Receptionist at $29 a month and Sales Pipeline at $49 a month. Jobber’s two help articles disagree on the Receptionist allowance (30 conversations per billing cycle in one, 100 a month in the other), so check it on your billing page. Add-ons are not available during the free trial.',
        'Jobber AI Voice and Chat are a different feature and are available on every plan: admins can ask business questions and take actions, and voice works in the mobile app only.',
      ],
    },
    {
      id: 'payments',
      heading: 'Payments and payouts',
      paragraphs: [
        'Jobber’s pricing page lists the same payment fees on every plan: 2.9% + 30¢ for cards paid online, 2.7% + 30¢ for Tap to Pay in the app (US and Canada), 1% for bank payments in the US and an extra 1% for instant payouts. Card-reader rates are not listed there. The first card payout takes 5 business days while Jobber authorizes the account, then payouts follow a 2-business-day schedule.',
      ],
    },
    {
      id: 'billing-terms',
      heading: 'Billing and cancellation',
      paragraphs: [
        'Each plan is sold three ways. Annual prepaid is the lowest rate but is billed upfront for the year and is non-refundable if you cancel. A 1-year commitment billed monthly keeps billing until the 12-month term ends. No commitment costs the most and can be cancelled anytime, ending after the current billing period. All three renew automatically unless set to non-renew.',
      ],
    },
  ],
  pros: [
    'Every plan and team size up to 15 users has a published price.',
    'A lower entry price than the other two tools we review: Core is $29 a month billed annually, against $59 for Housecall Pro Basic, and ServiceTitan publishes no prices.',
    'Team bands cost less than buying seats one at a time: 5 users on Connect are $149 a month, against $215 for one user plus four seats.',
    'The 14-day trial runs on Grow and needs no credit card.',
    'Payment fees are published, including 1% for bank payments in the US.',
    'Jobber AI Voice and Chat are on every plan.',
  ],
  cons: [
    'Core has no accounting sync, routing, GPS tracking or checklists; they start on Connect at $99 a month.',
    'Job costing and two-way texting start on Grow at $149 a month.',
    'Jobber’s FAQ lists QuickBooks Online, not QuickBooks Desktop.',
    'Annual prepaid billing is paid upfront and is non-refundable.',
    'Marketing Suite, AI Receptionist and Sales Pipeline cost extra below Plus, and Jobber’s own help articles give two different Receptionist allowances.',
    'Teams of 16 or more users have no published price.',
  ],
  fits: [
    'A solo operator who needs quotes, scheduling and invoices and can live without accounting sync at first.',
    'A crew of 2 to 15 that wants QuickBooks Online or Xero sync and published team pricing (Connect or Grow).',
    'A team that wants job costing and two-way texting and will pay for Grow.',
  ],
  elsewhere: [
    { text: 'You run QuickBooks Desktop: check which tools support it in our', href: '/quickbooks', label: 'QuickBooks guide' },
    { text: 'You are choosing between the two best-known small business tools: see', href: '/compare/jobber-vs-housecall-pro', label: 'Jobber vs Housecall Pro' },
    { text: 'You run a larger, multi-location trade business: see', href: '/compare/servicetitan-vs-jobber', label: 'ServiceTitan vs Jobber' },
    { text: 'You want other options at a similar price: see', href: '/compare/jobber-alternatives', label: 'Jobber alternatives' },
  ],
  faqs: [
    {
      question: 'Is Jobber worth it?',
      answer:
        'For a small home service business that wants published prices, a trial without a card and an easy start, usually yes. Check the plan you actually need: accounting sync starts on Connect at $99 a month and job costing on Grow at $149, so many teams pay more than the $29 Core price.',
    },
    {
      question: 'Is Jobber good for a one-person business?',
      answer:
        'Core is built for one user at $29 a month billed annually and covers quotes, scheduling, invoices and online payments. It does not include QuickBooks or Xero sync, routing or GPS tracking; those start on Connect at $99 a month.',
    },
    {
      question: 'Does Jobber have a free trial?',
      answer:
        'Yes. Jobber offers a 14-day free trial with full access to Grow and no credit card required. There is no free plan, and add-ons are not available during the trial.',
    },
    {
      question: 'Does Jobber work with QuickBooks Desktop?',
      answer:
        'Jobber’s FAQ says it syncs with QuickBooks Online and does not list QuickBooks Desktop. QuickBooks Online and Xero sync start on the Connect plan.',
    },
    {
      question: 'Can I cancel Jobber anytime?',
      answer:
        'Only on no-commitment monthly billing, which ends after the current billing period. A 1-year commitment billed monthly keeps billing until the term ends, and annual prepaid is non-refundable. All plans renew automatically unless set to non-renew.',
    },
  ],
  bottomLine:
    'Jobber is the easiest of the big names to price and try: published plans, team bands up to 15 users and a no-card trial. Budget for the plan that has the features you need, often Connect or Grow rather than Core, and check the billing option before you pay upfront for a year.',
  sources: [
    { name: 'Jobber pricing (plans, team-size bands, billing options, feature table, add-ons, payment fees, FAQ)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-03' },
    { name: 'Jobber pricing (plan prices rechecked)', url: 'https://www.getjobber.com/pricing/', checked: '2026-11-21' },
    { name: 'Jobber help: Receptionist powered by Jobber AI', url: 'https://help.getjobber.com/en/articles/receptionistpowered-by-jobber-ai/', checked: '2026-11-03' },
    { name: 'Jobber help: add-on features', url: 'https://help.getjobber.com/en/articles/add-on-features-to-your-jobber-plan-subscription/', checked: '2026-11-03' },
    { name: 'Jobber help: Manage Team (Core one-seat limit)', url: 'https://help.getjobber.com/en/articles/manage-teamhow-to-add-manage-and-deactivate-team-members/', checked: '2026-11-03' },
    { name: 'Jobber help: Jobber AI Voice and Chat', url: 'https://help.getjobber.com/en/articles/jobber-ai-voice-and-chat-beta/', checked: '2026-11-03' },
    { name: 'Jobber help: payout window', url: 'https://help.getjobber.com/en/articles/jobber-payments-payout-window/', checked: '2026-11-03' },
    { name: 'Housecall Pro pricing (Basic price, for comparison)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
  ],
}

const housecallPro: VendorReview = {
  slug: 'housecall-pro',
  name: 'Housecall Pro',
  title: 'Housecall Pro Review (2026): Features, Pricing, Pros and Cons',
  description:
    'Housecall Pro review from its own pricing page and help center: plans from $59 a month, user limits, payment fees, QuickBooks, add-ons, pros, cons and fit.',
  h1Tail: 'features, pricing, pros and cons',
  heroLine:
    'What each Housecall Pro plan includes, what it costs, where the limits are and who it fits, from Housecall Pro’s own pricing page and help center checked October and November 2026.',
  answerLabel: 'December 2026',
  verdict:
    'Housecall Pro suits small home service teams of up to eight users that want published prices, live phone and chat support and no long-term contract. Basic is $59 a month for one user billed annually, Essentials $149 for up to five users and MAX $299 for up to eight. The trade-offs: QuickBooks Online sync starts on Essentials, Recurring Service Plans and route optimization are on MAX, add-on prices are not published, and keyed-in, saved and American Express card payments cost 3.49%.',
  method:
    'This review is based on Housecall Pro’s pricing page, payment processing help article and QuickBooks page checked October 24, 2026, with plan prices rechecked November 19, 2026, and help center articles checked November 24, 2026. We did not test Housecall Pro hands-on.',
  glance: [
    { label: 'Best for', value: 'Small home service teams of 1 to 8 users that want published prices and no contract' },
    { label: 'Starting price', value: '$59 a month for Basic (1 user) billed annually; $79 month to month' },
    { label: 'How it is priced', value: 'Three plans for 1, up to 5 and up to 8 users; $35 a month per extra user on MAX' },
    { label: 'Free plan or trial', value: 'No free plan; 14-day free trial of MAX' },
    { label: 'Contract', value: 'No long-term contract required; annual billing costs less per month' },
    { label: 'Accounting', value: 'QuickBooks Online sync from Essentials; QuickBooks Desktop integration stated, plan not named' },
    { label: 'Card and bank fees', value: '2.59% in person, 2.99% online invoice, 3.49% keyed, saved or American Express, 1% ACH, +1% Instapay' },
  ],
  plansHeading: 'What each Housecall Pro plan includes',
  plansNote: 'Regular monthly prices billed annually, from Housecall Pro’s pricing page.',
  plans: [
    {
      name: 'Basic',
      price: '$59 a month, 1 user',
      includes:
        'Online booking, scheduling and dispatch, estimates and invoicing, payments and consumer financing, a price book, job costing and review management.',
    },
    {
      name: 'Essentials',
      price: '$149 a month, up to 5 users',
      includes:
        'Adds routes, flat-rate pricing, checklist automations, photo reports and annotations, employee GPS tracking, commissions and QuickBooks Online sync.',
    },
    {
      name: 'MAX',
      price: '$299 a month, up to 8 users',
      includes:
        'Adds a sales proposal tool, Recurring Service Plans, route optimization, open API access, a dedicated onboarding specialist and escalated phone support. Extra users are $35 a month each.',
    },
  ],
  sections: [
    {
      id: 'every-plan',
      heading: 'What every plan includes',
      paragraphs: [
        'Every plan includes live phone and chat support, the iOS and Android app in English and Spanish, offline viewing in the app, and access to business and consumer financing. There is no long-term contract requirement, and Housecall Pro’s pricing page says your data is kept if the trial expires, so you can resume later by adding billing details.',
      ],
    },
    {
      id: 'add-ons',
      heading: 'Add-ons and extra costs',
      paragraphs: [
        'The pricing page lists add-ons without prices, including CSR AI, Sales Proposal Tool, Pipeline, Payroll, Accounting, Business Coaching, Voice, Campaigns, vehicle GPS and dashcams, Tap to Pay and Websites. Housecall Pro’s help center prices vehicle GPS tracking at $20 per vehicle a month, and Tap to Pay on Mobile costs $5 per active device a month. Get a written quote for any other add-on. QuickBooks itself is a separate subscription.',
      ],
    },
    {
      id: 'payments',
      heading: 'Payments',
      paragraphs: [
        'Where the customer pays changes the fee. Cards cost 2.59% in person, 2.99% when the customer enters the card on an online invoice or pays by PayPal or Venmo, and 3.49% for keyed-in, scanned, saved, American Express and commercial cards. Bank transfers cost 1%, PayPal Pay Later or Klarna 4.99%, and Instapay instant payouts add 1%. On a $1,000 invoice that is $25.90 tapped on site against $34.90 for a saved card.',
      ],
    },
  ],
  pros: [
    'All three plans have published prices, and no long-term contract is required.',
    'The 14-day trial covers every MAX feature.',
    'Essentials covers up to five users for one price.',
    'Live phone and chat support, the mobile app in English and Spanish, and offline viewing are on every plan.',
    'Online booking, review management and job costing are included from Basic.',
    'Housecall Pro states a QuickBooks Desktop integration as well as QuickBooks Online.',
  ],
  cons: [
    'QuickBooks Online sync is not on Basic, so a solo operator who needs it pays $149 a month, not $59.',
    'Recurring Service Plans and route optimization are on MAX in the standard plan grid.',
    'Most add-on prices are not published on the pricing page.',
    'An extra-user price is published only for MAX; ask before adding users on Basic or Essentials.',
    'Keyed-in, saved and American Express card payments cost 3.49%.',
    'The QuickBooks page does not name the plan required for QuickBooks Desktop.',
  ],
  fits: [
    'A team of two to five that wants QuickBooks Online sync, flat-rate pricing and GPS tracking at one price (Essentials).',
    'A team of six to eight, or one selling maintenance memberships, that needs MAX features.',
    'A business that wants live phone support and a Spanish-language technician app.',
  ],
  elsewhere: [
    { text: 'You are a solo operator who wants the lowest entry price: compare', href: '/compare/jobber-vs-housecall-pro', label: 'Jobber vs Housecall Pro' },
    { text: 'You have more than eight users or several locations: see', href: '/compare/housecall-pro-vs-servicetitan', label: 'Housecall Pro vs ServiceTitan' },
    { text: 'You need QuickBooks Desktop confirmed on your plan: read our', href: '/quickbooks', label: 'QuickBooks guide' },
    { text: 'You want other options: see', href: '/compare/housecall-pro-alternatives', label: 'Housecall Pro alternatives' },
  ],
  faqs: [
    {
      question: 'Is Housecall Pro worth it?',
      answer:
        'For a small home service team that wants published prices, phone support and no contract, it is a strong option. Most teams that need QuickBooks Online sync will be on Essentials at $149 a month billed annually rather than Basic at $59.',
    },
    {
      question: 'Is Housecall Pro good for a one-person business?',
      answer:
        'Basic is a one-user plan at $59 a month billed annually with scheduling, estimates, invoicing, payments and online booking. It does not include QuickBooks Online sync, which starts on Essentials at $149.',
    },
    {
      question: 'Does Housecall Pro require a contract?',
      answer:
        'No. Its pricing FAQ says it does not require long-term contracts. Annual billing is optional and costs less per month than month-to-month.',
    },
    {
      question: 'Does Housecall Pro work with QuickBooks?',
      answer:
        'QuickBooks Online sync is listed on Essentials and MAX. Housecall Pro’s QuickBooks page says it also integrates with QuickBooks Desktop but does not name the plan required, so confirm it before you buy.',
    },
    {
      question: 'Does Housecall Pro have a free trial?',
      answer:
        'Yes. There is a 14-day free trial with full access to MAX. There is no free plan.',
    },
  ],
  bottomLine:
    'Housecall Pro is a clear, contract-free choice for home service teams of up to eight, with support and a bilingual app on every plan. Price it on the plan that has your must-haves, usually Essentials for QuickBooks Online, and get add-on prices in writing.',
  sources: [
    { name: 'Housecall Pro pricing (plans, users, features, add-ons, FAQ)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-10-24' },
    { name: 'Housecall Pro pricing (plan prices rechecked)', url: 'https://www.housecallpro.com/pricing/', checked: '2026-11-19' },
    { name: 'Housecall Pro help: payment processing options', url: 'https://help.housecallpro.com/en/articles/2046930-housecall-pro-payment-processing-options', checked: '2026-10-24' },
    { name: 'Housecall Pro QuickBooks integration', url: 'https://www.housecallpro.com/quickbooks/', checked: '2026-10-24' },
    { name: 'Housecall Pro help: vehicle GPS tracking ($20 per vehicle a month)', url: 'https://help.housecallpro.com/en/articles/6060351-vehicle-gps-tracking-overview', checked: '2026-11-24' },
  ],
}

const serviceTitan: VendorReview = {
  slug: 'servicetitan',
  name: 'ServiceTitan',
  title: 'ServiceTitan Review (2026): Features, Pricing, Pros and Cons',
  description:
    'ServiceTitan review from its own pages and annual report: Core, Demand AI, Field AI and MAX packages, contracts, onboarding, integrations, pros, cons and fit.',
  h1Tail: 'features, pricing, pros and cons',
  heroLine:
    'What ServiceTitan’s packages include, how it prices and contracts, and who it fits, from its own pricing page, Terms of Use and annual report checked November 24, 2026.',
  answerLabel: 'December 2026',
  verdict:
    'ServiceTitan is built for established residential and commercial trade contractors, which its pricing page describes as running from four trucks in a single shop to thousands across multiple locations. Its Core package already covers call booking, dispatch, pricebook, payroll, commissions and memberships, and it connects to QuickBooks Desktop, QuickBooks Online, Sage Intacct and Xero. The trade-offs are cost certainty: no published prices, new-customer contracts that typically run 12 to 36 months and renew automatically, separately invoiced onboarding, no free trial, and a termination fee equal to all remaining payments if you leave early.',
  method:
    'This review is based on ServiceTitan’s pricing page, Pro products, payments and financing pages, demo page, Terms of Use (last updated September 16, 2026), help center and Form 10-K for the year ended January 31, 2026, all checked November 24, 2026. We did not test ServiceTitan hands-on.',
  glance: [
    { label: 'Best for', value: 'Established trade contractors, from four trucks to thousands across multiple locations' },
    { label: 'Starting price', value: 'Not published; every package is behind Get Pricing' },
    { label: 'How it is priced', value: 'By package features; contracts generally based on the number of users' },
    { label: 'Free plan or trial', value: 'No free trial; a personalized demo and an interactive demo' },
    { label: 'Contract', value: 'New-customer contracts typically 12 to 36 months, renewing automatically' },
    { label: 'Accounting', value: 'QuickBooks Desktop, QuickBooks Online, Sage Intacct, Xero and CSV export, available to all customers' },
    { label: 'Card fees', value: 'Not published; ServiceTitan says they vary by payment method and transaction type' },
  ],
  plansHeading: 'ServiceTitan packages',
  plansNote:
    'From ServiceTitan’s pricing page. It says all packages are available to in-home residential customers, with MAX pilots launching for other business types.',
  plans: [
    {
      name: 'Core',
      price: 'Get Pricing',
      includes:
        'Scheduling, dispatching, call booking, invoicing, pricebook, reporting and mobile estimates, plus configurable payroll, commission tracking and customizable memberships.',
    },
    {
      name: 'Demand AI',
      price: 'Get Pricing',
      includes:
        'Core plus demand automation: AI targeting and spend allocation, campaign automation, online scheduling, voice and SMS agents, and smart dispatching.',
    },
    {
      name: 'Field AI',
      price: 'Get Pricing',
      includes:
        'Core plus field automations: AI sales coaching, equipment intelligence, AI estimates and presentations, multi-modal job assistance and AI job prep.',
    },
    {
      name: 'MAX',
      price: 'Get Pricing',
      includes: 'Everything above plus office automation: AI payments collections, AP approvals and advanced business owner analytics.',
    },
  ],
  sections: [
    {
      id: 'pro-products',
      heading: 'Pro products',
      paragraphs: [
        'The pricing page also lists Pro products: AI Virtual Agent, Marketing Pro, Contact Center Pro, Pricebook Pro, Fleet Pro, Scheduling Pro, Dispatch Pro and Field Pro. ServiceTitan does not say which packages include them or what they cost, and its 10-K says some Pro product revenue is billed monthly in arrears based on usage. Ask whether each one you need is included, priced on top or billed by usage.',
      ],
    },
    {
      id: 'contract',
      heading: 'Contract, onboarding and leaving',
      paragraphs: [
        'ServiceTitan’s 10-K says pricing is driven by the features in the package, contracts are generally based on the number of users, new-customer contracts typically run 12 to 36 months and renew automatically, and onboarding and training are generally invoiced separately.',
        'Its Terms of Use say that if a subscription ends early you owe a termination fee equal to all the remaining payments, fees paid are non-refundable, and ServiceTitan does not have to keep your data for more than 60 days after termination. Read the Order Form for the term, user count and renewal date, and export your data before the term ends if you plan to leave.',
      ],
    },
  ],
  pros: [
    'Core already includes call booking, pricebook, payroll, commission tracking and memberships.',
    'QuickBooks Desktop, QuickBooks Online, Sage Intacct, Xero and CSV export are listed as available to all customers.',
    'AI packages for marketing demand (Demand AI) and field work (Field AI), with MAX adding office automation.',
    'Its pricing page says it serves contractors from four trucks in a single shop to thousands across multiple locations.',
    'Customer financing has no additional fee beyond the dealer cost on each funded loan.',
  ],
  cons: [
    'No published prices for any package, Pro product or payment rate.',
    'New-customer contracts typically run 12 to 36 months and renew automatically.',
    'Ending early means a termination fee equal to all remaining payments, and fees paid are non-refundable.',
    'Onboarding and training are generally invoiced separately.',
    'No free trial; only demos.',
    'No starter package for teams of one to three.',
  ],
  fits: [
    'An established HVAC, plumbing or electrical business with several trucks and office staff that wants dispatch, pricebook, payroll and memberships in one system.',
    'A multi-location operation that needs Sage Intacct or QuickBooks Desktop.',
    'A business ready to commit to a multi-year contract in exchange for a broader platform.',
  ],
  elsewhere: [
    { text: 'You are a team of one to five and want published prices: compare', href: '/compare/servicetitan-vs-jobber', label: 'ServiceTitan vs Jobber' },
    { text: 'You want to understand the contract before a demo: read our', href: '/pricing/servicetitan', label: 'ServiceTitan pricing guide' },
    { text: 'You want to compare it with another quote-based tool: see', href: '/compare/servicetitan-vs-fieldedge', label: 'ServiceTitan vs FieldEdge' },
    { text: 'You want other options: see', href: '/compare/servicetitan-alternatives', label: 'ServiceTitan alternatives' },
  ],
  faqs: [
    {
      question: 'Is ServiceTitan worth it?',
      answer:
        'It can be for an established trade business that will use dispatch, pricebook, payroll and memberships across several trucks or locations. Because prices are not published and contracts typically run 12 to 36 months, get a written quote that names every package, Pro product, user and onboarding fee before you sign.',
    },
    {
      question: 'How much does ServiceTitan cost?',
      answer:
        'ServiceTitan does not publish prices. Its 10-K says pricing depends on the features in the package and that contracts are generally based on the number of users, so you need a quote for your team.',
    },
    {
      question: 'Does ServiceTitan have a free trial?',
      answer:
        'No free trial is offered on its pricing, demo or Pro pages. It offers a personalized demo and an interactive demo.',
    },
    {
      question: 'Is ServiceTitan good for small businesses?',
      answer:
        'Its pricing page targets contractors from four trucks in a single shop upward, and there is no starter package. A team of one to three usually finds a tool with published prices and a trial easier to budget for.',
    },
    {
      question: 'Can I cancel ServiceTitan early?',
      answer:
        'Its Terms of Use say that if a subscription ends early you owe a termination fee equal to all the remaining payments, and fees already paid are non-refundable.',
    },
  ],
  bottomLine:
    'ServiceTitan is the broadest of the three for established, multi-truck trade businesses, with payroll, memberships and wide accounting support. The cost is commitment: no public prices, multi-year contracts and a termination fee, so negotiate the quote line by line.',
  sources: [
    { name: 'ServiceTitan pricing (Core, Demand AI, Field AI, MAX; Pro products)', url: 'https://www.servicetitan.com/pricing', checked: '2026-11-24' },
    { name: 'ServiceTitan Form 10-K, fiscal year ended January 31, 2026', url: 'https://www.sec.gov/Archives/edgar/data/1638826/000163882626000028/ttan-20260131.htm', checked: '2026-11-24' },
    { name: 'ServiceTitan Terms of Use (last updated September 16, 2026)', url: 'https://www.servicetitan.com/legal/terms-of-use', checked: '2026-11-24' },
    { name: 'ServiceTitan Pro products', url: 'https://www.servicetitan.com/features/pro', checked: '2026-11-24' },
    { name: 'ServiceTitan Payments', url: 'https://www.servicetitan.com/features/payments', checked: '2026-11-24' },
    { name: 'ServiceTitan customer financing', url: 'https://www.servicetitan.com/features/customer-financing', checked: '2026-11-24' },
    { name: 'ServiceTitan demo', url: 'https://www.servicetitan.com/demo', checked: '2026-11-24' },
    { name: 'ServiceTitan help: accounting integrations overview', url: 'https://help.servicetitan.com/docs/accounting-integrations-overview', checked: '2026-11-24' },
  ],
}

export const reviews: Record<VendorReview['slug'], VendorReview> = {
  jobber,
  'housecall-pro': housecallPro,
  servicetitan: serviceTitan,
}
