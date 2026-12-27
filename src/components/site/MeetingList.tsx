import React from 'react'
import { meetings, type CommitteeMeeting } from '@/data/committee'
import { ToCome } from './parts'

/** 'Thursday, January 14, 2027' for '2027-01-14', whatever the build machine's time zone. */
export function meetingDay(date: string): string {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export default function MeetingList({ items = meetings }: { items?: readonly CommitteeMeeting[] }) {
  if (items.length === 0) {
    return (
      <ToCome>
        <p className="font-[600]">The next committee meeting isn&apos;t posted yet.</p>
        <p className="mt-1">The date, time and place will go here as soon as they&apos;re set.</p>
      </ToCome>
    )
  }

  return (
    <ul className="max-w-[680px] border-t border-[#b9cfd9]">
      {items.map(({ date, time, place, note }) => (
        <li key={`${date}-${time}`} className="border-b border-[#b9cfd9] py-4">
          <p className="font-[600]">
            <time dateTime={date}>{meetingDay(date)}</time>, {time}
          </p>
          <p>{place}</p>
          {note && <p>{note}</p>}
        </li>
      ))}
    </ul>
  )
}
