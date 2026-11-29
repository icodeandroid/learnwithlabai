import ChartAiLayoffs from "./ChartAiLayoffs";

const CHARTS = {
  "ai-layoffs": ChartAiLayoffs,
};

/**
 * Turns the small inline syntax used in lib/posts.js into React nodes:
 * **bold**, *italic* and [label](https://url). Returns an array of nodes,
 * so nothing is ever injected as raw HTML.
 */
function inline(text) {
  const pattern = /\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\(([^)]+)\)/g;
  const out = [];
  let last = 0;
  let m;
  let key = 0;

  while ((m = pattern.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index));

    if (m[1]) {
      out.push(
        <strong key={key++} className="font-bold text-ink">
          {m[1]}
        </strong>
      );
    } else if (m[2]) {
      out.push(<em key={key++}>{m[2]}</em>);
    } else {
      out.push(
        <a
          key={key++}
          href={m[4]}
          target="_blank"
          rel="noopener noreferrer"
          className="border-b border-lilac/40 text-lilaclt transition-colors hover:border-lilac hover:text-ink"
        >
          {m[3]}
        </a>
      );
    }
    last = pattern.lastIndex;
  }

  if (last < text.length) out.push(text.slice(last));
  return out;
}

export default function PostBody({ body }) {
  return (
    <>
      {body.map((b, i) => {
        switch (b.t) {
          case "h2":
            return (
              <h2
                key={i}
                className="mt-12 font-display text-[1.6rem] font-medium leading-tight text-ink sm:mt-14 sm:text-[2rem]"
              >
                {b.text}
              </h2>
            );

          case "p":
            return (
              <p
                key={i}
                className={`mt-[18px] text-[16.5px] leading-[1.78] text-[#e4dbe9] ${
                  b.lead
                    ? "first-letter:float-left first-letter:pr-3 first-letter:pt-1.5 first-letter:font-display first-letter:text-[3.6rem] first-letter:leading-[.84] first-letter:text-gold"
                    : ""
                }`}
              >
                {inline(b.text)}
              </p>
            );

          case "ul":
            return (
              <ul key={i} className="mt-[18px] list-none pl-0">
                {b.items.map((item, j) => (
                  <li
                    key={j}
                    className="relative mt-[11px] pl-[22px] text-[16px] leading-[1.72] text-[#e4dbe9] before:absolute before:left-1 before:top-[11px] before:h-1.5 before:w-1.5 before:rounded-full before:bg-gold before:content-['']"
                  >
                    {inline(item)}
                  </li>
                ))}
              </ul>
            );

          case "stats":
            return (
              <div key={i} className="mt-9 grid gap-3 sm:grid-cols-3">
                {b.items.map((s, j) => (
                  <div
                    key={j}
                    className="rounded-2xl border border-gold/15 bg-surface/60 p-5"
                  >
                    <div className="font-display text-[2.5rem] leading-none text-goldlt">
                      {s.big}
                    </div>
                    <div className="mt-2.5 text-[12.5px] font-semibold leading-snug text-muted">
                      {s.lab}
                    </div>
                    <div className="mt-2 text-[10.5px] font-bold uppercase tracking-wider text-muted/80">
                      {s.who}
                    </div>
                  </div>
                ))}
              </div>
            );

          case "pull":
            return (
              <blockquote
                key={i}
                className="mt-10 rounded-2xl border-l-[3px] border-gold bg-surface/60 px-6 py-6 font-display text-[1.3rem] leading-snug text-ink"
              >
                {b.text}
              </blockquote>
            );

          case "chart": {
            const Chart = CHARTS[b.id];
            return Chart ? <Chart key={i} /> : null;
          }

          default:
            return null;
        }
      })}
    </>
  );
}
