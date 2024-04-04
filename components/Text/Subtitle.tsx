const SubTitle = ({ children, mode }: { mode?: string; children: React.ReactNode }) => {
  function getModeClass(mode: string) {
    switch (mode) {
      case "dark":
        return "text-gray-400 md:text-lg"
      case "highlight":
        return "text-[var(--color-highlight)] lg:text-xl"
      case "main":
        return "text-[var(--color-primary)] text-3xl font-extralight"
      default:
        return "text-gray-500 md:text-lg lg:text-xl"
    }
  }

  return (
    <h3 className={`mb-8 mt-2 max-w-2xl text-center font-light lg:mb-8 ${getModeClass(mode ? mode : "")}`}>
      {children}
    </h3>
  )
}

export default SubTitle
