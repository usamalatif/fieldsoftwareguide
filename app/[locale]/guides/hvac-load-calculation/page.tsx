import { buildMetadata } from '@/lib/seo'
import { ToolGuidePage, type GuideData } from '@/components/ToolGuidePage'
import { articleDates } from '@/content/articles'

/**
 * /guides/hvac-load-calculation: targets "hvac load calculation", "load calculation hvac" and
 * variants (DataForSEO US 3,600/mo each, KD 17 to 25), "hvac heat load calculation" (480), "manual j
 * load calculation" (320 to 480) and "how to do a load calculation for hvac"; keyword research
 * 2026-12-05. Tools and prices stay on /guides/hvac-load-calculation-software.
 *
 * Sources, read 2026-12-05: ACCA's Manual J page; the DOE energy basics proper-sizing page;
 * two DOE Building America strategy guidelines by IBACOS (load calculations, June 2011; equipment
 * sizing, February 2012), which describe Manual J 8 and predate the 2016 edition, so they are cited
 * as DOE guidance with their dates; and ENERGY STAR's HVAC designer page. Code requirements are
 * attributed to ACCA, not stated as fact. Nothing about specific code sections is claimed.
 */

const PATH = '/guides/hvac-load-calculation'
const { firstPublished, contentUpdated } = articleDates[PATH]

const g: GuideData = {
  path: PATH,
  title: 'HVAC Load Calculation: How Manual J Works, Step by Step (2026)',
  description:
    'How an HVAC load calculation works: Manual J inputs, heating and cooling loads, block vs room by room, why rules of thumb oversize systems, then Manual S and D.',
  crumbs: [
    { name: 'Home', href: '/' },
    { name: 'Guides', href: '/guides' },
    { name: 'HVAC load calculation', href: PATH },
  ],
  h1Lead: 'HVAC load calculation',
  h1Tail: 'how Manual J works, what goes into it and why it matters',
  heroLine:
    'What a heating and cooling load calculation measures, the inputs Manual J uses and what comes after it, from ACCA, DOE and ENERGY STAR, checked December 5, 2026.',
  answer:
    'An HVAC load calculation estimates how much heat a building loses on a design winter day and gains on a design summer day, so the heating and cooling equipment can be sized to match. For homes, the standard method is ACCA Manual J, 8th Edition (ANSI/ACCA 2 Manual J 2016), which ACCA calls the national ANSI-recognized standard for producing HVAC equipment sizing loads. The calculation uses the local design temperatures, indoor conditions, insulation, windows, orientation, air leakage, duct location and internal gains. The result then drives equipment selection with Manual S and duct design with Manual D, instead of a rule of thumb such as square feet per ton.',
  tableHeading: 'What goes into a Manual J load calculation',
  tableNote:
    'From ACCA’s Manual J page and DOE’s 2011 Building America guideline on load calculations, read December 5, 2026. A summary of the main inputs, not the full procedure.',
  columns: [
    { key: 'input', label: 'Input' },
    { key: 'covers', label: 'What it covers' },
    { key: 'effect', label: 'Why it matters' },
  ],
  rows: [
    { input: 'Outdoor design conditions', covers: 'Location, elevation, outdoor temperature and humidity, from Manual J Table 1A/1B or ASHRAE weather data (ACCA says not to mix the two)', effect: 'Sets the design day; DOE’s guide says these values are exceeded only a few hours a season' },
    { input: 'Indoor design conditions', covers: 'Indoor temperature and humidity; DOE’s guide cites 75°F and 50% RH for cooling and 70°F and 30% RH for heating in Manual J 8', effect: 'The temperature difference the system must hold; use local code values where they differ' },
    { input: 'Insulation', covers: 'R-values of walls, ceilings, roofs, floors and foundations', effect: 'Conduction losses and gains through the building shell' },
    { input: 'Windows and shading', covers: 'Window area, U-value, solar heat gain coefficient (SHGC), overhangs, screens and blinds', effect: 'Ignoring shading inflates the cooling load, DOE’s guide says' },
    { input: 'Orientation', covers: 'Which way the house and each window face', effect: 'Solar gains change through the day, so orientation drives the cooling load' },
    { input: 'Infiltration and ventilation', covers: 'Air leakage and outside air brought in', effect: 'Adds heating and cooling load; in humid climates it can add a significant latent load' },
    { input: 'Ducts', covers: 'Duct location, leakage and insulation', effect: 'Ducts outside conditioned space make loads more sensitive to leakage and duct R-value' },
    { input: 'Internal loads', covers: 'Occupants, appliances, lighting and electronics', effect: 'Counted in cooling; not credited in heating, since peak heat loss is at night' },
  ],
  sections: [
    {
      id: 'what',
      heading: 'What a load calculation measures',
      paragraphs: [
        'DOE’s 2011 Building America guideline defines heating and cooling loads as the measure of energy that the HVAC system must add to or remove from a space to keep it comfortable. The heating load is the heat lost to the outdoors at the design outdoor and indoor conditions, through conduction, infiltration and ventilation. The cooling load is the heat gained at design conditions, through conduction, infiltration, ventilation and solar radiation, plus heat from people and appliances.',
        'The cooling load has two parts: the sensible load, which is temperature, and the latent load, which is moisture. DOE’s 2012 sizing guideline notes that in most of the lower 48 states a home has both a heating and a cooling load, and the cooling load usually dominates equipment selection.',
      ],
    },
    {
      id: 'manual-j',
      heading: 'Manual J: the residential standard',
      paragraphs: [
        'ACCA’s current edition is Manual J Residential Load Calculation, 8th Edition (ANSI/ACCA 2 Manual J 2016), which replaces the 2011 release. ACCA says it applies to any dwelling unit with its own heating, cooling and ventilating equipment and its own exhaust system, including single-family homes, duplexes and triplexes, townhouses and units in multi-family buildings. Commercial buildings use other methods, such as ACCA Manual N or ASHRAE procedures.',
      ],
    },
    {
      id: 'steps',
      heading: 'How to do an HVAC load calculation, step by step',
      bullets: [
        'Collect the house data: floor plans with dimensions, wall, ceiling and floor construction and insulation, window sizes and specifications, and duct location.',
        'Set the design conditions: the outdoor design values for the nearest listed city, and the indoor temperature and humidity.',
        'Enter the building shell: each wall, ceiling, floor and window with its R-value or U-value, SHGC, orientation and shading.',
        'Add air leakage, ventilation, duct losses and internal gains from occupants and appliances.',
        'Calculate the heating and cooling loads, either as a whole-house block load or room by room.',
        'Use the results to select equipment with Manual S and design the ducts with Manual D.',
      ],
    },
    {
      id: 'block-room',
      heading: 'Block load or room by room',
      paragraphs: [
        'A block load treats the whole house as one space and gives the total heating and cooling load used to size the equipment. A room-by-room calculation finds the load for each room, which the duct design needs to send the right airflow to each room. DOE’s 2011 guideline explains that Manual J 8 offers an Average Load Procedure for conventional single-zone homes and a Peak Load Procedure that finds each room’s peak at the hour of its maximum solar gain, with the whole-house cooling load as the sum of the room peaks.',
      ],
    },
    {
      id: 'rules-of-thumb',
      heading: 'Why not size by square feet per ton?',
      paragraphs: [
        'DOE’s 2011 guideline says rules of thumb were developed for homes built to older, weaker energy codes, and that homes have become more efficient since 2000 while the rules of thumb have not changed. Its author writes that many HVAC companies still rely on a “400 square feet per ton” rule. A DOE energy basics page on proper sizing says rules of thumb too often lead to oversized systems, which cost more, waste energy and cycle on and off too often.',
        'An oversized system short cycles. The guideline says that raises the purchase and operating cost, can shorten equipment life, can leave some rooms too cold or too warm, and in humid climates reduces dehumidification, which can lead to cold, clammy rooms. It quotes Manual J 8: applying an arbitrary “safety factor” is indefensible when the load estimate is based on accurate information.',
      ],
    },
    {
      id: 'after',
      heading: 'After Manual J: Manual S, T and D',
      paragraphs: [
        'The load calculation is the first step of the design, not the whole design. DOE’s guidelines describe the sequence: Manual J for the loads, Manual S to select equipment that matches them, Manual T to choose the air outlets, and Manual D to design the ducts, adjusting as the steps affect each other. DOE’s 2012 sizing guideline, citing Manual S, says cooling equipment capacity should not exceed the total cooling load by more than 15%, and a furnace should stay within 140% of the peak heating load.',
      ],
    },
    {
      id: 'codes',
      heading: 'Is a Manual J calculation required?',
      paragraphs: [
        'ACCA says a Manual J calculation to the 8th Edition procedure is required by national building codes and by most state and local jurisdictions. Requirements depend on where you work, so check with your local building department before you rely on any calculation for a permit. ENERGY STAR certified new homes need an HVAC design report that complies with ANSI/RESNET/ACCA/ICC 310, according to ENERGY STAR’s page for HVAC designers.',
      ],
    },
    {
      id: 'software',
      heading: 'Doing the calculation in software',
      paragraphs: [
        'A room-by-room Manual J has many inputs for every wall, window and room, and software handles them. DOE’s 2011 guideline notes that software certified by ACCA to meet Manual J 8 is available, and ACCA keeps a list of approved Manual J software, saying only approved software complies with its design standards. Our HVAC load calculation software guide compares the approved tools, their prices and platforms, including browser options and per-project pricing for occasional jobs.',
      ],
    },
  ],
  nextSteps: [
    { href: '/guides/hvac-load-calculation-software', label: 'HVAC load calculation software', text: 'To compare Manual J tools and prices, see' },
    { href: '/guides/hvac-design-software', label: 'HVAC design software', text: 'For duct design and equipment selection, see' },
    { href: '/guides/hvac-estimating-software', label: 'HVAC estimating software', text: 'To price the job once the system is sized, see' },
  ],
  faqs: [
    { question: 'What is an HVAC load calculation?', answer: 'It estimates how much heat a building loses in winter and gains in summer at design conditions, so heating and cooling equipment can be sized to match. For homes, the standard method is ACCA Manual J, 8th Edition.' },
    { question: 'How do you do a Manual J load calculation?', answer: 'Collect the house dimensions, insulation, windows and duct details, set the outdoor and indoor design conditions, enter each wall, ceiling, floor and window, add air leakage, ducts and internal gains, then calculate the heating and cooling loads, ideally in software on ACCA’s approved list.' },
    { question: 'Is 400 square feet per ton a good rule?', answer: 'DOE’s 2011 Building America guideline says rules of thumb such as 400 square feet per ton were developed for older, less efficient homes and have not changed as homes improved. DOE guidance says rules of thumb often lead to oversized systems. A Manual J calculation sizes the system for the actual house.' },
    { question: 'What is the difference between Manual J, Manual S and Manual D?', answer: 'Manual J calculates the heating and cooling loads. Manual S selects equipment that matches those loads, and Manual D designs the ducts that deliver the right airflow to each room. Manual T covers choosing the air outlets.' },
    { question: 'What happens if an HVAC system is oversized?', answer: 'It short cycles, turning on and off too often. DOE’s 2011 guideline says that raises the purchase and operating cost, can shorten equipment life, leaves some rooms uncomfortable and, in humid climates, reduces dehumidification.' },
    { question: 'Is a Manual J required for a permit?', answer: 'ACCA says national building codes and most state and local jurisdictions require a Manual J calculation. Check with your local building department, since requirements depend on the jurisdiction.' },
  ],
  bottomLineTitle: 'Bottom line on HVAC load calculation',
  bottomLine:
    'A Manual J load calculation sizes heating and cooling equipment from the real house: its climate, shell, windows, air leakage, ducts and occupants. It replaces square-feet-per-ton guesses, feeds Manual S and Manual D, and can be done in ACCA approved software.',
  footerLinks: [
    { href: '/guides/hvac-load-calculation-software', label: 'Load calculation software' },
    { href: '/by-industry/hvac', label: 'HVAC software' },
    { href: '/guides', label: 'All guides' },
  ],
  sources: [
    { name: 'ACCA: Manual J Residential Load Calculation, 8th Edition', url: 'https://www.acca.org/Manual-J', checked: '2026-12-05' },
    { name: 'DOE energy basics: proper sizing of HVAC systems', url: 'https://bsesc.energy.gov/energy-basics/hvac-proper-sizing-hvac-systems', checked: '2026-12-05' },
    { name: 'DOE Building America: Accurate Heating and Cooling Load Calculations (IBACOS, June 2011)', url: 'https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/hvac_load_calc.pdf', checked: '2026-12-05' },
    { name: 'DOE Building America: HVAC Equipment Sizing (IBACOS, February 2012)', url: 'https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/strategy_guide_hvac_sizing.pdf', checked: '2026-12-05' },
    { name: 'ENERGY STAR: HVAC designers (certified new homes)', url: 'https://www.energystar.gov/partner-resources/residential_new/working/hvac/hvac_designers', checked: '2026-12-05' },
    { name: 'ACCA technical manuals (Manual J, S, D, N)', url: 'https://www.acca.org/standards/technical-manuals', checked: '2026-12-05' },
    { name: 'ACCA approved software', url: 'https://www.acca.org/standards/approved-software', checked: '2026-12-05' },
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

export default function HvacLoadCalculationPage() {
  return <ToolGuidePage g={g} firstPublished={firstPublished} contentUpdated={contentUpdated} />
}
