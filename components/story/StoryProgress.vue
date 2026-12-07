<script setup lang="ts">
import { storyChapters } from '~/data/story'

const activeChapter = ref(storyChapters[0].id)
let observer: IntersectionObserver | null = null
const ratios = new Map<string, number>()

const activeIndex = computed(() => {
  const index = storyChapters.findIndex((chapter) => chapter.id === activeChapter.value)
  return index < 0 ? 0 : index
})

const progressWidth = computed(
  () => `${((activeIndex.value + 1) / storyChapters.length) * 100}%`,
)

const activeChapterMeta = computed(
  () => storyChapters[activeIndex.value] ?? storyChapters[0],
)

onMounted(() => {
  const sections = storyChapters
    .map((chapter) => document.getElementById(chapter.id))
    .filter((section): section is HTMLElement => Boolean(section))

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) ratios.set(entry.target.id, entry.intersectionRatio)
        else ratios.delete(entry.target.id)
      })
      const visible = [...ratios.entries()].sort((a, b) => b[1] - a[1])[0]
      if (visible?.[0]) activeChapter.value = visible[0]
    },
    {
      rootMargin: '-30% 0px -55% 0px',
      threshold: [0, 0.1, 0.4],
    },
  )

  sections.forEach((section) => observer?.observe(section))
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <div
    class="story-progress fixed inset-x-0 bottom-0 z-30 h-0.5 bg-surface-border/60 2xl:hidden"
    aria-hidden="true"
  >
    <div
      class="h-full bg-accent transition-[width] duration-300 ease-out"
      :style="{ width: progressWidth }"
    />
  </div>

  <aside
    class="story-progress fixed right-5 top-1/2 z-20 hidden -translate-y-1/2 2xl:block"
    aria-label="Portfolio story progress"
  >
    <div class="flex flex-col items-center gap-3">
      <span
        class="font-mono text-[10px] uppercase tracking-[0.2em] text-accent"
        aria-live="polite"
      >
        {{ activeChapterMeta.label }}
      </span>
      <div class="relative h-40 w-px overflow-hidden rounded-full bg-surface-border" aria-hidden="true">
        <div
          class="absolute left-0 top-0 w-full bg-accent transition-[height] duration-300 ease-out"
          :style="{ height: progressWidth }"
        />
      </div>
      <span class="font-mono text-[10px] tracking-widest text-text-muted" aria-hidden="true">
        {{ activeChapterMeta.index }}
      </span>
    </div>
  </aside>
</template>
