import { FiGithub, FiLinkedin, FiTwitter, FiMail } from 'react-icons/fi'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 text-slate-400 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <span className="text-xl font-bold gradient-text">Tushar Mohite</span>
            <p className="text-sm mt-1">DevOps Engineer & Founder</p>
          </div>

          <div className="flex items-center gap-4">
            <a href="https://github.com/MohiteTushar" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-500 transition-colors">
              <FiGithub size={20} />
            </a>
            <a href="https://www.linkedin.com/in/tushar-289mohite/" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-500 transition-colors">
              <FiLinkedin size={20} />
            </a>
            <a href="https://twitter.com/mohitetushar" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-500 transition-colors">
              <FiTwitter size={20} />
            </a>
            <a href="mailto:tushar@filesure.in" className="hover:text-cyan-500 transition-colors">
              <FiMail size={20} />
            </a>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-8 pt-8 text-center text-sm">
          &copy; {year} Tushar Mohite. Built with React + Tailwind + AWS ☁️
        </div>
      </div>
    </footer>
  )
}
