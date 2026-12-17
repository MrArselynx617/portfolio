import { Download, MapPin } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { CopyEmail } from "@/components/CopyEmail";
import { PinHeader, SocialRail } from "@/components/PinHeader";
import { profile, skills, education, certifications } from "@/data/profile";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
      <div className="grid gap-10 md:grid-cols-[200px_1fr]">
        <h2 className="text-3xl font-semibold tracking-tight md:sticky md:top-24 md:self-start">{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="board">
      <Nav />
      <SocialRail />
      <main>
        <Hero />

        <Section id="about" title="About">
          <p className="max-w-2xl text-xl leading-relaxed md:text-2xl">{profile.summary}</p>
          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-8 lg:grid-cols-4">
            {profile.stats.map((s) => (
              <div key={s.label} className="border-l-2 border-copper pl-4">
                <dt className="text-sm text-silk-dim">{s.label}</dt>
                <dd className="mt-1 text-2xl font-semibold">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <div className="bg-mask-deep/50">
          <Section id="experience" title="Experience">
            <Experience />
          </Section>
        </div>

        <Section id="projects" title="Projects">
          <Projects />
        </Section>

        <div className="bg-mask-deep/50">
          <Section id="skills" title="Skills">
            <dl className="divide-y divide-line">
              {skills.map((g) => (
                <div key={g.group} className="grid gap-3 py-5 first:pt-0 sm:grid-cols-[180px_1fr]">
                  <dt className="font-medium text-copper">{g.group}</dt>
                  <dd>
                    <ul className="flex flex-wrap gap-2">
                      {g.items.map((it) => (
                        <li key={it} className="rounded-sm border border-line bg-mask-raised/40 px-2.5 py-1 text-sm">
                          {it}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </Section>
        </div>

        <Section id="education" title="Education">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="font-mono text-sm text-copper">{education.period}</p>
              <h3 className="mt-1 text-2xl font-semibold">{education.degree}</h3>
              <p className="mt-1 text-silk-dim">{education.school}</p>
              <p className="mt-4 inline-block rounded-sm border border-copper px-3 py-1.5 text-copper">{education.honor}</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold">Certifications</h3>
              <ul className="mt-4 space-y-5">
                {certifications.map((c) => (
                  <li key={c.title} className="border-l-2 border-trace pl-4">
                    <p className="font-medium">{c.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-silk-dim">{c.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <div className="border-t border-line bg-mask-deep">
          <Section id="contact" title="Contact">
            <p className="max-w-xl text-lg leading-relaxed text-silk-dim">
              Open to roles in software, embedded systems and quality assurance. Email is the fastest way to reach me.
            </p>
            <div className="mt-8">
              <CopyEmail email={profile.email} />
            </div>
            <p className="mt-4 flex items-center gap-2 text-silk-dim">
              <MapPin className="h-4 w-4" aria-hidden="true" /> {profile.location}
            </p>
            <div className="mt-10">
              <PinHeader size="lg" />
            </div>
            <a
              href={profile.cvPath}
              download
              className="mt-10 inline-flex items-center gap-2 rounded-sm bg-copper px-5 py-3 font-medium text-mask-deep transition-transform hover:-translate-y-0.5"
            >
              <Download className="h-4 w-4" aria-hidden="true" /> Download CV (PDF)
            </a>
          </Section>
        </div>
      </main>

      <footer className="border-t border-line bg-mask-deep">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 py-8 text-sm text-silk-dim md:px-10">
          <p>© {2026} {profile.name}</p>
          <a href="#top" className="hover:text-copper">
            Back to top
          </a>
        </div>
      </footer>
    </div>
  );
}
