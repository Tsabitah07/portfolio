<template>
  <header class="site-header">
    <div class="page-shell header-inner">
      <RouterLink class="wordmark" to="/" aria-label="Inas Tsabitah Dien, home">
        <span class="wordmark-mark">i.</span>
        <span>inas tsabitah<span class="wordmark-dot">.</span></span>
      </RouterLink>
      <nav class="main-nav" aria-label="Main navigation">
        <a href="/#about">About</a>
        <a href="/#experience">Experience</a>
        <a href="/#projects">Projects</a>
      </nav>
      <a class="header-contact" href="mailto:inas.tsabitah22@gmail.com">
        Let’s talk <span aria-hidden="true">↗</span>
      </a>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: relative;
  z-index: 2;
  border-bottom: 1px solid rgba(228, 233, 225, 0.8);
}

.header-inner {
  display: flex;
  min-height: 78px;
  align-items: center;
  justify-content: space-between;
}

.wordmark {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font: 700 14px var(--display);
  letter-spacing: -0.035em;
}

.wordmark-mark {
  display: grid;
  width: 30px;
  height: 30px;
  place-items: center;
  border-radius: 9px;
  background: var(--green);
  color: #fff;
  font: 600 17px var(--display);
}

.wordmark-dot {
  color: #709254;
}

.main-nav {
  display: flex;
  gap: 34px;
  color: #606a63;
  font-size: 12px;
}

.main-nav a,
.header-contact {
  transition: color 160ms ease;
}

.main-nav a:hover,
.header-contact:hover {
  color: var(--green);
}

.header-contact {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 11px 15px;
  border: 1px solid #dfe5dc;
  border-radius: 7px;
  font-size: 12px;
  font-weight: 600;
}

@media (max-width: 600px) {
  .header-inner {
    min-height: 70px;
  }

  .main-nav {
    display: none;
  }
}
</style>
