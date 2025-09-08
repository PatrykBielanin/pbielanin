<template>
  <div class="base-section-title">
    <span class="base-section-title-main">
      <slot name="title" />
    </span>

    <span class="base-section-title-subtitle">
      <slot name="subtitle" />
    </span>
  </div>
</template>

<style lang="scss" scoped>
  .base-section-title {
    @apply flex items-center justify-between self-stretch;
    &-main {
      @apply text-2xl font-medium;
    }

    &-subtitle {
      @apply hidden;

      @screen md {
        @apply block text-lg text-light-secondary;
      }
    }
  }
</style>
