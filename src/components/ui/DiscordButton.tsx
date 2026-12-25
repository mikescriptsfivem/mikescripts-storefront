import { site } from '../../config/site'
import { LinkButton } from './Button'
import type { ButtonSize, ButtonVariant } from './button-styles'
import { DiscordIcon } from './icons'

export function DiscordButton({ size = 'md', variant = 'secondary' }: { size?: ButtonSize; variant?: ButtonVariant }) {
  const { discord } = site.links
  return (
    <LinkButton to={discord} variant={variant} size={size}>
      <DiscordIcon size={16} />
      Get help on Discord
    </LinkButton>
  )
}
