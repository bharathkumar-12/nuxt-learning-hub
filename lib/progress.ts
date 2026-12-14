import type { Course, FlatLesson } from './course'

// Everything here is pure: state in, new state out. The composable owns storage.

export interface QuizResult {
	score: number
	total: number
}

export interface ProgressState {
	v: 1
	/** lesson id -> ISO time it was completed */
	done: Record<string, string>
	/** most recently opened lesson id */
	last: string | null
	/** lesson id -> note text */
	notes: Record<string, string>
	/** lesson id -> latest quiz result */
	quiz: Record<string, QuizResult>
	/** study pace for the planner, minutes per week */
	pace: number
}

export const DEFAULT_PACE = 180
export const MAX_NOTE_LENGTH = 4000

export const emptyProgress = (): ProgressState => ({ v: 1, done: {}, last: null, notes: {}, quiz: {}, pace: DEFAULT_PACE })

const isRecord = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x)

/**
 * Turn whatever came out of storage into a safe ProgressState. Unknown ids are dropped when
 * `validIds` is given, and anything malformed falls back to the default instead of throwing.
 */
export function normalizeProgress(raw: unknown, validIds?: Set<string>): ProgressState {
	const out = emptyProgress()
	if (!isRecord(raw)) return out
	const ok = (id: string) => !validIds || validIds.has(id)

	if (isRecord(raw.done)) for (const [id, at] of Object.entries(raw.done)) if (ok(id) && typeof at === 'string') out.done[id] = at
	if (typeof raw.last === 'string' && ok(raw.last)) out.last = raw.last
	if (isRecord(raw.notes)) for (const [id, text] of Object.entries(raw.notes)) if (ok(id) && typeof text === 'string' && text) out.notes[id] = text.slice(0, MAX_NOTE_LENGTH)
	if (isRecord(raw.quiz)) {
		for (const [id, r] of Object.entries(raw.quiz)) {
			if (!ok(id) || !isRecord(r)) continue
			const { score, total } = r
			if (Number.isInteger(score) && Number.isInteger(total) && (total as number) > 0 && (score as number) >= 0 && (score as number) <= (total as number)) out.quiz[id] = { score: score as number, total: total as number }
		}
	}
	if (typeof raw.pace === 'number' && Number.isFinite(raw.pace) && raw.pace >= 15 && raw.pace <= 5000) out.pace = Math.round(raw.pace)
	return out
}

export function setDone(s: ProgressState, id: string, done: boolean, now: string): ProgressState {
	const next = { ...s.done }
	if (done) next[id] = next[id] ?? now
	else delete next[id]
	return { ...s, done: next }
}

export const toggleDone = (s: ProgressState, id: string, now: string): ProgressState => setDone(s, id, !s.done[id], now)

export const visit = (s: ProgressState, id: string): ProgressState => (s.last === id ? s : { ...s, last: id })

/** An empty note removes the entry, so storage doesn't fill with blanks. */
export function setNote(s: ProgressState, id: string, text: string): ProgressState {
	const notes = { ...s.notes }
	const clean = text.slice(0, MAX_NOTE_LENGTH)
	if (clean.trim()) notes[id] = clean
	else delete notes[id]
	return { ...s, notes }
}

export function setQuiz(s: ProgressState, id: string, result: QuizResult | null): ProgressState {
	const quiz = { ...s.quiz }
	if (result) quiz[id] = result
	else delete quiz[id]
	return { ...s, quiz }
}

export function setPace(s: ProgressState, minutesPerWeek: number): ProgressState {
	const n = Math.round(minutesPerWeek)
	return n >= 15 && n <= 5000 ? { ...s, pace: n } : s
}

export const countDone = (s: ProgressState, lessons: FlatLesson[]): number => lessons.filter((l) => s.done[l.id]).length

export const percent = (done: number, total: number): number => (total > 0 ? Math.round((done / total) * 100) : 0)

export const minutesLeft = (s: ProgressState, lessons: FlatLesson[]): number => lessons.reduce((sum, l) => sum + (s.done[l.id] ? 0 : l.minutes), 0)

/**
 * Where "Continue" should go: the last opened lesson if it is unfinished, otherwise the next
 * unfinished lesson after it (wrapping round). `null` when every lesson is done.
 */
export function resumeTarget(s: ProgressState, lessons: FlatLesson[]): FlatLesson | null {
	if (!lessons.length) return null
	const from = Math.max(0, lessons.findIndex((l) => l.id === s.last))
	for (let k = 0; k < lessons.length; k++) {
		const lesson = lessons[(from + k) % lessons.length]
		if (!s.done[lesson.id]) return lesson
	}
	return null
}

/** Rough completion date at a steady pace; `null` when nothing is left or the pace is unusable. */
export function estimateFinish(remainingMinutes: number, minutesPerWeek: number, from: Date): { days: number; date: string } | null {
	if (remainingMinutes <= 0 || !(minutesPerWeek > 0)) return null
	const days = Math.ceil((remainingMinutes / minutesPerWeek) * 7)
	const d = new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), from.getUTCDate() + days))
	return { days, date: d.toISOString().slice(0, 10) }
}

// ----- The old storage format -----
// Earlier versions kept `progress` as an array of arrays indexed by `chapter.number - 1` and
// `lesson.number - 1`, using `number` fields that were inconsistent in the course data
// (chapter 1 was numbered 2–6, and one lesson had no number). To keep a returning visitor's
// ticks, translate using the numbers the old data actually had.
const LEGACY_NUMBERS: Record<string, (number | null)[]> = {
	'1-introduction-to-web-development': [2, 3, 4, 5, 6],
	'2-html-basics': [1, 2, null, 3, 4],
}

export function migrateLegacyProgress(legacy: unknown, course: Course, now: string): ProgressState {
	const state = emptyProgress()
	if (!Array.isArray(legacy)) return state
	course.chapters.forEach((chapter, ci) => {
		const row: unknown = legacy[ci]
		if (!Array.isArray(row)) return
		chapter.lessons.forEach((lesson, li) => {
			const number = chapter.slug in LEGACY_NUMBERS ? LEGACY_NUMBERS[chapter.slug][li] : li + 1
			if (typeof number === 'number' && row[number - 1] === true) state.done[`${chapter.slug}/${lesson.slug}`] = now
		})
	})
	return state
}
