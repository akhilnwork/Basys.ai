type Extraction = {
  fieldId: string;
  label: string;
  value: string;
  confidence: number;
};

type Recommendation = {
  decision: string;
  rationale: string[];
  evidenceFieldIds: string[];
};

type WorkspaceReviewPanelProps = {
  caseId: string;
  member: {
    id: string;
    name: string;
    dob: string;
  };
  request: {
    service: string;
    code: string;
  };
  extractions: Extraction[];
  recommendation: Recommendation;
  selectedFieldId?: string | null;
  onSelectExtraction?: (fieldId: string) => void;
};

const decisionLabelMap: Record<string, string> = {
  APPROVE: "Approve",
  NEEDS_INFO: "Needs Info",
  DENY: "Deny",
};

function formatConfidence(value: number) {
  return `${Math.round(value * 100)}% CONFIDENCE`;
}

export default function WorkspaceReviewPanel({
  caseId,
  member,
  request,
  extractions,
  recommendation,
  selectedFieldId,
  onSelectExtraction,
}: WorkspaceReviewPanelProps) {
  const decisionLabel =
    decisionLabelMap[recommendation.decision] ?? recommendation.decision;

  return (
    <section className="custom-scrollbar relative flex w-[440px] flex-col overflow-y-auto bg-fas-pane">
      <div className="shrink-0 border-b border-fas-border p-6">
        <div className="flex items-center gap-4">
          <div className="flex size-14 items-center justify-center rounded-fas border border-fas-border bg-fas-card text-primary">
            <span className="material-symbols-outlined text-[32px]">
              account_circle
            </span>
          </div>
          <div className="flex flex-col">
            <p className="text-lg font-bold text-white">{member.name}</p>
            <p className="text-sm font-medium text-fas-text-muted">
              DOB: {member.dob} | MRN: {member.id}
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-wider text-fas-text-muted">
              Case ID:{" "}
              <span className="font-mono text-primary">#{caseId}</span>
            </p>
            <p className="mt-2 text-[10px] uppercase tracking-wider text-fas-text-muted">
              Request:{" "}
              <span className="font-mono text-primary">
                {request.service} ({request.code})
              </span>
            </p>
          </div>
        </div>
      </div>
      <div className="flex-1 space-y-6 p-6 pb-32">
        <div className="relative overflow-hidden rounded-fas border border-primary/20 bg-fas-card p-5 shadow-xl">
          <div className="absolute bottom-0 left-0 top-0 w-1 bg-primary" />
          <div className="mb-4 flex items-start justify-between">
            <div>
              <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.1em] text-primary">
                AI Recommendation
              </p>
              <h3 className="flex items-center gap-2 text-base font-bold text-white">
                <span className="material-symbols-outlined text-primary">
                  check_circle
                </span>
                {decisionLabel} Recommendation
              </h3>
            </div>
            <button className="p-1 text-fas-text-muted transition-colors hover:text-primary">
              <span className="material-symbols-outlined text-[18px]">
                info
              </span>
            </button>
          </div>
          <div className="space-y-3 text-xs leading-relaxed text-fas-text-muted">
            {recommendation.rationale.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <div className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                <p>{item}</p>
              </div>
            ))}
          </div>
          <button className="mt-5 w-full rounded-fas border border-fas-border bg-fas-pane py-2 text-[10px] font-bold uppercase tracking-wider text-primary transition-all hover:bg-fas-bg">
            View Clinical Guidelines
          </button>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-fas-text-muted">
              Extracted Evidence
            </h3>
            <span className="rounded border border-fas-border bg-fas-card px-2 py-0.5 text-[10px] font-medium text-fas-text-muted">
              {extractions.length} FIELDS
            </span>
          </div>
          <div className="space-y-2">
            {extractions.map((item) => {
              const isEvidence = recommendation.evidenceFieldIds.includes(
                item.fieldId
              );
              const tone =
                item.confidence >= 0.85 ? "text-fas-success" : "text-fas-warning";
              const icon = isEvidence ? "target" : "article";
              const iconHover = isEvidence
                ? "group-hover:text-primary"
                : "group-hover:text-fas-text-muted";
              const isSelected = item.fieldId === selectedFieldId;

              return (
              <div
                key={item.fieldId}
                className={`group flex items-center justify-between rounded-fas border bg-fas-card p-4 transition-colors hover:border-primary ${
                  isSelected ? "border-primary/60 shadow-card" : "border-fas-border"
                }`}
                onClick={() => onSelectExtraction?.(item.fieldId)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onSelectExtraction?.(item.fieldId);
                  }
                }}
              >
                <div className="flex flex-col">
                  <span className="mb-1 text-[9px] font-bold uppercase text-fas-text-muted">
                    {item.label}
                  </span>
                  <span className="text-sm font-medium text-white">
                    {item.value}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${tone} border-current/20 bg-current/10`}
                  >
                    {formatConfidence(item.confidence)}
                  </div>
                  <span
                    className={`material-symbols-outlined text-[18px] text-fas-text-muted ${iconHover}`}
                  >
                    {icon}
                  </span>
                </div>
              </div>
              );
            })}
          </div>
        </div>
        <div className="space-y-3 pb-24">
          <h3 className="px-1 text-[10px] font-bold uppercase tracking-widest text-fas-text-muted">
            Reviewer Notes
          </h3>
          <textarea
            className="min-h-[100px] w-full rounded-fas border border-fas-border bg-fas-card p-3 text-sm text-white outline-none transition-all placeholder:text-fas-text-muted/50 focus:border-primary focus:ring-1 focus:ring-primary"
            placeholder="Enter clinical rationale for final determination..."
          />
        </div>
      </div>
      <div className="sticky bottom-0 right-0 w-[440px] border-t border-fas-border bg-fas-pane/90 p-6 backdrop-blur-md">
        <div className="flex gap-3">
          <button className="flex flex-[2] items-center justify-center gap-2 rounded-fas bg-primary py-3 text-sm font-bold uppercase tracking-wide text-white transition-all hover:opacity-90">
            <span className="material-symbols-outlined text-[18px]">
              verified_user
            </span>
            Accept &amp; Approve
          </button>
          <button className="flex-1 rounded-fas border border-fas-border bg-fas-card py-3 text-xs font-bold uppercase tracking-wide text-fas-text-muted transition-all hover:bg-fas-bg hover:text-white">
            Override
          </button>
        </div>
      </div>
    </section>
  );
}
