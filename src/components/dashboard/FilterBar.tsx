"use client";

import { useFilterStore } from "../../store/use-filter-store";

const statusOptions = ["ALL", "NEW", "IN_REVIEW", "NEEDS_INFO", "APPROVED", "DENIED"];
const specialtyOptions = ["ALL", "Cardiology", "Oncology", "Orthopedics", "Neurology"];

export default function FilterBar() {
  const {
    searchQuery,
    statusFilter,
    specialtyFilter,
    setSearchQuery,
    setStatusFilter,
    setSpecialtyFilter,
    clearFilters,
  } = useFilterStore();

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    statusFilter !== "ALL" ||
    specialtyFilter !== "ALL";

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-fas border border-border-main bg-bg-card p-3 shadow-card">
      <div className="flex min-w-[260px] flex-1 items-center gap-3">
        <div className="relative flex-1">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">
            search
          </span>
          <input
            className="w-full rounded-fas border border-border-main bg-bg-main py-2 pl-10 pr-4 text-xs text-white placeholder-text-muted transition-all focus:border-primary focus:ring-1 focus:ring-primary"
            placeholder="Search by Case ID or Patient..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />
        </div>
        <select
          className="rounded-fas border border-border-main bg-bg-main px-3 py-2 text-xs text-white transition-all focus:border-primary focus:ring-1 focus:ring-primary"
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          {statusOptions.map((status) => (
            <option key={status} value={status}>
              {status.replace("_", " ")}
            </option>
          ))}
        </select>
        <select
          className="rounded-fas border border-border-main bg-bg-main px-3 py-2 text-xs text-white transition-all focus:border-primary focus:ring-1 focus:ring-primary"
          value={specialtyFilter}
          onChange={(event) => setSpecialtyFilter(event.target.value)}
        >
          {specialtyOptions.map((specialty) => (
            <option key={specialty} value={specialty}>
              {specialty}
            </option>
          ))}
        </select>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted/60">
          Active filters
        </span>
        <button
          type="button"
          onClick={clearFilters}
          disabled={!hasActiveFilters}
          className="rounded-fas border border-border-main px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-text-muted transition-colors hover:border-primary/50 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
