<script setup lang="ts">
const stages = [
  { label: 'Input', detail: 'product constraints' },
  { label: 'AI / Backend', detail: 'orchestrated workflow' },
  { label: 'Validation', detail: 'review + tests' },
  { label: 'Production', detail: 'operated release' },
]
</script>

<template>
  <div class="production-system-visual relative overflow-hidden rounded-2xl border border-surface-border bg-surface/70 p-5 shadow-2xl shadow-black/10 backdrop-blur">
    <div class="mb-5 flex items-center justify-between gap-4">
      <div>
        <p class="font-mono text-[10px] uppercase tracking-[0.24em] text-accent">Production path</p>
        <p class="mt-1 text-sm text-text-secondary">How ideas become reliable software</p>
      </div>
      <span class="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-text-primary">
        live system
      </span>
    </div>

    <ol class="relative grid gap-3">
      <li
        v-for="(stage, index) in stages"
        :key="stage.label"
        class="relative flex items-center gap-3 rounded-xl border border-surface-border/80 bg-base/80 px-4 py-3"
      >
        <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/10 font-mono text-[10px] text-text-secondary">
          {{ String(index + 1).padStart(2, '0') }}
        </span>
        <span class="min-w-0 flex-1">
          <span class="block text-sm font-semibold text-text-primary">{{ stage.label }}</span>
          <span class="block truncate text-xs text-text-muted">{{ stage.detail }}</span>
        </span>
        <span class="h-2 w-2 rounded-full bg-accent/70" aria-hidden="true" />
        <span
          v-if="index < stages.length - 1"
          class="flow-line absolute -bottom-3 left-8 h-3 w-px bg-accent/30"
          aria-hidden="true"
        />
      </li>
    </ol>

    <div class="mt-5 grid grid-cols-3 gap-2 border-t border-surface-border pt-4" aria-hidden="true">
      <span class="h-1 rounded-full bg-accent/70" />
      <span class="h-1 rounded-full bg-surface-border" />
      <span class="h-1 rounded-full bg-surface-border" />
    </div>
  </div>
</template>

<style scoped>
.flow-line::after {
  content: '';
  position: absolute;
  left: -1.5px;
  top: 0;
  width: 4px;
  height: 4px;
  border-radius: 9999px;
  background: rgb(var(--color-accent));
  opacity: 0;
  animation: flow-pulse 2.8s ease-in-out infinite;
}

@keyframes flow-pulse {
  0%,
  100% {
    opacity: 0;
    transform: translateY(0);
  }
  35% {
    opacity: 1;
  }
  70% {
    opacity: 0;
    transform: translateY(8px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .flow-line::after {
    animation: none;
  }
}
</style>
