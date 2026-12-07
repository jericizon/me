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

  <nav
    class="story-progress fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 2xl:block"
    aria-label="Portfolio story progress"
  >
    <ol class="flex flex-col items-end gap-1">
      <li v-for="chapter in storyChapters" :key="chapter.id">
        <NuxtLink
          :to="`/#${chapter.id}`"
          class="group flex min-h-[44px] items-center justify-end gap-2 rounded-md px-2 text-right transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base"
          :class="activeChapter === chapter.id ? 'text-accent' : 'text-text-muted hover:text-text-secondary'"
          :aria-current="activeChapter === chapter.id ? 'location' : undefined"
        >
          <span
            class="text-[10px] font-medium uppercase tracking-[0.2em] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
            :class="activeChapter === chapter.id ? 'opacity-100' : ''"
          >
            {{ chapter.label }}
          </span>
          <span class="font-mono text-[10px] tracking-widest">
            {{ chapter.index }}
          </span>
          <span
            class="h-px transition-all duration-300"
            :class="activeChapter === chapter.id ? 'w-8 bg-accent' : 'w-4 bg-text-muted/50 group-hover:bg-text-secondary'"
            aria-hidden="true"
          />
        </NuxtLink>
      </li>
    </ol>
  </nav>
</template>
