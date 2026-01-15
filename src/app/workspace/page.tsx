import AppHeader from "../../components/organisms/AppHeader";
import WorkspaceReviewPanel from "../../components/organisms/WorkspaceReviewPanel";
import WorkspaceViewer from "../../components/organisms/WorkspaceViewer";

const caseData = {
  caseId: "PA-10293",
  status: "IN_REVIEW",
  specialty: "Cardiology",
  member: { id: "M-88321", name: "Test Patient", dob: "1978-02-11" },
  request: {
    service: "Wearable cardioverter-defibrillator",
    codeType: "HCPCS",
    code: "K0606",
  },
  documents: [{ docId: "DOC-1", type: "PDF", title: "Clinical Notes", pages: 7 }],
  extractions: [
    {
      fieldId: "dx",
      label: "Diagnosis",
      value: "Non-ischemic cardiomyopathy",
      confidence: 0.62,
      source: { docId: "DOC-1", page: 2 },
    },
    {
      fieldId: "ef",
      label: "Ejection Fraction",
      value: "25%",
      confidence: 0.91,
      source: { docId: "DOC-1", page: 3 },
    },
  ],
  aiRecommendation: {
    decision: "NEEDS_INFO",
    rationale: [
      "EF present but timing unclear",
      "Missing documented guideline-directed medical therapy duration",
    ],
    evidenceFieldIds: ["ef", "dx"],
  },
  auditTrail: [],
};

export default function WorkspacePage() {
  return (
    <div className="flex h-screen flex-col">
      <AppHeader variant="workspace" />
      <main className="flex flex-1 overflow-hidden">
        <WorkspaceViewer />
        <WorkspaceReviewPanel
          caseId={caseData.caseId}
          member={caseData.member}
          extractions={caseData.extractions}
          recommendation={caseData.aiRecommendation}
        />
      </main>
    </div>
  );
}
