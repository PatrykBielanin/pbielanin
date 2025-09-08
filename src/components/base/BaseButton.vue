<template>
  <div class="base-button" :class="type" @click="navigateToLink">
    <slot />
  </div>
</template>

<script setup>
  import { storeToRefs } from 'pinia';
  import { usePageStore } from '@/stores/page';

  const { contact } = storeToRefs(usePageStore());

  const { url, isEmail } = defineProps({
    type: {
      type: String,
      default: 'dark',
    },
    url: {
      type: String,
      default: null,
    },
    isEmail: {
      type: Boolean,
      default: false,
    },
  });

  const navigateToLink = () => {
    if (url === null && !isEmail) {
      return;
    }

    if (isEmail) {
      return (window.location.href = `mailto:${contact.email}`);
    }

    window.open(url, '_blank');
  };
</script>

<style lang="scss" scoped>
  .base-button {
    @apply flex items-center justify-center gap-x-2 self-stretch rounded-xl border px-3 py-2.5 font-medium transition-all;

    @screen sm {
      @apply self-auto;
    }

    &:hover {
      @apply cursor-pointer;
    }

    &.dark {
      @apply border-light-aqua bg-dark-aqua text-light-secondary;

      &:hover {
        @apply border-light-aqua/50 bg-dark-aqua/50;
      }
    }

    &.light {
      @apply border-primary bg-primary text-secondary;
      &:hover {
        @apply border-primary/50 bg-primary/50;
      }
    }
  }
</style>
