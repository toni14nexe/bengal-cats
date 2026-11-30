/**
 * v-reveal / v-reveal.instant
 *
 * The element must already carry a static `reveal`/`reveal-left`/`reveal-right` class
 * (plus an optional inline `transition-delay`) so server and client render identically -
 * this directive only ever toggles `reveal-visible` after mount, which happens after
 * hydration, so it can never cause a hydration mismatch.
 *
 * - `v-reveal`: reveals once the element scrolls into view (IntersectionObserver).
 * - `v-reveal.instant`: reveals right after mount, for above-the-fold content like the header/hero.
 */
export default defineNuxtPlugin((nuxtApp) => {
  let observer: IntersectionObserver | undefined

  if (import.meta.client) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('reveal-visible')
          observer?.unobserve(entry.target)
        }
      },
      { threshold: 0.1 }
    )
  }

  nuxtApp.vueApp.directive('reveal', {
    mounted(el: HTMLElement, binding) {
      if (binding.modifiers.instant) {
        el.classList.add('reveal-visible')
      } else {
        observer?.observe(el)
      }
    },
    unmounted(el: HTMLElement) {
      observer?.unobserve(el)
    }
  })
})
