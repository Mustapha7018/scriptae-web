<script setup>
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="footer__inner container">
      <div class="footer__brand">
        <span class="footer__logo">Scriptae <em>Consult</em></span>
        <p class="footer__tagline">Clarity, Strategy, Results.</p>
      </div>

      <nav class="footer__links" aria-label="Footer">
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#approach">Approach</a>
        <a href="#contact">Contact</a>
      </nav>

      <div class="footer__contact">
        <a href="tel:+233242257095">+233 24 225 7095</a>
        <a href="mailto:scriptaeconsult@gmail.com">scriptaeconsult@gmail.com</a>
      </div>
    </div>

    <div class="footer__bottom container">
      <span>© {{ year }} Scriptae Consult. All rights reserved.</span>
      <span>Ghana · Serving clients globally</span>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: #110c26;
  color: rgba(238, 233, 220, 0.7);
  padding-top: clamp(3rem, 7vh, 4.5rem);
}

.footer__inner {
  display: grid;
  grid-template-columns: 2fr 1fr 1.4fr;
  gap: 2.5rem;
  padding-bottom: clamp(2.5rem, 5vh, 3.5rem);
}

.footer__logo {
  font-family: var(--serif);
  font-size: 1.5rem;
  color: var(--paper);
}

.footer__logo em {
  color: var(--gold-soft);
}

.footer__tagline {
  margin-top: 0.6rem;
  font-size: 0.9rem;
  font-style: italic;
  font-family: var(--serif);
  color: rgba(238, 233, 220, 0.5);
}

.footer__links,
.footer__contact {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.footer__links a,
.footer__contact a {
  text-decoration: none;
  font-size: 0.9rem;
  color: rgba(238, 233, 220, 0.7);
  transition: color 0.3s;
  width: fit-content;
}

.footer__links a:hover,
.footer__contact a:hover {
  color: var(--gold-soft);
}

.footer__bottom {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.8rem;
  padding-block: 1.4rem;
  border-top: 1px solid rgba(238, 233, 220, 0.08);
  font-size: 0.76rem;
  letter-spacing: 0.08em;
  color: rgba(238, 233, 220, 0.4);
}

@media (max-width: 720px) {
  .footer__inner {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}
</style>
