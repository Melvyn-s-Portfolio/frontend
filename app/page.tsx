import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { NavigationMenuDemo } from "@/components/navbar/navbar"

export default function Home() {
  return (
    <>
      <NavigationMenuDemo />
      <main className="flex min-h-screen flex-col items-center">
        {/* RAG CHAT / HERO */}
        <section
          id="ask-me"
          className="relative flex min-h-screen w-full items-center overflow-hidden px-6 pt-24 pb-12"
        >
          {/* Cat tumpah besar berwarna hitam di sisi kanan */}
          <svg
            viewBox="0 0 800 900"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 hidden h-full w-[52%] fill-black md:block dark:fill-neutral-900"
          >
            <path d="M220,0 L800,0 L800,720 C720,820 560,860 420,810 C280,760 210,640 120,560 C30,480 -20,390 40,290 C100,190 190,110 220,0 Z" />
          </svg>

          <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-2">
            {/* Kiri: Perkenalan singkat + Mulai Chat */}
            <div className="flex flex-col items-start gap-5">
              <span className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                Full Stack Developer · Mahasiswa BINUS
              </span>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Halo, saya Melvyn
              </h1>
              <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
                Saya seorang Full Stack Developer dan mahasiswa BINUS University
                yang fokus membangun aplikasi web modern serta integrasi AI.
              </p>
              <h3>
                Tanyakan apa saja seputar pengalaman, project, atau sertifikasi
                saya melalui asisten RAG.
              </h3>
              <Link
                href="/rag"
                className={buttonVariants({
                  variant: "default",
                  size: "lg",
                  className: "mt-2 h-14 gap-2.5 rounded-full px-8 text-lg",
                })}
              >
                Mulai Chat Dengan RAG<ArrowRight />
              </Link>
            </div>
          </div>
        </section>

      <section id="projects" className="w-full max-w-3xl min-h-screen flex flex-col justify-center">
        <h2 className="text-2xl font-semibold">Project</h2>
      </section>

      <section id="experience" className="w-full max-w-3xl min-h-screen flex flex-col justify-center">
        <h2 className="text-2xl font-semibold">Experience</h2>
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
