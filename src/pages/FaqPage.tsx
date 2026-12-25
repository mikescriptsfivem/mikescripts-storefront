import { FaqList } from '../components/home/Faq'
import { LinkButton } from '../components/ui/Button'
import { DiscordButton } from '../components/ui/DiscordButton'
import { Container, PageHeader } from '../components/ui/layout'
import { usePageMeta } from '../hooks/usePageMeta'

export default function FaqPage() {
  usePageMeta('Help', 'Answers about buying, downloading, installing and updating MikeScripts FiveM resources.')
  return (
    <>
      <PageHeader
        title="Help"
        description="Most problems are solved by the install guide. If yours isn’t, bring us the details below and we can start on it right away."
      />
      <Container className="grid grid-cols-1 gap-14 py-14 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <section aria-labelledby="stuck-heading">
          <h2 id="stuck-heading" className="font-display text-2xl text-mist-50">
            Something isn’t working?
          </h2>
          <p className="mt-3 leading-relaxed text-mist-300">Copy these into your Discord message:</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-mist-300 marker:text-accent-400">
            <li>
              {'The product and its version, from '}
              <code className="text-mist-50">fxmanifest.lua</code>
            </li>
            <li>Your framework and its version</li>
            <li>Any red text from the server console and the F8 console</li>
            <li>What you did just before it happened</li>
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <DiscordButton variant="primary" />
            <LinkButton to="/docs" variant="secondary">
              Open the install guides
            </LinkButton>
          </div>
        </section>
        <section aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="mb-5 font-display text-2xl text-mist-50">
            Common questions
          </h2>
          <FaqList />
        </section>
      </Container>
    </>
  )
}
