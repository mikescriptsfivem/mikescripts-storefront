import { Link } from 'react-router'
import { brand } from '../../config/media'
import { site } from '../../config/site'
import { publicAsset } from '../../lib/url'
import { useCatalog } from '../../state/catalog-context'
import { DiscordIcon, ExternalIcon } from '../ui/icons'
import { Container } from '../ui/layout'
import { Brand } from './Brand'

interface FooterLink {
  label: string
  to: string
  external?: boolean
}

function FooterColumn({ title, links: items }: { title: string; links: FooterLink[] }) {
  return (
    <div>
      <h2 className="font-display text-2xl text-white">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item.label}>
            {item.external ? (
              <a
                href={item.to}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-mist-300 transition-colors hover:text-white"
              >
                {item.label}
                <ExternalIcon size={13} className="opacity-60" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : (
              <Link to={item.to} className="text-sm text-mist-300 transition-colors hover:text-white">
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Footer() {
  const { pages } = useCatalog()
  const { links } = site
  const shop: FooterLink[] = [
    {
      label: 'All products',
      to: '/scripts',
    },
    {
      label: 'Subscription',
      to: `/scripts/${site.subscription.slug}`,
    },
    {
      label: 'Picture gallery',
      to: '/showcase',
    },
  ]
  const support: FooterLink[] = [
    {
      label: 'Install guides',
      to: '/docs',
    },
    {
      label: 'Help',
      to: '/faq',
    },
    {
      label: 'Discord support',
      to: links.discord,
      external: true,
    },
    {
      label: 'Keymaster (Cfx.re Portal)',
      to: links.cfxPortal,
      external: true,
    },
  ]
  const legal: FooterLink[] = [
    ...pages.map((page) => ({
      label: page.title,
      to: `/pages/${page.slug}`,
    })),
    {
      label: 'Tebex checkout terms',
      to: links.tebexTerms,
      external: true,
    },
    {
      label: 'Privacy policy',
      to: links.tebexPrivacy,
      external: true,
    },
    {
      label: 'Impressum',
      to: links.tebexImpressum,
      external: true,
    },
  ]
  return (
    <footer className="relative isolate overflow-hidden border-t-8 border-accent-400 bg-black">
      <img
        src={publicAsset(brand.logoMark)}
        alt=""
        width={512}
        height={512}
        loading="lazy"
        className="pointer-events-none absolute -right-24 -top-24 -z-10 w-[640px] max-w-none opacity-[0.13]"
      />
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Brand />
            <p className="mt-5 text-sm leading-relaxed text-mist-400">{site.description}</p>
            <a
              href={links.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 cut bg-ink-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-ink-600"
            >
              <DiscordIcon size={18} />
              Join the Discord
            </a>
          </div>
          <FooterColumn title="Shop" links={shop} />
          <FooterColumn title="Support" links={support} />
          <FooterColumn title="Legal" links={legal} />
        </div>
        <div className="mt-14 space-y-3 border-t border-ink-700 pt-8 text-xs leading-relaxed text-mist-500">
          <p>
            Tebex Limited is the reseller and merchant of record for purchases made through this store. Checkout, payment and billing support are
            handled by Tebex.
          </p>
          <p>
            {'© '}
            {new Date().getFullYear()} {site.name}
            {'. All rights reserved. '}
            {site.name}
            {' is not affiliated with or endorsed by Rockstar Games, Take-Two Interactive or Cfx.re.'}
          </p>
        </div>
      </Container>
    </footer>
  )
}
