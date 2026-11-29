"use client";

import { useState } from "react";

// Announced US job cuts where employers cited AI as a reason.
// Source: Challenger, Gray & Christmas (2026 figure covers January to October).
const DATA = [
  { year: "2024", value: 12742, label: "12,742" },
  { year: "2025", value: 54836, label: "54,836" },
  { year: "2026", value: 121401, label: "121,401", foot: "to October" },
];

const MAX = 135000; // top gridline
const PLOT_TOP = 60;
const BASE_Y = 240;
const BAR_W = 86;
const COLS = [139, 280, 421]; // bar centres

export default function ChartAiLayoffs() {
  const [hover, setHover] = useState(null);
  const [showTable, setShowTable] = useState(false);

  const scale = (v) => (v / MAX) * (BASE_Y - PLOT_TOP);

  return (
    <figure className="mt-11 rounded-2xl border border-gold/15 bg-deep/55 px-4 pb-4 pt-5 sm:px-6">
      <figcaption className="text-[14.5px] font-bold leading-snug text-ink">
        US job cuts where employers blamed AI
      </figcaption>
      <p className="mt-1.5 text-[12.5px] font-semibold text-muted">
        Announced cuts citing AI as a reason. The 2026 figure covers January to October.
      </p>

      <div className="relative mt-5">
        {hover && (
          <div
            className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[118%] rounded-xl border border-gold/40 bg-[#120b16] px-3 py-2 text-[12px] font-bold shadow-soft"
            style={{ left: `${(hover.x / 560) * 100}%`, top: `${(hover.y / 300) * 100}%` }}
          >
            <span className="text-ink">{hover.year}</span>
            <span className="mt-0.5 block text-[14px] text-goldlt">{hover.label} cuts</span>
          </div>
        )}

        <svg
          viewBox="0 0 560 300"
          className="block h-auto w-full overflow-visible"
          role="img"
          aria-label="Bar chart of announced US job cuts citing AI: 12,742 in 2024, 54,836 in 2025, and 121,401 in 2026 through October."
        >
          <g stroke="rgba(198,166,100,.12)" strokeWidth="1">
            {[0, 45000, 90000, 135000].map((v) => (
              <line key={v} x1="62" x2="548" y1={BASE_Y - scale(v)} y2={BASE_Y - scale(v)} />
            ))}
          </g>

          <g
            fill="rgba(155,140,166,.85)"
            fontSize="11"
            fontWeight="600"
            textAnchor="end"
            fontFamily="inherit"
          >
            {[
              [0, "0"],
              [45000, "45k"],
              [90000, "90k"],
              [135000, "135k"],
            ].map(([v, t]) => (
              <text key={t} x="52" y={BASE_Y - scale(v) + 4}>
                {t}
              </text>
            ))}
          </g>

          {DATA.map((d, i) => {
            const h = scale(d.value);
            const y = BASE_Y - h;
            return (
              <g
                key={d.year}
                onMouseEnter={() => setHover({ ...d, x: COLS[i], y })}
                onMouseLeave={() => setHover(null)}
                onTouchStart={() => setHover({ ...d, x: COLS[i], y })}
                className="cursor-default transition-[filter] duration-200 hover:brightness-[1.14]"
              >
                <rect
                  x={COLS[i] - BAR_W / 2}
                  y={y}
                  width={BAR_W}
                  height={h}
                  rx="4"
                  fill="#c6a664"
                />
                <text
                  x={COLS[i]}
                  y={y - 10}
                  fill="#e0c78f"
                  fontSize="13"
                  fontWeight="800"
                  textAnchor="middle"
                  fontFamily="inherit"
                >
                  {d.label}
                </text>
              </g>
            );
          })}

          <line
            x1="62"
            x2="548"
            y1={BASE_Y}
            y2={BASE_Y}
            stroke="rgba(198,166,100,.5)"
            strokeWidth="1.5"
          />

          <g fill="#f2edf5" fontSize="12.5" fontWeight="700" textAnchor="middle" fontFamily="inherit">
            {DATA.map((d, i) => (
              <text key={d.year} x={COLS[i]} y={BASE_Y + 24}>
                {d.year}
              </text>
            ))}
          </g>
          {DATA.map((d, i) =>
            d.foot ? (
              <text
                key={`${d.year}-foot`}
                x={COLS[i]}
                y={BASE_Y + 42}
                fill="rgba(155,140,166,.8)"
                fontSize="10.5"
                fontWeight="600"
                textAnchor="middle"
                fontFamily="inherit"
              >
                {d.foot}
              </text>
            ) : null
          )}
        </svg>
      </div>

      <button
        type="button"
        onClick={() => setShowTable((v) => !v)}
        aria-expanded={showTable}
        className="mt-3.5 rounded-full border border-gold/30 px-3.5 py-1.5 text-[11.5px] font-bold text-goldlt transition-colors hover:bg-gold/10"
      >
        {showTable ? "Hide the data" : "Show the data"}
      </button>

      {showTable && (
        <table className="mt-3.5 w-full border-collapse text-[13px]">
          <caption className="pb-2 text-left text-[11.5px] font-semibold text-muted">
            Announced US job cuts citing AI. Source: Challenger, Gray and Christmas.
          </caption>
          <thead>
            <tr>
              <th
                scope="col"
                className="border-b border-gold/10 px-2.5 py-2 text-left text-[11px] font-bold uppercase tracking-wider text-muted"
              >
                Year
              </th>
              <th
                scope="col"
                className="border-b border-gold/10 px-2.5 py-2 text-right text-[11px] font-bold uppercase tracking-wider text-muted"
              >
                Cuts citing AI
              </th>
            </tr>
          </thead>
          <tbody>
            {DATA.map((d) => (
              <tr key={d.year}>
                <td className="border-b border-gold/10 px-2.5 py-2">
                  {d.year}
                  {d.foot ? `, ${d.foot}` : ""}
                </td>
                <td className="border-b border-gold/10 px-2.5 py-2 text-right font-bold tabular-nums text-goldlt">
                  {d.label}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </figure>
  );
}
