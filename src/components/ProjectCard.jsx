import React from 'react'
import { ExternalLink } from 'lucide-react'

function ProjectCard({ project }) {
  // Use a fallback premium placeholder image if none exists
  const imageUrl = project.image || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'

  return (
    <div className="group bg-dark-card border border-dark-border/40 rounded-2xl overflow-hidden shadow-xl hover:shadow-primary-600/10 hover:border-primary-500/30 transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1">
      
      {/* Project Image Container */}
      <div className="relative aspect-video overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent opacity-60 z-10"></div>
        <img 
          src={imageUrl} 
          alt={project.title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Category Tag */}
        <span className="absolute top-4 right-4 z-20 bg-primary-600/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full border border-primary-400/20">
          {project.category || 'مشاريعنا'}
        </span>
      </div>

      {/* Content Container */}
      <div className="p-6 flex flex-col flex-grow space-y-4">
        <h3 className="text-xl font-bold text-white group-hover:text-primary-400 transition-colors duration-200 leading-tight">
          {project.title}
        </h3>
        
        <p className="text-slate-400 text-sm leading-relaxed flex-grow">
          {project.description}
        </p>

        {/* Tech Stack / Footer Info */}
        {project.tech && project.tech.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800">
            {project.tech.map((t, idx) => (
              <span key={idx} className="bg-slate-800/60 text-slate-300 text-xs px-2.5 py-1 rounded-md border border-slate-700/50">
                {t}
              </span>
            ))}
          </div>
        )}
      </div>

    </div>
  )
}

export default ProjectCard
