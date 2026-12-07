import type { Experience } from '~/types/content'

export const experiences: Experience[] = [
  {
    id: 'cloudstaff',
    role: 'Senior Software Engineer',
    company: 'Cloudstaff',
    period: 'Apr 2024 - Nov 2026',
    summary:
      'SLA-driven Laravel systems for a confidential Australian client across AWS, Azure, Kinsta and Ploi.',
    highlights: [
      'Developed and maintained SLA-driven Laravel systems, upholding 99.9% uptime',
      'Delivered high-priority features across multiple projects under tight timelines',
      'Integrated Next.js and Gatsby frontends with decoupled Laravel REST APIs and asynchronous queue pipelines',
      'Implemented client-requested accessibility, database full-text search and performance improvements across SLA-backed platforms',
      'Managed infrastructure deployments on AWS, Azure, Kinsta and Ploi',
      'Applied AI-assisted engineering workflows (Claude Code, Codex, MCP)',
    ],
    stack: ['Laravel', 'AWS', 'Azure', 'Vue.js', 'Next.js', 'Gatsby'],
  },
  {
    id: 'offeo-ventures',
    role: 'Senior Software Engineer, Backend & Full-Stack',
    company: 'OFFEO / Imaginary Ones / Bubio.ai',
    period: '2018 - 2024',
    summary:
      'Founding engineer within a Singapore-based startup company, scaling OFFEO while taking on additional startup ventures including Imaginary Ones and Bubio.ai.',
    highlights: [
      'Built OFFEO\'s backend and frontend from the ground up, promoted to Senior in 2020',
      'Architected a distributed rendering/export engine (Node.js, FFmpeg, Laravel queues, Redis, S3)',
      'Maintained and scaled the mature OFFEO platform while new venture products were developed in parallel',
      'Architected NestJS, Node.js and Supabase backends for Imaginary Ones and Bubio.ai',
      'Implemented Supabase RLS, Edge Functions and Redis caching for multi-tenant data isolation',
      'Defined AWS infrastructure with Terraform and shipped Nuxt/React features through Dockerized CI/CD',
    ],
    stack: ['Laravel', 'Node.js', 'NestJS', 'Vue', 'Nuxt', 'React', 'FFmpeg', 'Supabase', 'PostgreSQL', 'Redis', 'AWS', 'Docker', 'Terraform'],
  },
]
