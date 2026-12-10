import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { ProjectRecord } from '@/lib/content'
import { formatDate } from '@/lib/format'
import { RECORD_TYPES } from '@/lib/record-types'

const typeLabels = Object.fromEntries(RECORD_TYPES.map((type) => [type.key, type.label]))

export function RecordList({ records }: { records: ProjectRecord[] }) {
  return (
    <ul className="record-list">
      {records.map((record) => (
        <li key={record.href}>
          <Link href={record.href}>
            <span className={`record-type record-type-${record.type}`}>{typeLabels[record.type]}</span>
            <strong>{record.title}</strong>
            <time dateTime={record.date}>{formatDate(record.date)}</time>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  )
}
