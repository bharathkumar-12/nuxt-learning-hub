import { describe, expect, it } from 'vitest'
import course from '../data/course'
import { findLesson, flatten, formatMinutes, neighbours, parseMinutes, scoreQuiz, searchLessons, totals } from '../lib/course'

const flat = flatten(course)

describe('course data', () => {
	it('has 6 chapters and 30 lessons', () => {
		expect(course.chapters).toHaveLength(6)
		expect(flat).toHaveLength(30)
	})

	it('has unique, url-safe slugs and unique lesson ids', () => {
		const chapterSlugs = course.chapters.map((c) => c.slug)
		expect(new Set(chapterSlugs).size).toBe(chapterSlugs.length)
		expect(new Set(flat.map((l) => l.id)).size).toBe(flat.length)
		for (const slug of [...chapterSlugs, ...flat.map((l) => l.slug)]) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
	})

	it('keeps every URL that existed before the rewrite', () => {
		const old = [
			'/course/chapter/1-introduction-to-web-development/lesson/1-what-is-web-development',
			'/course/chapter/1-introduction-to-web-development/lesson/4-setting-up-dev-environment',
			'/course/chapter/2-html-basics/lesson/3-semantic-html',
			'/course/chapter/3-css-styling-and-layout/lesson/5-css-preprocessors-sass-scss',
			'/course/chapter/4-javascript-fundamentals/lesson/3-es6-features-let-const',
			'/course/chapter/5-advanced-javascript-concepts/lesson/1-async-javascript-promises',
			'/course/chapter/6-building-interactive-web-apps-vuejs/lesson/5-deploying-vuejs-app',
		]
		const paths = new Set(flat.map((l) => l.path))
		for (const p of old) expect(paths.has(p)).toBe(true)
	})

	it('gives every lesson a summary, three outcomes and a valid two-question quiz', () => {
		for (const l of flat) {
			expect(l.summary.length, l.id).toBeGreaterThan(60)
			expect(l.outcomes, l.id).toHaveLength(3)
			expect(l.quiz.length, l.id).toBeGreaterThanOrEqual(2)
			expect(parseMinutes(l.duration), l.id).toBeGreaterThan(0)
			for (const question of l.quiz) {
				expect(question.options.length, l.id).toBeGreaterThanOrEqual(3)
				expect(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < question.options.length, `${l.id}: answer index`).toBe(true)
				expect(new Set(question.options).size, `${l.id}: duplicate options`).toBe(question.options.length)
				expect(question.why.length, l.id).toBeGreaterThan(20)
			}
			if (l.code) {
				expect(l.code.body.trim().length, l.id).toBeGreaterThan(10)
				expect(l.code.caption.length, l.id).toBeGreaterThan(0)
			}
		}
	})

	it('does not always put the right answer in the same slot', () => {
		const slots = new Set(flat.flatMap((l) => l.quiz.map((x) => x.answer)))
		expect(slots.size).toBeGreaterThanOrEqual(3)
	})

	it('totals 486 minutes', () => {
		expect(totals(flat)).toEqual({ lessons: 30, minutes: 486 })
	})
})

describe('helpers', () => {
	it('parses and formats minutes', () => {
		expect(parseMinutes('18 min')).toBe(18)
		expect(parseMinutes('soon')).toBe(0)
		expect(formatMinutes(486)).toBe('8 h 6 min')
		expect(formatMinutes(45)).toBe('45 min')
		expect(formatMinutes(120)).toBe('2 h')
		expect(formatMinutes(-5)).toBe('0 min')
	})

	it('finds lessons by slug and rejects anything else', () => {
		expect(findLesson(flat, '2-html-basics', '3-semantic-html')?.title).toBe('Semantic HTML')
		expect(findLesson(flat, '2-html-basics', 'nope')).toBeUndefined()
		expect(findLesson(flat, '3-css-styling-and-layout', '3-semantic-html')).toBeUndefined()
		expect(findLesson(flat, undefined, undefined)).toBeUndefined()
		expect(findLesson(flat, ['a'], 'b')).toBeUndefined()
	})

	it('finds neighbours across chapter boundaries', () => {
		const last1 = flat.find((l) => l.chapterIndex === 0 && l.lessonIndex === 4)!
		const { prev, next } = neighbours(flat, last1.id)
		expect(prev?.slug).toBe('4-setting-up-dev-environment')
		expect(next?.chapterSlug).toBe('2-html-basics')
		expect(neighbours(flat, flat[0].id).prev).toBeNull()
		expect(neighbours(flat, flat[29].id).next).toBeNull()
		expect(neighbours(flat, 'x/y')).toEqual({ prev: null, next: null })
	})

	it('searches title, summary and chapter, requiring every word', () => {
		expect(searchLessons(flat, '')).toHaveLength(30)
		expect(searchLessons(flat, 'flexbox').map((l) => l.slug)).toEqual(['2-flexbox-and-grid-layout'])
		expect(searchLessons(flat, 'FLEXBOX grid')).toHaveLength(1)
		expect(searchLessons(flat, 'flexbox pinia')).toHaveLength(0)
		expect(searchLessons(flat, 'vue').length).toBeGreaterThanOrEqual(5)
		expect(searchLessons(flat, '   ')).toHaveLength(30)
	})

	it('scores quizzes, counting unanswered as wrong', () => {
		const questions = flat[0].quiz
		expect(scoreQuiz(questions, questions.map((x) => x.answer))).toEqual({ score: 2, total: 2 })
		expect(scoreQuiz(questions, [questions[0].answer, null])).toEqual({ score: 1, total: 2 })
		expect(scoreQuiz(questions, [])).toEqual({ score: 0, total: 2 })
	})
})
