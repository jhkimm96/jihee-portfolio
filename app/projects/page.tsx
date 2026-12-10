import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { ProjectCard } from '@/components/project-card'
import type { ProjectSection } from '@/lib/content'
import { getProjectSections } from '@/lib/content-data'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: '프로젝트',
  description: '대표 프로젝트와 실무 프로젝트, 직접 만든 게임을 모았습니다.'
}

const sectionTitles: Record<ProjectSection, { title: string; note?: string }> = {
  featured: { title: '대표 프로젝트' },
  work: { title: '실무 프로젝트', note: '실제 화면은 공개할 수 없어 설명 그림으로 보여 줍니다' },
  game: { title: '게임' },
  other: { title: '그 밖의 프로젝트' }
}

export default function ProjectsPage() {
  return (
    <div className="ink-signal-page mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <PageHeader title="프로젝트" />
      {getProjectSections().map(({ section, projects }) => (
        <section key={section} className="page-section" aria-labelledby={`projects-${section}`}>
          <h2 id={`projects-${section}`}>{sectionTitles[section].title} <small>{sectionTitles[section].note}</small></h2>
          <div className={cn('project-grid', section === 'work' && 'project-grid-small')}>
            {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
        </section>
      ))}
    </div>
  )
}
