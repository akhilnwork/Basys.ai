"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Case, CaseSummary } from "../lib/data-generator";

type ExtractionUpdatePayload = {
  newValue: string;
  reason: string;
  user: string;
};

async function fetchCases(): Promise<CaseSummary[]> {
  const response = await fetch("/api/cases", {
    headers: { "x-user-role": "viewer" },
  });
  if (!response.ok) {
    throw new Error("Failed to fetch cases");
  }
  const data = (await response.json()) as { cases: CaseSummary[] };
  return data.cases;
}

async function fetchCase(caseId: string): Promise<Case | null> {
  const response = await fetch(`/api/cases/${caseId}`, {
    headers: { "x-user-role": "viewer" },
  });
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error("Failed to fetch case");
  }
  const data = (await response.json()) as { case: Case };
  return data.case;
}

export function useCases() {
  return useQuery({
    queryKey: ["cases"],
    queryFn: fetchCases,
  });
}

export function useCase(caseId: string) {
  return useQuery({
    queryKey: ["cases", caseId],
    queryFn: () => fetchCase(caseId),
    enabled: Boolean(caseId),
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
          headers: {
            "Content-Type": "application/json",
            "x-user-role": "reviewer",
          },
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
