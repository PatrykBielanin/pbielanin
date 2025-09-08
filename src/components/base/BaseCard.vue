<template>
  <div class="base-card">
    <slot />
  </div>
</template>

<script setup></script>

<style lang="scss" scoped>
  .base-card {
    @apply rounded-2xl border border-light-aqua bg-secondary;
  }
</style>
