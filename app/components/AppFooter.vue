<script setup lang="ts">
import { navigation, services, site } from '~/utils/site'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="relative overflow-hidden border-t border-default bg-coal">
    <div class="bg-rosettes pointer-events-none absolute inset-0 opacity-[0.04]" />
    <div class="glow-gold pointer-events-none absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 opacity-30" />

    <!-- Services strip (Uzgoj · Prodaja · Savjetovanje · Dokumentacija) -->
    <UContainer class="relative border-b border-default py-12">
      <ul class="grid grid-cols-2 gap-6 md:grid-cols-4">
        <li
          v-for="(s, i) in services"
          :key="s.label"
          v-reveal
          class="reveal flex flex-col items-center gap-3 text-center"
          :style="{ transitionDelay: `${i * 90}ms` }"
        >
          <span class="grid size-16 place-items-center rounded-full border border-accented bg-night text-primary shadow-[0_0_0_6px_rgba(211,175,55,0.05)]">
            <UIcon
              :name="s.icon"
              class="size-7"
            />
          </span>
          <span class="text-sm font-semibold tracking-[0.18em] text-highlighted uppercase">{{ s.label }}</span>
        </li>
      </ul>
    </UContainer>

    <UContainer class="relative grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
      <div
        v-reveal
        class="reveal"
      >
        <AppLogo />
        <p class="mt-5 max-w-sm leading-relaxed text-muted">
          Registrirana uzgajivačnica bengalskih mačaka, članica FIFe, SFDH i FD Zagreb.
        </p>
        <div class="mt-7 flex items-center gap-6 text-primary">
          <a
            href="https://www.royalcanin.com"
            target="_blank"
            rel="noopener"
            aria-label="Royal Canin"
            class="opacity-80 transition-opacity hover:opacity-100"
          >
            <LogoRoyalCanin class="h-10 w-auto" />
          </a>
          <a
            href="https://fifeweb.org"
            target="_blank"
            rel="noopener"
            aria-label="FIFe – Fédération Internationale Féline"
            class="opacity-80 transition-opacity hover:opacity-100"
          >
            <LogoFIFe class="h-12 w-auto" />
          </a>
        </div>
      </div>

      <nav
        v-reveal
        class="reveal"
        style="transition-delay: 100ms"
        aria-label="Navigacija u podnožju"
      >
        <p class="text-xs font-bold tracking-[0.24em] text-primary uppercase">
          Stranice
        </p>
        <ul class="mt-5 space-y-3">
          <li
            v-for="item in navigation"
            :key="item.to"
          >
            <NuxtLink
              :to="item.to"
              class="text-toned transition-colors hover:text-primary"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              to="/policy"
              class="text-toned transition-colors hover:text-primary"
            >
              Politika web stranice
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <address
        v-reveal
        class="reveal not-italic"
        style="transition-delay: 200ms"
      >
        <p class="text-xs font-bold tracking-[0.24em] text-primary uppercase">
          Kontakt
        </p>
        <ul class="mt-5 space-y-3 text-toned">
          <li>
            <a
              :href="`tel:${site.phone}`"
              class="inline-flex items-center gap-3 transition-colors hover:text-primary"
            >
              <UIcon
                name="i-lucide-phone"
                class="size-4 text-primary"
              />{{ site.phoneDisplay }}
            </a>
          </li>
          <li>
            <a
              :href="`mailto:${site.email}`"
              class="inline-flex items-center gap-3 break-all transition-colors hover:text-primary"
            >
              <UIcon
                name="i-lucide-mail"
                class="size-4 shrink-0 text-primary"
              />{{ site.email }}
            </a>
          </li>
          <li>
            <a
              :href="site.mapsUrl"
              target="_blank"
              rel="noopener"
              class="inline-flex items-start gap-3 transition-colors hover:text-primary"
            >
              <UIcon
                name="i-lucide-map-pin"
                class="mt-1 size-4 shrink-0 text-primary"
              />
              <span>{{ site.street }}<br>{{ site.postal }} {{ site.city }}, {{ site.country }}</span>
            </a>
          </li>
        </ul>
      </address>
    </UContainer>

    <div class="relative border-t border-default">
      <UContainer class="flex flex-col items-center justify-between gap-3 py-6 text-center text-sm text-dimmed sm:flex-row sm:text-left">
        <p>Copyright © {{ year }} House of Cheetah.</p>
        <a
          href="https://innova-tech.hr/"
          target="_blank"
          rel="noopener"
          class="font-semibold transition-colors hover:text-primary"
        >
          Web stranicu izradio InnovaTech
        </a>
      </UContainer>
    </div>
  </footer>
</template>
