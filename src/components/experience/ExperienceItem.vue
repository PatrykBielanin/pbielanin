<template>
  <base-card class="experience-item">
    <div class="experience-item-header">
      <img class="experience-item-header-img" :src="`/images/${experience.logo}`" />

      <span class="experience-item-header-title">
        {{ experience.title }}
      </span>

      <span class="experience-item-header-postition">{{ experience.position }}</span>

      <span class="experience-item-header-date">
        {{ experience.date }}
      </span>
    </div>

    <ul class="experience-item-description">
      <li
        v-for="(description, index) in experience.description"
        :key="index"
        v-html="description"
        class="experience-item-description-item"
      ></li>
    </ul>

    <base-badges :badges="experience.badges" />
  </base-card>
</template>

<script setup>
  import BaseCard from '@/components/base/BaseCard.vue';
  import BaseBadges from '@/components/base/BaseBadges.vue';

  defineProps({
    experience: {
      type: Object,
      required: true,
    },
  });
</script>

<style lang="scss" scoped>
  .experience-item {
    @apply flex flex-col items-start justify-start gap-y-6 self-stretch px-3 py-5;

    @screen md {
      @apply p-6;
    }

    &-header {
      @apply flex flex-col items-center justify-center gap-4 self-stretch;

      @screen sm {
        @apply flex-row;
      }

      &-img {
        @apply w-14 rounded-xl;
      }

      &-title {
        @apply text-xl font-semibold;
      }

      &-postition {
        @apply text-base text-light-secondary;
      }

      &-date {
        @apply text-base text-light-secondary;

        @screen sm {
          @apply ml-auto;
        }
      }
    }

    &-description {
      @apply flex list-disc flex-col items-start justify-start gap-y-3 px-6;

      &-item {
        @apply text-lg;
      }
    }
  }
</style>
