import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { RagChat } from "@/components/home/rag-chat"
import { buttonVariants } from "@/components/ui/button"

export default function RagPage() {
  return (
    <main className="flex min-h-screen flex-col items-center px-4 py-12">
      <div className="w-full max-w-2xl">
        <Link
          href="/"
          className={buttonVariants({ variant: "ghost", size: "sm" })}
        >
          <ArrowLeft />
          Kembali ke Beranda
        </Link>
      </div>

      <section className="flex w-full max-w-2xl flex-1 flex-col justify-center py-8">
        <h1 className="text-center text-3xl font-bold tracking-tight">
          Tanyakan Apa Saja
        </h1>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Ajukan pertanyaan seputar pengalaman, project, atau sertifikasi saya.
        </p>
        <RagChat />
      </section>
    </main>
  )
}
