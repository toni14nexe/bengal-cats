<script setup lang="ts">
import { navigation, site } from '~/utils/site'

const open = ref(false)
const route = useRoute()
watch(() => route.path, () => {
  open.value = false
})

const { y } = useWindowScroll()
const scrolled = computed(() => y.value > 24)

const isActive = (to: string) => (to === '/' ? route.path === '/' : route.path.replace(/\/$/, '') === to)
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-40 transition-all duration-500"
    :class="scrolled ? 'border-b border-default bg-night/80 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl' : 'border-b border-transparent bg-gradient-to-b from-night/80 to-transparent'"
  >
    <UContainer
      class="flex items-center justify-between gap-4 transition-all duration-500"
      :class="scrolled ? 'h-18' : 'h-22'"
    >
      <div
        v-reveal.instant
        class="reveal-left"
      >
        <AppLogo />
      </div>

      <nav
        class="hidden items-center gap-1 lg:flex"
        aria-label="Glavna navigacija"
      >
        <NuxtLink
          v-for="(item, i) in navigation"
          :key="item.to"
          v-reveal.instant
          :to="item.to"
          class="reveal group relative px-4 py-2 text-sm font-semibold tracking-[0.14em] uppercase transition-colors"
          :class="isActive(item.to) ? 'text-primary' : 'text-toned hover:text-highlighted'"
          :style="{ transitionDelay: `${120 + i * 80}ms` }"
          :aria-current="isActive(item.to) ? 'page' : undefined"
        >
          {{ item.label }}
          <span
            class="absolute inset-x-4 -bottom-0.5 h-px origin-left bg-primary transition-transform duration-300"
            :class="isActive(item.to) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'"
          />
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-2">
        <UButton
          :to="`tel:${site.phone}`"
          icon="i-lucide-phone"
          label="Nazovite nas"
          size="lg"
          class="hidden px-5 font-bold shadow-lg shadow-primary/20 sm:inline-flex"
        />
        <UButton
          class="lg:hidden"
          color="neutral"
          variant="ghost"
          size="xl"
          icon="i-lucide-menu"
          aria-label="Otvori izbornik"
          :aria-expanded="open"
          @click="open = true"
        />
      </div>
    </UContainer>

    <UModal
      v-model:open="open"
      fullscreen
      title="Izbornik"
      description="Mobilna navigacija"
      :ui="{ content: 'bg-night divide-none' }"
    >
      <template #content="{ close }">
        <div class="bg-rosettes pointer-events-none absolute inset-0 opacity-[0.05]" />
        <UContainer class="relative flex h-22 shrink-0 items-center justify-between gap-4">
          <AppLogo />
          <UButton
            color="neutral"
            variant="ghost"
            size="xl"
            icon="i-lucide-x"
            aria-label="Zatvori izbornik"
            @click="close"
          />
        </UContainer>

        <nav
          class="relative flex-1 overflow-y-auto"
          aria-label="Mobilna navigacija"
        >
          <UContainer class="flex flex-col py-6">
            <NuxtLink
              v-for="(item, i) in navigation"
              :key="item.to"
              :to="item.to"
              class="flex items-center justify-between border-b border-default py-5 font-display text-3xl"
              :class="isActive(item.to) ? 'text-primary' : 'text-highlighted'"
              @click="close"
            >
              <span class="flex items-baseline gap-4">
                <span class="font-sans text-xs font-bold tracking-widest text-dimmed">0{{ i + 1 }}</span>
                {{ item.label }}
              </span>
              <UIcon
                name="i-lucide-arrow-up-right"
                class="size-6 opacity-60"
              />
            </NuxtLink>
          </UContainer>
        </nav>

        <div class="relative shrink-0 border-t border-default bg-coal">
          <UContainer class="flex flex-col gap-3 py-6">
            <UButton
              :to="`tel:${site.phone}`"
              icon="i-lucide-phone"
              :label="site.phoneDisplay"
              size="xl"
              block
              class="font-bold"
            />
            <UButton
              :to="`mailto:${site.email}`"
              icon="i-lucide-mail"
              :label="site.email"
              color="neutral"
              variant="outline"
              size="xl"
              block
            />
          </UContainer>
        </div>
      </template>
    </UModal>
  </header>
</template>
