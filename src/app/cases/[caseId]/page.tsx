"use client";

import React, { useMemo } from "react";
import AppHeader from "../../../components/organisms/AppHeader";
import WorkspaceReviewPanel from "../../../components/organisms/WorkspaceReviewPanel";
import WorkspaceViewer from "../../../components/organisms/WorkspaceViewer";
import { useCase } from "../../../hooks/use-cases";

type CaseDetailPageProps = {
  params: Promise<{ caseId: string }>;
};

function StateContainer({ message }: { message: string }) {
  return (
    <div className="flex h-screen flex-col">
      <AppHeader variant="workspace" />
      <div className="flex flex-1 items-center justify-center text-fas-text-muted">
        {message}
      </div>
    </div>
  );
}

export default function CaseDetailPage({ params }: CaseDetailPageProps) {
  const { caseId } = React.use(params);
  const normalizedCaseId = caseId.toUpperCase();
  const { data, isLoading, isError } = useCase(normalizedCaseId);
  const [selectedFieldId, setSelectedFieldId] = React.useState<string | null>(
    "dx"
  );

  const staticExtractions = useMemo(
    () => [
      {
        fieldId: "dx",
        label: "Diagnosis",
        value: "Congestive Heart Failure",
        confidence: 0.98,
      },
      {
        fieldId: "ef",
        label: "Ejection Fraction",
        value: "35%",
        confidence: 0.95,
      },
      {
        fieldId: "proc",
        label: "Procedure",
        value: "ICD Placement",
        confidence: 0.77,
      },
      {
        fieldId: "site",
        label: "NYHA Status",
        value: "Class III Persistent",
        confidence: 0.62,
      },
    ],
    []
  );

  if (isLoading) return <StateContainer message="Loading case..." />;
  if (isError) return <StateContainer message="Failed to load case." />;
  if (!data) return <StateContainer message="Case not found." />;

  const recommendation = data.aiRecommendation
    ? { ...data.aiRecommendation, evidenceFieldIds: [] }
    : {
        decision: "NEEDS_INFO",
        rationale: ["AI recommendation unavailable."],
        evidenceFieldIds: [],
      };

  return (
    <div className="flex h-screen flex-col">
      <AppHeader variant="workspace" />
      <div className="border-b border-fas-border bg-fas-bg px-6 py-4">
        <h2 className="text-xl font-bold text-white">Active Case Queue</h2>
        <p className="text-sm text-fas-text-muted">
          Case review workspace for {data.caseId}
        </p>
      </div>
      <main className="flex flex-1 overflow-hidden">
        <WorkspaceViewer
          highlightedFieldId={selectedFieldId}
          onSelectField={setSelectedFieldId}
        />
        <WorkspaceReviewPanel
          caseId={data.caseId}
          member={data.member}
          request={data.request}
          extractions={staticExtractions}
          recommendation={recommendation}
          selectedFieldId={selectedFieldId}
          onSelectExtraction={setSelectedFieldId}
        />
      </main>
    </div>
  );
}
