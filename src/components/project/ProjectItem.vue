<template>
  <div class="project-item">
    <base-card class="project-item-card">
      <span class="project-item-card-title">
        {{ project.title }}
      </span>

      <span class="project-item-card-description">
        {{ project.description }}
      </span>

      <base-badges class="project-item-card-badges" :badges="project.badges" />

      <hr class="project-item-card-divider" />

      <div class="project-item-card-buttons">
        <base-button v-if="project.link_github !== null" :url="project.link_github">
          <base-icon name="github" />
          GitHub
        </base-button>
        <base-button v-if="project.link_website !== null" :url="project.link_website">
          <base-icon name="link" />
          Live Page
        </base-button>
      </div>
    </base-card>
  </div>
</template>

<script setup>
  import { computed } from 'vue';
  import BaseCard from '@/components/base/BaseCard.vue';
  import BaseBadges from '@/components/base/BaseBadges.vue';
  import BaseButton from '@/components/base/BaseButton.vue';
  import BaseIcon from '@/components/base/BaseIcon.vue';

  const { project } = defineProps({
    project: {
      type: Object,
      required: true,
    },
  });

  const projectImage = computed(() => `url('/images/${project.preview}')`);
</script>

<style lang="scss" scoped>
  .project-item {
    @apply relative h-96 w-full rounded-2xl border border-light-aqua;
    @apply bg-cover bg-top bg-no-repeat;
    background-image: v-bind(projectImage);

    &-card {
      @apply absolute bottom-0 flex h-64 w-full flex-col items-start justify-start gap-y-3 p-3;
      @apply rounded-b-xl;

      &-title {
        @apply text-xl font-semibold;
      }

      &-badges {
        @apply mt-auto;
      }

      &-divider {
        @apply w-full border-t border-gray-600;
      }

      &-buttons {
        @apply flex items-center justify-start gap-x-2;
      }
    }
  }
</style>
