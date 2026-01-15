type StatusPillProps = {
  tone: "success" | "pending" | "error" | "neutral";
  label: string;
};

const toneStyles: Record<StatusPillProps["tone"], string> = {
  success:
    "bg-status-success/10 text-status-success border-status-success/20",
  pending:
    "bg-status-pending/10 text-status-pending border-status-pending/20",
  error: "bg-status-error/10 text-status-error border-status-error/20",
  neutral: "bg-white/5 text-text-muted border-border-main",
};

export default function StatusPill({ tone, label }: StatusPillProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[10px] font-bold ${toneStyles[tone]}`}
    >
      <span className="size-1.5 rounded-full bg-current"></span>
      {label}
    </span>
  );
}
