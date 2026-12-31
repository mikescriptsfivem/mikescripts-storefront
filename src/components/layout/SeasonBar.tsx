import { lazy, Suspense, useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { useSeason } from '../../hooks/useSeason'
import { bestDiscount, timeLeft } from '../../lib/season'
import { readJson, writeJson } from '../../lib/storage'
import { useCatalog } from '../../state/catalog-context'
import { Container } from '../ui/layout'

const SeasonEffects = lazy(() => import('./SeasonEffects'))
const OFF_KEY = 'mikescripts.effects-off'

/** The seasonal bar and effect. The dates and texts are in src/config/seasons.ts. */
export function SeasonBar() {
  const active = useSeason()
  const { catalog, snapshotAt } = useCatalog()
  const { pathname } = useLocation()
  const [off, setOff] = useState(() => readJson<boolean>(OFF_KEY) === true)
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const glow = active?.season.glow
  useEffect(() => {
    if (!glow) return
    document.documentElement.style.setProperty('--season-glow', glow)
    return () => {
      document.documentElement.style.removeProperty('--season-glow')
    }
  }, [glow])
  if (!active) return null
  const { season, endsAt, now } = active
  const percent = catalog && !snapshotAt ? bestDiscount(catalog.products) : 0
  const text = percent > 0 ? season.sale : season.greeting
  const effect = (pathname === '/' || pathname === '/scripts') && !still
  return (
    <>
      {effect && !off ? (
        <Suspense fallback={null}>
          <SeasonEffects effect={season.effect} colors={season.colors} />
        </Suspense>
      ) : null}
      {text ? (
        <div style={{ background: season.bar, color: season.ink }}>
          <Container className="flex min-h-11 flex-wrap items-center justify-center gap-x-5 gap-y-1 py-2 text-[15px] font-semibold">
            <p className="font-display text-2xl">{text}</p>
            {percent > 0 ? (
              <>
                <p>
                  Up to {percent}% off. Ends in <span className="tabular-nums">{timeLeft(endsAt.getTime() - now)}</span>
                </p>
                <Link to="/scripts" className="underline underline-offset-4 hover:no-underline">
                  See the prices
                </Link>
              </>
            ) : null}
            {effect ? (
              <button
                type="button"
                className="text-[13px] font-medium underline-offset-4 opacity-80 hover:underline hover:opacity-100"
                onClick={() => {
                  writeJson(OFF_KEY, !off)
                  setOff(!off)
                }}
              >
                {off ? 'Effects on' : 'Effects off'}
              </button>
            ) : null}
          </Container>
        </div>
      ) : null}
    </>
  )
}
