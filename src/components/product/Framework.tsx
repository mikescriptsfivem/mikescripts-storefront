import { FRAMEWORKS, frameworkLabel, listFrameworks, type Framework } from '../../lib/frameworks'
import { useServer } from '../../state/server-context'
import { AlertIcon, CheckIcon } from '../ui/icons'

/** "What does your server run?" buttons. The choice is remembered and used on every page. */
export function FrameworkPicker({ label, size = 'md' }: { label: string; size?: 'md' | 'lg' }) {
  const { framework, setFramework } = useServer()
  return (
    <fieldset>
      <legend className={size === 'lg' ? 'text-lg font-bold text-white' : 'text-sm font-medium text-mist-300'}>{label}</legend>
      <div className={`mt-3 grid grid-cols-2 gap-2 ${size === 'lg' ? '' : 'sm:flex sm:flex-wrap'}`}>
        {FRAMEWORKS.map(({ id, label: name }) => {
          const selected = framework === id
          return (
            <button
              key={id}
              type="button"
              aria-pressed={selected}
              onClick={() => setFramework(selected ? null : id)}
              className={`cut inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold transition-colors ${size === 'lg' ? 'min-h-16 px-3 text-base' : 'min-h-11 px-4 text-sm'} ${selected ? 'bg-accent-400 text-ink-950' : 'bg-ink-600 text-white hover:bg-ink-500'}`}
            >
              {selected ? <CheckIcon size={18} className="shrink-0" /> : null}
              {name}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

/** One line saying whether a product fits the server picked in FrameworkPicker. */
export function WorksOn({ worksOn, className = '' }: { worksOn?: Framework[]; className?: string }) {
  const { framework } = useServer()
  if (!worksOn?.length) return null
  if (!framework) {
    const text = worksOn.includes('standalone') ? 'Works with or without a framework' : `For ${listFrameworks(worksOn)}`
    return <p className={`text-sm text-mist-400 ${className}`}>{text}</p>
  }
  return worksOn.includes(framework) ? (
    <p className={`flex items-center gap-1.5 text-sm font-medium text-success-400 ${className}`}>
      <CheckIcon size={16} className="shrink-0" />
      {framework === 'standalone' ? 'Works without a framework' : `Works on ${frameworkLabel(framework)}`}
    </p>
  ) : (
    <p className={`flex items-center gap-1.5 text-sm font-medium text-amber-300 ${className}`}>
      <AlertIcon size={16} className="shrink-0" />
      {'Needs '}
      {listFrameworks(worksOn)}
    </p>
  )
}
