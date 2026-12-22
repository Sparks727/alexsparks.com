// Bright around the word, faint by the time they reach body text
const starMask =
  'linear-gradient(to bottom, black 16rem, rgb(0 0 0 / 0.3) 27rem, transparent)'

// Black space at the top of the page, easing into the navy the footer's clouds
// sit in. Fills Layout's wrapper, behind the header, content and footer.
function Space() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,#000,#04060c_40rem,#0e1526)]"
    >
      <div
        className="absolute inset-x-0 top-0 h-[60rem] max-h-full"
        style={{ maskImage: starMask, WebkitMaskImage: starMask }}
      >
        <div className="absolute inset-0 bg-[url(/space/stars.svg)]" />
        <div className="absolute inset-0 animate-twinkle bg-[url(/space/stars-bright.svg)] motion-reduce:animate-none" />
      </div>
    </div>
  )
}

// Opens the inner pages. The word is decoration (hidden from assistive tech);
// each page still renders its own <h1> below.
export function PageBanner({ word }) {
  return (
    <>
      <Space />
      <div aria-hidden="true" className="select-none sm:px-8">
        <div className="mx-auto w-full max-w-7xl lg:px-8">
          <div className="px-4 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-2xl pb-6 pt-20 sm:pb-8 sm:pt-24 lg:max-w-5xl">
              <span className="-ml-1 block whitespace-nowrap font-display text-[clamp(4.75rem,15vw,11rem)] italic leading-[0.95] tracking-tight text-zinc-100">
                {word}
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
