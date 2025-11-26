
import React, { useState } from 'react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  onClick: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="group relative border-2 border-transparent hover:border-black p-2 transition-all duration-0 h-full flex flex-col cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onClick(project)}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-100 mb-2">
        {/* Image Glitch Effect on Hover */}
        <img 
          src={project.imageUrl} 
          alt={project.title}
          className={`w-full h-full object-cover transition-none ${isHovered ? 'contrast-125 grayscale opacity-60' : 'grayscale-0'}`}
        />
        
        {/* Overlay Badge */}
        <div className="absolute top-2 right-2 bg-white border border-black px-2 py-0.5 text-[10px] sm:text-xs font-bold uppercase z-10">
          {project.category === 'VIDEO' ? '▶ VIDEO' : project.category}
        </div>
        
        {/* Play/Open Overlay Text */}
        {isHovered && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="font-sans font-black text-5xl sm:text-6xl text-[#FF0000] uppercase tracking-tighter drop-shadow-md select-none">
              {project.category === 'VIDEO' ? 'PLAY' : 'OPEN'}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-1">
        <h2 className="text-sm sm:text-lg font-bold uppercase tracking-tight group-hover:bg-black group-hover:text-white inline-block px-1 leading-none">
          {project.title}
        </h2>
        <span className="text-[10px] sm:text-xs font-mono text-gray-500">{project.year}</span>
      </div>
    </div>
  );
};

export default ProjectCard;
