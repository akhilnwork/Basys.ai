export type Case = {
  caseId: string;
  status: "NEW" | "IN_REVIEW" | "NEEDS_INFO" | "APPROVED" | "DENIED";
  specialty: string;
  receivedAt: string;
  slaDeadline: string;
  member: { id: string; name: string; dob: string };
  request: { service: string; code: string };
  documents: { docId: string; type: string; title: string; url: string }[];
  extractions: {
    fieldId: string;
    label: string;
    value: string;
    confidence: number;
    source: { docId: string; page: number };
  }[];
  aiRecommendation: { decision: string; rationale: string[] } | null;
  auditTrail: {
    timestamp: string;
    user: string;
    action: string;
    details: string;
  }[];
};

export type CaseSummary = Pick<
  Case,
  "caseId" | "status" | "specialty" | "receivedAt" | "slaDeadline"
> & {
  member: Pick<Case["member"], "name">;
};

const specialties = ["Cardiology", "Oncology", "Orthopedics", "Neurology"];
const statuses: Case["status"][] = [
  "NEW",
  "IN_REVIEW",
  "NEEDS_INFO",
  "APPROVED",
  "DENIED",
];
const services = [
  "Chest X-Ray",
  "MRI Lumbar",
  "CT Head",
  "Echocardiogram",
  "Wearable cardioverter-defibrillator",
  "PET Scan",
  "Knee Arthroscopy",
  "EEG Monitoring",
];
const codes = ["K0606", "70450", "93015", "70551", "77001", "29881", "70553"];
const names = [
  "Avery Blake",
  "Jordan Miller",
  "Taylor Reed",
  "Morgan Chen",
  "Riley Patel",
  "Casey Nguyen",
  "Drew Kim",
  "Sydney Ortiz",
  "Rowan Ali",
  "Parker Diaz",
];
const extractionTemplates = [
  { fieldId: "dx", label: "Diagnosis" },
  { fieldId: "ef", label: "Ejection Fraction" },
  { fieldId: "proc", label: "Procedure" },
  { fieldId: "site", label: "Anatomic Site" },
];

function randomItem<T>(items: T[]) {
  return items[Math.floor(Math.random() * items.length)];
}

function randomNumber(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomConfidence() {
  const roll = Math.random();
  if (roll > 0.7) {
    return Number((0.9 + Math.random() * 0.1).toFixed(2));
  }
  return Number((0.55 + Math.random() * 0.3).toFixed(2));
}

function randomDateInPast(days: number) {
  const now = Date.now();
  const offset = randomNumber(1, days) * 24 * 60 * 60 * 1000;
  return new Date(now - offset).toISOString();
}

function randomDateAroundNow(days: number) {
  const now = Date.now();
  const offset =
    randomNumber(-days * 24, days * 24) * 60 * 60 * 1000 +
    randomNumber(-59, 59) * 60 * 1000;
  return new Date(now + offset).toISOString();
}

function randomDob() {
  const year = randomNumber(1955, 2002);
  const month = String(randomNumber(1, 12)).padStart(2, "0");
  const day = String(randomNumber(1, 28)).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function generateMockCases(count: number): Case[] {
  const cases: Case[] = [];
  for (let i = 1; i <= count; i += 1) {
    const caseId = `PA-${4000 + i}`;
    const memberId = `M-${80000 + i}`;
    const docId = `DOC-${i}`;
    const memberName = randomItem(names);
    const service = randomItem(services);
    const requestCode = randomItem(codes);

    const extractions = extractionTemplates.map((template) => ({
      fieldId: template.fieldId,
      label: template.label,
      value:
        template.fieldId === "ef"
          ? `${randomNumber(20, 60)}%`
          : template.fieldId === "proc"
          ? service
          : template.fieldId === "site"
          ? randomItem(["Left", "Right", "Bilateral", "Unknown"])
          : randomItem([
              "Non-ischemic cardiomyopathy",
              "Lumbar radiculopathy",
              "Ischemic stroke",
              "Atrial fibrillation",
            ]),
      confidence: randomConfidence(),
      source: { docId, page: randomNumber(1, 8) },
    }));

    cases.push({
      caseId,
      status: randomItem(statuses),
      specialty: randomItem(specialties),
      receivedAt: randomDateInPast(7),
      slaDeadline: randomDateAroundNow(3),
      member: {
        id: memberId,
        name: memberName,
        dob: randomDob(),
      },
      request: { service, code: requestCode },
      documents: [
        {
          docId,
          type: "PDF",
          title: `${service} Clinical Notes`,
          url: `https://example.com/docs/${docId}.pdf`,
        },
      ],
      extractions,
      aiRecommendation: Math.random() > 0.3
        ? {
            decision: randomItem(["APPROVE", "NEEDS_INFO", "DENY"]),
            rationale: [
              "Clinical documentation reviewed",
              "Evidence partially matches criteria",
            ],
          }
        : null,
      auditTrail: [],
    });
  }
  return cases;
}
