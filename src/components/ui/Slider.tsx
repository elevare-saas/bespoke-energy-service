export function Slider({ label, value, min, max, step, suffix, onChange }: { label: string; value: number; min: number; max: number; step: number; suffix: string; onChange: (value: number) => void }) {
  const display = suffix === ' p' ? `${value}${suffix}` : `${value.toLocaleString('en-GB', { maximumFractionDigits: 1 })}${suffix}`;
  return (
    <label className="slider-control">
      <span className="slider-heading"><span>{label}</span><b>{display}</b></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(event) => onChange(Number(event.target.value))} />
    </label>
  );
}
