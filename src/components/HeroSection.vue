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
          <a
            class="button button-quiet"
            href="mailto:inas.tsabitah22@gmail.com"
          >
            Get in touch <span>↗</span>
          </a>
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
