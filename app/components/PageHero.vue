<script setup lang="ts">
/** Top band of every inner page: breadcrumb-like eyebrow, title, lead text and an optional photo. */
defineProps<{
  eyebrow: string
  title: string
  image?: string
  imageAlt?: string
}>()
</script>

<template>
  <section class="relative overflow-hidden pt-36 pb-16 sm:pt-44 sm:pb-24">
    <div class="bg-rosettes pointer-events-none absolute inset-0 opacity-[0.05]" />
    <div class="glow-gold pointer-events-none absolute -top-32 -right-32 size-[34rem] opacity-40" />
    <UContainer
      class="relative grid items-center gap-12"
      :class="image ? 'lg:grid-cols-[1.1fr_1fr]' : ''"
    >
      <div
        v-reveal.instant
        class="reveal"
        :class="image ? '' : 'mx-auto max-w-3xl text-center'"
      >
        <p class="inline-flex items-center gap-3 text-xs font-bold tracking-[0.3em] text-primary uppercase">
          <span class="h-px w-8 bg-primary" />
          {{ eyebrow }}
        </p>
        <h1 class="mt-5 text-4xl leading-[1.08] font-semibold text-balance text-highlighted sm:text-5xl lg:text-6xl">
          {{ title }}
        </h1>
        <div
          v-if="$slots.default"
          class="mt-6 max-w-2xl text-lg leading-relaxed text-muted"
          :class="image ? '' : 'mx-auto'"
        >
          <slot />
        </div>
        <div
          v-if="$slots.actions"
          class="mt-8 flex flex-wrap gap-3"
          :class="image ? '' : 'justify-center'"
        >
          <slot name="actions" />
        </div>
      </div>

      <div
        v-if="image"
        v-reveal.instant
        class="reveal-zoom relative"
        style="transition-delay: 150ms"
      >
        <div class="absolute -inset-4 rounded-[2.25rem] border border-accented" />
        <div class="img-zoom relative overflow-hidden rounded-[2rem] shadow-2xl shadow-black/60">
          <SitePic
            :name="image"
            :alt="imageAlt || title"
            eager
            class="aspect-[4/3] w-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-night/40 to-transparent" />
        </div>
      </div>
    </UContainer>
  </section>
</template>
