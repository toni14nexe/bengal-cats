<script setup lang="ts">
/**
 * Responsive image from public/images (built by `npm run images`):
 * <name>-800.webp for phones, <name>.webp (max 1600 px) for larger screens.
 */
const sizesByName: Record<string, [number, number]> = {
  'hero-bengal': [1600, 1068],
  'macic-s-lopticom': [1080, 625],
  'o-nama': [1068, 1600],
  'kontakt': [1359, 904],
  'bengalac-igra': [1032, 1066],
  'bengalski-macic': [1067, 1600]
}

const props = withDefaults(defineProps<{
  name: string
  alt: string
  sizes?: string
  eager?: boolean
}>(), {
  sizes: '(min-width: 1024px) 50vw, 100vw',
  eager: false
})

const srcset = computed(() => `/images/${props.name}-800.webp 800w, /images/${props.name}.webp 1600w`)
const dims = computed(() => sizesByName[props.name] ?? [1600, 1067])
</script>

<template>
  <img
    :src="`/images/${name}.webp`"
    :srcset="srcset"
    :sizes="sizes"
    :alt="alt"
    :width="dims[0]"
    :height="dims[1]"
    :loading="eager ? 'eager' : 'lazy'"
    :fetchpriority="eager ? 'high' : undefined"
    decoding="async"
  >
</template>
