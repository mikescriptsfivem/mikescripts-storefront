import { env } from '../config/env'
import { useCatalog } from '../state/catalog-context'
import { UnblockHelp } from './UnblockHelp'
import { Button } from './ui/Button'
import { buttonClasses } from './ui/button-styles'
import { DiscordButton } from './ui/DiscordButton'
import { Notice } from './ui/feedback'

/** Shown wherever live Tebex data is needed but unavailable (not configured, offline or erroring). */
export function StoreStatus({ className = '' }: { className?: string }) {
  const { status, error, retry } = useCatalog()
  const discord = <DiscordButton />

  if (status === 'unconfigured') {
    return (
      <Notice title="The live catalogue is not connected yet" className={className} actions={discord}>
        {env.isDev ? (
          <p>
            Developer note: set <code className="text-mist-200">VITE_TEBEX_PUBLIC_TOKEN</code> in <code className="text-mist-200">.env.local</code>{' '}
            and restart the dev server. See README.md → “Connect Tebex”.
          </p>
        ) : (
          <p>The store will be back shortly. For help with an order, reach MikeScripts on Discord.</p>
        )}
      </Notice>
    )
  }

  if (status === 'error') {
    return (
      <Notice
        tone="error"
        title="We couldn’t load the scripts from Tebex"
        className={className}
        actions={
          <>
            <Button onClick={retry}>Try again</Button>
            {error?.kind === 'network' || error?.kind === 'timeout' ? <UnblockHelp className={buttonClasses('secondary')} /> : null}
            {discord}
          </>
        }
      >
        <p>{error?.message ?? 'Please try again in a moment.'}</p>
      </Notice>
    )
  }

  return null
}
