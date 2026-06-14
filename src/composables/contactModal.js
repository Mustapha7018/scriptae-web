import { ref } from 'vue'

export const contactOpen = ref(false)

export function openContact() {
  contactOpen.value = true
}

export function closeContact() {
  contactOpen.value = false
}
