<template>
  <section id="projects" class="section projects-section">
    <div class="page-shell">
      <div class="section-heading">
        <div>
          <p class="eyebrow">A few things I’ve made</p>
          <h2 class="section-title">Selected projects</h2>
        </div>
        <span class="project-total">07 PROJECTS · 2024—NOW</span>
      </div>
      <div class="project-grid">
        <article
          v-for="project in projects"
          :key="project.slug"
          class="project-card"
        >
          <RouterLink
            class="project-visual"
            :class="project.visual"
            :to="`/projects/${project.slug}`"
            :aria-label="`View ${project.title} project details`"
          >
            <span class="visual-number">{{ project.number }} / 07</span>
            <div class="visual-window">
              <div class="window-bar">
                <i></i><i></i><i></i><span>{{ project.title }}</span>
              </div>
              <div class="window-content">
                <span class="window-kicker">{{ project.category }}</span>
                <strong>{{ project.title }}</strong>
                <div class="window-lines"><i></i><i></i><i></i></div>
              </div>
            </div>
            <span class="visual-arrow">↗</span>
          </RouterLink>
          <div class="project-card-copy">
            <div>
              <span class="project-category">{{ project.category }}</span>
              <h3>
                <RouterLink :to="`/projects/${project.slug}`">{{
                  project.title
                }}</RouterLink>
              </h3>
            </div>
            <RouterLink
              class="project-open"
              :to="`/projects/${project.slug}`"
              :aria-label="`Open ${project.title} details`"
              >↗</RouterLink
            >
          </div>
          <p class="project-description">{{ project.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { projects } from "@/data/portfolio";
</script>

<style scoped>
.projects-section {
  background: #f7f8f4;
}

.project-total {
  padding-bottom: 7px;
  color: #869187;
  font: 9px var(--mono);
  letter-spacing: 0.09em;
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 42px 24px;
}

.project-card {
  min-width: 0;
}

.project-visual {
  position: relative;
  display: grid;
  min-height: 250px;
  overflow: hidden;
  place-items: center;
  border-radius: 5px;
  isolation: isolate;
}

.project-visual::before,
.project-visual::after {
  position: absolute;
  z-index: -1;
  width: 280px;
  height: 280px;
  border: 1px solid rgba(32, 54, 39, 0.12);
  border-radius: 50%;
  content: "";
}

.project-visual::after {
  width: 210px;
  height: 210px;
}

.visual-green {
  background: #dce8d1;
}
.visual-red {
  background: #ffd1d1;
}
.visual-peach {
  background: #f0dfd1;
}
.visual-lilac {
  background: #e3deea;
}
.visual-blue {
  background: #d9e5e4;
}
.visual-ink {
  background: #dee3dc;
}
.visual-yellow {
  background: #eee9ce;
}

.visual-number {
  position: absolute;
  top: 17px;
  left: 18px;
  color: rgba(36, 57, 41, 0.68);
  font: 9px var(--mono);
}

.visual-window {
  width: min(74%, 310px);
  min-height: 150px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.86);
  border-radius: 5px;
  background: #fbfcf8;
  box-shadow: 0 18px 34px rgba(37, 54, 38, 0.14);
  transform: rotate(-2deg);
  transition: transform 200ms ease;
}

.project-visual:hover .visual-window {
  transform: rotate(0) translateY(-4px);
}

.window-bar {
  display: flex;
  height: 28px;
  align-items: center;
  gap: 4px;
  padding: 0 10px;
  border-bottom: 1px solid #edf0e9;
}

.window-bar i {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #cbd6c3;
}

.window-bar span {
  overflow: hidden;
  margin-left: 6px;
  color: #9aa397;
  font: 7px var(--mono);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.window-content {
  display: flex;
  flex-direction: column;
  padding: 20px 20px 16px;
}

.window-kicker {
  color: #84937e;
  font: 7px var(--mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.window-content strong {
  margin-top: 9px;
  color: #263b2b;
  font: 600 18px var(--display);
  letter-spacing: -0.05em;
}

.window-lines {
  display: flex;
  gap: 5px;
  margin-top: 15px;
}

.window-lines i {
  width: 25%;
  height: 4px;
  border-radius: 5px;
  background: #d8e2d2;
}

.window-lines i:first-child {
  width: 42%;
  background: #779568;
}

.visual-arrow {
  position: absolute;
  right: 16px;
  bottom: 14px;
  display: grid;
  width: 31px;
  height: 31px;
  place-items: center;
  border: 1px solid rgba(40, 60, 43, 0.16);
  border-radius: 50%;
  color: #344a37;
}

.project-card-copy {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 17px;
}

.project-category {
  color: #849087;
  font: 9px var(--mono);
  letter-spacing: 0.07em;
  text-transform: uppercase;
}

.project-card h3 {
  margin: 5px 0 0;
  font: 600 19px var(--display);
  letter-spacing: -0.045em;
}

.project-card h3 a:hover {
  color: var(--green);
}

.project-open {
  display: grid;
  width: 31px;
  height: 31px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid #e0e6dd;
  border-radius: 50%;
  color: var(--green);
}

.project-description {
  margin: 8px 0 0;
  color: #768078;
  font-size: 11px;
  line-height: 1.6;
}

@media (max-width: 700px) {
  .project-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .project-visual {
    min-height: 230px;
  }
}
</style>
