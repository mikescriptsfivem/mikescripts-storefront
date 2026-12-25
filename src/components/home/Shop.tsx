import { useState } from 'react'
import { site } from '../../config/site'
import { fittingFirst } from '../../lib/catalog'
import { useCatalog } from '../../state/catalog-context'
import { useServer } from '../../state/server-context'
import { ProductGrid } from '../product/ProductCard'
import { StoreStatus } from '../StoreStatus'
import { LinkButton } from '../ui/Button'
import { LoadingGrid, Notice } from '../ui/feedback'
import { FilterTabs } from '../ui/FilterTabs'
import { DiscordIcon } from '../ui/icons'
import { Container } from '../ui/layout'

function WishlistCard() {
  return (
    <div className="cut flex h-full min-h-72 flex-col items-start justify-end bg-accent-400 p-6 text-ink-950 [--cut:22px]">
      <p className="font-display text-5xl">What’s your city missing?</p>
      <p className="mb-6 mt-4 font-medium leading-relaxed">Tell us what you’d want next. Police, buildings, vehicles, anything.</p>
      <LinkButton to={site.links.discord} className="!bg-ink-950 !text-white hover:!bg-ink-700">
        <DiscordIcon size={18} />
        Tell us on Discord
      </LinkButton>
    </div>
  )
}

export function Shop() {
  const { status, catalog } = useCatalog()
  const { framework } = useServer()
  const [slug, setSlug] = useState<string | null>(null)
  const products = (catalog?.products ?? []).filter((item) => item.content?.key !== site.subscription.productKey)
  const categories = catalog?.categories.filter((item) => products.some((product) => product.categoryId === item.id)) ?? []
  const selected = categories.find((item) => item.slug === slug)
  const inCategory = selected ? products.filter((item) => item.categoryId === selected.id) : products
  const shown = framework ? fittingFirst(inCategory, framework) : inCategory
  return (
    <section id="shop" aria-labelledby="shop-heading" className="scroll-mt-16 bg-ink-950 pb-[calc(5rem+4.5vw)] pt-20 sm:pt-24">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="shop-heading" className="font-display text-5xl text-white sm:text-6xl lg:text-7xl">
            The shop
          </h2>
          {categories.length > 1 ? (
            <FilterTabs
              label="Filter by category"
              options={[
                {
                  value: null,
                  label: 'All',
                },
                ...categories.map((item) => ({
                  value: item.slug,
                  label: item.name,
                })),
              ]}
              value={selected?.slug ?? null}
              onChange={setSlug}
            />
          ) : null}
        </div>
        <div className="mt-10">
          {status === 'loading' ? <LoadingGrid count={6} /> : null}
          {status === 'unconfigured' || status === 'error' ? <StoreStatus /> : null}
          {status === 'ready' && products.length === 0 ? (
            <Notice title="Nothing is listed yet">New releases appear here as soon as they are on sale.</Notice>
          ) : null}
          {shown.length > 0 ? <ProductGrid products={shown} extra={selected ? null : <WishlistCard />} /> : null}
        </div>
      </Container>
    </section>
  )
}
