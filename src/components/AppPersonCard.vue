<template>
  <base-card class="app-person-card">
    <base-icon name="user" />

    <div class="app-person-card-description">
      <h2 class="app-person-card-description-title">Patrick - Frontend Developer</h2>
      <span class="app-person-card-description-text"
        >Over 4 years of commercial experience in developing web applications built on Vue.js and Laravel backend.
        Currently responsible for developing and optimizing FootballTeam Game, including implementation of a mobile
        version for Android and iOS platforms.</span
      >
      <span class="app-person-card-description-text">
        I am characterized by attention to code quality, timely project delivery, and strong teamwork skills. Beyond
        work, I continuously develop my expertise in cutting-edge front-end technologies and explore game development
        using Unity.</span
      >

      <div class="app-person-card-description-buttons">
        <base-button type="light" is-email>
          <base-icon name="mail" />
          Contact
        </base-button>

        <base-button :url="resumeUrl">
          <base-icon name="resume" />
          Resume
        </base-button>
      </div>
    </div>
  </base-card>
</template>

<script setup>
  import { storeToRefs } from 'pinia';
  import { usePageStore } from '@/stores/page';
  import BaseCard from '@/components/base/BaseCard.vue';
  import BaseIcon from '@/components/base/BaseIcon.vue';
  import BaseButton from '@/components/base/BaseButton.vue';

  const { resumeUrl } = storeToRefs(usePageStore());
</script>

<style lang="scss" scoped>
  .app-person-card {
    @apply flex h-auto w-full flex-col items-center justify-start gap-8 px-6 py-5 text-center;

    @screen md {
      @apply flex-row p-10 text-left;
    }

    &-img {
      @apply h-24 w-24 rounded-3xl;
    }

    &-description {
      @apply flex flex-col items-start justify-center gap-y-6;

      @screen md {
        @apply gap-y-3;
      }

      &-title {
        @apply w-full text-2xl font-bold tracking-wide;

        @screen md {
          @apply text-4xl;
        }
      }

      &-text {
        @apply tracking-wide text-light-secondary;
      }

      &-buttons {
        @apply flex w-full flex-col items-center justify-center gap-3;

        @screen sm {
          @apply flex-row;
        }

        @screen md {
          @apply justify-start;
        }
      }
    }
  }
</style>
