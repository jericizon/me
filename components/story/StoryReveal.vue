<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    delay?: number
    y?: number
    tag?: string
  }>(),
  {
    delay: 0,
    y: 16,
    tag: 'div',
  },
)

const element = ref<HTMLElement | null>(null)
const enhanced = ref(false)
const visible = ref(false)
let observer: IntersectionObserver | null = null

const revealStyle = computed(
  () =>
    ({
      '--reveal-delay': `${props.delay}ms`,
      '--reveal-y': `${props.y}px`,
    }) as Record<string, string>,
)

onMounted(() => {
  if (!element.value) return
  if (window.matchMedia('prefers-reduced-motion: reduce').matches) {
    visible.value = true
    return
  }

  enhanced.value = true
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        visible.value = true
        observer?.disconnect()
        observer = null
      }
    },
    {
      rootMargin: '0px 0px -12% 0px',
      threshold: 0.12,
    },
  )
  observer.observe(element.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <component
    :is="tag"
    ref="element"
    class="story-reveal"
    :class="{ 'is-enhanced': enhanced, 'is-visible': visible }"
    :style="revealStyle"
  >
    <slot />
  </component>
</template>
