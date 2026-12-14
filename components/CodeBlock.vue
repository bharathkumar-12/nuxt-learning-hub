<script setup lang="ts">
const props = defineProps<{ lang: string; caption: string; code: string }>()
const { copy, copied, isSupported } = useClipboard({ copiedDuring: 1800 })
// Clipboard support is only known in the browser, so show the button after hydration
// to keep the server and client markup identical.
const canCopy = ref(false)
onMounted(() => { canCopy.value = isSupported.value })
</script>

<template>
	<figure class="overflow-hidden rounded-2xl bg-surface-container-low">
		<figcaption class="flex items-center justify-between gap-3 bg-surface-container px-5 py-2">
			<span class="min-w-0 truncate text-xs text-on-surface-variant"><span class="font-semibold uppercase tracking-wider">{{ lang }}</span> · {{ caption }}</span>
			<button v-if="canCopy" type="button" class="btn btn-ghost !min-h-9 shrink-0 !px-3 !py-1 text-xs" @click="copy(props.code)">
				<AppIcon :name="copied ? 'check' : 'copy'" :size="15" />{{ copied ? 'Copied' : 'Copy' }}<span class="sr-only"> code</span>
			</button>
		</figcaption>
		<!-- Focusable so keyboard users can scroll long lines. -->
		<pre role="region" :aria-label="`${lang} code sample`" tabindex="0" class="overflow-x-auto p-5 font-mono text-[0.8125rem] leading-relaxed text-on-surface"><code>{{ code }}</code></pre>
		<span class="sr-only" role="status">{{ copied ? 'Code copied to clipboard' : '' }}</span>
	</figure>
</template>
