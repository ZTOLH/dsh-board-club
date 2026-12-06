import { describe, expect, it } from 'vitest'
import { addArchive, ARCHIVE_STORAGE_KEY, archiveMeta, archiveTitle, formatArchiveTime, MAX_ARCHIVES, MAX_ARCHIVE_MOVES, parseArchives, readArchives, removeArchive, serializeArchives, writeArchives, type ArchiveStorage, type ArchivedGame } from '../src/client/archive.js'

function makeItem(overrides: Partial<ArchivedGame> = {}): ArchivedGame {
  return { id: 'save-1', game: 'chess', history: ['e4', 'e5'], side: 'first', result: '', savedAt: 1_000, ...overrides }
}

function fakeStorage(initial: string | null = null) {
  let value = initial
  return {
    get value() { return value },
    getItem(key: string) {
      if (key !== ARCHIVE_STORAGE_KEY) throw new Error('unexpected storage key')
      return value
    },
    setItem(key: string, next: string) {
      if (key !== ARCHIVE_STORAGE_KEY) throw new Error('unexpected storage key')
      value = next
    },
  }
}

describe('对局存档', () => {
  it('只接受合法存档，拒绝损坏或越界的记录', () => {
    const valid = makeItem()
    const invalid = [
      { ...valid, id: '' },
      { ...valid, id: 'bad-game', game: 'go' },
      { ...valid, id: 'bad-side', side: 'third' },
      { ...valid, id: 'empty-history', history: [] },
      { ...valid, id: 'too-many-moves', history: Array.from({ length: MAX_ARCHIVE_MOVES + 1 }, (_, index) => 'm' + index) },
      { ...valid, id: 'control-move', history: ['e4\u0000'] },
      { ...valid, id: 'long-move', history: ['x'.repeat(25)] },
      { ...valid, id: 'zero-time', savedAt: 0 },
      { ...valid, id: 'infinite-time', savedAt: Number.POSITIVE_INFINITY },
    ]
    expect(parseArchives(JSON.stringify([valid, ...invalid]))).toEqual([valid])
    expect(parseArchives('not json')).toEqual([])
    expect(parseArchives(JSON.stringify({ archives: [] }))).toEqual([])
    expect(parseArchives(null)).toEqual([])

    const [cleaned] = parseArchives(JSON.stringify([{ ...valid, result: '胜\u0000利' }]))
    expect(cleaned?.result).toBe('胜 利')
  })

  it('按 id 和棋谱去重，并按保存时间从新到旧截断', () => {
    const first = makeItem({ id: 'a', savedAt: 1_000 })
    const sameId = makeItem({ id: 'a', savedAt: 3_000 })
    const sameMoves = makeItem({ id: 'b', savedAt: 2_000 })
    expect(parseArchives(JSON.stringify([first, sameId, sameMoves]))).toHaveLength(1)
    expect(parseArchives(JSON.stringify([first, sameId, sameMoves]))[0]?.id).toBe('a')

    const many = Array.from({ length: MAX_ARCHIVES + 3 }, (_, index) => makeItem({ id: 'id-' + index, history: [String(index)], savedAt: index + 1 }))
    const parsed = parseArchives(JSON.stringify(many))
    expect(parsed).toHaveLength(MAX_ARCHIVES)
    expect(parsed[0]?.savedAt).toBe(MAX_ARCHIVES + 3)
    expect(parsed.at(-1)?.savedAt).toBe(4)
  })

  it('新增时替换同一盘棋谱并保持上限，删除只移除指定记录', () => {
    const existing = [makeItem({ id: 'old', savedAt: 1_000 }), makeItem({ id: 'other', history: ['d4'], savedAt: 2_000 })]
    const replacement = makeItem({ id: 'new', savedAt: 3_000 })
    const next = addArchive(existing, replacement)
    expect(next.map(item => item.id)).toEqual(['new', 'other'])
    expect(removeArchive(next, 'other').map(item => item.id)).toEqual(['new'])

    const full = Array.from({ length: MAX_ARCHIVES }, (_, index) => makeItem({ id: 'id-' + index, history: [String(index)], savedAt: index + 1 }))
    const latest = addArchive(full, makeItem({ id: 'latest', history: ['latest'], savedAt: 9_999 }))
    expect(latest).toHaveLength(MAX_ARCHIVES)
    expect(latest[0]?.id).toBe('latest')
  })

  it('读写存储时对异常和空存储安全回退', () => {
    const storage = fakeStorage()
    const archive = makeItem()
    expect(writeArchives(storage, [archive])).toBe(true)
    expect(storage.value).toBe(serializeArchives([archive]))
    expect(readArchives(storage)).toEqual([archive])
    expect(readArchives(null)).toEqual([])
    expect(readArchives({ getItem: () => { throw new Error('blocked') }, setItem: () => {} })).toEqual([])

    const failing: ArchiveStorage = { getItem: () => null, setItem: () => { throw new Error('quota') } }
    expect(writeArchives(failing, [archive])).toBe(false)
  })

  it('生成可读的标题、结果与本地时间', () => {
    const at = new Date(2026, 0, 2, 3, 4).getTime()
    const archive = makeItem({ history: ['e4', 'e5', 'Nf3'], result: '白方胜', savedAt: at })
    expect(formatArchiveTime(at)).toBe('01-02 03:04')
    expect(archiveTitle(archive)).toBe('国际象棋 · 我先手 · 3 手')
    expect(archiveMeta(archive)).toBe('白方胜 · 01-02 03:04')
    expect(archiveMeta({ ...archive, result: '' })).toBe('进行中 · 01-02 03:04')
    expect(formatArchiveTime(Number.NaN)).toBe('未知时间')
  })
})
