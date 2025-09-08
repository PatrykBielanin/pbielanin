<template>
  <div class="contact-content">
    <base-section-title>
      <template #title> Contact </template>

      <template #subtitle> Let's build something great </template>
    </base-section-title>

    <contact-info />
  </div>
</template>

<script setup>
  import BaseSectionTitle from '@/components/base/BaseSectionTitle.vue';
  import ContactInfo from './ContactInfo.vue';
</script>

<style lang="scss" scoped>
  .contact-content {
    @apply flex flex-col items-start justify-start gap-y-6 self-stretch;
  }
</style>
