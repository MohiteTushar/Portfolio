import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'

const responses = {
  'kubectl get pods': 'NAME                     READY   STATUS    RESTARTS   AGE\napi-server-7d8f          1/1     Running   0          12h\nweb-frontend-9a2b        1/1     Running   0          12h\nredis-cache-2b7c         1/1     Running   0          6h',
  'kubectl get nodes': 'NAME     STATUS   ROLES    AGE   VERSION\nnode-1   Ready    <none>   30d   v1.28\nnode-2   Ready    <none>   30d   v1.28\nnode-3   Ready    <none>   28d   v1.28',
  'docker ps': 'CONTAINER ID   IMAGE          STATUS         PORTS                 NAMES\na1b2c3d4e5f6   nginx:latest   Up 2 hours     0.0.0.0:80->80/tcp   web-prod\nf6e5d4c3b2a1   postgres:16    Up 2 hours     5432/tcp              db-main',
  'aws s3 ls': '2025-01-15 10:30:12 my-app-static-assets\n2025-03-20 14:22:08 filesure-backups\n2025-06-01 09:00:00 terraform-state\n2026-05-30 12:00:00 deployment-logs',
  'ls -la': 'total 128\ndrwxr-xr-x  12 root root  4096 May 30 12:00 .\ndrwxr-xr-x  12 root root  4096 May 30 12:00 ..\n-rw-r--r--   1 root root  1024 May 30 12:00 Dockerfile\n-rw-r--r--   1 root root   512 May 30 12:00 docker-compose.yml\ndrwxr-xr-x   3 root root  4096 May 30 12:00 kubernetes\ndrwxr-xr-x   5 root root  4096 May 30 12:00 terraform\n-rw-r--r--   1 root root  2048 May 30 12:00 .github/workflows/deploy.yml',
  'whoami': 'devops@tushar-mohite',
  'uname -a': 'Linux tushar-devops 5.15.0-107-generic #117-Ubuntu SMP x86_64 GNU/Linux',
  'df -h': 'Filesystem      Size  Used Avail Use% Mounted on\n/dev/sda1       98G   45G   53G  46% /\n/dev/sdb1      500G  120G  380G  24% /data',
  'free -h': '              total        used        free      shared  buff/cache   available\nMem:           15Gi        6.2Gi       2.1Gi       0.5Gi       6.7Gi        8.1Gi\nSwap:          2.0Gi        0.2Gi       1.8Gi',
  'help': 'Available commands:\n  kubectl get pods   - List Kubernetes pods\n  kubectl get nodes  - List cluster nodes\n  docker ps          - List running containers\n  aws s3 ls          - List S3 buckets\n  ls -la             - List directory\n  whoami             - Current user\n  uname -a           - System info\n  df -h              - Disk usage\n  free -h            - Memory usage\n  clear              - Clear terminal\n  help               - Show this help',
}

export default function LinuxSandbox() {
  const [history, setHistory] = useState([{ cmd: 'help', output: responses.help }])
  const [input, setInput] = useState('')
  const endRef = useRef(null)

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [history])

  const submit = (e) => {
    e.preventDefault()
    const cmd = input.trim().toLowerCase()
    if (!cmd) return

    let output = `$ ${input}`
    if (cmd === 'clear') {
      setHistory([])
      setInput('')
      return
    }
    if (responses[cmd]) output += '\n' + responses[cmd]
    else output += '\ncommand not found: ' + input

    setHistory(h => [...h, { cmd: input, output }])
    setInput('')
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-200 dark:border-slate-700">
      <h3 className="text-xl font-bold mb-6">Linux Command Sandbox</h3>

      <div className="bg-slate-900 text-green-400 rounded-xl p-4 font-mono text-xs h-64 overflow-y-auto mb-4">
        {history.map((h, i) => (
          <pre key={i} className="whitespace-pre-wrap mb-2">{h.output}</pre>
        ))}
        <div ref={endRef} />
      </div>

      <form onSubmit={submit} className="flex gap-2">
        <span className="text-cyan-500 font-mono text-sm self-center">$</span>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type a command (try: help, kubectl get pods, docker ps)..."
          className="flex-1 px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 font-mono text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none"
        />
        <button type="submit" className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-sm hover:opacity-90 transition-opacity cursor-pointer">
          Run
        </button>
      </form>
    </motion.div>
  )
}
