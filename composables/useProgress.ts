import { flatten } from '~/lib/course'
import course from '~/data/course'
import * as P from '~/lib/progress'
import type { ProgressState, QuizResult } from '~/lib/progress'

const KEY = 'learning-hub:v1:progress'
const LEGACY_KEY = 'progress' // the pre-2.0 format, an array of arrays
const lessons = flatten(course)
const ids = new Set(lessons.map((l) => l.id))

function read(): ProgressState {
	try {
		const raw = localStorage.getItem(KEY)
		if (raw) return P.normalizeProgress(JSON.parse(raw), ids)
		const legacy = localStorage.getItem(LEGACY_KEY)
		if (legacy) {
			const migrated = P.migrateLegacyProgress(JSON.parse(legacy), course, new Date().toISOString())
			localStorage.setItem(KEY, JSON.stringify(migrated)) // the old key is left untouched
			return migrated
		}
	} catch {
		// private mode, quota, corrupt JSON: start fresh rather than break the page
	}
	return P.emptyProgress()
}

let listening = false

/**
 * Learner progress, shared across components and saved in localStorage.
 * Storage is read after hydration (`ready`), so server and client render the same markup first.
 */
export function useProgress() {
	const state = useState<ProgressState>('progress', P.emptyProgress)
	const ready = useState('progress-ready', () => false)

	onMounted(() => {
		if (!ready.value) {
			state.value = read()
			ready.value = true
		}
		if (!listening) {
			listening = true
			// Keep several open tabs in step.
			window.addEventListener('storage', (e) => {
				if (e.key === KEY) state.value = read()
			})
		}
	})

	// Never write before storage has been read, or a fast click during hydration would
	// overwrite saved progress with an empty state.
	function ensureLoaded() {
		if (import.meta.client && !ready.value) {
			state.value = read()
			ready.value = true
		}
	}

	function mutate(change: (s: ProgressState) => ProgressState) {
		ensureLoaded()
		const next = change(state.value)
		state.value = next
		try {
			localStorage.setItem(KEY, JSON.stringify(next))
		} catch {
			// storage unavailable: progress still works for this session
		}
		return next
	}

	const now = () => new Date().toISOString()

	return {
		state,
		ready,
		lessons,
		isDone: (id: string) => !!state.value.done[id],
		/** Returns true if the lesson is now complete. */
		toggle: (id: string) => !!mutate((s) => P.toggleDone(s, id, now())).done[id],
		visit: (id: string) => { mutate((s) => P.visit(s, id)) },
		note: (id: string) => state.value.notes[id] ?? '',
		setNote: (id: string, text: string) => { mutate((s) => P.setNote(s, id, text)) },
		quiz: (id: string): QuizResult | undefined => state.value.quiz[id],
		setQuiz: (id: string, result: QuizResult | null) => { mutate((s) => P.setQuiz(s, id, result)) },
		setPace: (minutes: number) => { mutate((s) => P.setPace(s, minutes)) },
		/** Replace everything (used by "Reset progress" and its Undo). */
		replace: (next: ProgressState) => { mutate(() => next) },
		reset: () => { mutate(() => P.emptyProgress()) },
		doneCount: computed(() => P.countDone(state.value, lessons)),
		minutesLeft: computed(() => P.minutesLeft(state.value, lessons)),
		resume: computed(() => P.resumeTarget(state.value, lessons)),
	}
}
