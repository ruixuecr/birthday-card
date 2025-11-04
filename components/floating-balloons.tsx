"use client"

export default function FloatingBalloons() {
  const balloons = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 0.5,
    duration: 4 + Math.random() * 2,
    color: [
      "from-red-400 to-pink-400",
      "from-blue-400 to-purple-400",
      "from-yellow-300 to-orange-400",
      "from-green-400 to-teal-400",
    ][Math.floor(Math.random() * 4)],
  }))

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {balloons.map((balloon) => (
        <div
          key={balloon.id}
          className="absolute w-8 h-10 rounded-full opacity-60 animate-float"
          style={{
            left: `${balloon.left}%`,
            bottom: "-40px",
            animation: `float ${balloon.duration}s ease-in-out infinite`,
            animationDelay: `${balloon.delay}s`,
          }}
        >
          <div className={`w-full h-8 rounded-full bg-gradient-to-b ${balloon.color}`}></div>
          <div className="w-0.5 h-2 bg-gray-400 mx-auto"></div>
        </div>
      ))}
    </div>
  )
}
