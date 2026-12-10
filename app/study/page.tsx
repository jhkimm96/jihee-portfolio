import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader, EmptyState } from '@/components/page-header'
import { PostCard } from '@/components/post-card'
import { StudyDashboard } from '@/components/study-progress'
import type { StudyEntry } from '@/lib/content'
import { getPublishedStudy, getStudyCategorySummaries } from '@/lib/content-data'
import { formatCategory } from '@/lib/format'
import { placeStudyPosts, sortByRecentChange } from '@/lib/study-roadmap'

export const metadata: Metadata = {
  title: '공부',
  description: '공부한 글을 순서대로 읽고, 새로 추가한 글을 확인합니다.'
}

const recentCount = 5

// 글 본문은 빼고 목록에 필요한 것만 브라우저로 보낸다.
function toListItem({ slug, title, date, updatedAt }: StudyEntry) {
  return { slug, title, date: date.slice(0, 10), updatedAt: updatedAt?.slice(0, 10) }
}

function matchesQuery(post: StudyEntry, query: string): boolean {
  return [post.title, post.summary, post.content, post.category, ...(post.tags ?? [])]
    .filter(Boolean)
    .join(' ')
    .toLocaleLowerCase('ko')
    .includes(query)
}

export default async function StudyPage({
  searchParams
}: {
  searchParams: Promise<{ view?: string; q?: string; category?: string }>
}) {
  const params = await searchParams
  const query = params.q?.trim().toLocaleLowerCase('ko') ?? ''
  const selectedCategory = params.category ?? ''
  const browsing = Boolean(query || selectedCategory || params.view === 'latest')
  const allPosts = getPublishedStudy()

  return (
    <div className="ink-signal-page mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <PageHeader title={browsing ? '공부한 글 찾기' : '오늘 공부'} />
      {browsing
        ? <StudySearchResults posts={allPosts.filter((post) => (!selectedCategory || post.category === selectedCategory) && matchesQuery(post, query))} />
        : <StudyToday posts={allPosts} />}
      <StudySearch query={params.q ?? ''} selectedCategory={selectedCategory} browsing={browsing} />
    </div>
  )
}

function StudyToday({ posts }: { posts: StudyEntry[] }) {
  const { steps, unplaced } = placeStudyPosts(posts)
  return (
    <StudyDashboard
      steps={steps.map(({ track, posts: stepPosts }) => ({ step: track.step, title: track.title, posts: stepPosts.map(toListItem) }))}
      unplaced={unplaced.map(toListItem)}
      recent={sortByRecentChange(posts).slice(0, recentCount).map(toListItem)}
    />
  )
}

function StudySearchResults({ posts }: { posts: StudyEntry[] }) {
  if (posts.length === 0) return <div className="mt-8"><EmptyState message="조건에 맞는 글이 없습니다." /></div>
  return (
    <div className="mt-8 grid grid-cols-1 gap-3">
      {posts.map((post) => <PostCard key={post.slug} href={`/study/${post.slug}`} title={post.title} date={post.updatedAt ?? post.date} summary={post.summary} tags={post.tags} badges={[{ label: post.category, kind: 'category' }]} />)}
    </div>
  )
}

function StudySearch({ query, selectedCategory, browsing }: { query: string; selectedCategory: string; browsing: boolean }) {
  return (
    <section className="page-section" aria-labelledby="study-search-title">
      <h2 id="study-search-title">글 찾기</h2>
      <form action="/study" className="flex max-w-xl gap-2">
        {selectedCategory ? <input type="hidden" name="category" value={selectedCategory} /> : null}
        <input type="search" name="q" defaultValue={query} placeholder="예: 트랜잭션, 쿠버네티스" aria-label="공부한 글 검색" className="h-11 min-w-0 flex-1 rounded-lg border border-border bg-background px-3 text-base" />
        <button type="submit" className="study-button">검색</button>
      </form>
      <nav className="filter-chips" aria-label="주제 고르기">
        {browsing ? <Link href="/study">← 오늘 공부</Link> : null}
        {getStudyCategorySummaries().map(({ category, count }) => (
          <Link key={category} href={`/study?category=${encodeURIComponent(category)}`} aria-current={selectedCategory === category ? 'true' : undefined}>{formatCategory(category)} {count}</Link>
        ))}
        <Link href="/study/paths">프로젝트별로 보기</Link>
      </nav>
    </section>
  )
}
