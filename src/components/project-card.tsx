import type { Project } from '../types/project.js';

export default function ProjectCard({
  name,
  description,
  technologies,
  index,
  demoUrl,
  repositoryUrl,
}: Project & { index: number }) {
  return (
    <li class='project'>
      <span class='number' aria-hidden='true'>
        {String(index + 1).padStart(2, '0')}
      </span>
      <article>
        <h2>
          <a
            href={repositoryUrl}
            aria-label={name + ' on GitHub'}
            target='_blank'
            rel='noopener noreferrer'
          >
            {name}
          </a>
        </h2>
        <p>{description}</p>
        <div class='project-meta'>
          <span>{technologies.join(' · ')}</span>
          <a
            href={demoUrl ?? repositoryUrl}
            aria-label={'Visit ' + name}
            target='_blank'
            rel='noopener noreferrer'
          >
            Visit ↗
          </a>
        </div>
      </article>
    </li>
  );
}
