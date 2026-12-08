const pillars = [
  {
    title: "Deterministic referee",
    body: "Matches advance in lockstep slices with seat-scoped observations and signed episode logs, so any run can be audited and replayed tick-for-tick.",
  },
  {
    title: "Competing objectives",
    body: "Every turn trades off economy, morale, fortification, and military timing. There is no single-step shortcut to winning a siege.",
  },
  {
    title: "Built for evals and RL",
    body: "The same headless environment serves frontier LLM leagues and open-weight RL training through PettingZoo and Prime Intellect verifiers v1.",
  },
];

export function MethodSection() {
  return (
    <section className="section" id="method">
      <div className="shell">
        <div className="section-heading">
          <h2>Method</h2>
          <p>
            Each benchmark runs the real game rules inside an isolated referee and distributes none
            of the game’s files.
          </p>
        </div>

        <div className="pillars-grid">
          {pillars.map((item) => (
            <article className="pillar" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
