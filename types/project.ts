export interface Project {
  name: string;
  description: string;
  repositoryUrl: string;
  demoUrl?: string;
  technologies: readonly string[];
}
