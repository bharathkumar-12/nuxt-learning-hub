<script setup lang="ts">
defineProps<{ value: number; label: string; tall?: boolean }>()
</script>

<template>
	<div role="progressbar" :aria-label="label" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="value" class="overflow-hidden rounded-full bg-surface-container-highest" :class="tall ? 'h-2' : 'h-1.5'">
		<div class="h-full rounded-full transition-[width] duration-500" :style="{ width: `${value}%`, background: 'linear-gradient(to right, var(--color-primary), var(--color-primary-fixed-dim))' }" />
	</div>
</template>
