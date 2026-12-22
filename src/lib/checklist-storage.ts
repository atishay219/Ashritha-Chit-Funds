import {
  ChecklistQuestion,
  PREDEFINED_CHECKLIST_QUESTIONS,
} from "@/data/checklist";

const STORAGE_KEY = "ashritha_visit_checklist_v1";

export interface ChecklistState {
  selectedIds: string[];
  removedPredefinedIds: string[];
  customQuestions: ChecklistQuestion[];
}

export const DEFAULT_CHECKLIST_STATE: ChecklistState = {
  selectedIds: PREDEFINED_CHECKLIST_QUESTIONS.map((q) => q.id),
  removedPredefinedIds: [],
  customQuestions: [],
};

export function loadChecklistState(): ChecklistState {
  if (typeof window === "undefined") {
    return DEFAULT_CHECKLIST_STATE;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_CHECKLIST_STATE;
    }
    const parsed = JSON.parse(raw) as Partial<ChecklistState>;
    return {
      selectedIds: Array.isArray(parsed.selectedIds)
        ? parsed.selectedIds
        : DEFAULT_CHECKLIST_STATE.selectedIds,
      removedPredefinedIds: Array.isArray(parsed.removedPredefinedIds)
        ? parsed.removedPredefinedIds
        : [],
      customQuestions: Array.isArray(parsed.customQuestions)
        ? parsed.customQuestions
        : [],
    };
  } catch {
    return DEFAULT_CHECKLIST_STATE;
  }
}

export function saveChecklistState(state: ChecklistState): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-browsing write errors
  }
}

export function addFaqToChecklist(item: {
  id: string;
  question: string;
  category: string;
}): ChecklistState {
  const current = loadChecklistState();
  const existsInPredefined = PREDEFINED_CHECKLIST_QUESTIONS.some(
    (q) => q.id === item.id
  );
  const existsInCustom = current.customQuestions.some((q) => q.id === item.id);

  const nextCustom =
    existsInPredefined || existsInCustom
      ? current.customQuestions
      : [
          ...current.customQuestions,
          {
            id: item.id,
            text: item.question,
            source: "faq" as const,
            category: item.category,
          },
        ];

  const nextSelected = current.selectedIds.includes(item.id)
    ? current.selectedIds
    : [...current.selectedIds, item.id];

  const nextState: ChecklistState = {
    selectedIds: nextSelected,
    removedPredefinedIds: current.removedPredefinedIds,
    customQuestions: nextCustom,
  };
  saveChecklistState(nextState);
  return nextState;
}
