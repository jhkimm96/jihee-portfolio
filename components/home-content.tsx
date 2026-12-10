import Link from 'next/link'
import Image from 'next/image'
import type { ProjectEntry } from '@/lib/content'
import { ProjectCard } from '@/components/project-card'

const careerSummary = [
  { href: '/resume', label: 'EXPERIENCE', title: '실무 2년 6개월', text: 'Java·Spring 웹 개발' },
  { href: '/projects', label: 'REAL USE', title: '실제로 쓰인 서비스 3개', text: '대학 시스템 · Help Desk · 웹 게임' },
  { href: '/resume', label: 'CREDENTIALS', title: 'AWS SAA · SQLD', text: '자격증' },
  { href: 'mailto:jhkimm96@gmail.com', label: 'CONTACT', title: '이메일로 연락', text: 'jhkimm96@gmail.com' }
]

export function HomeContent({ projects }: { projects: ProjectEntry[] }) {
  return (
    <>
      <section className="home-hero" aria-labelledby="home-title">
        <div>
          <p className="home-name" aria-hidden="true">JIHEE KIM<span>.</span></p>
          <h1 id="home-title">검색·추천·권한을 설계하고 데이터와 화면을 연결하는 개발자, 김지희입니다.</h1>
          <p className="home-lead">PromptHub에서는 상품·검색·개인화 추천을 두 서비스의 책임으로 나누어 구현했고, Career Link에서는 권한별 메뉴와 지원자 기능을 만들었습니다. Java와 Spring 기반 백엔드를 중심으로 서비스의 화면과 운영 검증까지 연결합니다.</p>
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
