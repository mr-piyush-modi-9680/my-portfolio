import { motion } from "motion/react";
import { useState } from "react";
import { Github, ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";

export function ProjectsPage() {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-[#00f5ff] to-[#ff0080] bg-clip-text text-transparent">
          Projects
        </h1>
        <p className="text-xl text-[#a0a0b8]">Showcasing my work and innovations</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {portfolioData.projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: (typeof portfolioData.projects)[0]; index: number }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      className="bg-[#12121a]/50 backdrop-blur-sm rounded-2xl border border-[rgba(139,92,246,0.2)] hover:border-[#00f5ff]/50 transition-all duration-300 overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ y: -5 }}
    >
      <div className="p-6">
        
        <div className="mb-4">
          <h3 className="text-2xl font-bold text-[#e8e8f0] mb-2">{project.title}</h3>
          <p className="text-[#a0a0b8] leading-relaxed">
            {isExpanded ? project.detailedDescription : project.description}
          </p>
        </div>

        
        <div className="mb-4 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-sm bg-gradient-to-r from-[#00f5ff]/10 to-[#8b5cf6]/10 border border-[#00f5ff]/30 rounded-lg text-[#00f5ff]"
            >
              {tech}
            </span>
          ))}
        </div>

        
        <div className="flex items-center gap-4 pt-4 border-t border-[rgba(139,92,246,0.1)]">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#a0a0b8] hover:text-[#00f5ff] transition-colors duration-200"
          >
            <Github size={18} />
            <span className="text-sm">Code</span>
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#a0a0b8] hover:text-[#00f5ff] transition-colors duration-200"
          >
            <ExternalLink size={18} />
            <span className="text-sm">Demo</span>
          </a>
          {project.status === "Currently Working" && (
            <span className="text-xs px-2 py-0.5 rounded-full
              bg-yellow-400/10 text-yellow-400 border border-yellow-400/30">
              Currently Working
            </span>
          )}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="ml-auto flex items-center gap-2 text-[#a0a0b8] hover:text-[#00f5ff] transition-colors duration-200"
          >
            <span className="text-sm">{isExpanded ? "Less" : "More"}</span>
            {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        </div>
      </div>

      
      <div
        className="h-1 bg-gradient-to-r from-[#00f5ff] via-[#8b5cf6] to-[#ff0080]"
        style={{ opacity: 0.5 }}
      />
    </motion.div>
  );
}
