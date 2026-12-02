import Reveal from "./ui/Reveal";
import knowledge from "../data/knowledge.json";

// "AI for learning" section: grounded answers, real-time coaching on mobile,
// active-learning UX and teaching. Content lives in knowledge.json -> learning
// so the AI chat and this section stay in sync.
export default function LearningAI() {
  const l = knowledge.learning;

  return (
    <section id="learning" className="py-24 px-6 md:px-10 max-w-6xl mx-auto text-left transition-colors">
      <Reveal>
        <p className="eyebrow mb-4">Focus · AI for learning</p>
        <h2 className="font-display font-medium text-3xl md:text-5xl tracking-tight mb-5" style={{ color: "var(--text-primary)" }}>
          {l.heading} <span style={{ color: "var(--text-secondary)" }}>{l.heading_muted}</span>
        </h2>
        <p className="mb-14 max-w-2xl text-sm md:text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          {l.intro}
        </p>
      </Reveal>

      {/* Evidence cards */}
      <div className="grid md:grid-cols-2 gap-5 mb-20">
        {l.pillars.map((p, idx) => (
          <Reveal key={p.title} delay={idx * 0.05}>
            <div className="glow-card p-7 md:p-8 h-full flex flex-col">
              <div className="font-mono-ui text-[11px] uppercase tracking-[0.2em] mb-4" style={{ color: "var(--text-secondary)" }}>
                {String(idx + 1).padStart(2, "0")} · {p.source}
              </div>
              <h3 className="font-display font-medium text-xl md:text-2xl mb-4" style={{ color: "var(--text-primary)" }}>
                {p.title}
              </h3>
              <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--text-secondary)" }}>
                {p.evidence}
              </p>
              {p.facts && (
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {p.facts.map((f) => (
                    <span
                      key={f}
                      className="font-mono-ui px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider border"
                      style={{ borderColor: "var(--glass-border)", color: "var(--text-secondary)" }}
                    >
                      {f}
                    </span>
                  ))}
                </div>
              )}
              <p className="hairline-t pt-4 mt-auto text-sm leading-relaxed" style={{ color: "var(--text-primary)" }}>
                <span className="font-mono-ui text-[10px] uppercase tracking-[0.18em] mr-2" style={{ color: "var(--text-secondary)" }}>
                  For learners
                </span>
                {p.for_learning}
              </p>
              {p.link && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-ui text-[11px] uppercase tracking-[0.18em] mt-4 transition hover:opacity-70"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {p.link_label} ↗
                </a>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      {/* Approach: a textbook-grounded tutor pipeline */}
      <Reveal>
        <div className="hairline-t pt-12">
          <p className="eyebrow mb-4">How I would approach it</p>
          <h3 className="font-display font-medium text-2xl md:text-3xl tracking-tight mb-3" style={{ color: "var(--text-primary)" }}>
            {l.approach.title}
          </h3>
          <p className="mb-10 max-w-2xl text-sm md:text-[15px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            {l.approach.subtitle}
          </p>
        </div>
      </Reveal>

      <Reveal>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-12">
          {l.approach.steps.map((s, i) => (
            <li key={s.name} className="relative rounded-xl border p-5 h-full" style={{ borderColor: "var(--glass-border)", backgroundColor: "var(--glass-bg)" }}>
              <div className="font-mono-ui text-[10px] uppercase tracking-[0.2em] mb-3" style={{ color: "var(--text-secondary)" }}>
                Step {i + 1}
              </div>
              <div className="font-display font-medium text-base mb-2" style={{ color: "var(--text-primary)" }}>
                {s.name}
              </div>
              <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {s.detail}
              </p>
              {i < l.approach.steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden lg:flex absolute -right-[14px] top-1/2 -translate-y-1/2 w-6 h-6 rounded-full items-center justify-center text-xs z-10 border"
                  style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--glass-border)", color: "var(--text-secondary)" }}
                >
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-x-10 gap-y-6">
        {l.approach.principles.map((pr, idx) => (
          <Reveal key={pr.name} delay={idx * 0.05}>
            <div className="hairline-t pt-5">
              <div className="font-display font-medium text-base md:text-lg mb-2" style={{ color: "var(--text-primary)" }}>
                {pr.name}
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {pr.detail}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
