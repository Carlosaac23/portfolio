import { ArrowUpRight } from 'lucide-react';

import type { Project } from '@/types/project';

export default function ProjectCard({
  name,
  description,
  technologies,
  demoUrl,
  repositoryUrl,
}: Project) {
  return (
    <li className="relative flex items-start justify-between gap-4 py-4 sm:gap-6">
      <div className="min-w-0 space-y-1">
        <h3 className="text-lg leading-tight md:text-xl">
          <a
            className="inline-flex items-center gap-1 underline-offset-4 after:absolute after:inset-0 hover:underline focus-visible:underline focus-visible:outline-none focus-visible:after:rounded-sm focus-visible:after:outline-2 focus-visible:after:outline-offset-2"
            href={repositoryUrl}
            aria-label={`${name} on GitHub`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {name}
            <span aria-hidden="true" className="project-link-arrow inline-flex shrink-0">
              <ArrowUpRight className="size-3.5" />
            </span>
          </a>
        </h3>
        <p className="text-base leading-relaxed text-pretty md:max-w-[58ch] md:text-lg">
          {description}
        </p>
        {technologies.length > 0 && (
          <p className="text-sm leading-normal text-neutral-600 dark:text-neutral-400">
            {technologies.join(', ')}
          </p>
        )}
        {demoUrl && (
          <a
            className="relative z-10 inline-flex min-h-6 items-center gap-0.5 rounded-sm text-sm text-neutral-600 underline underline-offset-4 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 dark:text-neutral-400 dark:hover:text-neutral-100"
            href={demoUrl}
            aria-label={`Live demo of ${name}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Live demo
            <span aria-hidden="true" className="project-link-arrow inline-flex shrink-0">
              <ArrowUpRight className="size-3.5" />
            </span>
          </a>
        )}
      </div>
    </li>
  );
}
