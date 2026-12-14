// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
	compatibilityDate: '2024-11-01',
	devtools: { enabled: true },
	// Fonts are self-hosted (Fontsource), so there is no third-party request on page load.
	css: ['@fontsource-variable/manrope', '@fontsource-variable/lexend', '~/assets/css/main.css'],
	vite: {
		plugins: [tailwindcss()],
	},
	modules: ['@vueuse/nuxt'],
	app: {
		head: {
			htmlAttrs: { lang: 'en' },
			meta: [{ name: 'theme-color', content: '#f8f9fc' }],
			link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
		},
	},
})
