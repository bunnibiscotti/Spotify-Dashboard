import "../App.css"

export default function Container({ children }: any) {
  return (
    <section className="min-h-screen from-purple-950 via-indigo-950 to-black px-6 py-8 text-white">
      <div className="mx-auto max-w-6xl">
        {children}
      </div>
    </section>
  )
}