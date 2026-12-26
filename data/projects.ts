import type { Project } from '@/types/project';

export const projects: readonly Project[] = [
  {
    name: 'Stoic-API',
    description: 'A REST API that serves Stoic quotes by philosopher or at random.',
    repositoryUrl: 'https://github.com/Carlosaac23/stoic-API',
    demoUrl: 'https://stoic-api-red.vercel.app/',
    technologies: ['TypeScript', 'Next.js', 'PostgreSQL'],
  },
  {
    name: 'APV',
    description:
      'A web app for managing veterinary patients and keeping their records in one place.',
    repositoryUrl: 'https://github.com/Carlosaac23/APV-frontend',
    demoUrl: 'https://apv-frontend.carlosaac232001.workers.dev/',
    technologies: ['Vite', 'Tailwind CSS', 'MongoDB'],
  },
  {
    name: 'Genkey-cli',
    description: 'A CLI that generates secret keys and UUIDs and copies them to the clipboard.',
    repositoryUrl: 'https://github.com/Carlosaac23/genkey-cli',
    demoUrl: 'https://www.genkey-cli.site/',
    technologies: ['TypeScript', 'Node.js', 'Clipboardy'],
  },
];
