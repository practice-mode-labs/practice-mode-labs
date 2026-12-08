import { ArrowUpRight } from "@phosphor-icons/react";

const products = [
  {
    name: "Dynasty Central",
    summary:
      "Companion software for EA College Football dynasty leagues: screen import, multi-season roster tracking, and recruiting boards.",
    href: "https://dynastycentral.gg",
    label: "dynastycentral.gg",
  },
  {
    name: "ApexLens",
    summary:
      "Match review for Apex Legends that ties fight outcomes back to the frames behind them.",
    href: "https://apexlens.gg",
    label: "apexlens.gg",
  },
];

export function SoftwareSection() {
  return (
    <section className="section" id="software">
      <div className="shell">
        <div className="section-heading">
          <h2>Player software</h2>
          <p>
            Alongside benchmarks, we build tools for players who track their own games across
            seasons and replays.
          </p>
        </div>

        <div className="software-list">
          {products.map((product) => (
            <article className="software-row" key={product.name}>
              <div>
                <h3>{product.name}</h3>
                <p>{product.summary}</p>
              </div>
              <a className="text-link" href={product.href}>
                {product.label} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
