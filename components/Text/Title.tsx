const Title = ({ text }: { text: string }) => {
  return (
    <h1 className="mb-4 max-w-3xl text-center text-4xl font-extrabold leading-none tracking-tight dark:text-white md:text-5xl xl:text-6xl">
      {text}
    </h1>
  )
}

export default Title
