import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { NavigationMenuDemo } from "@/components/navbar/navbar"

export default function Home() {
  return (
    <>
      <NavigationMenuDemo />
      <main className="flex min-h-screen flex-col items-center px-4">
      {/*RAG CHAT*/}
      <section
        id="ask-me"
        className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-center gap-6"
      >
        <h1 className="text-center text-3xl font-bold tracking-tight">
          Tanyakan saya apa saja melalui RAG
        </h1>
        <Link
          href="/rag"
          className={buttonVariants({
            variant: "default",
            size: "lg",
            className: "h-14 gap-2.5 rounded-full px-8 text-lg",
          })}
        >
          Mulai Chat <ArrowRight />
        </Link>
      </section>

      <section id="experience" className="w-full max-w-3xl min-h-screen flex flex-col justify-center">
        <h2 className="text-2xl font-semibold">Experience</h2>
      </section>

      <section id="projects" className="w-full max-w-3xl min-h-screen flex flex-col justify-center">
        <h2 className="text-2xl font-semibold">Project</h2>
      </section>

      <section id="certification" className="w-full max-w-3xl min-h-screen flex flex-col justify-center">
        <h2 className="text-2xl font-semibold">Certification</h2>
      </section>

      <section id="contact" className="w-full max-w-3xl min-h-screen flex flex-col justify-center">
        <h2 className="text-2xl font-semibold">Contact</h2>
      </section>
    </main>
    </>
  )
}
