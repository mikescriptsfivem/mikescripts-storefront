import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import { site } from '../../config/site'
import { worksOnFramework } from '../../lib/catalog'
import { frameworkLabel } from '../../lib/frameworks'
import { useCatalog } from '../../state/catalog-context'
import { useServer } from '../../state/server-context'
import { FrameworkPicker } from '../product/Framework'
import { Container } from '../ui/layout'
import { Picture } from '../ui/Picture'

/** Position in the entrance animation (see .hero-line and .hero-panel in index.css). */
const order = (index: number) => ({ '--i': index }) as CSSProperties

export function Hero() {
  const { hero, departments } = site
  const { framework } = useServer()
  const { catalog } = useCatalog()
  const rated = catalog?.products.filter((item) => item.content?.worksOn) ?? []
  const fitting = framework ? rated.filter((item) => worksOnFramework(item, framework)).length : 0
  return (
    <section className="season-glow overflow-hidden bg-black">
      <div data-season-area>
      <Container className="grid grid-cols-1 items-end gap-x-16 gap-y-10 pb-12 pt-12 sm:pt-16 lg:grid-cols-[1.35fr_1fr] lg:pb-14">
        <div>
          <h1 className="font-display text-[clamp(3.75rem,9vw,8.25rem)] !leading-[0.84] text-white">
            {hero.headline.split('\n').map((item, index) => (
              <span key={item} className="hero-line" style={order(index)}>
                <span>{item} </span>
              </span>
            ))}
          </h1>
          <p className="mt-8 max-w-[44ch] text-lg leading-relaxed text-mist-200">{hero.text}</p>
        </div>
        <div className="flex flex-col justify-end lg:self-stretch">
          {/* Fills the space above the buttons and stands on their top edge (label line plus its gap is 40px). */}
          <div aria-hidden="true" className="pointer-events-none relative -mb-10 -mt-12 hidden min-h-0 flex-1 lg:block">
            <Picture
              id="store/pilot"
              alt=""
              priority
              className="absolute bottom-0 right-0 h-full max-h-[424px] w-auto max-w-[12vw] object-contain object-right-bottom xl:max-w-[272px]"
            />
          </div>
          <FrameworkPicker label="What does your server run?" size="lg" />
          <p className="mt-4 min-h-6 text-[15px] text-mist-200" aria-live="polite">
            {framework && rated.length > 0 ? (
              <>
                {fitting}
                {' of '}
                {rated.length}
                {' products work '}
                {framework === 'standalone' ? 'without a framework' : `on ${frameworkLabel(framework)}`}.{' '}
                <a href="#shop" className="font-semibold text-accent-300 underline underline-offset-4 hover:text-white">
                  See them
                </a>
              </>
            ) : (
              'Pick one and every product tells you if it fits.'
            )}
          </p>
        </div>
      </Container>
      </div>
      <nav aria-label="Shop by department" className="overflow-hidden">
        <ul className="grid grid-cols-2 gap-1 md:-mx-[4vw] md:flex md:gap-0">
          {departments.map((item, index) => (
            <li
              key={item.category}
              style={order(index)}
              className="hero-panel group relative h-52 sm:h-64 md:-mx-[2.6vw] md:h-[min(56vh,520px)] md:flex-1"
            >
              <Link
                to={`/scripts?category=${item.category}`}
                className="absolute inset-0 block overflow-hidden bg-ink-850 focus-visible:outline-none md:[clip-path:polygon(24%_0,100%_0,76%_100%,0_100%)]"
              >
                <Picture
                  id={item.image}
                  alt=""
                  priority
                  sizes="(min-width: 768px) 34vw, 50vw"
                  style={{
                    objectPosition: item.position,
                  }}
                  className="h-full w-full object-cover brightness-110 transition duration-500 group-focus-within:scale-105 group-focus-within:brightness-150 group-hover:scale-105 group-hover:brightness-150"
                />
                <span aria-hidden="true" className="hero-beacon absolute inset-0" />
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 to-transparent" />
                <span
                  className={`absolute bottom-4 left-4 whitespace-pre-line font-display text-3xl text-white decoration-accent-400 decoration-4 underline-offset-8 group-focus-within:underline group-hover:underline sm:text-4xl md:bottom-7 lg:text-5xl ${index === 0 ? 'md:left-[24%]' : 'md:left-[15%]'}`}
                >
                  {item.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  )
}
