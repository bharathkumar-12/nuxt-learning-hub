<script setup lang="ts">
import { percent } from '~/lib/progress'

const { totals } = useCourse()
const { doneCount } = useProgress()
const route = useRoute()

const pct = computed(() => percent(doneCount.value, totals.lessons))

// Below the lg breakpoint the lesson list opens as a drawer (a native modal <dialog>).
const drawer = ref<HTMLDialogElement | null>(null)
const drawerOpen = ref(false)
function openDrawer() {
	drawerOpen.value = true
	nextTick(() => drawer.value?.showModal())
}
function closeDrawer() {
	drawerOpen.value = false
	drawer.value?.close()
}
const onBackdrop = (e: MouseEvent) => { if (e.target === drawer.value) closeDrawer() }
watch(() => route.fullPath, closeDrawer)

</script>

<template>
	<div>
		<header class="sticky top-0 z-40 bg-surface/70 backdrop-blur-xl">
			<div class="mx-auto flex max-w-[1440px] items-center gap-3 px-4 py-3 sm:px-8">
				<button type="button" class="btn btn-secondary !min-h-10 !px-3 lg:hidden" aria-haspopup="dialog" @click="openDrawer"><AppIcon name="menu" :size="18" />Lessons</button>
				<NuxtLink to="/" class="flex items-center gap-1.5 rounded-lg text-sm text-on-surface-variant no-underline transition-colors hover:text-on-surface">
					<AppIcon name="arrow-left" :size="16" /><span class="hidden sm:inline">Home</span><span class="sr-only sm:hidden">Home</span>
				</NuxtLink>
				<span class="hidden text-outline sm:inline" aria-hidden="true">·</span>
				<NuxtLink to="/course" class="hidden truncate font-display text-[0.9375rem] font-bold text-on-surface no-underline sm:inline">Mastering Web Development</NuxtLink>

				<div class="ml-auto flex items-center gap-3">
					<span class="text-xs font-medium text-on-surface-variant">{{ doneCount }} / {{ totals.lessons }}<span class="hidden sm:inline"> lessons</span></span>
					<ProgressBar class="w-20 sm:w-32" :value="pct" label="Course progress" />
				</div>
			</div>
		</header>

		<div class="mx-auto flex max-w-[1440px] items-start gap-8 px-4 pb-20 sm:px-8">
			<aside class="sticky top-[4.5rem] hidden max-h-[calc(100vh-5.5rem)] w-80 shrink-0 overflow-y-auto rounded-3xl bg-surface-container-low p-4 lg:block" aria-label="Lessons">
				<CourseNav />
			</aside>

			<main id="main" tabindex="-1" class="min-w-0 flex-1 py-4 outline-none lg:py-6">
				<div class="max-w-[860px]">
					<NuxtErrorBoundary>
						<NuxtPage />
						<template #error="{ clearError }">
							<div class="card p-8">
								<p class="mb-2 font-display text-lg font-bold">Something went wrong</p>
								<p class="mb-5 text-sm text-on-surface-variant">This page hit an unexpected error. Your progress is safe.</p>
								<button type="button" class="btn btn-primary" @click="clearError">Try again</button>
							</div>
						</template>
					</NuxtErrorBoundary>
				</div>
			</main>
		</div>

		<dialog ref="drawer" aria-label="Lessons" class="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-[min(22rem,calc(100vw-2rem))] overflow-y-auto rounded-r-3xl bg-surface-container-low p-4 text-on-surface shadow-ambient-hover" @click="onBackdrop" @cancel.prevent="closeDrawer" @close="drawerOpen = false">
			<template v-if="drawerOpen">
				<div class="mb-3 flex items-center justify-between px-1">
					<p class="font-display text-base font-bold">Lessons</p>
					<button type="button" class="flex h-10 w-10 items-center justify-center rounded-xl text-on-surface-variant transition-colors hover:bg-primary/5" aria-label="Close lesson list" @click="closeDrawer"><AppIcon name="x" :size="18" /></button>
				</div>
				<CourseNav @navigate="closeDrawer" />
			</template>
		</dialog>
	</div>
</template>
