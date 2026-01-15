type StatCardProps = {
  icon: string;
  label: string;
  value: string;
  toneClassName: string;
};

export default function StatCard({
  icon,
  label,
  value,
  toneClassName,
}: StatCardProps) {
  return (
    <div className="flex items-center gap-4 rounded-fas border border-border-main bg-bg-card p-5 shadow-card transition-colors hover:border-primary/20">
      <div
        className={`flex size-12 items-center justify-center rounded-fas bg-white/5 ${toneClassName}`}
      >
        <span className="material-symbols-outlined text-[24px]">{icon}</span>
      </div>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-widest text-text-muted">
          {label}
        </p>
        <p className="text-2xl font-bold text-white">{value}</p>
      </div>
    </div>
  );
}
