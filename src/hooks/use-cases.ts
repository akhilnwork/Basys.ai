"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Case } from "../lib/data-generator";

type ExtractionUpdatePayload = {
  newValue: string;
  reason: string;
  user: string;
};

async function fetchCases(): Promise<Case[]> {
  const response = await fetch("/api/cases");
  if (!response.ok) {
    throw new Error("Failed to fetch cases");
  }
  const data = (await response.json()) as { cases: Case[] };
  return data.cases;
}

export function useCases() {
  return useQuery({
    queryKey: ["cases"],
    queryFn: fetchCases,
  });
}

export function useUpdateExtraction(caseId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      fieldId,
      payload,
    }: {
      fieldId: string;
      payload: ExtractionUpdatePayload;
    }) => {
      const response = await fetch(
        `/api/cases/${caseId}/extractions/${fieldId}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      if (!response.ok) {
        throw new Error("Failed to update extraction");
      }
      return response.json();
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["cases"] });
    },
  });
}
