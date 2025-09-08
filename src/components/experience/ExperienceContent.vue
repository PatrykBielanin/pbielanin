<template>
  <div class="experience-content">
    <base-section-title>
      <template #title> Experience </template>

      <template #subtitle> A concise timeline of roles </template>
    </base-section-title>

    <div class="experience-content-items">
      <experience-item v-for="(experience, index) in experiences" :key="index" :experience="experience" />
    </div>
  </div>
</template>

<script setup>
  import { storeToRefs } from 'pinia';
  import { usePageStore } from '@/stores/page';
  import BaseSectionTitle from '@/components/base/BaseSectionTitle.vue';
  import ExperienceItem from './ExperienceItem.vue';

  const { experiences } = storeToRefs(usePageStore());
</script>

<style lang="scss" scoped>
  .experience-content {
    @apply flex flex-col items-center justify-start gap-y-6 self-stretch;

    &-items {
      @apply flex flex-col items-center justify-start gap-y-4 self-stretch;
    }
  }
</style>
