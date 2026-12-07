<script setup lang="ts">
import type { Project } from '~/types/project'

const props = defineProps<{
  project: Project
  index: number
}>()

const emit = defineEmits<{
  (e: 'select', id: string): void
}>()

const withBasePath = useBasePath()
const chapterNumber = computed(() => String(props.index + 1).padStart(2, '0'))
const firstOutcome = computed(() => props.project.caseStudy.outcomes[0])
const alternate = computed(() => props.index % 2 === 1)
</script>

<template>
  <StoryReveal :delay="index * 70" :y="18">
    <article
      class="project-story-panel overflow-hidden rounded-2xl border border-surface-border bg-surface/60"
      :aria-labelledby="`project-story-${project.id}`"
    >
      <div class="grid gap-0 lg:grid-cols-[minmax(0,0.95fr)_minmax(340px,1.05fr)]">
        <div
          class="relative flex min-h-64 items-center justify-center overflow-hidden border-b border-surface-border bg-base/50 p-5 md:p-6 lg:border-b-0 lg:p-8"
          :class="alternate ? 'lg:order-2 lg:border-l' : 'lg:border-r'"
        >
          <img
            v-if="project.image"
            :src="withBasePath(project.image)"
            :alt="`${project.title} product interface`"
            class="aspect-video w-full max-w-full rounded-lg border border-surface-border object-contain shadow-2xl shadow-black/10"
            loading="lazy"
          >
          <div class="absolute bottom-4 left-4 rounded-full border border-surface-border bg-base/85 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-text-secondary backdrop-blur">
            {{ project.positioning }} · {{ project.year }}
          </div>
        </div>

        <div class="flex flex-col gap-6 p-6 md:p-8 lg:p-10" :class="alternate ? 'lg:order-1' : ''">
          <div class="flex items-start justify-between gap-4">
            <div>
              <p class="font-mono text-xs uppercase tracking-[0.24em] text-accent">
                Production story {{ chapterNumber }}
              </p>
              <h3
                :id="`project-story-${project.id}`"
                class="mt-3 font-display text-3xl font-bold tracking-tight text-text-primary md:text-4xl"
              >
                {{ project.title }}
              </h3>
            </div>
            <span class="hidden rounded-full border border-accent/25 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-accent sm:block">
              {{ chapterNumber }}
            </span>
          </div>

          <p class="max-w-2xl leading-relaxed text-text-secondary">
            {{ project.description }}
          </p>

          <div class="grid gap-4 sm:grid-cols-2">
            <div v-if="project.metric" class="rounded-xl border border-surface-border bg-base/70 p-4">
              <p class="font-display text-3xl font-bold tracking-tight text-text-primary">{{ project.metric.value }}</p>
              <p class="mt-1 font-mono text-[10px] uppercase tracking-widest text-text-muted">{{ project.metric.label }}</p>
            </div>
            <div v-if="firstOutcome" class="rounded-xl border border-surface-border bg-base/70 p-4">
              <p class="font-mono text-[10px] uppercase tracking-widest text-accent">Outcome</p>
              <p class="mt-2 text-sm leading-relaxed text-text-secondary">{{ firstOutcome }}</p>
            </div>
          </div>

          <div class="rounded-xl border border-surface-border bg-base/70 p-4">
            <p class="mb-3 font-mono text-[10px] uppercase tracking-widest text-text-muted">Architecture path</p>
            <ol class="flex flex-wrap items-center gap-x-2 gap-y-2" aria-label="Compact architecture flow">
              <template v-for="(node, nodeIndex) in project.architecture" :key="node.id">
                <li class="inline-flex items-center gap-2 rounded-full border border-surface-border bg-surface px-3 py-1.5">
                  <span class="font-mono text-[9px] text-accent">{{ String(nodeIndex + 1).padStart(2, '0') }}</span>
                  <span class="text-xs font-medium text-text-primary">{{ node.label }}</span>
                </li>
                <li v-if="nodeIndex < project.architecture.length - 1" class="text-accent" aria-hidden="true">→</li>
              </template>
            </ol>
          </div>

          <div class="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <ul class="flex flex-wrap gap-2" aria-label="Technology stack">
              <li v-for="item in project.stack.slice(0, 5)" :key="item">
                <BaseBadge variant="surface">{{ item }}</BaseBadge>
              </li>
            </ul>
            <button
              type="button"
              class="inline-flex min-h-[44px] items-center gap-2 self-start rounded-md font-medium text-accent transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base sm:self-auto"
              @click="emit('select', project.id)"
            >
              View full case study
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  </StoryReveal>
</template>
