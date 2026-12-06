import { useState } from 'react';
import { projects, Project } from '../../data/projects';
import GithubIcon from '../../images/github.svg';
import ExternalLinkIcon from '../../images/external-link.svg';

// Unique technologies across all projects, alphabetical. The data is static, so compute once.
const TECHNOLOGIES = [...new Set(projects.flatMap(project => project.technologies))].sort((a, b) => a.localeCompare(b));

const ProjectsPage = () => {
  const [selectedTechnology, setSelectedTechnology] = useState<string | null>(null);

  // Filter projects by selected technology
  const filteredProjects = selectedTechnology 
    ? projects.filter(project => project.technologies.includes(selectedTechnology))
    : projects;
  
  return (
    <div className="animate-fade-in max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8 dark:text-white">Projects</h1>
      
      {/* Technology filter */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold mb-4 dark:text-white">Filter by Technology</h2>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedTechnology(null)}
            className={`text-sm px-2 py-1 rounded-full transition-colors ${
              selectedTechnology === null 
                ? 'bg-[--primary-color] text-white' 
                : 'bg-gray-300 text-gray-900 hover:bg-gray-400'
            }`}
          >
            All
          </button>
          {TECHNOLOGIES.map(technology => (
            <button
              key={technology}
              onClick={() => setSelectedTechnology(technology)}
              className={`text-sm px-2 py-1 rounded-full transition-colors ${
                selectedTechnology === technology 
                  ? 'bg-[--primary-color] text-white' 
                  : 'bg-gray-300 text-gray-900 hover:bg-gray-400'
              }`}
            >
              {technology}
            </button>
          ))}
        </div>
      </div>
      
      {/* Projects grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <div className="bg-white dark:bg-gray-700 rounded-lg shadow-md overflow-hidden transition-transform hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      {project.imageUrl && (
        <div className="h-48 overflow-hidden">
          <img 
            src={project.imageUrl}
            alt={project.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 dark:text-white">{project.title}</h3>
        <p className="text-gray-600 mb-4 dark:text-white">{project.description}</p>
        
        <div className="mb-4">
          <h4 className="text-sm font-semibold mb-2 dark:text-white">Technologies</h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map(tech => (
              <span 
                key={tech} 
                className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
        
        <div className="flex justify-between items-center">
          <div className="flex gap-2">
            {project.githubUrl && (
              <a 
                href={project.githubUrl}
                target="_blank"
                aria-label={`${project.title} on GitHub`}
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
              >
                <GithubIcon />
              </a>
            )}
            {project.liveUrl && (
              <a 
                href={project.liveUrl}
                target="_blank"
                aria-label={`Visit ${project.title}`}
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
              >
                <ExternalLinkIcon />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
