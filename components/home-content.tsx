import Link from 'next/link'
import Image from 'next/image'
import type { ProjectEntry } from '@/lib/content'
import { ProjectCard } from '@/components/project-card'

const careerSummary = [
  { href: '/resume', label: '경력', title: '실무 2년 6개월', text: '풀스택 웹 개발 · Java·Spring·Vue·Nexacro' },
  { href: '/projects', label: '실제 사용', title: '실제로 쓰인 서비스 5개', text: '대학 시스템 2 · Help Desk · ERP 운영 · 웹 게임' },
  { href: '/resume', label: '자격증', title: 'AWS SAA · SQLD', text: '리눅스마스터 2급 · MOS Master' },
  { href: 'mailto:jhkimm96@gmail.com', label: '연락', title: '이메일로 연락', text: 'jhkimm96@gmail.com' }
]

export function HomeContent({ projects }: { projects: ProjectEntry[] }) {
  return (
    <>
      <section className="home-hero" aria-labelledby="home-title">
        <div>
          <p className="home-name" aria-hidden="true">JIHEE KIM<span>.</span></p>
          <h1 id="home-title">불편을 먼저 찾아 기획하고, 직접 만드는 개발자 김지희입니다.</h1>
          <p className="home-lead">실무에서는 사용자를 직접 만나 불편을 듣고 고쳤습니다. 지금은 공공데이터에서 문제를 먼저 찾아 서비스를 기획하고, AI와 함께 화면·서버·영상까지 만듭니다.</p>
          <div className="home-actions">
            <a className="home-primary" href="#home-projects">대표 프로젝트 보기 ↓</a>
            <Link href="/resume/backend">기술과 경력 보기 ↗</Link>
          </div>
        </div>
        <div className="home-visual">
          <Image src="/character-v2.png" alt="팔짱을 낀 김지희 캐릭터 그림" width={1269} height={1239} sizes="(min-width: 768px) 420px, 80vw" priority />
        </div>
      </section>

      <section className="home-summary" aria-label="경력 요약">
        {careerSummary.map((item) => (
          <Link key={item.label} href={item.href}>
            <small>{item.label}</small>
            <strong>{item.title}</strong>
            <span>{item.text}</span>
          </Link>
        ))}
      </section>

      <section className="home-projects" id="home-projects" aria-labelledby="home-projects-title">
        <h2 id="home-projects-title">대표 프로젝트</h2>
        <div className="project-grid">
          {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
        <Link className="home-projects-more" href="/projects">프로젝트 전체 보기 →</Link>
      </section>
    </>
  )
}
