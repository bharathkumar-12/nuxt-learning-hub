<script setup lang="ts">
import { scoreQuiz } from '~/lib/course'
import type { QuizQuestion } from '~/lib/course'

const props = defineProps<{ lessonId: string; questions: QuizQuestion[] }>()

const { quiz, setQuiz } = useProgress()
const uid = useId()

const answers = ref<(number | null)[]>(props.questions.map(() => null))
const checked = ref(false)

const allAnswered = computed(() => answers.value.every((a) => a !== null))
const result = computed(() => scoreQuiz(props.questions, answers.value))
const previous = computed(() => quiz(props.lessonId))

function check() {
	if (!allAnswered.value) return
	checked.value = true
	setQuiz(props.lessonId, result.value)
}

function retry() {
	answers.value = props.questions.map(() => null)
	checked.value = false
}

const isRight = (qi: number) => answers.value[qi] === props.questions[qi].answer
</script>

<template>
	<form class="space-y-8" @submit.prevent="check">
		<fieldset v-for="(question, qi) in questions" :key="qi" class="min-w-0">
			<legend class="mb-3 font-display text-base font-bold leading-snug text-on-surface"><span class="mr-2 text-sm font-medium text-on-surface-variant">{{ qi + 1 }}.</span>{{ question.q }}</legend>
			<div class="space-y-2">
				<label
					v-for="(option, oi) in question.options"
					:key="oi"
					class="flex cursor-pointer items-start gap-3 rounded-xl px-4 py-3 text-sm transition-colors"
					:class="[
						checked && oi === question.answer ? 'bg-tertiary-fixed text-on-surface' : checked && answers[qi] === oi ? 'bg-error-container text-on-surface' : answers[qi] === oi ? 'bg-primary-fixed/60' : 'bg-surface-container-low hover:bg-surface-container',
						checked ? 'cursor-default' : '',
					]"
				>
					<input v-model="answers[qi]" type="radio" :name="`${uid}-q${qi}`" :value="oi" :disabled="checked" class="mt-0.5 h-4 w-4 shrink-0 accent-primary" />
					<span class="flex-1">{{ option }}</span>
					<span v-if="checked && oi === question.answer" class="flex shrink-0 items-center gap-1 text-xs font-semibold text-tertiary"><AppIcon name="check" :size="14" />Correct answer</span>
					<span v-else-if="checked && answers[qi] === oi" class="flex shrink-0 items-center gap-1 text-xs font-semibold text-error"><AppIcon name="x" :size="14" />Your answer</span>
				</label>
			</div>
			<p v-if="checked" class="mt-3 text-sm leading-relaxed text-on-surface-variant"><strong class="font-semibold text-on-surface">{{ isRight(qi) ? 'Correct.' : 'Not quite.' }}</strong> {{ question.why }}</p>
		</fieldset>

		<div class="flex flex-wrap items-center gap-x-4 gap-y-3" aria-live="polite">
			<template v-if="!checked">
				<button type="submit" class="btn btn-primary" :disabled="!allAnswered">Check answers</button>
				<p class="text-sm text-on-surface-variant">
					<template v-if="!allAnswered">Answer every question to check.</template>
					<template v-else-if="previous">Your last result: {{ previous.score }} of {{ previous.total }}.</template>
				</p>
			</template>
			<template v-else>
				<p class="font-display text-lg font-bold text-on-surface">You got {{ result.score }} of {{ result.total }}.</p>
				<button type="button" class="btn btn-secondary" @click="retry"><AppIcon name="refresh" :size="16" />Try again</button>
			</template>
		</div>
	</form>
</template>
