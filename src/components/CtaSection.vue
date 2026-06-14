<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { openContact } from '../composables/contactModal'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref(null)
let ctx

onMounted(() => {
  ctx = gsap.context(() => {
    gsap.fromTo(
      '.cta__inner > *',
      { opacity: 0, y: 36 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.value,
          start: 'top 75%',
        },
      }
    )
  }, sectionRef.value)
})

onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section id="contact" ref="sectionRef" class="cta">
    <div class="cta__orb cta__orb--one" aria-hidden="true"></div>
    <div class="cta__orb cta__orb--two" aria-hidden="true"></div>

    <div class="cta__inner container">
      <p class="section-label section-label--light">Start a project</p>

      <h2 class="cta__heading">
        Your next opportunity<br />
        deserves <em>better writing.</em>
      </h2>

      <p class="cta__lede">
        Tell us what you're competing for: a place, a grant, or a policy outcome.
        We'll position you to win it.
      </p>

      <div class="cta__actions">
        <a href="https://wa.me/233242257095" target="_blank" rel="noopener" class="cta__btn cta__btn--solid">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.5 14.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.1 4.49.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.04 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.83 9.83 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88a9.83 9.83 0 0 1 9.88 9.89c0 5.45-4.44 9.88-9.89 9.88m8.41-18.29A11.8 11.8 0 0 0 12.04 0C5.46 0 .1 5.35.1 11.93c0 2.1.55 4.15 1.6 5.96L0 24l6.27-1.64a11.93 11.93 0 0 0 5.77 1.47c6.58 0 11.94-5.35 11.94-11.94 0-3.19-1.24-6.19-3.5-8.44" />
          </svg>
          Call &amp; WhatsApp: +233 24 225 7095
        </a>
        <button type="button" class="cta__btn cta__btn--ghost" @click="openContact()">
          Send us a mail
        </button>
      </div>

      <p class="cta__note">Based in Ghana · Serving clients globally</p>
    </div>
  </section>
</template>

<style scoped>
.cta {
  position: relative;
  background:
    radial-gradient(900px 500px at 80% 10%, rgba(96, 76, 168, 0.4), transparent 60%),
    linear-gradient(170deg, var(--indigo) 0%, var(--indigo-deep) 70%, #110c26 100%);
  color: var(--paper);
  padding-block: clamp(5.5rem, 16vh, 10rem);
  overflow: hidden;
  text-align: center;
}

.cta__orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(70px);
  pointer-events: none;
}

.cta__orb--one {
  width: 26rem;
  height: 26rem;
  left: -10rem;
  bottom: -12rem;
  background: rgba(194, 163, 104, 0.13);
}

.cta__orb--two {
  width: 20rem;
  height: 20rem;
  right: -7rem;
  top: -8rem;
  background: rgba(141, 124, 196, 0.18);
}

.cta__inner {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.cta .section-label {
  margin-bottom: clamp(1.8rem, 3.5vh, 2.6rem);
}

.cta .section-label::before {
  display: none;
}

.cta__heading {
  font-family: var(--serif);
  font-weight: 400;
  font-size: clamp(2.4rem, 6.4vw, 5rem);
  line-height: 1.1;
  letter-spacing: -0.015em;
  margin-bottom: 1.6rem;
}

.cta__heading em {
  font-style: italic;
  background: linear-gradient(100deg, var(--gold-soft), var(--gold) 60%, #a586d8);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
}

.cta__lede {
  max-width: 32rem;
  font-weight: 300;
  color: rgba(238, 233, 220, 0.75);
  margin-bottom: clamp(2.4rem, 5vh, 3.4rem);
}

.cta__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2.4rem;
}

.cta__btn {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  text-decoration: none;
  font-size: 0.92rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  padding: 1rem 1.9rem;
  border-radius: 99px;
  transition: transform 0.35s var(--ease-out), background 0.3s, color 0.3s, border-color 0.3s;
}

.cta__btn--solid {
  background: var(--gold);
  color: var(--indigo-deep);
}

.cta__btn--solid:hover {
  background: var(--gold-soft);
  transform: translateY(-3px);
}

.cta__btn--ghost {
  border: 1px solid rgba(238, 233, 220, 0.35);
  background: transparent;
  color: var(--paper);
  cursor: pointer;
}

.cta__btn--ghost:hover {
  border-color: var(--gold);
  color: var(--gold-soft);
  transform: translateY(-3px);
}

.cta__note {
  font-size: 0.78rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted-light);
}

@media (max-width: 560px) {
  .cta__actions {
    flex-direction: column;
    width: 100%;
  }

  .cta__btn {
    justify-content: center;
  }
}
</style>
