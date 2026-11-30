<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
useSeoMeta({ title: props.error.statusCode === 404 ? 'Stranica nije pronađena' : 'Greška', robots: 'noindex' })
</script>

<template>
  <UApp>
    <AppHeader />
    <main class="relative overflow-hidden">
      <div class="bg-rosettes pointer-events-none absolute inset-0 opacity-[0.05]" />
      <div class="glow-gold pointer-events-none absolute top-1/2 left-1/2 size-[36rem] -translate-1/2 opacity-40" />
      <UContainer class="relative flex min-h-[80vh] flex-col items-center justify-center gap-6 pt-28 pb-20 text-center">
        <p class="font-display text-gold text-8xl font-semibold sm:text-9xl">
          {{ error.statusCode }}
        </p>
        <h1 class="text-3xl font-semibold text-highlighted sm:text-4xl">
          Ups...
        </h1>
        <p class="max-w-md text-lg text-muted">
          Došlo je do greške prilikom učitavanja ili stranica nije postojeća!
        </p>
        <UButton
          label="Na naslovnicu"
          size="xl"
          icon="i-lucide-house"
          class="mt-2 px-6 font-bold"
          @click="clearError({ redirect: '/' })"
        />
      </UContainer>
    </main>
    <AppFooter />
  </UApp>
</template>
