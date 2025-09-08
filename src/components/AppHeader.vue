<template>
  <div class="app-header">
    <div class="app-header-body">
      <h1 class="app-header-body-title" v-motion-fade-visible-once :duration="1000">pbielanin</h1>

      <base-button class="app-header-body-button" @click="toggleMenu">
        <base-icon name="menu" />
      </base-button>

      <ul class="app-header-body-menu">
        <li @click="scrollToSection('experience')" v-motion-fade-visible-once :duration="1000">Experience</li>
        <li @click="scrollToSection('projects')" v-motion-fade-visible-once :duration="1250">Projects</li>
        <li @click="scrollToSection('contact')" v-motion-fade-visible-once :duration="1500">Contact</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
  import { storeToRefs } from 'pinia';
  import { usePageStore } from '@/stores/page';
  import BaseButton from '@/components/base/BaseButton.vue';
  import BaseIcon from '@/components/base/BaseIcon.vue';

  const { isMenuOpen } = storeToRefs(usePageStore());
  const { scrollToSection, toggleMenu } = usePageStore();
</script>

<style lang="scss" scoped>
  .app-header {
    @apply h-auto w-full border-b-2 border-light-aqua bg-aqua;

    @screen md {
      @apply h-20;
    }

    &-body {
      @apply mx-auto flex h-full w-full max-w-[1600px] items-center justify-between gap-y-10 px-4 py-5;

      @screen sm {
        @apply px-10;
      }

      @screen md {
        @apply gap-y-0 px-20;
      }

      &-title {
        @apply text-2xl font-bold;
      }

      &-button {
        @screen md {
          @apply hidden;
        }
      }

      &-menu {
        @apply hidden w-full items-center justify-between;

        @screen md {
          @apply flex w-auto justify-center gap-14;
        }

        li {
          @apply cursor-pointer text-xl transition-colors duration-200 hover:text-primary;

          @screen md {
            @apply text-lg;
          }
        }
      }
    }
  }
</style>
