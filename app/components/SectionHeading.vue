<script setup lang="ts">
withDefaults(defineProps<{
  eyebrow?: string
  title: string
  center?: boolean
  as?: 'h1' | 'h2'
}>(), { center: false, as: 'h2' })
</script>

<template>
  <div
    v-reveal
    class="reveal"
    :class="center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'"
  >
    <p
      v-if="eyebrow"
      class="inline-flex items-center gap-3 text-xs font-bold tracking-[0.3em] text-primary uppercase"
    >
      <span class="h-px w-8 bg-primary" />
      {{ eyebrow }}
      <span
        v-if="center"
        class="h-px w-8 bg-primary"
      />
    </p>
    <component
      :is="as"
      class="mt-4 text-3xl leading-tight font-semibold text-balance text-highlighted sm:text-4xl lg:text-[2.75rem]"
    >
      {{ title }}
    </component>
    <div
      v-if="$slots.default"
      class="mt-5 text-lg leading-relaxed text-muted"
    >
      <slot />
    </div>
  </div>
</template>
