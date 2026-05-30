import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowDown, FiGithub, FiLinkedin } from 'react-icons/fi'
import Typewriter from '../ui/Typewriter'
import ParticleBg from '../ui/ParticleBg'

const words = [
  'DevOps Engineer',
  'AWS Architect',
  'K8s Enthusiast',
  'Docker Expert',
  'Linux Power User',
  'GitHub Actions Pro',
]

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <ParticleBg />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-50/50 to-slate-50 dark:via-slate-900/50 dark:to-slate-900 pointer-events-none" />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-500 text-sm font-medium">
            Available for opportunities
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
            Hi, I'm{' '}
            <span className="gradient-text">Tushar Mohite</span>
          </h1>

          <div className="text-xl sm:text-2xl md:text-3xl font-semibold text-slate-600 dark:text-slate-400 mb-6 h-10">
            <Typewriter words={words} />
          </div>

          <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-10">
            DevOps Engineer building resilient cloud infrastructure on AWS.
            Chartered Accountant turned Tech Founder. Automating everything from
            CI/CD pipelines to company compliance at scale.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/projects"
              className="px-8 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-medium hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/25"
            >
              View My Work
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Get In Touch
            </Link>
          </div>

          <div className="flex justify-center gap-6 mt-10">
            <a href="https://github.com/MohiteTushar" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-500 transition-colors">
              <FiGithub size={24} />
            </a>
            <a href="https://www.linkedin.com/in/tushar-289mohite/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-500 transition-colors">
              <FiLinkedin size={24} />
            </a>
          </div>
        </motion.div>
      </div>


    </section>
  )
}
