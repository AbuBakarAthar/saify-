import { motion } from 'framer-motion';
import { Download, Mail } from 'lucide-react';
import ParticleBackground from './ParticleBackground';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <ParticleBackground />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-6xl md:text-8xl font-bold text-white mb-4"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            Saify K
          </motion.h1>

          <motion.h2
            className="text-2xl md:text-4xl text-cyan-400 mb-6 font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Senior Data Engineer
          </motion.h2>

          <motion.p
            className="text-lg md:text-xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Building scalable, cloud-native data ecosystems | Big Data, Streaming, ETL/ELT | AWS, Azure, GCP
          </motion.p>

          <motion.p
            className="text-md text-cyan-300 mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            🌍 Remote Work Advocate | Empowering Teams Through Digital Transformation
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
          >
            <a
              href="/Saify K (5).pdf"
              download
              className="group relative px-8 py-4 bg-cyan-500 text-white rounded-lg font-semibold overflow-hidden transition-all hover:shadow-xl hover:shadow-cyan-500/50"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <Download size={20} />
                Download Resume
              </span>
              <motion.div
                className="absolute inset-0 bg-cyan-600"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </a>

            <a
              href="#contact"
              className="group relative px-8 py-4 border-2 border-cyan-500 text-cyan-400 rounded-lg font-semibold overflow-hidden transition-all hover:shadow-xl hover:shadow-cyan-500/30"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <Mail size={20} />
                Get In Touch
              </span>
              <motion.div
                className="absolute inset-0 bg-cyan-500/10"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-cyan-400 rounded-full flex justify-center">
          <motion.div
            className="w-1.5 h-3 bg-cyan-400 rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
