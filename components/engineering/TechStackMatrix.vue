<script setup lang="ts">
import { skillGroups } from '~/data/skills'
</script>

<template>
  <section class="py-20 md:py-28" aria-label="Technical stack">
    <AppContainer>
      <SectionHeader
        eyebrow="Technical Stack"
        title="Tools as production evidence"
        subtitle="Primary technologies first. Everything else stays quiet."
      />

      <StoryReveal :y="14">
        <dl class="mt-12 overflow-hidden rounded-2xl border border-surface-border bg-surface/45">
          <div
            v-for="group in skillGroups"
            :key="group.id"
            class="grid grid-cols-1 gap-3 border-b border-surface-border px-5 py-5 last:border-b-0 sm:grid-cols-[190px_1fr] sm:items-start md:px-7"
          >
            <dt class="pt-1 font-mono text-xs uppercase tracking-[0.2em] text-text-muted">
              {{ group.label }}
            </dt>
            <dd class="flex flex-wrap items-center gap-x-2 gap-y-2">
              <span
                v-for="tech in group.primary"
                :key="tech"
                class="rounded-md border border-accent/40 bg-accent-dim px-2.5 py-1 font-mono text-xs font-medium text-text-primary"
              >
                {{ tech }}
              </span>
              <span
                v-if="group.primary.length && group.secondary.length"
                class="hidden h-px w-6 bg-surface-border sm:block"
                aria-hidden="true"
              />
              <span
                v-for="tech in group.secondary"
                :key="tech"
                class="rounded-md px-1.5 py-1 font-mono text-xs text-text-muted"
              >
                {{ tech }}
              </span>
            </dd>
          </div>
        </dl>
      </StoryReveal>
    </AppContainer>
  </section>
</template>
