import type { ReactNode } from 'react'
export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
}
interface PageHeaderProps {
  title: string
  description?: ReactNode
  /** Rendered above the title (e.g. a back link). */
  children?: ReactNode
  /** Rendered below the description (e.g. jump links). */
  footer?: ReactNode
}
/** Page header band used by inner pages. */
export function PageHeader({ title, description, children, footer }: PageHeaderProps) {
  return (
    <header data-season-area className="bg-black pb-12 pt-12 sm:pb-14 sm:pt-16">
      <Container>
        {children}
        <h1 className="max-w-5xl font-display text-6xl text-white sm:text-7xl lg:text-8xl">{title}</h1>
        {description ? <p className="mt-5 max-w-2xl text-base leading-relaxed text-mist-400 sm:text-lg">{description}</p> : null}
        {footer ? <div className="mt-8">{footer}</div> : null}
      </Container>
    </header>
  )
}
