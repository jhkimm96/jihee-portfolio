import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { getAbout } from '@/lib/content-data'

export const metadata: Metadata = {
  title: '소개',
  description: '맡은 일은 끝까지 책임지고, 결정한 이유를 남기는 개발자'
}

const workPrinciples = [
  { title: '요청보다 이유를 봅니다', text: '템플릿 1개를 만들어 달라는 요청에, 학생마다 내세울 점이 다른 것을 보고 3개를 만들어 고르게 했습니다.' },
  { title: '고치기 전에 기록으로 확인합니다', text: '게임의 실패 기록 8판을 나눠 보고, 6판이 첫 단계에서 끝난 것을 찾았습니다.' },
  { title: 'AI 결과는 직접 확인합니다', text: '문서AI 팀원의 작업은 빌드와 화면을 제가 다시 확인한 뒤 승인했습니다.' }
]

export default function AboutPage() {
  const about = getAbout()

  return (
    <div className="ink-signal-page mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="about-intro">
        <div className="about-picture">
          <Image src="/character-v2.png" alt={`팔짱을 낀 ${about.name} 캐릭터 그림`} width={1269} height={1239} sizes="340px" priority />
        </div>
        <div>
          <h1>맡은 일은 끝까지 책임지고,<br />결정한 이유를 남기는 개발자</h1>
          <p>Java와 Spring으로 실무 2년 6개월을 일했습니다. 서버를 중심으로 화면과 데이터, 배포까지 직접 만들고, 실제로 쓴 사람들의 요청을 보고 고쳐 왔습니다.</p>
          <div className="about-actions">
            <a className="study-button" href={`mailto:${about.email}`}>이메일 보내기</a>
            <Link className="study-button study-button-plain" href="/resume/backend">이력서 보기</Link>
          </div>
        </div>
      </div>

      <section className="page-section">
        <h2>일하는 방식</h2>
        <div className="info-cards">
          {workPrinciples.map((principle, index) => (
            <section key={principle.title}>
              <small>{index + 1}</small>
              <h3>{principle.title}</h3>
              <p>{principle.text}</p>
            </section>
          ))}
        </div>
      </section>
    </div>
  )
}
