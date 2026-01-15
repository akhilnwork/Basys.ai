import { generateMockCases, type Case } from "./data-generator";

type CaseStore = {
  cases: Case[];
};

const globalStore = globalThis as typeof globalThis & {
  __caseStore?: CaseStore;
};

if (!globalStore.__caseStore) {
  globalStore.__caseStore = { cases: generateMockCases(1000) };
}

const store = globalStore.__caseStore;

export function getAllCases() {
  return store.cases;
}

export function getCaseById(id: string) {
  return store.cases.find((item) => item.caseId === id) ?? null;
}

export function updateCase(id: string, partialData: Partial<Case>) {
  const current = getCaseById(id);
  if (!current) {
    return null;
  }
  Object.assign(current, partialData);
  return current;
}
