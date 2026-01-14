import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'Jouala',
    description: 'Travel social platform with React, Node.js, and Maps API integration',
    tech: ['React', 'Node.js', 'Maps API'],
    github: 'https://github.com/b0tjake/projetPfe',
    type: 'web',
    gradient: 'from-indigo-600 to-purple-600'
  },
  {
    title: 'Stadium Lock',
    description: 'Stadium management and reservation system',
    tech: ['PHP', 'JavaScript', 'SQL'],
    github: 'https://github.com/Rapid0Team/Stadium-lock',
    type: 'web',
    gradient: 'from-indigo-600 to-blue-600'
  },
  {
    title: 'Titanic',
    description: 'Data analysis and visualization project',
    tech: ['Python', 'Data Science'],
    github: 'https://github.com/Rapid0Team/Titanic',
    type: 'web',
    gradient: 'from-indigo-600 to-purple-600'
  },
  {
    title: 'Painting Shop',
    description: 'Artistic e-commerce platform with secure payment integration',
    tech: ['React', 'Node.js', 'MongoDB'],
    github: 'https://github.com/TeamsProject/Ecommerce-app',
    type: 'web',
    gradient: 'from-indigo-600 to-blue-600'
  },
  {
    title: 'Multi-Shop',
    description: 'E-commerce platform with advanced animations using GSAP and Framer',
    tech: ['Laravel', 'GSAP', 'TailwindCSS'],
    github: 'https://github.com/b0tjake/multiShop',
    type: 'web',
    gradient: 'from-indigo-600 to-purple-600'
  },
  {
    title: "Spawn: Hell's Path",
    description: 'Immersive spawn-based game with dynamic environments and engaging mechanics',
    tech: ['Unity', 'C#', 'Blender'],
    github: '#',
    type: 'game',
    gradient: 'from-indigo-600 to-purple-600',
    status: 'In Development'
  }
];

export default function Projects() {
  return (
    <section className="py-20 bg-[#050505] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/10 via-[#050505] to-[#050505]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent"
        >
          Featured Projects
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-slate-400 mb-16 font-mono"
        >
          &gt; Building the future, one project at a time_
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay:   0.1 }}
              whileHover={{
                y: -10,
                rotateX: 10,
                rotateY: 10,
              }}
              className={`relative group ${
                project.type === 'game' ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-20 rounded-2xl blur-xl transition-opacity`}></div>

              <div className="relative bg-slate-900/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 h-full hover:border-indigo-500/50 transition-all">
                {project.status && (
                  <span className="absolute top-4 right-4 px-3 py-1 bg-green-600 text-white text-xs font-mono rounded-full">
                    {project.status}
                  </span>
                )}

                <div className={`mb-4 ${project.type === 'game' ? 'font-mono' : ''}`}>
                  <h3 className={`text-2xl font-bold mb-2 ${
                    project.type === 'game' ? 'text-indigo-300' : 'text-indigo-300'
                  }`}>
                    {project.type === 'game' ? project.title.toUpperCase() : project.title}
                  </h3>
                  <p className="text-slate-400 text-sm">{project.description}</p>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className={`px-3 py-1 text-xs rounded-full ${
                        project.type === 'game'
                          ? 'bg-indigo-950/50 border border-indigo-600/30 text-indigo-300 font-mono'
                          : 'bg-indigo-950/50 border border-indigo-600/30 text-indigo-300'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  {project.github !== '#' && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        project.type === 'game'
                          ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                          : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                      }`}
                    >
                      <Github size={16} />
                      View Code
                    </a>
                  )}
                  {project.github === '#' && (
                    <button
                      disabled
                      className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-slate-500 rounded-lg text-sm font-medium cursor-not-allowed"
                    >
                      <ExternalLink size={16} />
                      Coming Soon
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
