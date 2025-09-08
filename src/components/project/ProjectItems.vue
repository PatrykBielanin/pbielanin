<template>
  <div class="project-items">
    <project-item v-for="(project, index) in projects" :key="index" :project="project" />
  </div>
</template>

<script setup>
  import { storeToRefs } from 'pinia';
  import { usePageStore } from '@/stores/page';
  import ProjectItem from '@/components/project/ProjectItem.vue';

  const { projects } = storeToRefs(usePageStore());
</script>

<style lang="scss" scoped>
  .project-items {
    @apply flex flex-col items-center justify-center gap-6 self-stretch;

    @screen md {
      @apply grid grid-cols-2;
    }

    @screen lg {
      @apply grid-cols-3;
    }
  }
</style>
