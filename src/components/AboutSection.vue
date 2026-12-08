<template>
  <section id="about" class="section about-section">
    <div class="page-shell about-grid">
      <div>
        <p class="eyebrow">A bit about me</p>
        <h2 class="section-title">
          Curiosity is where<br />my best work starts.
        </h2>
      </div>
      <div class="about-copy">
        <p>
          I’m an Informatics student with a passion for building web experiences
          from the ground up. I’ve worked across frontend and backend
          development, and I love learning by making.
        </p>
        <p>
          Outside of coding, I take on leadership roles in student organizations
          — experiences that have taught me how to collaborate, stay organized,
          and bring people together around an idea.
        </p>
        <a class="text-link" href="https://docs.google.com/document/d/1tu-GTQ7HWTNrFbdZFv1NvMrIijT-zyviQmeiR4Pmwl8/edit?usp=drivesdk">
          Get to know me <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-section {
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  background: #fff;
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr 0.78fr;
  gap: 100px;
}

.about-copy {
  padding-top: 25px;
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

@media (max-width: 700px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .about-copy {
    padding-top: 0;
  }
}
</style>
