<script setup>
import { onMounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import MarqueeStrip from './components/MarqueeStrip.vue'
import AboutSection from './components/AboutSection.vue'
import ServicesSection from './components/ServicesSection.vue'
import ProcessSection from './components/ProcessSection.vue'
import CtaSection from './components/CtaSection.vue'
import FooterSection from './components/FooterSection.vue'
import ContactModal from './components/ContactModal.vue'
import { contactOpen, closeContact } from './composables/contactModal'

gsap.registerPlugin(ScrollTrigger)

onMounted(() => {
  ScrollTrigger.refresh()
})
</script>

<template>
  <NavBar />
  <main>
    <HeroSection />
    <MarqueeStrip />
    <AboutSection />
    <ServicesSection />
    <ProcessSection />
    <CtaSection />
  </main>
  <FooterSection />
  <ContactModal :open="contactOpen" @close="closeContact()" />
</template>
