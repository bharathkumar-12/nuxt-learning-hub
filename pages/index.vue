<script setup lang="ts">
import { formatMinutes } from '~/lib/course'
import { percent } from '~/lib/progress'

useSeoMeta({
	title: 'Learn web development, one lesson at a time',
	description: 'Mastering Web Development: 30 short lessons across 6 chapters, from how the web works to a Vue app. Quizzes, notes and progress tracking, all stored in your browser.',
})

const { course, lessons, totals } = useCourse()
const { state, ready, doneCount, resume } = useProgress()

const started = computed(() => ready.value && (doneCount.value > 0 || !!state.value.last))
const cta = computed(() => (started.value && resume.value ? { label: 'Continue learning', to: resume.value.path } : { label: 'Start lesson 1', to: lessons[0].path }))
const pct = computed(() => percent(doneCount.value, totals.lessons))

const chapters = computed(() =>
	course.chapters.map((chapter, i) => {
		const own = lessons.filter((l) => l.chapterSlug === chapter.slug)
		return { chapter, index: i, own, minutes: own.reduce((s, l) => s + l.minutes, 0) }
	}),
)

const steps = [
	{ icon: 'play', title: 'Watch and read', text: 'Each lesson is a short video with a written summary and a code example you can copy.' },
	{ icon: 'check-circle', title: 'Check yourself', text: 'Two quick questions per lesson explain why an answer is right, not just whether it is.' },
	{ icon: 'pencil', title: 'Keep notes', text: 'Write down what you want to remember. Notes are saved as you type.' },
	{ icon: 'bolt', title: 'Pick up where you left off', text: 'Your progress stays in this browser, with a pace planner to estimate when you will finish.' },
]
</script>

<template>
	<div class="min-h-screen bg-surface">
		<header class="sticky top-0 z-40 bg-surface/80 backdrop-blur-xl">
			<div class="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
				<NuxtLink to="/" class="font-display text-lg font-extrabold tracking-tight text-primary no-underline">Learning Hub</NuxtLink>
				<nav aria-label="Primary" class="flex items-center gap-2">
					<NuxtLink to="/course" class="btn btn-ghost hidden sm:inline-flex">Course overview</NuxtLink>
					<NuxtLink :to="cta.to" class="btn btn-primary">{{ started ? 'Continue' : 'Start learning' }}</NuxtLink>
				</nav>
			</div>
		</header>

		<main id="main" tabindex="-1" class="outline-none">
			<section class="relative overflow-hidden bg-surface-container-low px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="hero-h">
				<div class="mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-12">
					<div class="space-y-8 lg:col-span-7">
						<div class="space-y-5">
							<p class="inline-block rounded-full bg-secondary-container px-4 py-1.5 text-[0.7rem] font-bold uppercase tracking-widest text-on-secondary-container">{{ course.chapters.length }} chapters · {{ totals.lessons }} lessons · {{ formatMinutes(totals.minutes) }}</p>
							<h1 id="hero-h" class="text-[clamp(2.5rem,6vw,4.25rem)] font-extrabold leading-[1.08] text-on-surface">
								Master your craft with <span class="italic text-primary">precision</span>.
							</h1>
							<p class="max-w-lg text-lg leading-relaxed text-on-surface-variant">{{ course.tagline }}</p>
						</div>

						<div class="flex flex-wrap items-center gap-4">
							<NuxtLink :to="cta.to" class="btn btn-primary !min-h-14 !px-8 !text-base shadow-[0_20px_40px_rgb(0_71_94/0.18)]">
								{{ cta.label }}<AppIcon name="arrow-right" :size="18" />
							</NuxtLink>
							<NuxtLink to="/course" class="btn !min-h-14 !px-8 !text-base bg-surface-container-lowest text-primary hover:bg-surface-container">See the whole course</NuxtLink>
						</div>

						<p v-if="started" class="flex items-center gap-2 text-sm text-on-surface-variant" role="status">
							<AppIcon name="check-circle" :size="18" class="text-tertiary" />
							{{ doneCount }} of {{ totals.lessons }} lessons complete ({{ pct }}%)
							<template v-if="resume">· up next: {{ resume.title }}</template>
						</p>
					</div>

					<div class="relative hidden lg:col-span-5 lg:block">
						<div class="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-tertiary/[0.07] blur-[64px]" aria-hidden="true" />
						<div class="pointer-events-none absolute -bottom-24 -left-16 h-96 w-96 rounded-full bg-primary/[0.07] blur-[72px]" aria-hidden="true" />
						<ClientOnly><HeroArt /><template #fallback><div class="mx-auto aspect-square w-full max-w-[480px]" /></template></ClientOnly>
					</div>
				</div>
			</section>

			<section class="px-5 py-20 sm:px-8" aria-labelledby="how-h">
				<div class="mx-auto max-w-[1440px]">
					<p class="eyebrow">How it works</p>
					<h2 id="how-h" class="mb-10 mt-2 text-3xl font-bold text-on-surface">Learn, check, remember</h2>
					<ol class="m-0 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
						<li v-for="(s, i) in steps" :key="s.title" class="card p-6">
							<span class="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-secondary-container text-primary"><AppIcon :name="s.icon" :size="20" /></span>
							<p class="eyebrow">Step {{ i + 1 }}</p>
							<h3 class="mb-2 mt-1 font-display text-base font-bold">{{ s.title }}</h3>
							<p class="text-sm leading-relaxed text-on-surface-variant">{{ s.text }}</p>
						</li>
					</ol>
				</div>
			</section>

			<section class="bg-surface-container-low px-5 py-20 sm:px-8" aria-labelledby="curriculum-h">
				<div class="mx-auto max-w-[1440px]">
					<p class="eyebrow">Curriculum</p>
					<h2 id="curriculum-h" class="mb-10 mt-2 text-3xl font-bold text-on-surface">What you will learn</h2>
					<ul class="m-0 grid list-none gap-5 p-0 md:grid-cols-2 xl:grid-cols-3">
						<li v-for="c in chapters" :key="c.chapter.slug" class="card flex flex-col p-6">
							<div class="flex items-start gap-4">
								<span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary-container text-primary"><AppIcon :name="c.chapter.icon" :size="22" /></span>
								<div class="min-w-0">
									<p class="eyebrow">Chapter {{ c.index + 1 }} · {{ formatMinutes(c.minutes) }}</p>
									<h3 class="mt-0.5 font-display text-base font-bold leading-snug">{{ c.chapter.title }}</h3>
								</div>
							</div>
							<p class="mt-3 text-sm leading-relaxed text-on-surface-variant">{{ c.chapter.blurb }}</p>
							<details class="group mt-4">
								<summary class="inline-flex min-h-10 cursor-pointer list-none items-center gap-1.5 text-sm font-semibold text-primary [&::-webkit-details-marker]:hidden">
									{{ c.own.length }} lessons
									<AppIcon name="chevron-down" :size="16" class="transition-transform group-open:rotate-180" />
								</summary>
								<ol class="m-0 mt-2 list-none space-y-1 p-0">
									<li v-for="l in c.own" :key="l.id">
										<NuxtLink :to="l.path" class="flex items-baseline justify-between gap-3 rounded-lg px-2 py-2 text-sm text-on-surface no-underline hover:bg-surface-container-low">
											<span>{{ l.lessonIndex + 1 }}. {{ l.title }}</span>
											<span class="shrink-0 text-xs text-on-surface-variant">{{ l.duration }}</span>
										</NuxtLink>
									</li>
								</ol>
							</details>
						</li>
					</ul>
				</div>
			</section>

			<section class="px-5 py-20 sm:px-8" aria-labelledby="cta-h">
				<div class="mx-auto max-w-3xl rounded-3xl bg-primary px-8 py-14 text-center text-on-primary">
					<h2 id="cta-h" class="mb-3 text-3xl font-bold !text-on-primary">Ready when you are</h2>
					<p class="mx-auto mb-8 max-w-md leading-relaxed text-on-primary/85">Lesson 1 takes {{ lessons[0].duration }} and needs nothing but a browser.</p>
					<NuxtLink :to="cta.to" class="btn !min-h-14 !px-8 !text-base bg-surface-container-lowest text-primary hover:bg-primary-fixed">{{ cta.label }}<AppIcon name="arrow-right" :size="18" /></NuxtLink>
				</div>
			</section>
		</main>

		<footer class="bg-surface-container-low px-5 py-10 text-sm text-on-surface-variant sm:px-8">
			<div class="mx-auto flex max-w-[1440px] flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
				<p>Learning Hub · a Nuxt 3 course platform.</p>
				<p>Lesson videos are placeholders. Your progress, notes and quiz answers never leave this browser.</p>
			</div>
		</footer>
	</div>
</template>
