import { site } from '../../config/site'
import type { Price } from '../../lib/catalog'
import { formatPrice } from '../../lib/format'

export function PriceTag({ price, type, size = 'md' }: { price: Price; type: string; size?: 'md' | 'lg' }) {
  const free = price.amount === 0
  return (
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      <span className={`font-display tabular-nums text-white ${size === 'lg' ? 'text-5xl' : 'text-3xl'}`}>
        {free ? 'Free' : formatPrice(price.amount, price.currency)}
      </span>
      {free ? null : <span className="text-[11px] font-semibold text-mist-500">{price.currency}</span>}
      {type === 'subscription' ? (
        <span className="text-sm font-medium text-mist-400">
          {'/ '}
          {site.subscription.period}
        </span>
      ) : null}
      {price.discount > 0 ? (
        <>
          <s className="text-sm tabular-nums text-mist-400">{formatPrice(price.amount + price.discount, price.currency)}</s>
          <span className="rounded bg-accent-600/15 px-1.5 py-0.5 text-[11px] font-semibold text-accent-300">
          {'Save '}
          {formatPrice(price.discount, price.currency)}
          </span>
        </>
      ) : null}
    </div>
  )
}
