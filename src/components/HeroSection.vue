<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { openContact } from '../composables/contactModal'

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin)

const canvasRef = ref(null)
const heroRef = ref(null)
const penRef = ref(null)
const flourishRef = ref(null)

let renderer, scene, camera, points, rafId
let resizeHandler, pointerHandler
const pointer = { x: 0, y: 0, tx: 0, ty: 0 }

const vertexShader = `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aScale;
  attribute float aSpeed;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    float t = uTime * aSpeed;
    pos.y += sin(t + position.x * 0.6) * 0.55;
    pos.x += cos(t * 0.8 + position.y * 0.5) * 0.45;
    pos.z += sin(t * 0.6 + position.x * 0.4) * 0.35;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aScale * uPixelRatio * (26.0 / -mvPosition.z);

    vColor = aColor;
    vAlpha = smoothstep(-14.0, -4.0, mvPosition.z);
  }
`

const fragmentShader = `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float d = distance(gl_PointCoord, vec2(0.5));
    float strength = smoothstep(0.5, 0.0, d);
    strength = pow(strength, 2.2);
    gl_FragColor = vec4(vColor, strength * vAlpha * 0.85);
  }
`

async function initThree() {
  const {
    Scene,
    PerspectiveCamera,
    WebGLRenderer,
    BufferGeometry,
    BufferAttribute,
    Points,
    ShaderMaterial,
    AdditiveBlending,
    Color,
  } = await import('three')

  const canvas = canvasRef.value
  if (!canvas) return
  const { clientWidth: w, clientHeight: h } = canvas.parentElement

  scene = new Scene()
  camera = new PerspectiveCamera(55, w / h, 0.1, 60)
  camera.position.z = 9

  renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setSize(w, h)

  const count = window.innerWidth < 768 ? 320 : 620
  const positions = new Float32Array(count * 3)
  const scales = new Float32Array(count)
  const speeds = new Float32Array(count)
  const colors = new Float32Array(count * 3)

  const gold = new Color('#c2a368')
  const lilac = new Color('#8d7cc4')
  const ivory = new Color('#efe9da')

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 24
    positions[i * 3 + 1] = (Math.random() - 0.5) * 14
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10
    scales[i] = 0.6 + Math.random() * 1.8
    speeds[i] = 0.15 + Math.random() * 0.45

    const r = Math.random()
    const c = r < 0.45 ? gold : r < 0.8 ? lilac : ivory
    colors[i * 3] = c.r
    colors[i * 3 + 1] = c.g
    colors[i * 3 + 2] = c.b
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(positions, 3))
  geometry.setAttribute('aScale', new BufferAttribute(scales, 1))
  geometry.setAttribute('aSpeed', new BufferAttribute(speeds, 1))
  geometry.setAttribute('aColor', new BufferAttribute(colors, 3))

  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
    },
  })

  points = new Points(geometry, material)
  scene.add(points)

  const clockStart = performance.now()
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  function tick() {
    const elapsed = (performance.now() - clockStart) / 1000
    material.uniforms.uTime.value = reduceMotion ? 0 : elapsed

    pointer.x += (pointer.tx - pointer.x) * 0.04
    pointer.y += (pointer.ty - pointer.y) * 0.04
    camera.position.x = pointer.x * 0.8
    camera.position.y = -pointer.y * 0.5
    camera.lookAt(0, 0, 0)

    renderer.render(scene, camera)
    rafId = requestAnimationFrame(tick)
  }
  tick()

  resizeHandler = () => {
    const { clientWidth: cw, clientHeight: ch } = canvas.parentElement
    camera.aspect = cw / ch
    camera.updateProjectionMatrix()
    renderer.setSize(cw, ch)
  }
  window.addEventListener('resize', resizeHandler)

  pointerHandler = (e) => {
    pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2
    pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2
  }
  window.addEventListener('pointermove', pointerHandler, { passive: true })
}

function initIntro() {
  const ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
    tl.to('.hero__title .reveal-line > span', {
      y: 0,
      duration: 1.3,
      stagger: 0.12,
      delay: 0.25,
    })
      .to('.hero__eyebrow', { opacity: 1, y: 0, duration: 0.8 }, '-=1.0')
      .to('.hero__lede', { opacity: 1, y: 0, duration: 0.9 }, '-=0.9')
      .to('.hero__actions', { opacity: 1, y: 0, duration: 0.9 }, '-=0.75')
      .to('.hero__paper', { opacity: 1, y: 0, duration: 1.4, ease: 'power3.out' }, '-=1.1')
      .to('.hero__meta', { opacity: 1, duration: 1 }, '-=0.6')
  }, heroRef.value)
  return ctx
}

function initPenDraw() {
  const mm = gsap.matchMedia(heroRef.value)

  mm.add(
    {
      desktop: '(min-width: 1100px)',
      motionOK: '(prefers-reduced-motion: no-preference)',
    },
    (ctx) => {
      const { desktop, motionOK } = ctx.conditions
      if (!desktop) return

      const path = flourishRef.value
      const pen = penRef.value
      const paper = heroRef.value.querySelector('.hero__paper')
      const length = path.getTotalLength()
      const nib = { alignOrigin: [0.5, 0.923] }
      const dots = gsap.utils.toArray('.hero__dot', heroRef.value)
      const chips = gsap.utils.toArray('.hero__chip', heroRef.value)

      // Progress along the path at which the line reaches each dot.
      const dotProgress = dots.map((dot) => {
        const cx = +dot.getAttribute('cx')
        const cy = +dot.getAttribute('cy')
        let best = 0
        let bestDist = Infinity
        for (let i = 0; i <= 400; i++) {
          const p = path.getPointAtLength((length * i) / 400)
          const d = (p.x - cx) ** 2 + (p.y - cy) ** 2
          if (d < bestDist) {
            bestDist = d
            best = i / 400
          }
        }
        return best
      })

      path.style.strokeDasharray = length

      if (!motionOK) {
        // Reduced motion: show the finished drawing, pen resting at its end.
        path.style.strokeDashoffset = 0
        gsap.set(chips, { autoAlpha: 1 })
        gsap.set(pen, {
          motionPath: { path, align: path, ...nib, start: 0.999, end: 1 },
          rotation: -32,
          transformOrigin: '50% 92.3%',
        })
        return
      }

      path.style.strokeDashoffset = length
      gsap.set(dots, { attr: { r: 0 } })
      gsap.set(chips, { autoAlpha: 0, scale: 0.9, y: 10, transformOrigin: '50% 50%' })

      // Pen lies flat on the flat-facing sheet at the start of the curve.
      gsap.set(pen, {
        motionPath: { path, align: path, ...nib, start: 0, end: 0.001 },
        rotation: -62,
        rotationX: 0,
        z: 0,
        transformOrigin: '50% 92.3%',
        filter: 'drop-shadow(2px 3px 2px rgba(17, 12, 38, 0.4))',
      })

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: heroRef.value,
          start: 'top top',
          end: '+=110%',
          scrub: 0.7,
          pin: true,
          anticipatePin: 1,
        },
      })

      const liftEnd = 0.16
      const drawTime = 1 - liftEnd

      // The desk tilts into perspective while the pen rises off the sheet.
      tl.to(
        paper,
        {
          rotationX: 34,
          scale: 1.05,
          y: 14,
          boxShadow: '0 70px 90px -34px rgba(10, 7, 24, 0.8), 0 0 0 1px rgba(238, 233, 220, 0.12)',
          duration: liftEnd,
          ease: 'power1.inOut',
        },
        0
      )
        .to(
          pen,
          {
            rotation: -34,
            rotationX: -30,
            z: 46,
            filter: 'drop-shadow(8px 18px 12px rgba(17, 12, 38, 0.5))',
            duration: liftEnd,
            ease: 'power1.out',
          },
          0
        )
        // Then it draws the route between the cards while you scroll.
        .to(path, { strokeDashoffset: 0, duration: drawTime }, liftEnd)
        .to(
          pen,
          { motionPath: { path, align: path, ...nib, start: 0, end: 1 }, duration: drawTime },
          liftEnd
        )

      // Each card appears as the pen approaches it, and the line
      // leaves a dot behind on arrival.
      dots.forEach((dot, i) => {
        const arrival = liftEnd + drawTime * dotProgress[i]
        tl.to(
          chips[i],
          { autoAlpha: 1, scale: 1, y: 0, duration: 0.06, ease: 'power2.out' },
          Math.max(liftEnd, arrival - 0.07)
        ).to(dot, { attr: { r: 6 }, duration: 0.03, ease: 'back.out(3)' }, arrival)
      })
    }
  )

  return mm
}

let gsapCtx, penMM

onMounted(() => {
  initThree()
  gsapCtx = initIntro()
  penMM = initPenDraw()
})

onBeforeUnmount(() => {
  cancelAnimationFrame(rafId)
  window.removeEventListener('resize', resizeHandler)
  window.removeEventListener('pointermove', pointerHandler)
  gsapCtx?.revert()
  penMM?.revert()
  points?.geometry.dispose()
  points?.material.dispose()
  renderer?.dispose()
})
</script>

<template>
  <section id="top" ref="heroRef" class="hero">
    <canvas ref="canvasRef" class="hero__canvas" aria-hidden="true"></canvas>
    <div class="hero__glow" aria-hidden="true"></div>

    <div class="hero__content container">
      <div class="hero__grid">
        <div class="hero__main">
          <p class="hero__eyebrow section-label section-label--light">Policy &amp; Research Consultancy</p>

          <h1 class="hero__title">
            <span class="reveal-line"><span>Clarity.</span></span>
            <span class="reveal-line"><span><em>Strategy.</em></span></span>
            <span class="reveal-line"><span>Results.</span></span>
          </h1>

          <p class="hero__lede">
            Strategic writing for admissions, research &amp; impact. We turn strong ideas
            into documents that win admissions, funding, and influence.
          </p>

          <div class="hero__actions">
            <button type="button" class="hero__btn hero__btn--solid" @click="openContact()">
              Start a project
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 13L13 3M13 3H5.5M13 3v7.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <a href="#services" class="hero__btn hero__btn--ghost">Explore services</a>
          </div>
        </div>

        <div class="hero__visual" aria-hidden="true">
          <div class="hero__paper">
            <svg class="hero__draw" viewBox="0 0 420 480" fill="none">
              <path
                ref="flourishRef"
                class="hero__flourish"
                d="M 60 50 C 130 16, 214 32, 240 80 C 262 122, 150 148, 118 194 C 92 236, 196 232, 252 232 C 312 232, 300 300, 232 330 C 160 362, 150 390, 180 420 C 204 444, 280 446, 322 452"
              />
              <circle class="hero__dot" cx="240" cy="80" r="6" />
              <circle class="hero__dot" cx="252" cy="232" r="6" />
              <circle class="hero__dot" cx="180" cy="420" r="6" />
            </svg>

            <div class="hero__chip hero__chip--1">
              <span class="hero__chip-label">Admissions</span>
              <span class="hero__chip-text">SOPs &amp; statements that win places</span>
            </div>
            <div class="hero__chip hero__chip--2">
              <span class="hero__chip-label">Funding</span>
              <span class="hero__chip-text">Proposals that get funded</span>
            </div>
            <div class="hero__chip hero__chip--3">
              <span class="hero__chip-label">Policy</span>
              <span class="hero__chip-text">Briefs that move decisions</span>
            </div>

            <svg ref="penRef" class="hero__pen" viewBox="0 0 80 156">
              <defs>
                <linearGradient id="pen-body" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stop-color="#43347c" />
                  <stop offset="0.5" stop-color="#2c2156" />
                  <stop offset="1" stop-color="#1c1540" />
                </linearGradient>
                <linearGradient id="pen-nib" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stop-color="#e3cfa0" />
                  <stop offset="0.5" stop-color="#c2a368" />
                  <stop offset="1" stop-color="#a3823f" />
                </linearGradient>
              </defs>
              <rect x="33" y="5" width="14" height="11" rx="4" fill="#c2a368" />
              <path d="M31 14 h18 c1.5 0 2.5 1 2.5 2.5 V98 H28.5 V16.5 C28.5 15 29.5 14 31 14 Z" fill="url(#pen-body)" />
              <path d="M33 20 V92" stroke="rgba(238,233,220,0.18)" stroke-width="2" stroke-linecap="round" />
              <rect x="28.5" y="98" width="23" height="6" fill="#c2a368" />
              <path d="M28.5 104 H51.5 L48 118 H32 Z" fill="#332a5c" />
              <path d="M32 118 H48 C48 130 42 138 40 144 C38 138 32 130 32 118 Z" fill="url(#pen-nib)" />
              <circle cx="40" cy="126" r="1.6" fill="#231a44" />
              <path d="M40 127.5 V142" stroke="#231a44" stroke-width="1" />
            </svg>

            <span class="hero__paper-mark">Scriptae</span>
          </div>
        </div>
      </div>

      <div class="hero__meta">
        <span class="hero__scroll" aria-hidden="true">Scroll<i></i></span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100svh;
  display: flex;
  align-items: center;
  background:
    radial-gradient(1100px 600px at 75% 20%, rgba(96, 76, 168, 0.35), transparent 65%),
    radial-gradient(900px 700px at 15% 90%, rgba(194, 163, 104, 0.12), transparent 60%),
    linear-gradient(165deg, #221a42 0%, var(--indigo-deep) 55%, #120d28 100%);
  color: var(--paper);
  overflow: hidden;
}

.hero__canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.hero__glow {
  position: absolute;
  inset: auto -10% -45% -10%;
  height: 70%;
  background: radial-gradient(closest-side, rgba(141, 124, 196, 0.18), transparent);
  pointer-events: none;
}

.hero__content {
  position: relative;
  z-index: 2;
  padding-block: clamp(7rem, 16vh, 10rem) clamp(3rem, 8vh, 5rem);
}

.hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  align-items: center;
  gap: clamp(2rem, 5vw, 5rem);
}

/* --- Right-side visual --- */
.hero__visual {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 34rem;
  perspective: 1200px;
}

.hero__paper {
  position: relative;
  width: min(27rem, 100%);
  aspect-ratio: 420 / 480;
  border-radius: 0.9rem;
  background:
    linear-gradient(165deg, #faf8f2 0%, #efeadd 60%, #e7e0cf 100%);
  box-shadow:
    0 40px 80px -30px rgba(10, 7, 24, 0.65),
    0 0 0 1px rgba(238, 233, 220, 0.12);
  rotate: -2deg;
  opacity: 0;
  transform: translateY(24px);
  transform-style: preserve-3d;
  will-change: transform;
}

.hero__paper::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: repeating-linear-gradient(
    to bottom,
    transparent 0,
    transparent 34px,
    rgba(44, 33, 86, 0.05) 34px,
    rgba(44, 33, 86, 0.05) 35px
  );
}

.hero__draw {
  position: absolute;
  inset: 6%;
  width: 88%;
  height: 88%;
  overflow: visible;
}

.hero__flourish {
  stroke: #2c2156;
  stroke-width: 3.2;
  stroke-linecap: round;
  opacity: 0.92;
}

.hero__pen {
  position: absolute;
  top: 0;
  left: 0;
  width: 5.4rem;
  height: auto;
  will-change: transform;
}

.hero__paper-mark {
  position: absolute;
  right: 1.2rem;
  bottom: 0.85rem;
  font-family: var(--serif);
  font-style: italic;
  font-size: 0.95rem;
  color: rgba(44, 33, 86, 0.35);
}

.hero__dot {
  fill: var(--gold);
  stroke: #2c2156;
  stroke-width: 1.5;
}

.hero__chip {
  position: absolute;
  display: flex;
  flex-direction: column;
  gap: 0.12rem;
  padding: 0.55rem 0.8rem;
  border-radius: 0.65rem;
  border: 1px solid rgba(44, 33, 86, 0.12);
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 12px 26px -14px rgba(28, 21, 48, 0.4);
  opacity: 0;
}

.hero__chip-label {
  font-size: 0.54rem;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: #a3823f;
}

.hero__chip-text {
  font-family: var(--serif);
  font-size: 0.8rem;
  font-style: italic;
  color: var(--indigo);
  white-space: nowrap;
}

/* Cards straddle the paper's borders; each route stop leaves a dot beside one. */
.hero__chip--1 {
  left: -6%;
  top: 13%;
}

.hero__chip--2 {
  right: -7%;
  top: 44%;
}

.hero__chip--3 {
  left: -5%;
  top: 77%;
}

@media (max-width: 1099px) {
  .hero__grid {
    grid-template-columns: 1fr;
  }

  .hero__visual {
    display: none;
  }
}

.hero__eyebrow {
  opacity: 0;
  transform: translateY(14px);
  margin-bottom: clamp(1.4rem, 3vh, 2.2rem);
}

.hero__title {
  font-family: var(--serif);
  font-weight: 400;
  font-size: clamp(3.4rem, 11.5vw, 8.5rem);
  line-height: 1.02;
  letter-spacing: -0.015em;
  margin-bottom: clamp(1.6rem, 3.5vh, 2.4rem);
}

.hero__title .reveal-line > span {
  transform: translateY(135%);
}

.hero__title em {
  font-style: italic;
  font-weight: 300;
  background: linear-gradient(100deg, var(--gold-soft), var(--gold) 55%, #a586d8);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
}

.hero__lede {
  max-width: 34rem;
  font-size: clamp(1rem, 1.6vw, 1.18rem);
  font-weight: 300;
  color: rgba(238, 233, 220, 0.78);
  opacity: 0;
  transform: translateY(16px);
  margin-bottom: clamp(2rem, 4.5vh, 3rem);
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  opacity: 0;
  transform: translateY(16px);
}

.hero__btn {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  padding: 0.95rem 1.9rem;
  border-radius: 99px;
  cursor: pointer;
  transition: transform 0.35s var(--ease-out), background 0.3s, color 0.3s, border-color 0.3s;
}

.hero__btn--solid {
  background: var(--paper);
  color: var(--indigo-deep);
  border: 0;
}

.hero__btn--solid:hover {
  background: var(--gold-soft);
  transform: translateY(-3px);
}

.hero__btn--ghost {
  border: 1px solid rgba(238, 233, 220, 0.35);
  color: var(--paper);
}

.hero__btn--ghost:hover {
  border-color: var(--gold);
  color: var(--gold-soft);
  transform: translateY(-3px);
}

.hero__meta {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 1rem;
  margin-top: clamp(3.5rem, 9vh, 6rem);
  font-size: 0.78rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted-light);
  opacity: 0;
}

.hero__scroll {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
}

.hero__scroll i {
  display: block;
  width: 1px;
  height: 2.6rem;
  background: linear-gradient(to bottom, var(--gold), transparent);
  animation: scroll-pulse 2.2s var(--ease-out) infinite;
  transform-origin: top;
}

@keyframes scroll-pulse {
  0% { transform: scaleY(0); opacity: 0; }
  35% { transform: scaleY(1); opacity: 1; }
  100% { transform: scaleY(1) translateY(10px); opacity: 0; }
}

@media (max-width: 640px) {
  .hero__title {
    font-size: clamp(3.2rem, 17vw, 4.5rem);
  }

  .hero__meta {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.4rem;
  }
}
</style>
