export type StudyRoadmapTrack = {
  step: number
  title: string
  description: string
  categories: string[]
}

type RoadmapStudy = {
  slug: string
  prerequisites?: string[]
}

type DatedStudy = { date: string; updatedAt?: string }

export type StudyReadState = 'unread' | 'updated' | 'read'

export type StudyRoadmapContext<T extends RoadmapStudy> = {
  current: T
  prerequisites: T[]
  previous?: T
  next?: T
}

/** 현재 노트의 양이 아니라, 개념이 쌓이는 순서를 보여주는 개인 학습 지도. */
export const studyRoadmap: StudyRoadmapTrack[] = [
  {
    step: 1,
    title: 'Java와 런타임 기초',
    description: '자료구조, 메모리, 동시성처럼 다른 기술을 이해하는 기반부터 다집니다.',
    categories: ['jvm']
  },
  {
    step: 2,
    title: 'API와 애플리케이션 설계',
    description: 'JPA의 데이터 조회에서 Spring의 요청 처리와 테스트로 이어지는 흐름을 읽습니다.',
    categories: ['jpa', 'spring', 'testing']
  },
  {
    step: 3,
    title: '데이터와 검색',
    description: '트랜잭션과 인덱스에서 출발해 검색 품질과 추천 파이프라인까지 확장합니다.',
    categories: ['database', 'es']
  },
  {
    step: 4,
    title: '분산 시스템과 관측성',
    description: '이벤트와 복구를 익힌 뒤 캐시 경합, 로그와 추적을 연결해 서비스 사이의 문제를 살펴봅니다.',
    categories: ['msa', 'cs']
  },
  {
    step: 5,
    title: '배포와 운영',
    description: 'AWS와 컨테이너, Kubernetes, CI/CD를 실제 운영 검증의 흐름으로 묶습니다.',
    categories: ['aws', 'docker', 'kubernetes', 'cicd']
  },
  {
    step: 6,
    title: '정산과 배치',
    description: '거래와 기간을 정한 뒤 대사, 실패 재전송과 배치 재시작을 구분합니다.',
    categories: ['batch']
  },
  {
    step: 7,
    title: 'AI 이해와 활용',
    description: 'AI 도구가 어떤 재료와 순서로 만들어지고 어떻게 쓰이는지 익힙니다.',
    categories: ['ai']
  },
  {
    step: 8,
    title: '보안',
    description: '웹에서 자주 뚫리는 길을 알고, 만들기 전에 입구마다 막는 법을 익힙니다.',
    categories: ['security']
  }
]

// 카테고리 안에서는 발행일보다 선행 개념을 우선한다. 여기 없는 글은 placeStudyPosts가 자리를 정한다.
export const studyReadingOrder: Record<string, string[]> = {
  cs: [
    'index-inverted-index-and-indexing', 'composite-index-and-filesort',
    'connection-pool-bottleneck', 'database-bottleneck-diagnosis',
    'transaction-rollback-boundaries', 'replication-lag-and-read-after-write',
    'redis-ttl-and-eviction', 'cache-stampede-and-single-flight',
    'cache-miss-duplicate-load-diagnosis', 'single-flight-shared-future',
    'cancellation-propagation', 'async-throughput-and-queue-latency',
    'logs-metrics-traces', 'structured-json-logs', 'trace-span-event-identifiers',
    'log-collection-and-search', 'kibana-data-view-and-saved-objects',
    'actuator-health-and-readiness',
    'graceful-shutdown-and-traffic-draining', 'prometheus-metric-scraping',
    'metric-label-cardinality', 'grafana-payment-dashboard',
    'alert-evaluation-and-notification', 'kafka-lag-diagnosis',
    'opentelemetry-trace-waterfall', 'loki-labels-and-log-search',
    'retry-backoff-jitter-budget', 'circuit-breaker-open-and-recovery',
    'fallback-safe-results', 'bulkhead-concurrent-call-isolation',
    'rate-limiting-request-budget', 'token-bucket-and-bucket4j',
    'redis-shared-rate-limit', 'http-retry-after-and-failure-response',
    'resilience-pattern-boundaries', 'utc-and-local-day-boundaries',
    'load-test-shapes-and-tool-choice', 'sharding-design-decisions'
  ],
  jvm: [
    'java-code-reading-basics', 'java-primitive-and-reference-types',
    'java-value-reference-and-object', 'java-equality-identity-and-equals',
    'oop-polymorphism-and-interfaces', 'collections-and-generics',
    'arraylist-vs-linkedlist', 'hashmap-collision-resize-and-lookup',
    'equals-hashcode-and-immutability', 'exceptions-and-resource-safety',
    'gc-roots-reachability-and-memory-reclaim', 'heap-memory-reclaim',
    'concurrency-and-completablefuture', 'modern-java-records-optionals-streams',
    'choosing-collections-for-search-ranking', 'junior-java-interview-expectations'
  ],
  spring: [
    'reading-spring-java-with-di-and-ports', 'open-in-view-connection-hold',
    'spring-batch-chunk-processing', 'row-chain-versioning'
  ],
  jpa: [
    'orm-basics', 'persistence-context-and-fetch-strategy',
    'transactional-and-propagation', 'n-plus-one-problem', 'specification-and-pageable'
  ],
  testing: ['java-backend-testing-basics', 'frontend-e2e-without-backend'],
  database: [
    'rdb-vs-nosql', 'btree-index-and-normalization', 'connection-pool-hikaricp',
    'isolation-levels-and-locking', 'stock-concurrency-control', 'deadlock-lock-ordering',
    'watermark-incremental-sync', 'pgvector-hnsw-partial-index'
  ],
  es: [
    'search-system-and-es-basics', 'mapping-and-field-types', 'analyzer-and-nori',
    'query-dsl-and-relevance', 'aggregation-log-analysis', 'search-suggest-autocomplete',
    'vector-search-knn', 'vector-quantization-and-storage-cost',
    'reciprocal-rank-fusion', 'hybrid-search-ranking-pipeline',
    'search-recommendation-design-and-qa', 'search-event-log-pipeline',
    'behavioral-recommendation-design', 'security-authentication-and-tls'
  ],
  msa: [
    'project-based-backend-learning-guide', 'msa-prompthub-service-map',
    'prompthub-complete-learning-roadmap', 'async-event-processing-foundations',
    'kafka-offset-lag-reprocessing-idempotency', 'outbox-inbox-when-needed',
    'outbox-inbox-per-service'
  ],
  aws: ['s3-presigned-url'],
  docker: ['multi-stage-build'],
  kubernetes: [
    'cluster-control-plane-worker', 'pod-lifecycle', 'deployment-vs-statefulset',
    'service-and-ingress', 'storage-secret-configmap', 'resource-requests-and-limits',
    'oom-killed-and-java-memory', 'cronjob-schedule-and-idempotency',
    'deployment-operational-verification'
  ],
  cicd: ['github-actions-parallel-build-registry'],
  batch: [
    'transaction-and-settlement-model', 'settlement-period-boundaries',
    'reconciliation-and-result-verification', 'failed-delivery-and-idempotent-retry',
    'job-step-and-restart-identity'
  ],
  ai: ['recipe-and-restaurant-ai-tools', 'ai-finds-danger'],
  security: ['owasp-top-10', 'cwe-top-25', 'korea-public-secure-coding']
}

export function orderStudyPosts<T extends { slug: string }>(posts: T[], category: string): T[] {
  const recommended = studyReadingOrder[category] ?? []
  const rank = new Map(recommended.map((slug, index) => [`${category}/${slug}`, index]))
  return [...posts].sort((left, right) =>
    (rank.get(left.slug) ?? Infinity) - (rank.get(right.slug) ?? Infinity)
  )
}

export function getStudyRoadmapSlugs(): string[] {
  return studyRoadmap.flatMap((track) =>
    track.categories.flatMap((category) =>
      (studyReadingOrder[category] ?? []).map((slug) => `${category}/${slug}`)
    )
  )
}

function placeTrackPosts<T extends RoadmapStudy>(posts: T[], track: StudyRoadmapTrack): T[] {
  const orderedSlugs = track.categories.flatMap((category) =>
    (studyReadingOrder[category] ?? []).map((slug) => `${category}/${slug}`)
  )
  const trackPosts = posts.filter((post) => track.categories.includes(post.slug.split('/')[0]))
  const placed = orderedSlugs.flatMap((slug) => trackPosts.find((post) => post.slug === slug) ?? [])

  for (const post of trackPosts.filter((entry) => !orderedSlugs.includes(entry.slug))) {
    const lastPrerequisite = placed.findLastIndex((entry) => post.prerequisites?.includes(entry.slug))
    placed.splice(lastPrerequisite === -1 ? placed.length : lastPrerequisite + 1, 0, post)
  }
  return placed
}

/** 모든 글을 단계에 놓는다. 주제에 맞는 단계가 없는 글은 unplaced로 돌려준다. */
export function placeStudyPosts<T extends RoadmapStudy>(posts: T[]): {
  steps: { track: StudyRoadmapTrack; posts: T[] }[]
  unplaced: T[]
} {
  const steps = studyRoadmap.map((track) => ({ track, posts: placeTrackPosts(posts, track) }))
  const placedSlugs = new Set(steps.flatMap((step) => step.posts.map((post) => post.slug)))
  return { steps, unplaced: posts.filter((post) => !placedSlugs.has(post.slug)) }
}

const lastChanged = (post: DatedStudy) => post.updatedAt ?? post.date

export function sortByRecentChange<T extends DatedStudy>(posts: T[]): T[] {
  return [...posts].sort((left, right) => lastChanged(right).localeCompare(lastChanged(left)))
}

export function studyReadState(post: DatedStudy, readAt: string | undefined): StudyReadState {
  if (!readAt) return 'unread'
  return lastChanged(post) > readAt ? 'updated' : 'read'
}

export function getStudyRoadmapContext<T extends RoadmapStudy>(
  posts: T[],
  slug: string
): StudyRoadmapContext<T> | undefined {
  const roadmapPosts = placeStudyPosts(posts).steps.flatMap((step) => step.posts)
  const currentIndex = roadmapPosts.findIndex((post) => post.slug === slug)

  if (currentIndex === -1) return undefined

  const current = roadmapPosts[currentIndex]
  const postBySlug = new Map(roadmapPosts.map((post) => [post.slug, post]))
  const prerequisites = (current.prerequisites ?? [])
    .filter((prerequisiteSlug) => prerequisiteSlug !== current.slug)
    .map((prerequisiteSlug) => postBySlug.get(prerequisiteSlug))
    .filter((post): post is T => Boolean(post))

  return {
    current,
    prerequisites,
    previous: roadmapPosts[currentIndex - 1],
    next: roadmapPosts[currentIndex + 1]
  }
}
