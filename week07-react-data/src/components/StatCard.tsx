type StatTone = "neutral" | "positive" | "danger";
type StatAccent = "primary" | "blue" | "green" | "yellow";

interface StatCardProps {
  index: string;
  label: string;
  value: string;
  note: string;
  tone?: StatTone;
  accent?: StatAccent;
}

const toneClasses: Record<StatTone, string> = {
  neutral: "text-muted",
  positive: "text-green",
  danger: "text-[#c64444]",
};

const accentClasses: Record<StatAccent, string> = {
  primary: "bg-[#f0edff] text-primary",
  blue: "bg-[#eaf3ff] text-blue",
  green: "bg-[#e9f8f2] text-green",
  yellow: "bg-[#fff5de] text-yellow",
};

function StatCard({ index, label, value, note, tone = "neutral", accent = "primary" }: StatCardProps) {
  return (
    <article className="flex gap-3.5 rounded-[18px] border border-line bg-surface p-5 shadow-[0_10px_30px_rgba(34,45,78,0.04)]">
      <div
        className={`flex h-10 w-10 flex-none items-center justify-center rounded-xl text-[11px] font-extrabold ${accentClasses[accent]}`}
      >
        {index}
      </div>
      <div>
        <p className="mb-1 text-xs text-muted">{label}</p>
        <strong className="block text-[26px] leading-[1.1]">{value}</strong>
        <span className={`mt-[7px] block text-[10px] font-bold ${toneClasses[tone]}`}>{note}</span>
      </div>
    </article>
  );
}

export default StatCard;
