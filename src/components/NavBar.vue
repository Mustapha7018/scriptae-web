<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { openContact } from '../composables/contactModal'

const scrolled = ref(false)
const menuOpen = ref(false)

function startProject() {
  menuOpen.value = false
  openContact()
}

const links = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Approach', href: '#approach' },
  { label: 'Contact', href: '#contact' },
]

function onScroll() {
  scrolled.value = window.scrollY > 40
}

function closeMenu() {
  menuOpen.value = false
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <header class="nav" :class="{ 'nav--scrolled': scrolled, 'nav--open': menuOpen }">
    <div class="nav__inner container">
      <a href="#top" class="nav__logo" @click="closeMenu">
        <span class="nav__logo-mark">S</span>
        <span class="nav__logo-text">Scriptae <em>Consult</em></span>
      </a>

      <nav class="nav__links" aria-label="Primary">
        <a v-for="link in links" :key="link.href" :href="link.href" class="nav__link" @click="closeMenu">
          {{ link.label }}
        </a>
      </nav>

      <button type="button" class="nav__cta" @click="startProject">
        Start a project
      </button>

      <button
        class="nav__burger"
        :aria-expanded="menuOpen"
        aria-label="Toggle menu"
        @click="menuOpen = !menuOpen"
      >
        <span></span>
        <span></span>
      </button>
    </div>

    <transition name="menu">
      <div v-if="menuOpen" class="nav__menu">
        <a v-for="link in links" :key="link.href" :href="link.href" class="nav__menu-link" @click="closeMenu">
          {{ link.label }}
        </a>
        <button type="button" class="nav__menu-cta" @click="startProject">
          Start a project
        </button>
      </div>
    </transition>
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 100;
  padding: 1.1rem 0;
  transition: background 0.4s var(--ease-out), padding 0.4s var(--ease-out), box-shadow 0.4s;
}

.nav--scrolled,
.nav--open {
  background: rgba(24, 17, 51, 0.86);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  padding: 0.8rem 0;
  box-shadow: 0 1px 0 rgba(238, 233, 220, 0.08);
}

.nav__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
}

.nav__logo {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  text-decoration: none;
  color: var(--paper);
}

.nav__logo-mark {
  display: grid;
  place-items: center;
  width: 2.1rem;
  height: 2.1rem;
  border-radius: 0.6rem;
  background: var(--paper);
  color: var(--indigo-deep);
  font-family: var(--serif);
  font-style: italic;
  font-size: 1.25rem;
  line-height: 1;
}

.nav__logo-text {
  font-family: var(--serif);
  font-size: 1.1rem;
  letter-spacing: 0.02em;
}

.nav__logo-text em {
  color: var(--gold-soft);
}

.nav__links {
  display: flex;
  gap: 2.2rem;
}

.nav__link {
  position: relative;
  text-decoration: none;
  font-size: 0.85rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  color: rgba(238, 233, 220, 0.85);
  transition: color 0.3s;
}

.nav__link::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -5px;
  width: 100%;
  height: 1px;
  background: var(--gold);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.35s var(--ease-out);
}

.nav__link:hover {
  color: var(--paper);
}

.nav__link:hover::after {
  transform: scaleX(1);
  transform-origin: left;
}

.nav__cta {
  text-decoration: none;
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--indigo-deep);
  background: var(--paper);
  border: 0;
  cursor: pointer;
  padding: 0.65rem 1.4rem;
  border-radius: 99px;
  transition: background 0.3s, transform 0.3s var(--ease-out);
}

.nav__cta:hover {
  background: var(--gold-soft);
  transform: translateY(-2px);
}

.nav__burger {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 7px;
  width: 2.6rem;
  height: 2.6rem;
  background: transparent;
  border: 0;
  cursor: pointer;
}

.nav__burger span {
  display: block;
  height: 2px;
  width: 26px;
  margin-inline: auto;
  background: var(--paper);
  transition: transform 0.35s var(--ease-out), opacity 0.3s;
}

.nav--open .nav__burger span:first-child {
  transform: translateY(4.5px) rotate(45deg);
}

.nav--open .nav__burger span:last-child {
  transform: translateY(-4.5px) rotate(-45deg);
}

.nav__menu {
  display: none;
}

@media (max-width: 820px) {
  .nav__links,
  .nav__cta {
    display: none;
  }

  .nav__burger {
    display: flex;
  }

  .nav__menu {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    padding: 1rem clamp(1.25rem, 4vw, 4rem) 1.8rem;
  }

  .nav__menu-link {
    text-decoration: none;
    font-family: var(--serif);
    font-size: 1.6rem;
    color: var(--paper);
    padding: 0.45rem 0;
    border-bottom: 1px solid rgba(238, 233, 220, 0.1);
  }

  .nav__menu-cta {
    margin-top: 1.2rem;
    align-self: flex-start;
    text-decoration: none;
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--indigo-deep);
    background: var(--gold-soft);
    border: 0;
    cursor: pointer;
    padding: 0.75rem 1.6rem;
    border-radius: 99px;
  }

  .menu-enter-active,
  .menu-leave-active {
    transition: opacity 0.3s, transform 0.3s var(--ease-out);
  }

  .menu-enter-from,
  .menu-leave-to {
    opacity: 0;
    transform: translateY(-8px);
  }
}
</style>
