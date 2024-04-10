const Wave = ({
  cor1,
  cor2,
  rotate,
  reflect,
  bgColor,
  className,
  waveContainerId,
}: {
  cor1: string
  cor2: string
  rotate?: boolean
  reflect?: boolean
  bgColor?: string
  className?: string
  waveContainerId?: string
}) => {
  return (
    <div className={`min-w-screen relative flex h-[100px] w-full overflow-hidden ${className ?? ""}`}>
      <div
        className="pointer-events-none absolute top-0 h-full w-full overflow-hidden"
        id={waveContainerId ?? "wave-container"}
      >
        <svg
          preserveAspectRatio="none"
          viewBox="0 0 2000 217"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            transform: `rotate(${rotate ? "180deg" : "0"}) scaleX(${reflect ? "-1" : "1"})`,
            backgroundColor: bgColor ? bgColor : "transparent",
          }}
        >
          <path
            d="M0 33.8826L66.6667 26.5185C133.333 19.4297 255.106 18.9479 388.439 33.8826C521.773 48.5419 666.667 63.2702 800 77.9295C933.333 92.5889 1013.49 90.9475 1146.82 61.8352C1280.15 32.4476 1466.67 0 1600 0C1733.33 0 1845.09 19.2232 1933.33 51.6705L2000 77.9295V144H1933.33C1866.67 144 1733.33 144 1600 144C1466.67 144 1333.33 144 1200 144C1066.67 144 933.333 144 800 144C666.667 144 533.333 144 400 144C266.667 144 133.333 144 66.6667 144H0V33.8826Z"
            fill={cor2}
          />
          <path
            d="M0 116.411V0C221.171 5.45015 266.667 109.006 400 130.908C533.333 152.406 666.667 120.108 800 82.462C933.334 44.4119 1066.67 2.02177 1200 1.71898C1333.33 2.02177 1466.67 44.4118 1600 60.8632C1733.33 76.709 1866.67 66.6162 1933.33 60.8632L2000 55.514V217H1933.33C1866.67 217 1733.33 217 1600 217C1466.67 217 1333.33 217 1200 217C1066.67 217 933.334 217 800 217C666.667 217 533.333 217 400 217C266.667 217 133.333 217 66.6667 217H0V116.411Z"
            fill={cor1}
          />
        </svg>
      </div>
    </div>
  )
}

export default Wave
