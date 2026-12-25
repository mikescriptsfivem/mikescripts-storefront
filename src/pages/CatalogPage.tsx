import { useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { FrameworkPicker } from '../components/product/Framework'
import { ProductGrid } from '../components/product/ProductCard'
import { StoreStatus } from '../components/StoreStatus'
import { Button } from '../components/ui/Button'
import { LoadingGrid, Notice } from '../components/ui/feedback'
import { FilterTabs } from '../components/ui/FilterTabs'
import { ChevronDownIcon, SearchIcon } from '../components/ui/icons'
import { Container, PageHeader } from '../components/ui/layout'
import { usePageMeta } from '../hooks/usePageMeta'
import { SORT_OPTIONS, filterProducts, isSortKey, sortProducts } from '../lib/catalog'
import { pluralize } from '../lib/format'
import { useCatalog } from '../state/catalog-context'

export default function CatalogPage() {
  const { status, catalog } = useCatalog()
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const categorySlug = params.get('category')
  const sortParam = params.get('sort')
  const sort = isSortKey(sortParam) ? sortParam : 'featured'
  const category = categorySlug ? (catalog?.categoryBySlug.get(categorySlug) ?? null) : null
  usePageMeta(category ? category.name : 'Shop', 'Every MikeScripts script, vehicle and building for FiveM, with what each one needs to run.')
  const results = useMemo(
    () =>
      catalog
        ? sortProducts(
            filterProducts(catalog, {
              query,
              categoryId: category?.id ?? null,
            }),
            sort,
          )
        : [],
    [catalog, query, category, sort],
  )
  const update = (key: string, value: string | null) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, {
      replace: true,
      preventScrollReset: true,
    })
  }
  const filterCategories =
    catalog?.categories.filter((item) => item.productIdents.length > 0 || catalog.categories.some((child) => child.parentId === item.id)) ?? []
  return (
    <>
      <PageHeader title={category ? category.name : 'Shop'} footer={<FrameworkPicker label="What does your server run?" />} />
      <Container className="py-10 sm:py-12">
        {status === 'ready' && catalog ? (
          <>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative w-full lg:max-w-sm">
                <label htmlFor="catalog-search" className="sr-only">
                  Search scripts
                </label>
                <SearchIcon size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-mist-500" />
                <input
                  id="catalog-search"
                  type="search"
                  value={query}
                  onChange={(item) => update('q', item.target.value || null)}
                  placeholder="Search by name"
                  autoComplete="off"
                  className="h-11 w-full rounded-md border border-ink-600 bg-ink-900 pl-10 pr-3 text-sm text-white placeholder:text-mist-500 focus:border-accent-500 focus:outline-none focus:ring-1 focus:ring-accent-500"
                />
              </div>
              <div className="relative">
                <label htmlFor="catalog-sort" className="sr-only">
                  Sort scripts
                </label>
                <select
                  id="catalog-sort"
                  value={sort}
                  onChange={(item) => update('sort', item.target.value === 'featured' ? null : item.target.value)}
                  className="h-11 w-full appearance-none rounded-md border border-ink-600 bg-ink-900 pl-3 pr-10 text-sm text-white focus:border-accent-500 focus:outline-none focus:ring-1 focus:ring-accent-500 lg:w-56"
                >
                  {SORT_OPTIONS.map((item) => (
                    <option key={item.value} value={item.value}>
                      {'Sort: '}
                      {item.label}
                    </option>
                  ))}
                </select>
                <ChevronDownIcon size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-mist-500" />
              </div>
            </div>
            {filterCategories.length > 1 ? (
              <div className="mt-5">
                <FilterTabs
                  label="Filter by category"
                  options={[
                    {
                      value: null,
                      label: 'All',
                    },
                    ...filterCategories.map((item) => ({
                      value: item.slug,
                      label: item.name,
                    })),
                  ]}
                  value={category?.slug ?? null}
                  onChange={(item) => update('category', item)}
                />
              </div>
            ) : null}
            <p className="mt-8 text-sm text-mist-500" aria-live="polite">
              {pluralize(results.length, 'product')}
              {query ? ` matching “${query}”` : ''}
            </p>
            {categorySlug && !category ? (
              <Notice
                title="That category no longer exists"
                className="mt-6"
                actions={<Button onClick={() => update('category', null)}>Show all scripts</Button>}
              />
            ) : results.length === 0 ? (
              <Notice
                title="Nothing matches your search"
                className="mt-6"
                actions={
                  <Button
                    variant="secondary"
                    onClick={() =>
                      setParams(new URLSearchParams(), {
                        replace: true,
                      })
                    }
                  >
                    Clear search and filters
                  </Button>
                }
              >
                Try a shorter word, such as “tow” or “police”.
              </Notice>
            ) : (
              <div className="mt-6">
                <ProductGrid products={results} headingLevel="h2" />
              </div>
            )}
          </>
        ) : status === 'loading' ? (
          <LoadingGrid />
        ) : (
          <StoreStatus />
        )}
      </Container>
    </>
  )
}
