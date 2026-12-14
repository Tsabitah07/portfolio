<template>
  <main>
    <SiteHeader />
    <section v-if="project" class="detail page-shell">
      <RouterLink class="back-link" to="/#projects"
        >← Back to projects</RouterLink
      >
      <div class="detail-layout">
        <div class="detail-copy">
          <p class="eyebrow">{{ project.category }}</p>
          <p class="detail-number">PROJECT {{ project.number }} / 06</p>
          <h1>{{ project.title }}</h1>
          <div class="detail-actions">
            <a
              v-if="project.href"
              class="button button-primary"
              :href="project.href"
              target="_blank"
              rel="noreferrer"
            >
              View project <span aria-hidden="true">↗</span>
            </a>
            <span v-else class="private-note">{{ project.label }}</span>
            <RouterLink class="button button-quiet" to="/#projects"
              >All projects</RouterLink
            >
          </div>
        </div>
        <div
          class="detail-gallery"
          :class="project.visual"
          role="region"
          :aria-label="`${project.title} image gallery`"
        >
          <img
            v-if="currentImage"
            class="gallery-image"
            :src="currentImage"
            :alt="`${project.title} image ${activeImageIndex + 1}`"
          />
          <div v-else class="gallery-placeholder">
            <span>Project image gallery</span>
            <p>Add images to this project's <code>images</code> list.</p>
          </div>
          <span v-if="project.images?.length" class="gallery-count">
            {{ activeImageIndex + 1 }} / {{ project.images.length }}
          </span>
          <template v-if="project.images && project.images.length > 1">
            <button
              class="gallery-control gallery-previous"
              type="button"
              aria-label="Previous image"
              @click="showPreviousImage"
            >
              ‹
            </button>
            <button
              class="gallery-control gallery-next"
              type="button"
              aria-label="Next image"
              @click="showNextImage"
            >
              ›
            </button>
            <div class="gallery-dots" aria-label="Choose an image">
              <button
                v-for="(_, index) in project.images"
                :key="index"
                type="button"
                :class="{ active: index === activeImageIndex }"
                :aria-label="`Show image ${index + 1}`"
                :aria-current="index === activeImageIndex ? 'true' : undefined"
                @click="activeImageIndex = index"
              ></button>
            </div>
          </template>
        </div>
      </div>
      <div class="detail-info">
        <div>
          <span class="info-label">About the project</span>
          <p>{{ project.detail }}</p>
        </div>
        <div>
          <span class="info-label">Tools & technologies</span>
          <div class="technology-list">
            <span v-for="technology in project.technologies" :key="technology">
              {{ technology }}
            </span>
          </div>
        </div>
        <div>
          <span class="info-label">Project link</span>
          <a
            v-if="project.href"
            :href="project.href"
            target="_blank"
            rel="noreferrer"
          >
            {{ project.label }} ↗
          </a>
          <span v-else class="private-note">{{ project.label }}</span>
        </div>
      </div>
      <div class="detail-next">
        <span>Want to see more?</span>
        <RouterLink to="/#projects"
          >Explore all projects <span aria-hidden="true">↗</span></RouterLink
        >
      </div>
    </section>
    <section v-else class="not-found page-shell">
      <p class="eyebrow">Project not found</p>
      <h1>This project isn’t here.</h1>
      <p class="muted">It may have moved, or the link may be incorrect.</p>
      <RouterLink class="button button-primary" to="/#projects"
        >Back to portfolio <span>↗</span></RouterLink
      >
    </section>
    <SiteFooter />
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import SiteFooter from "@/components/SiteFooter.vue";
import SiteHeader from "@/components/SiteHeader.vue";
import { projects } from "@/data/portfolio";

const route = useRoute();
const project = computed(() =>
  projects.find((item) => item.slug === String(route.params.slug))
);
const activeImageIndex = ref(0);
const currentImage = computed(
  () => project.value?.images?.[activeImageIndex.value] ?? ""
);

const showPreviousImage = () => {
  const imageCount = project.value?.images?.length ?? 0;
  if (imageCount > 1) {
    activeImageIndex.value =
      (activeImageIndex.value - 1 + imageCount) % imageCount;
  }
};

const showNextImage = () => {
  const imageCount = project.value?.images?.length ?? 0;
  if (imageCount > 1) {
    activeImageIndex.value = (activeImageIndex.value + 1) % imageCount;
  }
};

let carouselTimer: number | undefined;

const updateTitle = () => {
  document.title = project.value
    ? `${project.value.title} — Inas Tsabitah Dien`
    : "Project not found — Inas Tsabitah Dien";
};

onMounted(() => {
  updateTitle();
  carouselTimer = window.setInterval(showNextImage, 3000);
});
onUnmounted(() => {
  if (carouselTimer !== undefined) {
    window.clearInterval(carouselTimer);
  }
});
watch(project, updateTitle);
watch(project, () => {
  activeImageIndex.value = 0;
});
</script>

<style scoped>
.detail {
  min-height: calc(100vh - 135px);
  padding-top: 40px;
  padding-bottom: 80px;
}

.back-link {
  display: inline-block;
  margin-bottom: 43px;
  color: #78827a;
  font-size: 11px;
}

.back-link:hover {
  color: var(--green);
}

.detail-layout {
  display: grid;
  align-items: center;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 65px;
}

.detail-copy {
  position: relative;
}

.detail-number {
  margin: 22px 0 0;
  color: #8a948b;
  font: 9px var(--mono);
  letter-spacing: 0.1em;
}

h1 {
  margin: 13px 0 19px;
  font: 600 clamp(42px, 5vw, 62px) / 1.08 var(--display);
  letter-spacing: -0.07em;
}

.detail-description {
  max-width: 430px;
  margin: 0;
  color: #6f7a71;
  font-size: 14px;
  line-height: 1.8;
}

.detail-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-top: 28px;
}

.button {
  display: inline-flex;
  min-height: 45px;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 0 15px;
  border-radius: 5px;
  font-size: 11px;
  font-weight: 600;
}

.button-primary {
  background: var(--green);
  color: white;
}

.button-quiet {
  border: 1px solid var(--line);
}

.private-note {
  color: #718071;
  font-size: 11px;
}

.detail-gallery {
  position: relative;
  display: grid;
  min-height: 365px;
  overflow: hidden;
  place-items: center;
  border-radius: 6px;
  isolation: isolate;
}

.gallery-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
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

.gallery-placeholder {
  padding: 24px;
  color: #526250;
  text-align: center;
}

.gallery-placeholder > span {
  font: 10px var(--mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.gallery-placeholder p {
  margin: 10px 0 0;
  color: #758273;
  font-size: 11px;
}

.gallery-placeholder code {
  font: 10px var(--mono);
}

.gallery-count {
  position: absolute;
  top: 16px;
  left: 16px;
  padding: 7px 9px;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.85);
  color: #526250;
  font: 8px var(--mono);
  letter-spacing: 0.08em;
}

.gallery-control {
  position: absolute;
  z-index: 1;
  top: 50%;
  display: grid;
  width: 36px;
  height: 36px;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  color: #263b2b;
  cursor: pointer;
  font-size: 22px;
  line-height: 1;
  transform: translateY(-50%);
}

.gallery-previous {
  left: 14px;
}

.gallery-next {
  right: 14px;
}

.gallery-control:hover {
  background: white;
}

.gallery-dots {
  position: absolute;
  bottom: 14px;
  left: 50%;
  display: flex;
  gap: 7px;
  padding: 8px 10px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.85);
  transform: translateX(-50%);
}

.gallery-dots button {
  width: 7px;
  height: 7px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: #aab5a5;
  cursor: pointer;
}

.gallery-dots button.active {
  background: var(--green);
}

.detail-info {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr 0.7fr;
  gap: 40px;
  margin-top: 62px;
  padding: 25px 0;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.info-label {
  color: #829087;
  font: 9px var(--mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.detail-info p,
.detail-info > div > a,
.detail-info > div > .private-note {
  display: block;
  margin: 12px 0 0;
  color: #34443a;
  font-size: 11px;
  line-height: 1.7;
}

.detail-info > div > a:hover {
  color: var(--green);
}

.technology-list {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 11px;
}

.technology-list span {
  padding: 7px 9px;
  border: 1px solid #e3e8e0;
  border-radius: 3px;
  color: #46564a;
  font-size: 10px;
}

.detail-next {
  display: flex;
  justify-content: space-between;
  margin-top: 27px;
  color: #818a82;
  font-size: 11px;
}

.detail-next a {
  color: var(--green);
  font-weight: 600;
}

.not-found {
  min-height: calc(100vh - 135px);
  padding-top: 150px;
}

.not-found h1 {
  margin: 18px 0 10px;
}

.not-found > .button {
  margin-top: 20px;
}

@media (max-width: 750px) {
  .detail-layout {
    grid-template-columns: 1fr;
    gap: 35px;
  }

  .detail-gallery {
    min-height: 300px;
  }

  .detail-info {
    grid-template-columns: 1fr 1fr;
    gap: 25px;
    margin-top: 40px;
  }

  .detail-info > div:first-child {
    grid-column: 1 / -1;
  }
}

@media (max-width: 500px) {
  .detail {
    padding-top: 27px;
  }

  .back-link {
    margin-bottom: 32px;
  }

  .detail-info {
    grid-template-columns: 1fr;
  }

  .detail-info > div:first-child {
    grid-column: auto;
  }

  .detail-next {
    gap: 16px;
  }
}
</style>
