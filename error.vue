<script setup lang="ts">
const props = defineProps<{ error: { statusCode?: number; message?: string } }>()
const notFound = computed(() => props.error?.statusCode === 404)

useHead({ title: () => (notFound.value ? 'Page not found' : 'Something went wrong') })

const isDev = import.meta.dev
const goHome = () => clearError({ redirect: '/' })
const goCourse = () => clearError({ redirect: '/course' })
</script>

<template>
	<NuxtLayout>
		<main id="main" tabindex="-1" class="mx-auto flex min-h-screen max-w-xl flex-col items-start justify-center px-6 py-16 outline-none">
			<p class="eyebrow">Error {{ error.statusCode ?? 500 }}</p>
			<h1 class="mb-4 mt-3 text-4xl font-extrabold leading-tight text-on-surface">{{ notFound ? "We couldn't find that page" : 'Something went wrong' }}</h1>
			<p class="mb-8 leading-relaxed text-on-surface-variant">
				{{ notFound ? 'The address may be mistyped, or the lesson may have moved. Your progress is saved in this browser and is not affected.' : 'An unexpected error stopped this page from loading. Your progress is saved in this browser and is not affected.' }}
			</p>
			<p v-if="isDev && error.message && !notFound" class="mb-6 rounded-xl bg-error-container px-4 py-3 font-mono text-xs text-on-surface">{{ error.message }}</p>
			<div class="flex flex-wrap gap-3">
				<button type="button" class="btn btn-primary" @click="goCourse">Open the course</button>
				<button type="button" class="btn btn-secondary" @click="goHome">Go to the home page</button>
			</div>
		</main>
	</NuxtLayout>
</template>
