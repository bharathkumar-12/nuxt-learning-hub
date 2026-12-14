<script setup lang="ts">
const props = defineProps<{ videoId: string; title: string; caption: string }>()

// A "facade": nothing is requested from YouTube until the learner presses play, which keeps
// the page fast and avoids third-party cookies on load.
const playing = ref(false)
const src = computed(() => `https://www.youtube-nocookie.com/embed/${encodeURIComponent(props.videoId)}?autoplay=1&rel=0`)
</script>

<template>
	<div class="relative aspect-video w-full overflow-hidden rounded-3xl bg-primary shadow-ambient-hover">
		<iframe v-if="playing" class="absolute inset-0 h-full w-full" :src="src" :title="`Video: ${title}`" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" />
		<button v-else type="button" class="group absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 text-center text-on-primary" style="background: linear-gradient(135deg, #00475e, #1a5f7a)" @click="playing = true">
			<svg class="pointer-events-none absolute inset-0 h-full w-full opacity-60" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
				<circle cx="320" cy="180" r="150" fill="none" stroke="#c0e8ff" stroke-opacity="0.12" />
				<circle cx="320" cy="180" r="230" fill="none" stroke="#c0e8ff" stroke-opacity="0.09" stroke-dasharray="4 9" />
				<circle cx="320" cy="180" r="320" fill="none" stroke="#c0e8ff" stroke-opacity="0.06" />
			</svg>
			<span class="relative flex h-20 w-20 items-center justify-center rounded-full bg-white text-primary shadow-ambient-hover transition-transform duration-300 group-hover:scale-105">
				<AppIcon name="play" :size="30" filled class="ml-1" />
			</span>
			<span class="relative font-display text-lg font-bold">Play lesson video<span class="sr-only">: {{ title }}</span></span>
			<span class="relative max-w-md text-xs text-primary-fixed">{{ caption }}. The video loads from YouTube when you press play.</span>
		</button>
	</div>
</template>
