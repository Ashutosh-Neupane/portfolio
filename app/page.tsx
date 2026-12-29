import Image from "next/image"
import { ContactForm } from "@/components/contact-form"
import { Escalation } from "@/components/escalation"
import { caseStudies, clientWork, otherProjects, profile, tools } from "@/lib/content"

export default function Home() {
  return (
    <>
      <a href="#main" className="btn btn-solid absolute top-2 left-2 z-20 -translate-y-20 focus:translate-y-0">
        Skip to content
      </a>

      <header className="bg-sky">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-5">
          <a href="#main" className="text-xl font-bold">
            {profile.name}
          </a>
          <nav aria-label="Main" className="-mx-2 flex font-semibold">
            {["Work", "About", "Contact"].map((label) => (
              <a key={label} href={`#${label.toLowerCase()}`} className="px-2 py-2 hover:underline sm:px-3">
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="main">
        <div className="bg-sky">
          <div className="wrap pt-8 pb-10 sm:pt-10">
            <h1 className="max-w-4xl text-5xl leading-[1.02] font-extrabold sm:text-7xl">
              I build software that Nepal’s offices and businesses can run on.
            </h1>
            <p className="mt-6 max-w-2xl text-xl">
              I’m a software developer at Dots and Dashes Technology Services in Kathmandu. I work in Next.js and
              React, with Frappe, Node.js and Python behind them.
            </p>
          </div>
          <Escalation />
        </div>

      <section id="work" className="wrap py-20 sm:py-28">
        <h2 className="text-4xl font-bold sm:text-5xl">Open-source work</h2>
        <p className="mt-4 max-w-2xl text-xl">
          The demo above follows the rules in Nepal Civic, the first of three larger projects I maintain.
        </p>

        <div className="mt-14 grid gap-20">
          {caseStudies.map((project) => (
            <article key={project.title} className="grid gap-8 lg:grid-cols-[7fr_5fr] lg:gap-12">
              <Image
                {...project.image}
                alt={project.image.alt}
                sizes="(min-width: 1024px) 620px, 100vw"
                className="aspect-[16/10] w-full rounded-lg border border-line object-cover object-top"
              />
              <div>
                <h3 className="text-3xl leading-tight font-bold">{project.title}</h3>
                <p className="font-semibold text-moss">{project.summary}</p>
                <p className="mt-4">{project.description}</p>
                <ul className="mt-4 list-disc space-y-1 pl-5 marker:text-paddy">
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p className="mt-4 text-base text-moss">{project.stack}</p>
                <a href={project.href} className="link mt-4 inline-block py-1">
                  {project.title} on GitHub
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-ink py-20 text-white">
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold">Client work</h2>
            <p className="mt-2 text-sky">Built at Dots and Dashes Technology Services.</p>
            <dl className="mt-8 grid gap-5">
              {clientWork.map((item) => (
                <div key={item.name}>
                  <dt className="text-xl font-bold">{item.name}</dt>
                  <dd className="text-sky">{item.what}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="text-3xl font-bold">Smaller projects</h2>
            <p className="mt-2 text-sky">Built on my own time.</p>
            <dl className="mt-8 grid gap-5">
              {otherProjects.map((item) => (
                <div key={item.name}>
                  <dt className="text-xl font-bold">
                    <a
                      href={item.href}
                      className="underline decoration-mustard decoration-2 underline-offset-4 focus-visible:outline-mustard"
                    >
                      {item.name}
                    </a>
                  </dt>
                  <dd className="text-sky">{item.what}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="about" className="wrap grid gap-14 py-20 sm:py-28 lg:grid-cols-[7fr_5fr]">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-bold sm:text-5xl">How I work</h2>
          <p className="mt-6 text-xl">
            I start from the real workflow: who files it, who approves it, and what happens when nobody acts. The rules go
            in the server, not just the screen, and get tested against a live backend.
          </p>
          <p className="mt-4">
            I joined Dots and Dashes as an intern in June 2025 and became a software developer that September. I build
            Next.js frontends and the Frappe backends behind them, mostly for e-commerce and inventory.
          </p>
          <p className="mt-4">
            I hold a B.Sc. CSIT from Amrit Science Campus, Tribhuvan University. I’m open to full-stack and Frappe /
            ERPNext work, and to collaborating on software for Nepal.
          </p>
        </div>
        <dl className="grid content-start gap-5">
          {tools.map((tool) => (
            <div key={tool.area}>
              <dt className="font-bold">{tool.area}</dt>
              <dd className="text-moss">{tool.list}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="contact" className="bg-sky py-20 sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[5fr_7fr]">
          <div>
            <h2 className="text-4xl font-bold sm:text-5xl">Tell me what you need built</h2>
            <ul className="mt-6 grid gap-2">
              <li>
                <a className="link break-all" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </li>
              <li>
                <a className="link" href={`tel:${profile.phone.replace(/\s/g, "")}`}>
                  {profile.phone}
                </a>
              </li>
              <li>
                <a className="link" href={profile.linkedin}>
                  LinkedIn
                </a>
              </li>
              <li>
                <a className="link" href={profile.github}>
                  GitHub
                </a>
              </li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </section>

      </main>

      <footer className="wrap py-8 text-base text-moss">{profile.name}, Kathmandu</footer>
    </>
  )
}
