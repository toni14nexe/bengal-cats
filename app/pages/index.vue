<script setup lang="ts">
import { bloodlines, faq, healthChecks } from '~/utils/site'

usePageSeo({
  description: 'House of Cheetah – registrirana uzgajivačnica bengalskih mačaka u Vrbovcu kraj Zagreba. Članica FIFe, genetski testirane mačke (UC Davis), 2 godine zdravstvene garancije i bengalski mačići odrasli uz djecu.',
  schema: [
    {
      '@type': 'FAQPage',
      'mainEntity': faq.map(f => ({
        '@type': 'Question',
        'name': f.question,
        'acceptedAnswer': { '@type': 'Answer', 'text': f.answer }
      }))
    }
  ]
})

const marquee = [
  'Član FIFe',
  'SFDH',
  'FD Zagreb',
  'Genetski testovi UC Davis',
  'Kanpur',
  'Dazzledots',
  'AzanaBengals',
  '2 godine zdravstvene garancije'
]

const learn = [
  'igrati se s djecom nježno i pažljivo',
  'spavati uz njih i tražiti društvo',
  'pratiti ih gdje god idu (jer naravno, „zašto bi ostali sami?“)',
  'dijeliti prostor s drugim mačkama bez stresa'
]

const leaveHome = [
  'odlično socijalizirani',
  'naviknuti na djecu i buku doma',
  'puni samopouzdanja',
  'mazni, razigrani i jako povezani s ljudima'
]
</script>

<template>
  <div>
    <!-- HERO -->
    <section class="relative isolate flex min-h-svh items-end overflow-hidden lg:items-center">
      <div class="absolute inset-0 -z-10">
        <SitePic
          name="hero-bengal"
          alt="Bengalska mačka s prepoznatljivim rozetama na tamnoj pozadini"
          sizes="100vw"
          eager
          class="animate-kenburns size-full object-cover object-[30%_center]"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-night via-night/55 to-night/10 lg:bg-gradient-to-l lg:from-night lg:via-night/70 lg:to-transparent" />
        <div class="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-night to-transparent" />
      </div>

      <UContainer class="w-full pt-40 pb-20 sm:pb-24 lg:py-40">
        <div class="max-w-xl lg:ml-auto">
          <p
            v-reveal.instant
            class="reveal inline-flex items-center gap-3 rounded-full border border-accented bg-night/50 px-4 py-2 text-[0.7rem] font-bold tracking-[0.24em] text-primary uppercase backdrop-blur-md"
            style="transition-delay: 200ms"
          >
            <UIcon
              name="i-lucide-badge-check"
              class="size-4"
            />
            Registrirana uzgajivačnica · FIFe
          </p>
          <h1
            v-reveal.instant
            class="reveal mt-6 text-5xl leading-[1.02] font-semibold sm:text-6xl lg:text-7xl"
            style="transition-delay: 350ms"
          >
            <span class="text-gold">House of Cheetah</span>
            <span class="mt-4 block font-sans text-sm font-bold tracking-[0.24em] text-toned uppercase sm:text-base">Uzgajivačnica bengalskih mačaka</span>
          </h1>
          <p
            v-reveal.instant
            class="reveal mt-6 font-display text-2xl text-highlighted italic sm:text-3xl"
            style="transition-delay: 500ms"
          >
            Bengalci i djeca – savršeni mali tim.
          </p>
          <p
            v-reveal.instant
            class="reveal mt-5 text-lg leading-relaxed text-toned"
            style="transition-delay: 650ms"
          >
            U našoj uzgajivačnici House of Cheetah mačići odrastaju u okruženju punom ljubavi, igre i
            društva. Svakodnevno su okruženi našom djecom i drugim mačkama, što im daje izuzetnu
            stabilnost i sigurnost u karakteru.
          </p>
          <div
            v-reveal.instant
            class="reveal mt-9 flex flex-wrap gap-3"
            style="transition-delay: 800ms"
          >
            <UButton
              to="/contact"
              label="Kontakt"
              trailing-icon="i-lucide-arrow-right"
              size="xl"
              class="px-7 font-bold shadow-xl shadow-primary/25"
            />
            <UButton
              to="/gallery"
              label="Pogledajte galeriju"
              icon="i-lucide-images"
              color="neutral"
              variant="outline"
              size="xl"
              class="px-7 backdrop-blur-sm"
            />
          </div>
        </div>
      </UContainer>

      <a
        href="#djeca"
        class="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] font-bold tracking-[0.3em] text-muted uppercase transition-colors hover:text-primary lg:flex"
        aria-label="Pomaknite se prema dolje"
      >
        <span class="relative h-10 w-6 rounded-full border border-current">
          <span class="animate-scroll-cue absolute top-2 left-1/2 h-2 w-0.5 -translate-x-1/2 rounded-full bg-current" />
        </span>
      </a>
    </section>

    <!-- MARQUEE -->
    <div
      class="relative overflow-hidden border-y border-default bg-coal py-5"
      aria-label="Članstva, testiranja i linije"
    >
      <div class="animate-marquee flex w-max gap-12 pr-12">
        <template
          v-for="n in 2"
          :key="n"
        >
          <span
            v-for="item in marquee"
            :key="`${n}-${item}`"
            class="flex items-center gap-12 text-sm font-semibold tracking-[0.22em] whitespace-nowrap text-toned uppercase"
            :aria-hidden="n === 2 ? 'true' : undefined"
          >
            {{ item }}
            <UIcon
              name="i-lucide-paw-print"
              class="size-4 text-primary"
            />
          </span>
        </template>
      </div>
      <div class="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-coal to-transparent" />
      <div class="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-coal to-transparent" />
    </div>

    <!-- BENGALCI I DJECA -->
    <section
      id="djeca"
      class="relative overflow-hidden py-24 sm:py-32"
    >
      <div class="glow-gold pointer-events-none absolute top-20 -left-40 size-[32rem] opacity-30" />
      <UContainer class="relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div
          v-reveal
          class="reveal-left relative order-2 lg:order-1"
        >
          <div class="absolute -top-5 -left-5 size-32 rounded-3xl border border-accented" />
          <div class="img-zoom relative overflow-hidden rounded-[2rem] shadow-2xl shadow-black/60">
            <SitePic
              name="bengalac-igra"
              alt="Bengalska mačka se igra i podiže šapu prema igrački"
              class="aspect-square w-full object-cover"
            />
          </div>
          <div class="absolute -right-3 -bottom-6 rounded-2xl border border-accented bg-ember/90 px-5 py-4 shadow-xl backdrop-blur sm:-right-6">
            <p class="font-display text-3xl text-gold">
              Mali leopardi
            </p>
            <p class="text-xs font-bold tracking-[0.2em] text-muted uppercase">
              od prvih dana uče
            </p>
          </div>
        </div>

        <div class="order-1 lg:order-2">
          <SectionHeading
            eyebrow="Odrastanje u obitelji"
            title="Bengalci prirodno obožavaju djecu"
          >
            Vole njihovu energiju, zanimljivost i nježnost. Naši mali leopardčići od prvih dana uče:
          </SectionHeading>
          <ul class="mt-8 grid gap-3 sm:grid-cols-2">
            <li
              v-for="(item, i) in learn"
              :key="item"
              v-reveal
              class="reveal flex gap-3 rounded-2xl border border-default bg-coal/70 p-4 transition-colors hover:border-accented"
              :style="{ transitionDelay: `${i * 90}ms` }"
            >
              <UIcon
                name="i-lucide-paw-print"
                class="mt-0.5 size-5 shrink-0 text-primary"
              />
              <span class="text-toned">{{ item }}</span>
            </li>
          </ul>
        </div>
      </UContainer>
    </section>

    <!-- LUCKY, SANSA I RHAENYRA -->
    <section class="relative overflow-hidden border-t border-default bg-coal py-24 sm:py-32">
      <div class="bg-rosettes pointer-events-none absolute inset-0 opacity-[0.04]" />
      <UContainer class="relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Dio ekipe"
            title="Lucky, Sansa i Rhaenyra"
          >
            Najbolji su dokaz toga — gdje su naša dva dječaka, tu su i oni. Bilo da je riječ o igri,
            maženju, spavanju ili samo „kontroli situacije“, naši bengalci uvijek su dio ekipe.
          </SectionHeading>

          <p
            v-reveal
            class="reveal mt-8 font-semibold text-highlighted"
          >
            Zahvaljujući takvom okruženju, mačići koji odlaze u nove domove odlaze:
          </p>
          <ul class="mt-5 space-y-3">
            <li
              v-for="(item, i) in leaveHome"
              :key="item"
              v-reveal
              class="reveal flex items-center gap-4"
              :style="{ transitionDelay: `${i * 90}ms` }"
            >
              <span class="grid size-8 shrink-0 place-items-center rounded-full bg-primary/12 text-primary">
                <UIcon
                  name="i-lucide-check"
                  class="size-4"
                />
              </span>
              <span class="text-lg text-toned">{{ item }}</span>
            </li>
          </ul>
          <p
            v-reveal
            class="reveal mt-8 border-l-2 border-primary pl-5 font-display text-xl text-highlighted italic"
          >
            Takav start u životu stvara savršene obiteljske ljubimce s prekrasnim karakterom.
          </p>
        </div>

        <div
          v-reveal
          class="reveal-right relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div class="absolute -inset-4 rotate-3 rounded-[2.5rem] border border-accented" />
          <div class="img-zoom relative overflow-hidden rounded-[2rem] shadow-2xl shadow-black/60">
            <SitePic
              name="bengalski-macic"
              alt="Bengalski mačić igra se bijelom lopticom"
              class="aspect-[4/5] w-full object-cover"
            />
          </div>
        </div>
      </UContainer>
    </section>

    <!-- ZDRAVLJE -->
    <section class="relative overflow-hidden py-24 sm:py-32">
      <div class="glow-gold pointer-events-none absolute -right-40 bottom-0 size-[34rem] opacity-30" />
      <UContainer class="relative">
        <SectionHeading
          eyebrow="Zdravlje na prvom mjestu"
          title="Detalji čine razliku"
          center
        >
          Svi naši rasplodni mačci i mačke prolaze kompletno genetsko testiranje preko UC Davis
          laboratorija te redovite preglede kod ovlaštenih specijalista.
        </SectionHeading>

        <div class="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <article
            v-for="(h, i) in healthChecks"
            :key="h.code"
            v-reveal
            class="reveal group relative overflow-hidden rounded-3xl border border-default bg-coal p-7 transition-all duration-500 hover:-translate-y-1 hover:border-accented hover:shadow-2xl hover:shadow-primary/5"
            :style="{ transitionDelay: `${i * 100}ms` }"
          >
            <div class="glow-gold pointer-events-none absolute -top-16 -right-16 size-40 opacity-0 transition-opacity duration-500 group-hover:opacity-60" />
            <span class="relative grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary">
              <UIcon
                :name="h.icon"
                class="size-6"
              />
            </span>
            <p class="relative mt-6 font-display text-3xl font-semibold text-primary">
              {{ h.code }}
            </p>
            <h3 class="relative mt-1 font-sans text-base font-bold text-highlighted">
              {{ h.title }}
            </h3>
            <p class="relative mt-3 text-sm leading-relaxed text-muted">
              {{ h.text }}
            </p>
          </article>
        </div>

        <div
          v-reveal
          class="reveal mt-6 flex flex-col items-start gap-5 rounded-3xl border border-accented bg-gradient-to-r from-primary/10 via-coal to-coal p-7 sm:flex-row sm:items-center sm:justify-between"
        >
          <div class="flex items-center gap-5">
            <span class="grid size-14 shrink-0 place-items-center rounded-full bg-primary text-inverted">
              <UIcon
                name="i-lucide-shield-check"
                class="size-7"
              />
            </span>
            <p class="text-lg text-toned">
              Pružamo <strong class="text-highlighted">2-godišnje zdravstveno osiguranje/garanciju</strong> na nasljedne
              i urođene bolesti, kako bismo novim obiteljima pružili dodatnu sigurnost i mir.
            </p>
          </div>
          <UButton
            to="/about"
            label="Više o nama"
            trailing-icon="i-lucide-arrow-right"
            variant="outline"
            size="lg"
            class="shrink-0 px-5"
          />
        </div>
      </UContainer>
    </section>

    <!-- LINIJE -->
    <section class="relative overflow-hidden border-y border-default bg-coal py-20">
      <UContainer class="relative grid items-center gap-10 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading
          eyebrow="Vrhunske svjetske linije"
          title="Kvaliteta koja se nasljeđuje"
        >
          Ponosni smo što gradimo naš uzgoj na kvaliteti, zdravlju i izuzetnom standardu ovih
          prestižnih bloodlineova.
        </SectionHeading>
        <ul class="grid gap-4 sm:grid-cols-3">
          <li
            v-for="(b, i) in bloodlines"
            :key="b"
            v-reveal
            class="reveal-zoom flex flex-col items-center justify-center gap-2 rounded-3xl border border-default bg-night px-6 py-10 text-center"
            :style="{ transitionDelay: `${i * 120}ms` }"
          >
            <UIcon
              name="i-lucide-award"
              class="size-7 text-primary"
            />
            <span class="font-display text-2xl font-semibold text-highlighted">{{ b }}</span>
          </li>
        </ul>
      </UContainer>
    </section>

    <!-- GALERIJA TEASER -->
    <section class="relative py-24 sm:py-32">
      <UContainer>
        <NuxtLink
          v-reveal
          to="/gallery"
          class="reveal-zoom img-zoom group relative block overflow-hidden rounded-[2rem] border border-default"
        >
          <SitePic
            name="macic-s-lopticom"
            alt="Bengalski mačić igra se s loptom"
            sizes="100vw"
            class="aspect-[4/5] w-full object-cover sm:aspect-[16/9] lg:aspect-[21/9]"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-transparent sm:bg-gradient-to-r sm:from-night/90 sm:via-night/40" />
          <div class="absolute inset-x-0 bottom-0 p-8 sm:inset-y-0 sm:flex sm:max-w-lg sm:flex-col sm:justify-center sm:p-14">
            <p class="text-xs font-bold tracking-[0.3em] text-primary uppercase">
              Galerija
            </p>
            <h2 class="mt-3 text-3xl font-semibold text-highlighted sm:text-5xl">
              Mačići, ženke i mužjaci
            </h2>
            <span class="mt-6 inline-flex items-center gap-2 font-semibold text-primary">
              Pogledajte galeriju
              <UIcon
                name="i-lucide-arrow-right"
                class="size-5 transition-transform group-hover:translate-x-1"
              />
            </span>
          </div>
        </NuxtLink>
      </UContainer>
    </section>

    <FaqSection />

    <ContactBand />
  </div>
</template>
