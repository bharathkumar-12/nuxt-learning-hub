import course from '~/data/course'
import { flatten, totals } from '~/lib/course'
import type { FlatLesson } from '~/lib/course'

const lessons: FlatLesson[] = flatten(course)
const summary = totals(lessons)

/** The course, its lessons flattened in order, and quick totals. The data is static, so this is cheap. */
export const useCourse = () => ({ course, lessons, totals: summary })
