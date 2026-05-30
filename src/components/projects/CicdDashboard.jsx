import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'

const stages = ['Build', 'Test', 'Scan', 'Deploy']

export default function CicdDashboard() {
  const [running, setRunning] = useState(false)
  const [pipeline, setPipeline] = useState(stages.map(s => ({ name: s, status: 'pending' })))
  const [log, setLog] = useState('')

  const run = useCallback(() => {
    if (running) return
    setRunning(true)
    setPipeline(stages.map(s => ({ name: s, status: 'pending' })))
    setLog('')

    stages.forEach((stage, i) => {
      setTimeout(() => {
        setPipeline(prev => prev.map((s, j) =>
          j === i ? { ...s, status: 'running' } : s
        ))
        setLog(prev => prev + `\n[${stage}] Starting ${stage.toLowerCase()} stage...`)

        setTimeout(() => {
          const success = Math.random() > 0.15
          setPipeline(prev => prev.map((s, j) =>
            j === i ? { ...s, status: success ? 'success' : 'failed' } : s
          ))
          setLog(prev => prev + `\n[${stage}] ${success ? '✓ Passed' : '✗ Failed'}`)

          if (!success) setRunning(false)
          else if (i === stages.length - 1) {
            setLog(prev => prev + '\n\n🚀 Deployment complete!')
            setRunning(false)
          }
        }, (i + 1) * 1200)
      }, i * 1500)
    })
  }, [running])

  const statusColor = {
    pending: 'bg-slate-300 dark:bg-slate-600',
    running: 'bg-cyan-500 animate-pulse',
    success: 'bg-green-500',
    failed: 'bg-red-500',
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-200 dark:border-slate-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold">CI/CD Pipeline</h3>
        <button
          onClick={run}
          disabled={running}
          className="px-4 py-2 text-sm rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white hover:opacity-90 disabled:opacity-50 transition-opacity cursor-pointer"
        >
          {running ? 'Running...' : 'Run Pipeline'}
        </button>
      </div>

      <div className="flex items-center gap-2 mb-6">
        {pipeline.map((s, i) => (
          <div key={s.name} className="flex items-center gap-2 flex-1">
            <div className={`flex-1 h-3 rounded-full ${statusColor[s.status]} transition-all duration-500`} />
            <span className="text-xs text-slate-500 -mt-4">{s.name}</span>
            {i < pipeline.length - 1 && (
              <div className={`h-0.5 flex-1 ${s.status === 'success' ? 'bg-green-500' : 'bg-slate-300 dark:bg-slate-600'}`} />
            )}
          </div>
        ))}
      </div>

      <div className="bg-slate-900 text-green-400 rounded-xl p-4 font-mono text-xs h-40 overflow-y-auto whitespace-pre-wrap">
        {log || 'Click "Run Pipeline" to start a CI/CD run...'}
      </div>
    </motion.div>
  )
}
