import { motion } from 'framer-motion'
import { FiExternalLink, FiBookOpen } from 'react-icons/fi'

const articles = [
  {
    title: 'Practical Accounting for Startups',
    desc: 'Master company compliance and bookkeeping with real-world examples from a CA who also codes.',
    url: 'https://filesure.graphy.com/',
  },
  {
    title: 'Building Scalable AWS Infrastructure',
    desc: 'How I architect FileSure on AWS — from VPC design to auto-scaling EKS clusters.',
    url: 'https://filesure.graphy.com/',
  },
  {
    title: 'CI/CD Pipelines with GitHub Actions',
    desc: 'Step-by-step guide to building production-grade CI/CD pipelines for containerized apps.',
    url: 'https://filesure.graphy.com/',
  },
]

export default function Blog() {
  return (
    <section id="blog" className="section-padding">
      <div className="container-width">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Latest <span className="gradient-text">Articles</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((a, i) => (
            <motion.a
              key={a.title}
              href={a.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="block bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 card-hover group"
            >
              <FiBookOpen className="text-cyan-500 text-2xl mb-4" />
              <h3 className="font-semibold mb-2 group-hover:text-cyan-500 transition-colors">
                {a.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                {a.desc}
              </p>
              <span className="text-sm text-cyan-500 flex items-center gap-1">
                Read More <FiExternalLink size={14} />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
