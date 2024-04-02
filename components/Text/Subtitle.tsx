const SubTitle = ({ children, mode }: { mode?: string; children: React.ReactNode }) => {
  const modeClass =
    mode === "dark" ? "text-gray-400" : mode === "highlight" ? "text-[var(--color-highlight)]" : "text-gray-500"
  return (
    <h3 className={`mb-8 mt-2 max-w-2xl text-center font-light md:text-lg lg:mb-8 lg:text-xl ${modeClass}`}>
      {children}
    </h3>
  )
}

export default SubTitle
