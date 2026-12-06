import type { BuildPillar, SkillGroup } from '~/types/content'

export const buildPillars: BuildPillar[] = [
  {
    id: 'ai-engineering',
    index: '01',
    title: 'AI Engineering',
    description:
      'Building production GenAI features and AI-assisted automation, from Gemini-powered content generation to structured data extraction, human review and cost-aware workflow controls.',
    stack: ['Gemini', 'Claude', 'OpenAI', 'MCP', 'Agentic Workflows'],
  },
  {
    id: 'product-engineering',
    index: '02',
    title: 'Product Engineering',
    description:
      'Turning complex business requirements into production-ready web applications.',
    stack: ['Laravel', 'NestJS', 'Nuxt', 'Vue', 'TypeScript'],
  },
  {
    id: 'backend-apis',
    index: '03',
    title: 'Backend & APIs',
    description:
      'Scalable REST APIs, authentication and authorization, payment/webhook processing, background jobs and data integrity.',
    stack: ['PHP', 'Laravel', 'Node.js', 'NestJS', 'REST APIs', 'BullMQ'],
  },
  {
    id: 'frontend',
    index: '04',
    title: 'Frontend Engineering',
    description:
      'High-performance, responsive and accessibility-minded interfaces for dashboards, internal tools and client-facing platforms.',
    stack: ['Vue', 'Nuxt', 'Tailwind CSS', 'TypeScript', 'Core Web Vitals'],
  },
  {
    id: 'data-infrastructure',
    index: '05',
    title: 'Data & Cloud Infrastructure',
    description:
      'Reliable architectures designed to run smoothly beyond the local development environment.',
    stack: ['PostgreSQL', 'MySQL', 'AWS', 'Cloudflare', 'Docker', 'Terraform', 'AWS Lambda'],
  },
  {
    id: 'engineering-quality',
    index: '06',
    title: 'Engineering Quality',
    description:
      'Maintainable codebases backed by automated testing, production monitoring, security reviews and performance validation.',
    stack: ['TDD', 'PHPUnit', 'Vitest', 'Playwright', 'Cypress', 'Sentry', 'Datadog'],
  },
]

export const skillGroups: SkillGroup[] = [
  {
    id: 'backend',
    label: 'Backend',
    primary: ['Laravel', 'NestJS'],
    secondary: ['PHP', 'Node.js', 'BullMQ', 'Laravel Queues', 'Redis Queues', 'WebSockets / Socket.io'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    primary: ['Nuxt', 'Vue 3'],
    secondary: ['TypeScript', 'JavaScript', 'Performance Optimization', 'Accessibility'],
  },
  {
    id: 'database',
    label: 'Database',
    primary: ['PostgreSQL'],
    secondary: ['MySQL', 'Redis', 'Full-Text Search'],
  },
  {
    id: 'cloud-devops',
    label: 'Cloud & DevOps',
    primary: ['AWS', 'Cloudflare'],
    secondary: ['Docker', 'Linux', 'CI/CD', 'Terraform', 'AWS Lambda', 'Sentry', 'Datadog'],
  },
  {
    id: 'testing-quality',
    label: 'Testing & Quality',
    primary: ['Playwright', 'Cypress'],
    secondary: ['TDD', 'PHPUnit', 'Vitest', 'Jest', 'Automated Integration Testing'],
  },
  {
    id: 'payments-auth',
    label: 'Payments & Auth',
    primary: ['Stripe', 'Xendit'],
    secondary: ['Payment Webhooks', 'Idempotency', 'Reconciliation', 'JWT', 'OAuth2', 'RBAC', 'Session Auth', 'API Keys'],
  },
  {
    id: 'ui-styling',
    label: 'UI & Styling',
    primary: ['Tailwind CSS'],
    secondary: ['Responsive Design', 'Accessible Systems'],
  },
  {
    id: 'additional',
    label: 'Additional',
    primary: [],
    secondary: ['React', 'WordPress', 'Gatsby', 'GraphQL Data Consumption'],
  },
]
