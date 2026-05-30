import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiCloud, FiGithub, FiDatabase } from 'react-icons/fi'
import { SiKubernetes, SiDocker, SiTerraform, SiLinux } from 'react-icons/si'
import { projects } from '../../data/projects'
import AwsCostCalculator from '../projects/AwsCostCalculator'
import K8sVisualizer from '../projects/K8sVisualizer'
import DockerRegistry from '../projects/DockerRegistry'
import CicdDashboard from '../projects/CicdDashboard'
import LinuxSandbox from '../projects/LinuxSandbox'
import TerraformGraph from '../projects/TerraformGraph'

const iconMap = {
  FaAws: FiCloud,
  SiKubernetes: SiKubernetes,
  FaDocker: SiDocker,
  FaGithub: FiGithub,
  FaLinux: SiLinux,
  SiTerraform: SiTerraform,
  FaDatabase: FiDatabase,
}

const projectDemos = {
  1: AwsCostCalculator,
  2: K8sVisualizer,
  3: DockerRegistry,
  4: CicdDashboard,
  5: LinuxSandbox,
  6: TerraformGraph,
}

const categories = ['all', 'aws', 'k8s', 'docker', 'cicd', 'linux', 'terraform']

export default function Projects() {
  const [active, setActive] = useState('all')
  const [openDemo, setOpenDemo] = useState(null)

  const filtered = active === 'all' ? projects : projects.filter(p => p.category === active)

  return (
    <section id="projects" className="section-padding bg-slate-100/50 dark:bg-slate-800/30">
      <div className="container-width">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full" />
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer capitalize ${
                active === cat
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-lg'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-cyan-500/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => {
              const Icon = iconMap[project.icon]
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 card-hover flex flex-col"
                >
                  <div className="text-3xl text-cyan-500 mb-4">
                    {Icon && <Icon />}
                  </div>

                  <h3 className="text-lg font-bold mb-2">{project.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 flex-1">
                    {project.shortDesc}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(t => (
                      <span key={t} className="text-xs px-2 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                        {t}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => setOpenDemo(openDemo === project.id ? null : project.id)}
                    className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    {openDemo === project.id ? 'Hide Demo' : project.live ? 'Launch Live Demo →' : 'View Details'}
                  </button>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {openDemo && projectDemos[openDemo] && (
            <motion.div
              key={`demo-${openDemo}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.4 }}
              className="mt-8"
            >
              {(() => {
                const Demo = projectDemos[openDemo]
                return <Demo />
              })()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
