import { Anton } from 'next/font/google'
import { HomeContent } from '@/components/home-content'
import { getAllProjects } from '@/lib/content-data'

// 큰 이름 글씨에만 쓰는 좁은 글꼴이라 홈에서만 불러온다.
const displayFont = Anton({ subsets: ['latin'], weight: '400', variable: '--font-display' })

export default function HomePage() {
  const featuredProjects = getAllProjects().filter((project) => project.section === 'featured')

  return (
    <div className={`home ${displayFont.variable}`}>
      <HomeContent projects={featuredProjects} />
    </div>
  )
}
