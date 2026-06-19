/**
 * Derives a personalized starter ritual + a "projected feeling" from the quiz
 * answers. Pure + client-safe so the paywall can render instantly. Nothing
 * here is a medical claim — the projection is illustrative.
 */
import { steps } from "@content/quiz";

export type Answers = Record<string, unknown>;

function asString(v: unknown): string {
  if (Array.isArray(v)) return String(v[0] ?? "");
  return v == null ? "" : String(v);
}

/** Human label for a stored option id within a step. */
export function answerLabel(stepId: string, optionId: string): string {
  const step = steps.find((s) => s.id === stepId);
  if (step && "options" in step) {
    return step.options.find((o) => o.id === optionId)?.label ?? optionId;
  }
  return optionId;
}

export function goalLabel(answers: Answers): string | null {
  const id = asString(answers["goal"]);
  return id ? answerLabel("goal", id) : null;
}

export interface PlanItem {
  name: string;
  minutes: number;
}

export interface Plan {
  name: string;
  totalMinutes: number;
  focus: string;
  items: PlanItem[];
}

export function buildPlan(answers: Answers): Plan {
  const time = asString(answers["time"]) || "about5";
  const goal = asString(answers["goal"]);

  const focusByGoal: Record<string, string> = {
    depuff_face: "Extra de-puff work around the eyes, cheeks and jaw",
    jawline: "Sculpting strokes along the jaw and neck",
    calm_mornings: "A little more breathwork for a calmer start",
    energy: "Gentle bouncing to wake up your whole body",
  };
  const focus = focusByGoal[goal] ?? "A balanced face, body and breath reset";

  if (time === "under3") {
    return {
      name: "3-minute Express Reset",
      totalMinutes: 3,
      focus,
      items: [
        { name: "Guided face massage / gua sha", minutes: 2 },
        { name: "Wake-up breathwork", minutes: 1 },
      ],
    };
  }
  if (time === "about10") {
    return {
      name: "10-minute Deep Reset",
      totalMinutes: 10,
      focus,
      items: [
        { name: "Face massage & gua sha", minutes: 3 },
        { name: "Gentle bouncing & movement", minutes: 2 },
        { name: "Wake-up breathwork", minutes: 2 },
        { name: "Neck & shoulder release", minutes: 3 },
      ],
    };
  }
  return {
    name: "5-minute Full Reset",
    totalMinutes: 5,
    focus,
    items: [
      { name: "Face massage & gua sha", minutes: 2 },
      { name: "Wake-up breathwork", minutes: 1 },
      { name: "Neck & shoulder release", minutes: 2 },
    ],
  };
}

export interface Projection {
  today: number; // 0–100 "refreshed" feeling today
  projected: number; // 0–100 with a daily reset
}

export function buildProjection(answers: Answers): Projection {
  const puffiness = Number(asString(answers["puffiness"]) || 3);
  const commitment = asString(answers["commitment"]);

  const today = clamp(90 - puffiness * 12, 25, 82);
  const bonus = commitment === "all_in" ? 8 : commitment === "most_days" ? 5 : 3;
  const projected = clamp(today + 26 + bonus, today + 18, 95);
  return { today: Math.round(today), projected: Math.round(projected) };
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}
