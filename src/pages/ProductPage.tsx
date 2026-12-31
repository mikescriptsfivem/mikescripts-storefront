import { useMemo, type ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { FrameworkPicker, WorksOn } from '../components/product/Framework'
import { PriceTag } from '../components/product/PriceTag'
import { ProductGrid } from '../components/product/ProductCard'
import { ProductGallery } from '../components/product/ProductGallery'
import { ProductTiles } from '../components/product/ProductTiles'
import { PurchaseActions } from '../components/product/PurchaseActions'
import { StickyBuyBar } from '../components/product/StickyBuyBar'
import { StoreStatus } from '../components/StoreStatus'
import { LinkButton } from '../components/ui/Button'
import { DiscordButton } from '../components/ui/DiscordButton'
import { Skeleton } from '../components/ui/feedback'
import { BookIcon, CheckIcon } from '../components/ui/icons'
import { Container } from '../components/ui/layout'
import { Picture } from '../components/ui/Picture'
import { Quote } from '../components/ui/Quote'
import { RichText } from '../components/ui/RichText'
import { site } from '../config/site'
import { guides } from '../content/docs'
import { usePageMeta } from '../hooks/usePageMeta'
import { productsByKey, relatedProducts, worksOnFramework, type Product } from '../lib/catalog'
import { truncate } from '../lib/html'
import { enhanceDescription } from '../lib/enhance-description'
import { mediaSources } from '../lib/media'
import { sanitizeHtml } from '../lib/sanitize'
import { publicAsset, youtubeId } from '../lib/url'
import { useBasket } from '../state/basket-context'
import { useCatalog } from '../state/catalog-context'
import { useServer } from '../state/server-context'
import NotFoundPage from './NotFoundPage'

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`${id}-heading`} className="scroll-mt-24 border-t border-ink-600 py-12 first:border-t-0 first:pt-0">
      <h2 id={`${id}-heading`} className="font-display text-4xl text-white sm:text-5xl">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  )
}

function SideList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="font-display text-2xl text-white">{title}</h2>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-mist-300 marker:text-mist-500">
        {items.map((item) => (
          <li key={item}>
            <RichText text={item} />
          </li>
        ))}
      </ul>
    </div>
  )
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-base leading-relaxed text-mist-200">
          <CheckIcon size={18} className="mt-1 shrink-0 text-accent-400" />
          {item}
        </li>
      ))}
    </ul>
  )
}

function ProductView({ product }: { product: Product }) {
  const { catalog, snapshotAt } = useCatalog()
  const basket = useBasket()
  const { framework } = useServer()
  const content = product.content
  const description = useMemo(() => enhanceDescription(sanitizeHtml(product.descriptionHtml)), [product.descriptionHtml])
  const videoId = content?.video?.youtubeId ?? youtubeId(product.videoUrl)
  const related = catalog ? relatedProducts(catalog, product) : []
  const guide = content?.docsGuide ? guides.find((item) => item.id === content.docsGuide) : undefined
  const category = catalog?.categoryById.get(product.categoryId)
  usePageMeta(content?.kind ? `${product.title}: ${content.kind}` : product.title, truncate(product.summary, 160))
  const reviews = site.reviews.filter((item) => content && item.products?.includes(content.key))
  const required = content?.requirements?.required ?? []
  return (
    <>
      <div className="bg-black pb-16 sm:pb-20">
        <Container className="pt-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-mist-400">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to="/scripts" className="hover:text-mist-50">
                  Shop
                </Link>
              </li>
              {category ? (
                <>
                  <li aria-hidden="true">/</li>
                  <li>
                    <Link to={`/scripts?category=${encodeURIComponent(category.slug)}`} className="hover:text-mist-50">
                      {category.name}
                    </Link>
                  </li>
                </>
              ) : null}
            </ol>
          </nav>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
            <div className="min-w-0">
              <ProductGallery product={product} />
            </div>
            <div>
              <h1 className="font-display text-5xl text-white sm:text-6xl">{product.title}</h1>
              {content?.kind ? <p className="mt-2 text-xl font-semibold text-accent-300">{content.kind}</p> : null}
              {content?.tagline ? <p className="mt-4 text-lg leading-relaxed text-mist-300">{content.tagline}</p> : null}
              <div className="mt-6">
                <PriceTag price={product.price} type={product.type} size="lg" />
                {product.type !== 'subscription' && product.price.amount > 0 ? (
                  <p className="mt-1 text-sm text-mist-400">One payment. Updates included.</p>
                ) : null}
              </div>
              {content?.worksOn ? (
                <div className="cut mt-6 bg-ink-800 p-5 pb-6">
                  <WorksOn worksOn={content.worksOn} className="mb-4 text-base" />
                  {framework && !worksOnFramework(product, framework) ? (
                    <p className="-mt-2 mb-4 text-sm leading-relaxed text-mist-300">
                      It won’t run on the server you picked. Ask us before you buy if you’re planning to switch.
                    </p>
                  ) : null}
                  <FrameworkPicker label={framework ? 'Your server runs' : 'Check it against your server'} />
                </div>
              ) : null}
              {required.length > 0 ? (
                <div className="mt-6">
                  <h2 className="font-display text-2xl text-white">You’ll need</h2>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] leading-relaxed text-mist-300 marker:text-mist-500">
                    {required.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
              <div id="buy" className="mt-7">
                <PurchaseActions product={product} />
              </div>
              <ul className="mt-5 space-y-2 text-sm leading-relaxed text-mist-400">
                {!basket.isAuthorized && !product.requiresInput && !snapshotAt ? (
                  <li>You’ll log in with Cfx.re first, so it reaches the right account.</li>
                ) : null}
                <li>Tebex handles the payment and shows the final price with any tax.</li>
              </ul>
            </div>
          </div>
        </Container>
      </div>
      <div className="bg-ink-800">
        <Container className="py-16 sm:py-20">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
            <div className="min-w-0">
              {videoId ? (
                <Section id="video" title="See it in use">
                  <div className="aspect-video overflow-hidden rounded-sm">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`}
                      title={content?.video?.title ?? `${product.title} video`}
                      loading="lazy"
                      allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full"
                    />
                  </div>
                </Section>
              ) : content?.videoFile ? (
                <Section id="video" title="See it in use">
                  <video
                    controls
                    preload="none"
                    playsInline
                    poster={mediaSources(content.videoFile.poster).src}
                    aria-label={content.videoFile.title}
                    className="aspect-video w-full rounded-sm bg-black"
                  >
                    <source src={publicAsset(content.videoFile.file)} type="video/mp4" />
                  </video>
                  {content.videoFile.note ? <p className="mt-3 text-sm leading-relaxed text-mist-400">{content.videoFile.note}</p> : null}
                </Section>
              ) : null}
              {content?.highlights?.length ? (
                <Section id="highlights" title={product.type === 'subscription' ? 'What you get' : 'What your players can do'}>
                  <CheckList items={content.highlights} />
                </Section>
              ) : null}
              {catalog && content?.key === site.subscription.productKey ? (
                <Section id="contents" title="What’s in it today">
                  <ProductTiles products={productsByKey(catalog, site.subscription.includes)} />
                </Section>
              ) : null}
              {content?.features?.length ? (
                <Section id="features" title="In detail">
                  <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
                    {content.features.map((item) => (
                      <div key={item.title}>
                        <h3 className="mb-3 font-semibold text-mist-50">{item.title}</h3>
                        <CheckList items={item.items} />
                      </div>
                    ))}
                  </div>
                </Section>
              ) : null}
              {content?.includes?.length ? (
                <Section id="included" title="Included in this package">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {content.includes.map((item) => (
                      <article key={item.title} className="overflow-hidden rounded-lg border border-ink-700 bg-ink-900">
                        {item.image ? (
                          <Picture id={item.image} sizes="(min-width: 1024px) 24rem, 100vw" className="aspect-[16/9] w-full object-cover" />
                        ) : null}
                        <div className="p-5">
                          <h3 className="font-display text-xl text-white">{item.title}</h3>
                          <p className="mt-2 text-sm leading-relaxed text-mist-400">{item.summary}</p>
                          {item.highlights?.length ? (
                            <div className="mt-4">
                              <CheckList items={item.highlights} />
                            </div>
                          ) : null}
                          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                            {item.docsGuide ? (
                              <Link to={`/docs/${item.docsGuide}`} className="text-accent-400 hover:text-accent-300">
                                {item.title}
                                {' guide'}
                              </Link>
                            ) : null}
                            {item.showcase ? (
                              <Link to={`/showcase#${item.showcase}`} className="text-accent-400 hover:text-accent-300">
                                Gallery
                              </Link>
                            ) : null}
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </Section>
              ) : null}
              {description ? (
                <Section id="overview" title="Full description">
                  <div
                    className="prose-store max-w-3xl"
                    dangerouslySetInnerHTML={{
                      __html: description,
                    }}
                  />
                </Section>
              ) : null}
              {content?.changelog?.length ? (
                <Section id="changelog" title="Changelog">
                  <ol className="space-y-8">
                    {content.changelog.map((item) => (
                      <li key={item.version}>
                        <p className="flex items-baseline gap-3">
                          <span className="font-display text-xl text-white">v{item.version}</span>
                          {item.date ? <span className="text-sm text-mist-500">{item.date}</span> : null}
                        </p>
                        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-mist-400 marker:text-accent-500">
                          {item.notes.map((note) => (
                            <li key={note}>{note}</li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ol>
                </Section>
              ) : null}
            </div>
            <aside className="space-y-10">
              {content?.editable?.length ? <SideList title="What you can change" items={content.editable} /> : null}
              {content?.requirements?.optional?.length ? <SideList title="Works with, if you have it" items={content.requirements.optional} /> : null}
              {guide || content?.documentationUrl ? (
                <div>
                  <h2 className="font-display text-2xl text-white">Read the install guide first</h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-mist-300">
                    It’s open to everyone, so you can see the whole setup before you buy.
                  </p>
                  <LinkButton to={guide ? `/docs/${guide.id}` : (content?.documentationUrl ?? '/docs')} variant="secondary" className="mt-4">
                    <BookIcon size={18} />
                    Open the guide
                  </LinkButton>
                </div>
              ) : null}
              {reviews.length > 0 ? (
                <div className="space-y-6 border-t border-ink-600 pt-8">
                  {reviews.map((item) => (
                    <Quote key={item.quote} review={item} />
                  ))}
                </div>
              ) : null}
              <div className="border-t border-ink-600 pt-8">
                <h2 className="font-display text-2xl text-white">Not sure about something?</h2>
                <p className="mb-4 mt-2 text-[15px] leading-relaxed text-mist-300">Tell us what your server runs and what you want it to do.</p>
                <DiscordButton />
              </div>
            </aside>
          </div>
        </Container>
      </div>
      <StickyBuyBar product={product} watchId="buy" />
      {related.length > 0 ? (
        <section aria-labelledby="related-heading" className="bg-ink-950 py-20">
          <Container>
            <h2 id="related-heading" className="font-display text-5xl text-white sm:text-6xl">
              You might also want
            </h2>
            <div className="mt-8">
              <ProductGrid products={related} />
            </div>
          </Container>
        </section>
      ) : null}
    </>
  )
}

export default function ProductPage() {
  const { slug = '' } = useParams()
  const { status, catalog } = useCatalog()
  if (status === 'ready' && catalog) {
    const product = catalog.bySlug.get(slug) ?? catalog.byIdent.get(slug) ?? catalog.byId.get(Number(slug))
    return product ? (
      <ProductView key={product.ident} product={product} />
    ) : (
      <NotFoundPage title="Script not found" text="This script is not available on the store right now. It may have been renamed or removed." />
    )
  }
  return (
    <Container className="pb-24 pt-12">
      {status === 'loading' ? (
        <div role="status" className="grid grid-cols-1 gap-10 lg:grid-cols-[1.45fr_1fr]">
          <span className="sr-only">Loading script…</span>
          <Skeleton className="aspect-[16/9] rounded-lg" />
          <div className="space-y-4">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-10 w-40" />
            <Skeleton className="h-13 w-full" />
          </div>
        </div>
      ) : (
        <StoreStatus />
      )}
    </Container>
  )
}
