import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { PageBanner } from '@/components/PageBanner'

export default function NotFound() {
  return (
    <>
      <PageBanner word="Lost" />
      <Container className="mt-8 sm:mt-10">
        <div className="flex flex-col items-start">
          <p className="text-base font-semibold text-zinc-400 dark:text-zinc-500">
            404
          </p>
          <h1 className="font-display mt-4 text-4xl italic tracking-tight text-zinc-100 sm:text-5xl">
            Page not found
          </h1>
          <p className="mt-4 text-base text-zinc-600 dark:text-zinc-400">
            Sorry, we couldn’t find the page you’re looking for.
          </p>
          <Button href="/" className="mt-4">
            Go back home
          </Button>
        </div>
      </Container>
    </>
  )
}
