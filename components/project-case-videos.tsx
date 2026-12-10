'use client'

import { useRef, useState } from 'react'
import { Play } from 'lucide-react'
import type { CaseVideo } from '@/lib/project-showcase'

export function ProjectCaseVideos({ videos }: { videos: CaseVideo[] }) {
  const listRef = useRef<HTMLDivElement>(null)

  // 소리가 겹치지 않게 한 번에 하나만 재생한다.
  function pauseOtherVideos(playing: HTMLVideoElement) {
    listRef.current?.querySelectorAll('video').forEach((video) => {
      if (video !== playing) video.pause()
    })
  }

  return (
    <section className="case-videos" aria-labelledby="case-videos-title">
      <h2 id="case-videos-title">같은 계좌 개설, 고객마다 다른 확인</h2>
      <p>영상을 누르면 소리와 함께 재생됩니다.</p>
      <div ref={listRef} className="case-video-list">
        {videos.map((video, index) => (
          <CaseVideoCard key={video.src} video={video} number={index + 1} onPlay={pauseOtherVideos} />
        ))}
      </div>
      <p className="case-videos-note">앱 화면은 설명을 위한 예시이며, 목소리는 AI 음성입니다.</p>
    </section>
  )
}

function CaseVideoCard({ video, number, onPlay }: { video: CaseVideo; number: number; onPlay: (playing: HTMLVideoElement) => void }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  return (
    <article className="case-video">
      <small>CASE {String(number).padStart(2, '0')}</small>
      <h3>{video.customer}</h3>
      <p>{video.summary}</p>
      <div className="case-video-frame">
        <video
          ref={videoRef}
          src={video.src}
          poster={video.poster}
          width={720}
          height={1480}
          controls={started}
          playsInline
          preload="none"
          aria-label={`${video.customer} 영상`}
          onPlay={(event) => {
            setStarted(true)
            onPlay(event.currentTarget)
          }}
        />
        {started ? null : (
          <button type="button" aria-label={`${video.customer} 영상 재생, ${video.length}`} onClick={() => videoRef.current?.play()}>
            <span className="case-video-play"><Play className="size-6" fill="currentColor" aria-hidden="true" /></span>
            <span className="case-video-length">{video.length}</span>
          </button>
        )}
      </div>
      <div className="case-video-result">
        <strong>{video.steps.length}단계</strong>
        <span>{video.counselor}</span>
      </div>
      <ol>
        {video.steps.map((step) => <li key={step}>{step}</li>)}
      </ol>
    </article>
  )
}
