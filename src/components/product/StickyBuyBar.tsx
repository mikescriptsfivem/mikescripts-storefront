import { useEffect, useState } from 'react'
import type { Product } from '../../lib/catalog'
import { useBasket } from '../../state/basket-context'
import { PriceTag } from './PriceTag'
import { PurchaseActions } from './PurchaseActions'

/** Price and buy button that stay on screen once the main buy buttons scroll away (phones). */
export function StickyBuyBar({ product, watchId }: { product: Product; watchId: string }) {
  const { enabled } = useBasket()
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const target = document.getElementById(watchId)
    if (!target || typeof IntersectionObserver > 'u') return
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry?.isIntersecting))
    observer.observe(target)
    return () => observer.disconnect()
  }, [watchId])
  return !enabled || !visible ? null : (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-ink-600 bg-ink-900 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
      <PriceTag price={product.price} type={product.type} />
      <PurchaseActions product={product} compact />
    </div>
  )
}
