import { LinkButton } from '../components/ui/Button'
import { Notice } from '../components/ui/feedback'
import { CheckIcon, ExternalIcon } from '../components/ui/icons'
import { Container, PageHeader } from '../components/ui/layout'
import { site } from '../config/site'
import { guides } from '../content/docs'
import { usePageMeta } from '../hooks/usePageMeta'
import { formatPrice } from '../lib/format'
import { useBasket } from '../state/basket-context'
import { useCatalog } from '../state/catalog-context'

/**
 * Tebex returns customers here after payment (complete_url).
 * A success message is only shown when Tebex itself reports the basket as complete.
 */
export default function CheckoutCompletePage() {
  const basket = useBasket()
  usePageMeta('Order status')
  const { catalog } = useCatalog()
  const order = basket.completedBasket
  const purchasedGuides = (order?.packages ?? []).flatMap(
    (item) => guides.find((guide) => guide.id === catalog?.byId.get(item.id)?.content?.docsGuide) ?? [],
  )
  return (
    <>
      <PageHeader title={order ? 'Thank you for your order' : 'Order status'} />
      <Container className="py-12 sm:py-16">
        {basket.phase === 'restoring' ? (
          <p role="status" className="text-mist-400">
            Checking your order with Tebex…
          </p>
        ) : order ? (
          <div className="max-w-2xl">
            <div role="status" className="flex gap-4 rounded-lg border border-success-400/30 bg-success-400/[0.06] p-6">
              <CheckIcon size={24} className="mt-0.5 shrink-0 text-success-400" />
              <div>
                <p className="font-semibold text-white">Tebex has confirmed your payment.</p>
                <p className="mt-2 text-sm leading-relaxed text-mist-400">
                  A receipt has been sent by Tebex. Your scripts are granted to the Cfx.re account you logged in with
                  {order.username ? (
                    <>
                      {' '}
                      (<span className="text-mist-200">{order.username}</span>)
                    </>
                  ) : null}
                  .
                </p>
              </div>
            </div>
            <ul className="mt-8 divide-y divide-ink-700 rounded-lg border border-ink-700 bg-ink-900">
              {order.packages.map((item) => (
                <li key={item.id} className="flex justify-between gap-4 px-6 py-4 text-sm">
                  <span className="text-white">{item.name}</span>
                  <span className="tabular-nums text-mist-400">{formatPrice(item.in_basket?.price ?? 0, order.currency)}</span>
                </li>
              ))}
            </ul>
            <h2 className="mt-12 font-display text-2xl text-mist-50">What to do now</h2>
            <ol className="mt-5 list-decimal space-y-3 pl-5 leading-relaxed text-mist-300 marker:text-accent-400">
              <li>Open the Cfx.re Portal and log in with the same account.</li>
              <li>Find your purchase under granted assets and download it.</li>
              <li>Follow the install guide for what you bought.</li>
            </ol>
            <div className="mt-7 flex flex-wrap gap-3">
              <LinkButton to={site.links.cfxPortal}>
                Open the Cfx.re Portal
                <ExternalIcon size={16} />
              </LinkButton>
              {purchasedGuides.map((item) => (
                <LinkButton key={item.id} to={`/docs/${item.id}`} variant="secondary">
                  {item.title}
                  {' guide'}
                </LinkButton>
              ))}
              {purchasedGuides.length === 0 ? (
                <LinkButton to="/docs" variant="secondary">
                  Install guides
                </LinkButton>
              ) : null}
            </div>
          </div>
        ) : (
          <Notice
            title="We couldn’t confirm a completed order from this browser"
            className="max-w-2xl"
            actions={
              <>
                <LinkButton to="/basket">View basket</LinkButton>
                <LinkButton to="/docs/getting-started" variant="secondary">
                  How delivery works
                </LinkButton>
              </>
            }
          >
            <p>
              If you finished paying, Tebex emails your receipt and your scripts appear in the Cfx.re Portal under the account you logged in with. It
              can take a moment for a payment to be confirmed.
            </p>
          </Notice>
        )}
      </Container>
    </>
  )
}
