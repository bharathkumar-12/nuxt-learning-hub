<script setup lang="ts">
useHead({ titleTemplate: (title) => (title ? `${title} · Learning Hub` : 'Learning Hub') })
</script>

<template>
	<div>
		<NuxtLayout>
			<NuxtPage />
		</NuxtLayout>
	</div>
</template>
