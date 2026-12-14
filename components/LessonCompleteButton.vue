<script setup lang="ts">
defineProps<{ done: boolean }>()
defineEmits<{ (e: 'toggle'): void }>()
</script>

<template>
	<!-- A real button, so it is focusable and works with Space and Enter. -->
	<button type="button" class="btn" :class="done ? 'bg-tertiary-fixed text-tertiary hover:brightness-95' : 'btn-primary'" @click="$emit('toggle')">
		<AppIcon :name="done ? 'check-circle' : 'circle'" :size="18" />
		{{ done ? 'Completed' : 'Mark as complete' }}
	</button>
</template>
