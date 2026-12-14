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
          <component
            :is="project.href ? 'a' : RouterLink"
            class="project-visual"
            :class="project.visual"
            v-bind="
              project.href
                ? {
                    href: project.href,
                    target: '_blank',
                    rel: 'noreferrer',
                  }
                : { to: `/projects/${project.slug}` }
            "
            :aria-label="
              project.href
                ? `Visit ${project.title} project`
                : `View ${project.title} project details`
            "
          >
            <span class="visual-number">{{ project.number }} / 07</span>
            <img
              v-if="project.images?.[0]"
              class="project-image"
              :src="project.images?.[0]"
              :alt="`${project.title} preview`"
              loading="lazy"
            />
            <span v-else class="image-placeholder">Add project image</span>
            <span class="visual-arrow">↗</span>
          </component>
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
import { RouterLink } from "vue-router";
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
  display: flex;
  min-height: 250px;
  overflow: hidden;
  border-radius: 5px;
  isolation: isolate;
  align-items: center;
  justify-content: center;
}

.project-image {
  position: absolute;
  z-index: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 250ms ease;
}

.project-visual:hover .project-image {
  transform: scale(1.03);
}

.image-placeholder {
  position: relative;
  z-index: 0;
  color: #647363;
  font: 10px var(--mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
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
.visual-white {
  background: #f9f9f9;
}

.visual-number {
  position: absolute;
  z-index: 1;
  top: 17px;
  left: 18px;
  padding: 7px 8px;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.84);
  color: rgba(36, 57, 41, 0.8);
  font: 9px var(--mono);
}

.visual-arrow {
  position: absolute;
  z-index: 1;
  right: 16px;
  bottom: 14px;
  display: grid;
  width: 31px;
  height: 31px;
  place-items: center;
  border: 1px solid rgba(40, 60, 43, 0.16);
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.84);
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
