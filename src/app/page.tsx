import Link from "next/link";
import { services, projects } from "@/data/site";
import { ExplodedSystem } from "@/components/exploded-system";
import { HeroVisual } from "@/components/hero-visual";

const projectVisual: Record<string, string> = {
  "b2b-flight-booking": "b2b-flight-booking-platform",
  "ai-real-estate-brochure": "ai-real-estate-brochure-generator",
  "ugc-video-pipeline": "ugc-video-generation-pipeline",
};

const evidence: Record<string, { src: string; alt: string }> = {
  "youngs-pest-control": {
    src: "/projects/evidence/youngs-dashboard.webp",
    alt: "Actual Youngs Pest Control AI dashboard",
  },
  "yazdan-properties": {
    src: "/projects/evidence/yazdan-inbound.webp",
    alt: "Actual Yazdan inbound WhatsApp AI workflow",
  },
  "ai-voice-clinic": {
    src: "/projects/evidence/clinic-client-management-redacted.webp",
    alt: "Redacted AI Voice Clinic management interface",
  },
};

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Technology engineering · Nigeria & beyond</span>
            <h1 className="display">
              Building Intelligent Systems.{" "}
              <span style={{ color: "var(--orange)" }}>
                Engineering What&apos;s Next.
              </span>
            </h1>
            <p>
              We engineer AI systems, connected automation and custom software that help
              ambitious businesses solve real problems and move forward with confidence.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/contact">
                Discuss a project ↗
              </Link>
              <Link className="btn btn-outline" href="/services">
                Explore our capabilities →
              </Link>
            </div>
            <div className="hero-proof">
              <span>In-house engineering team</span>
              <span>End-to-end delivery</span>
              <span>Nigeria · Global projects</span>
            </div>
          </div>
          <div className="hero-art">
            <HeroVisual />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">Who we are</span>
          <h2 className="section-title" style={{ maxWidth: 760 }}>
            Engineering practical technology for complex business needs.
          </h2>
          <p className="muted" style={{ maxWidth: 780, lineHeight: 1.95 }}>
            Sparkforge Technologies is a multi-disciplinary technology engineering company
            focused on designing, developing and delivering intelligent systems, custom
            software and connected digital solutions. Our in-house team brings together
            developers and technical specialists across AI, automation, software engineering,
            commerce, communication infrastructure and interactive technologies.
          </p>
          <Link className="btn btn-outline" href="/about">
            Discover Sparkforge →
          </Link>
        </div>
      </section>

      <section className="section" style={{ background: "#f0eade" }}>
        <div className="container">
          <span className="eyebrow">What we engineer</span>
          <h2 className="section-title" style={{ maxWidth: 700 }}>
            Eight divisions. One connected engineering approach.
          </h2>
          <div className="cards-3 service-card-grid">
            {services.map((service, index) => (
              <Link
                href={"/services/" + service.slug}
                className={"card service-card service-card-" + index}
                key={service.slug}
              >
                <span className="service-visual" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <b>{service.number}</b>
                </span>
                <span className="number">{service.number} / DIVISION</span>
                <h3>{service.title}</h3>
                <p>{service.short}</p>
                <span className="service-card-link">
                  Explore division <span aria-hidden="true">↗</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ExplodedSystem />

      <section className="section">
        <div className="container">
          <span className="eyebrow">Selected engineering work</span>
          <h2 className="section-title">
            Systems built to solve. Technology made tangible.
          </h2>
          <p className="muted" style={{ maxWidth: 700, lineHeight: 1.8 }}>
            A selection of completed implementations across voice AI, business automation,
            commerce, software and connected infrastructure. Visuals are identified as
            implementation evidence or conceptual illustrations.
          </p>
          <div className="cards-3">
            {projects.filter((project) => project.featured).map((project, index) => {
              const proof = evidence[project.slug];
              const illustration = projectVisual[project.slug] ?? project.slug;

              return (
                <Link
                  href={"/projects/" + project.slug}
                  className="card project-card"
                  key={project.slug}
                >
                  <div className={"project-art project-art-" + (index % 8)}>
                    {proof ? (
                      <>
                        <img
                          className="project-evidence-thumb"
                          src={proof.src}
                          alt={proof.alt}
                          loading="lazy"
                        />
                        <span className="evidence-card-label">
                          IMPLEMENTATION EVIDENCE
                        </span>
                      </>
                    ) : (
                      <>
                        <img
                          src={"/projects/" + illustration + ".svg"}
                          alt={"Conceptual illustration for " + project.title}
                          loading="lazy"
                        />
                        <span className="evidence-card-label">
                          CONCEPTUAL ILLUSTRATION
                        </span>
                      </>
                    )}
                  </div>
                  <div className="project-info">
                    <span className="number">{project.category}</span>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                    <span className="project-link">View project details ↗</span>
                  </div>
                </Link>
              );
            })}
          </div>
          <Link className="btn btn-dark" href="/projects" style={{ marginTop: 24 }}>
            Explore portfolio →
          </Link>
        </div>
      </section>

      <section className="section" style={{ background: "var(--navy)", color: "white" }}>
        <div className="container">
          <span className="eyebrow">How we work</span>
          <h2 className="section-title" style={{ color: "white", maxWidth: 650 }}>
            A clear path from challenge to working system.
          </h2>
          <div className="cards-3 process-grid">
            {[
              "Discover & assess",
              "Architect & plan",
              "Build & integrate",
              "Test & refine",
              "Deploy & hand over",
              "Support & evolve",
            ].map((step, index) => (
              <div className="process-step" key={step}>
                <span className="process-index">0{index + 1}</span>
                <h3>{step}</h3>
                <p>
                  Clear requirements, technical direction and coordinated delivery keep work
                  aligned with the intended outcome.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">Have a project in mind?</span>
          <h2 className="section-title">
            Let&apos;s engineer the next step of your business.
          </h2>
          <Link className="btn btn-primary" href="/contact">
            Start a conversation ↗
          </Link>
        </div>
      </section>
    </main>
  );
}
