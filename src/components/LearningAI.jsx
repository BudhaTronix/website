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
      <div className="grid md:grid-cols-2 gap-5">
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

    </section>
  );
}
