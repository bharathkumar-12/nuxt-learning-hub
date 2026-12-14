<script setup lang="ts">
import { searchLessons } from '~/lib/course'

defineEmits<{ (e: 'navigate'): void }>()

const { course, lessons } = useCourse()
const { isDone } = useProgress()
const route = useRoute()
const uid = useId()

const query = ref('')
const matches = computed(() => new Set(searchLessons(lessons, query.value).map((l) => l.id)))
const searching = computed(() => query.value.trim().length > 0)

const activeChapter = computed(() => (typeof route.params.chapterSlug === 'string' ? route.params.chapterSlug : ''))
const opened = ref<string[]>([])
watch(activeChapter, (slug) => { if (slug && !opened.value.includes(slug)) opened.value.push(slug) }, { immediate: true })

const isOpen = (slug: string) => searching.value || opened.value.includes(slug)
function toggle(slug: string) {
	if (searching.value) return
	opened.value = opened.value.includes(slug) ? opened.value.filter((s) => s !== slug) : [...opened.value, slug]
}

const groups = computed(() =>
	course.chapters
		.map((chapter) => {
			const all = lessons.filter((l) => l.chapterSlug === chapter.slug)
			return { chapter, all, shown: all.filter((l) => matches.value.has(l.id)) }
		})
		.filter((g) => g.shown.length > 0),
)
</script>

<template>
	<nav aria-label="Course lessons" class="flex flex-col gap-3">
		<div class="relative">
			<label :for="`${uid}-search`" class="sr-only">Search lessons</label>
			<AppIcon name="search" :size="16" class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant" />
			<input :id="`${uid}-search`" v-model="query" type="search" autocomplete="off" placeholder="Search lessons" class="field bg-surface-container-lowest !pl-10" />
		</div>

		<p v-if="searching && !groups.length" class="px-2 py-3 text-sm text-on-surface-variant" role="status">No lessons match “{{ query.trim() }}”.</p>

		<div v-for="g in groups" :key="g.chapter.slug">
			<h2 class="m-0">
				<button type="button" class="flex w-full items-center gap-3 rounded-xl px-2.5 py-2.5 text-left transition-colors hover:bg-primary/5" :aria-expanded="isOpen(g.chapter.slug)" :aria-controls="`${uid}-${g.chapter.slug}`" @click="toggle(g.chapter.slug)">
					<span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary-container text-primary"><AppIcon :name="g.chapter.icon" :size="17" /></span>
					<span class="min-w-0 flex-1 font-display text-[0.8125rem] font-bold leading-snug text-on-surface">{{ g.chapter.title }}</span>
					<span class="shrink-0 text-xs font-medium text-on-surface-variant">{{ g.all.filter((l) => isDone(l.id)).length }}/{{ g.all.length }}<span class="sr-only"> lessons complete</span></span>
					<AppIcon name="chevron-down" :size="16" class="shrink-0 text-on-surface-variant transition-transform" :class="isOpen(g.chapter.slug) ? 'rotate-180' : ''" />
				</button>
			</h2>
			<ul v-show="isOpen(g.chapter.slug)" :id="`${uid}-${g.chapter.slug}`" class="m-0 mt-0.5 flex list-none flex-col gap-0.5 p-0">
				<li v-for="lesson in g.shown" :key="lesson.id">
					<NuxtLink :to="lesson.path" class="lesson-link" @click="$emit('navigate')">
						<AppIcon :name="isDone(lesson.id) ? 'check-circle' : 'circle'" :size="16" :class="isDone(lesson.id) ? 'text-tertiary' : 'text-outline'" />
						<span class="min-w-0 flex-1">{{ lesson.title }}<span v-if="isDone(lesson.id)" class="sr-only"> (completed)</span></span>
						<span class="shrink-0 text-xs text-on-surface-variant">{{ lesson.duration }}</span>
					</NuxtLink>
				</li>
			</ul>
		</div>
	</nav>
</template>

<style scoped>
.lesson-link {
	display: flex;
	align-items: center;
	gap: 0.625rem;
	padding: 0.5rem 0.625rem 0.5rem 0.875rem;
	border-radius: 0.625rem;
	font-size: 0.8125rem;
	line-height: 1.35;
	color: var(--color-on-surface-variant);
	text-decoration: none;
	transition: background-color 0.15s, color 0.15s;
}
.lesson-link:hover {
	background: rgb(0 71 94 / 0.06);
	color: var(--color-on-surface);
}
.lesson-link[aria-current='page'] {
	background: rgb(0 71 94 / 0.1);
	color: var(--color-primary);
	font-weight: 600;
	box-shadow: inset 3px 0 0 var(--color-primary);
}
</style>
