<script setup lang="ts">
const { toast, dismiss } = useToast()
</script>

<template>
	<div class="min-h-screen bg-surface">
		<a href="#main" class="sr-only z-50 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-on-primary focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
		<slot />

		<!-- Polite live region: announced to screen readers and visible for everyone. -->
		<div class="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4" role="status" aria-live="polite">
			<div v-if="toast" :key="toast.id" class="pointer-events-auto flex max-w-md items-center gap-2 rounded-2xl bg-inverse-surface py-2 pl-5 pr-2 text-sm text-surface shadow-ambient-hover">
				<span class="py-1">{{ toast.message }}</span>
				<button v-if="toast.action" type="button" class="min-h-9 rounded-lg px-3 text-sm font-semibold text-primary-fixed transition-colors hover:bg-white/10" @click="toast.action.run(); dismiss()">{{ toast.action.label }}</button>
				<button type="button" class="flex h-9 w-9 items-center justify-center rounded-lg text-surface-dim transition-colors hover:bg-white/10" aria-label="Dismiss" @click="dismiss"><AppIcon name="x" :size="16" /></button>
			</div>
		</div>
	</div>
</template>
