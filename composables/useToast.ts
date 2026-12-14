export interface ToastAction {
	label: string
	run: () => void
}

// Toasts come only from user actions in the browser, so module-level state is safe.
const toast = ref<{ id: number; message: string; action: ToastAction | null } | null>(null)
let timer: ReturnType<typeof setTimeout> | undefined

export function useToast() {
	function dismiss() {
		clearTimeout(timer)
		toast.value = null
	}
	/** Shows a message; with an action (say Undo) it stays a little longer. */
	function show(message: string, action: ToastAction | null = null) {
		clearTimeout(timer)
		toast.value = { id: Date.now(), message, action }
		timer = setTimeout(dismiss, action ? 7000 : 3500)
	}
	return { toast, show, dismiss }
}
