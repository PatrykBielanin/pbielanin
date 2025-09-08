<template>
  <div v-if="isMenuOpen" class="app-hamburger-menu" @click="closeMenu">
    <div class="app-hamburger-menu-content">
      <base-button class="app-hamburger-menu-content-close" @click="closeMenu">
        <base-icon name="close" />
      </base-button>

      <ul class="app-hamburger-menu-content-list">
        <li @click="scrollToSection('experience', true)">Experience</li>
        <li @click="scrollToSection('projects', true)">Projects</li>
        <li @click="scrollToSection('contact', true)">Contact</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
  import { storeToRefs } from 'pinia';
  import { usePageStore } from '@/stores/page';
  import BaseIcon from '@/components/base/BaseIcon.vue';
  import BaseButton from '@/components/base/BaseButton.vue';

  const { isMenuOpen } = storeToRefs(usePageStore());
  const { scrollToSection, closeMenu } = usePageStore();
</script>

<style lang="scss" scoped>
  .app-hamburger-menu {
    @apply fixed inset-0 z-50 bg-black bg-opacity-50 transition-all;

    @screen md {
      @apply hidden;
    }

    &-content {
      @apply absolute right-0 top-0 h-full w-64 bg-secondary shadow-lg;

      &-close {
        @apply mx-auto -mb-10 mt-4 w-3/4;
      }

      &-list {
        @apply flex h-full flex-col items-start justify-start gap-6 px-6 pt-20;

        li {
          @apply text-xl text-white;
        }
      }
    }
  }
</style>
