import { motion } from 'framer-motion';
import { Github, Mail, Linkedin, Phone, MapPin, Send } from 'lucide-react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXTwitter } from "@fortawesome/free-brands-svg-icons";

export default function Footer() {
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, staggerChildren: 0.2 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <section className="bg-[#050505] text-white overflow-hidden">
      <div className="container mx-auto px-6 py-20">
        {/* --- CONTACT SECTION --- */}
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-5xl text-center font-bold mb-16 bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent"
        >
          Get In Touch
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-12 mb-20">
          {/* Info Cards */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold mb-6 text-indigo-400 font-mono tracking-tighter">
              &gt; Info_
            </h3>
            
            <motion.div variants={itemVariants} className="flex items-center space-x-4 p-4 bg-slate-900/50 rounded-xl border border-slate-800">
              <Phone className="text-indigo-500" size={20} />
              <p className="text-slate-300">+212 608836080</p>
            </motion.div>

            <motion.div variants={itemVariants} className="flex items-center space-x-4 p-4 bg-slate-900/50 rounded-xl border border-slate-800">
              <Mail className="text-indigo-500" size={20} />
              <p className="text-slate-300">mouadtrafeh14@gmail.com</p>
            </motion.div>

            <motion.div variants={itemVariants} className="flex items-center space-x-4 p-4 bg-slate-900/50 rounded-xl border border-slate-800">
              <MapPin className="text-indigo-500" size={20} />
              <p className="text-slate-300">Casablanca, Morocco</p>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 bg-slate-900/30 p-8 rounded-2xl border border-slate-800"
          >
            <form action="https://api.web3forms.com/submit" method="POST" className="space-y-4">
              <input type="hidden" name="access_key" value="b21f34d2-3971-42e2-8c31-c35181e8ea46"/>
              
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  className="bg-slate-900 border border-slate-700 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  required
                  className="bg-slate-900 border border-slate-700 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                />
              </div>
              <textarea
                name="message"
                placeholder="Message"
                required
                rows={4}
                className="w-full bg-slate-900 border border-slate-700 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              />
              <button
                type="submit"
                className="group flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-lg font-bold transition-all hover:scale-105 active:scale-95"
              >
                Send Message
                <Send size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>

        {/* --- FOOTER SECTION --- */}
        <footer className="pt-12 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                ZOUHAIR TRAFEH
              </h3>
              <p className="text-slate-500 text-sm mt-1 font-mono">
                &gt; Full-Stack & Game Developer_
              </p>
            </div>

            <div className="flex gap-4">
              <SocialLink href="https://github.com/b0tjake" icon={<Github size={20} />} />
              <SocialLink href="https://www.linkedin.com/in/trafeh-zouhair-11a521246/" icon={<Linkedin size={20} />} />
              <SocialLink href="https://x.com/TrafehZ" icon={<FontAwesomeIcon icon={faXTwitter} />} />
            </div>
          </div>
          
          <p className="text-center text-slate-600 text-xs mt-12 font-mono">
            © 2026 Zouhair Trafeh. All rights reserved. | Casablanca, Morocco
          </p>
        </footer>
      </div>
    </section>
  );
}

// Helper component for social icons
function SocialLink({ href, icon }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -5, scale: 1.1 }}
      className="p-3 bg-slate-900 hover:bg-indigo-600 rounded-xl border border-slate-800 transition-colors text-white"
    >
      {icon}
    </motion.a>
  );
}