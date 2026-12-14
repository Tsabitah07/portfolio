<template>
  <section class="hero">
    <div class="page-shell hero-inner">
      <div class="hero-copy">
        <p class="eyebrow">Informatics student · Fullstack developer</p>
        <h1>Building thoughtful<br />digital <span>experiences.</span></h1>
        <p class="hero-description">
          Hi, I’m <strong>Inas Tsabitah Dien</strong> — an informatics student
          who enjoys turning ideas into useful, human-friendly digital products.
        </p>
        <div class="hero-actions">
          <a class="button button-primary" href="#projects"
            >Explore my work <span>↘</span></a
          >
          <div class="contact-popover-anchor">
            <button
              ref="contactTrigger"
              class="button button-quiet"
              type="button"
              aria-haspopup="dialog"
              :aria-expanded="isContactOpen"
              @click="isContactOpen = !isContactOpen"
            >
              Get in touch <span aria-hidden="true">↗</span>
            </button>
            <Teleport to="body">
              <div
                v-if="isContactOpen"
                class="contact-modal-overlay"
                @click.self="closeContactPopover"
              >
                <div
                  ref="contactPopover"
                  class="contact-popover"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Get in touch"
                >
                  <div class="popover-heading">
                    <h2>Get in touch</h2>
                    <button
                      class="popover-close"
                      type="button"
                      aria-label="Close contact options"
                      @click="closeContactPopover"
                    >
                      ×
                    </button>
                  </div>
                  <div class="popover-links">
                    <a href="mailto:inas.tsabitah22@gmail.com">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          d="M3 6.75A1.75 1.75 0 0 1 4.75 5h14.5A1.75 1.75 0 0 1 21 6.75v10.5A1.75 1.75 0 0 1 19.25 19H4.75A1.75 1.75 0 0 1 3 17.25V6.75Zm1.8-.25 7.2 5.4 7.2-5.4H4.8Zm14.7 1.5-7.05 5.29a.75.75 0 0 1-.9 0L4.5 8v9.25c0 .14.11.25.25.25h14.5c.14 0 .25-.11.25-.25V8Z"
                        />
                      </svg>
                      <span>Email</span><span class="popover-arrow">↗</span>
                    </a>
                    <a href="tel:+6281293299060">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.36 11.36 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.57 1 1 0 0 1-.25 1.02l-2.2 2.2Z"
                        />
                      </svg>
                      <span>Phone</span><span class="popover-arrow">↗</span>
                    </a>
                    <a
                      href="https://www.linkedin.com/search/results/all/?keywords=Inas%20Tsabitah%20Dien"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.34 18H5.67V9.4h2.67V18ZM7 8.22a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1ZM18 18h-2.67v-4.18c0-1-.02-2.29-1.4-2.29-1.4 0-1.62 1.1-1.62 2.22V18H9.64V9.4h2.56v1.18h.04a2.8 2.8 0 0 1 2.52-1.39c2.7 0 3.2 1.78 3.2 4.1V18Z"
                        />
                      </svg>
                      <span>LinkedIn</span><span class="popover-arrow">↗</span>
                    </a>
                    <a
                      href="https://www.instagram.com/_inas.017_/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z"
                        />
                      </svg>
                      <span>Instagram</span><span class="popover-arrow">↗</span>
                    </a>
                    <a
                      href="https://github.com/Tsabitah07/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.23-1.63-1.23-1.63-1.01-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 .1.79 2.3 3.4 1.62.1-.73.39-1.23.7-1.52-2.47-.28-5.07-1.23-5.07-5.48 0-1.21.43-2.2 1.15-2.98-.12-.28-.5-1.41.11-2.94 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.66.11 2.94.72.78 1.15 1.77 1.15 2.98 0 4.26-2.6 5.2-5.08 5.47.4.35.75 1.02.75 2.06v3.04c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"
                        />
                      </svg>
                      <span>GitHub</span><span class="popover-arrow">↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </Teleport>
          </div>
        </div>
        <div class="hero-meta">
          <span><i></i> Frontend & backend</span>
          <span class="meta-separator"></span>
          <span>Student leadership</span>
        </div>
      </div>
      <div
        class="hero-art"
        aria-label="Abstract green portfolio illustration"
        role="img"
      >
        <div class="art-orbit orbit-one"></div>
        <div class="art-orbit orbit-two"></div>
        <div class="art-sun"></div>
        <div class="art-plant plant-left"><i></i><i></i><i></i><i></i></div>
        <div class="art-plant plant-right"><i></i><i></i><i></i><i></i></div>
        <div class="art-card">
          <span class="card-label">A little about me</span>
          <div class="card-monogram">IT<span>.</span></div>
          <div class="card-rule"></div>
          <span class="card-caption"
            >Curious by nature.<br />Developer by choice.</span
          >
          <span class="card-coordinate">06°10' S — 106°38' E</span>
        </div>
        <div class="floating-note note-top"><span>✳</span> Keep creating</div>
        <div class="floating-note note-bottom">
          <span>10+</span> technologies I enjoy
        </div>
        <span class="art-index">FIG. 01 — THE MAKER</span>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

const isContactOpen = ref(false);
const contactTrigger = ref<HTMLButtonElement | null>(null);
const contactPopover = ref<HTMLDivElement | null>(null);

const closeContactPopover = () => {
  isContactOpen.value = false;
};

const handleOutsideClick = (event: PointerEvent) => {
  if (!(event.target instanceof Node)) return;
  if (
    !contactTrigger.value?.contains(event.target) &&
    !contactPopover.value?.contains(event.target)
  ) {
    closeContactPopover();
  }
};

const handleEscape = (event: KeyboardEvent) => {
  if (event.key === "Escape" && isContactOpen.value) {
    closeContactPopover();
    contactTrigger.value?.focus();
  }
};

onMounted(() => {
  document.addEventListener("pointerdown", handleOutsideClick);
  document.addEventListener("keydown", handleEscape);
});

onBeforeUnmount(() => {
  document.removeEventListener("pointerdown", handleOutsideClick);
  document.removeEventListener("keydown", handleEscape);
});
</script>

<style scoped>
.hero {
  overflow: hidden;
  padding: 66px 0 84px;
}

.hero-inner {
  display: grid;
  min-height: 500px;
  align-items: center;
  grid-template-columns: 1fr 0.92fr;
  gap: 54px;
}

.hero-copy {
  padding: 22px 0;
}

h1 {
  margin: 21px 0 20px;
  font: 600 clamp(45px, 6vw, 72px) / 1.04 var(--display);
  letter-spacing: -0.075em;
}

h1 span {
  color: var(--green);
}

.hero-description {
  max-width: 475px;
  margin: 0;
  color: #69736c;
  font-size: 15px;
  line-height: 1.8;
}

.hero-description strong {
  color: var(--ink);
  font-weight: 600;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 30px;
}

.button {
  display: inline-flex;
  min-height: 47px;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 0 17px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  transition: transform 160ms ease, background 160ms ease;
}

.button:hover {
  transform: translateY(-2px);
}

.button-primary {
  background: var(--green);
  color: white;
}

.button-primary:hover {
  background: #244b38;
}

.button-quiet {
  border: 1px solid var(--line);
  color: var(--ink);
}

.contact-modal-overlay {
  position: fixed;
  z-index: 20;
  inset: 0;
  display: grid;
  overflow-y: auto;
  place-items: center;
  padding: 24px;
  background: rgba(22, 35, 25, 0.42);
  backdrop-filter: blur(3px);
}

.contact-popover {
  width: min(100%, 360px);
  padding: 22px;
  border: 1px solid #e6ebe3;
  border-radius: 10px;
  background: #fff;
  box-shadow: 0 24px 70px rgba(18, 35, 22, 0.24);
}

.popover-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 9px;
}

.popover-heading h2 {
  margin: 0;
  color: var(--ink);
  font: 600 16px var(--display);
  letter-spacing: -0.04em;
}

.popover-close {
  display: grid;
  width: 27px;
  height: 27px;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background: #f3f5f0;
  color: #647363;
  cursor: pointer;
  font-size: 19px;
  line-height: 1;
}

.popover-links {
  display: grid;
}

.popover-links a {
  display: flex;
  min-height: 40px;
  align-items: center;
  gap: 11px;
  border-top: 1px solid #eef0eb;
  color: #435347;
  font-size: 12px;
  transition: color 150ms ease;
}

.popover-links a:hover {
  color: var(--green);
}

.popover-links svg {
  width: 17px;
  height: 17px;
  flex: 0 0 auto;
  fill: currentColor;
}

.popover-arrow {
  margin-left: auto;
  color: #8c988d;
  font-size: 11px;
}

.hero-meta {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 48px;
  color: #808981;
  font: 10px var(--mono);
}

.hero-meta > span:first-child {
  display: flex;
  align-items: center;
  gap: 8px;
}

.hero-meta i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #82a65f;
  box-shadow: 0 0 0 4px #e8efdf;
}

.meta-separator {
  width: 1px;
  height: 14px;
  background: #dce2d9;
}

.hero-art {
  position: relative;
  display: grid;
  min-height: 440px;
  overflow: hidden;
  place-items: center;
  border-radius: 8px;
  background: #e9eee2;
  isolation: isolate;
}

.hero-art::before,
.hero-art::after {
  position: absolute;
  z-index: -1;
  border: 1px solid rgba(68, 104, 76, 0.12);
  border-radius: 50%;
  content: "";
}

.hero-art::before {
  width: 390px;
  height: 390px;
}

.hero-art::after {
  width: 310px;
  height: 310px;
}

.art-orbit {
  position: absolute;
  z-index: -1;
  width: 500px;
  height: 200px;
  border: 1px solid rgba(68, 104, 76, 0.16);
  border-radius: 50%;
  transform: rotate(-37deg);
}

.orbit-two {
  transform: rotate(38deg);
}

.art-sun {
  position: absolute;
  top: 60px;
  right: 72px;
  width: 74px;
  height: 74px;
  border-radius: 50%;
  background: #d7ed9f;
}

.art-card {
  position: relative;
  display: flex;
  width: 218px;
  height: 275px;
  flex-direction: column;
  padding: 22px;
  border: 1px solid rgba(255, 255, 255, 0.7);
  border-radius: 5px;
  background: #fafbf7;
  box-shadow: 0 24px 60px rgba(37, 61, 43, 0.15);
  transform: rotate(-5deg);
}

.card-label,
.card-coordinate {
  color: #839080;
  font: 9px var(--mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.card-monogram {
  margin: auto 0 16px;
  color: #264b37;
  font: 800 78px/0.9 var(--display);
  letter-spacing: -0.1em;
}

.card-monogram span {
  color: #9fb879;
}

.card-rule {
  width: 100%;
  height: 1px;
  margin-bottom: 13px;
  background: #e4e9e1;
}

.card-caption {
  margin-bottom: 19px;
  color: #4c5d4d;
  font: 500 12px/1.5 var(--display);
}

.card-coordinate {
  font-size: 7px;
}

.floating-note {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 13px;
  border: 1px solid rgba(223, 229, 220, 0.9);
  border-radius: 5px;
  background: #fff;
  box-shadow: 0 10px 24px rgba(31, 51, 36, 0.08);
  color: #627064;
  font: 10px var(--mono);
}

.note-top {
  top: 96px;
  left: 30px;
}

.note-top span {
  color: #719356;
  font-size: 15px;
}

.note-bottom {
  right: 22px;
  bottom: 86px;
}

.note-bottom span {
  color: var(--green);
  font: 700 15px var(--display);
}

.art-plant {
  position: absolute;
  bottom: 0;
  display: flex;
  width: 90px;
  height: 100px;
  align-items: flex-end;
  justify-content: center;
  gap: 2px;
}

.art-plant i {
  width: 18px;
  height: 65px;
  border-radius: 100% 0 100% 0;
  background: #8eaa78;
  transform: rotate(-20deg);
}

.art-plant i:nth-child(2) {
  height: 88px;
  background: #67895e;
  transform: rotate(17deg);
}

.art-plant i:nth-child(3) {
  height: 72px;
  background: #a9bd8f;
  transform: rotate(-8deg);
}

.plant-left {
  left: -9px;
}

.plant-right {
  right: -15px;
  transform: scale(0.85);
}

.art-index {
  position: absolute;
  bottom: 20px;
  left: 22px;
  color: #80907d;
  font: 8px var(--mono);
  letter-spacing: 0.1em;
}

@media (max-width: 850px) {
  .hero-inner {
    grid-template-columns: 1fr 0.8fr;
    gap: 28px;
  }

  .hero-art {
    min-height: 390px;
  }

  .note-top {
    left: 10px;
  }
}

@media (max-width: 700px) {
  .hero {
    padding: 52px 0 70px;
  }

  .hero-inner {
    grid-template-columns: 1fr;
    gap: 38px;
  }

  .hero-copy {
    padding: 0;
  }

  .hero-meta {
    margin-top: 32px;
    font-size: 8px;
  }

  .hero-art {
    min-height: 360px;
  }

  .note-top {
    left: 22px;
  }
}
</style>
