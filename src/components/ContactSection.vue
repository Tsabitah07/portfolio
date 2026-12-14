<template>
  <section id="contact" class="contact-section">
    <div class="page-shell contact-inner">
      <div>
        <p class="eyebrow">Have a project in mind?</p>
        <h2>Let’s make something<br /><span>meaningful.</span></h2>
      </div>
      <div class="contact-details">
        <a class="contact-email" href="mailto:inas.tsabitah22@gmail.com">
          inas.tsabitah22@gmail.com <span>↗</span>
        </a>
        <div class="social-links">
          <a href="tel:+6281293299060">+6281293299060</a>
          <a
            href="https://www.linkedin.com/search/results/all/?keywords=Inas%20Tsabitah%20Dien"
            target="_blank"
            rel="noreferrer"
            >LinkedIn</a
          >
          <a
            href="https://www.instagram.com/_inas.017_/"
            target="_blank"
            rel="noreferrer"
            >Instagram</a
          >
          <a
            href="https://github.com/Tsabitah07/"
            target="_blank"
            rel="noreferrer"
            >GitHub</a
          >
        </div>
        <p class="social-note">Find me on LinkedIn as Inas Tsabitah Dien</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-section {
  padding: 92px 0;
  background: #1d382b;
  color: #f8faf5;
}

.contact-section .eyebrow {
  color: #c9dfa9;
}

.contact-section .eyebrow::before {
  background: #c9dfa9;
}

.contact-inner {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 40px;
}

h2 {
  margin: 20px 0 0;
  font: 600 clamp(38px, 5vw, 58px) / 1.1 var(--display);
  letter-spacing: -0.065em;
}

h2 span {
  color: #c9dfa9;
}

.contact-details {
  min-width: 270px;
}

.contact-email {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding-bottom: 13px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.25);
  font-size: 13px;
}

.contact-email span {
  color: #c9dfa9;
}

.social-links {
  display: flex;
  gap: 20px;
  margin-top: 19px;
}

.social-links a {
  color: #c7d0c7;
  font-size: 11px;
}

.social-links a:hover {
  color: white;
}

.social-note {
  margin: 13px 0 0;
  color: #a7b6aa;
  font-size: 10px;
}

@media (max-width: 700px) {
  .contact-inner {
    align-items: flex-start;
    flex-direction: column;
  }

  .contact-details {
    width: 100%;
  }
}
</style>
