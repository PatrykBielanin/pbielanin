<template>
  <base-card class="app-person-card">
    <div class="app-person-card-img-wrapper">
      <div class="app-person-card-img-wrapper-image" />
    </div>

    <div class="app-person-card-description">
      <h2 class="app-person-card-description-title">Patrick - Frontend Developer</h2>
      <span class="app-person-card-description-text"
        >Over 4 years of commercial experience in developing web applications built on Vue.js and a Laravel backend.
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
    @apply relative flex h-auto w-full flex-col items-start justify-start overflow-hidden px-6 py-5 text-center;

    @screen lg {
      @apply flex-row p-10 text-left;
    }

    &-img-wrapper {
      @apply relative h-[32rem] w-full;

      @screen lg {
        @apply -mr-24 h-60 w-full;
      }

      @screen xl {
        @apply -mr-40;
      }

      &-image {
        @apply h-full w-full;
        @apply rounded-xl bg-cover bg-top bg-no-repeat;
        background-image: url('/images/person.png');

        @screen lg {
          @apply bg-cover bg-left;
        }

        @screen xl {
          @apply bg-contain;
        }
      }

      &::after {
        content: '';
        @apply absolute left-1/2 top-1/2 z-10 h-full w-full -translate-x-1/2 -translate-y-1/2;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(17, 24, 39, 1) 65%);

        @screen lg {
          @apply left-0 top-0 translate-x-0 translate-y-0;
          background: linear-gradient(90deg, rgba(255, 255, 255, 0) 0%, rgba(17, 24, 39, 1) 75%);
        }

        @screen xl {
          background: linear-gradient(90deg, rgba(255, 255, 255, 0) 0%, rgba(17, 24, 39, 1) 60%);
        }
      }
    }

    &-description {
      @apply z-10 -mt-56 flex flex-col items-start justify-center gap-y-6;

      @screen lg {
        @apply mt-0;
      }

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

        @screen lg {
          @apply justify-start;
        }
      }
    }
  }
</style>
