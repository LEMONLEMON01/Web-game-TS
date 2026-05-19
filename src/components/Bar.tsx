interface BarProps {
  label: string;
  value: number;
  fillClassName?: string;
}

const clamp = (n: number) => Math.min(100, Math.max(0, n));

const Bar = ({ label, value, fillClassName = "bg-[#94c1fd]" }: BarProps) => {
  const pct = clamp(value);
  const display_pct = Math.round(pct);

  return (
    <div className="w-full min-w-[140px] font-nunito">
      <div className="mb-1 flex justify-between text-left text-sm font-medium text-slate-700">
        <span>{label}</span>
        <span className="tabular-nums text-slate-500">{display_pct}%</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full border border-[#94c1fd]/60 bg-white">
        <div
          className={`h-full rounded-full transition-[width] duration-300 ease-out ${fillClassName}`}
          style={{ width: `${pct}%` }}
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={label}
        />
      </div>
    </div>
  );
};

export default Bar;
