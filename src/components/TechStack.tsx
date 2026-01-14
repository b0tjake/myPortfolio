import { motion } from 'framer-motion';
import { Code2, Gamepad2 } from 'lucide-react';

const webTech = [
  'HTML', 'CSS', 'JavaScript', 'PHP', 'React.js', 'Laravel',
  'Node.js', 'SQL', 'MongoDB', 'GSAP', 'TailwindCSS', 'WordPress'
];

const gameTech = ['Unity', 'C#', 'Blender', 'Aseprite'];

export default function TechStack() {
  return (
    <section className="py-20 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a2e_1px,transparent_1px),linear-gradient(to_bottom,#1a1a2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_100%)]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent"
        >
          Tech Arsenal
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-indigo-950/30 to-[#050505] border border-indigo-500/30 rounded-2xl p-8 backdrop-blur-sm hover:border-indigo-500 transition-all group"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-indigo-600 rounded-lg group-hover:scale-110 transition-transform">
                <Code2 className="text-white" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-indigo-300">Web Development</h3>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {webTech.map((tech, index) => (
                <motion.div
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{
                    scale: 1.1,
                    backgroundColor: 'rgba(99, 102, 241, 0.2)',
                    borderColor: 'rgb(129, 140, 248)'
                  }}
                  className="bg-slate-900/50 border border-indigo-900/50 rounded-lg p-3 text-center text-sm text-slate-300 hover:text-indigo-300 transition-all cursor-pointer"
                >
                  {tech}
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-indigo-950/30 to-[#050505] border border-indigo-500/30 rounded-2xl p-8 backdrop-blur-sm hover:border-indigo-500 transition-all group"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-indigo-600 rounded-lg group-hover:scale-110 transition-transform">
                <Gamepad2 className="text-white" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-indigo-300 font-mono">GAME DEV</h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {gameTech.map((tech, index) => (
                <motion.div
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{
                    scale: 1.1,
                    backgroundColor: 'rgba(99, 102, 241, 0.2)',
                    borderColor: 'rgb(129, 140, 248)',
                    rotateY: 5
                  }}
                  className="bg-slate-900/50 border border-indigo-900/50 rounded-lg p-4 text-center text-sm text-slate-300 hover:text-indigo-300 transition-all cursor-pointer font-mono"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {tech.toUpperCase()}
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-6 p-4 bg-indigo-950/30 border border-indigo-500/30 rounded-lg"
            >
              <p className="text-indigo-300 text-xs font-mono text-center">
                &gt; BUILDING IMMERSIVE GAMING EXPERIENCES_
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
