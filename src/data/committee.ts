/**
 * What this site says about the committee and the center.
 *
 * EDIT THIS FILE to add a meeting, an event or a helpful contact.
 * Where each fact came from is listed in docs/content-sources.md. Add a line
 * there when you add a fact here, and never add a child's name or photo.
 */

export type NavLink = { label: string; path: string }

export const navLinks: readonly NavLink[] = [
  { label: 'About', path: '/about' },
  { label: 'Get involved', path: '/get-involved' },
  { label: 'Events', path: '/events' },
  { label: 'Our school', path: '/our-school' },
  { label: 'Help for families', path: '/family-resources' },
  { label: 'Contact', path: '/contact' },
]

/** The center's own public details, from its page on Easterseals' website. */
export const center = {
  name: 'Lance & Ellen Shaner Child Development Center',
  operator: 'Easterseals Western and Central Pennsylvania',
  street: '383 Rolling Ridge Dr',
  town: 'State College, PA 16801',
  phone: { display: '814-238-4434', tel: '+18142384434' },
  hours: 'Monday through Friday, 7:30 AM to 5:30 PM',
  page: 'https://wcpenna.easterseals.com/get-support/areas-of-support/childrens-services/lance-and-ellen-shaner-child-development-center',
  directions:
    'https://www.google.com/maps/dir/?api=1&destination=383%20Rolling%20Ridge%20Dr%2C%20State%20College%2C%20PA%2016801',
  /** When the details above were last compared with the center's page. */
  checkedOn: 'December 26, 2026',
} as const

/** The three commitments in the committee's own mission statement. */
export const commitments = [
  {
    title: 'Support teachers and staff',
    text: "Our first commitment is to the people who care for and teach the center's children every day.",
  },
  {
    title: 'Build community',
    text: 'We help families get to know each other inside the center, and help our wider community get to know the center.',
  },
  {
    title: 'Raise funds',
    text: 'Our third commitment is raising money for the center that looks after our children.',
  },
] as const

export type CommitteeMeeting = {
  /** ISO date, e.g. '2027-01-14'. */
  date: string
  time: string
  place: string
  note?: string
}

/** Committee meetings, soonest first. While it is empty the page says no date is posted yet. */
export const meetings: readonly CommitteeMeeting[] = []

export type CommunityEvent = {
  title: string
  /** When it happens, in plain words. Say so when the next date is not out yet. */
  when: string
  text: string
  link: { label: string; url: string }
}

export const communityEvents: readonly CommunityEvent[] = [
  {
    title: 'Teacher Appreciation Week',
    when: 'May 2 to 8, 2027',
    text: "National PTA's yearly week for thanking teachers. A good time to write a note to the people in your child's classroom.",
    link: {
      label: 'About the week, from National PTA',
      url: 'https://www.pta.org/home/events/PTA-Teacher-Appreciation-Week',
    },
  },
  {
    title: 'Centre Gives',
    when: "Held each May. We haven't seen the 2027 dates yet.",
    text: "Centre Foundation's online giving event for Centre County nonprofits. The center takes part as Easterseals Child Development Center. In 2026 it ran for 36 hours on May 6 and 7, with gifts from $10.",
    link: {
      label: "See the center's Centre Gives page",
      url: 'https://centregives.org/organizations/44-easterseals-child-development-center',
    },
  },
  {
    title: 'Walk With Me Centre County',
    when: "Held in June in 2025 and 2026. We haven't seen a 2027 date yet.",
    text: "Easterseals' one-mile walk, open to anyone walking, strolling or wheeling. It raises money for Easterseals services, including the center. The sixth yearly walk was on June 27, 2026, in Centre Hall.",
    link: {
      label: "Check Easterseals' event list",
      url: 'https://wcpenna.easterseals.com/take-action/attend-an-event',
    },
  },
]

export type FamilyResource = {
  title: string
  who: string
  text: string
  phone?: { display: string; tel: string }
  link: { label: string; url: string }
}

export const familyResources: readonly FamilyResource[] = [
  {
    title: "Worried about your child's development?",
    who: 'Pennsylvania Early Intervention, CONNECT helpline',
    text: 'For children from birth through age five who may have a delay or disability. Services are free to families, and you can call about your own child.',
    phone: { display: '1-800-692-7288', tel: '+18006927288' },
    link: {
      label: 'Ask for Early Intervention, on pa.gov',
      url: 'https://www.pa.gov/services/dhs/make-a-referral-for-early-intervention-services',
    },
  },
  {
    title: 'Therapy and special instruction at preschool age',
    who: 'Central Intermediate Unit 10 (CIU 10)',
    text: 'Works with the center to provide occupational, physical and speech therapy, hearing and vision services, and special instruction. A child with an Individualized Education Program (IEP) gets these during the school day.',
    link: { label: 'Visit CIU 10', url: 'http://www.ciu10.org/' },
  },
  {
    title: 'Help paying for child care',
    who: 'Early Learning Resource Center, Region 8',
    text: "Serves Centre County and runs Child Care Works, the state's child care subsidy. It takes applications and can suggest child care that fits your family.",
    phone: { display: '814-231-1352', tel: '+18142311352' },
    link: { label: 'Visit ELRC Region 8', url: 'https://www.elrc8.org/' },
  },
  {
    title: 'What the stars mean',
    who: 'Keystone STARS',
    text: "Pennsylvania's quality ratings for early learning programs, from STAR 1 to STAR 4. The center takes part. Higher levels ask more of staff training, classrooms, leadership and work with families.",
    link: {
      label: 'About Keystone STARS, on pa.gov',
      url: 'https://www.pa.gov/agencies/education/programs-and-services/instruction/early-learning/keystone-stars',
    },
  },
]

/** Easterseals' own giving page. The committee does not take donations on this site. */
export const EASTERSEALS_GIVING_PAGE = 'https://secure.qgiv.com/for/eastersealswesternandcentralpa'

export const PLAYGROUND_STORY =
  'https://www.statecollege.com/articles/local-news/easterseals-opens-new-playground-for-children-of-all-abilities/'
