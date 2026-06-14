<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref(null)
const statement =
  'We position you to compete. Good candidates fail on poor writing. We fix that.'
const words = statement.split(' ')

let ctx

onMounted(() => {
  ctx = gsap.context(() => {
    gsap.fromTo(
      '.about__word',
      { opacity: 0.14 },
      {
        opacity: 1,
        stagger: 0.06,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about__statement',
          start: 'top 78%',
          end: 'bottom 45%',
          scrub: 0.6,
        },
      }
    )

    gsap.fromTo(
      '.about__body > *',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about__body',
          start: 'top 82%',
        },
      }
    )
  }, sectionRef.value)
})

onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section id="about" ref="sectionRef" class="about">
    <div class="container">
      <p class="section-label">About us</p>

      <h2 class="about__statement" :aria-label="statement">
        <span
          v-for="(word, i) in words"
          :key="i"
          class="about__word"
          :class="{ 'about__word--accent': word === 'fix' || word === 'that.' }"
          aria-hidden="true"
        >{{ word }}&nbsp;</span>
      </h2>

      <div class="about__body">
        <p class="about__lede">
          We help individuals and institutions turn strong ideas into clear, compelling,
          and competitive documents that win admissions, funding, and influence, even
          under tight deadlines and high standards.
        </p>
        <div class="about__values">
          <div class="about__value">
            <span class="about__value-num">01</span>
            <h3>Clarity</h3>
            <p>Every sentence earns its place. We strip the noise so your strongest ideas lead.</p>
          </div>
          <div class="about__value">
            <span class="about__value-num">02</span>
            <h3>Strategy</h3>
            <p>We write for the reader who decides: admissions panels, funders, and policymakers.</p>
          </div>
          <div class="about__value">
            <span class="about__value-num">03</span>
            <h3>Results</h3>
            <p>Documents engineered to compete: admissions won, grants funded, policy moved.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  background: var(--paper);
  padding-block: clamp(5rem, 14vh, 9.5rem);
}

.about .section-label {
  margin-bottom: clamp(2rem, 4vh, 3rem);
}

.about__statement {
  font-family: var(--serif);
  font-weight: 400;
  font-size: clamp(1.9rem, 4.6vw, 3.9rem);
  line-height: 1.18;
  letter-spacing: -0.01em;
  max-width: 22ch;
  margin-bottom: clamp(3rem, 7vh, 5rem);
}

.about__word {
  display: inline-block;
  will-change: opacity;
}

.about__word--accent {
  font-style: italic;
  color: #6b51a8;
}

.about__body {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: clamp(2.5rem, 6vw, 6rem);
  align-items: start;
}

.about__lede {
  font-size: clamp(1.02rem, 1.4vw, 1.15rem);
  color: var(--muted);
  border-left: 2px solid var(--gold);
  padding-left: 1.4rem;
}

.about__values {
  display: grid;
  gap: 1.8rem;
}

.about__value {
  display: grid;
  grid-template-columns: 3rem 1fr;
  grid-template-rows: auto auto;
  column-gap: 1.2rem;
  padding-bottom: 1.6rem;
  border-bottom: 1px solid rgba(28, 21, 48, 0.1);
}

.about__value:last-child {
  border-bottom: 0;
  padding-bottom: 0;
}

.about__value-num {
  grid-row: 1 / 3;
  font-family: var(--serif);
  font-style: italic;
  font-size: 1rem;
  color: var(--gold);
  padding-top: 0.3rem;
}

.about__value h3 {
  font-family: var(--serif);
  font-weight: 500;
  font-size: 1.35rem;
  margin-bottom: 0.35rem;
}

.about__value p {
  font-size: 0.95rem;
  color: var(--muted);
}

@media (max-width: 820px) {
  .about__body {
    grid-template-columns: 1fr;
  }
}
</style>
