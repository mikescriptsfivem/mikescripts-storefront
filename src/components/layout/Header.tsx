import { useEffect, useState } from 'react'
import { NavLink } from 'react-router'
import { site } from '../../config/site'
import { useBasket } from '../../state/basket-context'
import { useCatalog } from '../../state/catalog-context'
import { BasketIcon, CloseIcon, DiscordIcon, MenuIcon, Spinner, UserIcon } from '../ui/icons'
import { Container } from '../ui/layout'
import { Brand } from './Brand'
import { SnapshotNotice } from './SnapshotNotice'

const NAV_ITEMS = [
  {
    to: '/scripts',
    label: 'Shop',
    end: true,
  },
  {
    to: `/scripts/${site.subscription.slug}`,
    label: 'Subscription',
    end: true,
  },
  {
    to: '/docs',
    label: 'Install guides',
    end: false,
  },
  {
    to: '/faq',
    label: 'Help',
    end: false,
  },
]

function AccountButton({ compact = false }: { compact?: boolean }) {
  const basket = useBasket()
  const { snapshotAt } = useCatalog()
  return !basket.enabled || snapshotAt ? null : basket.isAuthorized ? (
    <button
      type="button"
      onClick={basket.openDrawer}
      className="flex h-10 max-w-[180px] items-center gap-2 rounded-md px-3 text-sm font-medium text-mist-200 transition-colors hover:bg-white/5 hover:text-white"
      aria-label={`Logged in as ${basket.username ?? 'Tebex customer'}. Open basket`}
    >
      <UserIcon size={18} className="shrink-0 text-accent-400" />
      <span className="truncate">{basket.username}</span>
    </button>
  ) : (
    <button
      type="button"
      onClick={() => {
        basket.login()
      }}
      disabled={basket.isBusy}
      className={`flex h-10 items-center gap-2 rounded-md text-sm font-medium text-mist-200 transition-colors hover:bg-white/5 hover:text-white disabled:opacity-60 ${compact ? 'px-2.5' : 'px-3'}`}
    >
      {basket.phase === 'working' && !basket.pendingIdent ? <Spinner size={16} /> : <UserIcon size={18} />}
      <span className={compact ? 'sr-only sm:not-sr-only' : ''}>Log in</span>
    </button>
  )
}

function BasketButton() {
  const basket = useBasket()
  const { snapshotAt } = useCatalog()
  if (!basket.enabled || snapshotAt) return null
  const count = basket.itemCount
  return (
    <button
      type="button"
      onClick={basket.openDrawer}
      className="relative flex h-10 w-10 items-center justify-center rounded-md text-mist-200 transition-colors hover:bg-white/5 hover:text-white"
      aria-label={`Basket, ${count} ${count === 1 ? 'item' : 'items'}`}
    >
      <BasketIcon size={21} />
      {count > 0 ? (
        <span className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-accent-600 px-1 text-[11px] font-bold leading-none text-white">
          {count}
        </span>
      ) : null}
    </button>
  )
}

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `relative rounded-md px-3 py-2 text-[15px] font-semibold transition-colors ${isActive ? 'text-white after:absolute after:inset-x-3 after:-bottom-[16px] after:h-1 after:bg-accent-500' : 'text-mist-300 hover:text-white'}`

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => event.key === 'Escape' && setMenuOpen(false)
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])
  const closeMenu = () => setMenuOpen(false)
  return (
    <header className="sticky top-0 z-50 bg-black">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <Container className="flex h-[72px] items-center gap-4">
        <Brand onNavigate={closeMenu} />
        <nav aria-label="Main" className="ml-8 hidden items-center gap-2 whitespace-nowrap md:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <div className="hidden sm:block">
            <AccountButton />
          </div>
          <BasketButton />
          <button
            type="button"
            className="ml-1 flex h-10 w-10 items-center justify-center rounded-md text-mist-200 transition-colors hover:bg-white/5 hover:text-white md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((item) => !item)}
          >
            {menuOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </Container>
      <SnapshotNotice />
      {menuOpen ? (
        <div id="mobile-menu" className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-ink-700 bg-ink-950 md:hidden">
          <Container className="py-4">
            <nav aria-label="Mobile">
              <ul className="divide-y divide-ink-800">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      onClick={closeMenu}
                      className={({ isActive: event }) =>
                        `flex items-center justify-between py-4 font-display text-2xl ${event ? 'text-white' : 'text-mist-300'}`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
                <li>
                  <a
                    href={site.links.discord}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                    className="flex items-center gap-3 py-4 font-display text-2xl text-mist-300"
                  >
                    <DiscordIcon size={22} />
                    Discord support
                  </a>
                </li>
              </ul>
            </nav>
            <div className="mt-4 border-t border-ink-800 pt-4 sm:hidden">
              <AccountButton />
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  )
}
