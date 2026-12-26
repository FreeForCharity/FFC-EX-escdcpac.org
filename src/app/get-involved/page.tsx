import type { Metadata } from 'next'
import {
  OutsideLink,
  Page,
  PhoneLink,
  Section,
  SiteLink,
  Text,
  ToCome,
} from '@/components/site/parts'
import { EASTERSEALS_GIVING_PAGE, center } from '@/data/committee'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'Get involved',
  description:
    'How families can join the Parents Advisory Committee, thank teachers and staff, and give to the Easterseals child development center in State College.',
  path: '/get-involved',
})

export default function GetInvolved() {
  return (
    <Page
      title="Get involved"
      intro="There's room for the parent with an evening free and the parent with five minutes at pickup."
    >
      <Section title="Join the committee">
        <ToCome>
          <p className="font-[600]">Sign-up details aren&apos;t posted yet.</p>
          <p className="mt-1">
            Until they are, tell a committee member you see at the center that you&apos;d like to
            help.
          </p>
        </ToCome>
        <Text>
          Meeting dates will be on <SiteLink href="/events">the events page</SiteLink>.
        </Text>
      </Section>

      <Section title="Easy ways to help" tinted>
        <ul className="max-w-[760px] list-disc space-y-3 pl-6">
          <li>
            <strong>Say thank you in writing.</strong> Tell a teacher or aide one thing they did
            that mattered to your child. A copy for the director is a nice touch.
          </li>
          <li>
            <strong>Ask before you buy.</strong> Teachers know which supplies run short. Check with
            your child&apos;s classroom first.
          </li>
          <li>
            <strong>Say hello to a new family.</strong> A friendly face at drop-off helps in the
            first weeks.
          </li>
          <li>
            <strong>Offer what you&apos;re good at.</strong> Fundraisers need people who can plan,
            design, bake, call or carry.
          </li>
          <li>
            <strong>Tell people about the center.</strong> Share its page with friends who are
            looking for child care or preschool.
          </li>
        </ul>
        <Text>
          To help inside a classroom, call the center first at <PhoneLink phone={center.phone} />{' '}
          and ask what it needs from volunteers.
        </Text>
      </Section>

      <Section title="For teachers and staff">
        <Text>
          Supporting you is the first thing in our mission. If something would make your classroom
          or your day easier, bring it to a committee member. Big or small, we&apos;d like to know.
        </Text>
      </Section>

      <Section title="Give to the center" id="give" tinted>
        <Text>
          The committee doesn&apos;t take donations on this site. Easterseals, the nonprofit that
          runs the center, takes gifts on{' '}
          <OutsideLink href={EASTERSEALS_GIVING_PAGE}>its own donation page</OutsideLink>.
        </Text>
        <Text>
          <strong>Want your gift to go to State College?</strong> That page covers all of
          Easterseals Western and Central Pennsylvania. Call the center at{' '}
          <PhoneLink phone={center.phone} /> before you give, and ask how to direct it.
        </Text>
        <Text>
          The center also takes part in Centre Gives each May.{' '}
          <SiteLink href="/events">See the events page</SiteLink>.
        </Text>
      </Section>
    </Page>
  )
}
