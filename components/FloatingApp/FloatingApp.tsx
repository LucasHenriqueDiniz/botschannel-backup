"use client"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import { CiAlarmOff } from "react-icons/ci"

interface AppType {
  id: number
  icon: JSX.Element
  color: string
  size: string
}

const AppIcon = ({ app }: { app: AppType }) => {
  const [isHovered, setIsHovered] = useState(false)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const randomX = Math.floor(Math.random() * window.innerWidth)
    const randomY = Math.floor(Math.random() * window.innerHeight)
    setPosition({ x: randomX, y: randomY })
  }, [])

  const handleMouseEnter = () => setIsHovered(true)
  const handleMouseLeave = () => setIsHovered(false)

  return (
    <motion.div
      initial={{ x: position.x, y: position.y, scale: 0.8, opacity: 0.5 }}
      animate={{
        scale: isHovered ? 1.2 : 1,
        opacity: isHovered ? 1 : 0.8,
        y: isHovered ? position.y + 20 : position.y,
      }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`absolute cursor-pointer items-center justify-center rounded-full p-4 shadow-md ${app.color} ${app.size}`}
    >
      {app.icon}
    </motion.div>
  )
}

const AppList = ({ apps }: { apps: AppType[] }) => {
  // const numCols = 3
  // const numRows = Math.ceil(apps.length / numCols)
  // const rowHeight = `calc(100% / ${numRows})`

  return (
    <div className="relative h-full w-full p-4">
      {apps.map((app, index) => {
        // const row = Math.floor(index / numCols)
        // const col = index % numCols

        return <AppIcon key={app.id} app={app} />
      })}
    </div>
  )
}

const FloatingApps = () => {
  const apps = [
    {
      id: 1,
      icon: <CiAlarmOff className="text-white" />,
      color: "bg-blue-500",
      size: "w-12 h-12",
    },
    {
      id: 2,
      icon: <i className="fab fa-twitter text-white"></i>,
      color: "bg-blue-400",
      size: "w-10 h-10",
    },
    {
      id: 3,
      icon: <i className="fab fa-instagram text-white"></i>,
      color: "bg-pink-500",
      size: "w-12 h-12",
    },
    {
      id: 4,
      icon: <i className="fab fa-facebook text-white"></i>,
      color: "bg-blue-700",
      size: "w-10 h-10",
    },
    {
      id: 5,
      icon: <i className="fab fa-linkedin text-white"></i>,
      color: "bg-blue-700",
      size: "w-10 h-10",
    },
    {
      id: 6,
      icon: <i className="fab fa-whatsapp text-white"></i>,
      color: "bg-green-500",
      size: "w-12 h-12",
    },
    {
      id: 7,
      icon: <i className="fab fa-youtube text-white"></i>,
      color: "bg-red-500",
      size: "w-12 h-12",
    },
    {
      id: 8,
      icon: <i className="fab fa-tiktok text-white"></i>,
      color: "bg-black",
      size: "w-12 h-12",
    },
    {
      id: 9,
      icon: <i className="fab fa-snapchat text-white"></i>,
      color: "bg-yellow-500",
      size: "w-12 h-12",
    },
  ]

  return (
    <div className="relative h-full w-full p-4">
      <AppList apps={apps} />
    </div>
  )
}

export default FloatingApps
