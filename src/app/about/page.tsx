import type { Metadata } from 'next'
import { Facts, OutsideLink, Page, Section, SiteLink, Text, ToCome } from '@/components/site/parts'
import { center, commitments } from '@/data/committee'
import { pageMetadata } from '@/lib/pageMetadata'
import { siteConfig } from '@/lib/site.config'

export const metadata: Metadata = pageMetadata({
  title: 'About the committee',
  description:
    "Who the Easterseals CDC Parents Advisory Committee is, what it's for, and how it fits with the center in State College, Pennsylvania.",
  path: '/about',
})

export default function About() {
  return (
    <Page
      title="About the committee"
      intro="The Parents Advisory Committee, or PAC, is the parents' group at the Easterseals child development center in State College."
    >
      <Section title="Our mission">
        <blockquote className="max-w-[760px] border-l-[6px] border-[#f58629] pl-5 font-serif-display text-[24px] leading-[1.4] text-[#173f51] md:text-[28px]">
          {siteConfig.mission}
        </blockquote>
        <Text>We&apos;ve made three commitments:</Text>
        <ul className="max-w-[680px] list-disc space-y-2 pl-6">
          {commitments.map(({ title, text }) => (
            <li key={title}>
              <strong>{title}.</strong> {text}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Who does what" tinted>
        <Facts
          rows={[
            {
              label: 'The committee',
              value:
                "A parents' group. It supports teachers and staff, brings families together and raises funds for the center.",
            },
            {
              label: 'The center',
              value: `The ${center.name}. Its director and staff run the classrooms and handle enrollment, schedules and each child's care.`,
            },
            {
              label: 'Easterseals',
              value: `${center.operator}, the nonprofit that runs the center.`,
            },
          ]}
        />
        <Text>
          This is the committee&apos;s own site, not Easterseals&apos;. For anything official about
          the center, go to <OutsideLink href={center.page}>the center&apos;s page</OutsideLink> or
          read <SiteLink href="/our-school">our short guide to the school</SiteLink>.
        </Text>
      </Section>

      <Section title="Officers and how we run">
        <ToCome>
          <p className="font-[600]">Names and bylaws aren&apos;t posted yet.</p>
          <p className="mt-1">
            Officers will be listed here once they&apos;ve agreed to it, along with how the
            committee makes decisions.
          </p>
        </ToCome>
      </Section>
    </Page>
  )
}
