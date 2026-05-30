import { useTypewriter } from '../../hooks/useTypewriter'

export default function Typewriter({ words, className = '', suffix = '' }) {
  const text = useTypewriter(words)

  return (
    <span className={className}>
      {text}
      <span className="animate-pulse text-cyan-500">|</span>
      {suffix}
    </span>
  )
}
