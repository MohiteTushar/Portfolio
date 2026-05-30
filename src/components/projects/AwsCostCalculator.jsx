import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'

const pricing = {
  ec2: { label: 'EC2', unit: 't3.medium instance', basePrice: 30, options: { 't3.nano': 5, 't3.micro': 10, 't3.small': 18, 't3.medium': 30, 't3.large': 60 } },
  s3: { label: 'S3', unit: 'GB storage', basePrice: 0.023, options: { 10: 0.23, 50: 1.15, 100: 2.3, 500: 11.5, 1000: 23 } },
  lambda: { label: 'Lambda', unit: 'million requests', basePrice: 0.2, options: { 0.1: 0.02, 0.5: 0.1, 1: 0.2, 5: 1.0, 10: 2.0 } },
  rds: { label: 'RDS', unit: 'db.t3.micro instance', basePrice: 17, options: { 'db.t3.micro': 17, 'db.t3.small': 35, 'db.t3.medium': 70, 'db.t3.large': 140 } },
}

const colors = { ec2: '#06b6d4', s3: '#f59e0b', lambda: '#8b5cf6', rds: '#10b981' }

export default function AwsCostCalculator() {
  const [config, setConfig] = useState({
    ec2: 't3.medium',
    s3: 100,
    lambda: 1,
    rds: 'db.t3.micro',
  })

  const update = (svc, val) => setConfig(c => ({ ...c, [svc]: val }))

  const breakdown = useMemo(() => {
    const ec2Cost = pricing.ec2.options[config.ec2]
    const s3Cost = pricing.s3.options[config.s3]
    const lambdaCost = pricing.lambda.options[config.lambda]
    const rdsCost = pricing.rds.options[config.rds]
    const total = ec2Cost + s3Cost + lambdaCost + rdsCost
    return {
      services: [
        { name: 'EC2', cost: ec2Cost, fill: colors.ec2 },
        { name: 'S3', cost: s3Cost, fill: colors.s3 },
        { name: 'Lambda', cost: lambdaCost, fill: colors.lambda },
        { name: 'RDS', cost: rdsCost, fill: colors.rds },
      ],
      total,
    }
  }, [config])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-200 dark:border-slate-700"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold">AWS Cost Calculator</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Adjust sliders to estimate monthly costs</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold gradient-text">${breakdown.total.toFixed(2)}</div>
          <div className="text-xs text-slate-500">/month</div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6 mb-8">
        {Object.entries(pricing).map(([key, svc]) => (
          <div key={key} className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium flex items-center gap-2">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: colors[key] }} />
                {svc.label}
              </label>
              <span className="text-xs text-slate-500">${breakdown.services.find(s => s.name === svc.label).cost.toFixed(2)}</span>
            </div>
            <select
              value={config[key]}
              onChange={e => update(key, e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none cursor-pointer"
            >
              {Object.entries(svc.options).map(([v, _]) => (
                <option key={v} value={v}>
                  {v} {svc.unit}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={breakdown.services}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
            <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
            <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={v => `$${v}`} />
            <Tooltip
              contentStyle={{
                background: '#1e293b',
                border: '1px solid #334155',
                borderRadius: '8px',
                color: '#e2e8f0',
              }}
              formatter={v => [`$${Number(v).toFixed(2)}`, 'Monthly Cost']}
            />
            <Legend />
            <Bar dataKey="cost" name="Monthly Cost" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 p-4 rounded-xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600">
        <h4 className="text-sm font-semibold mb-2">Cost Breakdown</h4>
        <div className="space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
          {breakdown.services.map(s => (
            <div key={s.name} className="flex justify-between">
              <span>{s.name}: {config[Object.entries(pricing).find(([, v]) => v.label === s.name)?.[0]]} {pricing[Object.entries(pricing).find(([, v]) => v.label === s.name)?.[0]]?.unit}</span>
              <span className="font-medium">${s.cost.toFixed(2)}</span>
            </div>
          ))}
          <div className="border-t border-slate-200 dark:border-slate-600 pt-1.5 flex justify-between font-bold text-slate-800 dark:text-slate-200">
            <span>Total</span>
            <span>${breakdown.total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
