<script setup lang="ts">
const metrics = [
  { value: `${yearsSince(CAREER_START)}+`, label: 'Years Engineering', context: 'shipping production systems' },
  { value: `${yearsSince(LARAVEL_START)}+`, label: 'Years Laravel', context: 'backend product platforms' },
  { value: `${yearsSince(VUE_START)}+`, label: 'Years Vue / Nuxt', context: 'interfaces and SSR apps' },
  { value: '26k+', label: 'Product Users', context: 'peak monthly on ExpresswayPH' },
]
</script>

<template>
  <section id="proof" aria-label="Experience metrics" class="scroll-mt-20 border-y border-surface-border">
    <AppContainer>
      <div class="py-10 md:py-12">
        <p class="mb-6 font-mono text-xs uppercase tracking-[0.24em] text-accent">
          Proof before claims
        </p>
        <dl class="grid grid-cols-1 gap-px overflow-hidden rounded-xl bg-surface-border/60 sm:grid-cols-2 lg:grid-cols-4">
          <StoryReveal
            v-for="(metric, index) in metrics"
            :key="metric.label"
            :delay="index * 80"
            :y="12"
          >
            <div class="flex h-full flex-col gap-2 bg-base px-6 py-7">
              <dd class="order-first font-display text-4xl font-bold tracking-tight text-text-primary md:text-5xl">
                {{ metric.value }}
              </dd>
              <dt class="font-mono text-xs uppercase tracking-widest text-text-muted">
                {{ metric.label }}
              </dt>
              <p class="text-sm leading-relaxed text-text-secondary">{{ metric.context }}</p>
            </div>
          </StoryReveal>
        </dl>
      </div>
    </AppContainer>
  </section>
</template>
