<template>
  <footer class="site-footer">
    <div class="page-shell footer-inner">
      <RouterLink class="wordmark" to="/">
        <span class="wordmark-mark">i.</span>
        <span>inas tsabitah<span class="wordmark-dot">.</span></span>
      </RouterLink>
      <span>Designed & built with care · © {{ year }} Inas Tsabitah Dien</span>
      <a href="mailto:inas.tsabitah22@gmail.com">Say hello ↗</a>
    </div>
  </footer>
</template>

<script setup lang="ts">
const year = new Date().getFullYear();
</script>

<style scoped>
.site-footer {
  padding: 26px 0;
  border-top: 1px solid var(--line);
}

.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  color: var(--muted);
  font-size: 11px;
}

.wordmark {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  color: var(--ink);
  font: 700 12px var(--display);
}

.wordmark-mark {
  display: grid;
  width: 25px;
  height: 25px;
  place-items: center;
  border-radius: 7px;
  background: var(--green);
  color: white;
  font-size: 14px;
}

.wordmark-dot {
  color: #709254;
}

.footer-inner > a:last-child {
  color: var(--green);
  font-weight: 600;
}

@media (max-width: 700px) {
  .footer-inner {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
