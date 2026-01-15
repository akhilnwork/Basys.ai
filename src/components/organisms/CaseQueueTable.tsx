"use client";

import { List, type RowComponentProps } from "react-window";
import { useRouter } from "next/navigation";
import StatusPill from "../atoms/StatusPill";
import type { Case, CaseSummary } from "../../lib/data-generator";

const statusToneMap: Record<Case["status"], "success" | "pending" | "error" | "neutral"> =
  {
    NEW: "neutral",
    IN_REVIEW: "pending",
    NEEDS_INFO: "pending",
    APPROVED: "success",
    DENIED: "error",
  };

type CaseRowData = {
  data: { items: CaseSummary[] };
};

type CaseRowProps = RowComponentProps<Partial<CaseRowData>>;

function CaseRow({ index, style, data }: CaseRowProps) {
  const router = useRouter();
  const item = data!.items[index];
  return (
    <div style={style} className="border-b border-border-main/40">
      <table className="w-full table-fixed text-left text-sm">
        <tbody>
          <tr className="align-middle transition-colors hover:bg-white/[0.02]">
            <td className="w-[140px] px-4 py-3 font-semibold text-white md:px-6">
              {item.caseId}
            </td>
            <td className="w-[180px] px-4 py-3 md:px-6">
              <StatusPill
                tone={statusToneMap[item.status]}
                label={item.status.replace("_", " ")}
              />
            </td>
            <td className="w-[160px] px-4 py-3 text-text-muted md:px-6">
              {item.specialty}
            </td>
            <td className="w-[180px] px-4 py-3 text-sm font-medium text-white md:px-6">
              {item.member.name}
            </td>
            <td className="w-[190px] px-4 py-3 text-text-muted md:px-6">
              {new Date(item.receivedAt).toLocaleString()}
            </td>
            <td className="w-[190px] px-4 py-3 text-text-muted md:px-6">
              {new Date(item.slaDeadline).toLocaleString()}
            </td>
            <td className="w-[140px] px-4 py-3 text-right md:px-6">
              <button
                className="cursor-pointer text-primary text-[12px] font-bold transition-colors hover:text-white"
                onClick={() => router.push(`/cases/${item.caseId.toLowerCase()}`)}
                type="button"
              >
                View Records
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

type CaseQueueTableProps = {
  items: CaseSummary[];
};

export default function CaseQueueTable({ items }: CaseQueueTableProps) {
  return (
    <div className="flex flex-1 flex-col overflow-hidden rounded-fas border border-border-main bg-bg-card shadow-card">
      <div className="overflow-x-auto">
        <div className="border-b border-border-main bg-bg-main/50 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.15em] text-text-muted md:px-6">
          <table className="w-full table-fixed text-left">
            <thead>
              <tr>
                <th className="w-[140px]">Case ID</th>
                <th className="w-[180px]">Status</th>
                <th className="w-[160px]">Specialty</th>
                <th className="w-[180px]">Patient</th>
                <th className="w-[190px]">Received</th>
                <th className="w-[190px]">SLA Deadline</th>
                <th className="w-[140px] text-right">Actions</th>
              </tr>
            </thead>
          </table>
        </div>
        <List
          rowCount={items.length}
          rowHeight={56}
          rowComponent={CaseRow}
          rowProps={{ data: { items } }}
          style={{ height: 520, minWidth: 1180 }}
        />
      </div>
    </div>
  );
}
