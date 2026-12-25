import { site } from '../../config/site'
import { isNew } from '../../lib/catalog'
import { useCatalog } from '../../state/catalog-context'
import { WorksOn } from '../product/Framework'
import { PriceTag } from '../product/PriceTag'
import { LinkButton } from '../ui/Button'
import { Container } from '../ui/layout'
import { Picture } from '../ui/Picture'

/** Large section for the product in site.spotlight. Hidden unless it is live on Tebex. */
export function Spotlight() {
  const { catalog } = useCatalog()
  const { spotlight } = site
  const product = catalog?.byContentKey.get(spotlight.productKey)
  return product ? (
    <section aria-labelledby="spotlight-heading" className="overflow-hidden bg-ink-800">
      <Container className="grid grid-cols-1 items-center gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_1.5fr] lg:gap-14 lg:py-24">
        <div>
          <p className="text-base font-bold text-accent-300">
            {isNew(product) ? 'Just released: ' : ''}
            {product.title}
            {product.content?.kind ? `, ${product.content.kind.toLowerCase()}` : ''}
          </p>
          <h2 id="spotlight-heading" className="mt-3 whitespace-pre-line font-display text-6xl text-white sm:text-7xl xl:text-8xl">
            {spotlight.headline}
          </h2>
          <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-mist-200">{product.summary}</p>
          <WorksOn worksOn={product.content?.worksOn} className="mt-5" />
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            <LinkButton to={`/scripts/${product.slug}`} size="lg">
              {'See '}
              {product.title}
            </LinkButton>
            <PriceTag price={product.price} type={product.type} size="lg" />
          </div>
        </div>
        <div className="haul-in cut [--cut:56px] lg:-mr-[max(2rem,calc((100vw-1320px)/2+2rem))]">
          <Picture id={spotlight.image} sizes="(min-width: 1024px) 60vw, 100vw" className="aspect-video h-full w-full object-cover" />
        </div>
      </Container>
    </section>
  ) : null
}
