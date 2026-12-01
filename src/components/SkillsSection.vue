<template>
  <section id="skills" class="section skills-section">
    <div class="page-shell skills-grid">
      <div>
        <p class="eyebrow">Tools of my trade</p>
        <h2 class="section-title">A toolkit that<br />keeps growing.</h2>
        <p class="skills-intro">
          From crafting interfaces to building APIs, these are some of the
          technologies I work with.
        </p>
      </div>
      <div class="skill-area">
        <div class="skill-list">
          <span
            v-for="(skill, index) in skills"
            :key="skill"
            class="skill-chip"
          >
            <span class="skill-index">0{{ index + 1 }}</span
            >{{ skill }}
          </span>
        </div>
        <div class="language-box">
          <p class="language-heading">Languages</p>
          <div
            v-for="language in languages"
            :key="language.name"
            class="language-row"
          >
            <span>{{ language.name }}</span
            ><span>{{ language.level }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { languages, skills } from "@/data/portfolio";
</script>

<style scoped>
.skills-section {
  background: #fff;
}

.skills-grid {
  display: grid;
  grid-template-columns: 0.85fr 1fr;
  gap: 90px;
}

.skills-intro {
  max-width: 310px;
  margin-top: 20px;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.8;
}

.skill-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding: 4px 0 34px;
}

.skill-chip {
  display: inline-flex;
  min-height: 42px;
  align-items: center;
  gap: 10px;
  padding: 0 13px;
  border: 1px solid #e6ebe3;
  border-radius: 4px;
  color: #34443a;
  font-size: 12px;
  transition: border-color 150ms ease, background 150ms ease;
}

.skill-chip:hover {
  border-color: #b7c8a9;
  background: #f5f8f0;
}

.skill-index {
  color: #92a18d;
  font: 9px var(--mono);
}

.language-box {
  padding-top: 22px;
  border-top: 1px solid var(--line);
}

.language-heading {
  margin: 0 0 15px;
  color: var(--green);
  font: 10px var(--mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.language-row {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding: 9px 0;
  color: #36463b;
  font-size: 12px;
}

.language-row span:last-child {
  color: #889188;
}

@media (max-width: 700px) {
  .skills-grid {
    grid-template-columns: 1fr;
    gap: 30px;
  }
}
</style>
