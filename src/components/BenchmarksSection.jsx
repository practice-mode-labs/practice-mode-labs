import { ArrowUpRight } from "@phosphor-icons/react";

export function BenchmarksSection() {
  return (
    <section className="section" id="benchmarks">
      <div className="shell">
        <div className="section-heading">
          <h2>Benchmarks</h2>
          <p>
            Long-horizon strategy games force a model to balance economy, defense, scouting, and
            timing while an opponent pushes back.
          </p>
        </div>

        <article className="benchmark-feature">
          <div className="benchmark-copy">
            <h3>Stronghold Bench</h3>
            <p>
              An unofficial multi-agent evaluation and RL environment for Stronghold Crusader.
              Models run a castle from 3,000 gold against scripted CPU lords or head-to-head in
              side-swapped PvP with no scripted strategy.
            </p>
            <dl className="benchmark-facts">
              <div>
                <dt>Interfaces</dt>
                <dd>PettingZoo, Prime Intellect verifiers v1, Python SDK</dd>
              </div>
              <div>
                <dt>Verification</dt>
                <dd>Lockstep referee with HMAC-chained logs and exact replay</dd>
              </div>
              <div>
                <dt>Open source</dt>
                <dd>MIT-licensed benchmark harness and PyPI SDK (bring your own game files)</dd>
              </div>
            </dl>
            <div className="link-row">
              <a className="button button-primary" href="/blog/stronghold-bench/">
                Read pilot results
              </a>
              <a className="button button-secondary" href="/stronghold-bench/">
                Benchmark page
              </a>
              <a
                className="text-link"
                href="https://github.com/smwitkowski/stronghold-bench"
              >
                GitHub repo <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                className="text-link"
                href="https://github.com/smwitkowski/crusader-sdk"
              >
                Crusader SDK <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure className="benchmark-figure">
            <img
              src="/blog/stronghold-bench/replay/terra-sonnet-attack.webp"
              width="1024"
              height="768"
              alt="GPT-6.1 Terra's horse archers gather below Claude Sonnet 5.5's keep at tick 4,400."
            />
            <figcaption>
              GPT-6.1 Terra vs. Claude Sonnet 5.5, tick 4,400. Deterministic replay from the PvP pilot.
            </figcaption>
          </figure>
        </article>
      </div>
    </section>
  );
}
