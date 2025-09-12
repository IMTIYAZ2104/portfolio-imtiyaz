import { useEffect, useState } from "react"

interface Star {
  id: number
  size: number
  speed: number
  delay: number
  x: number
  opacity: number
}

export function AnimatedBackground() {
  const [stars, setStars] = useState<Star[]>([])

  useEffect(() => {
    // Generate random stars
    const generateStars = () => {
      const starCount = 15 // Fewer stars to avoid distraction
      const newStars: Star[] = []

      for (let i = 0; i < starCount; i++) {
        newStars.push({
          id: i,
          size: Math.random() * 3 + 1, // 1-4px
          speed: Math.random() * 20 + 15, // 15-35s duration
          delay: Math.random() * 10, // 0-10s delay
          x: Math.random() * 100, // 0-100% horizontal position
          opacity: Math.random() * 0.6 + 0.2, // 0.2-0.8 opacity
        })
      }

      setStars(newStars)
    }

    generateStars()
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Gradient Space Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand/5 to-transparent dark:via-brand/10 transition-colors duration-500" />
      
      {/* Subtle Grid Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_2px_2px,hsl(var(--border)/0.3)_1px,transparent_0)] bg-[length:48px_48px] opacity-20 dark:opacity-40" />
      
      {/* Falling Stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute w-1 h-1 rounded-full bg-brand/60 dark:bg-brand/80 animate-fall-star motion-reduce:animate-none"
          style={{
            left: `${star.x}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDuration: `${star.speed}s`,
            animationDelay: `${star.delay}s`,
            opacity: star.opacity,
            filter: 'drop-shadow(0 0 4px hsl(var(--brand) / 0.5))',
          }}
        />
      ))}
      
      {/* Large Floating Elements for Parallax */}
      <div 
        className="absolute top-1/4 left-1/6 w-3 h-3 rounded-full bg-brand/20 dark:bg-brand/40 animate-float-slow motion-reduce:animate-none"
        style={{ filter: 'blur(0.5px)' }}
      />
      <div 
        className="absolute top-2/3 right-1/5 w-2 h-2 rounded-full bg-brand/15 dark:bg-brand/30 animate-float-medium motion-reduce:animate-none"
        style={{ filter: 'blur(0.5px)' }}
      />
      <div 
        className="absolute bottom-1/4 left-2/3 w-4 h-4 rounded-full bg-brand/10 dark:bg-brand/25 animate-float-fast motion-reduce:animate-none"
        style={{ filter: 'blur(1px)' }}
      />
    </div>
  )
}