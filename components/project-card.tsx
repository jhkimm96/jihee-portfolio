import Link from 'next/link'
import type { ProjectEntry } from '@/lib/content'
import { ProjectCover } from '@/components/project-cover'

export function ProjectCard({ project }: { project: ProjectEntry }) {
  const ongoing = project.period.includes('진행 중')
  const teamSize = project.team.replace(/\s*\(.*\)/, '')
  return (
    <Link href={`/projects/${project.slug}`} className="project-card">
      <ProjectCover slug={project.slug} title={project.title} />
      <h3>{project.title}{ongoing ? <span>진행 중</span> : null}</h3>
      <p>{project.description}</p>
      <small>{[project.period, project.usedBy ? '실제 사용' : teamSize].join(' · ')}</small>
    </Link>
  )
}
