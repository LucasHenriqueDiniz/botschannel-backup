"use client"
"use client"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"

const Timer = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const countdownDate = new Date("2024-04-17T00:00:00").getTime()

    const timer = setInterval(() => {
      const now = new Date().getTime()
      const distance = countdownDate - now

      const days = Math.floor(distance / (1000 * 60 * 60 * 24))
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((distance % (1000 * 60)) / 1000)

      setTimeLeft({ days, hours, minutes, seconds })
    }, 1000)

    return () => {
      clearInterval(timer)
    }
  }, [])

  const duration = 0.5

  return (
    <div className="flex space-x-4 text-5xl font-bold">
      <motion.span
        key={`days-${timeLeft.days}`}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: duration }}
      >
        {timeLeft.days}
      </motion.span>
      <span>dias</span>
      <motion.span
        key={`hours-${timeLeft.hours}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: duration }}
      >
        {timeLeft.hours}
      </motion.span>
      <span>horas</span>
      <motion.span
        key={`minutes-${timeLeft.minutes}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: duration }}
      >
        {timeLeft.minutes}
      </motion.span>
      <span>minutos</span>
      <motion.span
        key={`seconds-${timeLeft.seconds}`}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: duration }}
      >
        {timeLeft.seconds}
      </motion.span>
      <span>segundos</span>
    </div>
  )
}

export default Timer
