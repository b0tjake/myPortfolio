import { motion } from 'framer-motion';
import { GraduationCap, FlaskConical, Gamepad2 } from 'lucide-react';

const education = [
  {
    degree: 'Game Development',
    institution: 'Geeks Institute',
    period: '2025-2026',
    description: 'Game design, development, and interactive media',
    icon: Gamepad2,
    color: 'blue'
  },
  {
    degree: 'Digital Development',
    institution: 'Specialized Institute',
    period: '2022 - 2024',
    description: 'Full-stack development, software engineering, and modern web technologies',
    icon: GraduationCap,
    color: 'red'
  },
  {
    degree: 'Physics & Chemistry',
    institution: 'High School',
    period: '2021 - 2022',
    description: 'Scientific foundation in physics, chemistry, and mathematics',
    icon: FlaskConical,
    color: 'green'
  }
];

export default function Education() {
  return (
    <section className="py-20 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-indigo-900/10 via-[#0a0a0a] to-[#0a0a0a]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent"
        >
          Education Path
        </motion.h2>

        <div className="max-w-4xl mx-auto relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500 via-purple-500 to-indigo-500 transform -translate-x-1/2 hidden md:block"></div>

          {education.map((edu, index) => {
            const Icon = edu.icon;
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className={`flex items-center mb-12 ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className={`flex-1 ${isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className={`bg-gradient-to-br from-indigo-950/30 to-[#050505] border border-indigo-500/30 hover:border-indigo-500 rounded-2xl p-6 backdrop-blur-sm transition-all`}
                  >
                    <h3 className="text-2xl font-bold mb-2 text-indigo-300">
                      {edu.degree}
                    </h3>
                    <p className="text-slate-400 mb-1">{edu.institution}</p>
                    <p className="text-sm text-slate-500 mb-3 font-mono">{edu.period}</p>
                    <p className="text-slate-300 text-sm">{edu.description}</p>
                  </motion.div>
                </div>

                <motion.div
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="hidden md:flex w-16 h-16 rounded-full bg-indigo-600 items-center justify-center relative z-10 flex-shrink-0"
                >
                  <Icon className="text-white" size={28} />
                </motion.div>

                <div className="flex-1 hidden md:block"></div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
