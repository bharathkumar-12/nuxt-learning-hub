<script setup lang="ts">
const props = withDefaults(defineProps<{ name: string; size?: number | string; filled?: boolean }>(), { size: 20, filled: false })

// 24×24 stroke icons. "|" separates sub-paths. They are decorative (aria-hidden): the
// control or text next to each one carries the accessible name.
const ICONS: Record<string, string> = {
	'arrow-left': 'M19 12H5|M11 6l-6 6 6 6',
	'arrow-right': 'M5 12h14|M13 6l6 6-6 6',
	circle: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z',
	'check-circle': 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z|M8.2 12.3l2.7 2.7 5-5.3',
	check: 'M5 12.5l4.5 4.5L19 7.5',
	menu: 'M4 7h16|M4 12h16|M4 17h16',
	search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z|M20 20l-4-4',
	x: 'M6 6l12 12|M18 6L6 18',
	'chevron-down': 'M6 9l6 6 6-6',
	play: 'M8 5.5v13l11-6.5z',
	clock: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z|M12 7.5V12l3 2',
	book: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z|M5 17a3 3 0 0 1 3-3h11',
	code: 'M9 7l-5 5 5 5|M15 7l5 5-5 5',
	copy: 'M9 9h10v11H9z|M5 15V4h10',
	pencil: 'M4 20l1-4L16.5 4.5a2 2 0 0 1 3 3L8 19z|M14 7l3 3',
	list: 'M9 6h11|M9 12h11|M9 18h11|M4.5 6h.01|M4.5 12h.01|M4.5 18h.01',
	refresh: 'M4.5 12a7.5 7.5 0 1 1 2.3 5.4|M4.5 18.5v-5h5',
	info: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z|M12 11v5|M12 7.8v.2',
	calendar: 'M5 6h14v14H5z|M5 10.5h14|M9 4v4|M15 4v4',
	// chapter icons
	globe: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z|M3.5 12h17|M12 3.5c2.5 2.4 3.7 5.3 3.7 8.5s-1.200 6.100-3.700 8.500c-2.500-2.400-3.700-5.300-3.700-8.500S9.500 5.900 12 3.500z',
	html: 'M8 8l-4 4 4 4|M16 8l4 4-4 4|M13.5 6l-3 12',
	palette: 'M12 3.5a8.5 8.5 0 0 0 0 17c1.400 0 2-1 1.500-2.200-.5-1.300.3-2.300 1.700-2.300H17a3.500 3.500 0 0 0 3.500-3.500C20.500 7 16.700 3.500 12 3.500z|M7.500 11.500h.01|M10 7.800h.01|M14.500 7.800h.01',
	braces: 'M9 4c-2 0-3 1-3 3v2c0 1.500-.8 3-2 3 1.200 0 2 1.500 2 3v2c0 2 1 3 3 3|M15 4c2 0 3 1 3 3v2c0 1.500.8 3 2 3-1.200 0-2 1.500-2 3v2c0 2-1 3-3 3',
	bolt: 'M13 3L5 13.500h6L10 21l8-10.500h-6z',
	cube: 'M12 3l8 4.500v9L12 21l-8-4.500v-9z|M4 7.500l8 4.500 8-4.500|M12 12v9',
}

const paths = computed(() => (ICONS[props.name] ?? ICONS.info).split('|'))
</script>

<template>
	<svg :width="size" :height="size" viewBox="0 0 24 24" :fill="filled ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" class="shrink-0">
		<path v-for="d in paths" :key="d" :d="d" />
	</svg>
</template>
