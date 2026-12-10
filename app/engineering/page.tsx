import type { Metadata } from 'next'
import Link from 'next/link'
import { EmptyState, PageHeader } from '@/components/page-header'
import { RecordList } from '@/components/record-list'
import { RECORD_TYPES } from '@/lib/record-types'
import { getAllProjects, getProjectRecords } from '@/lib/content-data'

export const metadata: Metadata = {
  title: '기록',
  description: '프로젝트마다 문제를 푼 과정, 설계 판단, 리뷰와 코드 품질 기록을 모았습니다.'
}

const previewCount = 3

type RecordFilter = { project?: string; type?: string }

function recordsHref({ project, type }: RecordFilter): string {
  const query = new URLSearchParams()
  if (project) query.set('project', project)
  if (type) query.set('type', type)
  return query.size > 0 ? `/engineering?${query}` : '/engineering'
}

export default async function EngineeringPage({ searchParams }: { searchParams: Promise<RecordFilter> }) {
  const { project: selectedProject, type: selectedType } = await searchParams
  const projects = getAllProjects()
    .map((project) => ({ project, records: getProjectRecords(project.slug) }))
    .filter(({ records }) => records.length > 0)
  const total = projects.reduce((sum, { records }) => sum + records.length, 0)
  const shown = projects
    .filter(({ project }) => !selectedProject || project.slug === selectedProject)
    .map(({ project, records }) => ({ project, records: records.filter((record) => !selectedType || record.type === selectedType) }))
    .filter(({ records }) => records.length > 0)

  return (
    <div className="ink-signal-page mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <PageHeader title="기록" description={`프로젝트마다 최근에 남긴 기록부터 보여 줍니다. 모두 ${total}개입니다.`} />
      <nav className="filter-chips" aria-label="프로젝트 고르기">
        <Link href={recordsHref({ type: selectedType })} aria-current={!selectedProject ? 'true' : undefined}>전체 프로젝트</Link>
        {projects.map(({ project }) => (
          <Link key={project.slug} href={recordsHref({ project: project.slug, type: selectedType })} aria-current={selectedProject === project.slug ? 'true' : undefined}>{project.title}</Link>
        ))}
      </nav>
      <nav className="filter-chips" aria-label="기록 종류 고르기">
        <Link href={recordsHref({ project: selectedProject })} aria-current={!selectedType ? 'true' : undefined}>모든 기록</Link>
        {RECORD_TYPES.map((type) => (
          <Link key={type.key} href={recordsHref({ project: selectedProject, type: type.key })} aria-current={selectedType === type.key ? 'true' : undefined}>{type.label}</Link>
        ))}
      </nav>

      {shown.length === 0 ? <div className="mt-8"><EmptyState message="고른 조건에 맞는 기록이 없습니다." /></div> : null}
      {shown.map(({ project, records }) => {
        const visible = selectedProject ? records : records.slice(0, previewCount)
        return (
          <section key={project.slug} className="page-section">
            <h2><Link href={`/projects/${project.slug}`}>{project.title}</Link> <small>{records.length}개</small></h2>
            <RecordList records={visible} />
            {records.length > visible.length
              ? <Link className="section-more" href={recordsHref({ project: project.slug, type: selectedType })}>{records.length - visible.length}개 더 보기 →</Link>
              : null}
          </section>
        )
      })}
    </div>
  )
}
