<script setup lang="ts">
import { bloodlines, healthChecks, memberships } from '~/utils/site'

usePageSeo({
  title: 'O nama',
  description: 'House of Cheetah je registrirana uzgajivačnica bengalskih mačaka, članica FIFe, SFDH i FD Zagreb. Genetski testovi UC Davis, HCM i PKD pregledi te 2 godine zdravstvene garancije.'
})

const details = [
  'U uzgoju koristimo isključivo mačke koje su N/N (normalne/negativne) na PRA-b i PKDef, a za sve rezultate posjedujemo službene certifikate.',
  'Naše mačke redovito obavljaju i HCM (hipertrofična kardiomiopatija) preglede te PKD (policistična bolest bubrega) ultrazvuke kod ovlaštenih specijalista.',
  'Svaka mačka dobiva certifikat koji potvrđuje da je zdrava i urednog nalaza u trenutku pregleda.',
  'Također pružamo 2-godišnje zdravstveno osiguranje/garanciju na nasljedne i urođene bolesti, kako bismo novim obiteljima pružili dodatnu sigurnost i mir.'
]
</script>

<template>
  <div>
    <PageHero
      eyebrow="O nama"
      title="Registrirana uzgajivačnica bengalskih mačaka"
      image="o-nama"
      image-alt="Bengalska mačka sjedi na drvenom stolcu"
    >
      House of Cheetah je registrirana uzgajivačnica bengalskih mačaka i ponosni smo članovi
      međunarodne felinološke organizacije FIFe (Fédération Internationale Féline), te također smo
      aktivni članovi SFDH i FD Zagreb.
    </PageHero>

    <!-- ČLANSTVA -->
    <section class="relative border-y border-default bg-coal py-20 sm:py-24">
      <UContainer>
        <div class="grid gap-5 md:grid-cols-3">
          <article
            v-for="(m, i) in memberships"
            :key="m.short"
            v-reveal
            class="reveal relative overflow-hidden rounded-3xl border border-default bg-night p-8"
            :style="{ transitionDelay: `${i * 100}ms` }"
          >
            <p class="font-display text-4xl font-semibold text-gold">
              {{ m.short }}
            </p>
            <h2 class="mt-3 font-sans text-base font-bold text-highlighted">
              {{ m.name }}
            </h2>
            <p class="mt-1 text-sm text-muted">
              {{ m.note }}
            </p>
            <UIcon
              name="i-lucide-badge-check"
              class="absolute top-7 right-7 size-6 text-primary/60"
            />
          </article>
        </div>

        <div
          v-reveal
          class="reveal mx-auto mt-14 max-w-3xl space-y-5 text-center text-lg leading-relaxed text-toned"
        >
          <p>
            Članstvo u ovim organizacijama potvrđuje našu predanost visokim standardima uzgoja,
            zdravlja i dobrobiti mačaka. Radimo u skladu s međunarodnim pravilnicima, etičkim kodeksom i
            uzgojnim standardima za bengalsku pasminu.
          </p>
          <p>
            Naše mačke potječu iz vrhunskih svjetskih linija, uključujući poznate i priznate
            uzgajivačnice
            <template
              v-for="(b, i) in bloodlines"
              :key="b"
            >
              <strong class="text-primary">{{ b }}</strong>{{ i < bloodlines.length - 2 ? ', ' : i === bloodlines.length - 2 ? ' i ' : '' }}
            </template>. Ponosni smo što gradimo naš uzgoj na kvaliteti, zdravlju i izuzetnom standardu
            ovih prestižnih bloodlineova.
          </p>
        </div>
      </UContainer>
    </section>

    <!-- ZDRAVLJE -->
    <section class="relative overflow-hidden py-24 sm:py-32">
      <div class="glow-gold pointer-events-none absolute -left-40 top-10 size-[32rem] opacity-30" />
      <UContainer class="relative">
        <SectionHeading
          eyebrow="Zdravlje"
          title="U House of Cheetah zdravlje naših mačaka uvijek je na prvom mjestu"
        >
          Svi naši rasplodni mačci i mačke prolaze kompletno genetsko testiranje preko UC Davis
          laboratorija, uključujući PRA-b (Progresivna atrofija retine), PKDef (Nedostatak piruvat
          kinaze) i test boje.
        </SectionHeading>

        <div class="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <article
            v-for="(h, i) in healthChecks"
            :key="h.code"
            v-reveal
            class="reveal rounded-3xl border border-default bg-coal p-7 transition-all duration-500 hover:-translate-y-1 hover:border-accented"
            :style="{ transitionDelay: `${i * 100}ms` }"
          >
            <UIcon
              :name="h.icon"
              class="size-7 text-primary"
            />
            <p class="mt-5 font-display text-3xl font-semibold text-primary">
              {{ h.code }}
            </p>
            <h3 class="mt-1 font-sans text-base font-bold text-highlighted">
              {{ h.title }}
            </h3>
          </article>
        </div>
      </UContainer>
    </section>

    <!-- DETALJI ČINE RAZLIKU -->
    <section class="relative overflow-hidden border-t border-default bg-coal py-24 sm:py-32">
      <div class="bg-rosettes pointer-events-none absolute inset-0 opacity-[0.04]" />
      <UContainer class="relative">
        <SectionHeading
          eyebrow="Naš standard"
          title="Detalji čine razliku"
          center
        />
        <ol class="mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-2">
          <li
            v-for="(d, i) in details"
            :key="i"
            v-reveal
            class="reveal flex gap-5 rounded-3xl border border-default bg-night p-7"
            :style="{ transitionDelay: `${(i % 2) * 100}ms` }"
          >
            <span class="font-display text-4xl leading-none font-semibold text-primary/70">0{{ i + 1 }}</span>
            <p class="leading-relaxed text-toned">
              {{ d }}
            </p>
          </li>
        </ol>
        <p
          v-reveal
          class="reveal mx-auto mt-12 max-w-3xl text-center font-display text-2xl leading-snug text-highlighted italic"
        >
          Svi ovi zdravstveni pregledi i standardi osiguravaju da uzgajamo snažne, zdrave i genetski
          kvalitetne bengalske mačke.
        </p>
      </UContainer>
    </section>

    <ContactBand />
  </div>
</template>
