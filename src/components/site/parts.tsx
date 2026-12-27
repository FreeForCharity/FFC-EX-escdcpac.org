import React from 'react'
import Link from 'next/link'

/** Shared building blocks for this site's own pages. */

const container = 'mx-auto max-w-[1080px] px-5'

export function OutsideLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-[600] text-[#1f5268] underline underline-offset-4 hover:no-underline"
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

export function SiteLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="font-[600] text-[#1f5268] underline underline-offset-4 hover:no-underline"
    >
      {children}
    </Link>
  )
}

export function PhoneLink({ phone }: { phone: { display: string; tel: string } }) {
  return (
    <a
      href={`tel:${phone.tel}`}
      className="whitespace-nowrap font-[600] text-[#1f5268] underline underline-offset-4 hover:no-underline"
    >
      {phone.display}
    </a>
  )
}

export function ButtonLink({
  href,
  children,
  quiet = false,
}: {
  href: string
  children: React.ReactNode
  quiet?: boolean
}) {
  return (
    <Link
      href={href}
      className={`inline-block rounded-md border-2 border-[#2a6682] px-5 py-3 font-[600] transition-colors ${
        quiet
          ? 'bg-white text-[#1f5268] hover:bg-[#eaf3f7]'
          : 'bg-[#2a6682] text-white hover:bg-[#1f5268]'
      }`}
    >
      {children}
    </Link>
  )
}

export function Page({
  title,
  intro,
  children,
}: {
  title: string
  intro: string
  children: React.ReactNode
}) {
  return (
    <main id="main-content" className="aria-font text-[17px] leading-[1.65] text-[#1d2b33]">
      <div className="border-b-[6px] border-[#f5c045] bg-[#eaf3f7]">
        <div className={`${container} py-10 md:py-14`}>
          <h1 className="font-serif-display text-[38px] font-[600] leading-[1.1] text-[#173f51] md:text-[50px]">
            {title}
          </h1>
          <p className="mt-4 max-w-[680px] text-[19px]">{intro}</p>
        </div>
      </div>
      {children}
    </main>
  )
}

export function Section({
  title,
  id,
  tinted = false,
  children,
}: {
  title: string
  id?: string
  tinted?: boolean
  children: React.ReactNode
}) {
  return (
    <section id={id} className={`scroll-mt-24 ${tinted ? 'bg-[#eaf3f7]' : ''}`}>
      <div className={`${container} py-10 md:py-14`}>
        <h2 className="font-serif-display text-[29px] font-[600] leading-[1.15] text-[#173f51] md:text-[36px]">
          {title}
        </h2>
        <div className="mt-5 space-y-4">{children}</div>
      </div>
    </section>
  )
}

/** Body text kept to a comfortable line length. */
export function Text({ children }: { children: React.ReactNode }) {
  return <p className="max-w-[680px]">{children}</p>
}

/** Rows of a label and what goes with it. */
export function Facts({ rows }: { rows: readonly { label: string; value: React.ReactNode }[] }) {
  return (
    <dl className="max-w-[860px] border-t border-[#b9cfd9]">
      {rows.map(({ label, value }) => (
        <div
          key={label}
          className="grid gap-x-6 gap-y-1 border-b border-[#b9cfd9] py-4 md:grid-cols-[230px_1fr]"
        >
          <dt className="font-[600] text-[#1f5268]">{label}</dt>
          <dd className="min-w-0 break-words">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

/** A gap the committee will fill, worded for a visitor. */
export function ToCome({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-[680px] rounded-md border-2 border-dashed border-[#2a6682] bg-white px-5 py-4">
      {children}
    </div>
  )
}
