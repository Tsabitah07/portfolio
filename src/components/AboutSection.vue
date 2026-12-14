<template>
  <section id="about" class="section about-section">
    <div class="page-shell about-grid">
      <div class="about-content">
        <p class="eyebrow">A bit about me</p>
        <h2 class="section-title">
          Curiosity is where<br />my best work starts.
        </h2>
        <div class="about-copy">
          <p>
            I’m an Informatics student with a passion for building web
            experiences from the ground up. I’ve worked across frontend and
            backend development, and I love learning by making.
          </p>
          <p>
            Outside of coding, I take on leadership roles in student
            organizations — experiences that have taught me how to collaborate,
            stay organized, and bring people together around an idea.
          </p>
          <a class="text-link" href="mailto:inas.tsabitah22@gmail.com">
            Get to know me <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div class="about-portrait">
        <img
          class="portrait-image"
          :src="portraitImage"
          alt="Inas Tsabitah Dien"
        />
        <span class="portrait-caption">Inas Tsabitah Dien · 2026</span>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import portraitImage from "@/assets/image/me/image.jpg";
</script>

<style scoped>
.about-section {
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  background: #fff;
}

.about-grid {
  display: grid;
  align-items: center;
  grid-template-columns: minmax(0, 1fr) minmax(260px, 0.65fr);
  gap: clamp(40px, 8vw, 100px);
}

.about-content {
  max-width: 610px;
}

.about-copy {
  max-width: 470px;
  margin-top: 27px;
}

.about-copy p {
  margin: 0 0 18px;
  color: #707b72;
  font-size: 14px;
  line-height: 1.9;
}

.about-copy .text-link {
  margin-top: 10px;
  color: var(--green);
}

.about-portrait {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border: 1px solid #e6ebe3;
  border-radius: 6px;
  background: #f3f5ef;
}

.portrait-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
}

.portrait-caption {
  position: absolute;
  z-index: 1;
  right: 0;
  bottom: 0;
  left: 0;
  padding: 34px 18px 18px;
  background: linear-gradient(transparent, rgba(20, 35, 25, 0.62));
  color: #fff;
  font: 9px var(--mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

@media (max-width: 700px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .about-copy {
    margin-top: 20px;
  }
}
</style>
