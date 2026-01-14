import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Gamepad2 } from 'lucide-react';
// import "./pixel.css"

export default function Hero() {
  const [mode, setMode] = useState<'web' | 'game'>('web');

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#050505]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/10 via-[#050505] to-[#050505]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            className="inline-flex items-center gap-4 mb-8 bg-slate-900/50 backdrop-blur-sm border border-indigo-500/20 rounded-full px-6 py-3"
            whileHover={{ scale: 1.05 }}
          >
            <button
              onClick={() => setMode('web')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                mode === 'web'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-indigo-300'
              }`}
            >
              <Code2 size={18} />
              <span className="text-sm font-medium">Web Systems</span>
            </button>

            <div className="w-px h-6 bg-indigo-500/30"></div>

            <button
              onClick={() => setMode('game')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                mode === 'game'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-indigo-300'
              }`}
            >
              <Gamepad2 size={18} />
              <span className="text-sm pixel font-medium">Game Worlds</span>
            </button>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, x: mode === 'web' ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: mode === 'web' ? 50 : -50 }}
              transition={{ duration: 0.5 }}
            >
              <h1
                className={`text-6xl md:text-8xl font-bold mb-6 ${
                  mode === 'game' ? 'font-mono tracking-wider' : ''
                }`}
                style={{
                  background: 'linear-gradient(to right, #8b5cf6, #a78bfa)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  textShadow: mode === 'game'
                    ? '0 0 30px rgba(139, 92, 246, 0.5)'
                    : 'none',
                }}
              >
                ZOUHAIR TRAFEH
              </h1>

              <p className={`text-xl md:text-2xl mb-8 ${
                mode === 'web' ? 'text-slate-300' : 'text-indigo-300 font-mono'
              }`}>
                {mode === 'web'
                  ? 'Full-Stack Developer | Building Scalable Web Systems'
                  : '> GAME DEVELOPER | CRAFTING IMMERSIVE EXPERIENCES_'
                }
              </p>

              <div className="flex flex-wrap justify-center gap-4 text-sm">
                {mode === 'web' ? (
                  <>
                    <span className="px-4 py-2 bg-indigo-600/20 border border-indigo-600 text-indigo-300 rounded-lg">
                      React.js
                    </span>
                    <span className="px-4 py-2 bg-indigo-600/20 border border-indigo-600 text-indigo-300 rounded-lg">
                      Node.js
                    </span>
                    <span className="px-4 py-2 bg-indigo-600/20 border border-indigo-600 text-indigo-300 rounded-lg">
                      Laravel
                    </span>
                    <span className="px-4 py-2 bg-indigo-600/20 border border-indigo-600 text-indigo-300 rounded-lg">
                      MongoDB
                    </span>
                  </>
                ) : (
                  <>
                    <span className="px-4 py-2 bg-indigo-600/20 border border-indigo-600 text-indigo-300 rounded-lg font-mono">
                      UNITY
                    </span>
                    <span className="px-4 py-2 bg-indigo-600/20 border border-indigo-600 text-indigo-300 rounded-lg font-mono">
                      C#
                    </span>
                    <span className="px-4 py-2 bg-indigo-600/20 border border-indigo-600 text-indigo-300 rounded-lg font-mono">
                      BLENDER
                    </span>
                    <span className="px-4 py-2 bg-indigo-600/20 border border-indigo-600 text-indigo-300 rounded-lg font-mono">
                      ASEPRITE
                    </span>
                  </>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-12"
          >
            <a
              href="https://github.com/b0tjake"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-indigo-500/50 transition-all"
            >
              View My Work
            </a>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-6 h-10 border-2 border-indigo-500 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-1 h-3 bg-indigo-500 rounded-full mt-2"
          />
        </motion.div>
      </div>
    </section>
  );
}
