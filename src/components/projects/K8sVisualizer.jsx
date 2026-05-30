import { useState } from 'react'
import { motion } from 'framer-motion'

const statusColors = { Running: 'bg-green-500', Pending: 'bg-yellow-500', Failed: 'bg-red-500', Evicted: 'bg-gray-500' }
const initialPods = [
  { name: 'api-server-7d8f', status: 'Running', cpu: '125m', mem: '256Mi', node: 'node-1' },
  { name: 'web-frontend-9a2b', status: 'Running', cpu: '80m', mem: '128Mi', node: 'node-1' },
  { name: 'worker-3c1e', status: 'Pending', cpu: '0', mem: '0', node: 'node-2' },
  { name: 'db-migration-5f4a', status: 'Failed', cpu: '0', mem: '0', node: 'node-2' },
  { name: 'redis-cache-2b7c', status: 'Running', cpu: '40m', mem: '64Mi', node: 'node-3' },
  { name: 'nginx-ingress-4d9e', status: 'Running', cpu: '60m', mem: '96Mi', node: 'node-3' },
  { name: 'monitor-8c3f', status: 'Evicted', cpu: '0', mem: '0', node: 'node-1' },
]

const nodes = ['node-1', 'node-2', 'node-3']

export default function K8sVisualizer() {
  const [pods, setPods] = useState(initialPods)

  const simulate = () => {
    setPods(p => p.map(pod => {
      if (pod.status === 'Pending') return { ...pod, status: 'Running', cpu: '100m', mem: '192Mi' }
      if (pod.status === 'Failed') return { ...pod, status: 'Pending', cpu: '0', mem: '0' }
      return pod
    }))
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-200 dark:border-slate-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold">K8s Cluster Visualizer</h3>
        <button onClick={simulate} className="px-4 py-2 text-sm rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white hover:opacity-90 transition-opacity cursor-pointer">
          Simulate Recovery
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {nodes.map(n => (
          <div key={n} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600">
            <div className="text-xs font-semibold text-slate-500 mb-3">{n}</div>
            <div className="space-y-2">
              {pods.filter(p => p.node === n).map(p => (
                <div key={p.name} className="p-2 rounded-lg bg-white dark:bg-slate-700 border border-slate-100 dark:border-slate-600 text-xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium truncate max-w-[100px]">{p.name}</span>
                    <span className={`w-2 h-2 rounded-full ${statusColors[p.status]}`} />
                  </div>
                  <div className="flex gap-2 text-slate-500">
                    <span>{p.cpu}</span>
                    <span>{p.mem}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 text-xs">
        {Object.entries(statusColors).map(([s, c]) => (
          <span key={s} className="flex items-center gap-1">
            <span className={`w-2 h-2 rounded-full ${c}`} />
            {s}
          </span>
        ))}
      </div>
    </motion.div>
  )
}
