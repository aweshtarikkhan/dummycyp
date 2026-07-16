"use client";

interface RangeSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  formatValue?: (v: number) => string;
  onChange: (v: number) => void;
}

export default function RangeSlider({ label, value, min, max, step = 1, unit, formatValue, onChange }: RangeSliderProps) {
  const display = formatValue ? formatValue(value) : `${value}${unit ?? ""}`;
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-sm font-medium text-neutral-700">{label}</label>
        <span className="text-sm font-bold text-brand-700 bg-brand-50 px-2.5 py-0.5 rounded-lg">{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 rounded-full appearance-none cursor-pointer accent-brand-700"
        style={{
          background: `linear-gradient(to right, #2563a8 ${pct}%, #e5e7eb ${pct}%)`,
        }}
      />
      <div className="flex justify-between mt-1 text-[10px] text-neutral-400">
        <span>{formatValue ? formatValue(min) : `${min}${unit ?? ""}`}</span>
        <span>{formatValue ? formatValue(max) : `${max}${unit ?? ""}`}</span>
      </div>
    </div>
  );
}
