<script setup lang="ts">
import { formatMinutes } from '~/lib/course'
import { countDone, estimateFinish, percent } from '~/lib/progress'
import type { FlatLesson } from '~/lib/course'

useSeoMeta({ title: 'Course overview', description: 'Your progress, a study-pace planner and every chapter of Mastering Web Development.' })

const { course, lessons, totals } = useCourse()
const progress = useProgress()
const { state, ready, doneCount, minutesLeft, resume } = progress
const { show } = useToast()

const pct = computed(() => percent(doneCount.value, totals.lessons))
const started = computed(() => doneCount.value > 0 || !!state.value.last)
const hasSavedData = computed(() => doneCount.value > 0 || !!state.value.last || Object.keys(state.value.notes).length > 0 || Object.keys(state.value.quiz).length > 0)

const cta = computed(() => {
	if (!ready.value || !started.value) return { label: 'Start the course', to: lessons[0].path }
	return resume.value ? { label: 'Continue learning', to: resume.value.path } : { label: 'Review from the start', to: lessons[0].path }
})

// ----- pace planner -----
const PACES = [
	{ minutes: 60, label: '1 hour' },
	{ minutes: 120, label: '2 hours' },
	{ minutes: 180, label: '3 hours' },
	{ minutes: 300, label: '5 hours' },
	{ minutes: 480, label: '8 hours' },
]
const pace = computed({ get: () => state.value.pace, set: (v: number) => progress.setPace(Number(v)) })
const finish = computed(() => (ready.value ? estimateFinish(minutesLeft.value, state.value.pace, new Date()) : null))
const finishText = computed(() => (finish.value ? new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${finish.value.date}T00:00:00Z`)) : ''))

// ----- chapters -----
const chapters = computed(() =>
	course.chapters.map((chapter, i) => {
		const own: FlatLesson[] = lessons.filter((l) => l.chapterSlug === chapter.slug)
		const done = countDone(state.value, own)
		const target = own.find((l) => !state.value.done[l.id]) ?? own[0]
		return { chapter, index: i, own, done, pct: percent(done, own.length), minutes: own.reduce((s, l) => s + l.minutes, 0), target, action: done === 0 ? 'Start' : done === own.length ? 'Review' : 'Continue' }
	}),
)

function resetProgress() {
	const snapshot = { ...state.value }
	progress.reset()
	show('Your progress was reset.', { label: 'Undo', run: () => progress.replace(snapshot) })
}
</script>

<template>
	<div class="space-y-8">
		<section class="card p-7 sm:p-10" aria-labelledby="overview-h">
			<p class="eyebrow">Course overview</p>
			<h1 id="overview-h" class="mb-3 mt-2 text-3xl font-extrabold leading-tight text-on-surface sm:text-4xl">{{ course.title }}</h1>
			<p class="max-w-xl leading-relaxed text-on-surface-variant">{{ course.tagline }}</p>

			<dl class="mt-7 grid grid-cols-3 gap-4 sm:max-w-md">
				<div><dt class="eyebrow">Chapters</dt><dd class="mt-1 font-display text-2xl font-bold">{{ course.chapters.length }}</dd></div>
				<div><dt class="eyebrow">Lessons</dt><dd class="mt-1 font-display text-2xl font-bold">{{ totals.lessons }}</dd></div>
				<div><dt class="eyebrow">Total time</dt><dd class="mt-1 font-display text-2xl font-bold">{{ formatMinutes(totals.minutes) }}</dd></div>
			</dl>

			<div class="mt-8 rounded-2xl bg-surface-container-low p-5">
				<div class="mb-3 flex flex-wrap items-baseline justify-between gap-2">
					<p class="font-display font-bold">{{ doneCount }} of {{ totals.lessons }} lessons complete</p>
					<p class="text-sm text-on-surface-variant">{{ minutesLeft > 0 ? `${formatMinutes(minutesLeft)} left` : 'All done' }}</p>
				</div>
				<ProgressBar :value="pct" label="Course progress" tall />
			</div>

			<div class="mt-6 flex flex-wrap items-center gap-3">
				<NuxtLink :to="cta.to" class="btn btn-primary">{{ cta.label }}<AppIcon name="arrow-right" :size="16" /></NuxtLink>
				<p v-if="ready && started && resume" class="text-sm text-on-surface-variant">Up next: <span class="font-medium text-on-surface">{{ resume.title }}</span></p>
				<button v-if="ready && hasSavedData" type="button" class="btn btn-ghost ml-auto !text-on-surface-variant" @click="resetProgress">Reset progress</button>
			</div>
		</section>

		<section class="card p-7 sm:p-8" aria-labelledby="pace-h">
			<div class="flex items-start gap-4">
				<span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary-container text-primary"><AppIcon name="calendar" :size="20" /></span>
				<div class="min-w-0 flex-1">
					<h2 id="pace-h" class="font-display text-lg font-bold">Plan your pace</h2>
					<p class="mt-1 text-sm text-on-surface-variant">Pick how much time you can give each week and see roughly when you would finish.</p>
					<div class="mt-4 flex flex-wrap items-end gap-x-6 gap-y-4">
						<div class="w-48">
							<label for="pace" class="mb-1.5 block text-xs font-medium text-on-surface-variant">Study time per week</label>
							<select id="pace" v-model.number="pace" class="field">
								<option v-for="p in PACES" :key="p.minutes" :value="p.minutes">{{ p.label }}</option>
							</select>
						</div>
						<p class="min-h-6 text-sm" role="status">
							<template v-if="finish">At this pace you would finish around <strong class="font-semibold text-on-surface">{{ finishText }}</strong> ({{ finish.days }} {{ finish.days === 1 ? 'day' : 'days' }} from today).</template>
							<template v-else-if="ready && minutesLeft === 0"><strong class="font-semibold text-tertiary">You have completed every lesson.</strong></template>
						</p>
					</div>
				</div>
			</div>
		</section>

		<section aria-labelledby="chapters-h">
			<h2 id="chapters-h" class="mb-4 font-display text-xl font-bold">Chapters</h2>
			<ul class="m-0 grid list-none gap-4 p-0 sm:grid-cols-2">
				<li v-for="c in chapters" :key="c.chapter.slug" class="card flex flex-col p-6">
					<div class="flex items-start gap-4">
						<span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary-container text-primary"><AppIcon :name="c.chapter.icon" :size="22" /></span>
						<div class="min-w-0">
							<p class="eyebrow">Chapter {{ c.index + 1 }}</p>
							<h3 class="mt-0.5 font-display text-base font-bold leading-snug">{{ c.chapter.title }}</h3>
						</div>
					</div>
					<p class="mt-3 text-sm leading-relaxed text-on-surface-variant">{{ c.chapter.blurb }}</p>
					<p class="mt-3 flex items-center gap-1.5 text-xs text-on-surface-variant"><AppIcon name="clock" :size="14" />{{ c.own.length }} lessons · {{ formatMinutes(c.minutes) }}</p>
					<div class="mt-4"><ProgressBar :value="c.pct" :label="`${c.chapter.title} progress`" /></div>
					<div class="mt-4 flex items-center justify-between gap-3">
						<span class="text-xs font-medium text-on-surface-variant">{{ c.done }} / {{ c.own.length }} complete</span>
						<NuxtLink :to="c.target.path" class="btn btn-secondary !min-h-10 !px-4">{{ c.action }}<span class="sr-only"> chapter {{ c.index + 1 }}</span></NuxtLink>
					</div>
				</li>
			</ul>
		</section>
	</div>
</template>
