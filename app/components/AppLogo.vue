<script setup lang="ts">
withDefaults(defineProps<{ compact?: boolean }>(), { compact: false })
</script>

<template>
  <NuxtLink
    to="/"
    class="group flex items-center gap-3"
    aria-label="House of Cheetah – naslovnica"
  >
    <img
      src="/logo.svg"
      alt=""
      width="500"
      height="500"
      class="size-12 shrink-0 transition-transform duration-500 group-hover:rotate-[-8deg] sm:size-14"
    >
    <span
      v-if="!compact"
      class="flex flex-col leading-none"
    >
      <span class="font-display text-xl font-semibold tracking-wide text-highlighted sm:text-[1.4rem]">House of Cheetah</span>
      <span class="mt-1 text-[0.65rem] font-semibold tracking-[0.28em] text-primary uppercase">Bengal cat breeder</span>
    </span>
  </NuxtLink>
</template>
