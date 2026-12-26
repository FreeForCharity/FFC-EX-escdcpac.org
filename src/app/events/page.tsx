import type { Metadata } from 'next'
import MeetingList from '@/components/site/MeetingList'
import { OutsideLink, Page, PhoneLink, Section, Text } from '@/components/site/parts'
import { center, communityEvents } from '@/data/committee'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'Meetings and events',
  description:
    'Parents Advisory Committee meetings, and community events that support the Easterseals child development center in State College.',
  path: '/events',
})

export default function Events() {
  return (
    <Page
      title="Meetings and events"
      intro="Committee meetings, plus the community events that support the center."
    >
      <Section title="Committee meetings">
        <MeetingList />
      </Section>

      <Section title="In the community" tinted>
        <ul className="max-w-[860px] space-y-8">
          {communityEvents.map(({ title, when, text, link }) => (
            <li key={title} className="border-l-[6px] border-[#f5c045] pl-5">
              <h3 className="font-serif-display text-[24px] font-[600] leading-tight text-[#173f51]">
                {title}
              </h3>
              <p className="mt-1 font-[600]">{when}</p>
              <p className="mt-2 max-w-[680px]">{text}</p>
              <p className="mt-2">
                <OutsideLink href={link.url}>{link.label}</OutsideLink>
              </p>
            </li>
          ))}
        </ul>
        <Text>
          Other groups run these events, so check their pages before you make plans. This list was
          last checked on {center.checkedOn}.
        </Text>
      </Section>

      <Section title="School closings and schedules">
        <Text>
          Those come from the center, not the committee. Call <PhoneLink phone={center.phone} /> if
          you&apos;re not sure whether it&apos;s open.
        </Text>
      </Section>
    </Page>
  )
}
