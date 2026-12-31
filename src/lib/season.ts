import type { Season, SeasonDay } from '../config/seasons'
import type { Product } from './catalog'

const DAY = 86_400_000

/** Easter Sunday (Gregorian), as a UTC day. */
export function easter(year: number): number {
  const a = year % 19
  const b = Math.floor(year / 100)
  const c = year % 100
  const d = Math.floor(b / 4)
  const e = b % 4
  const g = Math.floor((8 * b + 13) / 25)
  const h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4)
  const k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const n = h + l - 7 * m + 114
  return Date.UTC(year, Math.floor(n / 31) - 1, (n % 31) + 1)
}

/** The day after the fourth Thursday of November, as a UTC day. */
export function blackFriday(year: number): number {
  const first = new Date(Date.UTC(year, 10, 1)).getUTCDay()
  return Date.UTC(year, 10, 1 + ((4 - first + 7) % 7) + 21 + 1)
}

/** Canadian Thanksgiving, the second Monday of October, as a UTC day. */
export function thanksgiving(year: number): number {
  const first = new Date(Date.UTC(year, 9, 1)).getUTCDay()
  return Date.UTC(year, 9, 1 + ((1 - first + 7) % 7) + 7)
}

const holidays = { easter, thanksgiving, blackFriday }

function dayIn(year: number, day: SeasonDay): number {
  if (typeof day !== 'string') return holidays[day.holiday](year) + day.days * DAY
  return Date.UTC(year, Number(day.slice(0, 2)) - 1, Number(day.slice(3)))
}

/** The wall clock in the store's time zone, written as if it were UTC. */
export function wallClock(now: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
  }).formatToParts(now)
  const get = (type: string) => Number(parts.find((part) => part.type === type)?.value)
  return Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'), get('second'))
}

export interface ActiveSeason {
  season: Season
  /** The moment it ends (the sale's end, when that is later). */
  endsAt: Date
}

/** The season running right now, if any. A season may cross New Year. */
export function activeSeason(seasons: Season[], now: Date, timeZone: string): ActiveSeason | null {
  const clock = wallClock(now, timeZone)
  const year = new Date(clock).getUTCFullYear()
  for (const season of seasons) {
    for (const start of [year - 1, year]) {
      const from = dayIn(start, season.from)
      let end = dayIn(start, season.to) + DAY
      if (end <= from) end = dayIn(start + 1, season.to) + DAY
      if (clock >= from && clock < end) {
        const last = season.saleEnds ? dayIn(start, season.saleEnds) + DAY : end
        return { season, endsAt: new Date(now.getTime() + (last - clock)) }
      }
    }
  }
  return null
}

/** The biggest discount Tebex is really giving, in whole percent. 0 when nothing is on sale. */
export function bestDiscount(products: Pick<Product, 'price'>[]): number {
  return products.reduce((best, { price }) => {
    const full = price.amount + price.discount
    return price.discount > 0 && full > 0 ? Math.max(best, Math.round((price.discount / full) * 100)) : best
  }, 0)
}

export function timeLeft(ms: number): string {
  const minutes = Math.max(0, Math.floor(ms / 60_000))
  const days = Math.floor(minutes / 1440)
  const hours = Math.floor((minutes % 1440) / 60)
  if (days > 0) return `${days}d ${hours}h`
  return hours > 0 ? `${hours}h ${minutes % 60}m` : `${minutes % 60}m`
}
