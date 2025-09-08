<template>
  <div class="base-badges">
    <template v-for="badge in badges" :key="badge">
      <span class="base-badges-item">
        <base-icon :name="badge.icon" />
        {{ badge.name }}
      </span>
    </template>
  </div>
</template>

<script setup>
  import BaseIcon from '@/components/base/BaseIcon.vue';

  defineProps({
    badges: {
      type: Array,
      required: true,
    },
  });
</script>

<style lang="scss" scoped>
  .base-badges {
    @apply flex h-auto w-full flex-wrap items-center justify-start gap-2;

    &-item {
      @apply flex items-center justify-center gap-x-2;
      @apply rounded-2xl border border-light-aqua bg-dark-aqua px-4 py-1 text-base text-light-secondary;
    }
  }
</style>
