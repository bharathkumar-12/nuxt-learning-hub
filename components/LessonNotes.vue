<script setup lang="ts">
import { MAX_NOTE_LENGTH } from '~/lib/progress'

const props = defineProps<{ lessonId: string }>()
const { note, setNote, ready } = useProgress()
const uid = useId()

const text = ref('')
const status = ref<'idle' | 'saving' | 'saved'>('idle')
let timer: ReturnType<typeof setTimeout> | undefined

// Notes live in localStorage, which is only read after hydration.
watch(ready, (r) => { if (r && !timer) text.value = note(props.lessonId) }, { immediate: true })

function flush() {
	if (!timer) return
	clearTimeout(timer)
	timer = undefined
	setNote(props.lessonId, text.value)
	status.value = 'saved'
}

function onInput() {
	status.value = 'saving'
	clearTimeout(timer)
	timer = setTimeout(flush, 500)
}

// Don't lose the last few keystrokes when the learner leaves quickly.
onBeforeUnmount(flush)
if (import.meta.client) useEventListener(window, 'pagehide', flush)
</script>

<template>
	<div>
		<label :for="`${uid}-notes`" class="sr-only">Your notes for this lesson</label>
		<textarea :id="`${uid}-notes`" v-model="text" rows="5" :maxlength="MAX_NOTE_LENGTH" class="field !min-h-32 resize-y leading-relaxed" placeholder="Write down what you want to remember…" @input="onInput" />
		<p class="mt-2 text-xs text-on-surface-variant" role="status">
			<template v-if="status === 'saving'">Saving…</template>
			<template v-else-if="status === 'saved'">Saved on this device.</template>
			<template v-else>Notes are saved in this browser only.</template>
		</p>
	</div>
</template>
