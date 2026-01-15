"use client";

import { create } from "zustand";

type FilterState = {
  searchQuery: string;
  statusFilter: string;
  specialtyFilter: string;
  setSearchQuery: (value: string) => void;
  setStatusFilter: (value: string) => void;
  setSpecialtyFilter: (value: string) => void;
  clearFilters: () => void;
};

export const useFilterStore = create<FilterState>((set) => ({
  searchQuery: "",
  statusFilter: "ALL",
  specialtyFilter: "ALL",
  setSearchQuery: (value) => set({ searchQuery: value }),
  setStatusFilter: (value) => set({ statusFilter: value }),
  setSpecialtyFilter: (value) => set({ specialtyFilter: value }),
  clearFilters: () =>
    set({ searchQuery: "", statusFilter: "ALL", specialtyFilter: "ALL" }),
}));
