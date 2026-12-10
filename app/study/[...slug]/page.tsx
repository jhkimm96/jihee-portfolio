import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { notFound } from 'next/navigation'
import { PostArticle } from '@/components/post-article'
import { StudyReadButton } from '@/components/study-progress'
import { StudyCategory } from '@/components/study-category'
import { getPublishedStudy, getStudyBySlugPath, getStudyCategories, getStudyCategorySummaries } from '@/lib/content-data'
import { formatCategory } from '@/lib/format'
import { getStudyRoadmapContext } from '@/lib/study-roadmap'

export function generateStaticParams() {
  const posts = getPublishedStudy().map((entry) => ({ slug: entry.slug.split('/') }))
  const categories = getStudyCategories().map((category) => ({ slug: [category] }))
  return [...posts, ...categories]
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string[] }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getStudyBySlugPath(slug)
  if (post) {
    return { title: post.title, description: post.summary ?? post.title }
  }
  if (slug.length === 1 && getStudyCategories().includes(slug[0])) {
    return { title: `${formatCategory(slug[0])} — Study` }
  }
  return {}
}

export default async function StudyDetailPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params
  const post = getStudyBySlugPath(slug)

  if (post) {
    const roadmapContext = getStudyRoadmapContext(getPublishedStudy(), post.slug)
    const related = post.related
      .map((relatedSlug) => getStudyBySlugPath(relatedSlug.split('/')))
      .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry))
      .map((entry) => ({ href: `/study/${entry.slug}`, title: entry.title }))
    const studyGuide = roadmapContext
      ? {
          question: post.question,
          answer: post.summary,
          prerequisites: roadmapContext.prerequisites.map((entry) => ({
            href: `/study/${entry.slug}`,
            title: entry.title
          })),
          previous: roadmapContext.previous
            ? { href: `/study/${roadmapContext.previous.slug}`, title: roadmapContext.previous.title }
            : undefined,
          next: roadmapContext.next
            ? { href: `/study/${roadmapContext.next.slug}`, title: roadmapContext.next.title }
            : undefined
        }
      : undefined
    return (
      <PostArticle
        backHref="/study"
        backLabel="공부"
        title={post.title}
        date={post.date}
        updatedAt={post.updatedAt}
        content={post.content}
        tags={post.tags}
        badges={[{ label: post.category, kind: 'category' }, { label: post.status }]}
        related={related}
        studyGuide={studyGuide}
        afterContent={<StudyReadButton slug={post.slug} />}
        studyCategories={getStudyCategorySummaries().map(({ category, count }) => ({ category, count }))}
      />
    )
  }

  if (slug.length === 1 && getStudyCategories().includes(slug[0])) {
    const category = slug[0]
    return (
      <div className="ink-signal-page ink-signal-study-category mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <Link
          href="/study"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          공부
        </Link>
        <h1 className="mt-4 mb-8 text-2xl font-bold tracking-tight sm:text-3xl">{formatCategory(category)}</h1>
        <StudyCategory category={category} />
      </div>
    )
  }

  notFound()
}
