import { SiteHeader } from "@/components/site-header"
import { About } from "@/components/sections/about"
import { Contact } from "@/components/sections/contact"
import { Education } from "@/components/sections/education"
import { Experience } from "@/components/sections/experience"
import { Hero } from "@/components/sections/hero"
import { Interests } from "@/components/sections/interests"
import { Projects } from "@/components/sections/projects"
import { SiteFooter } from "@/components/sections/site-footer"
import { TechMarquee } from "@/components/sections/tech-marquee"

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Hero />
        <TechMarquee />
        <Projects />
        <About />
        <Experience />
        <Education />
        <Interests />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
