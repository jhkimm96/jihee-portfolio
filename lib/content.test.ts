import { describe, expect, it } from 'vitest'
import {
  sortProjects,
  groupProjectsBySection,
  getAdjacentProjects,
  mergeProjectRecords,
  findProjectBySlug,
  publishedOnly,
  sortByDateDesc,
  troubleshootingForProject,
  decisionsForProject,
  findDecisionTitle,
  groupByCategory,
  findBySlugPath,
  qualityScopes,
  qualityTrendForScope,
  severityTotals,
  type ProjectEntry,
  type TroubleshootingEntry,
  type DecisionEntry,
  type QualityEntry
} from './content'

const project = (overrides: Partial<ProjectEntry>): ProjectEntry => ({
  slug: 'demo',
  title: 'Demo',
  description: 'desc',
  period: '2026.01 - 2026.02',
  team: '개인 프로젝트',
  role: 'Backend',
  highlight: 'Key outcome',
  responsibility: 'Backend systems',
  contributions: ['Built the API'],
  stack: [],
  github: 'https://github.com/example/demo',
  status: 'archived',
  statusNote: '',
  section: 'other',
  order: 99,
  caseProblem: '',
  caseDecision: '',
  caseResult: '',
  content: '',
  ...overrides
})

describe('groupProjectsBySection', () => {
  const projects = [
    project({ slug: 'game', section: 'game' }),
    project({ slug: 'old-work', section: 'work', order: 2 }),
    project({ slug: 'main', section: 'featured' }),
    project({ slug: 'first-work', section: 'work', order: 1 })
  ]

  it('대표, 실무, 게임 순서로 나누고 각 묶음은 정한 차례로 놓는다', () => {
    expect(groupProjectsBySection(projects).map((group) => [group.section, group.projects.map((entry) => entry.slug)])).toEqual([
      ['featured', ['main']],
      ['work', ['first-work', 'old-work']],
      ['game', ['game']]
    ])
  })

  it('차례가 같으면 최근 프로젝트를 먼저 놓는다', () => {
    const sameOrder = [project({ slug: 'old', period: '2025.01' }), project({ slug: 'new', period: '2026.01' })]
    expect(sortProjects(sameOrder).map((entry) => entry.slug)).toEqual(['new', 'old'])
  })
})

describe('getAdjacentProjects', () => {
  const projects = [project({ slug: 'a', order: 1 }), project({ slug: 'b', order: 2 }), project({ slug: 'c', order: 3 })]

  it('첫 프로젝트에는 이전이, 마지막 프로젝트에는 다음이 없다', () => {
    expect(getAdjacentProjects(projects, 'a').previous).toBeUndefined()
    expect(getAdjacentProjects(projects, 'c').next).toBeUndefined()
  })

  it('가운데 프로젝트는 앞뒤 프로젝트를 모두 찾는다', () => {
    const { previous, next } = getAdjacentProjects(projects, 'b')
    expect([previous?.slug, next?.slug]).toEqual(['a', 'c'])
  })
})

describe('mergeProjectRecords', () => {
  it('한 프로젝트의 서로 다른 기록을 최신순으로 합친다', () => {
    const entry = (slug: string, date: string) => ({ slug, date, title: slug, project: 'demo', draft: false })
    const records = mergeProjectRecords({
      troubleshooting: [entry('demo/t', '2026-01-01')],
      decisions: [entry('demo/d', '2026-03-01')],
      reviews: [entry('demo/r', '2026-02-01'), { ...entry('other/r', '2026-04-01'), project: 'other' }],
      quality: [{ ...entry('demo/q', '2026-05-01'), draft: true }]
    }, 'demo')
    expect(records.map((record) => [record.type, record.href])).toEqual([
      ['decisions', '/decisions/demo/d'],
      ['reviews', '/reviews/demo/r'],
      ['troubleshooting', '/troubleshooting/demo/t']
    ])
  })
})

describe('findProjectBySlug', () => {
  it('returns the matching project', () => {
    const projects = [project({ slug: 'a' }), project({ slug: 'b' })]
    expect(findProjectBySlug(projects, 'b')?.slug).toBe('b')
  })

  it('returns undefined when no project matches', () => {
    expect(findProjectBySlug([project({ slug: 'a' })], 'missing')).toBeUndefined()
  })
})

const troubleshootingEntry = (overrides: Partial<TroubleshootingEntry>): TroubleshootingEntry => ({
  slug: 'demo/category/post',
  project: 'demo',
  category: 'category',
  title: 'Post',
  date: '2026-01-01',
  draft: false,
  content: '',
  ...overrides
})

describe('publishedOnly', () => {
  it('excludes draft entries', () => {
    const entries = [troubleshootingEntry({ slug: 'a', draft: false }), troubleshootingEntry({ slug: 'b', draft: true })]
    expect(publishedOnly(entries).map((e) => e.slug)).toEqual(['a'])
  })
})

describe('sortByDateDesc', () => {
  it('orders entries from newest to oldest', () => {
    const entries = [
      troubleshootingEntry({ slug: 'old', date: '2026-01-01' }),
      troubleshootingEntry({ slug: 'new', date: '2026-06-01' })
    ]
    expect(sortByDateDesc(entries).map((e) => e.slug)).toEqual(['new', 'old'])
  })
})

describe('troubleshootingForProject', () => {
  it('groups published entries for the given project by category, excluding drafts and other projects', () => {
    const entries = [
      troubleshootingEntry({ slug: 'a', project: 'demo', category: 'security' }),
      troubleshootingEntry({ slug: 'b', project: 'demo', category: 'security' }),
      troubleshootingEntry({ slug: 'c', project: 'demo', category: 'deployment', draft: true }),
      troubleshootingEntry({ slug: 'd', project: 'other', category: 'security' })
    ]
    const result = troubleshootingForProject(entries, 'demo')
    expect(Object.keys(result)).toEqual(['security'])
    expect(result.security.map((e) => e.slug)).toEqual(['a', 'b'])
  })
})

describe('groupByCategory', () => {
  it('groups entries by their category field', () => {
    const entries = [
      troubleshootingEntry({ slug: 'a', category: 'spring' }),
      troubleshootingEntry({ slug: 'b', category: 'es' }),
      troubleshootingEntry({ slug: 'c', category: 'spring' })
    ]
    const result = groupByCategory(entries)
    expect(result.spring.map((e) => e.slug)).toEqual(['a', 'c'])
    expect(result.es.map((e) => e.slug)).toEqual(['b'])
  })
})

const decisionEntry = (overrides: Partial<DecisionEntry>): DecisionEntry => ({
  slug: 'demo/general/decision',
  project: 'demo',
  category: 'general',
  title: 'Decision',
  date: '2026-01-01',
  status: 'accepted',
  draft: false,
  content: '',
  ...overrides
})

describe('decisionsForProject', () => {
  it('groups published decisions for the given project by category, excluding drafts and other projects', () => {
    const entries = [
      decisionEntry({ slug: 'a', project: 'demo', category: 'general' }),
      decisionEntry({ slug: 'b', project: 'demo', category: 'general', status: 'superseded', supersededBy: 'demo/general/a' }),
      decisionEntry({ slug: 'c', project: 'demo', category: 'general', draft: true }),
      decisionEntry({ slug: 'd', project: 'other', category: 'general' })
    ]
    const result = decisionsForProject(entries, 'demo')
    expect(Object.keys(result)).toEqual(['general'])
    expect(result.general.map((e) => e.slug)).toEqual(['a', 'b'])
  })
})

describe('findDecisionTitle', () => {
  it('returns the title of the matching decision', () => {
    const entries = [decisionEntry({ slug: 'demo/general/a', title: '결정 A' })]
    expect(findDecisionTitle(entries, 'demo/general/a')).toBe('결정 A')
  })

  it('falls back to the slug itself when no decision matches', () => {
    expect(findDecisionTitle([], 'demo/general/missing')).toBe('demo/general/missing')
  })
})

describe('findBySlugPath', () => {
  it('finds the entry whose slug matches the joined path', () => {
    const entries = [troubleshootingEntry({ slug: 'demo/security/403' })]
    expect(findBySlugPath(entries, ['demo', 'security', '403'])?.slug).toBe('demo/security/403')
  })

  it('returns undefined when no entry matches', () => {
    const entries = [troubleshootingEntry({ slug: 'demo/security/403' })]
    expect(findBySlugPath(entries, ['nope'])).toBeUndefined()
  })
})

const qualityEntry = (overrides: Partial<QualityEntry>): QualityEntry => ({
  slug: 'prompthub/product-service-2026-07-20',
  project: 'prompthub',
  scope: 'product-service',
  title: '스냅샷',
  date: '2026-07-20',
  score: 80,
  formulaVersion: 1,
  metrics: { locTotal: 100, files: 10, duplicationBlocks: 0, duplicationPct: 0, oversizedClasses: 0 },
  findings: [
    { category: 'controller-thin', high: 1, medium: 2, low: 3 },
    { category: 'dead-code', high: 0, medium: 1, low: 0 }
  ],
  draft: false,
  content: '',
  ...overrides
})

describe('qualityScopes', () => {
  it('returns unique scopes sorted alphabetically', () => {
    const entries = [
      qualityEntry({ scope: 'user-service' }),
      qualityEntry({ scope: 'product-service' }),
      qualityEntry({ scope: 'product-service', date: '2026-07-01' })
    ]
    expect(qualityScopes(entries)).toEqual(['product-service', 'user-service'])
  })

  it('excludes drafts', () => {
    expect(qualityScopes([qualityEntry({ draft: true })])).toEqual([])
  })
})

describe('qualityTrendForScope', () => {
  it('filters by scope and sorts by date ascending', () => {
    const entries = [
      qualityEntry({ date: '2026-07-20', scope: 'product-service' }),
      qualityEntry({ date: '2026-07-01', scope: 'product-service' }),
      qualityEntry({ date: '2026-07-10', scope: 'user-service' })
    ]
    expect(qualityTrendForScope(entries, 'product-service').map((e) => e.date)).toEqual([
      '2026-07-01',
      '2026-07-20'
    ])
  })

  it('excludes drafts', () => {
    expect(qualityTrendForScope([qualityEntry({ draft: true })], 'product-service')).toEqual([])
  })
})

describe('severityTotals', () => {
  it('sums finding counts across categories', () => {
    expect(severityTotals(qualityEntry({}))).toEqual({ high: 1, medium: 3, low: 3 })
  })
})
