import { useState, useEffect, useCallback } from 'react'

export function useTypewriter(words, { typeSpeed = 100, deleteSpeed = 60, pauseTime = 2000 } = {}) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  const tick = useCallback(() => {
    const current = words[wordIndex]
    if (isDeleting) {
      setText(current.substring(0, text.length - 1))
    } else {
      setText(current.substring(0, text.length + 1))
    }
  }, [text, wordIndex, isDeleting, words])

  useEffect(() => {
    const current = words[wordIndex]
    let timeout

    if (!isDeleting && text === current) {
      timeout = setTimeout(() => setIsDeleting(true), pauseTime)
    } else if (isDeleting && text === '') {
      setIsDeleting(false)
      setWordIndex(i => (i + 1) % words.length)
    } else {
      timeout = setTimeout(tick, isDeleting ? deleteSpeed : typeSpeed)
    }

    return () => clearTimeout(timeout)
  }, [text, wordIndex, isDeleting, words, tick, typeSpeed, deleteSpeed, pauseTime])

  return text
}
