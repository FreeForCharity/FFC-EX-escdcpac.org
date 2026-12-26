'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { navLinks } from '@/data/committee'

/** The path without a trailing slash, so '/about/' and '/about' match. */
function tidy(path: string | null): string {
  return (path ?? '/').replace(/\/+$/, '') || '/'
}

const SiteHeader: React.FC = () => {
  const [open, setOpen] = useState(false)
  const current = tidy(usePathname())
  const close = () => setOpen(false)

  return (
    <header className="aria-font sticky top-0 z-40 border-b border-[#b9cfd9] bg-white">
      <div className="mx-auto flex max-w-[1080px] items-center justify-between gap-4 px-5 py-3">
        <Link href="/" onClick={close} className="flex items-center gap-3 leading-tight">
          <svg viewBox="0 0 40 40" className="h-10 w-10 flex-shrink-0" aria-hidden="true">
            <path d="M0 0h20v20H0z" fill="#2a6682" />
            <path d="M20 0h20v20H20z" fill="#f5c045" />
            <path d="M0 20h20v20H0z" fill="#f58629" />
            <path d="M20 20h20v20H20z" fill="#cfe3ec" />
            <circle cx="20" cy="20" r="10" fill="#ffffff" />
          </svg>
          <span>
            <span className="block text-[17px] font-[700] text-[#173f51]">
              Parents Advisory Committee
            </span>
            <span className="block text-[13px] text-[#3d525c]">Easterseals CDC, State College</span>
          </span>
        </Link>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(!open)}
          className="rounded-md border-2 border-[#2a6682] px-3 py-2 text-[15px] font-[600] text-[#1f5268] lg:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map(({ label, path }) => (
              <li key={path}>
                <Link
                  href={path}
                  aria-current={current === path ? 'page' : undefined}
                  className={`block border-b-[3px] px-3 py-2 text-[15px] font-[600] text-[#1f5268] hover:border-[#f58629] ${
                    current === path ? 'border-[#f58629]' : 'border-transparent'
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <nav
        id="site-menu"
        aria-label="Main, small screens"
        hidden={!open}
        className="border-t border-[#b9cfd9] px-5 pb-4 lg:hidden"
      >
        <ul>
          {navLinks.map(({ label, path }) => (
            <li key={path} className="border-b border-[#dbe7ec] last:border-b-0">
              <Link
                href={path}
                onClick={close}
                aria-current={current === path ? 'page' : undefined}
                className={`block py-3 text-[17px] font-[600] text-[#1f5268] ${
                  current === path ? 'underline underline-offset-4' : ''
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default SiteHeader
