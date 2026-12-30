import { site } from '../../config/site'
import { LinkButton } from '../ui/Button'
import { Container } from '../ui/layout'
import { Picture } from '../ui/Picture'

/** Preview of the next release (site.comingSoon). Links to the showcase page; nothing to buy yet. */
export function ComingSoon() {
  const { comingSoon } = site
  return comingSoon ? (
    <section aria-labelledby="coming-soon-heading" className="overflow-hidden border-t border-ink-700 bg-ink-900">
      <Container className="grid grid-cols-1 items-center gap-10 py-16 sm:py-20 lg:grid-cols-[1.5fr_1fr] lg:gap-14 lg:py-24">
        <Picture id={comingSoon.image} sizes="(min-width: 1024px) 60vw, 100vw" className="aspect-video h-full w-full rounded-md object-cover" />
        <div>
          <p className="text-base font-bold text-accent-300">Coming soon</p>
          <h2 id="coming-soon-heading" className="mt-3 font-display text-6xl text-white sm:text-7xl">
            {comingSoon.title}
          </h2>
          <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-mist-200">{comingSoon.text}</p>
          <div className="mt-7">
            <LinkButton to="/showcase" variant="secondary" size="lg">
              See the pictures
            </LinkButton>
          </div>
        </div>
      </Container>
    </section>
  ) : null
}
