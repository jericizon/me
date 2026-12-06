<script setup lang="ts">
import { buildPillars } from '~/data/skills'

const spans = [
  'lg:col-span-4 lg:row-span-2',
  'lg:col-span-2',
  'lg:col-span-2',
  'lg:col-span-2 lg:translate-y-8',
  'lg:col-span-3 lg:-translate-y-8',
  'lg:col-span-3',
]
</script>

<template>
  <section
    id="engineering"
    class="scroll-mt-20 overflow-hidden py-20 md:py-28"
    aria-label="Engineering capabilities"
  >
    <AppContainer>
      <div class="capability-chapter grid gap-10 lg:grid-cols-[minmax(260px,0.65fr)_1fr] lg:gap-14">
        <div class="max-w-xl">
          <SectionHeader
            eyebrow="Capabilities"
            title="Systems, not isolated features"
            subtitle="End-to-end engineering across product, backend, frontend, data, quality and AI."
          />
          <p class="mt-5 text-sm leading-relaxed text-text-muted">
            Each capability matters most where it meets another one: AI with validation, payments with reconciliation, interfaces with performance, and deployment with observability.
          </p>
        </div>

        <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:pb-12">
          <StoryReveal
            v-for="(pillar, index) in buildPillars"
            :key="pillar.id"
            :delay="index * 60"
            :y="14"
            :class="spans[index]"
          >
            <article class="flex h-full flex-col gap-4 rounded-2xl border border-surface-border bg-surface/75 p-6 transition-colors hover:border-accent/40">
              <span class="font-mono text-xs tracking-widest text-accent">
                {{ pillar.index }}
              </span>
              <h3 class="font-display text-lg font-bold tracking-tight text-text-primary">
                {{ pillar.title }}
              </h3>
              <p class="text-sm leading-relaxed text-text-secondary">
                {{ pillar.description }}
              </p>
              <div class="mt-auto flex flex-wrap gap-2 pt-2">
                <span
                  v-for="tech in pillar.stack"
                  :key="tech"
                  class="rounded bg-surface-border/50 px-2 py-0.5 font-mono text-xs text-text-secondary"
                >
                  {{ tech }}
                </span>
              </div>
            </article>
          </StoryReveal>
        </div>
      </div>
    </AppContainer>
  </section>
</template>
