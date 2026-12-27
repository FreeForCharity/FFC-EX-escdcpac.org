import type { Metadata } from 'next'
import { Facts, OutsideLink, Page, PhoneLink, Section, Text, ToCome } from '@/components/site/parts'
import { center } from '@/data/committee'
import { pageMetadata } from '@/lib/pageMetadata'
import { mailtoHref, siteConfig } from '@/lib/site.config'

export const metadata: Metadata = pageMetadata({
  title: 'Contact',
  description:
    'How to reach the Parents Advisory Committee, the Easterseals child development center in State College, and the people who run this website.',
  path: '/contact',
})

export default function Contact() {
  const email = siteConfig.contactEmail.trim()

  return (
    <Page title="Contact" intro="Pick the line that matches your question.">
      <Section title="Reach the committee">
        {email ? (
          <Text>
            Email us at{' '}
            <a
              href={mailtoHref()}
              className="break-all font-[600] text-[#1f5268] underline underline-offset-4"
            >
              {email}
            </a>
            .
          </Text>
        ) : (
          <ToCome>
            <p className="font-[600]">The committee&apos;s email address isn&apos;t posted yet.</p>
            <p className="mt-1">Until it is, the best way is to talk to a member at the center.</p>
          </ToCome>
        )}
        <Text>
          Please don&apos;t send us medical details or other private information about a child. The
          center&apos;s staff are the right people for that.
        </Text>
      </Section>

      <Section title="Reach someone else" tinted>
        <Facts
          rows={[
            {
              label: 'Your child, a tour or enrollment',
              value: (
                <>
                  Call the center at <PhoneLink phone={center.phone} />.
                </>
              ),
            },
            {
              label: 'A gift to Easterseals',
              value: (
                <>
                  Use{' '}
                  <OutsideLink href="https://wcpenna.easterseals.com/contact-us">
                    Easterseals&apos; contact page
                  </OutsideLink>
                  .
                </>
              ),
            },
            {
              label: 'A problem with this website',
              value: (
                <>
                  Tell{' '}
                  <OutsideLink href={siteConfig.supportedBy.url}>
                    {siteConfig.supportedBy.name}
                  </OutsideLink>
                  , the nonprofit that provides it.
                </>
              ),
            },
          ]}
        />
      </Section>
    </Page>
  )
}
