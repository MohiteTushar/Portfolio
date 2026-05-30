import { motion } from 'framer-motion'
import AnimatedSection from '../ui/AnimatedSection'

export default function About() {
  return (
    <AnimatedSection id="about" className="section-padding">
      <div className="container-width">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="w-72 h-72 sm:w-80 sm:h-80 mx-auto rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-600 p-1">
                <div className="w-full h-full rounded-2xl bg-slate-200 dark:bg-slate-800 flex items-center justify-center overflow-hidden">
                  <span className="text-7xl font-bold gradient-text">TM</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-5"
          >
            <div className="space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-500 text-xs font-medium">
                DevOps · Cloud · Automation
              </span>
            </div>

            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              I'm a DevOps Engineer who builds and manages cloud infrastructure on AWS. I specialize in container orchestration with Kubernetes, CI/CD automation with GitHub Actions, and infrastructure-as-code using Terraform.
            </p>

            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              I work with Linux systems, Docker containers, and cloud-native tools to help projects ship faster and run reliably. My focus is on automating everything — from deployment pipelines to monitoring and alerting.
            </p>

            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              I'm also a Chartered Accountant, which gives me a unique edge in understanding compliance, security, and cost optimization in cloud environments. I believe in clean infrastructure, measurable uptime, and continuous improvement.
            </p>


          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  )
}
