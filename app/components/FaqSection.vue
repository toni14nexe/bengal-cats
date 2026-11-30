<script setup lang="ts">
import { faq } from '~/utils/site'

const items = faq.map((f, i) => ({ label: f.question, content: f.answer, value: String(i) }))
</script>

<template>
  <section
    id="cesta-pitanja"
    class="relative overflow-hidden border-t border-default py-24 sm:py-32"
  >
    <div class="glow-gold pointer-events-none absolute -top-40 -left-40 size-[30rem] opacity-25" />
    <UContainer class="relative grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
      <SectionHeading
        eyebrow="Česta pitanja"
        title="Sve što vas zanima o našim bengalcima"
      >
        Kratki odgovori na pitanja koja nam budući vlasnici najčešće postavljaju.
      </SectionHeading>

      <!-- Answers stay in the HTML when collapsed so search engines and AI crawlers can read them. -->
      <UAccordion
        v-reveal
        :items="items"
        type="multiple"
        :unmount-on-hide="false"
        class="reveal"
        :ui="{
          item: 'border-default',
          trigger: 'py-5 text-left text-lg font-semibold text-highlighted hover:text-primary',
          trailingIcon: 'text-primary',
          body: 'pb-6 text-base leading-relaxed text-toned'
        }"
      />
    </UContainer>
  </section>
</template>
