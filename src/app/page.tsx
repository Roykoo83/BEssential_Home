import { Hero } from "@/components/sections/hero"
import { ServiceGrid } from "@/components/sections/service-grid"
import { About } from "@/components/sections/about"
import { Roadmap } from "@/components/sections/roadmap"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Hero />
      <About />
      <ServiceGrid />
      <Roadmap />
    </main>
  )
}
