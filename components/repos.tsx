import type { Project } from '@/types/project';

import ProjectCard from '@/components/project-card';

type ReposProps = { projects: readonly Project[] };

export default function Repos({ projects }: ReposProps) {
  if (projects.length === 0) return null;

  return (
    <section className="mt-10" aria-labelledby="projects-heading">
      <h2 id="projects-heading" className="text-2xl">
        Projects
      </h2>
      <ul role="list" className="mt-2 divide-y divide-neutral-200 dark:divide-neutral-800">
        {projects.map(project => (
          <ProjectCard key={project.repositoryUrl} {...project} />
        ))}
      </ul>
    </section>
  );
}
