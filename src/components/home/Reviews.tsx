import { site } from '../../config/site'
import { Container } from '../ui/layout'
import { Picture } from '../ui/Picture'
import { Quote } from '../ui/Quote'

export function Reviews() {
  const [first, ...others] = site.reviews
  return first ? (
    <section aria-label="What server owners say" className="relative isolate overflow-hidden bg-black">
      <Picture id="store/wrecker" alt="" sizes="100vw" className="absolute inset-0 -z-20 h-full w-full object-cover object-[60%_center]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/55" />
      <Container className="py-24 sm:py-32">
        <div className="max-w-4xl">
          <Quote review={first} large />
        </div>
        {others.length > 0 ? (
          <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-10 border-t-4 border-accent-400 pt-10 md:grid-cols-3">
            {others.map((review) => (
              <Quote key={review.quote} review={review} />
            ))}
          </div>
        ) : null}
      </Container>
    </section>
  ) : null
}
