import type { Review } from '../../config/site'

export function Quote({ review, large = false }: { review: Review; large?: boolean }) {
  return (
    <figure>
      <blockquote className={large ? 'font-display text-5xl text-white sm:text-6xl lg:text-7xl' : 'text-lg font-medium leading-snug text-white'}>
        “{review.quote}”
      </blockquote>
      <figcaption className="mt-4 text-[15px] text-mist-200">
        <span className="font-bold text-accent-300">{review.author}</span>
        {review.server ? `, ${review.server}` : ''}
      </figcaption>
    </figure>
  )
}
