<template>
  <div class="app-footer">
    <div class="app-footer-body">
      <span>&copy; {{ currentYear }} pbielanin.pl | All rights reserved</span>
      <span class="app-footer-body-scroll" @click="scrollToTop">Back to top</span>
    </div>
  </div>
</template>

<script setup>
  import { computed } from 'vue';

  const currentYear = computed(() => {
    return new Date().getFullYear();
  });

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth',
    });
  };
</script>

<style lang="scss" scoped>
  .app-footer {
    @apply flex w-full items-center justify-between;
    @apply h-auto border-t-2 border-light-aqua bg-aqua px-6 text-light-secondary;

    @screen md {
      @apply h-20;
    }

    @screen lg {
      @apply px-20;
    }

    &-body {
      @apply mx-auto flex h-full w-full max-w-[1600px] flex-col items-center justify-between gap-6 py-3 text-center;

      @screen md {
        @apply flex-row gap-0 py-0 text-left;
      }

      &-scroll {
        @apply cursor-pointer;
      }
    }
  }
</style>
