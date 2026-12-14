// Pure course helpers: no Vue, no Nuxt, so they can be unit-tested directly.

export interface QuizQuestion {
	q: string
	options: string[]
	/** Index into `options`. */
	answer: number
	why: string
}

export interface CodeSample {
	lang: string
	caption: string
	body: string
}

export interface Lesson {
	title: string
	slug: string
	duration: string
	summary: string
	outcomes: string[]
	code?: CodeSample
	quiz: QuizQuestion[]
	/** YouTube video id; falls back to `Course.videoId`. */
	videoId?: string
}

export interface Chapter {
	title: string
	slug: string
	blurb: string
	icon: string
	lessons: Lesson[]
}

export interface Course {
	title: string
	tagline: string
	/** Placeholder video used by lessons that don't set their own `videoId`. */
	videoId: string
	chapters: Chapter[]
}

export interface FlatLesson extends Lesson {
	/** Stable id: "<chapterSlug>/<lessonSlug>". Progress is keyed by this. */
	id: string
	path: string
	chapterSlug: string
	chapterTitle: string
	/** 0-based position of the chapter and of the lesson inside it. */
	chapterIndex: number
	lessonIndex: number
	/** 0-based position in the whole course. */
	position: number
	minutes: number
}

export const lessonId = (chapterSlug: string, lessonSlug: string) => `${chapterSlug}/${lessonSlug}`
export const lessonPath = (chapterSlug: string, lessonSlug: string) => `/course/chapter/${chapterSlug}/lesson/${lessonSlug}`

/** "18 min" -> 18. Anything unparseable counts as 0 rather than breaking totals. */
export function parseMinutes(duration: string): number {
	const m = /(\d+)\s*min/i.exec(duration)
	return m ? Number(m[1]) : 0
}

/** 486 -> "8 h 6 min", 45 -> "45 min", 120 -> "2 h". */
export function formatMinutes(total: number): string {
	const t = Math.max(0, Math.round(total))
	const h = Math.floor(t / 60)
	const m = t % 60
	if (h === 0) return `${m} min`
	return m === 0 ? `${h} h` : `${h} h ${m} min`
}

export function flatten(course: Course): FlatLesson[] {
	const out: FlatLesson[] = []
	course.chapters.forEach((chapter, chapterIndex) => {
		chapter.lessons.forEach((lesson, lessonIndex) => {
			out.push({
				...lesson,
				id: lessonId(chapter.slug, lesson.slug),
				path: lessonPath(chapter.slug, lesson.slug),
				chapterSlug: chapter.slug,
				chapterTitle: chapter.title,
				chapterIndex,
				lessonIndex,
				position: out.length,
				minutes: parseMinutes(lesson.duration),
			})
		})
	})
	return out
}

export function findLesson(flat: FlatLesson[], chapterSlug: unknown, lessonSlug: unknown): FlatLesson | undefined {
	if (typeof chapterSlug !== 'string' || typeof lessonSlug !== 'string') return undefined
	return flat.find((l) => l.id === lessonId(chapterSlug, lessonSlug))
}

export function neighbours(flat: FlatLesson[], id: string): { prev: FlatLesson | null; next: FlatLesson | null } {
	const i = flat.findIndex((l) => l.id === id)
	if (i === -1) return { prev: null, next: null }
	return { prev: flat[i - 1] ?? null, next: flat[i + 1] ?? null }
}

export function totals(flat: FlatLesson[]) {
	return { lessons: flat.length, minutes: flat.reduce((s, l) => s + l.minutes, 0) }
}

/**
 * Lessons matching every word in `query` (title, summary or chapter title, case-insensitive).
 * An empty query matches everything.
 */
export function searchLessons(flat: FlatLesson[], query: string): FlatLesson[] {
	const words = query.toLowerCase().split(/\s+/).filter(Boolean)
	if (!words.length) return flat
	return flat.filter((l) => {
		const hay = `${l.title} ${l.summary} ${l.chapterTitle}`.toLowerCase()
		return words.every((w) => hay.includes(w))
	})
}

/** How many answers are right. Unanswered (null) counts as wrong. */
export function scoreQuiz(questions: QuizQuestion[], answers: (number | null)[]): { score: number; total: number } {
	const score = questions.reduce((s, q, i) => s + (answers[i] === q.answer ? 1 : 0), 0)
	return { score, total: questions.length }
}
