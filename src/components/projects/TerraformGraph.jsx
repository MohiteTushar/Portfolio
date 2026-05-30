import { useState } from 'react'
import { motion } from 'framer-motion'

const awsServices = [
  { id: 'vpc', label: 'VPC', group: 'network', x: 50, y: 10 },
  { id: 'subnet', label: 'Subnet', group: 'network', x: 25, y: 30 },
  { id: 'igw', label: 'Internet GW', group: 'network', x: 75, y: 30 },
  { id: 'ec2', label: 'EC2', group: 'compute', x: 25, y: 55 },
  { id: 'rds', label: 'RDS', group: 'database', x: 75, y: 55 },
  { id: 's3', label: 'S3 Bucket', group: 'storage', x: 50, y: 80 },
]

const connections = [
  { from: 'vpc', to: 'subnet' },
  { from: 'vpc', to: 'igw' },
  { from: 'subnet', to: 'ec2' },
  { from: 'subnet', to: 'rds' },
  { from: 'igw', to: 'ec2' },
  { from: 'ec2', to: 's3' },
  { from: 'rds', to: 's3' },
]

const groupColors = {
  network: 'border-cyan-500 bg-cyan-500/10 text-cyan-500',
  compute: 'border-purple-500 bg-purple-500/10 text-purple-500',
  database: 'border-amber-500 bg-amber-500/10 text-amber-500',
  storage: 'border-green-500 bg-green-500/10 text-green-500',
}

export default function TerraformGraph() {
  const [selected, setSelected] = useState(null)
  const [placed, setPlaced] = useState(awsServices)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-200 dark:border-slate-700">
      <h3 className="text-xl font-bold mb-2">Terraform Infra Graph</h3>
      <p className="text-xs text-slate-500 mb-6">Click a resource to see details</p>

      <div className="relative bg-slate-50 dark:bg-slate-900 rounded-xl p-4 h-80 border border-slate-200 dark:border-slate-600">
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
          {connections.filter(c => placed.find(p => p.id === c.from) && placed.find(p => p.id === c.to)).map(c => {
            const from = placed.find(p => p.id === c.from)
            const to = placed.find(p => p.id === c.to)
            if (!from || !to) return null
            return (
              <line
                key={`${c.from}-${c.to}`}
                x1={`${from.x}%`}
                y1={`${from.y}%`}
                x2={`${to.x}%`}
                y2={`${to.y}%`}
                stroke={selected === c.from || selected === c.to ? '#06b6d4' : '#334155'}
                strokeWidth={selected === c.from || selected === c.to ? 2 : 1}
                strokeOpacity={0.5}
              />
            )
          })}
        </svg>

        {placed.map(s => (
          <button
            key={s.id}
            onClick={() => setSelected(selected === s.id ? null : s.id)}
            className={`absolute -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
              groupColors[s.group]
            } ${selected === s.id ? 'scale-110 shadow-lg ring-2 ring-cyan-500' : 'hover:scale-105'}`}
            style={{ left: `${s.x}%`, top: `${s.y}%` }}
          >
            {s.label}
          </button>
        ))}
      </div>

      {selected && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="mt-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-cyan-500" />
            <span className="text-sm font-semibold">{placed.find(s => s.id === selected)?.label}</span>
            <span className="text-xs text-slate-500">({selected})</span>
          </div>
          <pre className="text-xs text-slate-500 font-mono bg-slate-100 dark:bg-slate-800 p-2 rounded">
{`resource "aws_${selected}" "main" {
  # Configuration block
  tags = {
    Environment = "production"
    ManagedBy   = "terraform"
  }
}`}
          </pre>
        </motion.div>
      )}
    </motion.div>
  )
}
