"use client";

import { m } from "framer-motion";
import { EASE_OUT } from "@/lib/motion";

export interface BarDatum {
  label: string;
  /** Primary (total) value — determines bar height */
  total: number;
  /** Optional secondary value stacked from the bottom (e.g. invested amount) */
  base?: number;
  /** Tooltip text */
  tooltip?: string;
}

interface BarChartProps {
  data: BarDatum[];
  height?: number;
  /** Tailwind bg class for the total (upper) portion */
  totalColor?: string;
  /** Tailwind bg class for the base (lower) portion */
  baseColor?: string;
  title?: string;
  className?: string;
}

export default function BarChart({
  data,
  height = 140,
  totalColor = "bg-brand-200",
  baseColor = "bg-brand-700",
  title,
  className = "",
}: BarChartProps) {
  const maxVal = Math.max(...data.map((d) => d.total), 1);

  return (
    <div className={className}>
      {title && <h3 className="font-semibold text-neutral-800 text-sm mb-4">{title}</h3>}

      {/* Bars */}
      <div className="flex items-end gap-1" style={{ height }}>
        {data.map((d, idx) => {
          const barH   = Math.max((d.total / maxVal) * height, 2); // px, min 2px so 0 values still show
          const baseH  = d.base != null ? (d.base / d.total) * barH : 0;
          const topH   = barH - baseH;

          return (
            <div
              key={idx}
              className="flex-1 flex flex-col justify-end group relative"
              style={{ height: barH }}
              title={d.tooltip}
            >
              {/* Upper portion (returns / gains) */}
              <m.div
                className={`w-full rounded-t-sm ${totalColor}`}
                style={{ height: topH }}
                initial={{ scaleY: 0, originY: 1 }}
                animate={{ scaleY: 1 }}
                transition={{ ease: EASE_OUT, duration: 0.4, delay: 0.05 }}
                key={`${idx}-top-${topH.toFixed(0)}`}
              />
              {/* Lower portion (invested / base) */}
              {baseH > 0 && (
                <m.div
                  className={`w-full ${baseColor}`}
                  style={{ height: baseH }}
                  initial={{ scaleY: 0, originY: 1 }}
                  animate={{ scaleY: 1 }}
                  transition={{ ease: EASE_OUT, duration: 0.4 }}
                  key={`${idx}-base-${baseH.toFixed(0)}`}
                />
              )}

              {/* Hover tooltip */}
              {d.tooltip && (
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 hidden group-hover:block z-10 pointer-events-none">
                  <div className="rounded bg-neutral-800 text-white text-[9px] font-medium px-1.5 py-0.5 whitespace-nowrap">
                    {d.tooltip}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* X-axis labels */}
      <div className="flex gap-1 mt-1">
        {data.map((d, idx) => (
          <div key={idx} className="flex-1 text-center">
            <span className="text-[9px] text-neutral-400 leading-none">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
