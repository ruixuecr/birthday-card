"use client"

import { useEffect, useState } from "react"

export default function Confetti() {
  const [confetti, setConfetti] = useState<Array<{ id: number; left: number; delay: number }>>([])

  useEffect(() => {
    const pieces = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.5,
    }))
    setConfetti(pieces)

    const timer = setTimeout(() => setConfetti([]), 3000)
    return () => clearTimeout(timer)
  }, [])

  const colors = ["bg-pink-400", "bg-purple-400", "bg-blue-400", "bg-yellow-300", "bg-red-400", "bg-green-400"]

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className={`absolute w-2 h-2 ${colors[Math.floor(Math.random() * colors.length)]} rounded-full animate-confetti`}
          style={{
            left: `${piece.left}%`,
            top: "-10px",
            animation: `confetti-fall 3s ease-in forwards`,
            animationDelay: `${piece.delay}s`,
          }}
        />
      ))}
    </div>
  )
}
