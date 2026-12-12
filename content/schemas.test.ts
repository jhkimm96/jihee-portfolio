import { describe, expect, it } from 'vitest'
import {
  projectFrontmatterSchema,
  troubleshootingFrontmatterSchema,
  studyFrontmatterSchema,
  decisionFrontmatterSchema,
  aboutFrontmatterSchema,
  resumeFrontmatterSchema,
  qualityFrontmatterSchema,
  QUALITY_CATEGORIES
} from './schemas'

describe('projectFrontmatterSchema', () => {
  it('accepts a valid project frontmatter', () => {
    const result = projectFrontmatterSchema.safeParse({
      title: 'Prompthub',
      description: 'AI 프롬프트 마켓플레이스',
      period: '2026.03 - 2026.05',
      team: '개인 프로젝트',
      role: 'Backend',
      highlight: '검색 품질 개선 과정을 기록했습니다.',
      responsibility: '검색 시스템 백엔드',
      contributions: ['검색 API 구현'],
      stack: ['Spring Boot', 'MySQL'],
      github: 'https://github.com/example/prompthub',
      status: 'archived',
      statusNote: 'AWS 운영 기간 종료로 현재 서버 중단',
      caseProblem: '문제',
      caseDecision: '한 일',
      caseResult: '결과',
      section: 'featured'
    })
    expect(result.success).toBe(true)
  })

  it('rejects a project missing the required github field', () => {
    const result = projectFrontmatterSchema.safeParse({
      title: 'Prompthub',
      description: 'AI 프롬프트 마켓플레이스',
      period: '2026.03 - 2026.05',
      team: '개인 프로젝트',
      role: 'Backend',
      highlight: '공유 링크 보안을 설계했습니다.',
      stack: ['Spring Boot'],
      status: 'archived',
      statusNote: '중단됨'
    })
    expect(result.success).toBe(false)
  })

  it('rejects an invalid status value', () => {
    const result = projectFrontmatterSchema.safeParse({
      title: 'Prompthub',
      description: 'AI 프롬프트 마켓플레이스',
      period: '2026.03 - 2026.05',
      team: '개인 프로젝트',
      role: 'Backend',
      stack: ['Spring Boot'],
      github: 'https://github.com/example/prompthub',
      status: 'not-a-real-status',
      statusNote: '중단됨'
    })
    expect(result.success).toBe(false)
  })

  it('accepts a project with an optional demo url', () => {
    const result = projectFrontmatterSchema.safeParse({
      title: 'Career Link',
      description: '설명',
      period: '2026.06 - 2026.07',
      team: '개인 프로젝트',
      role: 'Backend',
      highlight: '공유 링크 보안을 설계했습니다.',
      responsibility: '인증 시스템 백엔드',
      contributions: ['JWT 인증 구현'],
      stack: ['Spring Boot'],
      github: 'https://github.com/example/career-link',
      demo: 'https://career-link.example.com',
      status: 'live',
      statusNote: '운영 중',
      caseProblem: '문제',
      caseDecision: '한 일',
      caseResult: '결과',
      section: 'featured'
    })
    expect(result.success).toBe(true)
  })
})

describe('troubleshootingFrontmatterSchema', () => {
  it('defaults draft to false when omitted', () => {
    const result = troubleshootingFrontmatterSchema.parse({
      title: '403 에러 해결',
      date: '2026-05-01'
    })
    expect(result.draft).toBe(false)
  })

  it('rejects tags that are not strings', () => {
    const result = troubleshootingFrontmatterSchema.safeParse({
      title: '403 에러 해결',
      date: '2026-05-01',
      tags: [123]
    })
    expect(result.success).toBe(false)
  })
})

describe('studyFrontmatterSchema', () => {
  it('accepts minimal valid study frontmatter', () => {
    const result = studyFrontmatterSchema.parse({
      title: 'Spring Batch 정리',
      date: '2026-05-01'
    })
    expect(result.status).toBe('growing')
    expect(result.related).toEqual([])
  })
})

describe('decisionFrontmatterSchema', () => {
  it('defaults status to accepted and draft to false when omitted', () => {
    const result = decisionFrontmatterSchema.parse({
      title: '공유 링크 검증 방식 결정',
      date: '2026-07-02'
    })
    expect(result.status).toBe('accepted')
    expect(result.draft).toBe(false)
  })

  it('accepts a superseded decision with supersededBy', () => {
    const result = decisionFrontmatterSchema.safeParse({
      title: '공유 링크 검증을 매 요청마다 DB 조회로 처리',
      date: '2026-06-18',
      status: 'superseded',
      supersededBy: 'career-link/general/share-link-verify-with-redis-cache'
    })
    expect(result.success).toBe(true)
  })

  it('rejects an invalid status value', () => {
    const result = decisionFrontmatterSchema.safeParse({
      title: '결정',
      date: '2026-07-02',
      status: 'proposed'
    })
    expect(result.success).toBe(false)
  })

  it('rejects tags that are not strings', () => {
    const result = decisionFrontmatterSchema.safeParse({
      title: '결정',
      date: '2026-07-02',
      tags: [123]
    })
    expect(result.success).toBe(false)
  })
})

describe('aboutFrontmatterSchema', () => {
  it('rejects an invalid email', () => {
    const result = aboutFrontmatterSchema.safeParse({
      name: '김지희',
      role: 'Backend Developer',
      email: 'not-an-email'
    })
    expect(result.success).toBe(false)
  })

  it('accepts an optional location', () => {
    const result = aboutFrontmatterSchema.safeParse({
      name: '김지희',
      role: 'Backend Developer',
      location: 'Seoul, KR'
    })
    expect(result.success).toBe(true)
  })
})

describe('resumeFrontmatterSchema', () => {
  it('accepts empty experience/education/skills arrays', () => {
    const result = resumeFrontmatterSchema.safeParse({
      experience: [],
      education: [],
      skills: []
    })
    expect(result.success).toBe(true)
  })

  it('rejects malformed experience entries', () => {
    const result = resumeFrontmatterSchema.safeParse({
      experience: [{ company: '회사' }],
      education: [],
      skills: []
    })
    expect(result.success).toBe(false)
  })

  it('accepts an optional summary', () => {
    const result = resumeFrontmatterSchema.safeParse({
      summary: '요약 문단',
      experience: [],
      education: [],
      skills: []
    })
    expect(result.success).toBe(true)
  })

  it('accepts experience with optional highlights', () => {
    const result = resumeFrontmatterSchema.safeParse({
      experience: [
        { company: 'A', period: '2024', role: 'Dev', description: 'desc', highlights: ['did X', 'did Y'] }
      ],
      education: [],
      skills: []
    })
    expect(result.success).toBe(true)
  })

  it('rejects skills expressed as flat strings (must be grouped)', () => {
    const result = resumeFrontmatterSchema.safeParse({
      experience: [],
      education: [],
      skills: ['Java', 'Spring Boot']
    })
    expect(result.success).toBe(false)
  })

  it('accepts skills grouped by category', () => {
    const result = resumeFrontmatterSchema.safeParse({
      experience: [],
      education: [],
      skills: [{ group: 'Language', items: ['Java', 'TypeScript'] }]
    })
    expect(result.success).toBe(true)
  })

  it('accepts certificates with an optional issuer', () => {
    const result = resumeFrontmatterSchema.safeParse({
      experience: [],
      education: [],
      skills: [],
      certificates: [{ name: '정보처리기사', date: '2024-06', issuer: '한국산업인력공단' }]
    })
    expect(result.success).toBe(true)
  })
})

const validQualityFrontmatter = () => ({
  title: 'product-service 품질 스냅샷 (2026-07-20)',
  date: '2026-07-20',
  scope: 'product-service',
  score: 78.5,
  formulaVersion: 1,
  metrics: {
    locTotal: 12345,
    files: 180,
    duplicationBlocks: 14,
    duplicationPct: 4.2,
    oversizedClasses: 3
  },
  findings: QUALITY_CATEGORIES.map((category) => ({ category, high: 0, medium: 1, low: 2 }))
})

describe('qualityFrontmatterSchema', () => {
  it('accepts a valid quality frontmatter with all known categories', () => {
    expect(qualityFrontmatterSchema.safeParse(validQualityFrontmatter()).success).toBe(true)
  })

  it('accepts a legacy quality frontmatter with the original 11 categories', () => {
    const data = validQualityFrontmatter()
    data.findings = data.findings.slice(0, 11)
    expect(qualityFrontmatterSchema.safeParse(data).success).toBe(true)
  })

  it('rejects an unknown category', () => {
    const data = validQualityFrontmatter()
    data.findings[0] = { category: 'not-a-category' as never, high: 0, medium: 0, low: 0 }
    expect(qualityFrontmatterSchema.safeParse(data).success).toBe(false)
  })

  it('rejects a score above 100', () => {
    const data = { ...validQualityFrontmatter(), score: 101 }
    expect(qualityFrontmatterSchema.safeParse(data).success).toBe(false)
  })

  it('rejects negative finding counts', () => {
    const data = validQualityFrontmatter()
    data.findings[0] = { category: QUALITY_CATEGORIES[0], high: -1, medium: 0, low: 0 }
    expect(qualityFrontmatterSchema.safeParse(data).success).toBe(false)
  })

  it('exposes the current 16 quality categories', () => {
    expect(QUALITY_CATEGORIES).toHaveLength(16)
    expect(QUALITY_CATEGORIES[15]).toBe('folder-structure')
    expect(QUALITY_CATEGORIES[0]).toBe('controller-thin')
    expect(QUALITY_CATEGORIES[10]).toBe('service-boundary')
    expect(QUALITY_CATEGORIES[13]).toBe('cohesion-coupling')
  })
})
