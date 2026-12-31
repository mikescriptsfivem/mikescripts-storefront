/**
 * The promotion calendar. The site changes its look by itself on these dates (Toronto time), every year.
 *
 * Discounts are NOT set here. Make a sale in Tebex (Engagement > Sales) with the same start and end; the site reads the
 * live prices and only then shows the sale text, the percentage and the countdown. No sale in Tebex: only the greeting shows.
 *
 * Look at any season before its date: add ?season=christmas to the address.
 */
export type SeasonEffect = 'fireworks' | 'hearts' | 'petals' | 'confetti' | 'embers' | 'snow' | 'sparks' | 'clovers' | 'leaves'

export interface Season {
  id: string
  name: string
  /** First day, 00:00. */
  from: SeasonDay
  /** Last day, until 23:59. */
  to: SeasonDay
  /** Last day of the Tebex sale, when it runs longer than this look. */
  saleEnds?: SeasonDay
  /** Bar text while Tebex has no sale. Empty: no bar, only the effect. */
  greeting: string
  /** Bar text while a Tebex sale is running. */
  sale: string
  effect: SeasonEffect
  /** Bar background, and the colours of the effect. */
  bar: string
  ink: string
  /** Soft light behind the homepage headline. */
  glow: string
  colors: string[]
}

/** 'MM-DD', or days from a moving holiday (easter; thanksgiving = Canada's, the second Monday of October;
 *  blackFriday = the Friday after US Thanksgiving). */
export type SeasonDay = string | { holiday: 'easter' | 'thanksgiving' | 'blackFriday'; days: number }

export const seasonTimeZone = 'America/Toronto'

/** The first match wins, so put short events before long ones. */
export const seasons: Season[] = [
  {
    id: 'new-year',
    name: 'New Year',
    from: '12-29',
    to: '01-04',
    greeting: 'Happy New Year from MikeScripts',
    sale: 'New Year sale',
    effect: 'fireworks',
    bar: 'linear-gradient(90deg,#1b1408,#6b4a10 50%,#1b1408)',
    ink: '#ffe9b0',
    glow: 'rgb(214 150 40 / 0.38)',
    colors: ['#ffd166', '#f97316', '#fff3d0', '#7cc4ff'],
  },
  {
    id: 'valentines',
    name: 'Valentine’s Day',
    from: '02-11',
    to: '02-15',
    greeting: 'Happy Valentine’s from MikeScripts',
    sale: 'Valentine’s sale',
    effect: 'hearts',
    bar: 'linear-gradient(90deg,#2a0711,#9d1239 50%,#2a0711)',
    ink: '#ffe1e8',
    glow: 'rgb(190 24 72 / 0.42)',
    colors: ['#fb7185', '#e11d48', '#fda4af'],
  },
  {
    id: 'st-patricks',
    name: 'St. Patrick’s Day',
    from: '03-15',
    to: '03-17',
    greeting: 'Happy St. Patrick’s Day from MikeScripts',
    sale: 'St. Patrick’s sale',
    effect: 'clovers',
    bar: 'linear-gradient(90deg,#04190d,#15803d 50%,#04190d)',
    ink: '#e4ffe9',
    glow: 'rgb(21 128 61 / 0.45)',
    colors: ['#22c55e', '#16a34a', '#86efac', '#ffd166'],
  },
  {
    id: 'spring',
    name: 'Spring',
    from: { holiday: 'easter', days: -3 },
    to: { holiday: 'easter', days: 1 },
    greeting: 'Happy Easter from MikeScripts',
    sale: 'Spring sale',
    effect: 'petals',
    bar: 'linear-gradient(90deg,#0d1f14,#2f6b45 50%,#0d1f14)',
    ink: '#e6ffe9',
    glow: 'rgb(47 120 72 / 0.42)',
    colors: ['#f9c6d7', '#ffe08a', '#bfe8c5'],
  },
  {
    id: 'st-jean',
    name: 'Saint-Jean-Baptiste',
    from: '06-24',
    to: '06-24',
    saleEnds: '07-05',
    greeting: 'Bonne Saint-Jean from MikeScripts',
    sale: 'Summer sale',
    effect: 'confetti',
    bar: 'linear-gradient(90deg,#04122e,#1d4ed8 50%,#04122e)',
    ink: '#eaf1ff',
    glow: 'rgb(29 78 216 / 0.45)',
    colors: ['#ffffff', '#3b82f6', '#93c5fd'],
  },
  {
    id: 'canada-day',
    name: 'Canada Day',
    from: '07-01',
    to: '07-01',
    saleEnds: '07-05',
    greeting: 'Happy Canada Day from MikeScripts',
    sale: 'Summer sale',
    effect: 'fireworks',
    bar: 'linear-gradient(90deg,#2b0508,#c1121f 50%,#2b0508)',
    ink: '#fff1f1',
    glow: 'rgb(193 18 31 / 0.42)',
    colors: ['#ff4d5a', '#ffffff', '#ffb3b8'],
  },
  {
    id: 'independence-day',
    name: 'Fourth of July',
    from: '07-04',
    to: '07-04',
    saleEnds: '07-05',
    greeting: 'Happy Fourth of July from MikeScripts',
    sale: 'Summer sale',
    effect: 'fireworks',
    bar: 'linear-gradient(90deg,#8f1220,#1e3a8a 50%,#8f1220)',
    ink: '#ffffff',
    glow: 'rgb(37 64 160 / 0.45)',
    colors: ['#ff5a67', '#ffffff', '#60a5fa'],
  },
  {
    id: 'summer',
    name: 'Summer',
    from: '06-24',
    to: '07-05',
    greeting: 'Happy summer from MikeScripts',
    sale: 'Summer sale',
    effect: 'confetti',
    bar: 'linear-gradient(90deg,#06222b,#0e7490 50%,#06222b)',
    ink: '#dcf8ff',
    glow: 'rgb(14 130 160 / 0.42)',
    colors: ['#f97316', '#22d3ee', '#ffd166', '#ffffff'],
  },
  {
    id: 'thanksgiving',
    name: 'Thanksgiving',
    from: { holiday: 'thanksgiving', days: -2 },
    to: { holiday: 'thanksgiving', days: 0 },
    greeting: 'Happy Thanksgiving from MikeScripts',
    sale: 'Thanksgiving sale',
    effect: 'leaves',
    bar: 'linear-gradient(90deg,#1f0d04,#9a3f0c 50%,#1f0d04)',
    ink: '#ffeeda',
    glow: 'rgb(170 72 16 / 0.42)',
    colors: ['#f97316', '#dc2626', '#facc15', '#b45309'],
  },
  {
    id: 'halloween',
    name: 'Halloween',
    from: '10-24',
    to: '10-31',
    greeting: 'Something is out there. Happy Halloween',
    sale: 'Halloween sale',
    effect: 'embers',
    bar: 'linear-gradient(90deg,#140a1f,#5b21b6 50%,#140a1f)',
    ink: '#f3e8ff',
    glow: 'rgb(110 40 200 / 0.45)',
    colors: ['#f97316', '#fb923c', '#a855f7'],
  },
  {
    id: 'black-friday',
    name: 'Black Friday',
    from: { holiday: 'blackFriday', days: 0 },
    to: { holiday: 'blackFriday', days: 3 },
    greeting: '',
    sale: 'Black Friday sale',
    effect: 'sparks',
    bar: '#f97316',
    ink: '#121315',
    glow: 'rgb(249 115 22 / 0.34)',
    colors: ['#f97316', '#fb923c', '#fff3d0'],
  },
  {
    id: 'christmas',
    name: 'Christmas',
    from: '12-12',
    to: '12-28',
    greeting: 'Merry Christmas from MikeScripts',
    sale: 'Christmas sale',
    effect: 'snow',
    bar: 'linear-gradient(90deg,#08210f,#a11226 50%,#08210f)',
    ink: '#fff4ef',
    glow: 'rgb(176 24 44 / 0.4)',
    colors: ['#ffffff', '#dbeafe', '#f1f5f9'],
  },
]
