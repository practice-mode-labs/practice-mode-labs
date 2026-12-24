import { ArrowRight } from "@phosphor-icons/react";

// Stronghold Bench match run-096: three plans from each turn, played by one script for both sides.
const rewinds = [
  { turn: 20, wins: 3, draws: 0, losses: 0 },
  { turn: 25, wins: 3, draws: 0, losses: 0 },
  { turn: 30, wins: 2, draws: 1, losses: 0 },
  { turn: 35, wins: 0, draws: 0, losses: 3 },
];

export function Hero() {
  return (
    <section className="hero">
      <div className="shell hero-inner">
        <div className="hero-copy">
          <h1>We test whether AI agents learn from their mistakes.</h1>
          <p className="hero-body">
            Practice Mode Labs puts AI models in a real strategy game. We rewind the matches they
            lose and, separately, test whether practice helps. We also build software for players.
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

        <aside className="hero-board" aria-label="A lost Stronghold Bench match, rewound">
          <div className="board-head">
            <h2>One lost match, rewound</h2>
            <p>GPT-OSS 120B lost on turn 36. A script plays a new ending.</p>
          </div>
          <div className="board-table-wrap">
            <table className="board-table">
              <thead>
                <tr>
                  <th scope="col">Back to</th>
                  <th scope="col">Wins</th>
                  <th scope="col">Draws</th>
                  <th scope="col">Losses</th>
                </tr>
              </thead>
              <tbody>
                {rewinds.map((row) => (
                  <tr key={row.turn}>
                    <th scope="row">Turn {row.turn}</th>
                    <td>{row.wins}</td>
                    <td>{row.draws}</td>
                    <td>{row.losses}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="board-note">
            Three plans from each turn. We picked this match after seeing the results.
          </p>
        </aside>
      </div>
    </section>
  );
}
