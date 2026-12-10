import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PrintButton } from '@/components/print-button'
import {
  getAbout,
  getAllProjects,
  getResume,
  getResumeVariantBySlug,
  getResumeVariants,
  getVisibleResumeVariants
} from '@/lib/content-data'

export function generateStaticParams() {
  return getResumeVariants().map((variant) => ({ role: variant.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ role: string }> }): Promise<Metadata> {
  const { role } = await params
  const variant = getResumeVariantBySlug(role)
  if (!variant) return {}
  return { title: `${variant.label} 이력서`, description: variant.summary }
}

export default async function ResumeRolePage({ params }: { params: Promise<{ role: string }> }) {
  const { role } = await params
  const variant = getResumeVariantBySlug(role)
  if (!variant) notFound()

  const about = getAbout()
  const resume = getResume()
  const contacts = [about.email, about.github?.replace('https://', '')].filter(Boolean).join(' · ')

  return (
    <div className="ink-signal-page resume print-container mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="resume-bar no-print">
        <nav className="filter-chips" aria-label="직무 고르기">
          {getVisibleResumeVariants().map((item) => (
            <Link key={item.slug} href={`/resume/${item.slug}`} aria-current={item.slug === variant.slug ? 'page' : undefined}>{item.label}</Link>
          ))}
        </nav>
        <PrintButton />
      </div>

      <h1>{about.name}</h1>
      <p className="resume-headline">{variant.headline ?? variant.label}</p>
      <p className="resume-contact">{contacts}</p>

      <dl className="resume-stats">
        <div><dt>Java·Spring 실무, 정규직 2곳</dt><dd>2년 6개월</dd></div>
        <div><dt>실제로 쓰인 서비스</dt><dd>3개</dd></div>
        <div><dt>프로젝트</dt><dd>{getAllProjects().length}개</dd></div>
      </dl>

      {variant.strengths.length > 0 ? (
        <div className="info-cards">
          {variant.strengths.map((strength, index) => (
            <section key={strength.title}>
              <small>강점 {index + 1}</small>
              <h2>{strength.title}</h2>
              <p>{strength.text}</p>
            </section>
          ))}
        </div>
      ) : <p className="project-note">{variant.summary}</p>}

      <ResumeSection title="경력">
        {resume.experience.map((job) => (
          <ResumeRow key={job.period} label={job.period}>
            <h3>{job.company} <small>{job.role}</small></h3>
            <ul>{job.highlights?.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
          </ResumeRow>
        ))}
      </ResumeSection>

      <ResumeSection title="프로젝트">
        {resume.projects.map((project) => (
          <ResumeRow key={project.slug} label={project.period}>
            <h3>{project.title} <small>{project.team}</small></h3>
            <p>{project.text} <Link className="no-print" href={`/projects/${project.slug}`}>자세히 →</Link></p>
          </ResumeRow>
        ))}
      </ResumeSection>

      <ResumeSection title="기술">
        {(variant.skills ?? resume.skills).map((skill) => (
          <ResumeRow key={skill.group} label={skill.group}>{skill.items.join(' · ')}</ResumeRow>
        ))}
      </ResumeSection>

      <ResumeSection title="자격·학력">
        <ResumeRow label="자격">{resume.certificates?.map((certificate) => certificate.name).join(' · ')}</ResumeRow>
        {resume.education.map((school) => (
          <ResumeRow key={school.school} label="학력">{school.school} {school.degree} <small>{school.period}</small></ResumeRow>
        ))}
      </ResumeSection>
    </div>
  )
}

function ResumeSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="page-section">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function ResumeRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="resume-row">
      <span>{label}</span>
      <div>{children}</div>
    </div>
  )
}
