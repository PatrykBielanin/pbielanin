<template>
  <div class="project-content">
    <base-section-title>
      <template #title> Projects </template>

      <template #subtitle> A compact gallery of recent work </template>
    </base-section-title>

    <project-items />
  </div>
</template>

<script setup>
  import BaseSectionTitle from '@/components/base/BaseSectionTitle.vue';
  import ProjectItems from '@/components/project/ProjectItems.vue';
</script>

<style lang="scss" scoped>
  .project-content {
    @apply flex flex-col items-start justify-start gap-y-6 self-stretch;
  }
</style>
