import { describe, expect, it } from 'vitest'
import { seasons, seasonTimeZone } from '../config/seasons'
import { activeSeason, bestDiscount, blackFriday, easter, thanksgiving, timeLeft } from './season'

const on = (iso: string) => activeSeason(seasons, new Date(iso), seasonTimeZone)?.season.id ?? null
const day = (value: number) => new Date(value).toISOString().slice(0, 10)

describe('promotion calendar', () => {
  it('finds the moving holidays', () => {
    expect([2027, 2028, 2029].map((year) => day(easter(year)))).toEqual(['2027-03-28', '2028-04-16', '2029-04-01'])
    expect([2026, 2027, 2028].map((year) => day(blackFriday(year)))).toEqual(['2026-11-27', '2027-11-26', '2028-11-24'])
    expect([2027, 2028].map((year) => day(thanksgiving(year)))).toEqual(['2027-10-11', '2028-10-09'])
  })

  it('runs each season on its dates', () => {
    expect(on('2026-12-31T15:00:00Z')).toBe('new-year')
    expect(on('2027-01-03T15:00:00Z')).toBe('new-year')
    expect(on('2027-01-06T15:00:00Z')).toBeNull()
    expect(on('2027-02-14T15:00:00Z')).toBe('valentines')
    expect(on('2027-03-28T15:00:00Z')).toBe('spring')
    expect(on('2027-03-17T15:00:00Z')).toBe('st-patricks')
    expect(on('2027-06-24T15:00:00Z')).toBe('st-jean')
    expect(on('2027-06-28T15:00:00Z')).toBe('summer')
    expect(on('2027-07-01T15:00:00Z')).toBe('canada-day')
    expect(on('2027-07-04T15:00:00Z')).toBe('independence-day')
    expect(on('2027-10-11T15:00:00Z')).toBe('thanksgiving')
    expect(on('2027-10-31T15:00:00Z')).toBe('halloween')
    expect(on('2027-11-29T15:00:00Z')).toBe('black-friday')
    expect(on('2027-12-25T15:00:00Z')).toBe('christmas')
  })

  it('starts and ends at midnight in Toronto', () => {
    expect(on('2027-02-11T04:59:00Z')).toBeNull()
    expect(on('2027-02-11T05:01:00Z')).toBe('valentines')
    expect(activeSeason(seasons, new Date('2027-01-01T12:00:00Z'), seasonTimeZone)?.endsAt.toISOString()).toBe('2027-01-05T05:00:00.000Z')
  })

  it('counts down to the end of the sale, not of the one-day look', () => {
    expect(activeSeason(seasons, new Date('2027-07-01T12:00:00Z'), seasonTimeZone)?.endsAt.toISOString()).toBe('2027-07-06T04:00:00.000Z')
  })

  it('reads the discount from the live prices only', () => {
    const price = (amount: number, discount: number) => ({ price: { amount, discount, base: amount, tax: 0, currency: 'USD' } })
    expect(bestDiscount([price(20, 0), price(0, 0)])).toBe(0)
    expect(bestDiscount([price(24, 6), price(45, 5)])).toBe(20)
  })

  it('writes the time left', () => {
    expect(timeLeft(90_000_000)).toBe('1d 1h')
    expect(timeLeft(3_900_000)).toBe('1h 5m')
  })
})
