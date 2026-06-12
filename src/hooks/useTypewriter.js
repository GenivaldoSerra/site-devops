import { useState, useEffect, useRef } from 'react'

/**
 * useTypewriter — escreve linhas sequencialmente em loop
 * @param {string[]} lines - lista de comandos a digitar
 * @param {number} typeSpeed - ms por caractere
 * @param {number} pauseAfter - ms de pausa após linha completa
 */
export function useTypewriter(lines = [], typeSpeed = 50, pauseAfter = 1200) {
  const [displayed, setDisplayed] = useState([])
  const [currentLine, setCurrentLine] = useState(0)
  const [currentChar, setCurrentChar] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const timeoutRef = useRef(null)

  useEffect(() => {
    if (!lines.length) return

    const line = lines[currentLine]

    if (!isDeleting && currentChar < line.length) {
      timeoutRef.current = setTimeout(() => {
        setCurrentChar(c => c + 1)
        setDisplayed(prev => {
          const next = [...prev]
          next[currentLine] = line.slice(0, currentChar + 1)
          return next
        })
      }, typeSpeed)
    } else if (!isDeleting && currentChar === line.length) {
      if (currentLine < lines.length - 1) {
        timeoutRef.current = setTimeout(() => {
          setCurrentLine(l => l + 1)
          setCurrentChar(0)
        }, pauseAfter)
      } else {
        // Loop: recomeça do início
        timeoutRef.current = setTimeout(() => {
          setDisplayed([])
          setCurrentLine(0)
          setCurrentChar(0)
        }, pauseAfter * 2)
      }
    }

    return () => clearTimeout(timeoutRef.current)
  }, [currentChar, currentLine, isDeleting, lines, typeSpeed, pauseAfter])

  return { lines: displayed, currentLine, currentChar }
}
