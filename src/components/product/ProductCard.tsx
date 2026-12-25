import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { isNew, type Product } from '../../lib/catalog'
import { WorksOn } from './Framework'
import { PriceTag } from './PriceTag'
import { ProductImage } from './ProductImage'
import { PurchaseActions } from './PurchaseActions'

type HeadingLevel = 'h2' | 'h3'

export function ProductCard({
  product,
  priority = false,
  headingLevel: Heading = 'h3',
}: {
  product: Product
  priority?: boolean
  headingLevel?: HeadingLevel
}) {
  return (
    <article className="cut group relative flex h-full flex-col bg-ink-800 transition-colors [--cut:22px] hover:bg-ink-700">
      <div className="relative aspect-video overflow-hidden bg-black">
        <ProductImage
          product={product}
          preferLocal
          priority={priority}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {isNew(product) ? (
          <span className="absolute left-0 top-4 bg-accent-400 py-1.5 pl-4 pr-6 font-display text-lg !leading-none text-ink-950 [clip-path:polygon(0_0,100%_0,calc(100%-12px)_100%,0_100%)]">
            New
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col px-5 pt-5">
        <Heading className="font-display text-[1.9rem] text-white">
          <Link
            to={`/scripts/${product.slug}`}
            className="after:absolute after:inset-0 group-hover:text-accent-300 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-4 focus-visible:after:outline-white"
          >
            {product.title}
          </Link>
        </Heading>
        {product.content?.kind ? <p className="mt-1.5 text-[15px] font-semibold text-accent-300">{product.content.kind}</p> : null}
        <p className="mb-4 mt-3 line-clamp-3 text-[15px] leading-relaxed text-mist-200">{product.content?.tagline ?? product.summary}</p>
        <WorksOn worksOn={product.content?.worksOn} className="mb-5 mt-auto" />
      </div>
      <div className="flex min-h-[4.5rem] items-center justify-between gap-3 bg-ink-850 py-3 pl-5 pr-7">
        <PriceTag price={product.price} type={product.type} />
        <div className="relative z-10 shrink-0">
          <PurchaseActions product={product} compact />
        </div>
      </div>
    </article>
  )
}

export function ProductGrid({ products, headingLevel, extra }: { products: Product[]; headingLevel?: HeadingLevel; extra?: ReactNode }) {
  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product, index) => (
        <li key={product.ident}>
          <ProductCard product={product} priority={index < 3} headingLevel={headingLevel} />
        </li>
      ))}
      {extra ? <li>{extra}</li> : null}
    </ul>
  )
}
