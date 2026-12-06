<script setup lang="ts">
const stack = ['GenAI', 'Laravel', 'Vue / Nuxt', 'NestJS', 'AWS']
</script>

<template>
  <section
    id="premise"
    class="relative flex min-h-[100dvh] flex-col justify-center pt-20 md:pt-24"
    aria-label="Introduction"
  >
    <AppContainer>
      <div class="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(340px,0.8fr)] lg:gap-16">
        <div class="flex max-w-3xl flex-col gap-6">
          <p
            v-motion
            :initial="{ opacity: 0, y: 16 }"
            :enter="{ opacity: 1, y: 0, transition: { duration: 500 } }"
            class="font-mono text-xs uppercase tracking-widest text-accent"
          >
            Senior Applied AI & Full-Stack Engineer
          </p>

          <h1
            v-motion
            :initial="{ opacity: 0, y: 24 }"
            :enter="{ opacity: 1, y: 0, transition: { duration: 600, delay: 100 } }"
            class="font-display text-4xl font-bold leading-[1.05] tracking-tight text-text-primary sm:text-6xl lg:text-7xl"
          >
            I build software that survives production.
          </h1>

          <p
            v-motion
            :initial="{ opacity: 0, y: 24 }"
            :enter="{ opacity: 1, y: 0, transition: { duration: 600, delay: 200 } }"
            class="max-w-xl text-lg leading-relaxed text-text-secondary"
          >
            I design, build and operate production web systems, GenAI features, and automation
            from architecture to deployment.
          </p>

          <div
            v-motion
            :initial="{ opacity: 0, y: 24 }"
            :enter="{ opacity: 1, y: 0, transition: { duration: 600, delay: 300 } }"
            class="flex flex-col gap-6 pt-2"
          >
            <ul class="flex flex-wrap gap-2" aria-label="Core stack">
              <li v-for="item in stack" :key="item">
                <BaseBadge variant="surface">{{ item }}</BaseBadge>
              </li>
            </ul>

            <div class="flex flex-wrap items-center gap-3">
              <BaseButton to="/#work" variant="primary">
                View selected work
              </BaseButton>
              <BaseButton to="/#contact" variant="secondary">
                Let's talk
              </BaseButton>
            </div>
          </div>
        </div>

        <div
          v-motion
          :initial="{ opacity: 0, y: 20 }"
          :enter="{ opacity: 1, y: 0, transition: { duration: 650, delay: 350 } }"
          class="lg:justify-self-end"
        >
          <ProductionSystemVisual />
        </div>
      </div>

      <a
        href="#proof"
        class="group mt-14 inline-flex w-fit items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-text-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-base lg:absolute lg:bottom-8 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2"
      >
        <span>Follow the production story</span>
        <span class="transition-transform duration-300 group-hover:translate-y-1" aria-hidden="true">↓</span>
      </a>
    </AppContainer>
  </section>
</template>
