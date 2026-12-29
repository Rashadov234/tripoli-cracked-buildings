import './Sources.css';

export default function Sources({ hidden }) {
  return (
    <section className="container sources" hidden={hidden}>
      <h2 className="section-title">Where this comes from</h2>
      <div className="sources__cards">
        <article className="sources__card">
          <h3>The letter</h3>
          <p>
            Tripoli Municipality's reply to Gherbal Initiative on buildings at risk of collapse, ref.
            2026/6/4456 – 2026/M/1748, dated 11 August 2026. Its table, on evacuations coordinated
            with the Order of Engineers, lists 135 cracked buildings.
          </p>
        </article>
        <article className="sources__card">
          <h3>The dataset</h3>
          <p>
            Read from Gherbal's{' '}
            <a href="https://elgherbal.org/en/dashboards/1">Tripoli Cracked Buildings Registry</a> on
            28 December 2026. Gherbal classified each status automatically from the original notes.
          </p>
        </article>
        <article className="sources__card">
          <h3>What is ours</h3>
          <p>
            The “Demolition and repair” topic and the report numbers are our reading of the notes,
            not official categories. Map positions are schematic. Drawings are symbols: they show
            status and heritage, not what a building looks like or how many floors it has.
          </p>
        </article>
      </div>
    </section>
  );
}
