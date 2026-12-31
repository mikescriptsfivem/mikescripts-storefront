import { useEffect, useState } from 'react'
import { seasons, seasonTimeZone } from '../config/seasons'
import { activeSeason, type ActiveSeason } from '../lib/season'

/** ?season=christmas shows a season before its date. */
function preview(): ActiveSeason | null {
  const id = new URLSearchParams(window.location.search).get('season')
  const season = id ? seasons.find((item) => item.id === id) : undefined
  return season ? { season, endsAt: new Date(Date.now() + 3 * 86_400_000) } : null
}

/** The season running now. Checked every half minute, so an open page changes by itself at midnight. */
export function useSeason(): (ActiveSeason & { now: number }) | null {
  const [fixed] = useState(preview)
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30_000)
    return () => window.clearInterval(timer)
  }, [])
  const active = fixed ?? activeSeason(seasons, new Date(now), seasonTimeZone)
  return active ? { ...active, now } : null
}
