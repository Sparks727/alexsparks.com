import Image from 'next/image'

import skyImage from '../../public/cloud-ledge-hero/sky.webp'

const cloudMask = 'linear-gradient(to bottom, transparent 58%, black 82%)'

function Sky({ priority, style }) {
  return (
    <Image
      src={skyImage}
      alt=""
      fill
      priority={priority}
      sizes="100vw"
      className="object-cover object-bottom"
      style={style}
    />
  )
}

// The homepage hero's sky, cut down for inner pages. The word is decoration
// (hidden from assistive tech); each page still renders its own <h1> below.
// The negative margin pulls the sky up behind the 4rem-tall site header.
export function PageBanner({ word }) {
  return (
    <div
      aria-hidden="true"
      className="relative -mt-16 h-[clamp(17rem,42svh,25rem)] select-none overflow-hidden"
    >
      <Sky priority />
      <div className="absolute inset-0 sm:px-8">
        <div className="mx-auto h-full w-full max-w-7xl lg:px-8">
          <div className="relative h-full px-4 sm:px-8 lg:px-12">
            <div className="mx-auto flex h-full max-w-2xl items-end pb-24 sm:pb-[clamp(2.5rem,7svh,4.5rem)] lg:max-w-5xl">
              <span className="-ml-1 whitespace-nowrap font-display text-[clamp(4.75rem,15vw,11rem)] italic leading-[0.95] tracking-tight text-zinc-100">
                {word}
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* The same clouds again, in front, so the word sits down into them */}
      <Sky
        style={{ maskImage: cloudMask, WebkitMaskImage: cloudMask, opacity: 0.55 }}
      />
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-zinc-900 to-transparent" />
    </div>
  )
}
