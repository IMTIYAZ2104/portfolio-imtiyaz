import React, { useState, useEffect } from 'react'

interface TypingAnimationProps {
  texts: string[]
  className?: string
  speed?: number
  cursorColor?: string
}

export function TypingAnimation({ 
  texts, 
  className = '', 
  speed = 100, 
  cursorColor = '#14B8A6' 
}: TypingAnimationProps) {
  const [displayedText, setDisplayedText] = useState('')
  const [currentLineIndex, setCurrentLineIndex] = useState(0)
  const [currentCharIndex, setCurrentCharIndex] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const [showCursor, setShowCursor] = useState(true)

  // Check for reduced motion preference
  const prefersReducedMotion = typeof window !== 'undefined' && 
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (prefersReducedMotion) {
      // Show full text immediately for accessibility
      setDisplayedText(texts.join('\n'))
      setIsComplete(true)
      return
    }

    if (currentLineIndex < texts.length) {
      const currentLine = texts[currentLineIndex]
      
      if (currentCharIndex < currentLine.length) {
        const timer = setTimeout(() => {
          setDisplayedText(prev => {
            const lines = prev.split('\n')
            if (lines.length <= currentLineIndex) {
              lines.push('')
            }
            lines[currentLineIndex] = currentLine.slice(0, currentCharIndex + 1)
            return lines.join('\n')
          })
          setCurrentCharIndex(prev => prev + 1)
        }, speed)

        return () => clearTimeout(timer)
      } else {
        // Move to next line
        const timer = setTimeout(() => {
          setCurrentLineIndex(prev => prev + 1)
          setCurrentCharIndex(0)
        }, speed * 3) // Pause between lines

        return () => clearTimeout(timer)
      }
    } else {
      setIsComplete(true)
    }
  }, [currentLineIndex, currentCharIndex, texts, speed, prefersReducedMotion])

  // Cursor blinking effect
  useEffect(() => {
    const cursorTimer = setInterval(() => {
      setShowCursor(prev => !prev)
    }, 530)

    return () => clearInterval(cursorTimer)
  }, [])

  return (
    <div className={className} aria-label={texts.join(' ')}>
      <pre className="whitespace-pre-wrap font-inherit">
        {displayedText}
        <span 
          className="inline-block w-0.5 h-[1em] ml-1 animate-pulse"
          style={{ 
            backgroundColor: showCursor ? cursorColor : 'transparent',
            opacity: isComplete ? (showCursor ? 1 : 0) : 1
          }}
        />
      </pre>
    </div>
  )
}