import React from 'react';

export interface FeaturedProjectsProps {
  projects?: Array<{
    title: string;
    description: string;
    technologies: string[];
    githubUrl?: string;
    liveUrl?: string;
  }>;
  title?: string;
  subtitle?: string;
  sectionId?: string;
  alternateBackground?: boolean;
}

export function FeaturedProjects({
  projects,
  title = 'Featured Projects',
  sectionId = 'projects',
}: FeaturedProjectsProps) {
  const prefix = sectionId === 'projects' ? 'featured-projects' : `${sectionId}-projects`;
  return (
    <section data-testid={`${prefix}-section`}>
      <h2 data-testid={`${prefix}-title`}>{title}</h2>
      <div data-testid={`${prefix}-grid`}>
        {projects?.map((project, index) => (
          <div key={index} data-testid={`${prefix === 'featured-projects' ? 'project' : prefix}-card-${index}`}>
            <h3 data-testid={`project-title-${index}`}>{project.title}</h3>
            <p data-testid={`project-description-${index}`}>{project.description}</p>
            <div data-testid={`project-technologies-${index}`}>
              {project.technologies.join(', ')}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
