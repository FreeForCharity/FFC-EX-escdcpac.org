import type { Metadata } from 'next'
import { OutsideLink, Page, PhoneLink, Section, Text } from '@/components/site/parts'
import { center, familyResources } from '@/data/committee'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'Help for families',
  description:
    'Early Intervention, preschool special education, help paying for child care and Keystone STARS, for families in Centre County, Pennsylvania.',
  path: '/family-resources',
})

export default function FamilyResources() {
  return (
    <Page
      title="Help for families"
      intro="Public programs for young children in Centre County, and who to call for each."
    >
      <Section title="Who to call">
        <ul className="max-w-[860px] border-t border-[#b9cfd9]">
          {familyResources.map(({ title, who, text, phone, link }) => (
            <li key={title} className="border-b border-[#b9cfd9] py-6">
              <h3 className="font-serif-display text-[24px] font-[600] leading-tight text-[#173f51]">
                {title}
              </h3>
              <p className="mt-1 font-[600]">
                {who}
                {phone && (
                  <>
                    : <PhoneLink phone={phone} />
                  </>
                )}
              </p>
              <p className="mt-2 max-w-[680px]">{text}</p>
              <p className="mt-2">
                <OutsideLink href={link.url}>{link.label}</OutsideLink>
              </p>
            </li>
          ))}
        </ul>
        <Text>
          We last checked these on {center.checkedOn}. The committee isn&apos;t part of any of these
          programs and can&apos;t give medical, legal or financial advice.
        </Text>
      </Section>
    </Page>
  )
}
