<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref(null)

const steps = [
  {
    num: '01',
    title: 'Listen',
    text: 'We start with your story, your goals, and the decision-maker you need to convince.',
    icon: 'M12 3a7 7 0 0 0-7 7v4.5A2.5 2.5 0 0 0 7.5 17H8a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1H7v-1a5 5 0 0 1 10 0v1h-1a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h.5a2.5 2.5 0 0 0 2.5-2.5V10a7 7 0 0 0-7-7Z',
  },
  {
    num: '02',
    title: 'Position',
    text: 'We find the angle that makes you competitive, the argument only you can make.',
    icon: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 17.5a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15ZM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0 5.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z',
  },
  {
    num: '03',
    title: 'Craft',
    text: 'Drafting, sharpening, and structuring until every line works for the reader who decides.',
    icon: 'M13.5 3.6 4.9 12.2c-.3.3-.5.6-.6 1l-1.25 4.4a1 1 0 0 0 1.24 1.24l4.4-1.26c.4-.1.74-.3 1.03-.6l8.6-8.58a2.62 2.62 0 1 0-3.7-3.7l-1.12 1.1ZM6.3 14.05l7.2-7.2 1.65 1.65-7.2 7.2-2.27.65.62-2.3Z',
  },
  {
    num: '04',
    title: 'Deliver',
    text: 'Polished, deadline-ready documents delivered even under tight timelines and high standards.',
    icon: 'M21.4 3.3a1 1 0 0 0-1.1-.2L3.6 10.1a1 1 0 0 0 .06 1.86l6.7 2.36 2.36 6.7a1 1 0 0 0 1.86.06l7-16.7a1 1 0 0 0-.18-1.08ZM11 12.6 6.6 11l10.5-4.4L11 12.6Zm2.4 5.8-1.56-4.4 6-6.06-4.44 10.46Z',
  },
]

let ctx

onMounted(() => {
  ctx = gsap.context(() => {
    gsap.fromTo(
      '.process__step',
      { opacity: 0, y: 44 },
      {
        opacity: 1,
        y: 0,
        duration: 0.95,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.process__grid',
          start: 'top 80%',
        },
      }
    )

    gsap.fromTo(
      '.process__heading .reveal-line > span',
      { y: '135%' },
      {
        y: 0,
        duration: 1.1,
        stagger: 0.1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.process__heading',
          start: 'top 85%',
        },
      }
    )
  }, sectionRef.value)
})

onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section id="approach" ref="sectionRef" class="process">
    <div class="container">
      <p class="section-label">Our approach</p>

      <h2 class="process__heading">
        <span class="reveal-line"><span>From strong idea</span></span>
        <span class="reveal-line"><span>to <em>winning document.</em></span></span>
      </h2>

      <div class="process__grid">
        <article v-for="step in steps" :key="step.num" class="process__step">
          <span class="process__ghost" aria-hidden="true">{{ step.num }}</span>

          <span class="process__icon">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path :d="step.icon" />
            </svg>
          </span>

          <h3>{{ step.title }}</h3>
          <p>{{ step.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.process {
  background: var(--paper-soft);
  padding-block: clamp(5rem, 14vh, 9.5rem);
}

.process .section-label {
  margin-bottom: clamp(2rem, 4vh, 3rem);
}

.process__heading {
  font-family: var(--serif);
  font-weight: 400;
  font-size: clamp(2.4rem, 6vw, 4.6rem);
  line-height: 1.08;
  letter-spacing: -0.015em;
  margin-bottom: clamp(3rem, 7vh, 5rem);
}

.process__heading em {
  font-style: italic;
  color: #6b51a8;
}

.process__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.2rem;
}

.process__step {
  position: relative;
  overflow: hidden;
  background: var(--paper);
  border: 1px solid rgba(28, 21, 48, 0.08);
  border-radius: 1.2rem;
  padding: 2.4rem 1.8rem 2.6rem;
  min-height: 19.5rem;
  transition: transform 0.45s var(--ease-out), box-shadow 0.45s, border-color 0.35s,
    background 0.45s;
}

.process__step::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(160deg, #2c2156 0%, var(--indigo-deep) 75%);
  opacity: 0;
  transition: opacity 0.45s var(--ease-out);
  z-index: 0;
}

.process__step:hover {
  transform: translateY(-8px);
  border-color: rgba(194, 163, 104, 0.55);
  box-shadow: 0 32px 60px -30px rgba(24, 17, 51, 0.55);
}

.process__step:hover::after {
  opacity: 1;
}

.process__step > * {
  position: relative;
  z-index: 1;
}

.process__ghost {
  position: absolute;
  right: 0.4rem;
  bottom: -1.6rem;
  font-family: var(--serif);
  font-style: italic;
  font-size: 6.5rem;
  line-height: 1;
  color: rgba(28, 21, 48, 0.06);
  transition: color 0.45s;
  pointer-events: none;
  z-index: 0;
}

.process__step:hover .process__ghost {
  color: rgba(238, 233, 220, 0.08);
}

.process__icon {
  display: grid;
  place-items: center;
  width: 2.9rem;
  height: 2.9rem;
  border-radius: 50%;
  margin-bottom: 2.4rem;
  color: var(--indigo);
  background: linear-gradient(150deg, rgba(194, 163, 104, 0.32), rgba(194, 163, 104, 0.14));
  border: 1px solid rgba(194, 163, 104, 0.45);
  transition: background 0.45s, color 0.45s, border-color 0.45s, transform 0.45s var(--ease-out);
}

.process__step:hover .process__icon {
  background: var(--gold);
  border-color: var(--gold);
  color: var(--indigo-deep);
  transform: rotate(-8deg) scale(1.06);
}

.process__step h3 {
  font-family: var(--serif);
  font-weight: 500;
  font-size: 1.5rem;
  margin-bottom: 0.55rem;
  transition: color 0.45s;
}

.process__step p {
  font-size: 0.92rem;
  color: var(--muted);
  transition: color 0.45s;
}

.process__step:hover h3 {
  color: var(--paper);
}

.process__step:hover p {
  color: rgba(238, 233, 220, 0.72);
}

@media (max-width: 980px) {
  .process__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 560px) {
  .process__grid {
    grid-template-columns: 1fr;
  }
}
</style>
