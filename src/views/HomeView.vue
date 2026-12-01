<template>
  <main>
    <SiteHeader />
    <HeroSection />
    <AboutSection />
    <ExperienceSection />
    <SkillsSection />
    <ProjectsSection />
    <ContactSection />
    <SiteFooter />
  </main>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import AboutSection from "@/components/AboutSection.vue";
import ContactSection from "@/components/ContactSection.vue";
import ExperienceSection from "@/components/ExperienceSection.vue";
import HeroSection from "@/components/HeroSection.vue";
import ProjectsSection from "@/components/ProjectsSection.vue";
import SiteFooter from "@/components/SiteFooter.vue";
import SiteHeader from "@/components/SiteHeader.vue";
import SkillsSection from "@/components/SkillsSection.vue";

onMounted(() => {
  document.title = "Inas Tsabitah Dien — Fullstack Developer";
});
</script>
