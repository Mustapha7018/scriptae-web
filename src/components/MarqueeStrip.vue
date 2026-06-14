<script setup>
const items = [
  'Statements of Purpose',
  'Policy Briefs',
  'Research Proposals',
  'Scholarship Applications',
  'Concept Notes',
  'Personal Statements',
  'NGO Project Proposals',
  'Academic Editing',
]
</script>

<template>
  <div class="marquee" aria-hidden="true">
    <div class="marquee__track">
      <div v-for="n in 2" :key="n" class="marquee__group">
        <span v-for="item in items" :key="item" class="marquee__item">
          {{ item }}
          <i class="marquee__dot"></i>
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.marquee {
  background: var(--indigo-deep);
  border-top: 1px solid rgba(238, 233, 220, 0.08);
  border-bottom: 1px solid rgba(238, 233, 220, 0.08);
  padding: 1.1rem 0;
  overflow: hidden;
}

.marquee__track {
  display: flex;
  width: max-content;
  animation: marquee 36s linear infinite;
}

.marquee__group {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.marquee__item {
  display: inline-flex;
  align-items: center;
  gap: 2.2rem;
  padding-right: 2.2rem;
  font-family: var(--serif);
  font-size: 1.05rem;
  font-style: italic;
  letter-spacing: 0.04em;
  color: rgba(238, 233, 220, 0.55);
  white-space: nowrap;
}

.marquee__dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--gold);
  opacity: 0.7;
}

@keyframes marquee {
  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .marquee__track {
    animation: none;
  }
}
</style>
