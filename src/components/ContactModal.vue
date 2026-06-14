<script setup>
import { ref, watch, onBeforeUnmount } from 'vue'

const props = defineProps({
  open: { type: Boolean, default: false },
})

const emit = defineEmits(['close'])

// Web3Forms access key — set VITE_WEB3FORMS_KEY in your .env file.
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || ''

const form = ref({
  name: '',
  email: '',
  service: '',
  message: '',
  botcheck: '', // honeypot: real users never fill this
})

const status = ref('idle') // 'idle' | 'sending' | 'success' | 'error'
const errorMsg = ref('')

const services = [
  'Statement of Purpose / Personal Statement',
  'Scholarship & Fellowship Application',
  'CV / Academic Resume Editing',
  'Research & Proposals',
  'Policy Brief / Report / Concept Note',
  'NGO & Development Project Proposal',
  'Academic Editing & Proofreading',
  'Other',
]

function reset() {
  form.value = { name: '', email: '', service: '', message: '', botcheck: '' }
  status.value = 'idle'
  errorMsg.value = ''
}

function onKeydown(e) {
  if (e.key === 'Escape') emit('close')
}

watch(
  () => props.open,
  (open) => {
    if (open) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKeydown)
    } else {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeydown)
      // Reset once the close transition has finished.
      setTimeout(reset, 350)
    }
  }
)

onBeforeUnmount(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKeydown)
})

async function send() {
  if (status.value === 'sending') return

  if (!ACCESS_KEY) {
    status.value = 'error'
    errorMsg.value =
      'Email is not configured yet. Add your Web3Forms key to the .env file.'
    return
  }

  const { name, email, service, message, botcheck } = form.value
  status.value = 'sending'
  errorMsg.value = ''

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        subject: `Project enquiry — ${service || 'General'} (${name})`,
        from_name: 'Scriptae Consult Website',
        name,
        email,
        service: service || 'Not specified',
        message,
        botcheck,
      }),
    })
    const data = await res.json()

    if (data.success) {
      status.value = 'success'
    } else {
      status.value = 'error'
      errorMsg.value = data.message || 'Something went wrong. Please try again.'
    }
  } catch {
    status.value = 'error'
    errorMsg.value = 'Network error. Please check your connection and try again.'
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="open" class="modal" @click.self="emit('close')">
        <div class="modal__panel" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
          <button class="modal__close" aria-label="Close" @click="emit('close')">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
            </svg>
          </button>

          <!-- Success state -->
          <div v-if="status === 'success'" class="modal__success">
            <span class="modal__success-icon" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
            <h3 class="modal__title">Message sent.</h3>
            <p class="modal__success-text">
              Thank you for reaching out. We'll reply to your email within one business day.
            </p>
            <button type="button" class="modal__submit" @click="emit('close')">Done</button>
          </div>

          <!-- Form state -->
          <template v-else>
            <p class="modal__eyebrow">Send us a mail</p>
            <h3 id="contact-modal-title" class="modal__title">Tell us what you're <em>competing for.</em></h3>

            <form class="modal__form" @submit.prevent="send">
              <div class="modal__row">
                <label class="modal__field">
                  <span>Your name</span>
                  <input v-model="form.name" type="text" name="name" autocomplete="name" required />
                </label>
                <label class="modal__field">
                  <span>Your email</span>
                  <input v-model="form.email" type="email" name="email" autocomplete="email" required />
                </label>
              </div>

              <label class="modal__field">
                <span>What do you need?</span>
                <select v-model="form.service" name="service" required>
                  <option value="" disabled>Select a service</option>
                  <option v-for="s in services" :key="s" :value="s">{{ s }}</option>
                </select>
              </label>

              <label class="modal__field">
                <span>Your message</span>
                <textarea v-model="form.message" name="message" rows="5" required></textarea>
              </label>

              <!-- Honeypot: hidden from real users -->
              <input v-model="form.botcheck" type="checkbox" name="botcheck" class="modal__honeypot" tabindex="-1" autocomplete="off" aria-hidden="true" />

              <p v-if="status === 'error'" class="modal__error">{{ errorMsg }}</p>

              <button type="submit" class="modal__submit" :disabled="status === 'sending'">
                <template v-if="status === 'sending'">
                  <span class="modal__spinner" aria-hidden="true"></span>
                  Sending…
                </template>
                <template v-else>
                  Send message
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 13L13 3M13 3H5.5M13 3v7.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </template>
              </button>

              <p class="modal__hint">We reply to your email within one business day.</p>
            </form>
          </template>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: grid;
  padding: 1.25rem;
  background: rgba(17, 12, 38, 0.72);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  overflow-y: auto;
}

.modal__panel {
  position: relative;
  margin: auto;
  width: min(36rem, 100%);
  background: var(--paper);
  border-radius: 1.2rem;
  padding: clamp(1.8rem, 4vw, 2.8rem);
  box-shadow: 0 50px 100px -30px rgba(0, 0, 0, 0.6);
}

.modal__close {
  position: absolute;
  top: 1.1rem;
  right: 1.1rem;
  display: grid;
  place-items: center;
  width: 2.4rem;
  height: 2.4rem;
  border: 1px solid rgba(28, 21, 48, 0.15);
  border-radius: 50%;
  background: transparent;
  color: var(--ink);
  cursor: pointer;
  transition: background 0.3s, color 0.3s, border-color 0.3s;
}

.modal__close:hover {
  background: var(--indigo-deep);
  border-color: var(--indigo-deep);
  color: var(--paper);
}

.modal__eyebrow {
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.26em;
  text-transform: uppercase;
  color: #a3823f;
  margin-bottom: 0.7rem;
}

.modal__title {
  font-family: var(--serif);
  font-weight: 400;
  font-size: clamp(1.5rem, 3vw, 1.9rem);
  line-height: 1.2;
  margin-bottom: 1.6rem;
}

.modal__title em {
  font-style: italic;
  color: #6b51a8;
}

.modal__form {
  display: grid;
  gap: 1.1rem;
}

.modal__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.1rem;
}

.modal__field {
  display: grid;
  gap: 0.4rem;
}

.modal__field span {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
}

.modal__field input,
.modal__field select,
.modal__field textarea {
  font-family: var(--sans);
  font-size: 0.95rem;
  color: var(--ink);
  background: #fff;
  border: 1px solid rgba(28, 21, 48, 0.16);
  border-radius: 0.65rem;
  padding: 0.75rem 0.9rem;
  outline: none;
  transition: border-color 0.25s, box-shadow 0.25s;
  width: 100%;
}

.modal__field textarea {
  resize: vertical;
  min-height: 7rem;
}

.modal__field select {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none'%3E%3Cpath d='M1 1.5 6 6.5 11 1.5' stroke='%231c1530' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.9rem center;
  cursor: pointer;
}

.modal__field input:focus,
.modal__field select:focus,
.modal__field textarea:focus {
  border-color: var(--gold);
  box-shadow: 0 0 0 3px rgba(194, 163, 104, 0.2);
}

.modal__honeypot {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  opacity: 0;
}

.modal__error {
  font-size: 0.85rem;
  color: #b4452f;
  background: rgba(180, 69, 47, 0.08);
  border: 1px solid rgba(180, 69, 47, 0.2);
  border-radius: 0.6rem;
  padding: 0.7rem 0.9rem;
}

.modal__submit {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  font-size: 0.92rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: var(--indigo-deep);
  background: var(--gold);
  border: 0;
  border-radius: 99px;
  padding: 0.95rem 1.8rem;
  cursor: pointer;
  transition: background 0.3s, transform 0.3s var(--ease-out), opacity 0.3s;
}

.modal__submit:hover {
  background: var(--gold-soft);
  transform: translateY(-2px);
}

.modal__submit:disabled {
  cursor: progress;
  opacity: 0.75;
  transform: none;
}

.modal__spinner {
  width: 1rem;
  height: 1rem;
  border: 2px solid rgba(28, 21, 48, 0.3);
  border-top-color: var(--indigo-deep);
  border-radius: 50%;
  animation: modal-spin 0.7s linear infinite;
}

@keyframes modal-spin {
  to {
    transform: rotate(360deg);
  }
}

.modal__hint {
  font-size: 0.76rem;
  color: var(--muted);
  text-align: center;
}

/* Success state */
.modal__success {
  text-align: center;
  padding: 1rem 0 0.5rem;
}

.modal__success-icon {
  display: grid;
  place-items: center;
  width: 3.4rem;
  height: 3.4rem;
  margin: 0 auto 1.4rem;
  border-radius: 50%;
  color: var(--indigo-deep);
  background: linear-gradient(150deg, var(--gold-soft), var(--gold));
}

.modal__success .modal__title {
  margin-bottom: 0.7rem;
}

.modal__success-text {
  font-size: 0.95rem;
  color: var(--muted);
  max-width: 26rem;
  margin: 0 auto 1.8rem;
}

/* Transition */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-active .modal__panel,
.modal-leave-active .modal__panel {
  transition: transform 0.35s var(--ease-out), opacity 0.3s;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal__panel,
.modal-leave-to .modal__panel {
  transform: translateY(18px) scale(0.97);
  opacity: 0;
}

@media (max-width: 560px) {
  .modal__row {
    grid-template-columns: 1fr;
  }
}
</style>
