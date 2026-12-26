import type { Project } from '@/types/project';

export const projects: readonly Project[] = [
  {
    name: 'Stoic-API',
    description: 'A REST API that serves quotes from Stoic philosophers.',
    repositoryUrl: 'https://github.com/Carlosaac23/stoic-API',
    demoUrl: 'https://stoic-api-red.vercel.app/',
    technologies: ['TypeScript', 'Next.js', 'PostgreSQL'],
  },
  {
    name: 'APV',
    description: 'A web interface for managing veterinary patients and their records.',
    repositoryUrl: 'https://github.com/Carlosaac23/APV-frontend',
    demoUrl: 'https://apv-frontend.carlosaac232001.workers.dev/',
    technologies: ['Vite', 'Tailwind CSS', 'MongoDB'],
  },
  {
    name: 'Genkey-cli',
    description: 'A command-line tool for generating secret keys and UUIDs.',
    repositoryUrl: 'https://github.com/Carlosaac23/genkey-cli',
    demoUrl: 'https://www.genkey-cli.site/',
    technologies: ['TypeScript', 'Node.js', 'Clipboardy'],
  },
];
