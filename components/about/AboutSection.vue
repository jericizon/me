<template>
  <section
    id="about"
    class="scroll-mt-20 py-20 md:py-28"
    aria-label="About Jeric Izon"
  >
    <AppContainer>
      <div class="grid gap-10 lg:grid-cols-[280px_1fr]">
        <StoryReveal :y="12">
          <SectionHeader eyebrow="About" title="A little about me" />
        </StoryReveal>

        <StoryReveal :delay="90" :y="12">
          <div class="flex max-w-2xl flex-col gap-5 text-base leading-relaxed text-text-secondary">
            <p>
              I'm a full-stack engineer based in the Philippines with more than a
              decade of experience building web applications and business systems.
            </p>
            <p>
              My strongest background is in Laravel and Vue/Nuxt, but my work
              increasingly spans Node/NestJS, PostgreSQL, AWS and modern cloud
              infrastructure.
            </p>
            <p>
              Over the years I've worked on everything from internal tools and
              administrative systems to customer-facing products and independent
              applications.
            </p>
            <p class="font-medium text-text-primary">
              I enjoy the difficult part: turning messy requirements into software
              that actually works.
            </p>
          </div>
        </StoryReveal>
      </div>
    </AppContainer>
  </section>
</template>
