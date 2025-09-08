<template>
  <base-card class="contact-info">
    <span class="contact-info-text">
      Reach out via email or socials below. I'm open to freelance, advising and full-time roles.
    </span>

    <div class="contact-info-socials">
      <base-button type="light" is-email>
        <base-icon name="mail" />
        {{ contact.email }}
      </base-button>

      <base-button v-for="social in contact.socials" :key="social.name" :url="social.url">
        <base-icon :name="social.icon" />
        {{ social.name }}
      </base-button>
    </div>
  </base-card>
</template>

<script setup>
  import { storeToRefs } from 'pinia';
  import { usePageStore } from '@/stores/page';
  import BaseCard from '@/components/base/BaseCard.vue';
  import BaseIcon from '@/components/base/BaseIcon.vue';
  import BaseButton from '@/components/base/BaseButton.vue';

  const { contact } = storeToRefs(usePageStore());
</script>

<style lang="scss" scoped>
  .contact-info {
    @apply flex flex-col items-start justify-start gap-y-6 self-stretch p-6;

    &-text {
      @apply text-center text-lg;

      @screen sm {
        @apply text-left;
      }
    }

    &-socials {
      @apply flex flex-col items-center justify-start gap-4 self-stretch text-center;

      @screen sm {
        @apply flex-row flex-wrap text-left;
      }
    }
  }
</style>
