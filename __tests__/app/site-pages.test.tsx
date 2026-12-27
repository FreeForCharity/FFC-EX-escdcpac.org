import React from 'react'
import { render, screen } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import RootPage from '../../src/app/page'
import About from '../../src/app/about/page'
import Contact from '../../src/app/contact/page'
import Events from '../../src/app/events/page'
import FamilyResources from '../../src/app/family-resources/page'
import GetInvolved from '../../src/app/get-involved/page'
import OurSchool from '../../src/app/our-school/page'
import SiteHeader from '../../src/components/site-header'
import MeetingList from '../../src/components/site/MeetingList'
import { routes } from '../../src/app/sitemap'
import { navLinks } from '../../src/data/committee'
import { siteConfig } from '../../src/lib/site.config'

expect.extend(toHaveNoViolations)

const pages: [string, React.ComponentType][] = [
  ['/', RootPage],
  ['/about', About],
  ['/contact', Contact],
  ['/events', Events],
  ['/family-resources', FamilyResources],
  ['/get-involved', GetInvolved],
  ['/our-school', OurSchool],
]

describe.each(pages)('the page at %s', (_path, PageComponent) => {
  it('has one main landmark, one main heading and no accessibility violations', async () => {
    const { container } = render(<PageComponent />)
    expect(screen.getAllByRole('main')).toHaveLength(1)
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content')
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(await axe(container)).toHaveNoViolations()
  })

  // The committee hasn't confirmed a tax status, and the center's isn't its own.
  it("makes no tax-exempt claim and publishes no email address but the committee's own", () => {
    const { container } = render(<PageComponent />)
    expect(container.textContent).not.toMatch(/501\s*\(?c\)?|tax.deductible/i)
    for (const address of container.textContent!.match(/[^\s@]+@[^\s@]+\.[a-z]+/gi) ?? []) {
      expect(address).toBe(siteConfig.contactEmail)
    }
  })

  it('links only to pages this site serves, or to other sites in a new tab', () => {
    render(<PageComponent />)
    const served = new Set(routes.map((route) => route.path))
    for (const link of screen.queryAllByRole('link')) {
      const href = link.getAttribute('href')!
      if (/^(tel|mailto):/.test(href)) continue
      if (/^https?:/.test(href)) {
        expect(link).toHaveAttribute('target', '_blank')
        expect(link).toHaveAttribute('rel', 'noopener noreferrer')
        continue
      }
      expect(served).toContain(href.split('#')[0])
    }
  })
})

it('denies advertising signals, because the site is about a preschool', () => {
  const own = jest.requireActual('../../src/lib/analytics.config') as { CHILD_DIRECTED: boolean }
  expect(own.CHILD_DIRECTED).toBe(true)
})

describe('the site header', () => {
  it('links every page in the menu, and each one is in the sitemap', () => {
    render(<SiteHeader />)
    const served = new Set(routes.map((route) => route.path))
    for (const { label, path } of navLinks) {
      expect(served).toContain(path)
      expect(screen.getAllByText(label)[0].closest('a')).toHaveAttribute('href', path)
    }
  })
})

describe('the meeting list', () => {
  it('says so when no meeting is posted', () => {
    render(<MeetingList items={[]} />)
    expect(screen.getByText(/isn't posted yet/)).toBeInTheDocument()
  })

  it('shows a posted meeting with its weekday', () => {
    render(<MeetingList items={[{ date: '2027-01-14', time: '6:00 PM', place: 'The center' }]} />)
    expect(screen.getByText('Thursday, January 14, 2027')).toBeInTheDocument()
    expect(screen.getByText('The center')).toBeInTheDocument()
  })
})
