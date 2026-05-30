import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiSend, FiGithub, FiLinkedin, FiTwitter, FiMail } from 'react-icons/fi'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <section id="contact" className="section-padding bg-slate-100/50 dark:bg-slate-800/30">
      <div className="container-width max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full" />
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Have a project in mind? Let's build something amazing together.
          </p>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200 dark:border-slate-700 space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <input
              type="text"
              placeholder="Your Name"
              required
              className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-colors"
            />
            <input
              type="email"
              placeholder="Your Email"
              required
              className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-colors"
            />
          </div>
          <input
            type="text"
            placeholder="Subject"
            className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-colors"
          />
          <textarea
            placeholder="Your Message"
            rows={5}
            required
            className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-colors resize-none"
          />
          <motion.button
            type="submit"
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto px-8 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2 cursor-pointer"
          >
            {sent ? 'Message Sent! 🎉' : (
              <>
                Send Message <FiSend />
              </>
            )}
          </motion.button>
        </motion.form>

        <div className="flex justify-center gap-6 mt-10">
          <a href="https://github.com/MohiteTushar" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white dark:bg-slate-800 shadow-md hover:shadow-lg hover:text-cyan-500 transition-all text-slate-600 dark:text-slate-300">
            <FiGithub size={20} />
          </a>
          <a href="https://www.linkedin.com/in/tushar-289mohite/" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white dark:bg-slate-800 shadow-md hover:shadow-lg hover:text-cyan-500 transition-all text-slate-600 dark:text-slate-300">
            <FiLinkedin size={20} />
          </a>
          <a href="https://twitter.com/mohitetushar" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white dark:bg-slate-800 shadow-md hover:shadow-lg hover:text-cyan-500 transition-all text-slate-600 dark:text-slate-300">
            <FiTwitter size={20} />
          </a>
          <a href="mailto:tushar@filesure.in" className="p-3 rounded-full bg-white dark:bg-slate-800 shadow-md hover:shadow-lg hover:text-cyan-500 transition-all text-slate-600 dark:text-slate-300">
            <FiMail size={20} />
          </a>
        </div>
      </div>
    </section>
  )
}
