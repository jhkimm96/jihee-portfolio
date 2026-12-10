'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { formatDate } from '@/lib/format'
import { studyReadState } from '@/lib/study-roadmap'

type StudyPost = { slug: string; title: string; date: string; updatedAt?: string }
type StudyStep = { step: number; title: string; posts: StudyPost[] }
type Progress = { lastOpened?: string; read: Record<string, string> }

const storageKey = 'study-progress'
const emptyProgress: Progress = { read: {} }

// 저장소를 막아 둔 브라우저에서도 글은 읽을 수 있어야 한다.
function loadProgress(): Progress {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) ?? '{}')
    return { ...emptyProgress, ...stored }
  } catch {
    return emptyProgress
  }
}

function saveProgress(progress: Progress) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress))
  } catch {}
}

// 글의 날짜와 같은 기준으로 비교하도록 이 컴퓨터의 오늘 날짜(YYYY-MM-DD)를 쓴다.
function today(): string {
  return new Date().toLocaleDateString('sv-SE')
}

export function StudyReadButton({ slug }: { slug: string }) {
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    const progress = loadProgress()
    saveProgress({ ...progress, lastOpened: slug })
    setFinished(Boolean(progress.read[slug]))
  }, [slug])

  function toggleFinished() {
    const progress = loadProgress()
    const read = { ...progress.read }
    if (finished) delete read[slug]
    else read[slug] = today()
    saveProgress({ ...progress, read })
    setFinished(!finished)
  }

  return (
    <div className="study-read">
      <button type="button" className="study-button" aria-pressed={finished} onClick={toggleFinished}>
        {finished ? '✅ 다 읽은 글 (누르면 취소)' : '다 읽었어요'}
      </button>
      <span>읽은 표시는 이 브라우저에만 남습니다.</span>
    </div>
  )
}

export function StudyDashboard({ steps, unplaced, recent }: { steps: StudyStep[]; unplaced: StudyPost[]; recent: StudyPost[] }) {
  const [progress, setProgress] = useState<Progress>(emptyProgress)

  useEffect(() => setProgress(loadProgress()), [])

  const ordered = steps.flatMap(({ step, title, posts }) => posts.map((post, index) => ({ post, step, stepTitle: title, position: index + 1, stepTotal: posts.length })))
  const readState = (post: StudyPost) => studyReadState(post, progress.read[post.slug])
  const needsReading = ({ post }: { post: StudyPost }) => readState(post) !== 'read'
  const lastOpenedIndex = ordered.findIndex(({ post }) => post.slug === progress.lastOpened)
  const lastOpened = ordered.find((entry, index) => index === lastOpenedIndex && needsReading(entry))
  // 보던 글을 다 읽었으면 그다음 글로, 뒤에 남은 글이 없으면 앞에서 건너뛴 글로 간다.
  const current = ordered.slice(Math.max(lastOpenedIndex, 0)).find(needsReading) ?? ordered.find(needsReading)
  const next = ordered.slice(current ? ordered.indexOf(current) + 1 : ordered.length).find(needsReading)
  const stepOf = (post: StudyPost) => ordered.find((entry) => entry.post.slug === post.slug)?.step

  return (
    <>
      <div className="study-today">
        <section className="study-current">
          {current ? (
            <>
              <small>{lastOpened ? '보던 글 이어서' : '여기부터 읽기'}</small>
              <h2>{current.post.title}</h2>
              <p>{current.stepTitle} · {current.stepTotal}개 중 {current.position}번째</p>
              <progress value={current.position} max={current.stepTotal} aria-label="이 단계에서 온 곳" />
              <Link className="study-button" href={`/study/${current.post.slug}`}>{lastOpened ? '이어서 보기' : '읽기'}</Link>
            </>
          ) : <h2>모든 글을 읽었습니다</h2>}
        </section>
        <section>
          {next ? (
            <Link href={`/study/${next.post.slug}`}>
              <small>다음 글</small>
              <h2>{next.post.title}</h2>
              <p>{next.stepTitle} · {next.position}번째</p>
            </Link>
          ) : null}
          <Link href="/study/certifications">
            <small>자격증</small>
            <h2>정보처리기사 실기</h2>
            <p>문제 풀기, 틀린 문제, 암기 카드</p>
          </Link>
        </section>
      </div>

      <section className="page-section">
        <h2>방금 추가한 글 <small>새로 쓰거나 고친 글이 맨 위에 나옵니다</small></h2>
        <ul className="record-list">
          {recent.map((post) => {
            const step = stepOf(post)
            return (
              <li key={post.slug}>
                <Link href={`/study/${post.slug}`}>
                  <span className={step ? 'record-type record-type-decisions' : 'record-type record-type-troubleshooting'}>{step ? `${step}단계` : '순서 미정'}</span>
                  <strong>{post.title} <ReadBadge state={readState(post)} /></strong>
                  <time dateTime={post.updatedAt ?? post.date}>{formatDate(post.updatedAt ?? post.date)}</time>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="page-section">
        <h2>공부 순서 <small>누르면 글이 펼쳐집니다</small></h2>
        {steps.map(({ step, title, posts }) => {
          const readCount = posts.filter((post) => readState(post) !== 'unread').length
          return (
            <details key={step} className="study-step" open={current?.step === step}>
              <summary>
                <b>{step}</b>
                <strong>{title}</strong>
                <progress value={readCount} max={posts.length || 1} aria-label={`${title}에서 읽은 글`} />
                <span>{readCount} / {posts.length}개</span>
              </summary>
              <StudyPostList posts={posts} currentSlug={current?.post.slug} readState={readState} />
            </details>
          )
        })}
        {unplaced.length > 0 ? (
          <details className="study-step">
            <summary><b>–</b><strong>순서 미정</strong><em>아직 단계를 정하지 않은 글입니다</em><span>{unplaced.length}개</span></summary>
            <StudyPostList posts={unplaced} readState={readState} />
          </details>
        ) : null}
        <p className="project-note">읽은 표시는 이 브라우저에만 남습니다.</p>
      </section>
    </>
  )
}

function ReadBadge({ state }: { state: ReturnType<typeof studyReadState> }) {
  if (state === 'read') return null
  return <em className="study-badge">{state === 'updated' ? '내용 추가됨' : '안 읽음'}</em>
}

function StudyPostList({ posts, currentSlug, readState }: { posts: StudyPost[]; currentSlug?: string; readState: (post: StudyPost) => ReturnType<typeof studyReadState> }) {
  return (
    <ol>
      {posts.map((post) => {
        const isCurrent = post.slug === currentSlug
        const state = readState(post)
        return (
          <li key={post.slug}>
            <Link href={`/study/${post.slug}`} aria-current={isCurrent ? 'step' : undefined}>
              <span role="img" aria-label={isCurrent ? '지금 볼 글' : state === 'unread' ? '안 읽음' : '읽음'}>{isCurrent ? '▶' : state === 'unread' ? '○' : '✅'}</span>
              {post.title} {state === 'updated' ? <ReadBadge state={state} /> : null}
            </Link>
          </li>
        )
      })}
    </ol>
  )
}
