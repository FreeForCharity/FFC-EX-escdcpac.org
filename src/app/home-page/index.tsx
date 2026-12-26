import React from 'react'
import HoldingNotice from '@/components/home-page/HoldingNotice'
import TheFreeForCharityTeam from '@/components/home-page/TheFreeForCharityTeam'
import MeetingList from '@/components/site/MeetingList'
import Quilt from '@/components/site/Quilt'
import {
  ButtonLink,
  OutsideLink,
  PhoneLink,
  Section,
  SiteLink,
  Text,
} from '@/components/site/parts'
import { PLAYGROUND_STORY, center, commitments, communityEvents } from '@/data/committee'
import { holdingPage } from '@/data/holding-page'

const questions = [
  {
    question: "Is this the school's website?",
    answer: (
      <>
        No. This site belongs to the parents&apos; committee. Easterseals runs the center and has{' '}
        <OutsideLink href={center.page}>its own page about it</OutsideLink>.
      </>
    ),
  },
  {
    question: "Who do I call about my child's day, a tour or enrollment?",
    answer: (
      <>
        The center, at <PhoneLink phone={center.phone} />. The committee can&apos;t see records or
        make changes for a child.
      </>
    ),
  },
  {
    question: 'Can I give money here?',
    answer: (
      <>
        Not on this site. <SiteLink href="/get-involved">See how to give to the center</SiteLink>{' '}
        through Easterseals.
      </>
    ),
  },
  {
    question: 'What does CDC mean here?',
    answer: 'Child Development Center. It has nothing to do with the federal health agency.',
  },
]

const index = () => {
  return (
    <div>
      {/* A repository that only holds a domain adds a notice above the usual page. */}
      {holdingPage && <HoldingNotice page={holdingPage} />}

      <div className="aria-font text-[17px] leading-[1.65] text-[#1d2b33]">
        <div className="bg-[#eaf3f7]">
          <div className="mx-auto grid max-w-[1080px] items-center lg:grid-cols-[1fr_400px] lg:gap-12 lg:px-5">
            <Quilt columns={8} rows={2} className="lg:hidden" />
            <div className="px-5 py-10 lg:px-0 lg:py-16">
              <h1 className="font-serif-display text-[42px] font-[600] leading-[1.05] text-[#173f51] md:text-[58px]">
                Parents and teachers, working together
              </h1>
              <p className="mt-5 max-w-[560px] text-[19px]">
                We&apos;re the parents&apos; committee at the Easterseals child development center
                in State College. We bring families, teachers, staff and the community closer
                together.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink href="/get-involved">Get involved</ButtonLink>
                <ButtonLink href="/events" quiet>
                  See what&apos;s coming up
                </ButtonLink>
              </div>
            </div>
            <Quilt columns={5} rows={6} className="hidden lg:block" />
          </div>
        </div>

        <Section title="What we're here to do">
          <ul className="grid gap-x-10 gap-y-7 md:grid-cols-3">
            {commitments.map(({ title, text }) => (
              <li key={title} className="border-t-[6px] border-[#f58629] pt-4">
                <h3 className="font-serif-display text-[24px] font-[600] leading-tight text-[#173f51]">
                  {title}
                </h3>
                <p className="mt-2">{text}</p>
              </li>
            ))}
          </ul>
          <p>
            <SiteLink href="/about">Read our mission and how the committee fits in</SiteLink>
          </p>
        </Section>

        <Section title="Coming up" tinted>
          <MeetingList />
          <Text>
            Next on the wider calendar: {communityEvents[0].title}, {communityEvents[0].when}.{' '}
            <SiteLink href="/events">See all events</SiteLink>
          </Text>
        </Section>

        <Section title="One parent's idea changed the playground">
          <Text>
            In 2018, the center&apos;s mulch playground became a smooth rubber one that children
            using wheelchairs and walkers can cross. A former parent had the idea and led the
            campaign, which reached its $45,000 goal with help from local schools, a local business
            and community fundraisers.
          </Text>
          <Text>
            We share it because it shows what one parent can start.{' '}
            <OutsideLink href={PLAYGROUND_STORY}>Read the StateCollege.com story</OutsideLink>
          </Text>
        </Section>

        <Section title="Good questions" tinted>
          <dl className="max-w-[760px] space-y-6">
            {questions.map(({ question, answer }) => (
              <div key={question}>
                <dt className="text-[19px] font-[700] text-[#173f51]">{question}</dt>
                <dd className="mt-1">{answer}</dd>
              </div>
            ))}
          </dl>
        </Section>
      </div>

      <TheFreeForCharityTeam />
    </div>
  )
}

export default index
