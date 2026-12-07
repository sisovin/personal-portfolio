import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { useProjects } from '../../hooks/useProjects';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Dialog from '../ui/Dialog';

export default function ProjectsGrid({ headingLevel = 'h2' }: { headingLevel?: 'h1' | 'h2' }) {
  const { projects, loading, error } = useProjects();
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);
  const [filter, setFilter] = useState<string>('');
  const Heading = headingLevel;
  const ProjectHeading = headingLevel === 'h1' ? 'h2' : 'h3';
  const handleFilterChange = (event: ChangeEvent<HTMLInputElement>) => {
    setFilter(event.target.value);
  };

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(filter.toLowerCase())
  );

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <div>
      <Heading>Projects</Heading>
      <input
        type="text"
        placeholder="Filter projects"
        aria-label="Filter projects"
        value={filter}
        onChange={handleFilterChange}
      />
      {loading && <p role="status">Loading projects…</p>}
      {error && <p role="status">Projects are temporarily unavailable.</p>}
      {!loading && !error && filteredProjects.length === 0 && <p>No projects found.</p>}
      <div className="project-grid">
        {filteredProjects.map((project) => (
          <Card key={project.id}>
            <ProjectHeading>{project.title}</ProjectHeading>
            <p>{project.description}</p>
            <Button aria-label={`View ${project.title}`} onClick={() => setSelectedProject(project)}>
              View project
            </Button>
          </Card>
        ))}
      </div>
      <Dialog isOpen={selectedProject !== null} title={selectedProject?.title} onClose={handleCloseModal}>
        <p>{selectedProject?.content || selectedProject?.description}</p>
      </Dialog>
    </div>
  );
}
