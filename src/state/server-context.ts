import { createContext, useContext } from 'react'
import type { Framework } from '../lib/frameworks'
export interface ServerValue {
  framework: Framework | null
  setFramework: (framework: Framework | null) => void
}
export const ServerContext = createContext<ServerValue | null>(null)
export function useServer(): ServerValue {
  const value = useContext(ServerContext)
  if (!value) throw new Error('useServer must be used inside <ServerProvider>')
  return value
}
