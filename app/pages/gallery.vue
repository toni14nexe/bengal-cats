<script setup lang="ts">
/**
 * Photos live in public/gallery/ and are listed in public/gallery/gallery.json
 * ({ kittens: [], females: [], males: [] } – file names relative to /gallery/).
 * The JSON is read in the browser, so new photos only need an upload + JSON edit, no rebuild.
 */
usePageSeo({
  title: 'Galerija',
  description: 'Fotografije bengalskih mačaka uzgajivačnice House of Cheetah iz Vrbovca – bengalski mačići, ženke i mužjaci iz linija Kanpur, Dazzledots i AzanaBengals.'
})

type Category = 'kittens' | 'females' | 'males'
type GalleryJson = Record<Category, string[]>

const tabs: { value: Category, label: string, icon: string }[] = [
  { value: 'kittens', label: 'Mačići', icon: 'i-lucide-cat' },
  { value: 'females', label: 'Ženke', icon: 'i-lucide-venus' },
  { value: 'males', label: 'Mužjaci', icon: 'i-lucide-mars' }
]

const active = ref<Category>('kittens')
const images = ref<GalleryJson>({ kittens: [], females: [], males: [] })
const loading = ref(true)
const failed = ref(false)

onMounted(async () => {
  try {
    const data = await $fetch<Partial<GalleryJson>>('/gallery/gallery.json', { query: { v: Date.now() } })
    images.value = { kittens: data.kittens ?? [], females: data.females ?? [], males: data.males ?? [] }
  } catch (err) {
    console.error('Gallery loading error:', err)
    failed.value = true
  } finally {
    loading.value = false
  }
})

const current = computed(() => images.value[active.value])
const items = computed(() => tabs.map(t => ({
  ...t,
  badge: loading.value ? undefined : { label: String(images.value[t.value].length), color: 'neutral' as const, variant: 'soft' as const }
})))
const activeLabel = computed(() => tabs.find(t => t.value === active.value)!.label.toLowerCase())

// --- lightbox ---------------------------------------------------------------
const lightbox = ref<number | null>(null)
const open = computed({
  get: () => lightbox.value !== null,
  set: (v) => {
    if (!v) lightbox.value = null
  }
})
const step = (d: number) => {
  if (lightbox.value === null || !current.value.length) return
  lightbox.value = (lightbox.value + d + current.value.length) % current.value.length
}

useEventListener('keydown', (e: KeyboardEvent) => {
  if (lightbox.value === null) return
  if (e.key === 'ArrowLeft') step(-1)
  if (e.key === 'ArrowRight') step(1)
})

const stage = ref<HTMLElement | null>(null)
const { direction } = useSwipe(stage, {
  threshold: 40,
  onSwipeEnd() {
    if (direction.value === 'left') step(1)
    if (direction.value === 'right') step(-1)
  }
})

watch(active, () => {
  lightbox.value = null
})
</script>

<template>
  <div>
    <PageHero
      eyebrow="Galerija"
      title="Naši bengalci"
    >
      Mačići, ženke i mužjaci uzgajivačnice House of Cheetah.
    </PageHero>

    <section class="pb-24 sm:pb-32">
      <UContainer>
        <div
          v-reveal
          class="reveal flex justify-center"
        >
          <UTabs
            v-model="active"
            :items="items"
            :content="false"
            size="lg"
            class="w-full max-w-xl"
            :ui="{ list: 'rounded-full bg-coal border border-default p-1.5', indicator: 'rounded-full', trigger: 'rounded-full font-semibold tracking-wide data-[state=active]:text-inverted' }"
          />
        </div>

        <!-- loading -->
        <div
          v-if="loading"
          class="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3"
        >
          <USkeleton
            v-for="n in 6"
            :key="n"
            class="mb-5 w-full rounded-3xl bg-coal"
            :class="n % 2 ? 'h-80' : 'h-60'"
          />
        </div>

        <!-- photos -->
        <Transition
          v-else
          mode="out-in"
          enter-active-class="transition duration-500 ease-out"
          enter-from-class="opacity-0 translate-y-6"
          leave-active-class="transition duration-200 ease-in"
          leave-to-class="opacity-0"
        >
          <div
            v-if="current.length"
            :key="active"
            class="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3"
          >
            <button
              v-for="(src, i) in current"
              :key="src"
              type="button"
              class="img-zoom group relative mb-5 block w-full cursor-zoom-in overflow-hidden rounded-3xl border border-default bg-coal break-inside-avoid focus-visible:outline-2 focus-visible:outline-primary"
              :aria-label="`Otvori fotografiju ${i + 1} od ${current.length}`"
              @click="lightbox = i"
            >
              <img
                :src="`/gallery/${src}`"
                :alt="`House of Cheetah – ${activeLabel}, fotografija ${i + 1}`"
                loading="lazy"
                decoding="async"
                class="w-full"
              >
              <span class="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <UIcon
                name="i-lucide-expand"
                class="absolute right-4 bottom-4 size-6 text-cream opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
            </button>
          </div>

          <!-- empty -->
          <div
            v-else
            :key="`${active}-empty`"
            class="relative mx-auto mt-12 max-w-2xl overflow-hidden rounded-[2rem] border border-default bg-coal px-8 py-16 text-center"
          >
            <div class="bg-rosettes pointer-events-none absolute inset-0 opacity-[0.05]" />
            <span class="relative mx-auto grid size-16 place-items-center rounded-full bg-primary/10 text-primary">
              <UIcon
                name="i-lucide-camera"
                class="size-7"
              />
            </span>
            <p class="relative mt-6 font-display text-2xl text-highlighted">
              {{ failed ? 'Galeriju trenutno nije moguće učitati.' : 'Trenutno nema dostupnih slika!' }}
            </p>
            <p class="relative mx-auto mt-3 max-w-md text-muted">
              Za informacije o dostupnim mačićima i fotografije slobodno nas kontaktirajte.
            </p>
            <UButton
              to="/contact"
              label="Kontakt"
              trailing-icon="i-lucide-arrow-right"
              size="lg"
              class="relative mt-8 px-6 font-bold"
            />
          </div>
        </Transition>
      </UContainer>
    </section>

    <UModal
      v-model:open="open"
      fullscreen
      title="Fotografija"
      description="Pregled fotografije iz galerije"
      :ui="{ content: 'bg-night/95 backdrop-blur-xl divide-none' }"
    >
      <template #content="{ close }">
        <div
          ref="stage"
          class="relative flex h-full flex-col"
        >
          <div class="flex items-center justify-between px-4 py-3 sm:px-6">
            <p class="text-sm font-semibold tracking-[0.2em] text-muted uppercase">
              {{ (lightbox ?? 0) + 1 }} / {{ current.length }}
            </p>
            <UButton
              icon="i-lucide-x"
              color="neutral"
              variant="ghost"
              size="xl"
              aria-label="Zatvori"
              @click="close"
            />
          </div>
          <div class="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-6 sm:px-20">
            <Transition
              mode="out-in"
              enter-active-class="transition duration-300 ease-out"
              enter-from-class="opacity-0 scale-[0.98]"
              leave-active-class="transition duration-150 ease-in"
              leave-to-class="opacity-0"
            >
              <img
                v-if="lightbox !== null"
                :key="lightbox"
                :src="`/gallery/${current[lightbox]}`"
                :alt="`House of Cheetah – ${activeLabel}, fotografija ${lightbox + 1}`"
                class="max-h-full max-w-full rounded-2xl object-contain shadow-2xl"
              >
            </Transition>
            <template v-if="current.length > 1">
              <UButton
                icon="i-lucide-chevron-left"
                color="neutral"
                variant="soft"
                size="xl"
                class="absolute left-2 sm:left-6"
                aria-label="Prethodna fotografija"
                @click="step(-1)"
              />
              <UButton
                icon="i-lucide-chevron-right"
                color="neutral"
                variant="soft"
                size="xl"
                class="absolute right-2 sm:right-6"
                aria-label="Sljedeća fotografija"
                @click="step(1)"
              />
            </template>
          </div>
        </div>
      </template>
    </UModal>
  </div>
</template>
