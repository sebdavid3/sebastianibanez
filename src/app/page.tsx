import { EvaHexField } from "@/components/evangelion/hex-field";
import { EvaShell } from "@/components/evangelion/shell";
import { EvaSystemMap } from "@/components/evangelion/system-map";
import { EvaWaveform } from "@/components/evangelion/waveform";
import "@/components/evangelion/styles/evangelion-meter.css";
import { Boot } from "@/components/site/boot";
import { ContactForm } from "@/components/site/contact-form";
import { Frame } from "@/components/site/frame";
import { TimeInRole } from "@/components/site/time-in-role";
import { areas, cadenzaErrorRate, contact, education, featured, jobs, otherProjects, skillMap } from "@/data/profile";
import Image from "next/image";
import type { ReactNode } from "react";

function Section({ id, title, label, children }: { id: string; title: string; label: string; children: ReactNode }) {
  return (
    <section id={id} className="site-section" aria-labelledby={`${id}-title`}>
      <header className="site-head">
        <span aria-hidden>{label}</span>
        <h2 id={`${id}-title`}>{title}</h2>
      </header>
      {children}
    </section>
  );
}

/** Header strip of a project file. */
function FileHead({ id, status }: { id: string; status: string }) {
  return (
    <div className="file-head">
      <span>Archive_ID: {id}</span>
      <span className="file-status"><i aria-hidden />{status}</span>
    </div>
  );
}

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="site-stack" aria-label="Built with">
      {items.map((s) => <li key={s} className="eu-badge">{s}</li>)}
    </ul>
  );
}

/** Symbol error rate, drawn on a 0 to 0.15 scale so both bars share one zero. */
function ErrorRate({ label, value, tone }: { label: string; value: number; tone: "red" | "mint" }) {
  return (
    <div className="eu-progress eu-mtr" data-tone={tone}>
      <div className="eu-prog-head">
        <span className="eu-field-label">{label}</span>
        <span className="eu-ctrl-val eu-mtr-val">{value.toFixed(3)}</span>
      </div>
      <div className="eu-prog-track" data-size="lg">
        <div className="eu-prog-fill eu-mtr-fill" style={{ width: `${(value / 0.15) * 100}%` }} />
      </div>
    </div>
  );
}

/** Unit-01's colours on the waveform. */
const WAVE = {
  background: "transparent",
  grid: "rgba(255,255,255,0.4)",
  carrier: "rgba(118, 88, 152, 0.5)",
  signal: ["rgba(168, 85, 247, 0.95)", "rgba(132, 76, 214, 0.9)", "rgba(82, 208, 83, 0.95)"] as [string, string, string],
  offset: "rgba(82, 208, 83, 0.55)",
  rail: "#a855f7",
};

export default function Home() {
  return (
    <EvaShell theme="original" className="site">
      <a className="site-skip" href="#main">Skip to content</a>
      <div className="site-unit" aria-hidden>
        <Image src="/images/eva-unit-01.png" alt="" fill priority sizes="100vw" quality={75} />
      </div>
      <Boot />

      <Frame>
        <main id="main">
          <section id="top" className="site-hero" aria-label="Introduction">
            <p className="site-tag">Software Engineer | Backend & Full-Stack</p>
            <h1 data-text="Sebastian Ibañez">Sebastian Ibañez</h1>
            <div className="site-wave" aria-hidden>
              <EvaWaveform axis={false} phase={14} cycles={2.4} speed={0.7} amplitude={0.4} colors={WAVE} />
            </div>
            <div className="site-actions">
              <a className="eu-btn site-btn" data-variant="primary" href={contact.cv} download>Download_CV</a>
              <a className="eu-btn site-btn" href="#projects">View_Projects</a>
              <a className="eu-btn site-btn" href={contact.github} target="_blank" rel="noopener">GitHub</a>
              <a className="eu-btn site-btn" href={contact.linkedin} target="_blank" rel="noopener">LinkedIn</a>
            </div>
          </section>

          <Section id="about" label="Subject_Background" title="01_About_Me">
            <p className="site-about">
              Full-stack software engineer who builds products end to end, from the database and API to web, desktop and
              mobile apps. Strongest in Java, TypeScript and Python, with hands-on experience in software where security
              and reliability matter. I take features from design to production, and I care about the &quot;why&quot;
              behind every decision.
            </p>
          </Section>

          <Section id="skills" label="Technical_Arsenal" title="02_Skills">
            <div className="site-map">
              <EvaSystemMap {...skillMap} aria-label="Skills by area. Select one to see where I used it." />
            </div>
            <dl className="site-skill-list">
              {areas.map((a) => (
                <div key={a.id}>
                  <dt>{a.label}</dt>
                  <dd>{a.skills.map((s) => s.name).join(", ")}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="experience" label="Operational_History" title="03_Experience">
            {jobs.map((j) => (
              <article key={j.company} className="site-job">
                <div className="site-job-top">
                  <div>
                    <h3>{j.role}</h3>
                    <p className="site-company">{j.company}</p>
                    <p className="site-when">{j.dates}, {j.place}</p>
                  </div>
                  <TimeInRole start={j.start} />
                </div>
                <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </article>
            ))}
          </Section>

          <Section id="projects" label="Classified_Archives" title="04_Projects">
            <div className="site-files">
              <article className="file file-wide">
                <FileHead id={featured.cadenza.id} status="Completed" />
                <div className="file-split">
                  <div className="file-copy">
                    <h3 data-text={featured.cadenza.title}>{featured.cadenza.title}</h3>
                    <p>
                      My thesis. A web platform that turns printed sheet music into editable MusicXML and MIDI. It runs on
                      an open-source recognition engine and adds music-theory validation, an interactive editor and
                      suggestions learned from each correction.
                    </p>
                    <Stack items={featured.cadenza.stack} />
                    <a className="eu-btn site-btn" href={featured.cadenza.href} target="_blank" rel="noopener">Cadenza on GitHub</a>
                  </div>
                  <figure className="site-meter">
                    <figcaption>Symbol error rate on 2,000 printed excerpts. Lower is better.</figcaption>
                    <ErrorRate label="Recognition engine alone" value={cadenzaErrorRate.before} tone="red" />
                    <ErrorRate label="With my correction stage" value={cadenzaErrorRate.after} tone="mint" />
                    <p className="site-meter-sum"><strong>28%</strong> lower error rate, without retraining the engine.</p>
                  </figure>
                </div>
              </article>

              <article className="file file-wide">
                <FileHead id={featured.haulcast.id} status="Stable" />
                <div className="file-split">
                  <div className="file-copy">
                    <h3 data-text={featured.haulcast.title}>{featured.haulcast.title}</h3>
                    <p>
                      A truck-route planner for real weather. It reads the forecast at each checkpoint for the hour the
                      truck arrives, ranks the routes by risk and explains why one wins.
                    </p>
                    <Stack items={featured.haulcast.stack} />
                    <a className="eu-btn site-btn" href={featured.haulcast.href} target="_blank" rel="noopener">Haulcast on GitHub</a>
                  </div>
                  <div className="site-hex">
                    <EvaHexField mode="spread" label={false} bands={false} frame={false} interactive={false} spreadDuration={16} spreadLoop
                      ariaLabel="Animation of a storm front spreading across a hexagonal map" />
                  </div>
                </div>
              </article>

              {otherProjects.map((p) => (
                <a key={p.id} className="file file-link" href={p.href} target="_blank" rel="noopener">
                  <FileHead id={p.id} status={p.status} />
                  <div className="file-copy">
                    <h3 data-text={p.title}>{p.title}</h3>
                    <p>{p.text}</p>
                    <Stack items={p.stack} />
                  </div>
                </a>
              ))}
            </div>
          </Section>

          <Section id="education" label="Academic_Synchronization" title="05_Education">
            <div className="site-edu">
              {education.map((e) => (
                <article key={e.what} className="edu">
                  <h3>{e.href ? <a href={e.href} target="_blank" rel="noopener">{e.what}</a> : e.what}</h3>
                  <p className="site-company">{e.where}</p>
                  <p className="site-when">{e.when}</p>
                  {e.note && <p>{e.note}</p>}
                </article>
              ))}
            </div>
          </Section>

          <Section id="contact" label="Establish_Connection" title="06_Contact_Me">
            <div className="site-contact">
              <div className="site-contact-copy">
                <p>I am looking for a full-time role, remote or in Barranquilla. I speak Spanish and English.</p>
                <a className="site-mail" href={`mailto:${contact.email}`}>{contact.email}</a>
              </div>
              <ContactForm />
            </div>
          </Section>
        </main>

        <footer className="site-foot">
          <p>Sebastian Ibañez, Barranquilla, Colombia</p>
          <p>Instruments from <a href="https://www.ff.bio/ui/evangelion" target="_blank" rel="noopener">EVA-UI</a>, MIT licensed.</p>
        </footer>
      </Frame>
    </EvaShell>
  );
}
