<script setup lang="ts">
import course from '~/data/course'
import { findLesson, flatten, neighbours } from '~/lib/course'

// Unknown chapter or lesson slugs render the 404 page.
definePageMeta({ validate: (route) => !!findLesson(flatten(course), route.params.chapterSlug, route.params.lessonSlug) })

const route = useRoute()
const { course: data, lessons } = useCourse()
const progress = useProgress()
const { show } = useToast()

const lesson = computed(() => findLesson(lessons, route.params.chapterSlug, route.params.lessonSlug)!)
const adjacent = computed(() => neighbours(lessons, lesson.value.id))
const chapterLessonCount = computed(() => lessons.filter((l) => l.chapterSlug === lesson.value.chapterSlug).length)
const done = computed(() => progress.isDone(lesson.value.id))

useSeoMeta({ title: () => lesson.value.title, description: () => lesson.value.summary })

// Remember where the learner is, but only once storage has been read.
watch(
	() => [lesson.value.id, progress.ready.value] as const,
	([id, ready]) => { if (ready) progress.visit(id) },
	{ immediate: true },
)

function toggleComplete() {
	const l = lesson.value
	const next = adjacent.value.next
	if (progress.toggle(l.id)) {
		show(next ? `Lesson complete. Up next: ${next.title}` : 'Lesson complete. That was the last one!', next ? { label: 'Next lesson', run: () => navigateTo(next.path) } : null)
	} else {
		show('Marked as not complete.')
	}
}
</script>

<template>
	<article class="space-y-8">
		<header>
			<nav aria-label="Breadcrumb">
				<ol class="m-0 flex list-none flex-wrap items-center gap-x-2 gap-y-1 p-0 text-xs text-on-surface-variant">
					<li><NuxtLink to="/course" class="no-underline hover:text-on-surface hover:underline">Course</NuxtLink></li>
					<li aria-hidden="true">/</li>
					<li>{{ lesson.chapterTitle }}</li>
				</ol>
			</nav>
			<p class="eyebrow mt-4">Lesson {{ lesson.lessonIndex + 1 }} of {{ chapterLessonCount }} · {{ lesson.duration }}</p>
			<h1 class="mt-2 text-3xl font-extrabold leading-tight text-on-surface sm:text-[2rem]">{{ lesson.title }}</h1>
		</header>

		<VideoPlayer :key="lesson.id" :video-id="lesson.videoId ?? data.videoId" :title="lesson.title" :caption="`${lesson.chapterTitle} · ${lesson.duration}`" />

		<div class="flex flex-wrap items-center gap-3">
			<LessonCompleteButton :done="done" @toggle="toggleComplete" />
			<NuxtLink v-if="adjacent.next" :to="adjacent.next.path" class="btn btn-ghost ml-auto">Next lesson<AppIcon name="arrow-right" :size="16" /></NuxtLink>
		</div>

		<section class="card p-6 sm:p-8" aria-labelledby="about-h">
			<h2 id="about-h" class="mb-3 font-display text-xl font-bold">In this lesson</h2>
			<p class="leading-relaxed text-on-surface-variant">{{ lesson.summary }}</p>
			<h3 class="mb-3 mt-6 font-display text-sm font-bold">By the end you will be able to</h3>
			<ul class="m-0 list-none space-y-2.5 p-0">
				<li v-for="o in lesson.outcomes" :key="o" class="flex items-start gap-3 text-sm leading-relaxed text-on-surface">
					<AppIcon name="check-circle" :size="18" class="mt-0.5 text-primary" />{{ o }}
				</li>
			</ul>
		</section>

		<section v-if="lesson.code" aria-labelledby="example-h">
			<h2 id="example-h" class="mb-3 font-display text-xl font-bold">Example</h2>
			<CodeBlock :key="lesson.id" :lang="lesson.code.lang" :caption="lesson.code.caption" :code="lesson.code.body" />
		</section>

		<section class="card p-6 sm:p-8" aria-labelledby="quiz-h">
			<h2 id="quiz-h" class="mb-1 font-display text-xl font-bold">Check your understanding</h2>
			<p class="mb-6 text-sm text-on-surface-variant">Two quick questions. They are for you: the result does not affect your progress.</p>
			<LessonQuiz :key="lesson.id" :lesson-id="lesson.id" :questions="lesson.quiz" />
		</section>

		<section class="card p-6 sm:p-8" aria-labelledby="notes-h">
			<h2 id="notes-h" class="mb-3 font-display text-xl font-bold">Your notes</h2>
			<LessonNotes :key="lesson.id" :lesson-id="lesson.id" />
		</section>

		<nav aria-label="Lesson navigation" class="grid gap-4 sm:grid-cols-2">
			<NuxtLink v-if="adjacent.prev" :to="adjacent.prev.path" class="card group flex flex-col gap-1 p-5 no-underline transition-shadow hover:shadow-ambient-hover">
				<span class="eyebrow flex items-center gap-1.5"><AppIcon name="arrow-left" :size="14" />Previous lesson</span>
				<span class="font-display font-bold text-on-surface">{{ adjacent.prev.title }}</span>
				<span v-if="adjacent.prev.chapterSlug !== lesson.chapterSlug" class="text-xs text-on-surface-variant">{{ adjacent.prev.chapterTitle }}</span>
			</NuxtLink>
			<span v-else class="hidden sm:block" />
			<NuxtLink v-if="adjacent.next" :to="adjacent.next.path" class="card group flex flex-col gap-1 p-5 text-right no-underline transition-shadow hover:shadow-ambient-hover sm:items-end">
				<span class="eyebrow flex items-center gap-1.5 sm:justify-end">Next lesson<AppIcon name="arrow-right" :size="14" /></span>
				<span class="font-display font-bold text-on-surface">{{ adjacent.next.title }}</span>
				<span v-if="adjacent.next.chapterSlug !== lesson.chapterSlug" class="text-xs text-on-surface-variant">{{ adjacent.next.chapterTitle }}</span>
			</NuxtLink>
			<NuxtLink v-else to="/course" class="card flex flex-col gap-1 p-5 text-right no-underline transition-shadow hover:shadow-ambient-hover sm:items-end">
				<span class="eyebrow">End of the course</span>
				<span class="font-display font-bold text-on-surface">Back to the course overview</span>
			</NuxtLink>
		</nav>
	</article>
</template>
