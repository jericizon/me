import { existsSync, readFileSync } from 'node:fs'

const failures = []

const assertFileIncludes = (path, needle) => {
  if (!existsSync(path)) {
    failures.push(`${path}: file missing (needed for ${JSON.stringify(needle)})`)
    return
  }
  const text = readFileSync(path, 'utf8')
  if (!text.includes(needle)) {
    failures.push(`${path}: missing ${JSON.stringify(needle)}`)
  }
}

const assertFileExcludes = (path, needle) => {
  if (!existsSync(path)) {
    failures.push(`${path}: file missing (needed for exclusion ${JSON.stringify(needle)})`)
    return
  }
  const text = readFileSync(path, 'utf8')
  if (text.includes(needle)) {
    failures.push(`${path}: unexpectedly contains ${JSON.stringify(needle)}`)
  }
}

const assertGeneratedIncludes = (needle) => {
  const path = '.output/public/index.html'
  if (!existsSync(path)) {
    failures.push(`${path}: generated homepage missing; run pnpm run generate`)
    return
  }
  const text = readFileSync(path, 'utf8')
  if (!text.includes(needle)) {
    failures.push(`${path}: missing ${JSON.stringify(needle)}`)
  }
}

const assertMobileNavOutsideHeader = (path) => {
  if (!existsSync(path)) {
    failures.push(`${path}: file missing (needed for mobile nav structure)`)
    return
  }
  const text = readFileSync(path, 'utf8')
  const headerClose = text.indexOf('</header>')
  const mobileNav = text.indexOf('id="mobile-nav"')
  if (headerClose === -1 || mobileNav === -1 || mobileNav < headerClose) {
    failures.push(`${path}: mobile nav must render outside the backdrop-filtered header`)
  }
}

assertFileIncludes('data/story.ts', "id: 'premise'")
assertFileIncludes('data/story.ts', "id: 'contact'")
assertFileIncludes('components/story/StoryProgress.vue', 'storyChapters')
assertFileIncludes('components/story/StoryReveal.vue', 'IntersectionObserver')
assertFileIncludes('components/story/StoryReveal.vue', 'prefers-reduced-motion')
assertFileIncludes('pages/index.vue', '<StoryProgress')
assertGeneratedIncludes('id="premise"')
assertGeneratedIncludes('id="proof"')
assertGeneratedIncludes('id="workflow"')
assertGeneratedIncludes('story-progress')
assertFileIncludes('components/hero/ProductionSystemVisual.vue', 'aria-hidden')
assertGeneratedIncludes('production-system-visual')
assertGeneratedIncludes('Follow the production story')
assertGeneratedIncludes('Proof before claims')
assertFileIncludes('components/work/ProjectStoryPanel.vue', 'project-story-panel')
assertGeneratedIncludes('project-story-panel')
assertGeneratedIncludes('ExpresswayPH')
assertGeneratedIncludes('LunchOnline')
assertGeneratedIncludes('View full case study')
assertGeneratedIncludes('Systems, not isolated features')
assertGeneratedIncludes('capability-chapter')
assertGeneratedIncludes('ownership-journey')
assertGeneratedIncludes('workflow-pipeline')
assertGeneratedIncludes('Start the next build')
assertFileExcludes('components/story/StoryProgress.vue', '<NuxtLink')
assertFileIncludes('components/story/StoryProgress.vue', 'aria-live')
assertFileIncludes('components/engineering/WhatIBuild.vue', 'xl:grid-cols')
assertFileExcludes('components/engineering/EngineeringPhilosophy.vue', 'lg:ml-10')
assertFileIncludes('components/engineering/ExperienceTimeline.vue', 'left-[-1px] w-0.5')
assertFileIncludes('components/work/ProjectStoryPanel.vue', 'object-contain')
assertFileExcludes('components/work/ProjectStoryPanel.vue', 'h-full w-full object-cover')
assertFileIncludes('components/ui/BaseBadge.vue', 'animate-ping')
assertFileIncludes('components/ui/BaseBadge.vue', 'motion-reduce:animate-none')
assertFileExcludes('components/work/ProjectStoryPanel.vue', 'Architecture path')
assertFileExcludes('components/work/ProjectStoryPanel.vue', 'sm:grid-cols-2')
assertFileIncludes('components/work/ProjectStoryPanel.vue', 'proofLine')
assertFileIncludes('components/work/ProjectStoryPanel.vue', 'project.stack.slice(0, 3)')
assertFileIncludes('assets/css/tailwind.css', 'opacity 240ms ease')
assertFileIncludes('assets/css/tailwind.css', 'transform 240ms cubic-bezier')
assertFileIncludes('components/story/StoryReveal.vue', "rootMargin: '0px 0px -4% 0px'")
assertFileIncludes('components/story/StoryReveal.vue', 'threshold: 0.05')
assertFileExcludes('components/engineering/WhatIBuild.vue', 'index * 60')
assertFileExcludes('components/engineering/ExperienceTimeline.vue', 'index * 70')
assertFileExcludes('data/philosophy.ts', 'Windsurf')
assertFileIncludes('data/philosophy.ts', 'Devin')
assertFileIncludes('data/experience.ts', 'OFFEO / Imaginary Ones / Bubio.ai')
assertFileIncludes('data/experience.ts', 'Singapore-based startup company')
assertFileExcludes('data/experience.ts', "company: 'Imaginary Ones | Bubio.ai'")
assertFileIncludes('data/resume.ts', 'OFFEO / Imaginary Ones / Bubio.ai')
assertFileIncludes('data/resume.ts', 'Singapore-based startup company')
assertFileIncludes('data/resume.ts', 'additional startup ventures')
assertFileIncludes('data/resume.ts', 'Built full-stack features with Nuxt.js and React')
assertFileIncludes('data/resume.ts', "'Nuxt.js', 'React'")
assertFileExcludes('data/resume.ts', "company: 'Imaginary Ones | Bubio.ai'")
assertFileIncludes('nuxt.config.ts', "href: '/me/favicon.ico'")
assertFileIncludes('package.json', 'gh-pages -d .output/public --nojekyll')
assertFileIncludes('components/layout/AppNavbar.vue', 'fixed inset-x-0 top-16 bottom-0')
assertFileIncludes('components/layout/AppNavbar.vue', 'overflow-y-auto')
assertFileIncludes('components/layout/AppNavbar.vue', "matchMedia('(min-width: 1024px)')")
assertFileIncludes('components/layout/AppNavbar.vue', "addEventListener('change', closeOnDesktop)")
assertMobileNavOutsideHeader('components/layout/AppNavbar.vue')

if (failures.length) {
  console.error('storytelling verification failed:')
  for (const failure of failures) console.error(`- ${failure}`)
  process.exit(1)
}

console.log('storytelling verification PASS')
