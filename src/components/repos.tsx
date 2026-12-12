import type { Project } from '../types/project.js';

import MarcusAurelius from './marcus-aurelius.js';
import ProjectCard from './project-card.js';

type ReposProps = { projects: readonly Project[] };

export default function Repos({ projects }: ReposProps) {
  return (
    <section class='catalog' aria-labelledby='projects'>
      <MarcusAurelius />
      <div>
        <h1 id='projects'>Selected projects</h1>
        {projects.length ? (
          <ol>
            {projects.map((project, index) => (
              <ProjectCard key={project.repositoryUrl} {...project} index={index} />
            ))}
          </ol>
        ) : (
          <p>No projects available right now. Please check back later.</p>
        )}
      </div>
    </section>
  );
}
