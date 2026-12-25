import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { FRAMEWORKS, type Framework } from '../lib/frameworks'
import { readJson, removeKey, writeJson } from '../lib/storage'
import { ServerContext } from './server-context'
const STORAGE_KEY = 'mikescripts.framework'
function savedFramework(): Framework | null {
  const saved = readJson<string>(STORAGE_KEY)
  return FRAMEWORKS.find((item) => item.id === saved)?.id ?? null
}
/** Remembers which framework the visitor's server runs, so every product can say whether it fits. */
export function ServerProvider({ children }: { children: ReactNode }) {
  const [framework, setChoice] = useState(savedFramework)
  const setFramework = useCallback((next: Framework | null) => {
    if (next) writeJson(STORAGE_KEY, next)
    else removeKey(STORAGE_KEY)
    setChoice(next)
  }, [])
  const value = useMemo(() => ({ framework, setFramework }), [framework, setFramework])
  return <ServerContext.Provider value={value}>{children}</ServerContext.Provider>
}
