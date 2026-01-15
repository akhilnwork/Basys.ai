"use client";

import { useMemo } from "react";
import AppHeader from "../components/organisms/AppHeader";
import CaseQueueTable from "../components/organisms/CaseQueueTable";
import FilterBar from "../components/dashboard/FilterBar";
import StatCard from "../components/molecules/StatCard";
import { useCases } from "../hooks/use-cases";
import { useFilterStore } from "../store/use-filter-store";

function LoadingSkeleton() {
  return (
    <div className="flex flex-1 flex-col gap-3 rounded-fas border border-border-main bg-bg-card p-6">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={`skeleton-${index}`}
          className="h-10 w-full animate-pulse rounded-fas bg-white/5"
        />
      ))}
    </div>
  );
}

function ErrorBanner({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-fas border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-100">
      <span>Backend is degraded. Please try again.</span>
      <button
        className="rounded-fas border border-red-400/60 px-3 py-1 text-xs font-semibold uppercase tracking-wide"
        onClick={onRetry}
        type="button"
      >
        Try Again
      </button>
    </div>
  );
}

export default function Home() {
  const { data, isLoading, isError, refetch } = useCases();
  const { searchQuery, statusFilter, specialtyFilter } = useFilterStore();

  const filteredCases = useMemo(() => {
    if (!data) {
      return [];
    }
    const query = searchQuery.trim().toLowerCase();
    return data.filter((item) => {
      const matchesQuery =
        query.length === 0 ||
        item.caseId.toLowerCase().includes(query) ||
        item.member.name.toLowerCase().includes(query);
      const matchesStatus = statusFilter === "ALL" || item.status === statusFilter;
      const matchesSpecialty =
        specialtyFilter === "ALL" || item.specialty === specialtyFilter;
      return matchesQuery && matchesStatus && matchesSpecialty;
    });
  }, [data, searchQuery, statusFilter, specialtyFilter]);

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader variant="queue" />
      <main className="flex w-full flex-1 flex-col gap-6 p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-1 flex items-center gap-2 text-primary/60">
              <span className="text-[10px] font-bold uppercase tracking-widest">
                Clinical Services
              </span>
              <span className="material-symbols-outlined text-[14px]">
                chevron_right
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
                Case Queue
              </span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Active Case Queue
            </h2>
            <p className="mt-1 text-sm text-text-muted">
              Real-time clinical evidence validation stream.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              className="flex items-center gap-2 rounded-fas border border-border-main bg-bg-card px-4 py-2 text-xs font-medium text-white shadow-card transition-all hover:bg-white/5"
              onClick={() => refetch()}
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">sync</span>
              Refresh
            </button>
            <button className="flex items-center gap-2 rounded-fas bg-primary px-4 py-2 text-xs font-bold text-bg-main shadow-card shadow-primary/10 transition-all hover:opacity-90">
              <span className="material-symbols-outlined text-[18px]">add</span>
              New Manual Entry
            </button>
          </div>
        </div>
        <FilterBar />
        {isError && <ErrorBanner onRetry={() => refetch()} />}
        {isLoading ? (
          <LoadingSkeleton />
        ) : (
          <CaseQueueTable items={filteredCases} />
        )}
        <div className="grid grid-cols-1 gap-6 pb-6 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard icon="pending_actions" label="Assigned to Me" value="12" toneClassName="text-primary" />
          <StatCard icon="alarm" label="SLA Critical" value="4" toneClassName="text-status-error" />
          <StatCard icon="check_circle" label="Reviews Completed" value="842" toneClassName="text-status-success" />
          <StatCard icon="avg_time" label="Avg. Review Time" value="18.4m" toneClassName="text-primary" />
        </div>
      </main>

    </div>
  );
}
