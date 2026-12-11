import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const studyFolder = join(process.cwd(), 'content/study')
const publicFolder = join(process.cwd(), 'public')

const movies = readdirSync(studyFolder, { recursive: true, encoding: 'utf8' })
  .filter((file) => file.endsWith('.mdx'))
  .flatMap((file) => {
    const address = readFileSync(join(studyFolder, file), 'utf8').match(/<iframe[^>]+src="(\/study-movie\/[^"]+)"/)?.[1]
    return address ? [{ file, page: join(publicFolder, address) }] : []
  })

describe('영상이 있는 공부 글', () => {
  it('한 편 이상 있다', () => {
    expect(movies.length).toBeGreaterThan(0)
  })

  it.each(movies)('$file: 장면 파일과 재생기가 있다', ({ page }) => {
    expect(existsSync(page)).toBe(true)
    expect(existsSync(join(publicFolder, 'study-movie/player.js'))).toBe(true)
    expect(existsSync(join(publicFolder, 'study-movie/player.css'))).toBe(true)
  })

  it.each(movies)('$file: 목소리를 쓰면 장면 수만큼 빠짐없이 있다', ({ page }) => {
    const source = readFileSync(page, 'utf8')
    const sceneCount = source.match(/^\s*line:/gm)?.length ?? 0
    const voiceFolder = join(page, '../voice')
    const voices = existsSync(voiceFolder) ? readdirSync(voiceFolder).sort() : []
    const everyScene = Array.from({ length: sceneCount }, (_, index) => `${String(index + 1).padStart(2, '0')}.mp3`)

    expect(sceneCount).toBeGreaterThan(0)
    expect(voices).toEqual(source.includes('voice: true') ? everyScene : [])
  })
})
