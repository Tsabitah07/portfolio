<template>
  <section id="experience" class="section experience-section">
    <div class="page-shell">
      <div class="section-heading">
        <div>
          <p class="eyebrow">Where I’ve been</p>
          <h2 class="section-title">Experience & leadership</h2>
        </div>
        <p class="heading-note">
          Learning by building —<br />and by bringing people together.
        </p>
      </div>
      <div class="experience-list">
        <article
          v-for="(item, index) in experiences"
          :key="`${item.role}-${index}`"
          class="experience-row"
        >
          <div class="experience-count">0{{ index + 1 }}</div>
          <div class="experience-main">
            <span class="experience-type">{{ item.type }}</span>
            <h3>{{ item.role }}</h3>
            <p>{{ item.organization }}</p>
          </div>
          <time>{{ item.period }}</time>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { experiences } from "@/data/portfolio";
</script>

<style scoped>
.experience-section {
  background: #f0f3ed;
}

.heading-note {
  margin: 0 0 4px;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.7;
}

.experience-list {
  border-top: 1px solid #dce3d8;
}

.experience-row {
  display: grid;
  align-items: start;
  grid-template-columns: 52px 1fr auto;
  gap: 25px;
  padding: 27px 0;
  border-bottom: 1px solid #dce3d8;
}

.experience-count {
  padding-top: 5px;
  color: #8d9a8b;
  font: 10px var(--mono);
}

.experience-type {
  color: #82927d;
  font: 9px var(--mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.experience-main h3 {
  margin: 7px 0 5px;
  font: 600 18px var(--display);
  letter-spacing: -0.035em;
}

.experience-main p {
  max-width: 620px;
  margin: 0;
  color: #737e74;
  font-size: 12px;
  line-height: 1.6;
}

.experience-row time {
  padding-top: 6px;
  color: #6f7a70;
  font: 10px var(--mono);
  text-align: right;
}

@media (max-width: 700px) {
  .experience-row {
    grid-template-columns: 32px 1fr;
    gap: 12px;
    padding: 22px 0;
  }

  .experience-row time {
    grid-column: 2;
    padding-top: 0;
    text-align: left;
  }
}
</style>
