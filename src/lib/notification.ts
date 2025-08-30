import { writable } from 'svelte/store'

type Notification = string

export const notifications = writable<Notification[]>([])

export async function toast(message: string) {
  notifications.update((state) => [message, ...state]);
 await setTimeout(removeToast, 100000000000);
}

function removeToast() {
  notifications.update((state) => {
    return [...state.slice(0, state.length - 1)]
  })
}