import { Container } from '@/components/Container'
import { PageBanner } from '@/components/PageBanner'

export function SimpleLayout({ word, title, intro, children }) {
  return (
    <>
      <PageBanner word={word} />
      <Container className="mt-8 sm:mt-10">
        <header className="max-w-2xl">
          <h1 className="font-display text-4xl italic tracking-tight text-zinc-100 sm:text-5xl">
            {title}
          </h1>
          <p className="mt-6 text-base text-zinc-400">{intro}</p>
        </header>
        {children && <div className="mt-16 sm:mt-20">{children}</div>}
      </Container>
    </>
  )
}
