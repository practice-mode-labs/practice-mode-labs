import { ArrowRight } from "@phosphor-icons/react";

const pilotRatings = [
  { model: "GPT-6.1 Terra", elo: "1,374", record: "4–0", unfinished: "2" },
  { model: "Claude Sonnet 5.5", elo: "1,089", record: "3–2", unfinished: "1" },
  { model: "Kimi K3.1 Pro", elo: "831", record: "0–2", unfinished: "4" },
  { model: "DeepSeek V4 Pro", elo: "764", record: "0–3", unfinished: "3" },
];

export function Hero() {
  return (
    <section className="hero">
      <div className="shell hero-inner">
        <div className="hero-copy">
          <h1>Benchmarks for AI models on deep strategy games.</h1>
          <p className="hero-body">
            Practice Mode Labs turns real games into deterministic evaluation environments and
            reinforcement-learning tasks, alongside software for the players who study them.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="/stronghold-bench/">
              See Stronghold Bench
            </a>
            <a className="hero-text-link" href="/blog/stronghold-bench/">
              Read the pilot post <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <aside className="hero-board" aria-label="Stronghold Bench preliminary PvP leaderboard">
          <div className="board-head">
            <h2>Stronghold Bench · PvP pilot</h2>
            <p>12 side-swapped matches on Love Thy Neighbour (seed 1)</p>
          </div>
          <div className="board-table-wrap">
            <table className="board-table">
              <thead>
                <tr>
                  <th scope="col">Model</th>
                  <th scope="col">Elo</th>
                  <th scope="col">W–L</th>
                  <th scope="col">Cutoff</th>
                </tr>
              </thead>
              <tbody>
                {pilotRatings.map((row) => (
                  <tr key={row.model}>
                    <th scope="row">{row.model}</th>
                    <td>{row.elo}</td>
                    <td>{row.record}</td>
                    <td>{row.unfinished}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="board-note">
            CPU ladder (7 models, 3 maps): 4 beat the Rat; 0 beat Saladin or the Wolf.
          </p>
        </aside>
      </div>
    </section>
  );
}
