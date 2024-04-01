"use client"

import { useEffect, useState } from "react"

const Ondulado = ({ color, rotate, bgColor }: { color: string; rotate?: boolean; bgColor?: string }) => {
  const [viewportWidth, setViewportWidth] = useState(0)

  useEffect(() => {
    window.addEventListener("resize", () => {
      setViewportWidth(window.innerWidth)
    })
    setViewportWidth(window.innerWidth)
  }, [])

  const waveWidth = 143 // Width of the single wave SVG

  // Calculate the number of waves needed to cover the viewport
  const numWaves = Math.ceil(viewportWidth / waveWidth)

  return (
    <svg
      width={viewportWidth}
      height="19"
      viewBox={`0 1 ${numWaves * waveWidth} 19`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        backgroundColor: bgColor ? bgColor : "transparent",
        transform: `rotate(${rotate ? "180deg" : "0"})`,
        maxWidth: "100vw",
        overflow: "hidden",
      }}
    >
      {/* Repeat the wave pattern horizontally */}
      {Array(numWaves)
        .fill(null)
        .map((_, index) => (
          <path
            key={index}
            d="M16.3001 19C5.33852 19 9.72314 12.4231 0.223136 12.4231C0.222056 11.6923 0.223136 0 0.223136 0H144.185V12.4231C135.413 12.4231 136.877 19 125.915 19C114.954 19 118.608 12.4231 106.915 12.4231C95.2231 12.4231 101.069 19 88.6462 19C76.2231 19 82.0693 12.4231 71.8385 12.4231C61.6077 12.4231 65.9923 19 54.3 19C42.6077 19 46.2616 12.4231 35.3 12.4231C24.3385 12.4231 27.2616 19 16.3001 19Z"
            fill={color}
            transform={`translate(${index * waveWidth}, 0)`} // Translate each wave horizontally
          />
        ))}
    </svg>
  )
}

export default Ondulado
