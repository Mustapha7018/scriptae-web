<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref(null)

const categories = [
  {
    id: '01',
    title: 'Academic & Professional Applications',
    intro:
      'For candidates competing for places, scholarships, and fellowships at the world’s most selective institutions.',
    items: [
      'Statements of Purpose (SOPs)',
      'Personal Statements',
      'Motivation Letters',
      'Scholarship & Fellowship Applications',
      'CV / Academic Resume Editing',
    ],
  },
  {
    id: '02',
    title: 'Policy, Research & Development Writing',
    intro:
      'For institutions and researchers who need rigorous documents that move funders, policymakers, and reviewers.',
    items: [
      'Research & Proposals (all levels)',
      'Policy Briefs, Reports & Concept Notes',
      'Legal Research, Policy Documents & Manifesto Writing',
      'NGO & Development Project Proposals',
      'Academic Editing & Proofreading',
      'Social Media Management',
    ],
  },
]

let ctx

onMounted(() => {
  ctx = gsap.context(() => {
    gsap.utils.toArray('.services__category').forEach((category) => {
      gsap.fromTo(
        category.querySelectorAll('.services__cat-head, .services__row'),
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: category,
            start: 'top 78%',
          },
        }
      )
    })

    gsap.fromTo(
      '.services__heading .reveal-line > span',
      { y: '135%' },
      {
        y: 0,
        duration: 1.1,
        stagger: 0.1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.services__heading',
          start: 'top 85%',
        },
      }
    )
  }, sectionRef.value)
})

onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section id="services" ref="sectionRef" class="services">
    <div class="container">
      <p class="section-label section-label--light">Our services</p>

      <h2 class="services__heading">
        <span class="reveal-line"><span>Writing that</span></span>
        <span class="reveal-line"><span><em>wins decisions.</em></span></span>
      </h2>

      <div
        v-for="category in categories"
        :key="category.id"
        class="services__category"
      >
        <div class="services__cat-head">
          <span class="services__cat-num">{{ category.id }}</span>
          <div>
            <h3 class="services__cat-title">{{ category.title }}</h3>
            <p class="services__cat-intro">{{ category.intro }}</p>
          </div>
        </div>

        <ul class="services__list">
          <li v-for="item in category.items" :key="item" class="services__row">
            <a>
              <span class="services__row-title">{{ item }}</span>
              <span class="services__row-arrow" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                  <path d="M3 13L13 3M13 3H5.5M13 3v7.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
            </a>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services {
  background: linear-gradient(180deg, var(--indigo-deep) 0%, var(--indigo) 100%);
  color: var(--paper);
  padding-block: clamp(5rem, 14vh, 9.5rem);
}

.services .section-label {
  margin-bottom: clamp(2rem, 4vh, 3rem);
}

.services__heading {
  font-family: var(--serif);
  font-weight: 400;
  font-size: clamp(2.6rem, 6.5vw, 5.2rem);
  line-height: 1.06;
  letter-spacing: -0.015em;
  margin-bottom: clamp(3.5rem, 8vh, 6rem);
}

.services__heading em {
  font-style: italic;
  color: var(--gold-soft);
}

.services__category {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: clamp(2rem, 5vw, 5rem);
  padding-block: clamp(2.5rem, 5vh, 4rem);
  border-top: 1px solid rgba(238, 233, 220, 0.14);
}

.services__cat-head {
  display: flex;
  gap: 1.4rem;
  align-items: flex-start;
}

.services__cat-num {
  font-family: var(--serif);
  font-style: italic;
  font-size: 1.05rem;
  color: var(--gold);
  padding-top: 0.45rem;
}

.services__cat-title {
  font-family: var(--serif);
  font-weight: 500;
  font-size: clamp(1.5rem, 2.6vw, 2.1rem);
  line-height: 1.2;
  margin-bottom: 0.9rem;
}

.services__cat-intro {
  font-size: 0.95rem;
  font-weight: 300;
  color: var(--muted-light);
  max-width: 30rem;
}

.services__list {
  list-style: none;
}

.services__row a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.05rem 0.2rem;
  text-decoration: none;
  cursor: pointer;
  border-bottom: 1px solid rgba(238, 233, 220, 0.1);
  transition: padding-left 0.35s var(--ease-out), border-color 0.3s;
}

.services__row a:hover {
  padding-left: 0.9rem;
  border-color: var(--gold);
}

.services__row-title {
  font-size: clamp(0.98rem, 1.4vw, 1.12rem);
  font-weight: 400;
  color: rgba(238, 233, 220, 0.88);
  transition: color 0.3s;
}

.services__row a:hover .services__row-title {
  color: var(--gold-soft);
}

.services__row-arrow {
  display: grid;
  place-items: center;
  width: 2.2rem;
  height: 2.2rem;
  border: 1px solid rgba(238, 233, 220, 0.2);
  border-radius: 50%;
  color: rgba(238, 233, 220, 0.6);
  flex-shrink: 0;
  transition: background 0.3s, color 0.3s, transform 0.35s var(--ease-out);
}

.services__row a:hover .services__row-arrow {
  background: var(--gold);
  color: var(--indigo-deep);
  transform: rotate(45deg);
}

@media (max-width: 820px) {
  .services__category {
    grid-template-columns: 1fr;
  }
}
</style>
