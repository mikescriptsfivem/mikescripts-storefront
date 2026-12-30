import { AfterCheckout } from '../components/home/AfterCheckout'
import { ComingSoon } from '../components/home/ComingSoon'
import { FaqList } from '../components/home/Faq'
import { Hero } from '../components/home/Hero'
import { PromiseBar } from '../components/home/PromiseBar'
import { Reviews } from '../components/home/Reviews'
import { Shop } from '../components/home/Shop'
import { Spotlight } from '../components/home/Spotlight'
import { SubscriptionBand } from '../components/home/SubscriptionBand'
import { DiscordButton } from '../components/ui/DiscordButton'
import { Container } from '../components/ui/layout'
import { usePageMeta } from '../hooks/usePageMeta'

export default function HomePage() {
  usePageMeta()
  return (
    <>
      <Hero />
      <PromiseBar />
      <Spotlight />
      <Shop />
      <ComingSoon />
      <SubscriptionBand />
      <AfterCheckout />
      <Reviews />
      <section aria-labelledby="questions-heading" className="bg-ink-800 py-20 sm:py-24">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <h2 id="questions-heading" className="font-display text-5xl text-white sm:text-6xl">
              Questions before you buy
            </h2>
            <p className="mb-7 mt-5 max-w-sm text-lg leading-relaxed text-mist-300">Still not sure it fits your server? Ask on Discord first.</p>
            <DiscordButton variant="primary" />
          </div>
          <FaqList />
        </Container>
      </section>
    </>
  )
}
