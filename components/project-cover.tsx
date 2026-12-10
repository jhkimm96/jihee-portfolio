import Image from 'next/image'
import { cn } from '@/lib/utils'
import { projectShowcases } from '@/lib/project-showcase'

const toneClass = { blue: 'project-cover-blue', sand: 'project-cover-sand' }

export function ProjectCover({ slug, title, priority }: { slug: string; title: string; priority?: boolean }) {
  const { images, tone } = projectShowcases[slug].cover
  return (
    <div className={cn('project-cover', tone && toneClass[tone])}>
      {images.map((src, index) => (
        <div key={src}>
          <Image src={src} alt={`${title} 화면${images.length > 1 ? ` ${index + 1}` : ''}`} fill sizes="(min-width: 768px) 60vw, 100vw" className="object-contain" priority={priority} />
        </div>
      ))}
    </div>
  )
}
