import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const images = [
  { name: 'nginx', tag: 'latest', size: '142MB', pulls: '10B+', layers: 6 },
  { name: 'node', tag: '20-alpine', size: '126MB', pulls: '5B+', layers: 8 },
  { name: 'python', tag: '3.12-slim', size: '118MB', pulls: '3B+', layers: 7 },
  { name: 'postgres', tag: '16', size: '379MB', pulls: '2B+', layers: 9 },
  { name: 'redis', tag: '7-alpine', size: '32MB', pulls: '1B+', layers: 5 },
  { name: 'ubuntu', tag: '22.04', size: '77MB', pulls: '8B+', layers: 4 },
]

export default function DockerRegistry() {
  const [selected, setSelected] = useState(null)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-200 dark:border-slate-700">
      <h3 className="text-xl font-bold mb-6">Docker Image Registry</h3>

      <div className="space-y-3">
        {images.map(img => (
          <motion.div
            key={img.name}
            layout
            onClick={() => setSelected(selected?.name === img.name ? null : img)}
            className="p-4 rounded-xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 cursor-pointer hover:border-cyan-500/50 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="font-mono font-bold text-sm">{img.name}</span>
                <span className="text-xs text-slate-500 ml-2">:{img.tag}</span>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-500">
                <span>{img.size}</span>
                <span>{img.pulls} pulls</span>
              </div>
            </div>

            <AnimatePresence>
              {selected?.name === img.name && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-600">
                    <div className="text-xs font-semibold mb-2 text-slate-500">Image Layers ({img.layers})</div>
                    <div className="space-y-1">
                      {Array.from({ length: img.layers }).map((_, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-400">
                          <span className="w-2 h-2 rounded-full bg-cyan-500/50" />
                          <span className="font-mono">sha256:a1b2c3...{String(i).padStart(8, '0').slice(0, 8)}</span>
                          <span className="ml-auto">{(img.size.match(/\d+/)?.[0] || 100) / img.layers}MB</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 text-xs text-slate-500 font-mono bg-slate-100 dark:bg-slate-700 p-2 rounded">
                      docker pull {img.name}:{img.tag}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
