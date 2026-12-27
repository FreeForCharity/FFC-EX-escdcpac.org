import type { Metadata } from 'next'
import {
  Facts,
  OutsideLink,
  Page,
  PhoneLink,
  Section,
  SiteLink,
  Text,
} from '@/components/site/parts'
import { center } from '@/data/committee'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'Our school',
  description:
    'The basics about the Lance & Ellen Shaner Child Development Center in State College: ages, hours, address, phone and how to arrange a tour.',
  path: '/our-school',
})

export default function OurSchool() {
  return (
    <Page
      title="Our school"
      intro="The Lance & Ellen Shaner Child Development Center cares for and teaches children with and without disabilities, side by side."
    >
      <Section title="The basics">
        <Facts
          rows={[
            { label: 'Ages', value: 'Six weeks through pre-kindergarten' },
            { label: 'Classrooms', value: 'Five, all integrated' },
            { label: 'Hours', value: center.hours },
            {
              label: 'Address',
              value: (
                <>
                  {center.street}, {center.town}
                  <br />
                  <OutsideLink href={center.directions}>Get directions</OutsideLink>
                </>
              ),
            },
            { label: 'Phone', value: <PhoneLink phone={center.phone} /> },
            { label: 'Run by', value: center.operator },
          ]}
        />
        <Text>
          We copied these from{' '}
          <OutsideLink href={center.page}>the center&apos;s page at Easterseals</OutsideLink> on{' '}
          {center.checkedOn}. If the two ever differ, go by the center.
        </Text>
      </Section>

      <Section title="What a day is built on" tinted>
        <ul className="max-w-[760px] list-disc space-y-3 pl-6">
          <li>
            <strong>Learning through play.</strong> The center describes its curriculum as
            play-based and family-focused.
          </li>
          <li>
            <strong>Everyone together.</strong> Children of all abilities share the same classrooms
            and playground.
          </li>
          <li>
            <strong>Therapy during the school day.</strong> Children with an Individualized
            Education Program (IEP) get related services at the center, through Central Intermediate
            Unit 10.
          </li>
          <li>
            <strong>State quality ratings.</strong> The center takes part in Keystone STARS.
          </li>
        </ul>
        <Text>
          The center is also a partner agency of the{' '}
          <OutsideLink href="https://www.ccunitedway.org/">Centre County United Way</OutsideLink>.{' '}
          <SiteLink href="/family-resources">Read more about these programs</SiteLink>
        </Text>
      </Section>

      <Section title="Visit or enroll">
        <Text>
          Call the center at <PhoneLink phone={center.phone} /> to ask about openings or set up a
          tour. The committee doesn&apos;t handle enrollment.
        </Text>
      </Section>
    </Page>
  )
}
