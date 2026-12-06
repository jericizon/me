<script setup lang="ts">
import { philosophies } from '~/data/philosophy'
</script>

<template>
  <section
    class="border-y border-surface-border bg-surface/40 py-20 md:py-28"
    aria-label="Engineering philosophy"
  >
    <AppContainer>
      <div class="grid gap-10 lg:grid-cols-[minmax(280px,0.7fr)_1fr] lg:gap-16">
        <div class="flex max-w-3xl flex-col gap-4">
          <span class="font-mono text-xs uppercase tracking-widest text-accent">
            Engineering Philosophy
          </span>
          <h2 class="font-display text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            I don't just write features.
          </h2>
          <p class="text-lg leading-relaxed text-text-secondary">
            I think about the system around them.
          </p>
        </div>

        <ol class="flex flex-col border-l border-surface-border">
          <StoryReveal
            v-for="(item, index) in philosophies"
            :key="item.index"
            tag="li"
            :delay="index * 70"
            :y="10"
          >
            <article
              class="relative flex flex-col gap-3 py-6 pl-8"
              :class="index % 2 ? 'lg:ml-10' : ''"
            >
              <span class="absolute left-0 top-8 h-px w-6 bg-accent" aria-hidden="true" />
              <span class="font-mono text-xs tracking-widest text-text-muted">
                {{ item.index }}
              </span>
              <h3 class="font-display text-xl font-bold tracking-tight text-text-primary">
                {{ item.title }}
              </h3>
              <p class="max-w-2xl text-sm leading-relaxed text-text-secondary">
                {{ item.description }}
              </p>
            </article>
          </StoryReveal>
        </ol>
      </div>
    </AppContainer>
  </section>
</template>
