import StatusPill from "../atoms/StatusPill";

type QueueRow = {
  id: string;
  status: {
    tone: "success" | "pending" | "error" | "neutral";
    label: string;
  };
  specialty: string;
  patient: string;
  received: string;
  sla: string;
  action: string;
  highlight?: boolean;
};

type QueueTableProps = {
  rows: QueueRow[];
};

export default function QueueTable({ rows }: QueueTableProps) {
  return (
    <div className="flex flex-1 flex-col overflow-hidden rounded-fas border border-border-main bg-bg-card shadow-card">
      <div className="flex-1 overflow-x-auto">
        <table className="w-full min-w-[1000px] border-collapse text-left text-sm">
          <thead className="sticky top-0 z-10">
            <tr className="border-b border-border-main bg-bg-main/50 backdrop-blur-md">
              <th className="w-[140px] px-6 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-text-muted">
                Case ID
              </th>
              <th className="w-[180px] px-4 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-text-muted">
                Status
              </th>
              <th className="px-4 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-text-muted">
                Specialty
              </th>
              <th className="px-4 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-text-muted">
                Patient
              </th>
              <th className="px-4 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-text-muted">
                Received
              </th>
              <th className="px-4 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-text-muted">
                SLA Timer
              </th>
              <th className="px-6 py-4 text-right text-[10px] font-bold uppercase tracking-[0.15em] text-text-muted">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-main/40">
            {rows.map((row) => (
              <tr
                key={row.id}
                className={`group transition-colors hover:bg-white/[0.02] ${
                  row.highlight ? "bg-primary/[0.02]" : ""
                }`}
              >
                <td className="px-6 py-3 font-semibold text-white">
                  {row.id}
                </td>
                <td className="px-4 py-3">
                  <StatusPill tone={row.status.tone} label={row.status.label} />
                </td>
                <td className="px-4 py-3 text-text-muted">
                  {row.specialty}
                </td>
                <td className="px-4 py-3 font-mono text-[12px] text-text-muted">
                  {row.patient}
                </td>
                <td className="px-4 py-3 text-text-muted">{row.received}</td>
                <td className="px-4 py-3">
                  <div
                    className={`flex items-center gap-2 text-[12px] ${
                      row.status.tone === "error"
                        ? "text-status-error"
                        : "text-text-muted group-hover:text-white"
                    }`}
                  >
                    <span className="material-symbols-outlined text-sm">
                      {row.status.tone === "neutral"
                        ? "pause_circle"
                        : "schedule"}
                    </span>
                    <span className="font-medium">{row.sla}</span>
                  </div>
                </td>
                <td className="px-6 py-3 text-right">
                  <button className="text-[12px] font-bold text-primary transition-colors hover:text-white">
                    {row.action}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between border-t border-border-main bg-bg-main/30 px-6 py-3 text-[11px] text-text-muted">
        <div className="font-medium">
          Showing <span className="font-bold text-white">1-4</span> of{" "}
          <span className="font-bold text-white">1,248</span> active cases
        </div>
        <div className="flex items-center gap-2">
          <button
            className="rounded-fas bg-bg-main p-1.5 text-text-muted/30"
            disabled
          >
            <span className="material-symbols-outlined text-[20px]">
              chevron_left
            </span>
          </button>
          <div className="flex items-center gap-1">
            <button className="flex size-8 items-center justify-center rounded-fas bg-primary text-[12px] font-bold text-bg-main">
              1
            </button>
            <button className="flex size-8 items-center justify-center rounded-fas text-[12px] font-medium text-text-muted transition-colors hover:bg-white/5">
              2
            </button>
            <button className="flex size-8 items-center justify-center rounded-fas text-[12px] font-medium text-text-muted transition-colors hover:bg-white/5">
              3
            </button>
            <span className="px-1 text-[12px] text-text-muted">...</span>
            <button className="flex size-8 items-center justify-center rounded-fas text-[12px] font-medium text-text-muted transition-colors hover:bg-white/5">
              250
            </button>
          </div>
          <button className="rounded-fas bg-bg-main p-1.5 text-white transition-colors hover:border-primary/50">
            <span className="material-symbols-outlined text-[20px]">
              chevron_right
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
