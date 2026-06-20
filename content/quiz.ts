/**
 * The quiz funnel definition. The <Quiz /> engine renders every screen from
 * this config, so you can re-order steps, edit copy, and add questions without
 * touching component code.
 *
 * Step kinds:
 *  - "scale"  : 1–5 tappable scale (low-friction hook)
 *  - "single" : single-select cards (auto-advances)
 *  - "multi"  : multi-select cards (needs a Continue tap)
 *  - "info"   : interstitial trust/education screen (no input)
 *  - "loading": animated "building your plan" screen
 *  - "email"  : gated email capture
 *  - "results": results + Founding Member paywall
 */

export interface QuizOption {
  id: string;
  label: string;
  /** Short helper line under the label. */
  hint?: string;
  /** A leading emoji/glyph for visual interest (decorative). */
  glyph?: string;
}

interface BaseStep {
  id: string;
  /** Short label used for funnel drop-off reporting in the admin dashboard. */
  reportLabel: string;
}

export interface ScaleStep extends BaseStep {
  kind: "scale";
  question: string;
  subtext?: string;
  options: QuizOption[]; // expected length 5
}

export interface ChoiceStep extends BaseStep {
  kind: "single" | "multi";
  question: string;
  subtext?: string;
  options: QuizOption[];
  /** For multi: which option id means "none/not sure" and clears others. */
  exclusiveOptionId?: string;
}

export interface InfoStep extends BaseStep {
  kind: "info";
  eyebrow?: string;
  headline: string;
  body: string;
  /** Optional big stat to anchor belief. */
  stat?: { value: string; label: string };
  cta: string;
}

export interface LoadingStep extends BaseStep {
  kind: "loading";
  headline: string;
  checklist: string[];
}

export interface EmailStep extends BaseStep {
  kind: "email";
  headline: string;
  subtext: string;
  placeholder: string;
  cta: string;
  privacyNote: string;
}

export interface ResultsStep extends BaseStep {
  kind: "results";
}

export type QuizStep =
  | ScaleStep
  | ChoiceStep
  | InfoStep
  | LoadingStep
  | EmailStep
  | ResultsStep;

export const quizIntro = {
  badge: "60-second quiz",
  title: "Let's build your reset",
  subtitle:
    "Answer a few quick questions and we'll personalize a 3–7 minute ritual for how you feel.",
  start: "Start the quiz",
  privacy: "No commitment. Your first answer isn't even a question about you.",
};

export const steps: QuizStep[] = [
  // Q1 — low-friction hook
  {
    id: "puffiness",
    reportLabel: "Q1 · Puffiness level",
    kind: "scale",
    question: "How puffy or heavy do you usually feel?",
    subtext: "No right answer. Just tap what feels true most often.",
    options: [
      { id: "1", label: "Barely", hint: "I feel pretty fresh", glyph: "🌤️" },
      { id: "2", label: "A little soft", hint: "Slightly puffy", glyph: "🌥️" },
      { id: "3", label: "Noticeably puffy", hint: "Face feels full", glyph: "⛅" },
      { id: "4", label: "Quite puffy", hint: "Eyes & cheeks heavy", glyph: "🌧️" },
      { id: "5", label: "Very puffy & heavy", hint: "Whole face & body", glyph: "⛈️" },
    ],
  },

  // Main goal
  {
    id: "goal",
    reportLabel: "Q2 · Main goal",
    kind: "single",
    question: "What would you most love to change?",
    subtext: "We'll center your plan around this.",
    options: [
      { id: "depuff_face", label: "De-puff my face", glyph: "✨" },
      { id: "jawline", label: "A sharper, more defined jawline", glyph: "💎" },
      { id: "calm_mornings", label: "Calmer, steadier days", glyph: "🕊️" },
      { id: "energy", label: "More energy in my body", glyph: "⚡" },
    ],
  },

  // Interstitial 1 — education
  {
    id: "edu_morning",
    reportLabel: "Info · Why a reset",
    kind: "info",
    eyebrow: "Why a reset works",
    headline: "Puffiness and tension build up fast, and clear fast too.",
    body: "Fluid settles in your face after sleep, salt, drinks or long sitting, and tension piles up through the day. A few minutes of guided massage, breath and movement is exactly what shifts it, whenever it hits.",
    stat: { value: "3–7 min", label: "is all a reset takes to feel it" },
    cta: "Makes sense, keep going",
  },

  // Triggers (multi)
  {
    id: "triggers",
    reportLabel: "Q3 · Triggers",
    kind: "multi",
    question: "What tends to leave you puffy or drained?",
    subtext: "Choose all that apply.",
    exclusiveOptionId: "not_sure",
    options: [
      { id: "poor_sleep", label: "Poor sleep", glyph: "😴" },
      { id: "salt", label: "Salty food", glyph: "🧂" },
      { id: "alcohol", label: "Alcohol", glyph: "🍷" },
      { id: "stress", label: "Stress", glyph: "🌀" },
      { id: "travel", label: "Travel / flights", glyph: "✈️" },
      { id: "period", label: "My cycle / hormones", glyph: "🌙" },
      { id: "allergies", label: "Allergies", glyph: "🌾" },
      { id: "not_sure", label: "Not sure", glyph: "🤷‍♀️" },
    ],
  },

  // Age range
  {
    id: "age",
    reportLabel: "Q4 · Age range",
    kind: "single",
    question: "Which age range are you in?",
    options: [
      { id: "18_24", label: "18–24" },
      { id: "25_34", label: "25–34" },
      { id: "35_44", label: "35–44" },
      { id: "45_54", label: "45–54" },
      { id: "55_plus", label: "55+" },
    ],
  },

  // Time available
  {
    id: "time",
    reportLabel: "Q5 · Time available",
    kind: "single",
    question: "How much time do you usually have?",
    subtext: "We'll size your ritual to fit.",
    options: [
      { id: "under3", label: "Under 3 minutes", hint: "Quick reset", glyph: "⏱️" },
      { id: "about5", label: "About 5 minutes", hint: "The sweet spot", glyph: "⏲️" },
      { id: "about10", label: "Around 10 minutes", hint: "Full ritual", glyph: "🕙" },
    ],
  },

  // Current habits
  {
    id: "habits",
    reportLabel: "Q6 · Current habits",
    kind: "single",
    question: "What do you do now for your face or energy?",
    options: [
      { id: "gua_sha", label: "I use a gua sha / roller", glyph: "🪻" },
      { id: "face_yoga", label: "Face yoga / facial exercises", glyph: "🧘‍♀️" },
      { id: "skincare_only", label: "Just skincare", glyph: "🧴" },
      { id: "nothing", label: "Nothing yet", glyph: "🌱" },
    ],
  },

  // Interstitial 2 — education / belief
  {
    id: "edu_ritual",
    reportLabel: "Info · Hands-only",
    kind: "info",
    eyebrow: "No tools needed",
    headline: "You can start tomorrow with just your hands.",
    body: "Every Rouse routine has a hands-only mode: guided strokes for your cheeks, jaw and under-eyes. Have a gua sha? We'll guide you with it. Don't? You're not missing anything.",
    cta: "Good to know, continue",
  },

  // Sleep quality
  {
    id: "sleep",
    reportLabel: "Q7 · Sleep quality",
    kind: "single",
    question: "How's your sleep, honestly?",
    options: [
      { id: "great", label: "Pretty great", glyph: "😌" },
      { id: "ok", label: "Okay, could be better", glyph: "😐" },
      { id: "rough", label: "Often rough or broken", glyph: "😣" },
    ],
  },

  // Water intake
  {
    id: "water",
    reportLabel: "Q8 · Water intake",
    kind: "single",
    question: "How much water do you usually drink?",
    options: [
      { id: "low", label: "Not much", glyph: "🥤" },
      { id: "medium", label: "A moderate amount", glyph: "💧" },
      { id: "high", label: "Lots, I'm well hydrated", glyph: "🌊" },
    ],
  },

  // Stress level
  {
    id: "stress",
    reportLabel: "Q9 · Stress level",
    kind: "single",
    question: "How would you describe your stress lately?",
    options: [
      { id: "low", label: "Pretty calm", glyph: "🍃" },
      { id: "medium", label: "Some stress", glyph: "🌤️" },
      { id: "high", label: "Frequently stressed", glyph: "⚡" },
    ],
  },

  // Interstitial 3 — belief / momentum
  {
    id: "edu_proof",
    reportLabel: "Info · Consistency",
    kind: "info",
    eyebrow: "Small ritual, real shift",
    headline: "A few focused minutes, most days, is enough to feel the difference.",
    body: "It's not about doing more. It's about doing a little, consistently. A short reset beats an intense routine you'll quit by Friday. Rouse is built to be the easy part of your day.",
    cta: "I'm in, almost done",
  },

  // Commitment
  {
    id: "commitment",
    reportLabel: "Q10 · Commitment",
    kind: "single",
    question: "Ready to give yourself a few minutes?",
    subtext: "Be honest. We'll match the plan to your reality.",
    options: [
      { id: "all_in", label: "Yes, I'm all in", glyph: "💪" },
      { id: "most_days", label: "Most days, realistically", glyph: "🙂" },
      { id: "ease_in", label: "I'd like to ease in slowly", glyph: "🌷" },
    ],
  },

  // Loading / building plan
  {
    id: "building",
    reportLabel: "Building plan",
    kind: "loading",
    headline: "Building your personalized reset plan…",
    checklist: [
      "Reading your puffiness pattern",
      "Matching face & body techniques",
      "Sizing the ritual to your time",
      "Adding breathwork for a calm start",
      "Finalizing your reset",
    ],
  },

  // Email capture
  {
    id: "email",
    reportLabel: "Email capture",
    kind: "email",
    headline: "Where should we send your plan?",
    subtext:
      "Your personalized reset is ready. Enter your email and we'll save your plan and your founding spot.",
    placeholder: "you@email.com",
    cta: "Show my plan",
    privacyNote:
      "We'll email your plan and occasional launch updates. No spam, unsubscribe anytime.",
  },

  // Results + paywall
  {
    id: "results",
    reportLabel: "Results / paywall",
    kind: "results",
  },
];

/** Copy for the results + paywall screen (offer amounts live in pricing.ts). */
export const resultsCopy = {
  eyebrow: "Your plan is ready",
  headline: "Your reset plan is ready",
  subhead:
    "Based on your answers, here's the ritual we'd start you with, and a founding offer to lock in before we launch.",
  planTitle: "Your starter ritual",
  projection: {
    title: "How refreshed you could feel",
    todayLabel: "Today",
    goalLabel: "With a daily reset",
    footnote:
      "Illustrative projection based on your answers, not a medical outcome or guarantee.",
  },
  offerHeading: "Become a Founding Member",
  offerSub:
    "Lock in founding pricing, $5.99/month for life, the lowest we'll ever offer. A lymph coach runs about $90 a session.",
  ctaLabel: "Claim my founding spot",
  ctaProcessing: "Starting secure checkout…",
  // Shown when Stripe isn't configured yet (dev/preview).
  ctaDisabledNote:
    "Payments aren't configured in this environment yet. Add your Stripe keys to enable checkout.",
  secureNote: "Secure checkout by Stripe · Cancel anytime",
};

/** Total number of steps a visitor passes through (used for the progress bar). */
export const TOTAL_STEPS = steps.length;
