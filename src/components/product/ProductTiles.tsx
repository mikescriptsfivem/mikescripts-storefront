import { Link } from 'react-router'
import type { Product } from '../../lib/catalog'
import { ProductImage } from './ProductImage'

export function ProductTiles({ products }: { products: Product[] }) {
  return (
    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {products.map((product) => (
        <li key={product.ident}>
          <Link to={`/scripts/${product.slug}`} className="cut flex h-20 items-center gap-4 bg-ink-950 text-white hover:text-accent-300">
            <ProductImage product={product} preferLocal sizes="112px" className="h-20 w-28 shrink-0 object-cover" />
            <span className="pr-4 font-display text-xl !leading-none">{product.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
