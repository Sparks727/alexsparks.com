'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { ContainerInner, ContainerOuter } from '@/components/Container'
import skyImage from '../../public/cloud-ledge-hero/sky.webp'

const skyMask = 'linear-gradient(to bottom, transparent, black 65%)'

function NavLink({ href, children }) {
  return (
    <Link
      href={href}
      className="transition hover:text-teal-500 dark:hover:text-teal-400"
    >
      {children}
    </Link>
  )
}

export function Footer() {
  // The homepage is one full-screen hero with its own footer row
  if (usePathname() === '/') {
    return null
  }

  return (
    <footer className="relative mt-16 flex-none overflow-hidden pt-44 sm:pt-80">
      {/* Every page comes down to the clouds the homepage opens with */}
      <Image
        src={skyImage}
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-bottom opacity-90"
        style={{ maskImage: skyMask, WebkitMaskImage: skyMask }}
      />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-zinc-900 via-zinc-900/75 to-transparent" />
      <ContainerOuter className="relative">
        <div className="pb-12 pt-10">
          <ContainerInner>
            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm font-medium text-zinc-800 dark:text-zinc-200">
                <NavLink href="/about">About</NavLink>
                <NavLink href="/tools">Tools</NavLink>
                <NavLink href="/profilo">Profilo</NavLink>
                <NavLink href="/travel">Travel</NavLink>
              </div>
              <p className="text-sm text-zinc-300">
                &copy; {new Date().getFullYear()} Alex Sparks. All rights
                reserved.
              </p>
            </div>
          </ContainerInner>
        </div>
      </ContainerOuter>
    </footer>
  )
}
