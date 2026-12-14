import { describe, expect, it } from 'vitest'
import course from '../data/course'
import { flatten } from '../lib/course'
import {
	DEFAULT_PACE,
	MAX_NOTE_LENGTH,
	countDone,
	emptyProgress,
	estimateFinish,
	migrateLegacyProgress,
	minutesLeft,
	normalizeProgress,
	percent,
	resumeTarget,
	setDone,
	setNote,
	setPace,
	setQuiz,
	toggleDone,
	visit,
} from '../lib/progress'

const flat = flatten(course)
const ids = new Set(flat.map((l) => l.id))
const NOW = '2026-12-14T10:00:00.000Z'

describe('toggling and counting', () => {
	it('toggles a lesson on and off without mutating the previous state', () => {
		const a = emptyProgress()
		const b = toggleDone(a, flat[0].id, NOW)
		expect(a.done).toEqual({})
		expect(b.done[flat[0].id]).toBe(NOW)
		expect(toggleDone(b, flat[0].id, NOW).done).toEqual({})
	})

	it('keeps the original completion time when marking an already-done lesson done', () => {
		const a = setDone(emptyProgress(), 'x/y', true, '2026-01-01T00:00:00.000Z')
		expect(setDone(a, 'x/y', true, NOW).done['x/y']).toBe('2026-01-01T00:00:00.000Z')
	})

	it('counts, percentages and minutes left', () => {
		let s = emptyProgress()
		expect(countDone(s, flat)).toBe(0)
		expect(minutesLeft(s, flat)).toBe(486)
		s = toggleDone(toggleDone(s, flat[0].id, NOW), flat[1].id, NOW) // 10 + 12 min
		expect(countDone(s, flat)).toBe(2)
		expect(minutesLeft(s, flat)).toBe(486 - 22)
		expect(percent(2, 30)).toBe(7)
		expect(percent(0, 0)).toBe(0)
		expect(percent(30, 30)).toBe(100)
	})
})

describe('resumeTarget', () => {
	it('starts at the first lesson on a fresh profile', () => {
		expect(resumeTarget(emptyProgress(), flat)?.id).toBe(flat[0].id)
	})
	it('returns the last opened lesson while it is unfinished', () => {
		expect(resumeTarget(visit(emptyProgress(), flat[7].id), flat)?.id).toBe(flat[7].id)
	})
	it('moves on to the next unfinished lesson once the last opened one is done', () => {
		let s = visit(emptyProgress(), flat[7].id)
		s = toggleDone(s, flat[7].id, NOW)
		expect(resumeTarget(s, flat)?.id).toBe(flat[8].id)
	})
	it('skips lessons that are already done and wraps around the end', () => {
		let s = visit(emptyProgress(), flat[29].id)
		s = toggleDone(s, flat[29].id, NOW)
		expect(resumeTarget(s, flat)?.id).toBe(flat[0].id)
	})
	it('returns null when everything is done', () => {
		let s = emptyProgress()
		for (const l of flat) s = setDone(s, l.id, true, NOW)
		expect(resumeTarget(s, flat)).toBeNull()
	})
	it('ignores a stale last id', () => {
		expect(resumeTarget({ ...emptyProgress(), last: 'gone/lesson' }, flat)?.id).toBe(flat[0].id)
	})
})

describe('notes, quiz and pace', () => {
	it('stores and clears notes, trimming blank ones', () => {
		let s = setNote(emptyProgress(), 'a/b', 'remember flex')
		expect(s.notes['a/b']).toBe('remember flex')
		s = setNote(s, 'a/b', '   \n ')
		expect(s.notes).toEqual({})
	})
	it('caps note length', () => {
		const s = setNote(emptyProgress(), 'a/b', 'x'.repeat(MAX_NOTE_LENGTH + 50))
		expect(s.notes['a/b']).toHaveLength(MAX_NOTE_LENGTH)
	})
	it('stores and clears quiz results', () => {
		let s = setQuiz(emptyProgress(), 'a/b', { score: 1, total: 2 })
		expect(s.quiz['a/b']).toEqual({ score: 1, total: 2 })
		s = setQuiz(s, 'a/b', null)
		expect(s.quiz).toEqual({})
	})
	it('only accepts a sensible pace', () => {
		expect(setPace(emptyProgress(), 300).pace).toBe(300)
		expect(setPace(emptyProgress(), 5).pace).toBe(DEFAULT_PACE)
		expect(setPace(emptyProgress(), Number.NaN).pace).toBe(DEFAULT_PACE)
	})
})

describe('normalizeProgress', () => {
	it('returns an empty state for junk', () => {
		for (const junk of [null, undefined, 5, 'x', [], [[true]]]) expect(normalizeProgress(junk)).toEqual(emptyProgress())
	})
	it('keeps valid data and drops unknown ids and malformed entries', () => {
		const a = flat[0].id
		const s = normalizeProgress(
			{
				v: 1,
				done: { [a]: NOW, 'gone/lesson': NOW, [flat[1].id]: 123 },
				last: 'gone/lesson',
				notes: { [a]: 'hi', [flat[1].id]: '', 'gone/lesson': 'x' },
				quiz: { [a]: { score: 2, total: 2 }, [flat[1].id]: { score: 3, total: 2 }, [flat[2].id]: { score: 'a', total: 2 } },
				pace: 240,
			},
			ids,
		)
		expect(s.done).toEqual({ [a]: NOW })
		expect(s.last).toBeNull()
		expect(s.notes).toEqual({ [a]: 'hi' })
		expect(s.quiz).toEqual({ [a]: { score: 2, total: 2 } })
		expect(s.pace).toBe(240)
	})
	it('rejects an absurd pace', () => {
		expect(normalizeProgress({ pace: -4 }).pace).toBe(DEFAULT_PACE)
		expect(normalizeProgress({ pace: 1e9 }).pace).toBe(DEFAULT_PACE)
	})
	it('survives a JSON round trip', () => {
		const s = setQuiz(setNote(toggleDone(emptyProgress(), flat[3].id, NOW), flat[3].id, 'n'), flat[3].id, { score: 1, total: 2 })
		expect(normalizeProgress(JSON.parse(JSON.stringify(s)), ids)).toEqual(s)
	})
})

describe('estimateFinish', () => {
	const from = new Date('2026-12-14T15:30:00Z')
	it('rounds up to whole days', () => {
		expect(estimateFinish(486, 180, from)).toEqual({ days: 19, date: '2027-01-02' })
		expect(estimateFinish(60, 180, from)).toEqual({ days: 3, date: '2026-12-17' })
	})
	it('returns null when there is nothing left or no usable pace', () => {
		expect(estimateFinish(0, 180, from)).toBeNull()
		expect(estimateFinish(100, 0, from)).toBeNull()
		expect(estimateFinish(100, Number.NaN, from)).toBeNull()
	})
})

describe('migrating the old progress array', () => {
	it('maps old [chapter][lesson.number - 1] ticks onto lesson ids', () => {
		// Chapter 1's lessons were numbered 2..6, so a tick on "How the Web Works" (number 4) sat at index 3.
		// Chapter 2: index 0 = number 1 = "HTML Structure", index 3 = number 4 = "Best Practices".
		// Chapter 4 used plain 1..5, so index 0 = "Variables and Data Types".
		const legacy: unknown[] = [[undefined, undefined, undefined, true], [true, undefined, undefined, true], [], [true]]
		const s = migrateLegacyProgress(legacy, course, NOW)
		expect(Object.keys(s.done).sort()).toEqual([
			'1-introduction-to-web-development/3-how-the-web-works',
			'2-html-basics/1-html-structure-and-elements',
			'2-html-basics/5-best-practices-html',
			'4-javascript-fundamentals/1-variables-and-data-types',
		])
		expect(s.done['2-html-basics/1-html-structure-and-elements']).toBe(NOW)
	})

	it('maps chapter 2 by the numbers it actually had (the semantic HTML lesson had none)', () => {
		const legacy = [[], [false, false, true, true, true]]
		const s = migrateLegacyProgress(legacy, course, NOW)
		// index 2 is number 3 = "Tables and Lists"; index 3 is number 4 = "Best Practices"; "Semantic HTML" is unreachable.
		expect(Object.keys(s.done).sort()).toEqual(['2-html-basics/4-tables-and-lists', '2-html-basics/5-best-practices-html'])
	})

	it('ignores anything that is not the old shape', () => {
		for (const junk of [null, {}, 'x', 7, [null, 'a', {}]]) expect(migrateLegacyProgress(junk, course, NOW)).toEqual(emptyProgress())
	})
})
