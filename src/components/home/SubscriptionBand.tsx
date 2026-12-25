import { site } from '../../config/site'
import { productsByKey } from '../../lib/catalog'
import { formatPrice } from '../../lib/format'
import { useCatalog } from '../../state/catalog-context'
import { ProductTiles } from '../product/ProductTiles'
import { LinkButton } from '../ui/Button'
import { Container } from '../ui/layout'

export function SubscriptionBand() {
  const { catalog } = useCatalog()
  const { subscription } = site
  const product = catalog?.byContentKey.get(subscription.productKey)
  if (!catalog || !product) return null
  const included = productsByKey(catalog, subscription.includes)
  const separately = included.reduce((sum, item) => sum + item.price.amount, 0)
  return (
    <section aria-labelledby="subscription-heading" className="slant-both bg-accent-400 text-ink-950">
      <Container className="grid grid-cols-1 gap-12 py-20 sm:py-24 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <h2 id="subscription-heading" className="font-display text-6xl sm:text-7xl lg:text-8xl">
            Take the lot
          </h2>
          <p className="mt-5 max-w-[38ch] text-lg font-medium leading-relaxed">
            One subscription for the MikeScripts catalogue. New releases are yours as they’re added to it.
          </p>
          <p className="mt-8 flex flex-wrap items-baseline gap-x-3">
            <span className="font-display text-7xl tabular-nums sm:text-8xl">{formatPrice(product.price.amount, product.price.currency)}</span>
            <span className="text-lg font-bold">
              {product.price.currency}
              {' a '}
              {subscription.period}
            </span>
          </p>
          {separately > product.price.amount ? (
            <p className="mt-2 text-lg font-medium">
              {'Bought one by one, that’s '}
              {formatPrice(separately, product.price.currency)}. A subscription lasts while you’re subscribed; buying once is yours to keep.
            </p>
          ) : null}
          <LinkButton to={`/scripts/${product.slug}`} size="lg" className="mt-8 !bg-ink-950 !text-white hover:!bg-ink-700">
            See the subscription
          </LinkButton>
        </div>
        <div>
          <h3 className="text-lg font-bold">What’s in it today</h3>
          <div className="mt-4">
            <ProductTiles products={included} />
          </div>
        </div>
      </Container>
    </section>
  )
}
