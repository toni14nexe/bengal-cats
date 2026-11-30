<script setup lang="ts">
/** "Kontakt" block from the old site, shown at the bottom of the home, about and contact pages. */
import { site } from '~/utils/site'
</script>

<template>
  <section class="relative py-20 sm:py-28">
    <UContainer>
      <div
        v-reveal
        class="reveal-zoom relative overflow-hidden rounded-[2rem] border border-accented bg-gradient-to-br from-ember via-coal to-night"
      >
        <div class="bg-rosettes pointer-events-none absolute inset-0 opacity-[0.06]" />
        <div class="glow-gold pointer-events-none absolute -right-24 -bottom-40 size-[30rem] opacity-50" />

        <div class="relative grid gap-12 p-8 sm:p-12 lg:grid-cols-[1.15fr_1fr] lg:p-16">
          <div>
            <p class="inline-flex items-center gap-3 text-xs font-bold tracking-[0.3em] text-primary uppercase">
              <span class="h-px w-8 bg-primary" />
              Kontakt
            </p>
            <h2 class="mt-4 text-3xl leading-tight font-semibold text-balance text-highlighted sm:text-4xl">
              Želite saznati više o našim bengalskim mačkama?
            </h2>
            <p class="mt-5 text-lg leading-relaxed text-muted">
              Slobodno nas kontaktirajte – s veseljem ćemo odgovoriti na sva vaša pitanja, pomoći vam u
              odabiru i pružiti sve informacije o dostupnim mačićima.
            </p>
            <p class="mt-4 text-lg leading-relaxed text-muted">
              Veselimo se vašoj poruci i mogućnosti da vam pomognemo pronaći savršenog novog člana
              obitelji.
            </p>
            <div class="mt-8 flex flex-wrap gap-3">
              <UButton
                :to="`tel:${site.phone}`"
                icon="i-lucide-phone"
                label="Nazovite nas"
                size="xl"
                class="px-6 font-bold shadow-lg shadow-primary/25"
              />
              <UButton
                :to="`mailto:${site.email}`"
                icon="i-lucide-mail"
                label="Pošaljite e-mail"
                color="neutral"
                variant="outline"
                size="xl"
                class="px-6"
              />
            </div>
          </div>

          <ul class="grid content-center gap-4">
            <li>
              <a
                :href="`tel:${site.phone}`"
                class="group flex items-center gap-5 rounded-2xl border border-default bg-night/60 p-5 transition-colors hover:border-accented"
              >
                <span class="grid size-12 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                  <UIcon
                    name="i-lucide-phone"
                    class="size-5"
                  />
                </span>
                <span>
                  <span class="block text-xs font-bold tracking-[0.2em] text-dimmed uppercase">Telefon</span>
                  <span class="mt-1 block text-lg font-semibold text-highlighted group-hover:text-primary">{{ site.phoneDisplay }}</span>
                </span>
              </a>
            </li>
            <li>
              <a
                :href="`mailto:${site.email}`"
                class="group flex items-center gap-5 rounded-2xl border border-default bg-night/60 p-5 transition-colors hover:border-accented"
              >
                <span class="grid size-12 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                  <UIcon
                    name="i-lucide-mail"
                    class="size-5"
                  />
                </span>
                <span class="min-w-0">
                  <span class="block text-xs font-bold tracking-[0.2em] text-dimmed uppercase">E-mail</span>
                  <span class="mt-1 block text-lg font-semibold break-all text-highlighted group-hover:text-primary">{{ site.email }}</span>
                </span>
              </a>
            </li>
            <li>
              <a
                :href="site.mapsUrl"
                target="_blank"
                rel="noopener"
                class="group flex items-center gap-5 rounded-2xl border border-default bg-night/60 p-5 transition-colors hover:border-accented"
              >
                <span class="grid size-12 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                  <UIcon
                    name="i-lucide-map-pin"
                    class="size-5"
                  />
                </span>
                <span>
                  <span class="block text-xs font-bold tracking-[0.2em] text-dimmed uppercase">Adresa</span>
                  <span class="mt-1 block text-lg font-semibold text-highlighted group-hover:text-primary">{{ site.street }}, {{ site.postal }} {{ site.city }}</span>
                  <span class="block text-sm text-muted">{{ site.country }}</span>
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </UContainer>
  </section>
</template>
