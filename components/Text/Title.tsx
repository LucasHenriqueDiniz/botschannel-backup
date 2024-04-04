const Title = ({ children, mode, id }: { children: React.ReactNode; mode?: string; id?: string }) => {
  const modeClass =
    mode === "dark" ? "text-white" : mode === "highlight" ? "text-[var(--color-highlight)]" : "text-gray-900"
  return (
    <h1
      {...(id && { id: id })}
      className={`mb-4 max-w-3xl text-center text-4xl font-extrabold leading-none tracking-tight md:text-5xl xl:text-6xl ${modeClass}`}
    >
      {children}
    </h1>
  )
}

export default Title
