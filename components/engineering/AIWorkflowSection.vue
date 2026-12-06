<script setup lang="ts">
import { aiTools, aiWorkflowStatement, aiWorkflowSteps } from '~/data/philosophy'
</script>

<template>
  <section
    id="workflow"
    class="workflow-pipeline scroll-mt-20 border-t border-surface-border bg-surface/40 py-20 md:py-28"
    aria-label="AI-assisted engineering workflow"
  >
    <AppContainer>
      <SectionHeader
        eyebrow="Modern Workflow"
        title="AI-assisted engineering"
        :subtitle="aiWorkflowStatement"
      />

      <div class="mt-12 grid gap-10 lg:grid-cols-[1fr_280px]">
        <ol class="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <span class="absolute left-0 right-0 top-6 hidden h-px bg-surface-border lg:block" aria-hidden="true" />
          <StoryReveal
            v-for="(step, index) in aiWorkflowSteps"
            :key="step.index"
            tag="li"
            :delay="index * 55"
            :y="12"
            class="relative flex flex-col gap-2 rounded-lg border border-surface-border bg-base p-4"
          >
            <span class="absolute -top-1.5 left-5 h-3 w-3 rounded-full border-2 border-accent bg-base pipeline-dot" aria-hidden="true" />
            <div class="flex items-center gap-2 pt-2">
              <span class="font-mono text-xs tracking-widest text-accent">
                {{ step.index }}
              </span>
              <span class="font-mono text-xs font-medium uppercase tracking-wider text-text-primary">
                {{ step.label }}
              </span>
            </div>
            <p class="text-xs leading-relaxed text-text-secondary">
              {{ step.description }}
            </p>
          </StoryReveal>
        </ol>

        <StoryReveal :delay="160" :y="12">
          <div class="flex h-full flex-col gap-4 rounded-xl border border-accent/25 bg-base/80 p-5">
            <h3 class="font-mono text-xs uppercase tracking-widest text-text-muted">
              Toolset
            </h3>
            <ul class="flex flex-wrap gap-2 lg:flex-col lg:items-start">
              <li v-for="tool in aiTools" :key="tool">
                <BaseBadge variant="surface">{{ tool }}</BaseBadge>
              </li>
            </ul>
            <p class="text-xs leading-relaxed text-text-muted">
              AI accelerates research, boilerplate and edge-case test authoring.
              Architecture, security and runtime correctness stay under human ownership.
            </p>
          </div>
        </StoryReveal>
      </div>
    </AppContainer>
  </section>
</template>

<style scoped>
.pipeline-dot {
  animation: pipeline-pulse 2.4s ease-in-out infinite;
}

@keyframes pipeline-pulse {
  0%,
  100% {
    opacity: 0.55;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.15);
  }
}

@media (prefers-reduced-motion: reduce) {
  .pipeline-dot {
    animation: none;
  }
}
</style>
