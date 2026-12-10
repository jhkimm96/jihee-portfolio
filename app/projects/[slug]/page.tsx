import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ArrowLeft, BookOpen, ExternalLink } from 'lucide-react'
import { GithubIcon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { Markdown } from '@/components/markdown'
import { TechChip } from '@/components/content-badges'
import { ProjectCaseVideos } from '@/components/project-case-videos'
import { ProjectCover } from '@/components/project-cover'
import { RecordList } from '@/components/record-list'
import type { ProjectEntry, ResumePick } from '@/lib/content'
import { projectShowcases, type ShowcaseMedia } from '@/lib/project-showcase'
import {
  getAllProjects,
  getAdjacentProjects,
  getLearningPathByProject,
  getPickTarget,
  getProjectBySlug,
  getProjectCases,
  getProjectRecords
} from '@/lib/content-data'

const recordPreviewCount = 3

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: project.thumbnail ? [project.thumbnail] : []
    }
  }
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()

  const showcase = projectShowcases[project.slug]
  const records = getProjectRecords(project.slug)
  const { previous, next } = getAdjacentProjects(project.slug)

  return (
    <div className="ink-signal-page project-detail mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link href="/projects" className="project-back"><ArrowLeft className="size-4" /> 프로젝트</Link>
      <h1>{project.title}</h1>
      <p className="project-lead">{project.description}</p>
      <ProjectFacts project={project} />
      <ProjectLinks project={project} />

      {showcase.caseVideos
        ? <ProjectCaseVideos videos={showcase.caseVideos} />
        : <div className="mt-6"><ProjectCover slug={project.slug} title={project.title} priority /></div>}
      <p className="project-note">{project.statusNote}</p>

      <ProjectStory project={project} />
      <TechReasons reasons={project.techReasons ?? []} />
      <RepresentativeCases cases={getProjectCases(project.slug)} projectSlug={project.slug} />
      <MoreScreens title={project.title} media={showcase.media} />

      <details className="project-details">
        <summary>자세한 설명과 사용 기술</summary>
        <ul>{project.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}</ul>
        <div className="mt-5 flex flex-wrap gap-1.5">{project.stack.map((item) => <TechChip key={item}>{item}</TechChip>)}</div>
        <div className="mt-6"><Markdown content={project.content} /></div>
      </details>

      {records.length > 0 ? (
        <section className="page-section">
          <h2>이 프로젝트의 기록 <small>{records.length}개</small></h2>
          <RecordList records={records.slice(0, recordPreviewCount)} />
          {records.length > recordPreviewCount
            ? <Link className="section-more" href={`/engineering?project=${project.slug}`}>{records.length - recordPreviewCount}개 더 보기 →</Link>
            : null}
        </section>
      ) : null}

      <nav className="project-pager" aria-label="다른 프로젝트">
        {previous ? <Link href={`/projects/${previous.slug}`}>← 이전: {previous.title}</Link> : <Link href="/projects">전체 프로젝트</Link>}
        {next ? <Link href={`/projects/${next.slug}`}>다음: {next.title} →</Link> : <Link href="/projects">전체 프로젝트</Link>}
      </nav>
    </div>
  )
}

function ProjectFacts({ project }: { project: ProjectEntry }) {
  const facts = [
    ['기간', project.period],
    ['팀', project.team],
    ['맡은 일', project.role],
    ['사용', project.usedBy]
  ].filter(([, value]) => value)
  return (
    <dl className="project-facts">
      {facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl>
  )
}

function ProjectLinks({ project }: { project: ProjectEntry }) {
  const hasLearningPath = Boolean(getLearningPathByProject(project.slug))
  if (!project.demo && !project.github && !hasLearningPath) return null
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {project.demo ? <Button asChild size="sm"><Link href={project.demo} target="_blank" rel="noopener noreferrer"><ExternalLink className="size-4" /> 직접 해보기</Link></Button> : null}
      {project.github ? <Button asChild size="sm" variant="outline"><Link href={project.github} target="_blank" rel="noopener noreferrer"><GithubIcon className="size-4" /> GitHub</Link></Button> : null}
      {hasLearningPath ? <Button asChild size="sm" variant="outline"><Link href={`/study/paths/${project.slug}`}><BookOpen className="size-4" /> 관련 공부</Link></Button> : null}
    </div>
  )
}

// 실무 프로젝트는 화면을 공개할 수 없어, 무엇이 막혔고 어떻게 바꿨는지를 표로 보여 준다.
function ProjectStory({ project }: { project: ProjectEntry }) {
  if (project.workChanges) {
    return (
      <section className="page-section">
        <h2>무엇이 막혔고, 어떻게 바꿨나</h2>
        <table className="work-table">
          <thead><tr><th scope="col">언제</th><th scope="col">막힌 것</th><th scope="col">바꾼 것 → 결과</th></tr></thead>
          <tbody>
            {project.workChanges.map((row) => (
              <tr key={row.problem}>
                <th scope="row">{row.when}</th>
                <td data-label="막힌 것"><strong>{row.problem}</strong>{row.problemDetail}</td>
                <td data-label="바꾼 것 → 결과"><strong>{row.change}</strong>{row.changeDetail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    )
  }

  const story = [['문제', project.caseProblem], ['내가 한 일', project.caseDecision], ['결과', project.caseResult]]
  return (
    <dl className="project-story">
      {story.map(([label, text]) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}
    </dl>
  )
}

function TechReasons({ reasons }: { reasons: NonNullable<ProjectEntry['techReasons']> }) {
  if (reasons.length === 0) return null
  return (
    <section className="page-section">
      <h2>왜 이 기술을 골랐나</h2>
      <dl className="tech-reasons">
        {reasons.map((item) => <div key={item.choice}><dt>{item.choice}</dt><dd>{item.reason}</dd></div>)}
      </dl>
    </section>
  )
}

function RepresentativeCases({ cases, projectSlug }: { cases: ResumePick[]; projectSlug: string }) {
  if (cases.length === 0) return null
  return (
    <section className="page-section">
      <h2>대표 사례</h2>
      {cases.map((item) => {
        const target = getPickTarget(item.type, item.slug)
        return (
          <details key={item.slug} className="project-case">
            <summary>{item.headline ?? target?.title}</summary>
            <dl className="project-story">
              <div><dt>문제</dt><dd>{item.problem}</dd></div>
              <div><dt>선택과 이유</dt><dd>{item.decision}</dd></div>
              <div><dt>확인한 결과</dt><dd>{item.result}</dd></div>
            </dl>
            {target && target.href !== `/projects/${projectSlug}` ? <Link className="section-more" href={target.href}>근거 기록 보기 →</Link> : null}
          </details>
        )
      })}
    </section>
  )
}

function MoreScreens({ title, media }: { title: string; media: ShowcaseMedia[] }) {
  if (media.length < 2) return null
  return (
    <section className="page-section">
      <h2>더 많은 화면 <small>{media.length}장 · 누르면 크게 보입니다</small></h2>
      <div className="screen-grid">
        {media.map((item) => (
          <a key={item.src} href={item.src} target="_blank" rel="noopener noreferrer" className="project-card">
            <Image src={item.src} alt={`${title} ${item.label}`} width={0} height={0} sizes="(min-width: 768px) 33vw, 100vw" unoptimized={item.src.endsWith('.gif')} />
            <h3>{item.label}</h3>
            {item.description ? <p>{item.description}</p> : null}
          </a>
        ))}
      </div>
    </section>
  )
}
